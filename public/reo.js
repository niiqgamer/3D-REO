(()=>{var rp=0,$h=1,op=2;var pf=1,Kl=2,ei=3,Ii=0,je=1,Xe=2,Ci=0,Ns=1,si=2,Yh=3,Zh=4,ap=5,Zi=100,cp=101,lp=102,hp=103,up=104,fp=200,dp=201,pp=202,mp=203,Ac=204,Cc=205,gp=206,xp=207,_p=208,vp=209,yp=210,Mp=211,bp=212,Sp=213,wp=214,Rc=0,Ic=1,Pc=2,ks=3,Lc=4,Dc=5,Uc=6,Nc=7,mf=0,Tp=1,Ep=2,Ri=0,Ap=1,Cp=2,Rp=3,Ip=4,Pp=5,Lp=6,Dp=7,Jh="attached",Up="detached",gf=300,zs=301,Vs=302,Fc=303,Oc=304,da=306,Bc=1e3,ji=1001,kc=1002,ln=1003,Np=1004;var ro=1005;var Bn=1006,qa=1007;var Qi=1008;var ri=1009,xf=1010,_f=1011,Dr=1012,jl=1013,ts=1014,Rn=1015,Gr=1016,Ql=1017,th=1018,Hs=1020,vf=35902,yf=1021,Mf=1022,mn=1023,bf=1024,Sf=1025,Fs=1026,Gs=1027,eh=1028,nh=1029,wf=1030,ih=1031;var sh=1033,No=33776,Fo=33777,Oo=33778,Bo=33779,zc=35840,Vc=35841,Hc=35842,Gc=35843,Wc=36196,Xc=37492,qc=37496,$c=37808,Yc=37809,Zc=37810,Jc=37811,Kc=37812,jc=37813,Qc=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,ko=36492,al=36494,cl=36495,Tf=36283,ll=36284,hl=36285,ul=36286;var zo=2300,fl=2301,$a=2302,Kh=2400,jh=2401,Qh=2402;var Fp=3200,Op=3201;var Ef=0,Bp=1,Ai="",ze="srgb",Zs="srgb-linear",pa="linear",re="srgb";var _s=7680;var tu=519,kp=512,zp=513,Vp=514,Af=515,Hp=516,Gp=517,Wp=518,Xp=519,eu=35044,Wr=35048;var nu="300 es",ni=2e3,Vo=2001,Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iu=1234567,Cr=Math.PI/180,Ur=180/Math.PI;function cs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function De(n,t,e){return Math.max(t,Math.min(e,n))}function rh(n,t){return(n%t+t)%t}function qp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function $p(n,t,e){return n!==t?(e-n)/(t-n):0}function Rr(n,t,e){return(1-e)*n+e*t}function Yp(n,t,e,i){return Rr(n,t,1-Math.exp(-e*i))}function Zp(n,t=1){return t-Math.abs(rh(n,t*2)-t)}function Jp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Kp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function jp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Qp(n,t){return n+Math.random()*(t-n)}function tm(n){return n*(.5-Math.random())}function em(n){n!==void 0&&(iu=n);let t=iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nm(n){return n*Cr}function im(n){return n*Ur}function sm(n){return(n&n-1)===0&&n!==0}function rm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function om(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function am(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),d=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),l=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*d);break;case"YZY":n.set(c*f,a*u,c*h,a*d);break;case"ZXZ":n.set(c*h,c*f,a*u,a*d);break;case"XZX":n.set(a*u,c*m,c*l,a*d);break;case"YXY":n.set(c*l,a*u,c*m,a*d);break;case"ZYZ":n.set(c*m,c*l,a*u,a*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ds(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ie={DEG2RAD:Cr,RAD2DEG:Ur,generateUUID:cs,clamp:De,euclideanModulo:rh,mapLinear:qp,inverseLerp:$p,lerp:Rr,damp:Yp,pingpong:Zp,smoothstep:Jp,smootherstep:Kp,randInt:jp,randFloat:Qp,randFloatSpread:tm,seededRandom:em,degToRad:nm,radToDeg:im,isPowerOfTwo:sm,ceilPowerOfTwo:rm,floorPowerOfTwo:om,setQuaternionFromProperEuler:am,normalize:Ge,denormalize:Ds},Bt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class n{constructor(t,e,i,s,r,o,a,c,d){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,d)}set(t,e,i,s,r,o,a,c,d){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],d=i[1],u=i[4],h=i[7],f=i[2],l=i[5],m=i[8],g=s[0],x=s[3],p=s[6],M=s[1],b=s[4],_=s[7],S=s[2],E=s[5],C=s[8];return r[0]=o*g+a*M+c*S,r[3]=o*x+a*b+c*E,r[6]=o*p+a*_+c*C,r[1]=d*g+u*M+h*S,r[4]=d*x+u*b+h*E,r[7]=d*p+u*_+h*C,r[2]=f*g+l*M+m*S,r[5]=f*x+l*b+m*E,r[8]=f*p+l*_+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],d=t[7],u=t[8];return e*o*u-e*a*d-i*r*u+i*a*c+s*r*d-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],d=t[7],u=t[8],h=u*o-a*d,f=a*c-u*r,l=d*r-o*c,m=e*h+i*f+s*l;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=h*g,t[1]=(s*d-u*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(u*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=l*g,t[7]=(i*c-d*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),d=Math.sin(r);return this.set(i*c,i*d,-i*(c*o+d*a)+o+t,-s*d,s*c,-s*(-d*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ya.makeScale(t,e)),this}rotate(t){return this.premultiply(Ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ya=new Xt;function Cf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cm(){let n=Ho("canvas");return n.style.display="block",n}var su={};function Er(n){n in su||(su[n]=!0,console.warn(n))}function lm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function hm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function um(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var jt={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(n.r=ii(n.r),n.g=ii(n.g),n.b=ii(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(n.r=Os(n.r),n.g=Os(n.g),n.b=Os(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ai?pa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ru=[.64,.33,.3,.6,.15,.06],ou=[.2126,.7152,.0722],au=[.3127,.329],cu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[Zs]:{primaries:ru,whitePoint:au,transfer:pa,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:ou,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:ru,whitePoint:au,transfer:re,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:ou,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});var vs,dl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=Ho("canvas")),vs.width=t.width,vs.height=t.height;let i=vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ho("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ii(e[i]/255)*255):e[i]=ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fm=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Za(s[o].image)):r.push(Za(s[o]))}else r=Za(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Za(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dm=0,Qe=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ji,s=ji,r=Bn,o=Qi,a=mn,c=ri,d=n.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=cs(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bc:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bc:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=gf;Qe.DEFAULT_ANISOTROPY=1;var he=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,d=c[0],u=c[4],h=c[8],f=c[1],l=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(m+x)<.1&&Math.abs(d+l+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(d+1)/2,_=(l+1)/2,S=(p+1)/2,E=(u+f)/4,C=(h+g)/4,L=(m+x)/4;return b>_&&b>S?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=C/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=L/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=C/r,s=L/r),this.set(i,s,r,e),this}let M=Math.sqrt((x-m)*(x-m)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(x-m)/M,this.y=(h-g)/M,this.z=(f-u)/M,this.w=Math.acos((d+l+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends Pi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Qe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Go(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends pl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wo=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],d=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],l=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=d,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=l,t[e+2]=m,t[e+3]=g;return}if(h!==g||c!==f||d!==l||u!==m){let x=1-a,p=c*f+d*l+u*m+h*g,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let S=Math.sqrt(b),E=Math.atan2(S,p*M);x=Math.sin(x*E)/S,a=Math.sin(a*E)/S}let _=a*M;if(c=c*x+f*_,d=d*x+l*_,u=u*x+m*_,h=h*x+g*_,x===1-a){let S=1/Math.sqrt(c*c+d*d+u*u+h*h);c*=S,d*=S,u*=S,h*=S}}t[e]=c,t[e+1]=d,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],d=i[s+2],u=i[s+3],h=r[o],f=r[o+1],l=r[o+2],m=r[o+3];return t[e]=a*m+u*h+c*l-d*f,t[e+1]=c*m+u*f+d*h-a*l,t[e+2]=d*m+u*l+a*f-c*h,t[e+3]=u*m-a*h-c*f-d*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,d=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),l=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+d*l*m,this._y=d*l*h-f*u*m,this._z=d*u*m+f*l*h,this._w=d*u*h-f*l*m;break;case"YXZ":this._x=f*u*h+d*l*m,this._y=d*l*h-f*u*m,this._z=d*u*m-f*l*h,this._w=d*u*h+f*l*m;break;case"ZXY":this._x=f*u*h-d*l*m,this._y=d*l*h+f*u*m,this._z=d*u*m+f*l*h,this._w=d*u*h-f*l*m;break;case"ZYX":this._x=f*u*h-d*l*m,this._y=d*l*h+f*u*m,this._z=d*u*m-f*l*h,this._w=d*u*h+f*l*m;break;case"YZX":this._x=f*u*h+d*l*m,this._y=d*l*h+f*u*m,this._z=d*u*m-f*l*h,this._w=d*u*h-f*l*m;break;case"XZY":this._x=f*u*h-d*l*m,this._y=d*l*h-f*u*m,this._z=d*u*m+f*l*h,this._w=d*u*h+f*l*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],d=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let l=.5/Math.sqrt(f+1);this._w=.25/l,this._x=(u-c)*l,this._y=(r-d)*l,this._z=(o-s)*l}else if(i>a&&i>h){let l=2*Math.sqrt(1+i-a-h);this._w=(u-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+d)/l}else if(a>h){let l=2*Math.sqrt(1+a-i-h);this._w=(r-d)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+u)/l}else{let l=2*Math.sqrt(1+h-i-a);this._w=(o-s)/l,this._x=(r+d)/l,this._y=(c+u)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,d=e._z,u=e._w;return this._x=i*u+o*a+s*d-r*c,this._y=s*u+o*c+r*a-i*d,this._z=r*u+o*d+i*c-s*a,this._w=o*u-i*a-s*c-r*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let l=1-e;return this._w=l*o+e*this._w,this._x=l*i+e*this._x,this._y=l*s+e*this._y,this._z=l*r+e*this._z,this.normalize(),this}let d=Math.sqrt(c),u=Math.atan2(d,a),h=Math.sin((1-e)*u)/d,f=Math.sin(e*u)/d;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,d=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*d+o*h-a*u,this.y=i+c*u+a*d-r*h,this.z=s+c*h+r*u-o*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new k,hu=new kn,zn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),ao.subVectors(this.max,vr),ys.subVectors(t.a,vr),Ms.subVectors(t.b,vr),bs.subVectors(t.c,vr),Mi.subVectors(Ms,ys),bi.subVectors(bs,Ms),Hi.subVectors(ys,bs);let e=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-Hi.z,Hi.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,Hi.z,0,-Hi.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-Hi.y,Hi.x,0];return!Ka(e,ys,Ms,bs,ao)||(e=[1,0,0,0,1,0,0,0,1],!Ka(e,ys,Ms,bs,ao))?!1:(co.crossVectors(Mi,bi),e=[co.x,co.y,co.z],Ka(e,ys,Ms,bs,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Jn=[new k,new k,new k,new k,new k,new k,new k,new k],Tn=new k,oo=new zn,ys=new k,Ms=new k,bs=new k,Mi=new k,bi=new k,Hi=new k,vr=new k,ao=new k,co=new k,Gi=new k;function Ka(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gi.fromArray(n,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=t.dot(Gi),d=e.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>a)return!1}return!0}var pm=new zn,yr=new k,ja=new k,In=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):pm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(ja)),this.expandByPoint(yr.copy(t.center).sub(ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new k,Qa=new k,lo=new k,Si=new k,tc=new k,ho=new k,ec=new k,es=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Qa.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(Qa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lo),a=Si.dot(this.direction),c=-Si.dot(lo),d=Si.lengthSq(),u=Math.abs(1-o*o),h,f,l,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let g=1/u;h*=g,f*=g,l=h*(h+o*f+2*a)+f*(o*h+f+2*c)+d}else f=r,h=Math.max(0,-(o*f+a)),l=-h*h+f*(f+2*c)+d;else f=-r,h=Math.max(0,-(o*f+a)),l=-h*h+f*(f+2*c)+d;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),l=-h*h+f*(f+2*c)+d):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),l=f*(f+2*c)+d):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),l=-h*h+f*(f+2*c)+d);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),l=-h*h+f*(f+2*c)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qa).addScaledVector(lo,f),l}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let i=Kn.dot(this.direction),s=Kn.dot(Kn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,d=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return d>=0?(i=(t.min.x-f.x)*d,s=(t.max.x-f.x)*d):(i=(t.max.x-f.x)*d,s=(t.min.x-f.x)*d),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,i,s,r){tc.subVectors(e,t),ho.subVectors(i,t),ec.crossVectors(tc,ho);let o=this.direction.dot(ec),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);let c=a*this.direction.dot(ho.crossVectors(Si,ho));if(c<0)return null;let d=a*this.direction.dot(tc.cross(Si));if(d<0||c+d>o)return null;let u=-a*Si.dot(ec);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class n{constructor(t,e,i,s,r,o,a,c,d,u,h,f,l,m,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,d,u,h,f,l,m,g,x)}set(t,e,i,s,r,o,a,c,d,u,h,f,l,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=d,p[6]=u,p[10]=h,p[14]=f,p[3]=l,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),d=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,l=o*h,m=a*u,g=a*h;e[0]=c*u,e[4]=-c*h,e[8]=d,e[1]=l+m*d,e[5]=f-g*d,e[9]=-a*c,e[2]=g-f*d,e[6]=m+l*d,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,l=c*h,m=d*u,g=d*h;e[0]=f+g*a,e[4]=m*a-l,e[8]=o*d,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=l*a-m,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,l=c*h,m=d*u,g=d*h;e[0]=f-g*a,e[4]=-o*h,e[8]=m+l*a,e[1]=l+m*a,e[5]=o*u,e[9]=g-f*a,e[2]=-o*d,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,l=o*h,m=a*u,g=a*h;e[0]=c*u,e[4]=m*d-l,e[8]=f*d+g,e[1]=c*h,e[5]=g*d+f,e[9]=l*d-m,e[2]=-d,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,l=o*d,m=a*c,g=a*d;e[0]=c*u,e[4]=g-f*h,e[8]=m*h+l,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-d*u,e[6]=l*h+m,e[10]=f-g*h}else if(t.order==="XZY"){let f=o*c,l=o*d,m=a*c,g=a*d;e[0]=c*u,e[4]=-h,e[8]=d*u,e[1]=f*h+g,e[5]=o*u,e[9]=l*h-m,e[2]=m*h-l,e[6]=a*u,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mm,t,gm)}lookAt(t,e,i){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),wi.crossVectors(i,on),wi.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),wi.crossVectors(i,on)),wi.normalize(),uo.crossVectors(on,wi),s[0]=wi.x,s[4]=uo.x,s[8]=on.x,s[1]=wi.y,s[5]=uo.y,s[9]=on.y,s[2]=wi.z,s[6]=uo.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],d=i[12],u=i[1],h=i[5],f=i[9],l=i[13],m=i[2],g=i[6],x=i[10],p=i[14],M=i[3],b=i[7],_=i[11],S=i[15],E=s[0],C=s[4],L=s[8],w=s[12],T=s[1],v=s[5],y=s[9],R=s[13],I=s[2],N=s[6],O=s[10],q=s[14],z=s[3],it=s[7],ut=s[11],ft=s[15];return r[0]=o*E+a*T+c*I+d*z,r[4]=o*C+a*v+c*N+d*it,r[8]=o*L+a*y+c*O+d*ut,r[12]=o*w+a*R+c*q+d*ft,r[1]=u*E+h*T+f*I+l*z,r[5]=u*C+h*v+f*N+l*it,r[9]=u*L+h*y+f*O+l*ut,r[13]=u*w+h*R+f*q+l*ft,r[2]=m*E+g*T+x*I+p*z,r[6]=m*C+g*v+x*N+p*it,r[10]=m*L+g*y+x*O+p*ut,r[14]=m*w+g*R+x*q+p*ft,r[3]=M*E+b*T+_*I+S*z,r[7]=M*C+b*v+_*N+S*it,r[11]=M*L+b*y+_*O+S*ut,r[15]=M*w+b*R+_*q+S*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],d=t[13],u=t[2],h=t[6],f=t[10],l=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*c*h-s*d*h-r*a*f+i*d*f+s*a*l-i*c*l)+g*(+e*c*l-e*d*f+r*o*f-s*o*l+s*d*u-r*c*u)+x*(+e*d*h-e*a*l-r*o*h+i*o*l+r*a*u-i*d*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],d=t[7],u=t[8],h=t[9],f=t[10],l=t[11],m=t[12],g=t[13],x=t[14],p=t[15],M=h*x*d-g*f*d+g*c*l-a*x*l-h*c*p+a*f*p,b=m*f*d-u*x*d-m*c*l+o*x*l+u*c*p-o*f*p,_=u*g*d-m*h*d+m*a*l-o*g*l-u*a*p+o*h*p,S=m*h*c-u*g*c-m*a*f+o*g*f+u*a*x-o*h*x,E=e*M+i*b+s*_+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=M*C,t[1]=(g*f*r-h*x*r-g*s*l+i*x*l+h*s*p-i*f*p)*C,t[2]=(a*x*r-g*c*r+g*s*d-i*x*d-a*s*p+i*c*p)*C,t[3]=(h*c*r-a*f*r-h*s*d+i*f*d+a*s*l-i*c*l)*C,t[4]=b*C,t[5]=(u*x*r-m*f*r+m*s*l-e*x*l-u*s*p+e*f*p)*C,t[6]=(m*c*r-o*x*r-m*s*d+e*x*d+o*s*p-e*c*p)*C,t[7]=(o*f*r-u*c*r+u*s*d-e*f*d-o*s*l+e*c*l)*C,t[8]=_*C,t[9]=(m*h*r-u*g*r-m*i*l+e*g*l+u*i*p-e*h*p)*C,t[10]=(o*g*r-m*a*r+m*i*d-e*g*d-o*i*p+e*a*p)*C,t[11]=(u*a*r-o*h*r-u*i*d+e*h*d+o*i*l-e*a*l)*C,t[12]=S*C,t[13]=(u*g*s-m*h*s+m*i*f-e*g*f-u*i*x+e*h*x)*C,t[14]=(m*a*s-o*g*s-m*i*c+e*g*c+o*i*x-e*a*x)*C,t[15]=(o*h*s-u*a*s+u*i*c-e*h*c-o*i*f+e*a*f)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,d=r*o,u=r*a;return this.set(d*o+i,d*a-s*c,d*c+s*a,0,d*a+s*c,u*a+i,u*c-s*o,0,d*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,d=r+r,u=o+o,h=a+a,f=r*d,l=r*u,m=r*h,g=o*u,x=o*h,p=a*h,M=c*d,b=c*u,_=c*h,S=i.x,E=i.y,C=i.z;return s[0]=(1-(g+p))*S,s[1]=(l+_)*S,s[2]=(m-b)*S,s[3]=0,s[4]=(l-_)*E,s[5]=(1-(f+p))*E,s[6]=(x+M)*E,s[7]=0,s[8]=(m+b)*C,s[9]=(x-M)*C,s[10]=(1-(f+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),a=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);let d=1/r,u=1/o,h=1/a;return En.elements[0]*=d,En.elements[1]*=d,En.elements[2]*=d,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=h,En.elements[9]*=h,En.elements[10]*=h,e.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ni){let c=this.elements,d=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s),l,m;if(a===ni)l=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Vo)l=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=l,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ni){let c=this.elements,d=1/(e-t),u=1/(i-s),h=1/(o-r),f=(e+t)*d,l=(i+s)*u,m,g;if(a===ni)m=(o+r)*h,g=-2*h;else if(a===Vo)m=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-l,c[2]=0,c[6]=0,c[10]=g,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ss=new k,En=new qt,mm=new k(0,0,0),gm=new k(1,1,1),wi=new k,uo=new k,on=new k,uu=new qt,fu=new kn,tn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],d=s[5],u=s[9],h=s[2],f=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,l),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(De(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fu.setFromEuler(this),this.setFromQuaternion(fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xm=0,du=new k,ws=new kn,jn=new qt,fo=new k,Mr=new k,_m=new k,vm=new kn,pu=new k(1,0,0),mu=new k(0,1,0),gu=new k(0,0,1),xu={type:"added"},ym={type:"removed"},Ts={type:"childadded",child:null},nc={type:"childremoved",child:null},ye=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new tn,i=new kn,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Xt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(pu,t)}rotateY(t){return this.rotateOnAxis(mu,t)}rotateZ(t){return this.rotateOnAxis(gu,t)}translateOnAxis(t,e){return du.copy(t).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pu,t)}translateY(t){return this.translateOnAxis(mu,t)}translateZ(t){return this.translateOnAxis(gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fo.copy(t):fo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Mr,fo,this.up):jn.lookAt(fo,Mr,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(jn),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ym),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,_m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){let h=c[d];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,d=this.material.length;c<d;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),d=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),l=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),l.length>0&&(i.animations=l),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let d in a){let u=a[d];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ye.DEFAULT_UP=new k(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new k,Qn=new k,ic=new k,ti=new k,Es=new k,As=new k,_u=new k,sc=new k,rc=new k,oc=new k,ac=new he,cc=new he,lc=new he,Ji=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){An.subVectors(s,e),Qn.subVectors(i,e),ic.subVectors(t,e);let o=An.dot(An),a=An.dot(Qn),c=An.dot(ic),d=Qn.dot(Qn),u=Qn.dot(ic),h=o*d-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,l=(d*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-l-m,m,l)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return ac.setScalar(0),cc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(t,e),cc.fromBufferAttribute(t,i),lc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ac,r.x),o.addScaledVector(cc,r.y),o.addScaledVector(lc,r.z),o}static isFrontFacing(t,e,i,s){return An.subVectors(i,e),Qn.subVectors(t,e),An.cross(Qn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),An.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,i),As.subVectors(r,i),sc.subVectors(t,i);let c=Es.dot(sc),d=As.dot(sc);if(c<=0&&d<=0)return e.copy(i);rc.subVectors(t,s);let u=Es.dot(rc),h=As.dot(rc);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*d;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Es,o);oc.subVectors(t,r);let l=Es.dot(oc),m=As.dot(oc);if(m>=0&&l<=m)return e.copy(r);let g=l*d-c*m;if(g<=0&&d>=0&&m<=0)return a=d/(d-m),e.copy(i).addScaledVector(As,a);let x=u*m-l*h;if(x<=0&&h-u>=0&&l-m>=0)return _u.subVectors(r,s),a=(h-u)/(h-u+(l-m)),e.copy(s).addScaledVector(_u,a);let p=1/(x+g+f);return o=g*p,a=f*p,e.copy(i).addScaledVector(Es,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},po={h:0,s:0,l:0};function hc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=jt.workingColorSpace){if(t=rh(t,1),e=De(e,0,1),i=De(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=hc(o,r,t+1/3),this.g=hc(o,r,t),this.b=hc(o,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let i=Rf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return jt.fromWorkingColorSpace(ke.copy(this),t),Math.round(De(ke.r*255,0,255))*65536+Math.round(De(ke.g*255,0,255))*256+Math.round(De(ke.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(ke.copy(this),e);let i=ke.r,s=ke.g,r=ke.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,d,u=(a+o)/2;if(a===o)c=0,d=0;else{let h=o-a;switch(d=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=d,t.l=u,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=ze){jt.fromWorkingColorSpace(ke.copy(this),t);let e=ke.r,i=ke.g,s=ke.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(po);let i=Rr(Ti.h,po.h,e),s=Rr(Ti.s,po.s,e),r=Rr(Ti.l,po.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new Ot;Ot.NAMES=Rf;var Mm=0,ai=class extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=cs(),this.name="",this.blending=Ns,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Cc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ac&&(i.blendSrc=this.blendSrc),this.blendDst!==Cc&&(i.blendDst=this.blendDst),this.blendEquation!==Zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xe=class extends ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ve=new k,mo=new Bt,Ue=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=eu,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ds(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eu&&(t.usage=this.usage),t}};var Ws=class extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xo=class extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},bm=0,pn=new qt,uc=new ye,Cs=new k,an=new zn,br=new zn,Ce=new k,ue=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cf(t)?Xo:Ws)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(an.min,br.min),an.expandByPoint(Ce),Ce.addVectors(an.max,br.max),an.expandByPoint(Ce)):(an.expandByPoint(br.min),an.expandByPoint(br.max))}an.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let d=0,u=a.count;d<u;d++)Ce.fromBufferAttribute(a,d),c&&(Cs.fromBufferAttribute(t,d),Ce.add(Cs)),s=Math.max(s,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new k,c[L]=new k;let d=new k,u=new k,h=new k,f=new Bt,l=new Bt,m=new Bt,g=new k,x=new k;function p(L,w,T){d.fromBufferAttribute(i,L),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,T),f.fromBufferAttribute(r,L),l.fromBufferAttribute(r,w),m.fromBufferAttribute(r,T),u.sub(d),h.sub(d),l.sub(f),m.sub(f);let v=1/(l.x*m.y-m.x*l.y);isFinite(v)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(h,-l.y).multiplyScalar(v),x.copy(h).multiplyScalar(l.x).addScaledVector(u,-m.x).multiplyScalar(v),a[L].add(g),a[w].add(g),a[T].add(g),c[L].add(x),c[w].add(x),c[T].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,w=M.length;L<w;++L){let T=M[L],v=T.start,y=T.count;for(let R=v,I=v+y;R<I;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let b=new k,_=new k,S=new k,E=new k;function C(L){S.fromBufferAttribute(s,L),E.copy(S);let w=a[L];b.copy(w),b.sub(S.multiplyScalar(S.dot(w))).normalize(),_.crossVectors(E,w);let v=_.dot(c[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,v)}for(let L=0,w=M.length;L<w;++L){let T=M[L],v=T.start,y=T.count;for(let R=v,I=v+y;R<I;R+=3)C(t.getX(R+0)),C(t.getX(R+1)),C(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,l=i.count;f<l;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,d=new k,u=new k,h=new k;if(t)for(let f=0,l=t.count;f<l;f+=3){let m=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),d.fromBufferAttribute(i,x),a.add(u),c.add(u),d.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(x,d.x,d.y,d.z)}else for(let f=0,l=e.count;f<l;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){let d=a.array,u=a.itemSize,h=a.normalized,f=new d.constructor(c.length*u),l=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?l=c[g]*a.data.stride+a.offset:l=c[g]*u;for(let p=0;p<u;p++)f[m++]=d[l++]}return new Ue(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],d=t(c,i);e.setAttribute(a,d)}let r=this.morphAttributes;for(let a in r){let c=[],d=r[a];for(let u=0,h=d.length;u<h;u++){let f=d[u],l=t(f,i);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let d=o[a];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let d in c)c[d]!==void 0&&(t[d]=c[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let d=i[c];t.data.attributes[c]=d.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],u=[];for(let h=0,f=d.length;h<f;h++){let l=d[h];u.push(l.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let d in s){let u=s[d];this.setAttribute(d,u.clone(e))}let r=t.morphAttributes;for(let d in r){let u=[],h=r[d];for(let f=0,l=h.length;f<l;f++)u.push(h[f].clone(e));this.morphAttributes[d]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let d=0,u=o.length;d<u;d++){let h=o[d];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vu=new qt,Wi=new es,go=new In,yu=new k,xo=new k,_o=new k,vo=new k,fc=new k,yo=new k,Mu=new k,Mo=new k,Kt=class extends ye{constructor(t=new ue,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){yo.set(0,0,0);for(let c=0,d=r.length;c<d;c++){let u=a[c],h=r[c];u!==0&&(fc.fromBufferAttribute(h,t),o?yo.addScaledVector(fc,u):yo.addScaledVector(fc.sub(e),u))}e.add(yo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(go.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(go,yu)===null||Wi.origin.distanceToSquared(yu)>(t.far-t.near)**2))&&(vu.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(vu),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,d=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],M=Math.max(x.start,l.start),b=Math.min(a.count,Math.min(x.start+x.count,l.start+l.count));for(let _=M,S=b;_<S;_+=3){let E=a.getX(_),C=a.getX(_+1),L=a.getX(_+2);s=bo(this,p,t,i,d,u,h,E,C,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,l.start),g=Math.min(a.count,l.start+l.count);for(let x=m,p=g;x<p;x+=3){let M=a.getX(x),b=a.getX(x+1),_=a.getX(x+2);s=bo(this,o,t,i,d,u,h,M,b,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],M=Math.max(x.start,l.start),b=Math.min(c.count,Math.min(x.start+x.count,l.start+l.count));for(let _=M,S=b;_<S;_+=3){let E=_,C=_+1,L=_+2;s=bo(this,p,t,i,d,u,h,E,C,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,l.start),g=Math.min(c.count,l.start+l.count);for(let x=m,p=g;x<p;x+=3){let M=x,b=x+1,_=x+2;s=bo(this,o,t,i,d,u,h,M,b,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Sm(n,t,e,i,s,r,o,a){let c;if(t.side===je?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ii,a),c===null)return null;Mo.copy(a),Mo.applyMatrix4(n.matrixWorld);let d=e.ray.origin.distanceTo(Mo);return d<e.near||d>e.far?null:{distance:d,point:Mo.clone(),object:n}}function bo(n,t,e,i,s,r,o,a,c,d){n.getVertexPosition(a,xo),n.getVertexPosition(c,_o),n.getVertexPosition(d,vo);let u=Sm(n,t,e,i,xo,_o,vo,Mu);if(u){let h=new k;Ji.getBarycoord(Mu,xo,_o,vo,h),s&&(u.uv=Ji.getInterpolatedAttribute(s,a,c,d,h,new Bt)),r&&(u.uv1=Ji.getInterpolatedAttribute(r,a,c,d,h,new Bt)),o&&(u.normal=Ji.getInterpolatedAttribute(o,a,c,d,h,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:d,normal:new k,materialIndex:0};Ji.getNormal(xo,_o,vo,f.normal),u.face=f,u.barycoord=h}return u}var de=class n extends ue{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],d=[],u=[],h=[],f=0,l=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2));function m(g,x,p,M,b,_,S,E,C,L,w){let T=_/C,v=S/L,y=_/2,R=S/2,I=E/2,N=C+1,O=L+1,q=0,z=0,it=new k;for(let ut=0;ut<O;ut++){let ft=ut*v-R;for(let Ut=0;Ut<N;Ut++){let H=Ut*T-y;it[g]=H*M,it[x]=ft*b,it[p]=I,d.push(it.x,it.y,it.z),it[g]=0,it[x]=0,it[p]=E>0?1:-1,u.push(it.x,it.y,it.z),h.push(Ut/C),h.push(1-ut/L),q+=1}}for(let ut=0;ut<L;ut++)for(let ft=0;ft<C;ft++){let Ut=f+ft+N*ut,H=f+ft+N*(ut+1),B=f+(ft+1)+N*(ut+1),U=f+(ft+1)+N*ut;c.push(Ut,H,U),c.push(H,B,U),z+=6}a.addGroup(l,z,w),l+=z,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function We(n){let t={};for(let e=0;e<n.length;e++){let i=Xs(n[e]);for(let s in i)t[s]=i[s]}return t}function wm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function If(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Tm={clone:Xs,merge:We},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},qo=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new k,bu=new Bt,Su=new Bt,cn=class extends qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,bu,Su),e.subVectors(Su,bu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,d=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/d,s*=o.width/c,i*=o.height/d}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rs=-90,Is=1,gl=class extends ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Rs,Is,t,e);s.layers=this.layers,this.add(s);let r=new cn(Rs,Is,t,e);r.layers=this.layers,this.add(r);let o=new cn(Rs,Is,t,e);o.layers=this.layers,this.add(o);let a=new cn(Rs,Is,t,e);a.layers=this.layers,this.add(a);let c=new cn(Rs,Is,t,e);c.layers=this.layers,this.add(c);let d=new cn(Rs,Is,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let d of e)this.remove(d);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,d,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,d),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,l),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},$o=class extends Qe{constructor(t,e,i,s,r,o,a,c,d,u){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,i,s,r,o,a,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xl=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $o(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new de(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Ci});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=Bn),new gl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},dc=new k,Cm=new k,Rm=new Xt,Cn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dc.subVectors(i,e).cross(Cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(dc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rm.getNormalMatrix(t),s=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new In,So=new k,Fr=class{constructor(t=new Cn,e=new Cn,i=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],d=s[4],u=s[5],h=s[6],f=s[7],l=s[8],m=s[9],g=s[10],x=s[11],p=s[12],M=s[13],b=s[14],_=s[15];if(i[0].setComponents(c-r,f-d,x-l,_-p).normalize(),i[1].setComponents(c+r,f+d,x+l,_+p).normalize(),i[2].setComponents(c+o,f+u,x+m,_+M).normalize(),i[3].setComponents(c-o,f-u,x-m,_-M).normalize(),i[4].setComponents(c-a,f-h,x-g,_-b).normalize(),e===ni)i[5].setComponents(c+a,f+h,x+g,_+b).normalize();else if(e===Vo)i[5].setComponents(a,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Im(n){let t=new WeakMap;function e(a,c){let d=a.array,u=a.usage,h=d.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,d,u),a.onUploadCallback();let l;if(d instanceof Float32Array)l=n.FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?l=n.HALF_FLOAT:l=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)l=n.SHORT;else if(d instanceof Uint32Array)l=n.UNSIGNED_INT;else if(d instanceof Int32Array)l=n.INT;else if(d instanceof Int8Array)l=n.BYTE;else if(d instanceof Uint8Array)l=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)l=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:l,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,d){let u=c.array,h=c.updateRanges;if(n.bindBuffer(d,a),h.length===0)n.bufferSubData(d,0,u);else{h.sort((l,m)=>l.start-m.start);let f=0;for(let l=1;l<h.length;l++){let m=h[f],g=h[l];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,h[f]=g)}h.length=f+1;for(let l=0,m=h.length;l<m;l++){let g=h[l];n.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let d=t.get(a);if(d===void 0)t.set(a,e(a,c));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,a,c),d.version=a.version}}return{get:s,remove:r,update:o}}var gn=class n extends ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),d=a+1,u=c+1,h=t/a,f=e/c,l=[],m=[],g=[],x=[];for(let p=0;p<u;p++){let M=p*f-o;for(let b=0;b<d;b++){let _=b*h-r;m.push(_,-M,0),g.push(0,0,1),x.push(b/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let b=M+d*p,_=M+d*(p+1),S=M+1+d*(p+1),E=M+1+d*p;l.push(b,_,E),l.push(_,S,E)}this.setIndex(l),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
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
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,t0=`#define PI 3.141592653589793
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
} // validated`,e0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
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
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,w0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,R0=`struct PhysicalMaterial {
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
}`,I0=`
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,$0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mg=`float getShadowMask() {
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
}`,gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`#include <common>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
}`,Bg=`#define DISTANCE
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
}`,kg=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,Kg=`#define NORMAL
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
}`,jg=`#define PHONG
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
}`,Qg=`#define PHONG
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
}`,t1=`#define STANDARD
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
}`,e1=`#define STANDARD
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
}`,n1=`#define TOON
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
}`,i1=`#define TOON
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
}`,s1=`uniform float size;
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
}`,r1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,a1=`uniform vec3 color;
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
}`,c1=`uniform float rotation;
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
}`,l1=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Pm,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Um,alphatest_fragment:Nm,alphatest_pars_fragment:Fm,aomap_fragment:Om,aomap_pars_fragment:Bm,batching_pars_vertex:km,batching_vertex:zm,begin_vertex:Vm,beginnormal_vertex:Hm,bsdfs:Gm,iridescence_fragment:Wm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:Zm,color_fragment:Jm,color_pars_fragment:Km,color_pars_vertex:jm,color_vertex:Qm,common:t0,cube_uv_reflection_fragment:e0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:o0,colorspace_fragment:a0,colorspace_pars_fragment:c0,envmap_fragment:l0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:f0,envmap_physical_pars_fragment:S0,envmap_vertex:d0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:x0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:v0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:M0,lights_pars_begin:b0,lights_toon_fragment:w0,lights_toon_pars_fragment:T0,lights_phong_fragment:E0,lights_phong_pars_fragment:A0,lights_physical_fragment:C0,lights_physical_pars_fragment:R0,lights_fragment_begin:I0,lights_fragment_maps:P0,lights_fragment_end:L0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:F0,map_fragment:O0,map_pars_fragment:B0,map_particle_fragment:k0,map_particle_pars_fragment:z0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:H0,morphinstance_vertex:G0,morphcolor_vertex:W0,morphnormal_vertex:X0,morphtarget_pars_vertex:q0,morphtarget_vertex:$0,normal_fragment_begin:Y0,normal_fragment_maps:Z0,normal_pars_fragment:J0,normal_pars_vertex:K0,normal_vertex:j0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:ng,iridescence_pars_fragment:ig,opaque_fragment:sg,packing:rg,premultiplied_alpha_fragment:og,project_vertex:ag,dithering_fragment:cg,dithering_pars_fragment:lg,roughnessmap_fragment:hg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:dg,shadowmap_vertex:pg,shadowmask_pars_fragment:mg,skinbase_vertex:gg,skinning_pars_vertex:xg,skinning_vertex:_g,skinnormal_vertex:vg,specularmap_fragment:yg,specularmap_pars_fragment:Mg,tonemapping_fragment:bg,tonemapping_pars_fragment:Sg,transmission_fragment:wg,transmission_pars_fragment:Tg,uv_pars_fragment:Eg,uv_pars_vertex:Ag,uv_vertex:Cg,worldpos_vertex:Rg,background_vert:Ig,background_frag:Pg,backgroundCube_vert:Lg,backgroundCube_frag:Dg,cube_vert:Ug,cube_frag:Ng,depth_vert:Fg,depth_frag:Og,distanceRGBA_vert:Bg,distanceRGBA_frag:kg,equirect_vert:zg,equirect_frag:Vg,linedashed_vert:Hg,linedashed_frag:Gg,meshbasic_vert:Wg,meshbasic_frag:Xg,meshlambert_vert:qg,meshlambert_frag:$g,meshmatcap_vert:Yg,meshmatcap_frag:Zg,meshnormal_vert:Jg,meshnormal_frag:Kg,meshphong_vert:jg,meshphong_frag:Qg,meshphysical_vert:t1,meshphysical_frag:e1,meshtoon_vert:n1,meshtoon_frag:i1,points_vert:s1,points_frag:r1,shadow_vert:o1,shadow_frag:a1,sprite_vert:c1,sprite_frag:l1},xt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},On={basic:{uniforms:We([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:We([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:We([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:We([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:We([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:We([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:We([xt.points,xt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:We([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:We([xt.common,xt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:We([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:We([xt.sprite,xt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:We([xt.common,xt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:We([xt.lights,xt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};On.physical={uniforms:We([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var wo={r:0,b:0,g:0},qi=new tn,h1=new qt;function u1(n,t,e,i,s,r,o){let a=new Ot(0),c=r===!0?0:1,d,u,h=null,f=0,l=null;function m(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function g(M){let b=!1,_=m(M);_===null?p(a,c):_&&_.isColor&&(p(_,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(M,b){let _=m(b);_&&(_.isCubeTexture||_.mapping===da)?(u===void 0&&(u=new Kt(new de(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Xs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),qi.copy(b.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(h1.makeRotationFromEuler(qi)),u.material.toneMapped=jt.getTransfer(_.colorSpace)!==re,(h!==_||f!==_.version||l!==n.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,l=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(d===void 0&&(d=new Kt(new gn(2,2),new Vn({name:"BackgroundMaterial",uniforms:Xs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=_,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.toneMapped=jt.getTransfer(_.colorSpace)!==re,_.matrixAutoUpdate===!0&&_.updateMatrix(),d.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||l!==n.toneMapping)&&(d.material.needsUpdate=!0,h=_,f=_.version,l=n.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null))}function p(M,b){M.getRGB(wo,If(n)),i.buffers.color.setClear(wo.r,wo.g,wo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:g,addToRenderList:x}}function f1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(T,v,y,R,I){let N=!1,O=h(R,y,v);r!==O&&(r=O,d(r.object)),N=l(T,R,y,I),N&&m(T,R,y,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(T,v,y,R),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return n.createVertexArray()}function d(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,v,y){let R=y.wireframe===!0,I=i[T.id];I===void 0&&(I={},i[T.id]=I);let N=I[v.id];N===void 0&&(N={},I[v.id]=N);let O=N[R];return O===void 0&&(O=f(c()),N[R]=O),O}function f(T){let v=[],y=[],R=[];for(let I=0;I<e;I++)v[I]=0,y[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:y,attributeDivisors:R,object:T,attributes:{},index:null}}function l(T,v,y,R){let I=r.attributes,N=v.attributes,O=0,q=y.getAttributes();for(let z in q)if(q[z].location>=0){let ut=I[z],ft=N[z];if(ft===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(ft=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(ft=T.instanceColor)),ut===void 0||ut.attribute!==ft||ft&&ut.data!==ft.data)return!0;O++}return r.attributesNum!==O||r.index!==R}function m(T,v,y,R){let I={},N=v.attributes,O=0,q=y.getAttributes();for(let z in q)if(q[z].location>=0){let ut=N[z];ut===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(ut=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(ut=T.instanceColor));let ft={};ft.attribute=ut,ut&&ut.data&&(ft.data=ut.data),I[z]=ft,O++}r.attributes=I,r.attributesNum=O,r.index=R}function g(){let T=r.newAttributes;for(let v=0,y=T.length;v<y;v++)T[v]=0}function x(T){p(T,0)}function p(T,v){let y=r.newAttributes,R=r.enabledAttributes,I=r.attributeDivisors;y[T]=1,R[T]===0&&(n.enableVertexAttribArray(T),R[T]=1),I[T]!==v&&(n.vertexAttribDivisor(T,v),I[T]=v)}function M(){let T=r.newAttributes,v=r.enabledAttributes;for(let y=0,R=v.length;y<R;y++)v[y]!==T[y]&&(n.disableVertexAttribArray(y),v[y]=0)}function b(T,v,y,R,I,N,O){O===!0?n.vertexAttribIPointer(T,v,y,I,N):n.vertexAttribPointer(T,v,y,R,I,N)}function _(T,v,y,R){g();let I=R.attributes,N=y.getAttributes(),O=v.defaultAttributeValues;for(let q in N){let z=N[q];if(z.location>=0){let it=I[q];if(it===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(it=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(it=T.instanceColor)),it!==void 0){let ut=it.normalized,ft=it.itemSize,Ut=t.get(it);if(Ut===void 0)continue;let H=Ut.buffer,B=Ut.type,U=Ut.bytesPerElement,$=B===n.INT||B===n.UNSIGNED_INT||it.gpuType===jl;if(it.isInterleavedBufferAttribute){let K=it.data,nt=K.stride,ot=it.offset;if(K.isInstancedInterleavedBuffer){for(let gt=0;gt<z.locationSize;gt++)p(z.location+gt,K.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let gt=0;gt<z.locationSize;gt++)x(z.location+gt);n.bindBuffer(n.ARRAY_BUFFER,H);for(let gt=0;gt<z.locationSize;gt++)b(z.location+gt,ft/z.locationSize,B,ut,nt*U,(ot+ft/z.locationSize*gt)*U,$)}else{if(it.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)p(z.location+K,it.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let K=0;K<z.locationSize;K++)x(z.location+K);n.bindBuffer(n.ARRAY_BUFFER,H);for(let K=0;K<z.locationSize;K++)b(z.location+K,ft/z.locationSize,B,ut,ft*U,ft/z.locationSize*K*U,$)}}else if(O!==void 0){let ut=O[q];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(z.location,ut);break;case 3:n.vertexAttrib3fv(z.location,ut);break;case 4:n.vertexAttrib4fv(z.location,ut);break;default:n.vertexAttrib1fv(z.location,ut)}}}}M()}function S(){L();for(let T in i){let v=i[T];for(let y in v){let R=v[y];for(let I in R)u(R[I].object),delete R[I];delete v[y]}delete i[T]}}function E(T){if(i[T.id]===void 0)return;let v=i[T.id];for(let y in v){let R=v[y];for(let I in R)u(R[I].object),delete R[I];delete v[y]}delete i[T.id]}function C(T){for(let v in i){let y=i[v];if(y[T.id]===void 0)continue;let R=y[T.id];for(let I in R)u(R[I].object),delete R[I];delete y[T.id]}}function L(){w(),o=!0,r!==s&&(r=s,d(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:x,disableUnusedAttributes:M}}function d1(n,t,e){let i;function s(d){i=d}function r(d,u){n.drawArrays(i,d,u),e.update(u,i,1)}function o(d,u,h){h!==0&&(n.drawArraysInstanced(i,d,u,h),e.update(u,i,h))}function a(d,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,u,0,h);let l=0;for(let m=0;m<h;m++)l+=u[m];e.update(l,i,1)}function c(d,u,h,f){if(h===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let m=0;m<d.length;m++)o(d[m],u[m],f[m]);else{l.multiDrawArraysInstancedWEBGL(i,d,0,u,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g]*f[g];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function p1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==mn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===Gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ri&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Rn&&!L)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),l=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:l,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:S,maxSamples:E}}function m1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Cn,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let l=h.length!==0||f||i!==0||s;return s=f,i=h.length,l},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,l){let m=h.clippingPlanes,g=h.clipIntersection,x=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!x)r?u(null):d();else{let M=r?0:i,b=M*4,_=p.clippingState||null;c.value=_,_=u(m,f,b,l);for(let S=0;S!==b;++S)_[S]=e[S];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function d(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,l,m){let g=h!==null?h.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=l+g*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let b=0,_=l;b!==g;++b,_+=4)o.copy(h[b]).applyMatrix4(M,a),o.normal.toArray(x,_),x[_+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function g1(n){let t=new WeakMap;function e(o,a){return a===Fc?o.mapping=zs:a===Oc&&(o.mapping=Vs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fc||a===Oc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let d=new xl(c.height);return d.fromEquirectangularTexture(n,o),t.set(o,d),o.addEventListener("dispose",s),e(d.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var qs=class extends qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Us=4,wu=[.125,.215,.35,.446,.526,.582],Ki=20,pc=new qs,Tu=new Ot,mc=null,gc=0,xc=0,_c=!1,Yi=(1+Math.sqrt(5))/2,Ps=1/Yi,Eu=[new k(-Yi,Ps,0),new k(Yi,Ps,0),new k(-Ps,0,Yi),new k(Ps,0,Yi),new k(0,Yi,-Ps),new k(0,Yi,Ps),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mc,gc,xc),this._renderer.xr.enabled=_c,t.scissorTest=!1,To(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Gr,format:mn,colorSpace:Zs,depthBuffer:!1},s=Au(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Au(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x1(r)),this._blurMaterial=_1(r,t,e)}return s}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,pc)}_sceneToCubeUV(t,e,i,s){let a=new cn(90,1,e,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Tu),u.toneMapping=Ri,u.autoClear=!1;let l=new xe({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new Kt(new de,l),g=!1,x=t.background;x?x.isColor&&(l.color.copy(x),t.background=null,g=!0):(l.color.copy(Tu),g=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(d[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,d[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,d[p]));let b=this._cubeSize;To(s,M*b,p>2?b:0,b,b),u.setRenderTarget(s),g&&u.render(m,a),u.render(t,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===zs||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;To(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,pc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Eu[(s-r-1)%Eu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Kt(this._lodPlanes[s],d),f=d.uniforms,l=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*Ki-1),g=r/m,x=isFinite(r)?1+Math.floor(u*g):Ki;x>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ki}`);let p=[],M=0;for(let C=0;C<Ki;++C){let L=C/g,w=Math.exp(-L*L/2);p.push(w),C===0?M+=w:C<x&&(M+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-i;let _=this._sizeLods[s],S=3*_*(s>b-Us?s-b+Us:0),E=4*(this._cubeSize-_);To(e,S,E,3*_,2*_),c.setRenderTarget(e),c.render(h,pc)}};function x1(n){let t=[],e=[],i=[],s=n,r=n-Us+1+wu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Us?c=wu[o-n+Us-1]:o===0&&(c=0),i.push(c);let d=1/(a-2),u=-d,h=1+d,f=[u,u,h,u,h,h,u,u,h,h,u,h],l=6,m=6,g=3,x=2,p=1,M=new Float32Array(g*m*l),b=new Float32Array(x*m*l),_=new Float32Array(p*m*l);for(let E=0;E<l;E++){let C=E%3*2/3-1,L=E>2?0:-1,w=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];M.set(w,g*m*E),b.set(f,x*m*E);let T=[E,E,E,E,E,E];_.set(T,p*m*E)}let S=new ue;S.setAttribute("position",new Ue(M,g)),S.setAttribute("uv",new Ue(b,x)),S.setAttribute("faceIndex",new Ue(_,p)),t.push(S),s>Us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Au(n,t,e){let i=new oi(n,t,e);return i.texture.mapping=da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function To(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function _1(n,t,e){let i=new Float32Array(Ki),s=new k(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Cu(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ru(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function v1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,d=c===Fc||c===Oc,u=c===zs||c===Vs;if(d||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Yo(n)),h=d?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let l=a.image;return d&&l&&l.height>0||u&&l&&s(l)?(e===null&&(e=new Yo(n)),h=d?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,d=6;for(let u=0;u<d;u++)a[u]!==void 0&&c++;return c===d}function r(a){let c=a.target;c.removeEventListener("dispose",r);let d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function y1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Er("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function M1(n,t,e,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let g=f.morphAttributes[m];for(let x=0,p=g.length;x<p;x++)t.remove(g[x])}f.removeEventListener("dispose",o),delete s[f.id];let l=r.get(f);l&&(t.remove(l),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let m in f)t.update(f[m],n.ARRAY_BUFFER);let l=h.morphAttributes;for(let m in l){let g=l[m];for(let x=0,p=g.length;x<p;x++)t.update(g[x],n.ARRAY_BUFFER)}}function d(h){let f=[],l=h.index,m=h.attributes.position,g=0;if(l!==null){let M=l.array;g=l.version;for(let b=0,_=M.length;b<_;b+=3){let S=M[b+0],E=M[b+1],C=M[b+2];f.push(S,E,E,C,C,S)}}else if(m!==void 0){let M=m.array;g=m.version;for(let b=0,_=M.length/3-1;b<_;b+=3){let S=b+0,E=b+1,C=b+2;f.push(S,E,E,C,C,S)}}else return;let x=new(Cf(f)?Xo:Ws)(f,1);x.version=g;let p=r.get(h);p&&t.remove(p),r.set(h,x)}function u(h){let f=r.get(h);if(f){let l=h.index;l!==null&&f.version<l.version&&d(h)}else d(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function b1(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,l){n.drawElements(i,l,r,f*o),e.update(l,i,1)}function d(f,l,m){m!==0&&(n.drawElementsInstanced(i,l,r,f*o,m),e.update(l,i,m))}function u(f,l,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=l[p];e.update(x,i,1)}function h(f,l,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)d(f[p]/o,l[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(i,l,0,r,f,0,g,0,m);let p=0;for(let M=0;M<m;M++)p+=l[M]*g[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function S1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function w1(n,t,e){let i=new WeakMap,s=new he;function r(o,a,c){let d=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let w=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let l=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;l===!0&&(b=1),m===!0&&(b=2),g===!0&&(b=3);let _=a.attributes.position.count*b,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*S*4*h),C=new Wo(E,_,S,h);C.type=Rn,C.needsUpdate=!0;let L=b*4;for(let T=0;T<h;T++){let v=x[T],y=p[T],R=M[T],I=_*S*4*T;for(let N=0;N<v.count;N++){let O=N*L;l===!0&&(s.fromBufferAttribute(v,N),E[I+O+0]=s.x,E[I+O+1]=s.y,E[I+O+2]=s.z,E[I+O+3]=0),m===!0&&(s.fromBufferAttribute(y,N),E[I+O+4]=s.x,E[I+O+5]=s.y,E[I+O+6]=s.z,E[I+O+7]=0),g===!0&&(s.fromBufferAttribute(R,N),E[I+O+8]=s.x,E[I+O+9]=s.y,E[I+O+10]=s.z,E[I+O+11]=R.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new Bt(_,S)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let l=0;for(let g=0;g<d.length;g++)l+=d[g];let m=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",d)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function T1(n,t,e,i){let s=new WeakMap;function r(c){let d=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==d&&(t.update(h),s.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return h}function o(){s=new WeakMap}function a(c){let d=c.target;d.removeEventListener("dispose",a),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}var Zo=class extends Qe{constructor(t,e,i,s,r,o,a,c,d,u=Fs){if(u!==Fs&&u!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Fs&&(i=ts),i===void 0&&u===Gs&&(i=Hs),super(null,s,r,o,a,c,u,i,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Lf=new Qe,Iu=new Zo(1,1),Df=new Wo,Uf=new ml,Nf=new $o,Pu=[],Lu=[],Du=new Float32Array(16),Uu=new Float32Array(9),Nu=new Float32Array(4);function Js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Se(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function we(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ma(n,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function E1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function A1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2fv(this.addr,t),we(e,t)}}function C1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;n.uniform3fv(this.addr,t),we(e,t)}}function R1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4fv(this.addr,t),we(e,t)}}function I1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Se(e,i))return;Nu.set(i),n.uniformMatrix2fv(this.addr,!1,Nu),we(e,i)}}function P1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Se(e,i))return;Uu.set(i),n.uniformMatrix3fv(this.addr,!1,Uu),we(e,i)}}function L1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Se(e,i))return;Du.set(i),n.uniformMatrix4fv(this.addr,!1,Du),we(e,i)}}function D1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function U1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2iv(this.addr,t),we(e,t)}}function N1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;n.uniform3iv(this.addr,t),we(e,t)}}function F1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4iv(this.addr,t),we(e,t)}}function O1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function B1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2uiv(this.addr,t),we(e,t)}}function k1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;n.uniform3uiv(this.addr,t),we(e,t)}}function z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4uiv(this.addr,t),we(e,t)}}function V1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Iu.compareFunction=Af,r=Iu):r=Lf,e.setTexture2D(t||r,s)}function H1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Uf,s)}function G1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Nf,s)}function W1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Df,s)}function X1(n){switch(n){case 5126:return E1;case 35664:return A1;case 35665:return C1;case 35666:return R1;case 35674:return I1;case 35675:return P1;case 35676:return L1;case 5124:case 35670:return D1;case 35667:case 35671:return U1;case 35668:case 35672:return N1;case 35669:case 35673:return F1;case 5125:return O1;case 36294:return B1;case 36295:return k1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return W1}}function q1(n,t){n.uniform1fv(this.addr,t)}function $1(n,t){let e=Js(t,this.size,2);n.uniform2fv(this.addr,e)}function Y1(n,t){let e=Js(t,this.size,3);n.uniform3fv(this.addr,e)}function Z1(n,t){let e=Js(t,this.size,4);n.uniform4fv(this.addr,e)}function J1(n,t){let e=Js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function K1(n,t){let e=Js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function j1(n,t){let e=Js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Q1(n,t){n.uniform1iv(this.addr,t)}function tx(n,t){n.uniform2iv(this.addr,t)}function ex(n,t){n.uniform3iv(this.addr,t)}function nx(n,t){n.uniform4iv(this.addr,t)}function ix(n,t){n.uniform1uiv(this.addr,t)}function sx(n,t){n.uniform2uiv(this.addr,t)}function rx(n,t){n.uniform3uiv(this.addr,t)}function ox(n,t){n.uniform4uiv(this.addr,t)}function ax(n,t,e){let i=this.cache,s=t.length,r=ma(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Lf,r[o])}function cx(n,t,e){let i=this.cache,s=t.length,r=ma(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Uf,r[o])}function lx(n,t,e){let i=this.cache,s=t.length,r=ma(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nf,r[o])}function hx(n,t,e){let i=this.cache,s=t.length,r=ma(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Df,r[o])}function ux(n){switch(n){case 5126:return q1;case 35664:return $1;case 35665:return Y1;case 35666:return Z1;case 35674:return J1;case 35675:return K1;case 35676:return j1;case 5124:case 35670:return Q1;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return hx}}var _l=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=X1(e.type)}},vl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ux(e.type)}},yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},vc=/(\w+)(\])?(\[|\.)?/g;function Fu(n,t){n.seq.push(t),n.map[t.id]=t}function fx(n,t,e){let i=n.name,s=i.length;for(vc.lastIndex=0;;){let r=vc.exec(i),o=vc.lastIndex,a=r[1],c=r[2]==="]",d=r[3];if(c&&(a=a|0),d===void 0||d==="["&&o+2===s){Fu(e,d===void 0?new _l(a,n,t):new vl(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new yl(a),Fu(e,h)),e=h}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);fx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ou(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var dx=37297,px=0;function mx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Bu=new Xt;function gx(n){jt._getMatrix(Bu,jt.workingColorSpace,n);let t=`mat3( ${Bu.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case pa:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ku(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+mx(n.getShaderSource(t),o)}else return s}function xx(n,t){let e=gx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _x(n,t){let e;switch(t){case Ap:e="Linear";break;case Cp:e="Reinhard";break;case Rp:e="Cineon";break;case Ip:e="ACESFilmic";break;case Lp:e="AgX";break;case Dp:e="Neutral";break;case Pp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eo=new k;function vx(){jt.getLuminanceCoefficients(Eo);let n=Eo.x.toFixed(4),t=Eo.y.toFixed(4),e=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function Mx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function bx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ar(n){return n!==""}function zu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(n){return n.replace(Sx,Tx)}var wx=new Map;function Tx(n,t){let e=Yt[t];if(e===void 0){let i=wx.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ml(e)}var Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(n){return n.replace(Ex,Ax)}function Ax(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Cx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===pf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Rx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zs:case Vs:t="ENVMAP_TYPE_CUBE";break;case da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ix(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Vs&&(t="ENVMAP_MODE_REFRACTION"),t}function Px(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mf:t="ENVMAP_BLENDING_MULTIPLY";break;case Tp:t="ENVMAP_BLENDING_MIX";break;case Ep:t="ENVMAP_BLENDING_ADD";break}return t}function Lx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Dx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Cx(e),d=Rx(e),u=Ix(e),h=Px(e),f=Lx(e),l=yx(e),m=Mx(r),g=s.createProgram(),x,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ar).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ar).join(`
`),p.length>0&&(p+=`
`)):(x=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),p=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?_x("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,xx("linearToOutputTexel",e.outputColorSpace),vx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),o=Ml(o),o=zu(o,e),o=Vu(o,e),a=Ml(a),a=zu(a,e),a=Vu(a,e),o=Hu(o),a=Hu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+x+o,_=M+p+a,S=Ou(s,s.VERTEX_SHADER,b),E=Ou(s,s.FRAGMENT_SHADER,_);s.attachShader(g,S),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(v){if(n.debug.checkShaderErrors){let y=s.getProgramInfoLog(g).trim(),R=s.getShaderInfoLog(S).trim(),I=s.getShaderInfoLog(E).trim(),N=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,E);else{let q=ku(s,S,"vertex"),z=ku(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+y+`
`+q+`
`+z)}else y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",y):(R===""||I==="")&&(O=!1);O&&(v.diagnostics={runnable:N,programLog:y,vertexShader:{log:R,prefix:x},fragmentShader:{log:I,prefix:p}})}s.deleteShader(S),s.deleteShader(E),L=new Bs(s,g),w=bx(s,g)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,dx)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=px++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var Ux=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sl(t),e.set(t,i)),i}},Sl=class{constructor(t){this.id=Ux++,this.code=t,this.usedTimes=0}};function Nx(n,t,e,i,s,r,o){let a=new Nr,c=new bl,d=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,l=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return d.add(w),w===0?"uv":`uv${w}`}function x(w,T,v,y,R){let I=y.fog,N=R.geometry,O=w.isMeshStandardMaterial?y.environment:null,q=(w.isMeshStandardMaterial?e:t).get(w.envMap||O),z=q&&q.mapping===da?q.image.height:null,it=m[w.type];w.precision!==null&&(l=s.getMaxPrecision(w.precision),l!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",l,"instead."));let ut=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ft=ut!==void 0?ut.length:0,Ut=0;N.morphAttributes.position!==void 0&&(Ut=1),N.morphAttributes.normal!==void 0&&(Ut=2),N.morphAttributes.color!==void 0&&(Ut=3);let H,B,U,$;if(it){let se=On[it];H=se.vertexShader,B=se.fragmentShader}else H=w.vertexShader,B=w.fragmentShader,c.update(w),U=c.getVertexShaderID(w),$=c.getFragmentShaderID(w);let K=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),ot=R.isInstancedMesh===!0,gt=R.isBatchedMesh===!0,Rt=!!w.map,Tt=!!w.matcap,kt=!!q,F=!!w.aoMap,ht=!!w.lightMap,st=!!w.bumpMap,tt=!!w.normalMap,ct=!!w.displacementMap,yt=!!w.emissiveMap,pt=!!w.metalnessMap,D=!!w.roughnessMap,A=w.anisotropy>0,X=w.clearcoat>0,j=w.dispersion>0,at=w.iridescence>0,et=w.sheen>0,It=w.transmission>0,_t=A&&!!w.anisotropyMap,J=X&&!!w.clearcoatMap,zt=X&&!!w.clearcoatNormalMap,lt=X&&!!w.clearcoatRoughnessMap,St=at&&!!w.iridescenceMap,Et=at&&!!w.iridescenceThicknessMap,Nt=et&&!!w.sheenColorMap,Ct=et&&!!w.sheenRoughnessMap,Jt=!!w.specularMap,Ht=!!w.specularColorMap,te=!!w.specularIntensityMap,V=It&&!!w.transmissionMap,vt=It&&!!w.thicknessMap,Q=!!w.gradientMap,rt=!!w.alphaMap,wt=w.alphaTest>0,Mt=!!w.alphaHash,Gt=!!w.extensions,ge=Ri;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ge=n.toneMapping);let Oe={shaderID:it,shaderType:w.type,shaderName:w.name,vertexShader:H,fragmentShader:B,defines:w.defines,customVertexShaderID:U,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:l,batching:gt,batchingColor:gt&&R._colorsTexture!==null,instancing:ot,instancingColor:ot&&R.instanceColor!==null,instancingMorph:ot&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Zs,alphaToCoverage:!!w.alphaToCoverage,map:Rt,matcap:Tt,envMap:kt,envMapMode:kt&&q.mapping,envMapCubeUVHeight:z,aoMap:F,lightMap:ht,bumpMap:st,normalMap:tt,displacementMap:f&&ct,emissiveMap:yt,normalMapObjectSpace:tt&&w.normalMapType===Bp,normalMapTangentSpace:tt&&w.normalMapType===Ef,metalnessMap:pt,roughnessMap:D,anisotropy:A,anisotropyMap:_t,clearcoat:X,clearcoatMap:J,clearcoatNormalMap:zt,clearcoatRoughnessMap:lt,dispersion:j,iridescence:at,iridescenceMap:St,iridescenceThicknessMap:Et,sheen:et,sheenColorMap:Nt,sheenRoughnessMap:Ct,specularMap:Jt,specularColorMap:Ht,specularIntensityMap:te,transmission:It,transmissionMap:V,thicknessMap:vt,gradientMap:Q,opaque:w.transparent===!1&&w.blending===Ns&&w.alphaToCoverage===!1,alphaMap:rt,alphaTest:wt,alphaHash:Mt,combine:w.combine,mapUv:Rt&&g(w.map.channel),aoMapUv:F&&g(w.aoMap.channel),lightMapUv:ht&&g(w.lightMap.channel),bumpMapUv:st&&g(w.bumpMap.channel),normalMapUv:tt&&g(w.normalMap.channel),displacementMapUv:ct&&g(w.displacementMap.channel),emissiveMapUv:yt&&g(w.emissiveMap.channel),metalnessMapUv:pt&&g(w.metalnessMap.channel),roughnessMapUv:D&&g(w.roughnessMap.channel),anisotropyMapUv:_t&&g(w.anisotropyMap.channel),clearcoatMapUv:J&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:zt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&g(w.sheenRoughnessMap.channel),specularMapUv:Jt&&g(w.specularMap.channel),specularColorMapUv:Ht&&g(w.specularColorMap.channel),specularIntensityMapUv:te&&g(w.specularIntensityMap.channel),transmissionMapUv:V&&g(w.transmissionMap.channel),thicknessMapUv:vt&&g(w.thicknessMap.channel),alphaMapUv:rt&&g(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(tt||A),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(Rt||rt),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:nt,skinning:R.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ut,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:Rt&&w.map.isVideoTexture===!0&&jt.getTransfer(w.map.colorSpace)===re,decodeVideoTextureEmissive:yt&&w.emissiveMap.isVideoTexture===!0&&jt.getTransfer(w.emissiveMap.colorSpace)===re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Xe,flipSided:w.side===je,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Gt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&w.extensions.multiDraw===!0||gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Oe.vertexUv1s=d.has(1),Oe.vertexUv2s=d.has(2),Oe.vertexUv3s=d.has(3),d.clear(),Oe}function p(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let v in w.defines)T.push(v),T.push(w.defines[v]);return w.isRawShaderMaterial===!1&&(M(T,w),b(T,w),T.push(n.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function M(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function b(w,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let T=m[w.type],v;if(T){let y=On[T];v=Tm.clone(y.uniforms)}else v=w.uniforms;return v}function S(w,T){let v;for(let y=0,R=u.length;y<R;y++){let I=u[y];if(I.cacheKey===T){v=I,++v.usedTimes;break}}return v===void 0&&(v=new Dx(n,T,w,r),u.push(v)),v}function E(w){if(--w.usedTimes===0){let T=u.indexOf(w);u[T]=u[u.length-1],u.pop(),w.destroy()}}function C(w){c.remove(w)}function L(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:E,releaseShaderCache:C,programs:u,dispose:L}}function Fx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ox(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Wu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,l,m,g,x){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:l,groupOrder:m,renderOrder:h.renderOrder,z:g,group:x},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=l,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=g,p.group=x),t++,p}function a(h,f,l,m,g,x){let p=o(h,f,l,m,g,x);l.transmission>0?i.push(p):l.transparent===!0?s.push(p):e.push(p)}function c(h,f,l,m,g,x){let p=o(h,f,l,m,g,x);l.transmission>0?i.unshift(p):l.transparent===!0?s.unshift(p):e.unshift(p)}function d(h,f){e.length>1&&e.sort(h||Ox),i.length>1&&i.sort(f||Wu),s.length>1&&s.sort(f||Wu)}function u(){for(let h=t,f=n.length;h<f;h++){let l=n[h];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:d}}function Bx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Xu,n.set(i,[o])):s>=r.length?(o=new Xu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function kx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Ot};break;case"SpotLight":e={position:new k,direction:new k,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function zx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Vx=0;function Hx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gx(n){let t=new kx,e=zx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new k);let s=new k,r=new qt,o=new qt;function a(d){let u=0,h=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let l=0,m=0,g=0,x=0,p=0,M=0,b=0,_=0,S=0,E=0,C=0;d.sort(Hx);for(let w=0,T=d.length;w<T;w++){let v=d[w],y=v.color,R=v.intensity,I=v.distance,N=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)u+=y.r*R,h+=y.g*R,f+=y.b*R;else if(v.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(v.sh.coefficients[O],R);C++}else if(v.isDirectionalLight){let O=t.get(v);if(O.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let q=v.shadow,z=e.get(v);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,i.directionalShadow[l]=z,i.directionalShadowMap[l]=N,i.directionalShadowMatrix[l]=v.shadow.matrix,M++}i.directional[l]=O,l++}else if(v.isSpotLight){let O=t.get(v);O.position.setFromMatrixPosition(v.matrixWorld),O.color.copy(y).multiplyScalar(R),O.distance=I,O.coneCos=Math.cos(v.angle),O.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),O.decay=v.decay,i.spot[g]=O;let q=v.shadow;if(v.map&&(i.spotLightMap[S]=v.map,S++,q.updateMatrices(v),v.castShadow&&E++),i.spotLightMatrix[g]=q.matrix,v.castShadow){let z=e.get(v);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,i.spotShadow[g]=z,i.spotShadowMap[g]=N,_++}g++}else if(v.isRectAreaLight){let O=t.get(v);O.color.copy(y).multiplyScalar(R),O.halfWidth.set(v.width*.5,0,0),O.halfHeight.set(0,v.height*.5,0),i.rectArea[x]=O,x++}else if(v.isPointLight){let O=t.get(v);if(O.color.copy(v.color).multiplyScalar(v.intensity),O.distance=v.distance,O.decay=v.decay,v.castShadow){let q=v.shadow,z=e.get(v);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=v.shadow.matrix,b++}i.point[m]=O,m++}else if(v.isHemisphereLight){let O=t.get(v);O.skyColor.copy(v.color).multiplyScalar(R),O.groundColor.copy(v.groundColor).multiplyScalar(R),i.hemi[p]=O,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let L=i.hash;(L.directionalLength!==l||L.pointLength!==m||L.spotLength!==g||L.rectAreaLength!==x||L.hemiLength!==p||L.numDirectionalShadows!==M||L.numPointShadows!==b||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==C)&&(i.directional.length=l,i.spot.length=g,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,L.directionalLength=l,L.pointLength=m,L.spotLength=g,L.rectAreaLength=x,L.hemiLength=p,L.numDirectionalShadows=M,L.numPointShadows=b,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=C,i.version=Vx++)}function c(d,u){let h=0,f=0,l=0,m=0,g=0,x=u.matrixWorldInverse;for(let p=0,M=d.length;p<M;p++){let b=d[p];if(b.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),h++}else if(b.isSpotLight){let _=i.spot[l];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),l++}else if(b.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),f++}else if(b.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:i}}function qu(n){let t=new Gx(n),e=[],i=[];function s(u){d.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Wx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qu(n),t.set(s,[a])):r>=o.length?(a=new qu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var wl=class extends ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`;function $x(n,t,e){let i=new Fr,s=new Bt,r=new Bt,o=new he,a=new wl({depthPacking:Op}),c=new Tl,d={},u=e.maxTextureSize,h={[Ii]:je,[je]:Ii,[Xe]:Xe},f=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Xx,fragmentShader:qx}),l=f.clone();l.defines.HORIZONTAL_PASS=1;let m=new ue;m.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Kt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pf;let p=this.type;this.render=function(E,C,L){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;let w=n.getRenderTarget(),T=n.getActiveCubeFace(),v=n.getActiveMipmapLevel(),y=n.state;y.setBlending(Ci),y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let R=p!==ei&&this.type===ei,I=p===ei&&this.type!==ei;for(let N=0,O=E.length;N<O;N++){let q=E[N],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let it=z.getFrameExtents();if(s.multiply(it),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/it.x),s.x=r.x*it.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/it.y),s.y=r.y*it.y,z.mapSize.y=r.y)),z.map===null||R===!0||I===!0){let ft=this.type!==ei?{minFilter:ln,magFilter:ln}:{};z.map!==null&&z.map.dispose(),z.map=new oi(s.x,s.y,ft),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let ut=z.getViewportCount();for(let ft=0;ft<ut;ft++){let Ut=z.getViewport(ft);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),y.viewport(o),z.updateMatrices(q,ft),i=z.getFrustum(),_(C,L,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===ei&&M(z,L),z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(w,T,v)};function M(E,C){let L=t.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,l.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,l.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new oi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,L,f,g,null),l.uniforms.shadow_pass.value=E.mapPass.texture,l.uniforms.resolution.value=E.mapSize,l.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,L,l,g,null)}function b(E,C,L,w){let T=null,v=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(v!==void 0)T=v;else if(T=L.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let y=T.uuid,R=C.uuid,I=d[y];I===void 0&&(I={},d[y]=I);let N=I[R];N===void 0&&(N=T.clone(),I[R]=N,C.addEventListener("dispose",S)),T=N}if(T.visible=C.visible,T.wireframe=C.wireframe,w===ei?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:h[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let y=n.properties.get(T);y.light=L}return T}function _(E,C,L,w,T){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===ei)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let R=t.update(E),I=E.material;if(Array.isArray(I)){let N=R.groups;for(let O=0,q=N.length;O<q;O++){let z=N[O],it=I[z.materialIndex];if(it&&it.visible){let ut=b(E,it,w,T);E.onBeforeShadow(n,E,C,L,R,ut,z),n.renderBufferDirect(L,null,R,ut,E,z),E.onAfterShadow(n,E,C,L,R,ut,z)}}}else if(I.visible){let N=b(E,I,w,T);E.onBeforeShadow(n,E,C,L,R,N,null),n.renderBufferDirect(L,null,R,N,E,null),E.onAfterShadow(n,E,C,L,R,N,null)}}let y=E.children;for(let R=0,I=y.length;R<I;R++)_(y[R],C,L,w,T)}function S(E){E.target.removeEventListener("dispose",S);for(let L in d){let w=d[L],T=E.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}var Yx={[Rc]:Ic,[Pc]:Uc,[Lc]:Nc,[ks]:Dc,[Ic]:Rc,[Uc]:Pc,[Nc]:Lc,[Dc]:ks};function Zx(n,t){function e(){let V=!1,vt=new he,Q=null,rt=new he(0,0,0,0);return{setMask:function(wt){Q!==wt&&!V&&(n.colorMask(wt,wt,wt,wt),Q=wt)},setLocked:function(wt){V=wt},setClear:function(wt,Mt,Gt,ge,Oe){Oe===!0&&(wt*=ge,Mt*=ge,Gt*=ge),vt.set(wt,Mt,Gt,ge),rt.equals(vt)===!1&&(n.clearColor(wt,Mt,Gt,ge),rt.copy(vt))},reset:function(){V=!1,Q=null,rt.set(-1,0,0,0)}}}function i(){let V=!1,vt=!1,Q=null,rt=null,wt=null;return{setReversed:function(Mt){if(vt!==Mt){let Gt=t.get("EXT_clip_control");vt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let ge=wt;wt=null,this.setClear(ge)}vt=Mt},getReversed:function(){return vt},setTest:function(Mt){Mt?K(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(Mt){Q!==Mt&&!V&&(n.depthMask(Mt),Q=Mt)},setFunc:function(Mt){if(vt&&(Mt=Yx[Mt]),rt!==Mt){switch(Mt){case Rc:n.depthFunc(n.NEVER);break;case Ic:n.depthFunc(n.ALWAYS);break;case Pc:n.depthFunc(n.LESS);break;case ks:n.depthFunc(n.LEQUAL);break;case Lc:n.depthFunc(n.EQUAL);break;case Dc:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=Mt}},setLocked:function(Mt){V=Mt},setClear:function(Mt){wt!==Mt&&(vt&&(Mt=1-Mt),n.clearDepth(Mt),wt=Mt)},reset:function(){V=!1,Q=null,rt=null,wt=null,vt=!1}}}function s(){let V=!1,vt=null,Q=null,rt=null,wt=null,Mt=null,Gt=null,ge=null,Oe=null;return{setTest:function(se){V||(se?K(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(se){vt!==se&&!V&&(n.stencilMask(se),vt=se)},setFunc:function(se,Sn,Yn){(Q!==se||rt!==Sn||wt!==Yn)&&(n.stencilFunc(se,Sn,Yn),Q=se,rt=Sn,wt=Yn)},setOp:function(se,Sn,Yn){(Mt!==se||Gt!==Sn||ge!==Yn)&&(n.stencilOp(se,Sn,Yn),Mt=se,Gt=Sn,ge=Yn)},setLocked:function(se){V=se},setClear:function(se){Oe!==se&&(n.clearStencil(se),Oe=se)},reset:function(){V=!1,vt=null,Q=null,rt=null,wt=null,Mt=null,Gt=null,ge=null,Oe=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,d=new WeakMap,u={},h={},f=new WeakMap,l=[],m=null,g=!1,x=null,p=null,M=null,b=null,_=null,S=null,E=null,C=new Ot(0,0,0),L=0,w=!1,T=null,v=null,y=null,R=null,I=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=q>=2);let it=null,ut={},ft=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),H=new he().fromArray(ft),B=new he().fromArray(Ut);function U(V,vt,Q,rt){let wt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(V,Mt),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<Q;Gt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(vt+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return Mt}let $={};$[n.TEXTURE_2D]=U(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=U(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=U(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=U(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(ks),st(!1),tt($h),K(n.CULL_FACE),F(Ci);function K(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function nt(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function ot(V,vt){return h[V]!==vt?(n.bindFramebuffer(V,vt),h[V]=vt,V===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=vt),V===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function gt(V,vt){let Q=l,rt=!1;if(V){Q=f.get(vt),Q===void 0&&(Q=[],f.set(vt,Q));let wt=V.textures;if(Q.length!==wt.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Gt=wt.length;Mt<Gt;Mt++)Q[Mt]=n.COLOR_ATTACHMENT0+Mt;Q.length=wt.length,rt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,rt=!0);rt&&n.drawBuffers(Q)}function Rt(V){return m!==V?(n.useProgram(V),m=V,!0):!1}let Tt={[Zi]:n.FUNC_ADD,[cp]:n.FUNC_SUBTRACT,[lp]:n.FUNC_REVERSE_SUBTRACT};Tt[hp]=n.MIN,Tt[up]=n.MAX;let kt={[fp]:n.ZERO,[dp]:n.ONE,[pp]:n.SRC_COLOR,[Ac]:n.SRC_ALPHA,[yp]:n.SRC_ALPHA_SATURATE,[_p]:n.DST_COLOR,[gp]:n.DST_ALPHA,[mp]:n.ONE_MINUS_SRC_COLOR,[Cc]:n.ONE_MINUS_SRC_ALPHA,[vp]:n.ONE_MINUS_DST_COLOR,[xp]:n.ONE_MINUS_DST_ALPHA,[Mp]:n.CONSTANT_COLOR,[bp]:n.ONE_MINUS_CONSTANT_COLOR,[Sp]:n.CONSTANT_ALPHA,[wp]:n.ONE_MINUS_CONSTANT_ALPHA};function F(V,vt,Q,rt,wt,Mt,Gt,ge,Oe,se){if(V===Ci){g===!0&&(nt(n.BLEND),g=!1);return}if(g===!1&&(K(n.BLEND),g=!0),V!==ap){if(V!==x||se!==w){if((p!==Zi||_!==Zi)&&(n.blendEquation(n.FUNC_ADD),p=Zi,_=Zi),se)switch(V){case Ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case si:n.blendFunc(n.ONE,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case si:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,b=null,S=null,E=null,C.set(0,0,0),L=0,x=V,w=se}return}wt=wt||vt,Mt=Mt||Q,Gt=Gt||rt,(vt!==p||wt!==_)&&(n.blendEquationSeparate(Tt[vt],Tt[wt]),p=vt,_=wt),(Q!==M||rt!==b||Mt!==S||Gt!==E)&&(n.blendFuncSeparate(kt[Q],kt[rt],kt[Mt],kt[Gt]),M=Q,b=rt,S=Mt,E=Gt),(ge.equals(C)===!1||Oe!==L)&&(n.blendColor(ge.r,ge.g,ge.b,Oe),C.copy(ge),L=Oe),x=V,w=!1}function ht(V,vt){V.side===Xe?nt(n.CULL_FACE):K(n.CULL_FACE);let Q=V.side===je;vt&&(Q=!Q),st(Q),V.blending===Ns&&V.transparent===!1?F(Ci):F(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let rt=V.stencilWrite;a.setTest(rt),rt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),yt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(V){T!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),T=V)}function tt(V){V!==rp?(K(n.CULL_FACE),V!==v&&(V===$h?n.cullFace(n.BACK):V===op?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),v=V}function ct(V){V!==y&&(O&&n.lineWidth(V),y=V)}function yt(V,vt,Q){V?(K(n.POLYGON_OFFSET_FILL),(R!==vt||I!==Q)&&(n.polygonOffset(vt,Q),R=vt,I=Q)):nt(n.POLYGON_OFFSET_FILL)}function pt(V){V?K(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function D(V){V===void 0&&(V=n.TEXTURE0+N-1),it!==V&&(n.activeTexture(V),it=V)}function A(V,vt,Q){Q===void 0&&(it===null?Q=n.TEXTURE0+N-1:Q=it);let rt=ut[Q];rt===void 0&&(rt={type:void 0,texture:void 0},ut[Q]=rt),(rt.type!==V||rt.texture!==vt)&&(it!==Q&&(n.activeTexture(Q),it=Q),n.bindTexture(V,vt||$[V]),rt.type=V,rt.texture=vt)}function X(){let V=ut[it];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function It(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(V){H.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),H.copy(V))}function Ct(V){B.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),B.copy(V))}function Jt(V,vt){let Q=d.get(vt);Q===void 0&&(Q=new WeakMap,d.set(vt,Q));let rt=Q.get(V);rt===void 0&&(rt=n.getUniformBlockIndex(vt,V.name),Q.set(V,rt))}function Ht(V,vt){let rt=d.get(vt).get(V);c.get(vt)!==rt&&(n.uniformBlockBinding(vt,rt,V.__bindingPointIndex),c.set(vt,rt))}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},it=null,ut={},h={},f=new WeakMap,l=[],m=null,g=!1,x=null,p=null,M=null,b=null,_=null,S=null,E=null,C=new Ot(0,0,0),L=0,w=!1,T=null,v=null,y=null,R=null,I=null,H.set(0,0,n.canvas.width,n.canvas.height),B.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:nt,bindFramebuffer:ot,drawBuffers:gt,useProgram:Rt,setBlending:F,setMaterial:ht,setFlipSided:st,setCullFace:tt,setLineWidth:ct,setPolygonOffset:yt,setScissorTest:pt,activeTexture:D,bindTexture:A,unbindTexture:X,compressedTexImage2D:j,compressedTexImage3D:at,texImage2D:St,texImage3D:Et,updateUBOMapping:Jt,uniformBlockBinding:Ht,texStorage2D:zt,texStorage3D:lt,texSubImage2D:et,texSubImage3D:It,compressedTexSubImage2D:_t,compressedTexSubImage3D:J,scissor:Nt,viewport:Ct,reset:te}}function $u(n,t,e,i){let s=Jx(i);switch(e){case yf:return n*t;case bf:return n*t;case Sf:return n*t*2;case eh:return n*t/s.components*s.byteLength;case nh:return n*t/s.components*s.byteLength;case wf:return n*t*2/s.components*s.byteLength;case ih:return n*t*2/s.components*s.byteLength;case Mf:return n*t*3/s.components*s.byteLength;case mn:return n*t*4/s.components*s.byteLength;case sh:return n*t*4/s.components*s.byteLength;case No:case Fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oo:case Bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Gc:return Math.max(n,16)*Math.max(t,8)/4;case zc:case Hc:return Math.max(n,8)*Math.max(t,8)/2;case Wc:case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ko:case al:case cl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tf:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*8;case hl:case ul:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jx(n){switch(n){case ri:case xf:return{byteLength:1,components:1};case Dr:case _f:case Gr:return{byteLength:2,components:1};case Ql:case th:return{byteLength:2,components:4};case ts:case jl:case Rn:return{byteLength:4,components:1};case vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Kx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Bt,u=new WeakMap,h,f=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,A){return l?new OffscreenCanvas(D,A):Ho("canvas")}function g(D,A,X){let j=1,at=pt(D);if((at.width>X||at.height>X)&&(j=X/Math.max(at.width,at.height)),j<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let et=Math.floor(j*at.width),It=Math.floor(j*at.height);h===void 0&&(h=m(et,It));let _t=A?m(et,It):h;return _t.width=et,_t.height=It,_t.getContext("2d").drawImage(D,0,0,et,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+et+"x"+It+")."),_t}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function x(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(D,A,X,j,at=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let et=A;if(A===n.RED&&(X===n.FLOAT&&(et=n.R32F),X===n.HALF_FLOAT&&(et=n.R16F),X===n.UNSIGNED_BYTE&&(et=n.R8)),A===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(et=n.R8UI),X===n.UNSIGNED_SHORT&&(et=n.R16UI),X===n.UNSIGNED_INT&&(et=n.R32UI),X===n.BYTE&&(et=n.R8I),X===n.SHORT&&(et=n.R16I),X===n.INT&&(et=n.R32I)),A===n.RG&&(X===n.FLOAT&&(et=n.RG32F),X===n.HALF_FLOAT&&(et=n.RG16F),X===n.UNSIGNED_BYTE&&(et=n.RG8)),A===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(et=n.RG8UI),X===n.UNSIGNED_SHORT&&(et=n.RG16UI),X===n.UNSIGNED_INT&&(et=n.RG32UI),X===n.BYTE&&(et=n.RG8I),X===n.SHORT&&(et=n.RG16I),X===n.INT&&(et=n.RG32I)),A===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(et=n.RGB8UI),X===n.UNSIGNED_SHORT&&(et=n.RGB16UI),X===n.UNSIGNED_INT&&(et=n.RGB32UI),X===n.BYTE&&(et=n.RGB8I),X===n.SHORT&&(et=n.RGB16I),X===n.INT&&(et=n.RGB32I)),A===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),X===n.UNSIGNED_INT&&(et=n.RGBA32UI),X===n.BYTE&&(et=n.RGBA8I),X===n.SHORT&&(et=n.RGBA16I),X===n.INT&&(et=n.RGBA32I)),A===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),A===n.RGBA){let It=at?pa:jt.getTransfer(j);X===n.FLOAT&&(et=n.RGBA32F),X===n.HALF_FLOAT&&(et=n.RGBA16F),X===n.UNSIGNED_BYTE&&(et=It===re?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(D,A){let X;return D?A===null||A===ts||A===Hs?X=n.DEPTH24_STENCIL8:A===Rn?X=n.DEPTH32F_STENCIL8:A===Dr&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ts||A===Hs?X=n.DEPTH_COMPONENT24:A===Rn?X=n.DEPTH_COMPONENT32F:A===Dr&&(X=n.DEPTH_COMPONENT16),X}function S(D,A){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==ln&&D.minFilter!==Bn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function E(D){let A=D.target;A.removeEventListener("dispose",E),L(A),A.isVideoTexture&&u.delete(A)}function C(D){let A=D.target;A.removeEventListener("dispose",C),T(A)}function L(D){let A=i.get(D);if(A.__webglInit===void 0)return;let X=D.source,j=f.get(X);if(j){let at=j[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(D),Object.keys(j).length===0&&f.delete(X)}i.remove(D)}function w(D){let A=i.get(D);n.deleteTexture(A.__webglTexture);let X=D.source,j=f.get(X);delete j[A.__cacheKey],o.memory.textures--}function T(D){let A=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let at=0;at<A.__webglFramebuffer[j].length;at++)n.deleteFramebuffer(A.__webglFramebuffer[j][at]);else n.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)n.deleteFramebuffer(A.__webglFramebuffer[j]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=D.textures;for(let j=0,at=X.length;j<at;j++){let et=i.get(X[j]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),o.memory.textures--),i.remove(X[j])}i.remove(D)}let v=0;function y(){v=0}function R(){let D=v;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),v+=1,D}function I(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function N(D,A){let X=i.get(D);if(D.isVideoTexture&&ct(D),D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){let j=D.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(X,D,A);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+A)}function O(D,A){let X=i.get(D);if(D.version>0&&X.__version!==D.version){B(X,D,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+A)}function q(D,A){let X=i.get(D);if(D.version>0&&X.__version!==D.version){B(X,D,A);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+A)}function z(D,A){let X=i.get(D);if(D.version>0&&X.__version!==D.version){U(X,D,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+A)}let it={[Bc]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[kc]:n.MIRRORED_REPEAT},ut={[ln]:n.NEAREST,[Np]:n.NEAREST_MIPMAP_NEAREST,[ro]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[qa]:n.LINEAR_MIPMAP_NEAREST,[Qi]:n.LINEAR_MIPMAP_LINEAR},ft={[kp]:n.NEVER,[Xp]:n.ALWAYS,[zp]:n.LESS,[Af]:n.LEQUAL,[Vp]:n.EQUAL,[Wp]:n.GEQUAL,[Hp]:n.GREATER,[Gp]:n.NOTEQUAL};function Ut(D,A){if(A.type===Rn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Bn||A.magFilter===qa||A.magFilter===ro||A.magFilter===Qi||A.minFilter===Bn||A.minFilter===qa||A.minFilter===ro||A.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,it[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,it[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,it[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ut[A.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ut[A.minFilter]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ft[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ln||A.minFilter!==ro&&A.minFilter!==Qi||A.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function H(D,A){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",E));let j=A.source,at=f.get(j);at===void 0&&(at={},f.set(j,at));let et=I(A);if(et!==D.__cacheKey){at[et]===void 0&&(at[et]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),at[et].usedTimes++;let It=at[D.__cacheKey];It!==void 0&&(at[D.__cacheKey].usedTimes--,It.usedTimes===0&&w(A)),D.__cacheKey=et,D.__webglTexture=at[et].texture}return X}function B(D,A,X){let j=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=n.TEXTURE_3D);let at=H(D,A),et=A.source;e.bindTexture(j,D.__webglTexture,n.TEXTURE0+X);let It=i.get(et);if(et.version!==It.__version||at===!0){e.activeTexture(n.TEXTURE0+X);let _t=jt.getPrimaries(jt.workingColorSpace),J=A.colorSpace===Ai?null:jt.getPrimaries(A.colorSpace),zt=A.colorSpace===Ai||_t===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let lt=g(A.image,!1,s.maxTextureSize);lt=yt(A,lt);let St=r.convert(A.format,A.colorSpace),Et=r.convert(A.type),Nt=b(A.internalFormat,St,Et,A.colorSpace,A.isVideoTexture);Ut(j,A);let Ct,Jt=A.mipmaps,Ht=A.isVideoTexture!==!0,te=It.__version===void 0||at===!0,V=et.dataReady,vt=S(A,lt);if(A.isDepthTexture)Nt=_(A.format===Gs,A.type),te&&(Ht?e.texStorage2D(n.TEXTURE_2D,1,Nt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Nt,lt.width,lt.height,0,St,Et,null));else if(A.isDataTexture)if(Jt.length>0){Ht&&te&&e.texStorage2D(n.TEXTURE_2D,vt,Nt,Jt[0].width,Jt[0].height);for(let Q=0,rt=Jt.length;Q<rt;Q++)Ct=Jt[Q],Ht?V&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,St,Et,Ct.data):e.texImage2D(n.TEXTURE_2D,Q,Nt,Ct.width,Ct.height,0,St,Et,Ct.data);A.generateMipmaps=!1}else Ht?(te&&e.texStorage2D(n.TEXTURE_2D,vt,Nt,lt.width,lt.height),V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,St,Et,lt.data)):e.texImage2D(n.TEXTURE_2D,0,Nt,lt.width,lt.height,0,St,Et,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ht&&te&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Nt,Jt[0].width,Jt[0].height,lt.depth);for(let Q=0,rt=Jt.length;Q<rt;Q++)if(Ct=Jt[Q],A.format!==mn)if(St!==null)if(Ht){if(V)if(A.layerUpdates.size>0){let wt=$u(Ct.width,Ct.height,A.format,A.type);for(let Mt of A.layerUpdates){let Gt=Ct.data.subarray(Mt*wt/Ct.data.BYTES_PER_ELEMENT,(Mt+1)*wt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Mt,Ct.width,Ct.height,1,St,Gt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,lt.depth,St,Ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Nt,Ct.width,Ct.height,lt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?V&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,lt.depth,St,Et,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,Nt,Ct.width,Ct.height,lt.depth,0,St,Et,Ct.data)}else{Ht&&te&&e.texStorage2D(n.TEXTURE_2D,vt,Nt,Jt[0].width,Jt[0].height);for(let Q=0,rt=Jt.length;Q<rt;Q++)Ct=Jt[Q],A.format!==mn?St!==null?Ht?V&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,St,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,Nt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?V&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,St,Et,Ct.data):e.texImage2D(n.TEXTURE_2D,Q,Nt,Ct.width,Ct.height,0,St,Et,Ct.data)}else if(A.isDataArrayTexture)if(Ht){if(te&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Nt,lt.width,lt.height,lt.depth),V)if(A.layerUpdates.size>0){let Q=$u(lt.width,lt.height,A.format,A.type);for(let rt of A.layerUpdates){let wt=lt.data.subarray(rt*Q/lt.data.BYTES_PER_ELEMENT,(rt+1)*Q/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,lt.width,lt.height,1,St,Et,wt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,St,Et,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,lt.width,lt.height,lt.depth,0,St,Et,lt.data);else if(A.isData3DTexture)Ht?(te&&e.texStorage3D(n.TEXTURE_3D,vt,Nt,lt.width,lt.height,lt.depth),V&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,St,Et,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,lt.width,lt.height,lt.depth,0,St,Et,lt.data);else if(A.isFramebufferTexture){if(te)if(Ht)e.texStorage2D(n.TEXTURE_2D,vt,Nt,lt.width,lt.height);else{let Q=lt.width,rt=lt.height;for(let wt=0;wt<vt;wt++)e.texImage2D(n.TEXTURE_2D,wt,Nt,Q,rt,0,St,Et,null),Q>>=1,rt>>=1}}else if(Jt.length>0){if(Ht&&te){let Q=pt(Jt[0]);e.texStorage2D(n.TEXTURE_2D,vt,Nt,Q.width,Q.height)}for(let Q=0,rt=Jt.length;Q<rt;Q++)Ct=Jt[Q],Ht?V&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,St,Et,Ct):e.texImage2D(n.TEXTURE_2D,Q,Nt,St,Et,Ct);A.generateMipmaps=!1}else if(Ht){if(te){let Q=pt(lt);e.texStorage2D(n.TEXTURE_2D,vt,Nt,Q.width,Q.height)}V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Et,lt)}else e.texImage2D(n.TEXTURE_2D,0,Nt,St,Et,lt);x(A)&&p(j),It.__version=et.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function U(D,A,X){if(A.image.length!==6)return;let j=H(D,A),at=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+X);let et=i.get(at);if(at.version!==et.__version||j===!0){e.activeTexture(n.TEXTURE0+X);let It=jt.getPrimaries(jt.workingColorSpace),_t=A.colorSpace===Ai?null:jt.getPrimaries(A.colorSpace),J=A.colorSpace===Ai||It===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let zt=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,St=[];for(let rt=0;rt<6;rt++)!zt&&!lt?St[rt]=g(A.image[rt],!0,s.maxCubemapSize):St[rt]=lt?A.image[rt].image:A.image[rt],St[rt]=yt(A,St[rt]);let Et=St[0],Nt=r.convert(A.format,A.colorSpace),Ct=r.convert(A.type),Jt=b(A.internalFormat,Nt,Ct,A.colorSpace),Ht=A.isVideoTexture!==!0,te=et.__version===void 0||j===!0,V=at.dataReady,vt=S(A,Et);Ut(n.TEXTURE_CUBE_MAP,A);let Q;if(zt){Ht&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Jt,Et.width,Et.height);for(let rt=0;rt<6;rt++){Q=St[rt].mipmaps;for(let wt=0;wt<Q.length;wt++){let Mt=Q[wt];A.format!==mn?Nt!==null?Ht?V&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt,0,0,Mt.width,Mt.height,Nt,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt,Jt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt,0,0,Mt.width,Mt.height,Nt,Ct,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt,Jt,Mt.width,Mt.height,0,Nt,Ct,Mt.data)}}}else{if(Q=A.mipmaps,Ht&&te){Q.length>0&&vt++;let rt=pt(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Jt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(lt){Ht?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,St[rt].width,St[rt].height,Nt,Ct,St[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,St[rt].width,St[rt].height,0,Nt,Ct,St[rt].data);for(let wt=0;wt<Q.length;wt++){let Gt=Q[wt].image[rt].image;Ht?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt+1,0,0,Gt.width,Gt.height,Nt,Ct,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt+1,Jt,Gt.width,Gt.height,0,Nt,Ct,Gt.data)}}else{Ht?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Nt,Ct,St[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,Nt,Ct,St[rt]);for(let wt=0;wt<Q.length;wt++){let Mt=Q[wt];Ht?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt+1,0,0,Nt,Ct,Mt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt+1,Jt,Nt,Ct,Mt.image[rt])}}}x(A)&&p(n.TEXTURE_CUBE_MAP),et.__version=at.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function $(D,A,X,j,at,et){let It=r.convert(X.format,X.colorSpace),_t=r.convert(X.type),J=b(X.internalFormat,It,_t,X.colorSpace),zt=i.get(A),lt=i.get(X);if(lt.__renderTarget=A,!zt.__hasExternalTextures){let St=Math.max(1,A.width>>et),Et=Math.max(1,A.height>>et);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,et,J,St,Et,A.depth,0,It,_t,null):e.texImage2D(at,et,J,St,Et,0,It,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),tt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,at,lt.__webglTexture,0,st(A)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,at,lt.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function K(D,A,X){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){let j=A.depthTexture,at=j&&j.isDepthTexture?j.type:null,et=_(A.stencilBuffer,at),It=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=st(A);tt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,et,A.width,A.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,et,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,et,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,D)}else{let j=A.textures;for(let at=0;at<j.length;at++){let et=j[at],It=r.convert(et.format,et.colorSpace),_t=r.convert(et.type),J=b(et.internalFormat,It,_t,et.colorSpace),zt=st(A);X&&tt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,J,A.width,A.height):tt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,J,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,J,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),N(A.depthTexture,0);let at=j.__webglTexture,et=st(A);if(A.depthTexture.format===Fs)tt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(A.depthTexture.format===Gs)tt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function ot(D){let A=i.get(D),X=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let j=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){let at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",at)};j.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=j}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");nt(A.__webglFramebuffer,D)}else if(X){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=n.createRenderbuffer(),K(A.__webglDepthbuffer[j],D,!1);else{let at=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=A.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,et)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),K(A.__webglDepthbuffer,D,!1);else{let j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,at)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(D,A,X){let j=i.get(D);A!==void 0&&$(j.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ot(D)}function Rt(D){let A=D.texture,X=i.get(D),j=i.get(A);D.addEventListener("dispose",C);let at=D.textures,et=D.isWebGLCubeRenderTarget===!0,It=at.length>1;if(It||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=A.version,o.memory.textures++),et){X.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[_t]=[];for(let J=0;J<A.mipmaps.length;J++)X.__webglFramebuffer[_t][J]=n.createFramebuffer()}else X.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let _t=0;_t<A.mipmaps.length;_t++)X.__webglFramebuffer[_t]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(It)for(let _t=0,J=at.length;_t<J;_t++){let zt=i.get(at[_t]);zt.__webglTexture===void 0&&(zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&tt(D)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let _t=0;_t<at.length;_t++){let J=at[_t];X.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[_t]);let zt=r.convert(J.format,J.colorSpace),lt=r.convert(J.type),St=b(J.internalFormat,zt,lt,J.colorSpace,D.isXRRenderTarget===!0),Et=st(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,St,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,X.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),K(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Ut(n.TEXTURE_CUBE_MAP,A);for(let _t=0;_t<6;_t++)if(A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)$(X.__webglFramebuffer[_t][J],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,J);else $(X.__webglFramebuffer[_t],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);x(A)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let _t=0,J=at.length;_t<J;_t++){let zt=at[_t],lt=i.get(zt);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),Ut(n.TEXTURE_2D,zt),$(X.__webglFramebuffer,D,zt,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,0),x(zt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(_t=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,j.__webglTexture),Ut(_t,A),A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)$(X.__webglFramebuffer[J],D,A,n.COLOR_ATTACHMENT0,_t,J);else $(X.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,_t,0);x(A)&&p(_t),e.unbindTexture()}D.depthBuffer&&ot(D)}function Tt(D){let A=D.textures;for(let X=0,j=A.length;X<j;X++){let at=A[X];if(x(at)){let et=M(D),It=i.get(at).__webglTexture;e.bindTexture(et,It),p(et),e.unbindTexture()}}}let kt=[],F=[];function ht(D){if(D.samples>0){if(tt(D)===!1){let A=D.textures,X=D.width,j=D.height,at=n.COLOR_BUFFER_BIT,et=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(D),_t=A.length>1;if(_t)for(let J=0;J<A.length;J++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let J=0;J<A.length;J++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[J]);let zt=i.get(A[J]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,zt,0)}n.blitFramebuffer(0,0,X,j,0,0,X,j,at,n.NEAREST),c===!0&&(kt.length=0,F.length=0,kt.push(n.COLOR_ATTACHMENT0+J),D.depthBuffer&&D.resolveDepthBuffer===!1&&(kt.push(et),F.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let J=0;J<A.length;J++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,It.__webglColorRenderbuffer[J]);let zt=i.get(A[J]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.TEXTURE_2D,zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function st(D){return Math.min(s.maxSamples,D.samples)}function tt(D){let A=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ct(D){let A=o.render.frame;u.get(D)!==A&&(u.set(D,A),D.update())}function yt(D,A){let X=D.colorSpace,j=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Zs&&X!==Ai&&(jt.getTransfer(X)===re?(j!==mn||at!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function pt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(d.width=D.naturalWidth||D.width,d.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(d.width=D.displayWidth,d.height=D.displayHeight):(d.width=D.width,d.height=D.height),d}this.allocateTextureUnit=R,this.resetTextureUnits=y,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=q,this.setTextureCube=z,this.rebindTextures=gt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=$,this.useMultisampledRTT=tt}function jx(n,t){function e(i,s=Ai){let r,o=jt.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===Ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===th)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xf)return n.BYTE;if(i===_f)return n.SHORT;if(i===Dr)return n.UNSIGNED_SHORT;if(i===jl)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===Gr)return n.HALF_FLOAT;if(i===yf)return n.ALPHA;if(i===Mf)return n.RGB;if(i===mn)return n.RGBA;if(i===bf)return n.LUMINANCE;if(i===Sf)return n.LUMINANCE_ALPHA;if(i===Fs)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===eh)return n.RED;if(i===nh)return n.RED_INTEGER;if(i===wf)return n.RG;if(i===ih)return n.RG_INTEGER;if(i===sh)return n.RGBA_INTEGER;if(i===No||i===Fo||i===Oo||i===Bo)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zc||i===Vc||i===Hc||i===Gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wc||i===Xc||i===qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wc||i===Xc)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$c||i===Yc||i===Zc||i===Jc||i===Kc||i===jc||i===Qc||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$c)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===il)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ko||i===al||i===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ko)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tf||i===ll||i===hl||i===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var El=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},be=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qx={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,i),p=this._getHandJoint(d,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],f=u.position.distanceTo(h.position),l=.02,m=.005;d.inputState.pinching&&f>l+m?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&f<=l-m&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`,Al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Vn({vertexShader:t_,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,d=null,u=null,h=null,f=null,l=null,m=null,g=new Al,x=e.getContextAttributes(),p=null,M=null,b=[],_=[],S=new Bt,E=null,C=new cn;C.viewport=new he;let L=new cn;L.viewport=new he;let w=[C,L],T=new El,v=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let U=b[B];return U===void 0&&(U=new Ir,b[B]=U),U.getTargetRaySpace()},this.getControllerGrip=function(B){let U=b[B];return U===void 0&&(U=new Ir,b[B]=U),U.getGripSpace()},this.getHand=function(B){let U=b[B];return U===void 0&&(U=new Ir,b[B]=U),U.getHandSpace()};function R(B){let U=_.indexOf(B.inputSource);if(U===-1)return;let $=b[U];$!==void 0&&($.update(B.inputSource,B.frame,d||o),$.dispatchEvent({type:B.type,data:B.inputSource}))}function I(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",N);for(let B=0;B<b.length;B++){let U=_[B];U!==null&&(_[B]=null,b[B].disconnect(U))}v=null,y=null,g.reset(),t.setRenderTarget(p),l=null,f=null,h=null,s=null,M=null,H.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(B){d=B},this.getBaseLayer=function(){return f!==null?f:l},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",I),s.addEventListener("inputsourceschange",N),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let U={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,U),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),M=new oi(l.framebufferWidth,l.framebufferHeight,{format:mn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let U=null,$=null,K=null;x.depth&&(K=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,U=x.stencil?Gs:Fs,$=x.stencil?Hs:ts);let nt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new oi(f.textureWidth,f.textureHeight,{format:mn,type:ri,depthTexture:new Zo(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),d=null,o=await s.requestReferenceSpace(a),H.setContext(s),H.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(B){for(let U=0;U<B.removed.length;U++){let $=B.removed[U],K=_.indexOf($);K>=0&&(_[K]=null,b[K].disconnect($))}for(let U=0;U<B.added.length;U++){let $=B.added[U],K=_.indexOf($);if(K===-1){for(let ot=0;ot<b.length;ot++)if(ot>=_.length){_.push($),K=ot;break}else if(_[ot]===null){_[ot]=$,K=ot;break}if(K===-1)break}let nt=b[K];nt&&nt.connect($)}}let O=new k,q=new k;function z(B,U,$){O.setFromMatrixPosition(U.matrixWorld),q.setFromMatrixPosition($.matrixWorld);let K=O.distanceTo(q),nt=U.projectionMatrix.elements,ot=$.projectionMatrix.elements,gt=nt[14]/(nt[10]-1),Rt=nt[14]/(nt[10]+1),Tt=(nt[9]+1)/nt[5],kt=(nt[9]-1)/nt[5],F=(nt[8]-1)/nt[0],ht=(ot[8]+1)/ot[0],st=gt*F,tt=gt*ht,ct=K/(-F+ht),yt=ct*-F;if(U.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(yt),B.translateZ(ct),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),nt[10]===-1)B.projectionMatrix.copy(U.projectionMatrix),B.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let pt=gt+ct,D=Rt+ct,A=st-yt,X=tt+(K-yt),j=Tt*Rt/D*pt,at=kt*Rt/D*pt;B.projectionMatrix.makePerspective(A,X,j,at,pt,D),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function it(B,U){U===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(U.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let U=B.near,$=B.far;g.texture!==null&&(g.depthNear>0&&(U=g.depthNear),g.depthFar>0&&($=g.depthFar)),T.near=L.near=C.near=U,T.far=L.far=C.far=$,(v!==T.near||y!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),v=T.near,y=T.far),C.layers.mask=B.layers.mask|2,L.layers.mask=B.layers.mask|4,T.layers.mask=C.layers.mask|L.layers.mask;let K=B.parent,nt=T.cameras;it(T,K);for(let ot=0;ot<nt.length;ot++)it(nt[ot],K);nt.length===2?z(T,C,L):T.projectionMatrix.copy(C.projectionMatrix),ut(B,T,K)};function ut(B,U,$){$===null?B.matrix.copy(U.matrixWorld):(B.matrix.copy($.matrixWorld),B.matrix.invert(),B.matrix.multiply(U.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(U.projectionMatrix),B.projectionMatrixInverse.copy(U.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ur*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&l===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(T)};let ft=null;function Ut(B,U){if(u=U.getViewerPose(d||o),m=U,u!==null){let $=u.views;l!==null&&(t.setRenderTargetFramebuffer(M,l.framebuffer),t.setRenderTarget(M));let K=!1;$.length!==T.cameras.length&&(T.cameras.length=0,K=!0);for(let ot=0;ot<$.length;ot++){let gt=$[ot],Rt=null;if(l!==null)Rt=l.getViewport(gt);else{let kt=h.getViewSubImage(f,gt);Rt=kt.viewport,ot===0&&(t.setRenderTargetTextures(M,kt.colorTexture,f.ignoreDepthValues?void 0:kt.depthStencilTexture),t.setRenderTarget(M))}let Tt=w[ot];Tt===void 0&&(Tt=new cn,Tt.layers.enable(ot),Tt.viewport=new he,w[ot]=Tt),Tt.matrix.fromArray(gt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(gt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),ot===0&&(T.matrix.copy(Tt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),K===!0&&T.cameras.push(Tt)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")){let ot=h.getDepthInformation($[0]);ot&&ot.isValid&&ot.texture&&g.init(t,ot,s.renderState)}}for(let $=0;$<b.length;$++){let K=_[$],nt=b[$];K!==null&&nt!==void 0&&nt.update(K,U,d||o)}ft&&ft(B,U),U.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:U}),m=null}let H=new Pf;H.setAnimationLoop(Ut),this.setAnimationLoop=function(B){ft=B},this.dispose=function(){}}},$i=new tn,n_=new qt;function i_(n,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,If(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,M,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&l(x,p,_)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,M,b):p.isSpriteMaterial?d(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===je&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===je&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,_=M.envMapRotation;b&&(x.envMap.value=b,$i.copy(_),$i.x*=-1,$i.y*=-1,$i.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),x.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler($i)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,M,b){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=b*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function d(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function l(x,p,M){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let M=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let _=b.program;i.uniformBlockBinding(M,_)}function d(M,b){let _=s[M.id];_===void 0&&(m(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",x));let S=b.program;i.updateUBOMapping(M,S);let E=t.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function u(M){let b=h();M.__bindingPointIndex=b;let _=n.createBuffer(),S=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let b=s[M.id],_=M.uniforms,S=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,C=_.length;E<C;E++){let L=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,T=L.length;w<T;w++){let v=L[w];if(l(v,E,w,S)===!0){let y=v.__offset,R=Array.isArray(v.value)?v.value:[v.value],I=0;for(let N=0;N<R.length;N++){let O=R[N],q=g(O);typeof O=="number"||typeof O=="boolean"?(v.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,y+I,v.__data)):O.isMatrix3?(v.__data[0]=O.elements[0],v.__data[1]=O.elements[1],v.__data[2]=O.elements[2],v.__data[3]=0,v.__data[4]=O.elements[3],v.__data[5]=O.elements[4],v.__data[6]=O.elements[5],v.__data[7]=0,v.__data[8]=O.elements[6],v.__data[9]=O.elements[7],v.__data[10]=O.elements[8],v.__data[11]=0):(O.toArray(v.__data,I),I+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(M,b,_,S){let E=M.value,C=b+"_"+_;if(S[C]===void 0)return typeof E=="number"||typeof E=="boolean"?S[C]=E:S[C]=E.clone(),!0;{let L=S[C];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return S[C]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function m(M){let b=M.uniforms,_=0,S=16;for(let C=0,L=b.length;C<L;C++){let w=Array.isArray(b[C])?b[C]:[b[C]];for(let T=0,v=w.length;T<v;T++){let y=w[T],R=Array.isArray(y.value)?y.value:[y.value];for(let I=0,N=R.length;I<N;I++){let O=R[I],q=g(O),z=_%S,it=z%q.boundary,ut=z+it;_+=it,ut!==0&&S-ut<q.storage&&(_+=S-ut),y.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=_,_+=q.storage}}}let E=_%S;return E>0&&(_+=S-E),M.__size=_,M.__cache={},this}function g(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function x(M){let b=M.target;b.removeEventListener("dispose",x);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:d,dispose:p}}var Jo=class{constructor(t={}){let{canvas:e=cm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=Ri,this.toneMappingExposure=1;let _=this,S=!1,E=0,C=0,L=null,w=-1,T=null,v=new he,y=new he,R=null,I=new Ot(0),N=0,O=e.width,q=e.height,z=1,it=null,ut=null,ft=new he(0,0,O,q),Ut=new he(0,0,O,q),H=!1,B=new Fr,U=!1,$=!1,K=new qt,nt=new qt,ot=new k,gt=new he,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function kt(){return L===null?z:1}let F=i;function ht(P,G){return e.getContext(P,G)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),F===null){let G="webgl2";if(F=ht(G,P),F===null)throw ht(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let st,tt,ct,yt,pt,D,A,X,j,at,et,It,_t,J,zt,lt,St,Et,Nt,Ct,Jt,Ht,te,V;function vt(){st=new y1(F),st.init(),Ht=new jx(F,st),tt=new p1(F,st,t,Ht),ct=new Zx(F,st),tt.reverseDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),yt=new S1(F),pt=new Fx,D=new Kx(F,st,ct,pt,tt,Ht,yt),A=new g1(_),X=new v1(_),j=new Im(F),te=new f1(F,j),at=new M1(F,j,yt,te),et=new T1(F,at,j,yt),Nt=new w1(F,tt,D),lt=new m1(pt),It=new Nx(_,A,X,st,tt,te,lt),_t=new i_(_,pt),J=new Bx,zt=new Wx(st),Et=new u1(_,A,X,ct,et,l,c),St=new $x(_,et,tt),V=new s_(F,yt,tt,ct),Ct=new d1(F,st,yt),Jt=new b1(F,st,yt),yt.programs=It.programs,_.capabilities=tt,_.extensions=st,_.properties=pt,_.renderLists=J,_.shadowMap=St,_.state=ct,_.info=yt}vt();let Q=new Cl(_,F);this.xr=Q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let P=st.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=st.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(O,q,!1))},this.getSize=function(P){return P.set(O,q)},this.setSize=function(P,G,Y=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,q=G,e.width=Math.floor(P*z),e.height=Math.floor(G*z),Y===!0&&(e.style.width=P+"px",e.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(O*z,q*z).floor()},this.setDrawingBufferSize=function(P,G,Y){O=P,q=G,z=Y,e.width=Math.floor(P*Y),e.height=Math.floor(G*Y),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(v)},this.getViewport=function(P){return P.copy(ft)},this.setViewport=function(P,G,Y,Z){P.isVector4?ft.set(P.x,P.y,P.z,P.w):ft.set(P,G,Y,Z),ct.viewport(v.copy(ft).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(Ut)},this.setScissor=function(P,G,Y,Z){P.isVector4?Ut.set(P.x,P.y,P.z,P.w):Ut.set(P,G,Y,Z),ct.scissor(y.copy(Ut).multiplyScalar(z).round())},this.getScissorTest=function(){return H},this.setScissorTest=function(P){ct.setScissorTest(H=P)},this.setOpaqueSort=function(P){it=P},this.setTransparentSort=function(P){ut=P},this.getClearColor=function(P){return P.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(P=!0,G=!0,Y=!0){let Z=0;if(P){let W=!1;if(L!==null){let dt=L.texture.format;W=dt===sh||dt===ih||dt===nh}if(W){let dt=L.texture.type,bt=dt===ri||dt===ts||dt===Dr||dt===Hs||dt===Ql||dt===th,Pt=Et.getClearColor(),Lt=Et.getClearAlpha(),Vt=Pt.r,Wt=Pt.g,Dt=Pt.b;bt?(m[0]=Vt,m[1]=Wt,m[2]=Dt,m[3]=Lt,F.clearBufferuiv(F.COLOR,0,m)):(g[0]=Vt,g[1]=Wt,g[2]=Dt,g[3]=Lt,F.clearBufferiv(F.COLOR,0,g))}else Z|=F.COLOR_BUFFER_BIT}G&&(Z|=F.DEPTH_BUFFER_BIT),Y&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),J.dispose(),zt.dispose(),pt.dispose(),A.dispose(),X.dispose(),et.dispose(),te.dispose(),V.dispose(),It.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",kh),Q.removeEventListener("sessionend",zh),Vi.stop()};function rt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let P=yt.autoReset,G=St.enabled,Y=St.autoUpdate,Z=St.needsUpdate,W=St.type;vt(),yt.autoReset=P,St.enabled=G,St.autoUpdate=Y,St.needsUpdate=Z,St.type=W}function Mt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Gt(P){let G=P.target;G.removeEventListener("dispose",Gt),ge(G)}function ge(P){Oe(P),pt.remove(P)}function Oe(P){let G=pt.get(P).programs;G!==void 0&&(G.forEach(function(Y){It.releaseProgram(Y)}),P.isShaderMaterial&&It.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,Y,Z,W,dt){G===null&&(G=Rt);let bt=W.isMesh&&W.matrixWorld.determinant()<0,Pt=np(P,G,Y,Z,W);ct.setMaterial(Z,bt);let Lt=Y.index,Vt=1;if(Z.wireframe===!0){if(Lt=at.getWireframeAttribute(Y),Lt===void 0)return;Vt=2}let Wt=Y.drawRange,Dt=Y.attributes.position,Qt=Wt.start*Vt,oe=(Wt.start+Wt.count)*Vt;dt!==null&&(Qt=Math.max(Qt,dt.start*Vt),oe=Math.min(oe,(dt.start+dt.count)*Vt)),Lt!==null?(Qt=Math.max(Qt,0),oe=Math.min(oe,Lt.count)):Dt!=null&&(Qt=Math.max(Qt,0),oe=Math.min(oe,Dt.count));let ce=oe-Qt;if(ce<0||ce===1/0)return;te.setup(W,Z,Pt,Y,Lt);let Ke,ee=Ct;if(Lt!==null&&(Ke=j.get(Lt),ee=Jt,ee.setIndex(Ke)),W.isMesh)Z.wireframe===!0?(ct.setLineWidth(Z.wireframeLinewidth*kt()),ee.setMode(F.LINES)):ee.setMode(F.TRIANGLES);else if(W.isLine){let Ft=Z.linewidth;Ft===void 0&&(Ft=1),ct.setLineWidth(Ft*kt()),W.isLineSegments?ee.setMode(F.LINES):W.isLineLoop?ee.setMode(F.LINE_LOOP):ee.setMode(F.LINE_STRIP)}else W.isPoints?ee.setMode(F.POINTS):W.isSprite&&ee.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ee.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ft=W._multiDrawStarts,Zn=W._multiDrawCounts,ne=W._multiDrawCount,wn=Lt?j.get(Lt).bytesPerElement:1,xs=pt.get(Z).currentProgram.getUniforms();for(let rn=0;rn<ne;rn++)xs.setValue(F,"_gl_DrawID",rn),ee.render(Ft[rn]/wn,Zn[rn])}else if(W.isInstancedMesh)ee.renderInstances(Qt,ce,W.count);else if(Y.isInstancedBufferGeometry){let Ft=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Zn=Math.min(Y.instanceCount,Ft);ee.renderInstances(Qt,ce,Zn)}else ee.render(Qt,ce)};function se(P,G,Y){P.transparent===!0&&P.side===Xe&&P.forceSinglePass===!1?(P.side=je,P.needsUpdate=!0,so(P,G,Y),P.side=Ii,P.needsUpdate=!0,so(P,G,Y),P.side=Xe):so(P,G,Y)}this.compile=function(P,G,Y=null){Y===null&&(Y=P),p=zt.get(Y),p.init(G),b.push(p),Y.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),P!==Y&&P.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let Z=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let dt=W.material;if(dt)if(Array.isArray(dt))for(let bt=0;bt<dt.length;bt++){let Pt=dt[bt];se(Pt,Y,W),Z.add(Pt)}else se(dt,Y,W),Z.add(dt)}),b.pop(),p=null,Z},this.compileAsync=function(P,G,Y=null){let Z=this.compile(P,G,Y);return new Promise(W=>{function dt(){if(Z.forEach(function(bt){pt.get(bt).currentProgram.isReady()&&Z.delete(bt)}),Z.size===0){W(P);return}setTimeout(dt,10)}st.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Sn=null;function Yn(P){Sn&&Sn(P)}function kh(){Vi.stop()}function zh(){Vi.start()}let Vi=new Pf;Vi.setAnimationLoop(Yn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(P){Sn=P,Q.setAnimationLoop(P),P===null?Vi.stop():Vi.start()},Q.addEventListener("sessionstart",kh),Q.addEventListener("sessionend",zh),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(G),G=Q.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,G,L),p=zt.get(P,b.length),p.init(G),b.push(p),nt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),B.setFromProjectionMatrix(nt),$=this.localClippingEnabled,U=lt.init(this.clippingPlanes,$),x=J.get(P,M.length),x.init(),M.push(x),Q.enabled===!0&&Q.isPresenting===!0){let dt=_.xr.getDepthSensingMesh();dt!==null&&Xa(dt,G,-1/0,_.sortObjects)}Xa(P,G,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(it,ut),Tt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Tt&&Et.addToRenderList(x,P),this.info.render.frame++,U===!0&&lt.beginShadows();let Y=p.state.shadowsArray;St.render(Y,P,G),U===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=x.opaque,W=x.transmissive;if(p.setupLights(),G.isArrayCamera){let dt=G.cameras;if(W.length>0)for(let bt=0,Pt=dt.length;bt<Pt;bt++){let Lt=dt[bt];Hh(Z,W,P,Lt)}Tt&&Et.render(P);for(let bt=0,Pt=dt.length;bt<Pt;bt++){let Lt=dt[bt];Vh(x,P,Lt,Lt.viewport)}}else W.length>0&&Hh(Z,W,P,G),Tt&&Et.render(P),Vh(x,P,G);L!==null&&(D.updateMultisampleRenderTarget(L),D.updateRenderTargetMipmap(L)),P.isScene===!0&&P.onAfterRender(_,P,G),te.resetDefaultState(),w=-1,T=null,b.pop(),b.length>0?(p=b[b.length-1],U===!0&&lt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function Xa(P,G,Y,Z){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||B.intersectsSprite(P)){Z&&gt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(nt);let bt=et.update(P),Pt=P.material;Pt.visible&&x.push(P,bt,Pt,Y,gt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||B.intersectsObject(P))){let bt=et.update(P),Pt=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),gt.copy(P.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),gt.copy(bt.boundingSphere.center)),gt.applyMatrix4(P.matrixWorld).applyMatrix4(nt)),Array.isArray(Pt)){let Lt=bt.groups;for(let Vt=0,Wt=Lt.length;Vt<Wt;Vt++){let Dt=Lt[Vt],Qt=Pt[Dt.materialIndex];Qt&&Qt.visible&&x.push(P,bt,Qt,Y,gt.z,Dt)}}else Pt.visible&&x.push(P,bt,Pt,Y,gt.z,null)}}let dt=P.children;for(let bt=0,Pt=dt.length;bt<Pt;bt++)Xa(dt[bt],G,Y,Z)}function Vh(P,G,Y,Z){let W=P.opaque,dt=P.transmissive,bt=P.transparent;p.setupLightsView(Y),U===!0&&lt.setGlobalState(_.clippingPlanes,Y),Z&&ct.viewport(v.copy(Z)),W.length>0&&io(W,G,Y),dt.length>0&&io(dt,G,Y),bt.length>0&&io(bt,G,Y),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Hh(P,G,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new oi(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Gr:ri,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let dt=p.state.transmissionRenderTarget[Z.id],bt=Z.viewport||v;dt.setSize(bt.z,bt.w);let Pt=_.getRenderTarget();_.setRenderTarget(dt),_.getClearColor(I),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),Tt&&Et.render(Y);let Lt=_.toneMapping;_.toneMapping=Ri;let Vt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),U===!0&&lt.setGlobalState(_.clippingPlanes,Z),io(P,Y,Z),D.updateMultisampleRenderTarget(dt),D.updateRenderTargetMipmap(dt),st.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Dt=0,Qt=G.length;Dt<Qt;Dt++){let oe=G[Dt],ce=oe.object,Ke=oe.geometry,ee=oe.material,Ft=oe.group;if(ee.side===Xe&&ce.layers.test(Z.layers)){let Zn=ee.side;ee.side=je,ee.needsUpdate=!0,Gh(ce,Y,Z,Ke,ee,Ft),ee.side=Zn,ee.needsUpdate=!0,Wt=!0}}Wt===!0&&(D.updateMultisampleRenderTarget(dt),D.updateRenderTargetMipmap(dt))}_.setRenderTarget(Pt),_.setClearColor(I,N),Vt!==void 0&&(Z.viewport=Vt),_.toneMapping=Lt}function io(P,G,Y){let Z=G.isScene===!0?G.overrideMaterial:null;for(let W=0,dt=P.length;W<dt;W++){let bt=P[W],Pt=bt.object,Lt=bt.geometry,Vt=Z===null?bt.material:Z,Wt=bt.group;Pt.layers.test(Y.layers)&&Gh(Pt,G,Y,Lt,Vt,Wt)}}function Gh(P,G,Y,Z,W,dt){P.onBeforeRender(_,G,Y,Z,W,dt),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(_,G,Y,Z,P,dt),W.transparent===!0&&W.side===Xe&&W.forceSinglePass===!1?(W.side=je,W.needsUpdate=!0,_.renderBufferDirect(Y,G,Z,W,P,dt),W.side=Ii,W.needsUpdate=!0,_.renderBufferDirect(Y,G,Z,W,P,dt),W.side=Xe):_.renderBufferDirect(Y,G,Z,W,P,dt),P.onAfterRender(_,G,Y,Z,W,dt)}function so(P,G,Y){G.isScene!==!0&&(G=Rt);let Z=pt.get(P),W=p.state.lights,dt=p.state.shadowsArray,bt=W.state.version,Pt=It.getParameters(P,W.state,dt,G,Y),Lt=It.getProgramCacheKey(Pt),Vt=Z.programs;Z.environment=P.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(P.isMeshStandardMaterial?X:A).get(P.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Vt===void 0&&(P.addEventListener("dispose",Gt),Vt=new Map,Z.programs=Vt);let Wt=Vt.get(Lt);if(Wt!==void 0){if(Z.currentProgram===Wt&&Z.lightsStateVersion===bt)return Xh(P,Pt),Wt}else Pt.uniforms=It.getUniforms(P),P.onBeforeCompile(Pt,_),Wt=It.acquireProgram(Pt,Lt),Vt.set(Lt,Wt),Z.uniforms=Pt.uniforms;let Dt=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Dt.clippingPlanes=lt.uniform),Xh(P,Pt),Z.needsLights=sp(P),Z.lightsStateVersion=bt,Z.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.lightProbe.value=W.state.probe,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.directionalShadowMap.value=W.state.directionalShadowMap,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotShadowMap.value=W.state.spotShadowMap,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMap.value=W.state.pointShadowMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=Wt,Z.uniformsList=null,Wt}function Wh(P){if(P.uniformsList===null){let G=P.currentProgram.getUniforms();P.uniformsList=Bs.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function Xh(P,G){let Y=pt.get(P);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function np(P,G,Y,Z,W){G.isScene!==!0&&(G=Rt),D.resetTextureUnits();let dt=G.fog,bt=Z.isMeshStandardMaterial?G.environment:null,Pt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Zs,Lt=(Z.isMeshStandardMaterial?X:A).get(Z.envMap||bt),Vt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Wt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Dt=!!Y.morphAttributes.position,Qt=!!Y.morphAttributes.normal,oe=!!Y.morphAttributes.color,ce=Ri;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ce=_.toneMapping);let Ke=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ee=Ke!==void 0?Ke.length:0,Ft=pt.get(Z),Zn=p.state.lights;if(U===!0&&($===!0||P!==T)){let dn=P===T&&Z.id===w;lt.setState(Z,P,dn)}let ne=!1;Z.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Zn.state.version||Ft.outputColorSpace!==Pt||W.isBatchedMesh&&Ft.batching===!1||!W.isBatchedMesh&&Ft.batching===!0||W.isBatchedMesh&&Ft.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ft.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ft.instancing===!1||!W.isInstancedMesh&&Ft.instancing===!0||W.isSkinnedMesh&&Ft.skinning===!1||!W.isSkinnedMesh&&Ft.skinning===!0||W.isInstancedMesh&&Ft.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ft.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ft.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ft.instancingMorph===!1&&W.morphTexture!==null||Ft.envMap!==Lt||Z.fog===!0&&Ft.fog!==dt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==Vt||Ft.vertexTangents!==Wt||Ft.morphTargets!==Dt||Ft.morphNormals!==Qt||Ft.morphColors!==oe||Ft.toneMapping!==ce||Ft.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Ft.__version=Z.version);let wn=Ft.currentProgram;ne===!0&&(wn=so(Z,G,W));let xs=!1,rn=!1,xr=!1,le=wn.getUniforms(),Fn=Ft.uniforms;if(ct.useProgram(wn.program)&&(xs=!0,rn=!0,xr=!0),Z.id!==w&&(w=Z.id,rn=!0),xs||T!==P){ct.buffers.depth.getReversed()?(K.copy(P.projectionMatrix),hm(K),um(K),le.setValue(F,"projectionMatrix",K)):le.setValue(F,"projectionMatrix",P.projectionMatrix),le.setValue(F,"viewMatrix",P.matrixWorldInverse);let vi=le.map.cameraPosition;vi!==void 0&&vi.setValue(F,ot.setFromMatrixPosition(P.matrixWorld)),tt.logarithmicDepthBuffer&&le.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&le.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,rn=!0,xr=!0)}if(W.isSkinnedMesh){le.setOptional(F,W,"bindMatrix"),le.setOptional(F,W,"bindMatrixInverse");let dn=W.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),le.setValue(F,"boneTexture",dn.boneTexture,D))}W.isBatchedMesh&&(le.setOptional(F,W,"batchingTexture"),le.setValue(F,"batchingTexture",W._matricesTexture,D),le.setOptional(F,W,"batchingIdTexture"),le.setValue(F,"batchingIdTexture",W._indirectTexture,D),le.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&le.setValue(F,"batchingColorTexture",W._colorsTexture,D));let _r=Y.morphAttributes;if((_r.position!==void 0||_r.normal!==void 0||_r.color!==void 0)&&Nt.update(W,Y,wn),(rn||Ft.receiveShadow!==W.receiveShadow)&&(Ft.receiveShadow=W.receiveShadow,le.setValue(F,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Fn.envMap.value=Lt,Fn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(Fn.envMapIntensity.value=G.environmentIntensity),rn&&(le.setValue(F,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&ip(Fn,xr),dt&&Z.fog===!0&&_t.refreshFogUniforms(Fn,dt),_t.refreshMaterialUniforms(Fn,Z,z,q,p.state.transmissionRenderTarget[P.id]),Bs.upload(F,Wh(Ft),Fn,D)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Bs.upload(F,Wh(Ft),Fn,D),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&le.setValue(F,"center",W.center),le.setValue(F,"modelViewMatrix",W.modelViewMatrix),le.setValue(F,"normalMatrix",W.normalMatrix),le.setValue(F,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let dn=Z.uniformsGroups;for(let vi=0,yi=dn.length;vi<yi;vi++){let qh=dn[vi];V.update(qh,wn),V.bind(qh,wn)}}return wn}function ip(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function sp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(P,G,Y){pt.get(P.texture).__webglTexture=G,pt.get(P.depthTexture).__webglTexture=Y;let Z=pt.get(P);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,G){let Y=pt.get(P);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,Y=0){L=P,E=G,C=Y;let Z=!0,W=null,dt=!1,bt=!1;if(P){let Lt=pt.get(P);if(Lt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(F.FRAMEBUFFER,null),Z=!1;else if(Lt.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(Lt.__hasExternalTextures)D.rebindTextures(P,pt.get(P.texture).__webglTexture,pt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Dt=P.depthTexture;if(Lt.__boundDepthTexture!==Dt){if(Dt!==null&&pt.has(Dt)&&(P.width!==Dt.image.width||P.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}let Vt=P.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(bt=!0);let Wt=pt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Wt[G])?W=Wt[G][Y]:W=Wt[G],dt=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?W=pt.get(P).__webglMultisampledFramebuffer:Array.isArray(Wt)?W=Wt[Y]:W=Wt,v.copy(P.viewport),y.copy(P.scissor),R=P.scissorTest}else v.copy(ft).multiplyScalar(z).floor(),y.copy(Ut).multiplyScalar(z).floor(),R=H;if(ct.bindFramebuffer(F.FRAMEBUFFER,W)&&Z&&ct.drawBuffers(P,W),ct.viewport(v),ct.scissor(y),ct.setScissorTest(R),dt){let Lt=pt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Lt.__webglTexture,Y)}else if(bt){let Lt=pt.get(P.texture),Vt=G||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.__webglTexture,Y||0,Vt)}w=-1},this.readRenderTargetPixels=function(P,G,Y,Z,W,dt,bt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){ct.bindFramebuffer(F.FRAMEBUFFER,Pt);try{let Lt=P.texture,Vt=Lt.format,Wt=Lt.type;if(!tt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-Z&&Y>=0&&Y<=P.height-W&&F.readPixels(G,Y,Z,W,Ht.convert(Vt),Ht.convert(Wt),dt)}finally{let Lt=L!==null?pt.get(L).__webglFramebuffer:null;ct.bindFramebuffer(F.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(P,G,Y,Z,W,dt,bt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){let Lt=P.texture,Vt=Lt.format,Wt=Lt.type;if(!tt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=P.width-Z&&Y>=0&&Y<=P.height-W){ct.bindFramebuffer(F.FRAMEBUFFER,Pt);let Dt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Dt),F.bufferData(F.PIXEL_PACK_BUFFER,dt.byteLength,F.STREAM_READ),F.readPixels(G,Y,Z,W,Ht.convert(Vt),Ht.convert(Wt),0);let Qt=L!==null?pt.get(L).__webglFramebuffer:null;ct.bindFramebuffer(F.FRAMEBUFFER,Qt);let oe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await lm(F,oe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Dt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,dt),F.deleteBuffer(Dt),F.deleteSync(oe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,G=null,Y=0){P.isTexture!==!0&&(Er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,P=arguments[1]);let Z=Math.pow(2,-Y),W=Math.floor(P.image.width*Z),dt=Math.floor(P.image.height*Z),bt=G!==null?G.x:0,Pt=G!==null?G.y:0;D.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,bt,Pt,W,dt),ct.unbindTexture()},this.copyTextureToTexture=function(P,G,Y=null,Z=null,W=0){P.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,P=arguments[1],G=arguments[2],W=arguments[3]||0,Y=null);let dt,bt,Pt,Lt,Vt,Wt,Dt,Qt,oe,ce=P.isCompressedTexture?P.mipmaps[W]:P.image;Y!==null?(dt=Y.max.x-Y.min.x,bt=Y.max.y-Y.min.y,Pt=Y.isBox3?Y.max.z-Y.min.z:1,Lt=Y.min.x,Vt=Y.min.y,Wt=Y.isBox3?Y.min.z:0):(dt=ce.width,bt=ce.height,Pt=ce.depth||1,Lt=0,Vt=0,Wt=0),Z!==null?(Dt=Z.x,Qt=Z.y,oe=Z.z):(Dt=0,Qt=0,oe=0);let Ke=Ht.convert(G.format),ee=Ht.convert(G.type),Ft;G.isData3DTexture?(D.setTexture3D(G,0),Ft=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(D.setTexture2DArray(G,0),Ft=F.TEXTURE_2D_ARRAY):(D.setTexture2D(G,0),Ft=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let Zn=F.getParameter(F.UNPACK_ROW_LENGTH),ne=F.getParameter(F.UNPACK_IMAGE_HEIGHT),wn=F.getParameter(F.UNPACK_SKIP_PIXELS),xs=F.getParameter(F.UNPACK_SKIP_ROWS),rn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ce.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Lt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Vt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Wt);let xr=P.isDataArrayTexture||P.isData3DTexture,le=G.isDataArrayTexture||G.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Fn=pt.get(P),_r=pt.get(G),dn=pt.get(Fn.__renderTarget),vi=pt.get(_r.__renderTarget);ct.bindFramebuffer(F.READ_FRAMEBUFFER,dn.__webglFramebuffer),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let yi=0;yi<Pt;yi++)xr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.get(P).__webglTexture,W,Wt+yi),P.isDepthTexture?(le&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.get(G).__webglTexture,W,oe+yi),F.blitFramebuffer(Lt,Vt,dt,bt,Dt,Qt,dt,bt,F.DEPTH_BUFFER_BIT,F.NEAREST)):le?F.copyTexSubImage3D(Ft,W,Dt,Qt,oe+yi,Lt,Vt,dt,bt):F.copyTexSubImage2D(Ft,W,Dt,Qt,oe+yi,Lt,Vt,dt,bt);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else le?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(Ft,W,Dt,Qt,oe,dt,bt,Pt,Ke,ee,ce.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Ft,W,Dt,Qt,oe,dt,bt,Pt,Ke,ce.data):F.texSubImage3D(Ft,W,Dt,Qt,oe,dt,bt,Pt,Ke,ee,ce):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,W,Dt,Qt,dt,bt,Ke,ee,ce.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,W,Dt,Qt,ce.width,ce.height,Ke,ce.data):F.texSubImage2D(F.TEXTURE_2D,W,Dt,Qt,dt,bt,Ke,ee,ce);F.pixelStorei(F.UNPACK_ROW_LENGTH,Zn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ne),F.pixelStorei(F.UNPACK_SKIP_PIXELS,wn),F.pixelStorei(F.UNPACK_SKIP_ROWS,xs),F.pixelStorei(F.UNPACK_SKIP_IMAGES,rn),W===0&&G.generateMipmaps&&F.generateMipmap(Ft),ct.unbindTexture()},this.copyTextureToTexture3D=function(P,G,Y=null,Z=null,W=0){return P.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,P=arguments[2],G=arguments[3],W=arguments[4]||0),Er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,G,Y,Z,W)},this.initRenderTarget=function(P){pt.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),ct.unbindTexture()},this.resetState=function(){E=0,C=0,L=null,ct.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var Ko=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Or=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Yu=new k,Zu=new he,Ju=new he,r_=new k,Ku=new qt,Ao=new k,yc=new In,ju=new qt,Mc=new es,jo=class extends Kt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jh,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ao),this.boundingBox.expandByPoint(Ao)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ao),this.boundingSphere.expandByPoint(Ao)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(s),t.ray.intersectsSphere(yc)!==!1&&(ju.copy(s).invert(),Mc.copy(t.ray).applyMatrix4(ju),!(this.boundingBox!==null&&Mc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Mc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Up?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Zu.fromBufferAttribute(s.attributes.skinIndex,t),Ju.fromBufferAttribute(s.attributes.skinWeight,t),Yu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Ju.getComponent(r);if(o!==0){let a=Zu.getComponent(r);Ku.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(r_.copy(Yu).applyMatrix4(Ku),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Br=class extends ye{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qo=class extends Qe{constructor(t=null,e=1,i=1,s,r,o,a,c,d=ln,u=ln,h,f){super(null,o,a,c,d,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qu=new qt,o_=new qt,ta=class n{constructor(t=[],e=[]){this.uuid=cs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new qt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:o_;Qu.multiplyMatrices(a,e[r]),Qu.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Qo(e,t,t,mn,Rn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Br),this.bones.push(o),this.boneInverses.push(new qt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},kr=class extends Ue{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new qt,tf=new qt,Co=[],ef=new zn,a_=new qt,Sr=new Kt,wr=new In,ns=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,a_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),ef.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(ef)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),wr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),tf.multiplyMatrices(i,Ls),Sr.matrixWorld=tf,Sr.raycast(t,Co);for(let o=0,a=Co.length;o<a;o++){let c=Co[o];c.instanceId=r,c.object=this,e.push(c)}Co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qo(new Float32Array(s*this.count),s,this.count,eh,Rn));let r=this.morphTexture.source.data.data,o=0;for(let d=0;d<i.length;d++)o+=i[d];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var zr=class extends ai{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ea=new k,na=new k,nf=new qt,Tr=new es,Ro=new In,bc=new k,sf=new k,Rl=class extends ye{constructor(t=new ue,e=new zr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ea.fromBufferAttribute(e,s-1),na.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ea.distanceTo(na);t.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;nf.copy(s).invert(),Tr.copy(t.ray).applyMatrix4(nf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let l=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=l,x=m-1;g<x;g+=d){let p=u.getX(g),M=u.getX(g+1),b=Io(this,t,Tr,c,p,M);b&&e.push(b)}if(this.isLineLoop){let g=u.getX(m-1),x=u.getX(l),p=Io(this,t,Tr,c,g,x);p&&e.push(p)}}else{let l=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=l,x=m-1;g<x;g+=d){let p=Io(this,t,Tr,c,g,g+1);p&&e.push(p)}if(this.isLineLoop){let g=Io(this,t,Tr,c,m-1,l);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Io(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(ea.fromBufferAttribute(o,s),na.fromBufferAttribute(o,r),e.distanceSqToSegment(ea,na,bc,sf)>i)return;bc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(bc);if(!(c<t.near||c>t.far))return{distance:c,point:sf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var rf=new k,of=new k,ia=class extends Rl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)rf.fromBufferAttribute(e,s),of.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rf.distanceTo(of);t.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var is=class extends ai{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},af=new qt,Il=new es,Po=new In,Lo=new k,$s=class extends ye{constructor(t=new ue,e=new is){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;af.copy(s).invert(),Il.copy(t.ray).applyMatrix4(af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=i.index,h=i.attributes.position;if(d!==null){let f=Math.max(0,o.start),l=Math.min(d.count,o.start+o.count);for(let m=f,g=l;m<g;m++){let x=d.getX(m);Lo.fromBufferAttribute(h,x),cf(Lo,x,c,s,t,e,this)}}else{let f=Math.max(0,o.start),l=Math.min(h.count,o.start+o.count);for(let m=f,g=l;m<g;m++)Lo.fromBufferAttribute(h,m),cf(Lo,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cf(n,t,e,i,s,r,o){let a=Il.distanceSqToPoint(n);if(a<e){let c=new k;Il.closestPointToPoint(n,c),c.applyMatrix4(i);let d=s.ray.origin.distanceTo(c);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Li=class extends Qe{constructor(t,e,i,s,r,o,a,c,d){super(t,e,i,s,r,o,a,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,d;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),d=i[s]-o,d<0)a=s+1;else if(d>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,l=(o-u)/f;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Bt:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new k,s=[],r=[],o=[],a=new k,c=new qt;for(let l=0;l<=t;l++){let m=l/t;s[l]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let d=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=d&&(d=u,i.set(1,0,0)),h<=d&&(d=h,i.set(0,1,0)),f<=d&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(De(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,m))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(De(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],l*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},sa=class extends Pn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),d=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,l=d-this.aY;c=f*u-l*h+this.aX,d=f*h+l*u+this.aY}return i.set(c,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pl=class extends sa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,d){s(o,a,d*(a-r),d*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,d,u,h){let f=(o-r)/d-(a-r)/(d+u)+(a-o)/u,l=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,l*=u,s(o,a,f,l)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Do=new k,Sc=new ah,wc=new ah,Tc=new ah,ci=class extends Pn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let d,u;this.closed||a>0?d=s[(a-1)%r]:(Do.subVectors(s[0],s[1]).add(s[0]),d=Do);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Do.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Do),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,m=Math.pow(d.distanceToSquared(h),l),g=Math.pow(h.distanceToSquared(f),l),x=Math.pow(f.distanceToSquared(u),l);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Sc.initNonuniformCatmullRom(d.x,h.x,f.x,u.x,m,g,x),wc.initNonuniformCatmullRom(d.y,h.y,f.y,u.y,m,g,x),Tc.initNonuniformCatmullRom(d.z,h.z,f.z,u.z,m,g,x)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(d.x,h.x,f.x,u.x,this.tension),wc.initCatmullRom(d.y,h.y,f.y,u.y,this.tension),Tc.initCatmullRom(d.z,h.z,f.z,u.z,this.tension));return i.set(Sc.calc(c),wc.calc(c),Tc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function c_(n,t){let e=1-n;return e*e*t}function l_(n,t){return 2*(1-n)*n*t}function h_(n,t){return n*n*t}function Pr(n,t,e,i){return c_(n,t)+l_(n,e)+h_(n,i)}function u_(n,t){let e=1-n;return e*e*e*t}function f_(n,t){let e=1-n;return 3*e*e*n*t}function d_(n,t){return 3*(1-n)*n*n*t}function p_(n,t){return n*n*n*t}function Lr(n,t,e,i,s){return u_(n,t)+f_(n,e)+d_(n,i)+p_(n,s)}var Ll=class extends Pn{constructor(t=new Bt,e=new Bt,i=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Bt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Lr(t,s.x,r.x,o.x,a.x),Lr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends Pn{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Lr(t,s.x,r.x,o.x,a.x),Lr(t,s.y,r.y,o.y,a.y),Lr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends Pn{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends Pn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends Pn{constructor(t=new Bt,e=new Bt,i=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Bt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Pn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y),Pr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],d=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(lf(a,c.x,d.x,u.x,h.x),lf(a,c.y,d.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},m_=Object.freeze({__proto__:null,ArcCurve:Pl,CatmullRomCurve3:ci,CubicBezierCurve:Ll,CubicBezierCurve3:Dl,EllipseCurve:sa,LineCurve:Ul,LineCurve3:Nl,QuadraticBezierCurve:Fl,QuadraticBezierCurve3:ra,SplineCurve:Ol});var en=class n extends ue{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let d=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],l=[],m=0,g=[],x=i/2,p=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(l,2));function M(){let _=new k,S=new k,E=0,C=(e-t)/i;for(let L=0;L<=r;L++){let w=[],T=L/r,v=T*(e-t)+t;for(let y=0;y<=s;y++){let R=y/s,I=R*c+a,N=Math.sin(I),O=Math.cos(I);S.x=v*N,S.y=-T*i+x,S.z=v*O,h.push(S.x,S.y,S.z),_.set(N,C,O).normalize(),f.push(_.x,_.y,_.z),l.push(R,1-T),w.push(m++)}g.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){let T=g[w][L],v=g[w+1][L],y=g[w+1][L+1],R=g[w][L+1];(t>0||w!==0)&&(u.push(T,v,R),E+=3),(e>0||w!==r-1)&&(u.push(v,y,R),E+=3)}d.addGroup(p,E,0),p+=E}function b(_){let S=m,E=new Bt,C=new k,L=0,w=_===!0?t:e,T=_===!0?1:-1;for(let y=1;y<=s;y++)h.push(0,x*T,0),f.push(0,T,0),l.push(.5,.5),m++;let v=m;for(let y=0;y<=s;y++){let I=y/s*c+a,N=Math.cos(I),O=Math.sin(I);C.x=w*O,C.y=x*T,C.z=w*N,h.push(C.x,C.y,C.z),f.push(0,T,0),E.x=N*.5+.5,E.y=O*.5*T+.5,l.push(E.x,E.y),m++}for(let y=0;y<s;y++){let R=S+y,I=v+y;_===!0?u.push(I,I+1,R):u.push(I+1,I,R),L+=3}d.addGroup(p,L,_===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oa=class n extends en{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vr=class n extends ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),d(i),u(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new k,_=new k,S=new k;for(let E=0;E<e.length;E+=3)l(e[E+0],b),l(e[E+1],_),l(e[E+2],S),c(b,_,S,M)}function c(M,b,_,S){let E=S+1,C=[];for(let L=0;L<=E;L++){C[L]=[];let w=M.clone().lerp(_,L/E),T=b.clone().lerp(_,L/E),v=E-L;for(let y=0;y<=v;y++)y===0&&L===E?C[L][y]=w:C[L][y]=w.clone().lerp(T,y/v)}for(let L=0;L<E;L++)for(let w=0;w<2*(E-L)-1;w++){let T=Math.floor(w/2);w%2===0?(f(C[L][T+1]),f(C[L+1][T]),f(C[L][T])):(f(C[L][T+1]),f(C[L+1][T+1]),f(C[L+1][T]))}}function d(M){let b=new k;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(M),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function u(){let M=new k;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let _=x(M)/2/Math.PI+.5,S=p(M)/Math.PI+.5;o.push(_,1-S)}m(),h()}function h(){for(let M=0;M<o.length;M+=6){let b=o[M+0],_=o[M+2],S=o[M+4],E=Math.max(b,_,S),C=Math.min(b,_,S);E>.9&&C<.1&&(b<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function l(M,b){let _=M*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function m(){let M=new k,b=new k,_=new k,S=new k,E=new Bt,C=new Bt,L=new Bt;for(let w=0,T=0;w<r.length;w+=9,T+=6){M.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),E.set(o[T+0],o[T+1]),C.set(o[T+2],o[T+3]),L.set(o[T+4],o[T+5]),S.copy(M).add(b).add(_).divideScalar(3);let v=x(S);g(E,T+0,M,v),g(C,T+2,b,v),g(L,T+4,_,v)}}function g(M,b,_,S){S<0&&M.x===1&&(o[b]=M.x-1),_.x===0&&_.z===0&&(o[b]=S/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},ss=class n extends Vr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var aa=class n extends Vr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ne=class n extends Vr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Hn=class n extends ue{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],d=[],u=[],h=t,f=(e-t)/s,l=new k,m=new Bt;for(let g=0;g<=s;g++){for(let x=0;x<=i;x++){let p=r+x/i*o;l.x=h*Math.cos(p),l.y=h*Math.sin(p),c.push(l.x,l.y,l.z),d.push(0,0,1),m.x=(l.x/e+1)/2,m.y=(l.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let g=0;g<s;g++){let x=g*(i+1);for(let p=0;p<i;p++){let M=p+x,b=M,_=M+i+1,S=M+i+2,E=M+1;a.push(b,_,E),a.push(_,S,E)}}this.setIndex(a),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var rs=class n extends ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),d=0,u=[],h=new k,f=new k,l=[],m=[],g=[],x=[];for(let p=0;p<=i;p++){let M=[],b=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let E=S/e;h.x=-t*Math.cos(s+E*r)*Math.sin(o+b*a),h.y=t*Math.cos(o+b*a),h.z=t*Math.sin(s+E*r)*Math.sin(o+b*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),x.push(E+_,1-b),M.push(d++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let b=u[p][M+1],_=u[p][M],S=u[p+1][M],E=u[p+1][M+1];(p!==0||o>0)&&l.push(b,_,E),(p!==i-1||c<Math.PI)&&l.push(_,S,E)}this.setIndex(l),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hn=class n extends ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],d=[],u=new k,h=new k,f=new k;for(let l=0;l<=i;l++)for(let m=0;m<=s;m++){let g=m/s*r,x=l/i*Math.PI*2;h.x=(t+e*Math.cos(x))*Math.cos(g),h.y=(t+e*Math.cos(x))*Math.sin(g),h.z=e*Math.sin(x),a.push(h.x,h.y,h.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),d.push(m/s),d.push(l/i)}for(let l=1;l<=i;l++)for(let m=1;m<=s;m++){let g=(s+1)*l+m-1,x=(s+1)*(l-1)+m-1,p=(s+1)*(l-1)+m,M=(s+1)*l+m;o.push(g,x,M),o.push(x,p,M)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ca=class n extends ue{constructor(t=new ra(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,d=new Bt,u=new k,h=[],f=[],l=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(l,2));function g(){for(let b=0;b<e;b++)x(b);x(r===!1?e:0),M(),p()}function x(b){u=t.getPointAt(b/e,u);let _=o.normals[b],S=o.binormals[b];for(let E=0;E<=s;E++){let C=E/s*Math.PI*2,L=Math.sin(C),w=-Math.cos(C);c.x=w*_.x+L*S.x,c.y=w*_.y+L*S.y,c.z=w*_.z+L*S.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){let S=(s+1)*(b-1)+(_-1),E=(s+1)*b+(_-1),C=(s+1)*b+_,L=(s+1)*(b-1)+_;m.push(S,E,L),m.push(E,C,L)}}function M(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)d.x=b/e,d.y=_/s,l.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new m_[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ve=class extends ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ef,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Uo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function g_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ys=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bl=class extends Ys{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jh:r=t,a=2*e-i;break;case Qh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case jh:o=t,c=2*i-e;break;case Qh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let d=(i-e)*.5,u=this.valueSize;this._weightPrev=d/(e-a),this._weightNext=d/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,d=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,l=this._weightNext,m=(i-e)/(s-e),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,M=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,b=(-1-l)*x+(1.5+l)*g+.5*m,_=l*x-l*g;for(let S=0;S!==a;++S)r[S]=p*o[u+S]+M*o[d+S]+b*o[c+S]+_*o[h+S];return r}},kl=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,d=c-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[d+f]*h+o[c+f]*u;return r}},zl=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Uo(e,this.TimeBufferType),this.values=Uo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Uo(t.times,Array),values:Uo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zo:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&g_(s))for(let a=0,c=s.length;a!==c;++a){let d=s[a];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,d=t[a],u=t[a+1];if(d!==u&&(a!==1||d!==t[0]))if(s)c=!0;else{let h=a*i,f=h-i,l=h+i;for(let m=0;m!==i;++m){let g=e[h+m];if(g!==e[f+m]||g!==e[l+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let l=0;l!==i;++l)e[f+l]=e[h+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,d=0;d!==i;++d)e[c+d]=e[a+d];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=fl;var os=class extends Ln{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=zo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Ln{};Vl.prototype.ValueTypeName="color";var Hl=class extends Ln{};Hl.prototype.ValueTypeName="number";var Gl=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),d=t*a;for(let u=d+a;d!==u;d+=4)kn.slerpFlat(r,0,o,d-a,o,d,c);return r}},la=class extends Ln{InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Ln{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=zo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Ln{};Wl.prototype.ValueTypeName="vector";var Xl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return d.push(u,h),this},this.removeHandler=function(u){let h=d.indexOf(u);return h!==-1&&d.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=d.length;h<f;h+=2){let l=d[h],m=d[h+1];if(l.global&&(l.lastIndex=0),l.test(u))return m}return null}}},x_=new Xl,ql=class{constructor(t){this.manager=t!==void 0?t:x_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ua=class extends ha{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ec=new qt,hf=new k,uf=new k,$l=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(hf),uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uf),e.updateMatrixWorld(),Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yl=class extends $l{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ch="\\[\\]\\.:\\/",__=new RegExp("["+ch+"]","g"),lh="[^"+ch+"]",v_="[^"+ch.replace("\\.","")+"]",y_=/((?:WC+[\/:])*)/.source.replace("WC",lh),M_=/(WCOD+)?/.source.replace("WCOD",v_),b_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),S_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),w_=new RegExp("^"+y_+M_+b_+S_+"$"),T_=["material","materials","bones","map"],Zl=class{constructor(t,e,i){let s=i||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(__,"")}static parseTrackName(t){let e=w_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);T_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let d=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===d){d=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(d!==void 0){if(t[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let o=t[s];if(o===void 0){let d=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Zl;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yv=new Float32Array(1);var ff=new qt,fa=class{constructor(t,e,i=0,s=1/0){this.ray=new es(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ff.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ff),this}intersectObject(t,e=!0,i=[]){return Jl(t,this,i,e),i.sort(df),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Jl(t[s],this,i,e);return i.sort(df),i}};function df(n,t){return n.distance-t.distance}function Jl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Jl(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function uh(n,t=!1){let e=new ua(t?13818367:16775935,t?13544653:16768745,t?1.47:1.54),i=new Hr(t?16768969:16773604,t?1.77:1.91);i.position.set(-6,10,5);let s=new Hr(t?11924735:14282239,t?1.37:1.18);return s.position.set(4,5,-6),n.add(i,e,s,i.target),t&&(i.castShadow=!0,Object.assign(i.shadow.camera,{left:-13,right:13,top:14,bottom:-14,near:.05,far:40}),i.shadow.normalBias=.019,i.shadow.bias=-38e-5,i.shadow.radius=3,i.shadow.mapSize.set(2048,2048)),i}var hh;function Ks(){if(hh)return hh;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.24,.89],[.53,.54],[.84,.094],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),hh=new Li(n)}function li(n,t,e=.34){let i=new Kt(new gn(n,t),new xe({map:Ks(),color:4141399,transparent:!0,opacity:e,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.018,i}var Xr=new k;function _n(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Xr.copy(t),Xr[i]=0,Xr.normalize();let d=.5*o/(o+a),u=1-Xr.angleTo(n)/c;return Math.sign(Xr[e])===1?u*d:a/(o+a)+d+d*(1-u)}var ga=class extends de{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,c=new k,d=new k(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,l=u.length/6,m=new k,g=.5/s;for(let x=0,p=0;x<u.length;x+=3,p+=2)switch(a.fromArray(u,x),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[x+0]=d.x*Math.sign(a.x)+c.x*r,u[x+1]=d.y*Math.sign(a.y)+c.y*r,u[x+2]=d.z*Math.sign(a.z)+c.z*r,h[x+0]=c.x,h[x+1]=c.y,h[x+2]=c.z,Math.floor(x/l)){case 0:m.set(1,0,0),f[p+0]=_n(m,c,"z","y",r,i),f[p+1]=1-_n(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),f[p+0]=1-_n(m,c,"z","y",r,i),f[p+1]=1-_n(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),f[p+0]=1-_n(m,c,"x","z",r,t),f[p+1]=_n(m,c,"z","x",r,i);break;case 3:m.set(0,-1,0),f[p+0]=1-_n(m,c,"x","z",r,t),f[p+1]=1-_n(m,c,"z","x",r,i);break;case 4:m.set(0,0,1),f[p+0]=1-_n(m,c,"x","y",r,t),f[p+1]=1-_n(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),f[p+0]=_n(m,c,"x","y",r,t),f[p+1]=1-_n(m,c,"y","x",r,e);break}}};var Of=Math.PI*2,Ff=(n,t)=>Math.sign(n)*Math.abs(n)**t;function Bf(n,t,e,i=!0){let s=[],r=[],o=[],a=[],c=i?n:n+1;for(let u=0;u<t;u++)for(let h=0;h<c;h++){let[f,l,m,g=1,x=0,p=0]=e(h/n,u,h);if(s.push(f,l,m),a.push(g),o.push(x,p),u){if(h===n)continue;let M=(u-1)*c+h,b=(u-1)*c+(h+1)%c;r.push(M,b,M+c,M+c,b,b+c)}}let d=new ue;return d.setAttribute("position",new Zt(s,3)),d.setAttribute("uv",new Zt(o,2)),d.setIndex(r),d.computeVertexNormals(),d.userData.ao=a,d}function Te(n,t=16,e=1,i=!1){let s=Bf(t,n.length,(r,o)=>{let[a,c,d=c,u=0,h=1,f=0]=n[o],l=(r-.5)*Of,m=ie.clamp(.5+l/3.36,0,1);return[f+c*Ff(Math.sin(l),e),a,u+d*Ff(Math.cos(l),e),h,m,(a+.54)/1.08]},!i);if(i){let r=s.attributes.normal;for(let o=0;o<n.length;o++){let a=o*(t+1);r.setXYZ(a,0,r.getY(a),r.getZ(a)),r.setXYZ(a+t,0,r.getY(a),r.getZ(a))}}return s}function un(n,t,e,i=12,s=8){return new rs(1,i,s).scale(n,t,e)}function He(n,t,e,i=.06,s=1){return i?new ga(n,t,e,s,i):new de(n,t,e)}function ls(n,t,e=8,i=1,s=0,r=[0,0,1]){let o=n.map(d=>new k(...d));if(s){let d=new ci(o);o=Array.from({length:s+1},(h,f)=>d.getPoint(f/s));let u=t;t=o.map((h,f)=>{let l=f/s*(u.length-1),m=Math.floor(l);return ie.lerp(u[m],u[m+1]??u[m],l-m)})}let a=new k(...r),c=o.map((d,u)=>{let h=o[Math.min(u+1,o.length-1)].clone().sub(o[Math.max(u-1,0)]).normalize();Math.abs(h.dot(a))>.995&&(a=new k(1,0,0));let f=a.clone().cross(h).normalize();return a=h.clone().cross(f).normalize(),[f,a]});return Bf(e,o.length,(d,u)=>{let[h,f]=c[u],l=d*Of,m=o[u].clone().addScaledVector(h,t[u]*Math.cos(l)).addScaledVector(f,t[u]*i*Math.sin(l));return[m.x,m.y,m.z,.8+.2*Math.sin(Math.PI*u/(o.length-1))]})}function qe(n,t,e=1){let i=new Ot(t),s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=(n.userData.ao?.[o]??1)*(typeof e=="function"?e(s.getX(o),s.getY(o),s.getZ(o)):e);r.push(i.r*a,i.g*a,i.b*a)}return n.setAttribute("color",new Zt(r,3)),n}var ae={x:-3.42,z:-1.74},E_=3.25,js=(n,t,e)=>Math.min(e,Math.max(t,n)),xa=(n,t)=>Math.hypot(n,t),$t=(n,t)=>xa(n.x-t.x,n.z-t.z),_e=n=>-6.22-.6*Math.sin(n*.52),kf=n=>n.z<_e(n.x),fi={left:-36,right:36,top:-55,bottom:29},va={left:-13,right:13,top:76,bottom:100},fn=[{x:0,z:26},{x:0,z:78}],qr=[[-8,81],[8,81],[-9,88],[9,88],[-8,96],[8,96],[0,97]],zf=n=>n.z>=va.top?1:0,vn=[E_,-22.5,22.5],Vf=n=>vn.some(t=>Math.abs(n-t)<=1.28),Gn=n=>zf(n)===1||!kf(n)&&Math.abs(n.x)<10.4&&n.z<8,Di=n=>kf(n)?n.z<-28?2:1:0,ui=[[-8.45,-.62,.94],[-8.6,-4.7,.83],[-1.11,-4.19,.67],[7.42,-3.29,1.15],[8.42,1.659,.78],[-7.92,7.2,.99],[-4.93,11.38,.82],[7.71,9.59,.99],[10.7,6.7,1.13],[-12,1.33,1.18],[-14,6.44,1.3],[-12,-3,.9],[14,-2.32,1.17],[-7.64,-10.81,1.32],[-4.32,-9.63,.95],[.59,-12.54,1.09],[9.43,-11.1,.94],[11.2,-12.3,1.26],[-12.63,-14.66,1.16],[-8.93,-17.42,.91],[-6.45,-23.45,1.22],[.13,-19.51,1.12],[7.38,-18.37,1.26],[11.37,-16.61,.95],[12.5,-23.17,1.26],[4.3,-26.42,1.21],[-10.55,-28.33,1.04],[-14.57,-21.21,.86],[-3.38,-29.71,.96],[14.59,-29.24,1.1]],hs=[[-5.17,3.96,1],[5.32,4.26,.91],[8.2,-.06,.6],[1.16,-4.6,.58],[-9.45,5.38,.83],[-10.23,-10.8,.92],[-1.06,-10.43,.69],[7.62,-9.66,.61],[7.44,-21.5,1.1],[-6.53,-15.1,.72],[-13.6,-25.5,1.1],[1.43,-24.31,.81],[12.5,3.66,.69]],ya=[[1.77,-9.84],[6.29,-11.32],[-2.42,-14.43],[3.16,-16.08],[12.46,-14.67],[-10.74,-13.69],[-5.3,-19.4],[10.54,-22.29],[.3,-22.46],[-11.8,-22.36],[-4.91,-26.33],[5.77,-28.72],[13.67,-26.48],[-13.19,-9.16]];ya.push([-29,-14],[30,-10],[-23,-24],[20,-22],[32,-28],[27,-45],[8,-49],[-9,-51],[-17,-38],[-32,-49],[-30,-34],[3,-36],[14,-31],[-21,-46]);var dh=[[4.65,-10.23,4,0],[-2.26,-12.2,4,0],[19,-19,4,1],[9.11,-16.4,5,0],[-8.65,-12.6,5,0],[-16.4,-18.2,5,1],[-4.03,-17.15,6,0],[24.43,-12.11,6,0],[30.45,-23.52,6,1],[13.21,-21.82,7,0],[-29,-11.1,7,0],[-22,-25.16,7,1],[-12.18,4.03,0,0],[4.12,11.82,0,0],[-25,8,0,1],[12.73,2.03,1,0],[21.71,13.1,1,0],[29,19.5,1,1],[-5.5,14.88,2,0],[16.6,16.3,2,0],[7,24.85,2,1],[-15.36,21.08,3,0],[-28.82,18.1,3,0],[-11.52,26,3,1],[-12,-32,8,0],[6.35,-33.5,8,0],[17,-42,8,1],[10,-39.3,9,0],[-27,-37.4,9,0],[-30,-45.55,9,1],[-21,-34,10,0],[28,-35,10,0],[-14,-49,10,1],[-4.8,-40.51,11,0],[26.51,-47.4,11,0],[1.5,-51.6,11,1]],A_=[...ya,...dh];for(let n=0;n<258;n++){let t=Math.sin(n*78.59)*35,e=Math.cos(n*33.15)*41-13;Math.abs(t)<2.8&&e>22||Math.abs(t)<17&&e>=-31&&e<=11||Math.abs(e-_e(t))<3||A_.some(([i,s])=>xa(t-i,e-s)<2.45)||ui.some(([i,s])=>xa(t-i,e-s)<3.3)||hs.some(([i,s])=>xa(t-i,e-s)<2.5)||(n%3===1?hs:ui).push([t,e,.74+n%11*.057])}var Hf=[[-4.62,-3.98,2.47],[-2.17,-3.33,.72],[5.41,-2.42,.45],[-3.62,-1.91,.47],...[-4.32,4.32].flatMap(n=>[78,84,92,98].map(t=>[n,t,.87])),...qr.map(([n,t])=>[n,t,2.28]),...ui.map(([n,t,e])=>[n,t,e*.582]),...hs.map(([n,t,e])=>[n,t,e*.83])],_a=new Map,C_=(n,t)=>Math.floor(n/4)*256+Math.floor(t/4);for(let n of Hf){let[t,e,i]=n;for(let s=Math.floor((t-i)/4);s<=Math.floor((t+i)/4);s++)for(let r=Math.floor((e-i)/4);r<=Math.floor((e+i)/4);r++){let o=s*256+r;_a.has(o)||_a.set(o,[]),_a.get(o).push(n)}}var R_=[];function hi(n,t){let e=t>=va.top?va:fi;if(n<e.left||n>e.right||t<e.top||t>e.bottom||Math.abs(t-_e(n))<1.57&&!Vf(n))return!1;for(let[i,s,r]of _a.get(C_(n,t))??R_)if((i-n)**2+(s-t)**2<r*r)return!1;return!0}function ph(n,t,e){hi(n.x+t,n.z+e)?(n.x+=t,n.z+=e):hi(n.x+t,n.z)?n.x+=t:hi(n.x,n.z+e)&&(n.z+=e)}function fh(n,t){let e=t.x-n.x,i=t.z-n.z,s=e*e+i*i;if(!s)return!0;for(let[r,o,a]of Hf){if(r+a<Math.min(n.x,t.x)||r-a>Math.max(n.x,t.x)||o+a<Math.min(n.z,t.z)||o-a>Math.max(n.z,t.z))continue;let c=js(((r-n.x)*e+(o-n.z)*i)/s,0,1);if((n.x+c*e-r)**2+(n.z+c*i-o)**2<a*a)return!1}if(Math.min(n.z,t.z)<-4&&Math.max(n.z,t.z)>-8.5){let r=Math.ceil(Math.sqrt(s)*24);for(let o=1;o<=r;o++){let a=n.x+e*o/r;if(Math.abs(n.z+i*o/r-_e(a))<1.57&&!Vf(a))return!1}}return!0}function $r(n,t){let e=zf(n)?va:fi,i={x:js(t.x,e.left,e.right),z:js(t.z,e.top,e.bottom)};if(!hi(i.x,i.z))t:for(let u=.24;u<4;u+=.24)for(let h=0;h<24;h++){let f=Math.atan2(n.z-i.z,n.x-i.x)+Math.PI/12*h,l=i.x+u*Math.cos(f),m=i.z+u*Math.sin(f);if(hi(l,m)){i.x=l,i.z=m;break t}}if(fh(n,i))return[i];let s=[{...n,g:0,f:0}],r=new Map,o=s[0],a=u=>{let h=s.length;for(;h>0;){let f=h-1>>1;if(s[f].f<=u.f)break;s[h]=s[f],h=f}s[h]=u},c=()=>{let u=s[0],h=s.pop();if(s.length){let f=0;for(;2*f+1<s.length;){let l=2*f+1;if(l+1<s.length&&s[l+1].f<s[l].f&&l++,s[l].f>=h.f)break;s[f]=s[l],f=l}s[f]=h}return u};for(let u=0;s.length&&u<34500;u++){let h=c();if(!(h.g>(r.get(h.x*256+h.z)??1/0))){if($t(h,i)<$t(o,i)&&(o=h),$t(h,i)<.76&&fh(h,i)){o={...i,prev:h};break}for(let f=-1;f<=1;f++)for(let l=-1;l<=1;l++){let m={x:Math.round(2*h.x+f)/2,z:Math.round(2*h.z+l)/2,prev:h},g=m.x*256+m.z,x=h.g+$t(h,m);(r.get(g)??1/0)<=x||!hi(m.x,m.z)||!hi((h.x+m.x)/2,(h.z+m.z)/2)||(r.set(g,x),a({...m,g:x,f:x+$t(m,i)*1.12}))}}}let d=[];for(;o.prev;){d.unshift({x:o.x,z:o.z});let u=o.prev;for(;u.prev&&fh(o,u.prev);)u=u.prev;o=u}return d}function Wn(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var Ma=136,I_=-13,mh=[[[0,27],[-2,22],[-2,13],[1.1,8],[-.7,3.5],[0,.72],[1.1,-.9],[3.25,-3.12],[3.25,-7],[3.25,-9.4],[2.3,-12.31],[3.32,-15.7],[.43,-18.5],[-2.1,-22.6],[-2.8,-27]],[[.23,.33],[-1.9,-.16],[-3.48,-1.09],[-4.15,-2.3]],[[-2.7,-.62],[-7,1.74],[-12,.16],[-17,2.4]],[[.38,1.01],[3.1,1.1],[6,.03],[11.27,1.1],[17,-.1]],[[2.85,-11.32],[6.9,-13.52],[11,-14.24],[14.76,-18.33],[12.04,-22.64],[7.33,-24.36],[3,-28.94]],[[2.5,-15.5],[-2.3,-15.4],[-5.88,-13.1],[-10.33,-12.2],[-14.8,-16.8],[-14.3,-22.8],[-19,-30],[-22,-42],[-13,-50]],[[-17,2.4],[-22.5,-3],[-22.5,-11],[-16,-16],[-14,-21]],[[17,-.1],[22.5,-3],[22.5,-10],[17,-17],[20,-26],[26,-36],[20,-48],[3,-52]],[[-2.8,-27],[3,-32],[6,-39],[-4,-45],[1,-52]],[[-30,15],[-16,19],[-2,22],[10,20],[23,14],[22.5,-3]],[[-22.5,-3],[-28,6],[-30,15]]],ba=mh.map(n=>new ci(n.map(([t,e])=>new k(t,0,e))).getSpacedPoints(n.length*6));function Qs(n,t,e=0){if(n*n+t*t<(2.05+e)**2)return!0;for(let[i,s]of ba.entries()){let r=(i===0?1.41:i===1?1.11:.838)+e;for(let o of s)if((o.x-n)**2+(o.z-t)**2<r*r)return!0}return!1}function Gf(n){let t=Wn(307),e=n?3072:4096,i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d");s.scale(e/Ma,e/Ma),s.translate(68,81);let r=(f,l,m,g,x,p=0)=>{s.fillStyle=x,s.beginPath(),s.ellipse(f,l,m,g,p,0,Math.PI*2),s.fill()};function o(f,l,m,g,x){s.save(),s.translate(f,l),s.scale(m,g);let p=s.createRadialGradient(0,0,0,0,0,1);p.addColorStop(0,x),p.addColorStop(.43,x+"ac"),p.addColorStop(1,x+"00"),r(0,0,1,1,p),s.restore()}let a=s.createLinearGradient(0,24,1,-52);[[0,"#566675"],[.295,"#728b93"],[.42,"#617783"],[.59,"#688e89"],[.65,"#827a91"],[.78,"#695881"],[1,"#544c72"]].forEach(([f,l])=>a.addColorStop(f,l)),s.fillStyle=a,s.fillRect(-68,-81,136,136);for(let f=0;f<1130;f++){let l=t()*98-49,m=t()*110-70;s.globalAlpha=t()*.31,o(l,m,1+t()*5,.6+t()*4,t()>.5?"#c697a9":"#203853")}s.globalAlpha=1;for(let f=0;f<32e3;f++){let l=t()*90-45,m=t()*100-64;r(l,m,.043+t()*.23,.033+t()*.077,t()>.5?"#c5e9e125":"#162f572a",t()*2)}s.lineCap=s.lineJoin="round";let c=(f,l,m)=>{s.beginPath();for(let g of f)s.lineTo(g.x,g.z);s.strokeStyle=l,s.lineWidth=m,s.stroke()};for(let[f,l]of[["#73838b",.58],["#b1a099",.168],["#bdaea4",0]]){for(let[m,g]of ba.entries())c(g,f,(m===0?2.97:m===1?2.3:1.61)+l);r(.02,0,2.36+l,2.03+l,f,-.57)}for(let f=0;f<2900;f++){let l=ba[Math.floor(t()*ba.length)],m=l[Math.floor(t()*l.length)],g=m.x+t()*3.6-1.8,x=m.z+t()*3.6-1.8;Qs(g,x,.1)&&r(g,x,.037+t()*.122,.019+t()*.064,t()<.45?"#7b637545":"#f9dfbf45",t()-.5)}for(let f=0;f<290;f++){let l=t()*72-36,m=t()*84-55;if(!Qs(l,m,-.15))continue;let g=.094+t()*.284,x=g*.72;r(l,m+.038,g,x,"#837788"),r(l,m,g,x,"#c2b8b4")}let d=Array.from({length:690},(f,l)=>{let m=-65+l*.19;return{x:m,z:_e(m)}});for(let[f,l]of[[3.58,"#48435f"],[3.21,"#635574"],[2.96,"#384266"],[2.765,"#85e4dc"],[2.64,"#3d97ab"],[2.26,"#236083"],[1.84,"#223e69"]])c(d,l,f);for(let f=0;f<478;f++){let l=t()*84-42,m=_e(l)+(t()-.5)*2.31;r(l,m,t()*.22+.03,.014+t()*.046,t()<.3?"#e1fff99d":"#2cb8ce66",-.17*Math.cos(l*.52))}for(let[f,l,m]of ui)o(f+.52*m,l-.53*m,2.77*m,2.4*m,"#373851"),o(f,l,.93*m,.78*m,"#1a293b");for(let[f,l,m]of hs)o(f,l,1.6*m,1.29*m,"#414058");o(-4.53,-3.35,4.88,3.37,"#386976"),o(-2.11,-3.44,1.33,.83,"#6a6860");for(let f of vn)o(f,_e(f),2.3,3.42,"#192742");for(let f=0;f<225;f++){let l=t()*82-41,m=t()*94-59;if(Qs(l,m,.82)||Math.abs(m-_e(l))<2.5)continue;let g=.5+t()*1.4;for(let x=0;x<3;x++)s.strokeStyle=x?"#c9b4d54f":"#4259706b",s.lineWidth=.042,s.beginPath(),s.ellipse(l,m,g+x*.127,g*.72+x*.11,.53,.2+x*.27,4.98),s.stroke()}for(let f=0;f<12;f++){s.beginPath(),s.arc(0,0,2.035,f*.524,f*.524+.388),s.strokeStyle="#ede2cead",s.lineWidth=.049,s.stroke();let l=f*.524;r(2.033*Math.cos(l),2.033*Math.sin(l),.064,.064,"#685873")}let u=new Li(i);u.colorSpace=ze,u.anisotropy=4;let h=new Kt(new gn(Ma,Ma),new Ve({map:u,roughness:1}));return h.rotation.x=-Math.PI/2,h.position.z=I_,h.receiveShadow=!0,h}var Xn="#394766",P_="#29445c",Fe="#d6ccca",tr="#dfa46a",gh="#8a6582",Sa="#84edde",Ui="#fffdf0",wa=Math.PI,{cos:yn,sin:Dn}=Math;function Wf(n,t){let e=Wn(147),i=H=>H[Math.floor(e()*H.length)],s=new Map,r={},o=new qt,a=new kn,c=new k,d=new k,u=new tn;function h(H,B){return r[H]||(r[H]=B()),r[H]}function f(H,B,U,$,K,nt,ot,gt,Rt=0,Tt=0,kt=0,F=!0){let ht=H.id+"-"+F;s.has(ht)||s.set(ht,{g:H,cast:F,items:[]}),o.compose(d.set(U,$,K),a.setFromEuler(u.set(Rt,Tt,kt,"YXZ")),c.set(nt,ot,gt)),s.get(ht).items.push({matrix:o.clone(),color:new Ot(B),x:U,y:$,z:K,r:Math.max(nt,ot,gt),cluster:g})}let l=[];function m(H,B,U,$,K){l.push({x:H,y:B,z:U,r:$,color:new Ot(K),cluster:g})}let g=null,x=(H,B,U,$,K,nt,ot,gt=0,Rt=0,Tt=0,kt=!0)=>f(h("orb",()=>qe(un(1,1,1,12,8),Ui,(F,ht)=>.84+ht*.17)),H,B,U,$,K,nt,ot,gt,Rt,Tt,kt),p=(H,B,U,$,K,nt,ot,gt=0,Rt=0,Tt=0,kt=.09)=>f(h("box"+kt,()=>He(1,1,1,kt)),H,B,U,$,K,nt,ot,gt,Rt,Tt),M=(H,B,U,$,K,nt,ot,gt=0,Rt=0,Tt=0)=>f(h("cyl",()=>new en(1,1,1,30)),H,B,U,$,K,nt,ot,gt,Rt,Tt),b=(H,B,U,$,K,nt,ot,gt=0,Rt=0,Tt=0,kt=!1)=>f(h("small",()=>un(1,1,1,6,4)),H,B,U,$,K,nt,ot,gt,Rt,Tt,kt),_=(H,B,U,$,K,nt,ot,gt=0,Rt=!1)=>f(h("rock",()=>qe(new ss(1,0),Ui,(Tt,kt)=>.8+.22*kt)),H,B,U,$,K,nt,ot,.11,gt,.14,Rt);function S(H,B,U,$,K=5){let nt=e()*6.28;for(let ot=0;ot<K;ot++){let gt=nt+ot*2.4,Rt=U*(.65+.55*e()),Tt=h("petal",()=>qe(Te([[0,.047,.03],[.34,.18,.086],[.63,.165,.077],[.911,.095,.048,.048],[1,.002,.002,.09]],5),Ui,(kt,F)=>.54+.55*F));f(Tt,i($),H,.008,B,Rt,Rt,Rt,e()*.9+.28,gt,0,U>.45)}}let E=["#8ca4ae","#8595b5","#ad9aba","#8fbfb6"],C=["#384964","#5a6791","#709aab","#64baae"];n.add(Gf(t));function L(H,B,U,$){if(Qs(H,B,.28))return;let K=h("stalk",()=>ls([[0,0,0],[.16,.57,0],[.12,.87,0],[0,1,0]],[.072,.049,.071,.045],5));f(K,"#675580",H,0,B,U,U,U),b($,H,U,B,.172*U,.256*U,.169*U),b(Fe,H-.04*U,U*1.112,B+.085*U,.109*U,.116*U,.102*U)}function w(H,B,U,$){let K=B<-28,nt=$%4===1,ot=K?"#695580":"#485471",gt=K?"#f59b94":nt?"#9fe6d6":"#ffbd90",Rt=K?"#8a657f":nt?"#417f8c":"#906884",Tt=h("spire",()=>qe(Te([[0,.528],[.294,.34],[.645,.21,.219,0,1,-.091],[1.31,.135,.135,0,1,-.241],[1.86,.172,.17,0,1,-.143],[2.22,.31],[2.48,.523]],10),Ui,(ht,st)=>.72+st*.09)),kt=h("saucer",()=>{let ht=Te([[-.31,.035],[-.255,.59],[-.157,1.24],[-.062,1.445],[.051,1.478],[.194,1.15],[.28,.596],[.473,.281],[.508,.002]],28),st=ht.attributes.position;for(let tt=0;tt<st.count;tt++){let ct=Math.atan2(st.getX(tt),st.getZ(tt));st.setY(tt,st.getY(tt)+.091*Math.sin(ct*4)*Math.hypot(st.getX(tt),st.getZ(tt)))}return ht.computeVertexNormals(),qe(ht,Ui,(tt,ct)=>.87+ct*.58)});function F(ht,st,tt,ct){f(Tt,ot,ht,0,st,tt,tt,tt);for(let yt=0;yt<3;yt++){let pt=2.132+yt*.109;M(yt===1?gt:Rt,ht,pt*tt,st,(.319+yt*.071)*tt,.074*tt,(.319+yt*.071)*tt)}f(kt,gt,ht,2.491*tt,st,1.018*tt,tt,1.018*tt,ct,.11,ct),f(kt,Rt,ht,2.597*tt,st,tt,tt,tt,ct,.11,ct),x(gt,ht,3.094*tt,st,.186*tt,.151*tt,.186*tt);for(let yt=0;yt<9;yt++){let pt=yt*2.399,D=.962*Dn(pt),A=.962*yn(pt),X=ct*(D-A)+.09*Math.sin(4*(pt-.11));if(b(gt,ht+D*tt,(2.831+X)*tt,st+A*tt,.098*tt,.047*tt,.11*tt),yt%2===0){let j=.31+.232*Math.cos(yt*6.9);b(ot,ht+D*tt,(2.31-j*.5+X)*tt,st+A*tt,.024*tt,(j*.6+.026)*tt,.024*tt),b(gt,ht+D*tt,(2.29-j+X)*tt,st+A*tt,.069*tt,.135*tt,.069*tt),m(ht+D*tt,(2.29-j+X)*tt,st+A*tt,.704*tt,gt)}}}if(g={x:H,z:B,s:U},$%5===2){let ht=h("ancient",()=>new hn(1,.17,7,36,5.59));f(ht,"#484268",H,1.48*U,B,U,U,U,.03,-.4,.962),f(ht,"#88ccd4",H,1.48*U,B,.975*U,.975*U,.975*U,.03,-.4,.81),f(ht,ot,H,1.48*U,B,1.12*U,1.12*U,1.12*U,.03,-.4,1.53);let st=h("seed",()=>new Ne(1));f(st,gt,H,1.58*U,B,.297*U,.557*U,.297*U,0,.62),m(H,1.58*U,B,2.08*U,gt),_(ot,H,.293*U,B,.885*U,.598*U,.68*U,.62)}else if(K){let ht=h("curl",()=>qe(ls([[.13,0,0],[.47,.46,.05],[.88,1.07,-.07],[.75,1.714,-.267],[.37,2.16,-.228],[.38,2.538,-.144]],[.295,.301,.209,.174,.109,.018],t?6:9,.77,t?5:12),Ui,(tt,ct)=>.57+.175*ct));for(let tt=0;tt<4;tt++){let ct=tt*wa*.5+$*.53,yt=.84+.23*yn(tt*1.8+$);f(ht,tt%2?"#997aab":"#627e99",H,0,B,U,U*yt,U,0,ct);for(let pt=0;pt<3;pt++){let D=.737+.154*pt,A=.04-pt*.07,X=.68+.19*pt,j=(.093-pt*.012)*U;b(tt%2?"#ffc887":"#aadcca",H+(yn(ct)*D+Dn(ct)*A)*U,U*yt*X,B+(yn(ct)*A-Dn(ct)*D)*U,j,j,j)}b("#eeb09f",H+(.38*yn(ct)-.15*Dn(ct))*U,2.62*U*yt,B+(-.15*yn(ct)-.38*Dn(ct))*U,.055*U,.13*U,.055*U)}let st=h("violet-seed",()=>qe(Te([[0,.012],[.16,.211],[.59,.363],[.81,.299],[1,.012]],7),Ui,(tt,ct)=>.76+.4*ct));m(H,1.951*U,B,2.436*U,"#ee85ab"),f(st,"#eda3a7",H,1.275*U,B,U,1.135*U,U,0,$),f(st,"#ffd695",H,1.616*U,B,1.075*U,.521*U,1.075*U,0,$),f(st,"#ffd695",H,2.597*U,B,.304*U,.328*U,.304*U,0,$)}else if(B<_e(H)&&$%3===0){let ht=h("lens",()=>new hn(1,.077,6,29));for(let st of[-1,1]){let tt=h("fin",()=>qe(Te([[0,.36,.329],[.577,.435,.341],[1.252,.184,.258],[2,.115,.181],[2.18,0,0]],6),Ui,(ct,yt)=>.74+.12*yt));f(tt,"#484361",H+.526*st*U,0,B,U,U,U,0,.07,-st*.202),f(ht,"#9adaa9",H+.83*st*U,1.47*U,B,.218*U,.248*U,.195*U,1.57,0,.14)}m(H,1.87*U,B,2.88*U,"#8ffff2"),x("#447486",H,1.87*U,B,.392*U,.39*U,.392*U),x("#a5f2d5",H,1.878*U,B,.281*U,.281*U,.48*U),f(ht,"#d5b48b",H,1.87*U,B,.571*U,.571*U,.571*U,.11,-.21),f(ht,"#95ccc1",H,1.87*U,B,.751*U,.751*U,.751*U,.81,1.34);for(let st=0;st<3;st++)b("#c4e7e4",H,(.57+.286*st)*U,B,.074*U,.11*U,.074*U)}else F(H,B,U,.14*Math.sin($+1)),F(H-.839*U,B+.4*U,.48*U,-.172);g=null;for(let ht=0;ht<6;ht++){let st=ht*2.39;S(H+.553*U*yn(st),B+.553*U*Dn(st),(.64+.447*e())*U,K?E:C,5),ht<3&&L(H+.918*U*yn(st),B+.918*U*Dn(st),U*.644,gt)}}ui.forEach(([H,B,U],$)=>w(H,B,U,$));for(let H=0;H<20;H++)for(let B of[-1,1]){let U=B*40,$=H*4.65-57;_("#57627f",U,0,$,3.36,3+e()*4,4.71,H,!0),_("#514967",H*4.45-40,0,B>0?33:-60,4.29,3+e()*3,4.2,H,!0)}function T(H,B,U){for(let $=0;$<5;$++){let K=$*2.4,nt=$?.718:0,ot=U*($?.25+e()*.35:1);_(i(["#414966","#555472","#6e627d"]),H+U*nt*yn(K),.24*ot,B+U*nt*Dn(K),ot,.834*ot,ot*.86,K,!0),S(H+U*yn(K),B+U*Dn(K),U*(.47+e()*.64),C)}for(let $=0;$<3;$++){let K=($-1)*U*.376,nt=U*($===1?1.59:1.15),ot=h("spike",()=>new oa(1,1,5));f(ot,["#987dab","#9eb6c8","#a38991"][$],H+K,.54*nt,B,nt*.245,nt,nt*.25,0,.39,-K*.7)}}for(let H of hs)T(...H);for(let H=0;H<(t?3160:5530);H++){let B=e()*76-38,U=e()*88-57;if(Math.abs(U-_e(B))<1.78||Qs(B,U,.02))continue;let $=e();if($<.11){let K=i(["#ce9e91","#80c0d4","#ffb791","#a786ce"]);for(let nt=0;nt<3;nt++)L(B+e()*.53,U+e()*.37,.39+e()*.41,K)}else if($<.25)S(B,U,.36+e()*.41,e()<.6?C:E,5);else if($<.35)for(let K=0;K<3;K++){let nt=e()*.186+.047;_("#6e6383",B+e()*.44,.007,U+e()*.4,nt,.6*nt,nt,e()*6)}else S(B,U,.11+e()*.201,E,3)}for(let H=0;H<204;H++){let B=e()*76-38;if(vn.some(nt=>Math.abs(B-nt)<1.86))continue;let U=H%2?1:-1,$=_e(B)+U*(1.39+e()*.179),K=e()*.363+.088;_("#595677",B,.008,$,K,.762*K,K*.968,e()*4,!0),H%3===0&&S(B,$+U*.3,.85,C),H%6===0&&x("#58909f",B,.014,$-U*.65,.231,.029,.167)}let v=-4.65,y=-4.02;g={x:v,z:y,s:1.4,lab:!0},M(Xn,v,.18,y,2.49,.34,2.21),M(Fe,v,.373,y,2.45,.12,2.188),M("#c1ced4",v,1.27,y,2.21,1.71,2.03),M(Fe,v,1.44,y,2.23,1.511,2.059),M(Xn,v,1.665,y,2.264,.956,2.088),M("#30637e",v,1.698,y,2.282,.707,2.095),M("#6caabb",v,1.913,y,2.287,.19,2.102);for(let H=0;H<12;H++){let B=H*wa/6;p(Fe,v+2.22*Dn(B),1.69,y+2.055*yn(B),.135,1.15,.107,0,B)}x(Fe,v,2.23,y,2.342,1.317,2.186),M(gh,v,2.364,y,2.365,.241,2.193),M(Fe,v,2.167,y,2.4,.217,2.239),M(Xn,v,3.437,y,.99,.188,.893),M(tr,v,3.594,y,.852,.136,.765),x("#5d91ab",v,3.65,y,.674,.319,.61),M(Xn,v-1.031,3.762,y-.13,.048,1.786,.048),x(tr,v-1.031,4.639,y-.13,.131,.131,.131),p(Fe,v,.82,y+1.973,1.67,2.56,.648,0,0,0,.173),p(Xn,v,.91,y+2.081,1.426,2.055,.636,0,0,0,.158),p("#5d849b",v,.906,y+2.225,1.17,1.81,.389,0,0,0,.128),p(Xn,v,.853,y+2.431,.052,1.674,.04);for(let H of[-1,1])p(Sa,v+.306*H,1.252,y+2.43,.355,.356,.057,0,0,0,.282);p(gh,v,2.115,y+2.149,1.893,.311,.947),p(Fe,v,2.1,y+2.645,.928,.092,.045);for(let H=0;H<3;H++)p(H===2?"#8ba2b0":Fe,v,.345-H*.127,y+2.408+H*.245,1.723+.079*H,.194,.411);let R=v+.027;M(Fe,R,2.822,y+1.948,.525,.124,.525,wa/2),M(gh,R,2.822,y+2.023,.425,.062,.425,wa/2),x(tr,R,2.822,y+2.105,.209,.209,.093),f(h("logo",()=>new hn(.299,.032,6,26)),Fe,R,2.822,y+2.179,1,.44,1,0,0,.388);for(let H of[-1,1])p(Xn,v+1.25*H,1.049,y+1.698,.253,1.98,.213,0,.644*H),p(Sa,v+1.289*H,1.042,y+1.783,.069,.603,.117,0,.644*H);g=null,p(Xn,ae.x,.614,ae.z,.396,1.226,.375),p(Fe,ae.x,1.098,ae.z,.865,.694,.323,-.29),p(P_,ae.x,1.132,ae.z+.117,.742,.548,.161,-.29),p(Sa,ae.x,1.176,ae.z+.218,.231,.24,.044,-.29,0,.785);for(let[H,B,U]of[[-2.09,.426,-3.056],[-1.386,.365,-3.69],[-2.041,1.101,-3.181],[-7.181,.404,-2.224]]){let $=B>1?.72:1;p("#535671",H,B,U,.899*$,.822*$,.825*$,0,-.258),p(tr,H,B+.254*$,U,.934*$,.186*$,.848*$,0,-.258),p(Fe,H-.091,B-.052,U+.394*$,.416*$,.229*$,.052*$,0,-.258)}for(let H of vn){let B=_e(H);for(let U=0;U<11;U++){let $=B-2.167+.433*U;p(U%2?"#686b81":"#777c90",H,.045,$,3.17,.115,.418,0,0,0,.049);for(let K of[-1,1])if(p(Sa,H+K*1.276,.108,$,.056,.021,.357),U%4===1&&p("#e6dacc",H+K*.16,.108,$,.362,.021,.069,0,-.539*K),U%5===0){let nt=H+K*1.549;M(Xn,nt,.447,$,.132,.878,.132),M(Fe,nt,.717,$,.168,.49,.168),M(tr,nt,.94,$,.182,.13,.182)}}for(let U of[-1,1])p("#444061",H+U*1.54,.164,B,.153,.249,4.707),p("#89d2da",H+U*1.54,.678,B,.121,.109,4.473)}let I=5.41,N=-2.42;M("#353c5a",I,.868,N,.105,1.736,.105),M(Fe,I,1.727,N,.15,.182,.15),p("#6d7591",I,1.277,N,1.5,.55,.17,0,-.25,.09),p("#374661",I-.024,1.307,N+.053,1.417,.433,.124,0,-.25,.09);for(let H of[-1,1])p(Fe,I-.22,1.342+.075*H,N+.126,.305,.105,.058,0,-.25,H*.668);p(Fe,I+.032,1.34,N+.157,.535,.097,.06,0,-.25,.09);for(let H=0;H<=12;H++)for(let B of[-1,1])for(let[U,$]of[[36.36*B,-55+7*H],[-36+H*6,B>0?29.33:-55.33]])M(Xn,U,.293,$,.148,.58,.148),M(tr,U,.629,$,.129,.107,.129);let O=new Ve({roughness:.92});for(let H of s.values()){let{g:B,cast:U,items:$}=H,K=new Map;for(let ot of $){let gt=Math.floor(ot.x/8)*8+4,Rt=Math.floor(ot.z/8)*8+4,Tt=gt*256+Rt;K.has(Tt)||K.set(Tt,{x:gt,z:Rt,r:0,items:[]});let kt=K.get(Tt);kt.r=Math.max(kt.r,ot.r+6+Math.abs(ot.y-1.127)*1.68),kt.items.push(ot)}H.cells=[...K.values()],H.items=null;let nt=H.mesh=new ns(B,O,$.length);nt.instanceMatrix.setUsage(Wr),nt.setColorAt(0,$[0].color),nt.instanceColor.setUsage(Wr),nt.frustumCulled=!1,nt.castShadow=U,nt.receiveShadow=!0,n.add(nt)}let q=new ns(new gn(1,1),new xe({transparent:!0,map:Ks(),depthWrite:!1,blending:si,opacity:.35,fog:!1}),l.length);q.frustumCulled=!1,n.add(q);let z=-100,it=-100,ut=0,ft=0,Ut=0;return(H,B,U,$,K)=>{if(Math.hypot(H-z,B-it)<.22&&Math.abs(U-ut)<.015&&$===ft&&K===Ut)return;z=H,it=B,ut=U,ft=$,Ut=K;let nt=Dn(U),ot=yn(U);a.setFromEuler(u.set(-.543,U,0,"YXZ"));let gt=0;for(let Rt of l){let{x:Tt,y:kt,z:F,r:ht,color:st,cluster:tt}=Rt,ct=(Tt-H)*ot-(F-B)*nt,yt=(F-B)*ot+(Tt-H)*nt;if(Math.abs(ct)>$+ht||Math.abs((kt-1.127)*.856-yt*.517)>K+ht)continue;let pt=(tt.z-B)*ot+(tt.x-H)*nt;pt>.24&&Math.abs((tt.x-H)*ot-(tt.z-B)*nt)<1.77*tt.s+.42&&pt<6.8*tt.s||(o.compose(d.set(Tt+nt*ht*.23,kt+ht*.14,F+ot*ht*.23),a,c.set(ht,ht,1)),q.setMatrixAt(gt,o),q.setColorAt(gt++,st))}q.count=gt,gt&&(q.instanceMatrix.needsUpdate=!0,q.instanceColor.needsUpdate=!0);for(let{mesh:Rt,cells:Tt,cast:kt}of s.values()){let F=0;for(let ht of Tt){let st=ht.x-H,tt=ht.z-B;if(!(Math.abs(st*ot-tt*nt)>$+ht.r+2||Math.abs(st*nt+tt*ot)>K*1.94+ht.r*2+2))for(let ct of ht.items){let yt=ct.x-H,pt=ct.z-B;if(ct.r>=4.2&&(Math.abs(ct.x)>=40||ct.z>=33||ct.z<=-60)&&yt*nt+pt*ot>0)continue;let D=ct.r+(kt?1.07:.45);if(Math.abs(yt*ot-pt*nt)>$+D||Math.abs((ct.y-1.127)*.856-(yt*nt+pt*ot)*.517)>K+D)continue;let A=ct.cluster;if(A){let X=(A.x-H)*ot-(A.z-B)*nt,j=(A.z-B)*ot+(A.x-H)*nt;if(A.lab){if(j>.24&&j<5.85&&Math.abs(X)<2.77&&ct.y>.41)continue}else if(j>.24&&Math.abs(X)<1.77*A.s+.42&&j<6.8*A.s)continue}Rt.setMatrixAt(F,ct.matrix),Rt.setColorAt(F,ct.color),F++}}if(Rt.count=F,Rt.visible=F>0,!!F)for(let ht of[Rt.instanceMatrix,Rt.instanceColor])ht.clearUpdateRanges(),ht.addUpdateRange(0,ht.itemSize*F),ht.needsUpdate=!0}}}var Xf=["Drift","Comet","Halo bob","Twin orbit","Cinder","Tide","Meteor","Lunar","Breeze","Nova"],qf=["Dawn","Iris","Ember","Fern","Sky","Onyx","Sol","Frost","Dusk","Rose"];function $f(n,t,e,i,s,r){let o="head",a=r?.84:1,c=(h,f,l,m,g,x,p,M=0)=>n.ball(o,h,f*a,l*a,m*a,g*a,x*a,p*a,[0,0,M],14,10),d=(h,f,l,m=1)=>n.tuft(o,h,f.map(g=>g.map(x=>x*a)),l.map(g=>g*a),m,10,10),u=[-1,1];for(let h of u)d(e,[[.31*h,.48,.1],[.49*h,.29,.218],[.515*h,.046,.146],[.481*h,-.094,.139]],[.143,.128,.083,.012]);if([2,3,7].includes(t))for(let h=-4;h<=4;h++){let f=h*.357,l=Math.sin(f),m=-Math.cos(f),g=t===7?.84:t===2?.415:.207;d(h%2?i:e,[[l*.36,.434,m*.33-.078],[l*.514,.187,m*.512-.097],[l*.543,-g*.74,m*.554-.125],[l*.478,-g,m*.485-.163]],[.105,.166,.156,.03],1.21)}if(t===1||t===6){for(let h=-2;h<=2;h++){let f=h*.213,l=1.056-Math.abs(h)*.14;d(h===0?s:i,[[f*.92,.297,.275],[f,.51,.373],[f*1.21,l*.844,.161],[f*1.57+(t===1?.25:0),l,-.187]],[.084,.154,.124,.005],1.5)}if(t===6)for(let h of u)for(let f=0;f<3;f++)d(e,[[h*.254,.39,-.14],[h*.568,.47-f*.139,-.218],[h*.871,.597-f*.207,-.345]],[.13,.176,.006])}else if(t===4){for(let h=0;h<12;h++){let f=h*.5236;c(h%3?i:e,.491*Math.sin(f),.367+.071*Math.cos(f*3),.392*Math.cos(f)-.023,.208,.224,.219)}for(let h=-1;h<=1;h++)c(i,h*.292,.615-h*h*.087,.052,.252,.243,.319);c(s,.318,.574,.367,.118,.11,.105)}else if(t===2||t===3){for(let h=-3;h<=3;h++){let f=h*.15;d(h===-2?s:i,[[f*.7,.57,.127],[f,.429,.459-f*f],[f,.187,.514-f*f],[f-.026,.116-Math.abs(h)*.018,.47-f*f]],[.096,.14,.106,.022])}if(t===3)for(let h of u)c(e,h*.567,.526,-.165,.302,.295,.274),c(i,h*.563,.576,-.135,.279,.27,.277),c(s,h*.671,.659,.083,.093,.056,.044,.39*h)}else{let h=t===8?-1:1;for(let f of u){let l=t===7?.06:t===9?.167:.128;d(i,[[.061*f,.608,.123],[.236*f,.491,.448],[.462*f,.207,.338],[.536*f,l,.286]],[.082,.207,.139,.013],1.2)}if((t===5||t===8)&&(d(i,[[-h*.421,.343,.27],[-h*.169,.594,.378],[h*.199,.357,.506],[h*.562,.062,.292],[h*.715,.164,.201]],[.068,.172,.218,.108,.004]),d(s,[[-h*.314,.487,.379],[0,.559,.558],[h*.318,.296,.599],[h*.507,.164,.435]],[.021,.08,.067,.003])),t===5)for(let f of u)d(e,[[f*.37,.324,.027],[f*.517,.052,-.16],[f*.625,-.223,-.268],[f*.791,-.123,-.321]],[.108,.162,.119,.008]),d(i,[[f*.32,.263,-.089],[f*.489,-.085,-.25],[f*.499,-.431,-.297],[f*.673,-.378,-.392]],[.169,.172,.104,.029]);if(t===8&&(d(i,[[-.263,.519,.088],[.103,.718,.125],[.423,.689,.063],[.547,.831,-.052]],[.106,.147,.079,.003]),d(s,[[.012,.53,.407],[.193,.694,.367],[.387,.695,.309],[.542,.788,.213]],[.101,.079,.044,.004])),t===7&&(c(i,0,.678,-.219,.27,.241,.26),c(s,0,.586,-.26,.293,.071,.265)),t===9){for(let f=-1;f<=1;f++)d(f?i:s,[[0,.496,-.226],[.056,.743,-.345],[f*.167,.782,-.626],[f*.281,.259,-.934],[f*.29,-.299,-.867]],[.139,.193,.228,.17,.011]);c(s,0,.703,-.212,.252,.083,.202)}}}var xh="#f5ae51",Ta="#413754",L_="#ffecca",Yf="#81faff";function Zf(n,t){let{patch:e,ball:i,put:s}=n;if(t(14)||t(15)){let r="hand-1",o=t(15),a=o?1.42:.716;n.module(o?"saber":"shard"),e(r,Ta,0,-.164,.023,.101,.461,.107,.032),i(r,xh,0,.066,.023,.092,.087,.092),e(r,xh,0,-.361,.023,.521,.091,.139,.042),e(r,Ta,0,-.412,.023,.268,.161,.174,.029);let c=Te([[-a,.001,.002],[-a*.74,.114,.054],[-a*.17,.157,.072],[0,.104,.056]],4);s(r,c,o?"#8cdfee":"#cfacff",0,-.442,.023),s(r,new Ne(1).scale(.044,a*.409,.024),L_,0,-.442-a*.383,.079),i(r,Yf,0,-.412,.113,.058,.053,.029)}if(t(16)){n.module("orbitGuard");let r="hand1";for(let[o,a,c]of[[.114,.469,Ta],[.164,.448,xh],[.183,.391,"#7160ae"],[.223,.286,Ta]])s(r,new en(a,a,.104,10),c,o,-.091,.105,[0,-.52,1.57]);s(r,new Ne(1).scale(.105,.229,.146),Yf,.307,-.086,.162,[0,-.52,0])}}function Jf(n,t,e,i,s){let r=(l,m)=>ie.smoothstep(t,l,m),o=r(0,.23)-r(.23,.47),a=r(.19,.45)-r(.57,.98),c=r(.21,.63)-r(.66,1),d=r(0,.15)-r(.69,1),u=n==="slash",h=n==="thrust",f=u?-1.08*o+.98*c:-.43*o+.51*a;i.hip.position.z=ie.lerp(i.hip.position.z,(h?.49:.297)*a-.126*o,s),e("chest",.04+.27*a-.1*o,f,u?-.264*o+.168*a:0),e("head",-.183,-f*.76,.05*d),e("arm1",-.39*d,0,.19+.24*d),e("elbow1",-.34-d*1.316,-.24*d,-.12),e("hand1",0,.61*d,-.49*d),u?(e("arm-1",-.18-2.012*o-1.269*a-.489*c,.47*c,-.21-.698*o+.265*c),e("elbow-1",-.33-.477*o+.246*a,.312*c,0),e("hand-1",-.503*o+.36*c,.1,0)):(e("arm-1",.311*o-1.493*a,-.208*a,-.222-.246*o),e("elbow-1",-.36-1.171*o+.258*a,.153,0),e("hand-1",h?-.17*a:n==="scan"?1.22*a:0,.04,0)),e("thigh-1",-.056-.584*a,0,-.14),e("shin-1",.094+.49*a),e("thigh1",.22*a,0,.168),e("shin1",.075+.18*o)}var _h={slash:new Hn(2.762,2.962,36,1,.527,2.087),thrust:new Ne(1),scan:new Hn(.447,.522,28),punch:new Hn(.387,.479,16)},Kf=[];for(let n=0;n<_h.slash.attributes.position.count;n++){let t=n%37/36;Kf.push(.38,.9,1,.04+.96*(1-t)**1.56)}_h.slash.setAttribute("color",new Zt(Kf,4));function jf(n,t,e){let i=n.mode;if(!(t==="attack"&&e>.15&&e<.855)){n.trace&&(n.trace.visible=!1);return}if(!n.trace){let c=new xe({color:i==="punch"?"#ffeac0":i==="thrust"?"#ebc1ff":"#9fffff",vertexColors:i==="slash",transparent:!0,depthWrite:!1,side:Xe,blending:si});n.trace=new Kt(_h[i],c),(i==="slash"?n.group:n.bones["hand-1"]).add(n.trace)}let r=n.trace,o=(e-.15)/.705,a=Math.sin(o*Math.PI);if(r.visible=!0,r.material.opacity=.65*a,i==="slash")r.position.set(0,3.26-.641*o,.03),r.rotation.set(1.571,.42,1.15-2.36*o),r.scale.setScalar(.727+.363*a);else if(i==="thrust")r.position.set(0,-.95-o*.878,.034),r.rotation.x=1.57,r.scale.set(.116*a,.099*a,1.26*a);else{let c=i==="scan";r.position.set(0,c?0:-.283-o*.721,c?.46+o*.591:.03),r.rotation.x=c?.12:1.57,r.scale.setScalar(.27+o*1.798)}}var Fi=["Headgear","Overhead-Gear","Facegear","Neckgear","Bodygear","Mainhand-Gear","Offhand-Gear","Leggear","Footgear","Handgear","Wristgear","Auragear"],er=["Beginner","Vanguard"],Oi=(n,t)=>n===5||n===6?!t:n>=14?!!t:!0,Qf=n=>n.gear.includes(14)?"thrust":n.gear.includes(15)?"slash":n.gear.includes(5)?"scan":"punch",Ea=[3,4,5,6,7,8,9,10],D_=[["Orbit Shell","\u0E2B\u0E21\u0E27\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E0A\u0E31\u0E49\u0E19\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E01\u0E32\u0E28","def",2],["Halo Relay","\u0E40\u0E2A\u0E32\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E27\u0E07\u0E42\u0E04\u0E08\u0E23","pulse",4],["Echo Visor","\u0E41\u0E27\u0E48\u0E19\u0E27\u0E34\u0E40\u0E04\u0E23\u0E32\u0E30\u0E2B\u0E4C\u0E41\u0E23\u0E48","atk",2],["Thermal Collar","\u0E1B\u0E01\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E1B\u0E23\u0E31\u0E1A\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34","def",1],["Pioneer Vest","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E41\u0E23\u0E48","def",2],["Pulse Reader","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E2A\u0E41\u0E01\u0E19\u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E23\u0E48","pulse",3],["Prism Cell","\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E01\u0E1C\u0E25\u0E36\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19","heal",3],["Drift Cargo","\u0E01\u0E32\u0E07\u0E40\u0E01\u0E07\u0E40\u0E2A\u0E23\u0E34\u0E21\u0E40\u0E01\u0E23\u0E32\u0E30\u0E40\u0E02\u0E48\u0E32","def",1],["Trek Boots","\u0E23\u0E2D\u0E07\u0E40\u0E17\u0E49\u0E32\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1C\u0E34\u0E27\u0E14\u0E32\u0E27","speed",5],["Link Gloves","\u0E16\u0E38\u0E07\u0E21\u0E37\u0E2D\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C","atk",2],["Field Band","\u0E2A\u0E32\u0E22\u0E23\u0E31\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E37\u0E2D\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","heal",2],["Aether Ring","\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E08\u0E32\u0E01 Elite","atk",6],["Rare Earth Stone","\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E27\u0E34\u0E08\u0E31\u0E22","",0],["Elite Core","\u0E41\u0E01\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15 Elite","",0],["Shard Knife","\u0E21\u0E35\u0E14\u0E1C\u0E25\u0E36\u0E01\u0E02\u0E19\u0E32\u0E14\u0E2A\u0E31\u0E49\u0E19\u0E08\u0E32\u0E01 Luma Fields \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E41\u0E17\u0E07","atk",5],["Dusk Saber","\u0E14\u0E32\u0E1A\u0E41\u0E2A\u0E07\u0E08\u0E32\u0E01\u0E41\u0E23\u0E48\u0E21\u0E48\u0E27\u0E07\u0E02\u0E2D\u0E07 Violet Reach \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1F\u0E31\u0E19\u0E42\u0E04\u0E49\u0E07","atk",7],["Orbit Guard","\u0E42\u0E25\u0E48\u0E2A\u0E19\u0E32\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E02\u0E2D\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E41\u0E19\u0E27\u0E2B\u0E19\u0E49\u0E32 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19","def",3],["Life Tonic","\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 HP \u0E17\u0E31\u0E19\u0E17\u0E35","hp",45],["Azure Tonic","\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 SP \u0E17\u0E31\u0E19\u0E17\u0E35","energy",35],["Solar Tonic","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35 60 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","boost",6]].map(([n,t,e,i],s)=>({id:s,name:n,description:t,stat:e,value:i,category:s>=17?"usable":s===12||s===13?"quest":"gear",cooldown:s>=17?s===19?60:8:0,slot:s>=17?null:Fi[s>=14?s===16?6:5:s]??null})),Aa={atk:"ATK",def:"DEF",speed:"SPD %",pulse:"Pulse",heal:"Regen"},U_=[{id:0,name:"Star Punch",base:8,growth:5,scaling:3,cooldown:.64,stat:"atk",max_rank:10},{id:1,name:"Nova Pulse",base:25,growth:12,scaling:3,cooldown:5,stat:"pulse",max_rank:10},{id:2,name:"Regen",base:20,growth:10,scaling:0,cooldown:12,stat:"heal",max_rank:10},{id:3,name:"Flux",base:22,growth:4,scaling:0,cooldown:16,stat:"energy",max_rank:10},{id:4,name:"Prism Ward",base:2,growth:1,scaling:0,cooldown:18,stat:"ward",max_rank:10},{id:5,name:"Comet",base:17,growth:7,scaling:3,cooldown:2.5,stat:"atk",max_rank:10}].map((n,t)=>({...n,cost:[0,12,10,0,8,6][t],role:["normal","active","hp","sp","buff","active"][t]})),N_=[{id:0,name:"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E2A\u0E33\u0E23\u0E27\u0E08",objective:"\u0E40\u0E01\u0E47\u0E1A Rare Earth Stone",goal:3,xp:80,field:"stone"},{id:1,name:"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E0A\u0E35\u0E27\u0E20\u0E32\u0E1E",objective:"\u0E01\u0E33\u0E08\u0E31\u0E14\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E15\u0E48\u0E32\u0E07\u0E14\u0E32\u0E27",goal:5,xp:65,field:"kills"},{id:2,name:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34",objective:"\u0E40\u0E01\u0E47\u0E1A Elite Core",goal:1,xp:120,field:"cores"}],F_=[{id:0,name:"Gadolinium Base"},{id:1,name:"Gadolinium Settlement"}],O_=[{id:0,name:"Aurora Basin",terrain:"\u0E17\u0E35\u0E48\u0E23\u0E32\u0E1A\u0E2A\u0E1B\u0E2D\u0E23\u0E4C",level:1},{id:1,name:"Luma Fields",terrain:"\u0E17\u0E38\u0E48\u0E07\u0E1C\u0E25\u0E36\u0E01",level:3},{id:2,name:"Violet Reach",terrain:"\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E2A\u0E35\u0E21\u0E48\u0E27\u0E07",level:6}],B_=[["Velora",0,1,44,7,23],["Nimbi",0,1,50,8,25],["Fenn",0,2,62,9,30],["Clove",0,2,70,10,32],["Myla",1,1,48,9,30],["Aster",1,3,80,12,38],["Rook",1,4,104,14,50],["Orbis",1,4,93,13,47],["Tauri",2,6,158,18,66],["Vesper",2,6,145,19,70],["Mirra",2,7,172,20,80],["Koru",2,8,210,22,96]],td=B_.flatMap(([n,t,e,i,s,r],o)=>[0,1].map(a=>({id:o*2+a,name:n,zone:t,species:o,elite:a,nocturnal:o%2,level:e+a*3,hp:Math.round(i*(a?2.35:1)),attack:Math.round(s*(a?1.55:1)),xp:r*(a?3:1),respawn:a?29:11,drop_id:a?13:null}))),k_=td.flatMap(n=>[{monster:n.id,item:17+n.species%3,chance:40},...n.elite?[{monster:n.id,item:13,chance:100}]:[]]).map((n,t)=>({id:t,...n})),At={items:D_,skills:U_,monsters:td,quests:N_,zones:O_,maps:F_,drops:k_};function ed(n){if(n)for(let t of Object.keys(At))At[t].splice(0,At[t].length,...n[t])}function Ni(n,t,e=At){return n.gear.reduce((i,s)=>i+(e.items[s]?.stat===t?e.items[s].value:0),0)}function qn(n,t,e=At){let i=e.skills[t];return i.base+i.growth*(n.ranks[t]??1)+i.scaling*n.lv+Ni(n,i.stat,e)+([0,1,5].includes(t)?n.boost??0:0)}function nd(n,t=At){return{atk:qn(n,0,t),def:Ni(n,"def",t)+(n.ward||0),speed:100+Ni(n,"speed",t)}}var us=new Map;function vh(n,t="smile",e=0){let i=n+t+e;if(us.has(i))return us.get(i);let s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.scale(.5,.5);let[o,a,c,d,u,h]=[[1,1,0,"#9f5438",36,0],[1.1,1.12,-.09,"#7367bb",23,1],[1.07,.73,-.16,"#de6636",44,2],[.87,1.07,.18,"#379581",27,3],[1.06,.94,.12,"#448bd7",30,4],[.88,.81,0,"#514162",41,5],[.96,1.11,-.03,"#daa443",22,3],[1.09,.85,-.19,"#67bdca",27,2],[.89,.95,.12,"#82479c",33,1],[1.03,1.09,.05,"#cc527a",23,4]][e],f=(M,b,_,S,E,C=0)=>{r.fillStyle=E,r.beginPath(),r.ellipse(M,b,_,S,C,0,Math.PI*2),r.fill()},l=(M,b,_)=>{r.lineCap=r.lineJoin="round",r.lineWidth=_,r.strokeStyle=b,r.stroke(new Path2D(M))},m=(M,b,_,S)=>{let E=r.createRadialGradient(M,b,1,M,b,_);E.addColorStop(0,S),E.addColorStop(1,"#fd785400"),f(M,b,_,_,E)};r.fillStyle=n,r.fillRect(0,0,1024,1024),r.fillStyle="white",r.fillRect(0,0,60,40);let g=t==="blink"||t==="down",x=t==="focus";for(let M of[-1,1]){r.save(),r.translate(512,596),r.scale(M*1.055,1.118),m(176,102,106,"#fc7169a1"),m(126,-25,118,"#b85d4e60");let b="#3b232d";if(r.save(),r.translate(123,0),r.rotate(c),r.scale(o,a),r.translate(-123,0),g)l("M 60 11 Q 125 49 189 3",b,14);else{f(129,4,77,88,"#d17e604d"),f(129,-3,76,86,b,.06),f(127,4,77,82,"#fff8e9",.06),f(121,1,57,77,"#2a2232");let _=r.createLinearGradient(0,-34,0,76);_.addColorStop(0,"#392637"),_.addColorStop(.68,d),_.addColorStop(1,"#ffc66e"),f(121,3,50,70,_),f(119,-10,39,62,"#271d2c"),f(119-M*19,-41,17,19,"white"),f(119+M*19,20,7,8,"#fff7ef"),f(123,60,12,5,"#ffd898"),l("M 61 -43 Q 108 -120 186 -67 Q 197 -59 207 -66",b,11)}if(r.restore(),(e===1||e===7||e===9)&&l("M180 -50l28 -26 M190 -26l28 -11",b,10),(e===4||e===9)&&f(163,118,42,16,"#f77a77a1"),(e===5||e===8)&&f(183,98,9,9,b),r.save(),r.translate(127,-143),r.rotate(c*1.8),r.translate(-127,143),l(x?"M 55 -115 Q 136 -148 190 -161":"M 60 -159 Q 125 -191 186 -163","#472938",u),r.restore(),[0,3,6].includes(e))for(let[_,S,E]of[[152,112,6],[186,103,7],[207,125,5]])f(_,S,E,E,"#b45e45");r.restore()}m(512,701,51,"#f3745880"),t==="down"?l("M 463 808 Q 512 780 561 808","#803d3b",12):(h===3?(f(512,799,53,34,"#73363d"),f(512,812,34,14,"#fa8d80")):l(["M440 779 Q510 836 582 772","M475 782 Q512 816 549 782","M454 792 Q535 810 579 762","","M464 777 Q492 812 512 785 Q534 810 560 777","M469 789 L555 789"][h],"#713736",13),l("M 490 824 Q 510 832 531 824","#ffad89",6));let p=new Li(s);if(p.colorSpace=ze,p.anisotropy=4,us.size>=28){let M=us.keys().next().value;us.get(M).dispose(),us.delete(M)}return us.set(i,p),p}var ir=[["#f3deca","#8c749d","#e87850","#ffbf48"],["#58c5db","#33749b","#abedea","#ff916c"],["#9c83e7","#635290","#d8c0ff","#ffd97e"],["#f6bc4e","#cc7138","#ffe199","#6cdbdf"]],ds=["#ffb384","#b97453","#754337","#ffd2ac"],Mh=[["#35243f","#543465","#ac71ce"],["#222741","#353958","#534c77"],["#b16836","#f69649","#ffd073"]],Ca="#bbb0bc",pe="#443553",di="#745885",yh="#352946",nn="#fff1d8";var Ee="#70ecfa",id=Math.PI/180,$e=[-1,1];function z_(){let n=[],t={};function e(o,a,c=0,d=0,u=0){let h=new Br;return h.name=o,h.position.set(c,d,u),h.userData.index=n.length,n.push(h),t[o]=h,a&&a.add(h),h}let i=e("root"),s=e("hip",i,0,2.5),r=e("chest",s,0,.16);e("head",r,0,1.97,.015);for(let o of $e){let a=e("arm"+o,r,.484*o,1.115);a.rotation.z=o*28*id;let c=e("elbow"+o,a,0,-.735),d=e("hand"+o,c,0,-.63);e("grip"+o,d,0,-.169,0),e("socket"+o,d,0,-.17,.09);let u=e("thigh"+o,s,o*.257,0),h=e("shin"+o,u,0,-1.138);e("foot"+o,h,0,-1.06)}return i.updateMatrixWorld(!0),{bones:n,byName:t,root:i}}function V_(n,t){let e=[],i=[],s=[],r=[],o=[],a=[],c=[],d={},u="base",h=M=>u=M;function f(M,b,_,S=0,E=0,C=0,L=null,w=null,T=1){let v=n.byName[M],y=e.length/3,R=d[u]??(d[u]={start:o.length,count:0});_&&qe(b,_,T),L&&b.applyMatrix4(new qt().makeRotationFromEuler(new tn(...L,"YXZ"))),b.translate(S,E,C),u==="sleeves"&&b.scale(.802,1,.825),u==="gloves"&&b.scale(.923,.966,.923);let I=b.attributes.position.array.slice();b.applyMatrix4(v.matrixWorld);let N=b.attributes;for(let O=0;O<N.position.count;O++){let q=w?w[1](I[O*3+1]):0;a.push(v.userData.index,q?n.byName[w[0]].userData.index:0,0,0),c.push(1-q,q,0,0),_?s.push(.028,.98):s.push(N.uv.getX(O),N.uv.getY(O)),b.index||o.push(y+O)}if(b.index)for(let O of b.index.array)o.push(y+O);if(R.count=o.length-R.start,e.push(...N.position.array),i.push(...N.normal.array),_)r.push(...N.color.array);else for(let O of b.userData.ao)r.push(O,O,O);b.dispose()}let l=(M,b,_,S,E,C,L,w,T,v=12,y=8)=>f(M,un(C,L,w,t?Math.max(5,Math.round(v*.46)):v,t?Math.max(3,Math.round(y*.44)):y),b,_,S,E,T),m=(M,b,_,S=1,E=16,C=null)=>f(M,Te(_,t?Math.max(6,Math.round(E*.5)):E,S),b,0,0,0,null,C),g=(M,b,_,S,E,C,L,w,T,v)=>f(M,He(C,L,w,t?0:T),b,_,S,E,v),x=(M,b,_,S,E=1,C=9,L=8,w)=>f(M,ls(_,S,t?Math.max(4,C>>1):C,E,t?0:L,w),b);function p(){let M=[[0,4.64,0,.514],[0,3.882,0,.358],[0,3.23,0,.343],[0,3.335,-.467,.379],[0,2.66,0,.333],[0,2.304,0,.289]];for(let _ of $e)M.push([.257*_,4.996,.494,.224],[.532*_,4.51,0,.116],[.406*_,2.571,.218,.143],[.493*_,3.762,0,.204],[.257*_,2.108,.014,.232],[.257*_,1.786,0,.209],[.257*_,.604,0,.2],[.257*_,.21,.16,.225]);for(let _=0;_<e.length;_+=3){let S=1;for(let[E,C,L,w]of M){let T=C-e[_+1];if(Math.abs(T)>w+.46)continue;let v=E-e[_],y=L-e[_+2],R=v*i[_]+T*i[_+1]+y*i[_+2];if(R<=0)continue;let I=Math.sqrt(v*v+T*T+y*y),N=Math.max(0,1-(I-w)/.46);S*=1-.39*Math.min(1,w*w/(I*I))*R/I*N}S=Math.max(.54,S),r[_]*=S,r[_+1]*=S,r[_+2]*=Math.sqrt(S)*.36+S*.64}let b=new ue;for(let[_,S,E]of[["position",e,3],["normal",i,3],["color",r,3],["uv",s,2],["skinWeight",c,4]])b.setAttribute(_,new Zt(S,E));return b.setAttribute("skinIndex",new Ws(a,4)),b.setIndex(o),b.userData.modules=d,b}return{lite:t,module:h,put:f,ball:l,band:m,patch:g,tuft:x,finish:p}}function H_(n,t){let{module:e,ball:i,put:s,lite:r}=n,o="head";e("head"),s(o,Te([[-.522,0,0,.093,.66],[-.51,.117,.158,.095,.8],[-.474,.254,.294,.068,.97],[-.402,.379,.392,.034,1],[-.288,.493,.463,.012],[-.19,.525,.495,.001],[-.036,.539,.505],[.107,.534,.5,0,.97],[.21,.516,.48,0,.78],[.338,.45,.42,0,.65],[.47,.28,.27],[.51,0,0]],r?18:44,.96,!0),null),i(o,t,0,-.181,.486,.065,.055,.058,null,14,9);for(let a of $e)i(o,t,.532*a,-.145,-.022,.128,.16,.098,[0,.42*a,.1*a],14,10),i(o,"#dd8467",.558*a,-.147,.057,.068,.087,.018,[0,.55*a,0]),r||i(o,t,.537*a,-.174,.069,.036,.053,.02)}function G_(n,[t,e,i],s,r,o){let{module:a,ball:c,band:d,tuft:u,lite:h,patch:f,put:l}=n,m="head";if(a("hair"),c(m,t,0,.041,-.2,.601,.525,.462,null,22,12),c(m,e,0,.33,-.112,.6,.375,.559,null,20,12),o)$f(n,o,t,e,i,r(0));else{let g=(x,p,M,b=1)=>u(m,x,p,M,b,11,11);for(let x=-3;x<=3;x++){let p=x*.414,M=Math.sin(p),b=-Math.cos(p);g(x%2?e:t,[[M*.31,.531,b*.33-.127],[M*.513,.366,b*.473-.107],[M*.582,.107,b*.571-.101],[M*.497-.03,-.266,b*.496-.14]],[.068,.177,.162,.031],1.06),h||g(e,[[M*.19,.56,b*.28-.1],[M*.456,.515,b*.43-.146],[M*.564,.265,b*.568-.129],[M*.583,.067,b*.605-.125]],[.084,.161,.16,.034],1.06)}for(let x of $e)g(t,[[x*.33,.38,.187],[x*.495,.242,.224],[x*.512,.033,.164],[x*.474,-.101,.157]],[.05,.106,.082,.009],1.3),g(e,[[x*.243,.527,.162],[x*.491,.418,.17],[x*.613,.176,.093],[x*.773,.102,-.015]],[.134,.164,.101,.024],1.32),g(e,[[x*.393,.51,.102],[x*.551,.36,-.107],[x*.648,.183,-.204],[x*.732,.023,-.281]],[.111,.182,.141,.03]);g(e,[[.422,.262,.232],[.371,.583,.132],[.054,.711,.016],[-.226,.779,-.075],[-.271,.927,-.202]],[.051,.189,.185,.094,.007],1.93),g(e,[[.363,.39,.167],[.082,.578,.271],[-.308,.501,.274],[-.624,.588,.132],[-.687,.72,.045]],[.14,.202,.199,.093,.004],1.16),g(t,[[.362,.44,.314],[.014,.346,.376],[-.291,.274,.352],[-.557,.15,.214]],[.054,.124,.12,.019],1.1),g(e,[[.351,.31,.255],[.292,.519,.347],[-.031,.464,.45],[-.374,.342,.382],[-.592,.505,.224]],[.069,.144,.182,.133,.007],1.01),g(i,[[.314,.43,.301],[.229,.492,.451],[-.024,.371,.577],[-.29,.279,.535],[-.478,.36,.467]],[.04,.078,.116,.077,.003],1.023),h||(g(e,[[.338,.487,.196],[.128,.62,.297],[-.165,.565,.414],[-.412,.529,.376],[-.566,.674,.206]],[.084,.131,.123,.104,.005],1.04),g(t,[[.362,.409,.37],[.195,.572,.421],[-.015,.561,.525],[-.294,.456,.54]],[.002,.023,.027,.002]),g(i,[[.286,.499,.433],[.13,.453,.581],[-.095,.35,.625],[-.294,.299,.542]],[.001,.016,.017,.001]))}a("receiver");for(let g of $e)f(m,Ee,g*.545,.028,.16,.084,.047,.205,.023,[.283,.2*g,0]),c(m,pe,g*.602,-.129,.078,.08,.098,.122),f(m,nn,g*.627,-.122,.135,.133,.127,.218,.049,[0,-.29*g,0]),f(m,Ee,g*.679,-.118,.151,.055,.044,.16,.019,[0,-.29*g,0]);if(r(0)){a("helmet"),d(m,nn,[[-.562,.44,.514],[-.526,.67,.72],[-.4,.721,.756],[-.381,.61,.62]],1,24),f(m,pe,0,-.464,.729,.39,.159,.081,.03),f(m,Ee,0,-.446,.771,.27,.052,.022,.009);for(let g of $e)c(m,s,.741*g,.024,0,.144,.302,.284),c(m,pe,.82*g,.027,0,.114,.243,.245),c(m,nn,.87*g,.028,0,.098,.184,.183)}if(r(1)&&(a("overhead"),l(m,new hn(.436,.03,5,22),s,0,1.144,0,[1.57,0,.16]),f(m,Ee,0,1.144,.443,.119,.119,.048,.019,[0,0,.785])),r(2)){a("visor"),u(m,Ee,[[-.526,.096,.187],[-.389,.099,.473],[0,.106,.574],[.389,.099,.473],[.526,.096,.187]],[.026,.016,.019,.016,.026]);for(let g of $e)f(m,Ca,g*.512,.047,.219,.091,.153,.223,.041,[.08,.184*g,0])}}function W_(n,t,[e,i,s,r],o){let{module:a,band:c,ball:d,patch:u,tuft:h,lite:f}=n,l="chest";a("body"),c(l,t,[[1.03,.18],[1.191,.148,.15,0,.67],[1.456,.144,.145,0,.6],[1.59,.159]]),c(l,pe,[[0,.4,.235],[.355,.367,.24],[.92,.436,.249],[1.123,.445,.22],[1.226,.178,.185]],.83),a("jacket");let m=o(4);if(c(l,m?e:di,[[.098,.42,.276,0,.63],[.166,.489,.31,0,.85],[.29,.492,.316],[.58,.463,.32],[.938,.493,.324],[1.095,.52,.297],[1.177,.459,.27,0,.84],[1.24,.275,.235,0,.65],[1.25,.143,.139]],.77,20),c(l,m?i:pe,[[.068,.414,.261],[.099,.478,.31],[.196,.509,.331],[.234,.495,.326]],.76),u(l,pe,0,.688,.271,.384,1.099,.159,.061),u(l,Ee,0,.724,.355,.051,.189,.02,.008),c(l,pe,[[1.114,.278,.257],[1.181,.241,.225],[1.357,.239,.216],[1.391,.168,.155]],1,16),o(3)){a("collar"),c(l,s,[[1.117,.38,.268,-.058],[1.258,.404,.281,-.071],[1.382,.459,.265,-.117],[1.409,.377,.174,-.133]],1,18);for(let g of $e)u(l,s,g*.321,1.238,.151,.126,.408,.365,.059,[-.485,g*.33,-g*.408]),u(l,s,g*.221,1.072,.251,.097,.313,.21,.045,[-.264,g*.403,-g*.53])}if(m){a("harness");for(let g of $e)h(l,pe,[[g*.327,.151,.282],[g*.332,.518,.307],[g*.383,.894,.276],[g*.379,1.127,.216],[g*.364,1.233,-.053],[g*.418,1.11,-.27]],[.061,.081,.084,.082,.085,.073],.524,8,12,[0,0,1]),u(l,Ca,g*.37,.929,.327,.173,.168,.084,.028,[0,g*.331,0]),u(l,yh,g*.389,.931,.369,.103,.086,.034,.01,[0,g*.331,0]),u(l,i,g*.298,.462,.333,.195,.231,.093,.032,[0,g*.259,0]),u(l,r,g*.302,.511,.383,.082,.109,.042,.016,[0,g*.259,.36*g]),f||u(l,Ca,g*.309,.306,.354,.16,.042,.052,.015,[0,g*.24,0]);u(l,di,0,.928,.343,.521,.302,.133,.047),u(l,nn,0,.949,.406,.467,.233,.103,.042),u(l,Ee,0,.96,.461,.339,.079,.028,.013)}a("belt"),c("hip",pe,[[.08,.416,.231],[.227,.422,.266],[.413,.408,.26],[.583,.368,.237]],.81,16,["chest",g=>ie.smoothstep(g,.1,.5)]),c("hip",yh,[[.009,.443,.267],[.04,.497,.321],[.214,.484,.313],[.248,.469,.288]],.68),u("hip",Ca,0,.127,.336,.29,.179,.085,.032),u("hip",Ee,0,.125,.384,.171,.058,.028,.012),u("hip",di,-.465,-.024,.211,.267,.369,.223,.059,[0,-.543,-.132]),u("hip",nn,-.493,.064,.293,.264,.157,.122,.043,[0,-.543,-.132]),u("hip",r,-.515,-.017,.341,.101,.168,.081,.022,[0,-.543,-.132]);for(let g of[.342,.474]){u("hip",Ee,g,-.029,.43-g*.42,.099,.417,.121,.044);for(let x of[-.19,.064,.16])u("hip",x===.16?nn:pe,g,x,.43-g*.42,.12,.073,.139,.026)}if(m){a("fieldPack"),u(l,pe,0,.707,-.366,.919,1.109,.437,.138),u(l,di,0,.714,-.461,.877,1.049,.414,.138),u(l,nn,0,.832,-.572,.822,.779,.304,.111),u(l,r,0,.467,-.716,.216,.195,.082,.031),u(l,pe,0,.445,-.757,.119,.041,.016,.007),u(l,di,0,1.028,-.705,.747,.255,.089,.032),h(l,Ee,[[-.209,.997,-.758],[0,1.067,-.758],[.209,.997,-.758]],[.022,.026,.022],1,6,7),f||h(l,r,[[-.164,1.2,-.47],[-.164,1.348,-.48],[.165,1.348,-.48],[.165,1.2,-.47]],[.04,.051,.051,.04]);for(let g of $e)u(l,pe,g*.463,.54,-.441,.251,.543,.336,.108),u(l,nn,g*.463,.463,-.442,.262,.311,.348,.102),u(l,Ee,g*.463,.683,-.447,.263,.052,.342,.019),u(l,r,g*.429,1.026,-.482,.124,.201,.219,.039)}}function X_(n,t,[e,i,s,r],o,a){let{module:c,band:d,ball:u,patch:h,lite:f}=n;c("sleeves");for(let l of $e){let m="arm"+l,g="elbow"+l;d(m,e,[[-.817,.123,.124,0,.72],[-.742,.168,.185],[-.601,.194,.214],[-.285,.217,.23],[-.09,.232,.235],[.024,.214,.216],[.13,.146,.168],[.176,.02,.022]],1,14,[g,x=>ie.smoothstep(-x,.606,.856)]),d(m,i,[[-.392,.224,.242],[-.102,.252,.251],[.022,.229,.232],[.155,.14,.148],[.19,.001,.001]],1,14),u(m,s,.243*l,-.192,.01,.029,.096,.096),h(m,r,.266*l,-.188,.01,.024,.024,.276,.01,[.27,0,0]),d(g,e,[[-.487,.128,.131,0,.68],[-.431,.171,.169],[-.268,.193,.19],[-.111,.18,.185],[.004,.168,.172],[.112,.134,.143,0,.7]],1,14,[m,x=>ie.smoothstep(x,-.11,.125)]),d(g,r,[[-.585,.141],[-.567,.171],[-.418,.187],[-.389,.169]],1,14),d(g,pe,[[-.678,.112],[-.632,.142],[-.556,.156]],1,12),l===-1&&o(10)&&(h(g,pe,-.115,-.51,.089,.115,.17,.209,.043,[0,.48,0]),h(g,Ee,-.17,-.51,.12,.036,.104,.144,.017,[0,.48,0]))}c("gloves");for(let l of $e){let m="hand"+l,g=o(9)?pe:t;u(m,g,0,-.108,0,.122,.194,.141),u(m,g,.077*l,-.107,0,.068,.131,.119),o(9)&&h(m,r,l*.133,-.098,0,.033,.111,.141,.014),u(m,g,-.074*l,-.128,.119,.064,.109,.057,[-.37,.09,-.32*l]);let x="grip"+l;if(f)u(x,g,-.012*l,-.085,-.008,.097,.114,.123);else for(let p=0;p<4;p++)u(x,g,-.02*l,-.07-(p===0?0:.019),-.097+p*.061,.068,.095+(p===1?.026:0),.037,[.049,.04,-.38*l],8,6)}c("trousers"),d("hip",a,[[-.194,.399,.16],[-.144,.487,.24],[-.082,.496,.26],[.041,.49,.274],[.158,.444,.267]],.72),f||h("hip",a,.04,-.064,.26,.022,.143,.019,.009);for(let l of $e){let m="thigh"+l,g="shin"+l;d(m,a,[[-1.233,.124,.114,0,.75],[-1.141,.14,.132],[-1.053,.176,.179],[-.658,.204,.21],[-.478,.193,.205],[-.167,.224,.249],[.052,.207,.232]],1,14,[g,x=>ie.smoothstep(-x,.994,1.265)]),d(g,a,[[-.829,.134],[-.627,.168],[-.486,.216],[-.25,.185],[-.088,.165],[.004,.15],[.088,.113]],1,14,[m,x=>ie.smoothstep(x,-.133,.135)]),o(7)&&(d(g,pe,[[-.099,.184,.173],[.042,.174,.179]],1,12),h(g,r,0,-.046,.17,.289,.333,.112,.053),h(g,nn,0,-.04,.211,.272,.321,.127,.062),h(g,Ee,0,-.034,.276,.036,.142,.022,.01)),u(g,a,0,0,-.012,.144,.146,.14,null,10,6),d(m,a,[[-.886,.179,.19,0,.78],[-.708,.218,.224],[-.267,.248,.27],[-.099,.249,.27],[.049,.213,.24]],.82,16),o(7)&&(h(m,pe,l*.21,-.427,.043,.137,.34,.32,.047,[0,-.24*l,0]),h(m,i,l*.243,-.334,.05,.117,.131,.327,.026,[0,-.24*l,0]),h(m,r,l*.291,-.397,.094,.047,.086,.058,.015,[0,-.24*l,0]))}c("boots");for(let l of $e){let m="foot"+l,g="shin"+l;d(g,pe,[[-1.105,.136],[-.631,.163],[-.567,.168]],1,12,[m,p=>ie.smoothstep(-p,.702,1.08)]),d(g,r,[[-.667,.189],[-.597,.21],[-.563,.217]],1,16);let x=[g,p=>ie.smoothstep(p,.073,.378)];if(d(m,nn,[[-.134,.159,.237,.039],[.071,.169,.19],[.233,.194,.199],[.391,.178,.184],[.398,.126,.127]],.9,16,x),d(m,o(8)?"#d45e40":pe,[[-.302,0,0,.137,.66],[-.302,.17,.348,.137,.7],[-.268,.223,.403,.137],[-.182,.225,.407,.139]],.74),d(m,o(8)?"#ee8056":di,[[-.228,.222,.409,.14],[-.182,.235,.423,.14],[-.103,.228,.411,.139]],.74),d(m,o(8)?nn:di,[[-.134,.222,.361,.1],[-.031,.214,.354,.1],[.035,.202,.334,.092],[.086,.193,.276,.075],[.184,.18,.197,.012]],.78),u(m,o(8)?nn:di,0,-.044,.346,.229,.138,.204),!!o(8)){h(m,Ee,l*.219,-.019,.127,.042,.058,.196,.02),d(m,i,[[.222,.191,.201],[.303,.209,.217],[.355,.205,.207]],.85,16,x),n.put(m,He(.075,.112,.177,f?0:.024),r,l*.191,.277,.036,null,x),n.put(m,He(.104,.374,.054,f?0:.022),pe,0,.198,-.185,null,x);for(let p=0;p<(f?1:2);p++)h(m,r,0,.132-p*.064,.243+p*.072,.304,.079,.126,.022,[.48,0,0])}}}function q_(n,t,e){let{patch:i,ball:s,put:r,module:o,lite:a}=n;if(t(5)){o("reader");let c="hand-1";i(c,pe,0,-.136,.139,.129,.34,.184,.036,[.3,0,0]),i(c,e,0,.008,.262,.342,.247,.201,.087),i(c,nn,0,.006,.345,.428,.289,.189,.075),i(c,yh,0,.01,.434,.336,.207,.04,.02),s(c,Ee,0,.011,.456,.076,.078,.011,null,12,6),s(c,"#29788a",0,.011,.463,.051,.052,.01,null,10,6),a||s(c,Ee,0,.011,.47,.017,.017,.008),i(c,e,0,-.263,.1,.14,.09,.16,.032)}if(t(6)){o("sample");let c="hand1",d=(u,h,f,l)=>r(c,new en(h,h,f,a?7:14),l,.032,u,.246,[-.21,0,0]);d(-.051,.146,.413,"#7fb8e2");for(let u of[-.243,.137])d(u,.172,.094,pe),d(u+.019,.175,.048,nn);for(let u of[-1,0,1])r(c,new Ne(1).scale(.053,u?.095:.141,.038),u?"#b699ff":Ee,.032+u*.072,-.046+u*u*-.033,.383,[0,0,-u*.27]);i(c,e,.114,.141,.383,.062,.108,.07,.026)}}function $_(n,t){let e=n.bones,i=[],s=(r,o,a,c,d,u,h)=>{let f=new Kt(o,new Ve({color:a,transparent:!0,opacity:h,roughness:.29,depthWrite:!1}));return f.position.set(c,d,u),r.add(f),i.push(f),f};if(t(0)&&s(e.head,un(.937,1.014,.911,22,16),"#b4eefe",0,.111,-.014,.235),t(2)&&s(e.head,un(.561,.167,.254,18,8),"#45e0ff",0,-.039,.331,.345),t(11)){let r=s(e.root,new hn(1.32,.022,5,46),"#ffe5a7",0,.155,0,.94);r.rotation.x=1.57;for(let o=0;o<5;o++)s(r,new Ne(.101),Ee,1.32*Math.sin(o*1.2566),1.32*Math.cos(o*1.2566),0,.98);n.aura=r}return()=>i.forEach(r=>{r.geometry.dispose(),r.material.dispose()})}function Y_(n){n.module("tablet");let t=(e,i,s,r,o,a,c)=>n.patch("chest",e,0,.523+o*Math.cos(.65)-a*Math.sin(.65),1.019+o*Math.sin(.65)+a*Math.cos(.65),i,s,r,c,[.65,0,0]);t("#6c567b",1.215,.797,.129,0,0,.057),t("#efdfce",1.189,.763,.082,0,.039,.039),t("#615077",1.14,.713,.02,0,-.064,.009),t("#83cbda",1.048,.612,.014,0,-.077,.005),t("#ae8bb1",.264,.23,.019,0,.084,.009),t(Ee,.17,.055,.021,0,.098,.005)}var nr=new Map;function bh({suit:n=0,skin:t=0,hairId:e=0,haircut:i=0,faceId:s=0,lite:r=!1,gear:o=Ea,holding:a=!1}={}){let c=M=>o.includes(M)&&!(a&&(M===5||M===6)),d=z_(),u=[n,t,e,i,r,a,...o].join(".");if(!nr.has(u)){let M=V_(d,r);H_(M,ds[t]),G_(M,Mh[e],ir[n][3],c,i);let b=c(4)?ir[n]:[di,pe,ir[n][2],ir[n][3]];if(W_(M,ds[t],b,c),X_(M,ds[t],b,c,["#715782","#316784","#695494","#a8583d"][n]),a||Zf(M,c),q_(M,c,b[3]),a&&Y_(M),nr.set(u,M.finish()),nr.size>12){for(let[_,S]of nr)if(!S.userData.users&&_!==u){S.dispose(),nr.delete(_);break}}}let h=nr.get(u);h.userData.users=(h.userData.users||0)+1;let f=new Ve({vertexColors:!0,roughness:.83,map:vh(ds[t],"smile",s)}),l=new jo(h,f);l.add(d.root);let m=new ta(d.bones);l.bind(m),l.frustumCulled=!1,l.castShadow=!0;let g=new be;g.add(l);let x={mode:Qf({gear:o}),group:g,mesh:l,bones:d.byName,triangles:h.index.count/3,expression(M){f.map=vh(ds[t],M,s)},dispose(){x.trace?.material.dispose(),x.camp?.removeFromParent(),g.removeFromParent(),h.userData.users--,p(),m.dispose(),f.dispose()}},p=$_(x,c);return Ra(x,"idle",0,1),x}var fs=ie.lerp,Yr=Math.sin;function Ra(n,t,e,i,s=0){n.aura&&(n.aura.rotation.z=e);let r=n.bones,o=1-Math.exp(-i*17);function a(I,N=0,O=0,q=0){let z=r[I].rotation;z.set(fs(z.x,N,o),fs(z.y,O,o),fs(z.z,q,o))}let c=t==="sit",d=t==="death",u=t==="hit",h=t==="cast",f=t==="attack",l=t==="run",m=t==="walk",g=l||m,x=t==="a",p=t==="tablet",M=e*(l?11.3:7.6),b=Math.sin(M),_=Yr(e*2.55),S=Math.sin(Math.PI*Math.min(s*1.29,1))**2,E=f?S:0,C=h?Math.sin(Math.PI*s):0,L=d?ie.smoothstep(s,0,.87):0,w=M/(2*Math.PI)%1,T=l?.34:.5,v=(l?4.72:2.54)*2*Math.PI/(l?11.3:7.6)/.515,y=(l?.177:.191)*Math.cos((w-T*.5)*2*Math.PI)**2,R=c?.396:d?fs(2.5,.38,L):g?2.195+y:2.49;r.hip.position.y=fs(r.hip.position.y,R,o),a("hip",-L*1.52,g?b*.108:0,0),a("chest",c?.115:u?-.39:g?l?.245:.114:.022+_*.016+E*.228,g?-b*.24:u?.145:E*.95-C*.36,u?.14:0),a("head",p?.441:c?-.135:u?-.218:g?-.117:-.041-(n.tilt??0)+_*.025+L*.28,E*-.66+(g?.095*b:Yr(e*.89)*.083),g?0:Yr(e*1.1)*.041),r.head.position.y=fs(r.head.position.y,1.968+_*.015,o);for(let I of $e){let N=(w+(I<0?.5:0))%1,O=Math.max(0,(N-T)/(1-T)),q=Yr(Math.PI*O)**2,z=v*T*(O?-.5*Math.cos(Math.PI*O):.5-N/T),it=R-.302-q*(l?.625:.285),ut=Math.acos(ie.clamp((it*it+z*z-1.138**2-1.06**2)/(2*1.138*1.06),-1,1)),ft=-Math.atan2(z,it)-Math.atan2(1.06*Yr(ut),1.138+1.06*Math.cos(ut)),Ut=z/(v*T*.5),H=I<0?E:0;if(a("thigh"+I,c?-1.91:g?ft:-.039-E*.29*I,0,I*(c?.2:.03)),a("shin"+I,c?.62:g?ut:.074+E*.225),a("foot"+I,c?.34:g?-ft-ut+q*(l?.42:.21):-.035,I*(c?.239:.115)),p){a("arm"+I,-.351,0,I*.201),a("elbow"+I,-1.29,-I*.173,-I*.044),a("hand"+I,-.143,I*.37,0),a("grip"+I);continue}let B=g?Ut*(l?.84:.529):-.033+_*.02;a("arm"+I,x?0:c?-.75:u?.39:B-H*1.72-C*1.95,H*-.38,I*(x?28*id:c?.12:.236+_*.019+C*.68+L*.74+E*.167)),a("elbow"+I,x?0:c?-.78:g?l?-.82:-.32:-.335-E*.29-C*.28,I*(c?.48:.053),-I*.066),a("hand"+I,0,I*(g?.12:.14),0),a("grip"+I,0,0,-I*(f?1.02:l?.61:h?-.19:.09))}f?Jf(n.mode,s,a,r,o):r.hip.position.z=fs(r.hip.position.z,0,o),n.expression(d?"down":f||h||u?"focus":e%4.31>4.16?"blink":"smile")}function sr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ue,d=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in h.attributes){if(!i.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(h.attributes[l]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in h.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(h.morphAttributes[l])}if(t){let l;if(e)l=h.index.count;else if(h.attributes.position!==void 0)l=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(d,l,u),d+=l}}if(e){let u=0,h=[];for(let f=0;f<n.length;++f){let l=n[f].index;for(let m=0;m<l.count;++m)h.push(l.getX(m)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=sd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let l=[];for(let g=0;g<o[u].length;++g)l.push(o[u][g][f]);let m=sd(l);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function sd(n){let t,e,i,s=-1,r=0;for(let d=0;d<n.length;++d){let u=n[d];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ue(o,e,i),c=0;for(let d=0;d<n.length;++d){let u=n[d];if(u.isInterleavedBufferAttribute){let h=c/e;for(let f=0,l=u.count;f<l;f++)for(let m=0;m<e;m++){let g=u.getComponent(f,m);a.setComponent(f+h,m,g)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function Z_(){let n=new be,t=new Map,e=[],i=n,s=Wn(452),r="#544b6b",o="#f1b26e",a="#98f4ed",c=(f,l,m,g,x)=>d(new aa(g,1),x,f,l,m);function d(f,l,m,g,x,p=!1){t.has(l)||t.set(l,p?new xe({color:l}):new Ve({color:l}));let M=new Kt(f,t.get(l));return M.position.set(m,g,x),M.castShadow=M.receiveShadow=!0,i.add(M),M}let u=(f,l,m,g,x,p,M=g)=>d(new en(M,g,x,24),p,f,l,m);d(new de(100,.4,90),"#639598",0,-.3,88),d(new de(30,.2,27),"#887f8d",0,-.1,88);for(let f=-7;f<=7;f++)for(let l=-6;l<=6;l++){let m=f*2,g=88+l*2,p=Math.abs(m)<3||Math.abs(g-88)<3?["#d9bda1","#d6b7a9","#ceb3a2"]:["#af99a2","#ae9ca2","#b9a3a4"];d(new de(1.97,.024,1.97),p[Math.floor(s()*3)],m,0,g),f%2===0&&l%2===0&&u(m,.018,g,.15,.01,o)}for(let f of[-1,1]){let l=88+f*12.83;d(new de(28,.46,.65),r,0,.2,l),d(new de(28,.11,.68),o,0,.44,l);for(let m=-5;m<=5;m++){let g=m*2.56;m&&(u(g,1.1,l,.14,1.5,r),h(g,1.97,l,.26));for(let x=0;x<3;x++){let p=s()*3+1.5;c(g+s()*2,p*.23,l+f*(2+x),p*.75,["#5c637e","#747098","#4c6e82"][x])}}}function h(f,l,m,g){d(new rs(g,12,8),"#ffdb88",f,l,m,!0),u(f,l-g,m,g*.82,.14,o),u(f,l+g,m,g*.56,.1,r)}for(let f of[-1,1])for(let l of[-10,-4,4,10]){let m=f*4.32,g=88+l;u(m,.15,g,.84,.29,r),u(m,.33,g,.76,.16,o),u(m,.5,g,.68,.25,"#c38773",.78);for(let x=0;x<7;x++){let p=m+Math.cos(x*2.2)*.54,M=g+Math.sin(x*2.2)*.54;c(p,.69,M,.39,x%2?"#629389":"#54928f"),c(p,.92,M,.15,x%2?"#ffa386":"#efc68b")}u(m,1.39,g,.095,2.45,r),h(m,2.72,g,.36)}for(let f=0;f<16;f++){let l=f*Math.PI/8;for(let m of[2.4,4.7])d(new de(.29,.018,.29),f%2?o:r,Math.sin(l)*m,.023,88+Math.cos(l)*m).rotation.y=l+Math.PI/4}for(let f of[-1,1]){d(new de(.096,.02,25),"#f1d3a5",f*2,.013,88),d(new de(28,.02,.096),"#f1d3a5",0,.013,88+f*2);for(let l=-2;l<=2;l++){let m=f*13.8,g=88+l*5.4;u(m,.95,g,.23,2,"#534b6b"),d(new rs(.46,12,8),"#ffdb88",m,2,g,!0)}}for(let f of[3.6,4,5.4])d(new Hn(f-.12,f,48),"#f1d3a5",0,.02,88).rotation.x=-Math.PI/2;for(let[f,[l,m]]of qr.entries()){i=new be,n.add(i),e.push({x:l,z:m,batch:i});let g=["#eb8265","#50849d","#876ca9"][f%3];u(l,.2,m,2.38,.4,"#514465"),u(l,1.44,m,2,2.68,"#f4d6ae"),u(l,1.86,m,2.04,.8,"#414461"),u(l,2.35,m,2.1,.14,"#ffac56"),u(l,3.2,m,2.49,1.45,g,.98),u(l,4.05,m,.82,.35,"#63516c"),u(l,4.24,m,.65,.09,o),c(l,4.29,m,.44,a);for(let p of[.41,1.44,2.28,2.54])u(l,p,m,p>2?2.46:2.12,.075,p===2.54?o:r);for(let p=0;p<12;p++){let M=p*Math.PI/6;d(new de(.11,2.1,.12),"#f8d7b1",l+2.07*Math.sin(M),1.37,m+2.07*Math.cos(M)).rotation.y=M,c(l+2.49*Math.sin(M),2.52,m+2.49*Math.cos(M),.09,o)}for(let p=0;p<8;p++){let M=Math.PI*p/4;d(new de(.84,.51,.11),"#91e4fa",l+2.02*Math.sin(M),1.84,m+2.02*Math.cos(M),!0).rotation.y=M}let x=Math.atan2(-l,88-m);for(let p of[-1,1]){let M=l+2.29*Math.sin(x)+p*.31*Math.cos(x),b=m+2.29*Math.cos(x)-p*.31*Math.sin(x);d(new de(.37,.43,.1),a,M,1.37,b,!0).rotation.y=x,d(new de(.07,.33,.14),o,M,.86,b).rotation.y=x}d(new de(1.94,.21,.96),o,l+2.22*Math.sin(x),2.17,m+2.22*Math.cos(x)).rotation.y=x;for(let[p,M,b,_]of[[2,1.35,2,"#55445e"],[2.09,1.07,1.83,g],[2.2,1.8,.23,"#e7cdac"]])d(new de(M,b,.28),_,l+p*Math.sin(x),b/2,m+p*Math.cos(x)).rotation.y=x}for(let f of[n,...e.map(l=>l.batch)]){let l=new Map;for(let m of[...f.children]){if(!m.isMesh)continue;m.updateMatrix();let g=m.geometry.applyMatrix4(m.matrix);l.has(m.material)||l.set(m.material,[]),l.get(m.material).push(g.index?g.toNonIndexed():g),m.removeFromParent()}for(let[m,g]of l){let x=new Kt(sr(g),m);x.receiveShadow=x.castShadow=!0,f.add(x);for(let p of g)p.dispose()}}return n.userData.districts=e,n}function rd(n,t){let e=n.children.find(b=>b.isHemisphereLight),i=Z_(),s=new be,r=[];n.add(i,s);for(let[b,_,S]of[[1.5,.15,4801383],[1.34,.053,15715986],[1.16,.06,8519671]]){let E=new Kt(new hn(b,_,8,60),new xe({color:S}));E.position.y=1.35,s.add(E),r.push(E)}for(let b of[-1,1]){let _=new Kt(new en(.18,.27,1.45,8),new Ve({color:5982828}));_.position.set(1.61*b,.74,0);let S=new Kt(new Ne(.32),new xe({color:16764800}));S.scale.y=1.77,S.position.set(b*1.61,1.91,0),s.add(_,S)}let o=new Kt(new gn(4,4),new xe({color:6881279,map:Ks(),transparent:!0,depthWrite:!1,side:Xe,blending:si}));o.position.y=1.35,s.add(o);for(let b of s.children)b.material.transparent=!0;let a=Wn(213),c=Array.from({length:520},()=>[a(),a(),a(),a()]);function d(b,_,S,E=!1){let C=new ue,L=new Ue(new Float32Array(b*(E?6:3)),3);C.setAttribute("position",L);let w={color:_,transparent:!0,depthWrite:!1,fog:!1},T=E?new ia(C,new zr(w)):new $s(C,new is({...w,size:S,map:Ks(),blending:si}));return T.frustumCulled=!1,n.add(T),{obj:T,pos:L,n:b}}let u=d(280,16770711,10),h=d(520,15661823,7),f=d(48,12450303,1,!0),l=d(450,10346495,1,!0),m=new Ot(8618153),g=new Ot(4344191),x=new Ot(16768969),p=new Ot(9218047),M;return(b,_,S,E,C)=>{let{night:L,weather:w}=_,T=L?1:0;if(M=ie.lerp(M??T,T,1-Math.exp(-E*.8)),t.color.lerpColors(x,p,M),t.intensity=(w==="rain"?1.37:1.77)-M*.68,e.intensity=1.47-M*.7,n.fog.color.lerpColors(m,g,M),i.visible=!!b.area,b.area)for(let{x:z,z:it,batch:ut}of i.userData.districts){let ft=z-b.x,Ut=it-b.z,H=Math.sin(C.yaw),B=Math.cos(C.yaw);ut.visible=!(ft*H+Ut*B>.25&&ft*H+Ut*B<8&&Math.abs(ft*B-Ut*H)<2.82)}let v=fn[b.area];s.position.set(v.x,.06,v.z),s.rotation.y=C.yaw,r[2].scale.setScalar(.95+.048*Math.sin(S*3));let y=v.x-b.x,R=v.z-b.z,I=y*Math.sin(C.yaw)+R*Math.cos(C.yaw),N=y*Math.cos(C.yaw)-R*Math.sin(C.yaw),O=I>0&&I<5&&Math.abs(N)<1.9?.34:1;for(let z of s.children)z.material.opacity=O;o.material.opacity*=.72+.2*Math.cos(S*2);let q=Math.max(0,Math.sin(S*.64))**3*(w==="wind"?1:.38);for(let[z,it]of[[u,L],[h,w==="snow"],[l,w==="rain"],[f,q>.02]]){let{obj:ut,pos:ft,n:Ut}=z;if(ut.visible=C.weather&&it,!ut.visible)continue;ut.material.opacity=z===f?.49*q:z===l?.54:z===h?.83:.91,ut.position.set(b.x,0,b.z);let H=32/C.zoom,B=C.quality==="low"?Math.ceil(Ut*.55):Ut;ut.geometry.setDrawRange(0,B*(ut.isLineSegments?2:1));for(let U=0;U<B;U++){let[$,K,nt,ot]=c[U],gt=($-.5)*H,Rt=(K-.5)*H;if(z===f){let Tt=(($+S*.32)%1-.5)*H,kt=.5+3*nt+.22*Math.sin(S*4+ot*7);ft.setXYZ(2*U,Tt,kt,Rt),ft.setXYZ(2*U+1,Tt+.5+ot*1.5,kt+.08*Math.sin(S*4+ot*7),Rt-.15)}else if(z===l){let Tt=10-(nt+S*(.89+ot*.18))%1*10;ft.setXYZ(2*U,gt-.18*Tt,Tt,Rt),ft.setXYZ(2*U+1,gt-.18*Tt-.062,Tt+.35,Rt)}else z===h?ft.setXYZ(U,gt+Math.sin(S+ot*12)*.62+q,9-(nt+S*(.14+ot*.055))%1*9,Rt):ft.setXYZ(U,gt+Math.cos(S*.68+ot*13),.42+4*((nt+S*.072)%1),Rt+Math.sin(S*.35+ot*12))}ft.needsUpdate=!0}}}var Sh=new Map;function Pa(n,t){if(!Sh.has(n)){let i=function(o,a,c,d,u,h=0,f=0,l=0){o.rotateZ(h).rotateX(l).rotateY(f).translate(c,d,u),qe(o,a),e.push(o.index?o.toNonIndexed():o)},e=[];t((o,a,c,d,u,h,f,...l)=>i(un(u,h,f,10,7),o,a,c,d,...l),i);let r=sr(e);Sh.set(n,r),e.forEach(o=>o.dispose())}return new Kt(Sh.get(n),new Ve({roughness:.83,vertexColors:!0}))}var wh="#313457",Ia="#fffaeb",od="#63f6ff",Th="#ffbe39";function ad(){return Pa("bot",(n,t)=>{n(Ia,0,0,0,.335,.292,.282),n(wh,0,-.011,.123,.296,.231,.218),n("#2e4660",0,0,.161,.276,.197,.199),n(Th,0,-.258,0,.145,.068,.154),n(od,0,-.301,.006,.096,.056,.113);for(let e of[-1,1])n(od,e*.102,.014,.351,.031,.073,.014,0,.18*e),n(Th,e*.301,.023,.024,.086,.15,.128),n(wh,e*.34,.041,.046,.063,.089,.071),n(Ia,e*.399,.163,-.004,.068,.176,.078,-.59*e);n(wh,0,.289,0,.029,.113,.029),n(Th,0,.418,0,.065,.066,.066)})}var J_=[["#aa8bc6","#f3dac4","#e98873"],["#d48b9e","#ead4be","#ffbc81"],["#cd695e","#ffe1c5","#ef985d"],["#69a289","#ecdfbb","#e7c76b"],["#9781c0","#e4cfbf","#a7dfdb"],["#d97977","#f3d5ab","#fff0a7"],["#666988","#a1a2ba","#ffc379"],["#597eb3","#d2e2ea","#ffd589"],["#856baf","#edcfbf","#b49adc"],["#6655a1","#aa93d8","#f6c18a"],["#478d96","#95ceb8","#e3c074"],["#954e91","#b781b3","#efb477"]];function K_(n,t,e,i){let s=[],r=[2,2,4,4,7,5,4,2,2,4,6,5][n],o=r>4;for(let a=0;a<r;a++){let c=a%2?1:-1,d=a>1?1:-1,u=2*Math.PI*a/r,h=n===8?.48:o?.43:.39,f=o?.37*Math.sin(u):c*(n===8?.35:.258),l=o?.34*Math.cos(u):r===4?.286*d:0,m=n===8?.266:r===2?.18:n===9?.103:o?.115:.141,g=Pa("leg"+n+"-"+t,(x,p)=>{x(i,0,-h*.38,0,m*.87,h*.66,m*.88),x(e,0,-h+m*.68,.045,m,m*.68,m*1.26),x(i,0,-h+m*.56,m*1.02,m*.77,m*.44,m*.56)});g.position.set(f,h,l),g.userData={hip:h,z:l,phase:o?a*2.51:c*d>0?0:Math.PI},g.castShadow=!0,s.push(g)}return s}function cd(n,t,e,i,s){let{body:r,legs:o,group:a}=n,c=t.yaw-a.rotation.y;a.rotation.y+=Math.atan2(Math.sin(c),Math.cos(c))*(1-Math.exp(-e*11)),n.phase+=Math.min(.3,s)*8/a.scale.x,n.motion=ie.lerp(n.motion,t.walking?1:0,1-Math.exp(-e*13));let d=n.motion*Math.sin(n.phase),u=Math.sin(i*2.6+t.id),h=t.hp?1:Math.max(0,(t.dead-t.respawn+.32)/.32),f=(t.elite?1.32:.956)*Math.max(h,.001);a.scale.setScalar(f);let l=t.hit>0?11879989:0;r.material.emissive.setHex(l),r.position.y=.043+.016*u+.038*Math.abs(d),r.rotation.z=d*.081,r.rotation.x=t.cool>1.37?.27:.022*u+.042*Math.abs(d),r.scale.y=1+u*.016-(t.hit>0?.11:0);for(let m of o){let{hip:g,z:x,phase:p}=m.userData,M=n.phase+p,b=Math.max(0,Math.cos(M))*n.motion;m.position.y=g+b*.112,m.position.z=x+Math.sin(M)*.099*n.motion,m.rotation.x=-Math.sin(M)*.31*n.motion,m.material.emissive.setHex(l)}}function ld(n,t=0){let[e,i,s]=J_[n],r=t?new Ot(e).multiplyScalar(.46):e,o=t?new Ot(i).lerp(new Ot("#947cba"),.44):i,a=t?"#ffbd56":s,c=Pa("mob"+n+"-"+t,(h,f)=>{let l="#37283e",m=(_,S,E,C,L,w,T=0)=>f(new Ne(1).scale(C,L,C),w,_,S,E,T,.58),g=(_,S,E)=>f(ls(S,E,7,1,7),_,0,0,0);function x(_,S,E,C,L,w,T=0){f(new hn(C,L,7,28),w,_,S,E,T,0,1.39)}function p(_,S,E=.176){for(let C of[-1,1])h(l,C*E,_,S,.044,.086,.042,C*.031),h(t?a:Ia,C*E-.009,_+.036,S+.036,.015,.021,.009);h(l,0,_-.044,S+.034,.044,.014,.018)}function M(_,S,E,C,L,w=a){let T=_+C,v=S+L;g(r,[[_,S,E],[_+C*.254,v-.111,E],[T,v,E]],[.072,.058,.053]),h(w,T,v,E,.114,.128,.118)}function b(_,S,E){let C=Te([[-.128,.01],[-.128,.6],[-.071,.91],[.01,1],[.123,.94],[.28,.75],[.462,.49],[.54,.21],[.556,.001]],30),L=C.attributes.position;for(let w=0;w<L.count;w++){let T=L.getX(w),v=L.getZ(w);L.setY(w,L.getY(w)+Math.cos(5*Math.atan2(T,v))*.109*(T*T+v*v))}C.computeVertexNormals(),f(C.scale(S,S,S),E,0,_,0);for(let w=0;w<7;w++){let T=w*Math.PI*2/7+.32;h(o,S*.624*Math.sin(T),_+S*(.369+.031*Math.cos(5*T)),S*.624*Math.cos(T),.094,.051,.109,0,T,-.42)}}if(n===0||n===1){h(o,0,.61,0,.561,.541,.46),h(o,0,1.055,.024,.525,.44,.438);for(let _ of[-1,1]){if(h(r,_*.557,.568,0,.159,.28,.17,_*.479),n===0)g(r,[[_*.242,1.329,0],[_*.589,1.137,0],[_*.802,1.114,0],[_*1.03,1.243,0]],[.142,.225,.186,.004]),h(o,_*.608,1.266,.143,.079,.057,.041,_*.18);else for(let S=0;S<2;S++)h(r,_*.552,.827+.25*S,-.141,.311,.147,.238,-_*.59);M(_*.11,1.37,-.013,_*.176,n===1?.502:.42)}if(n===0){h(r,0,1.307,-.042,.53,.252,.412),M(0,1.412,-.038,0,.517);for(let _ of[-1,1])h(Ia,_*.079,.965,.475,.027,.039,.024);h(a,0,.824,0,.604,.113,.519)}else b(1.31,.756,r);p(1.09,.434),g("#926856",[[-.435,.802,.291],[-.092,.636,.478],[.378,.424,.388]],[.043,.054,.057]),f(He(.352,.295,.146,.063),"#c9926c",.341,.432,.408,-.32,.332),h(a,.348,.473,.493,.094,.066,.036)}else if(n===2||n===3)if(h(o,0,.522,-.05,.463,.389,.671),n===2){h(o,0,.984,.323,.531,.419,.449);for(let _ of[-1,1]){g(o,[[_*.25,1.127,.297],[_*.55,1.277,.274],[_*.787,1.597,.197]],[.143,.182,.004]),h(r,.54*_,1.326,.392,.093,.211,.083,-_*.707);for(let S=0;S<2;S++)h(S?r:a,_*(.16+S*.165),.602+.134*S,-.66,.178,.206,.506,0,-.544*_,.547);h(r,_*.271,.608,.368,.117,.196,.092,-.45*_)}m(0,1.192,.722,.087,.121,r),m(0,1.367,.348,.14,.29,r),p(.981,.739,.237)}else{g(o,[[0,.543,.276],[0,.877,.357],[0,1.244,.491]],[.281,.216,.183]),h(o,0,1.241,.489,.338,.27,.349),p(1.269,.796,.124);for(let _=0;_<6;_++){let S=_*.95;h(_%2?r:a,.271*Math.cos(S),.898,-.173+.301*Math.sin(S),.157,.397,.187,-.864*Math.cos(S),0,-.56)}for(let _=-1;_<2;_++)h(r,_*.146,1.465,.383,.111,.126,.219,0,0,.29)}else if(n===4)h(o,0,.752,0,.475,.559,.433),b(1.032,.831,r),p(.741,.411,.171),h(a,0,1.456,0,.154,.079,.161);else if(n===5){h(o,0,.588,0,.423,.535,.369);for(let _=0;_<5;_++){let S=_*1.25664;h(r,.42*Math.sin(S),.813+.42*Math.cos(S),.186,.234,.464,.239,-S),h(o,.572*Math.sin(S),.813+.572*Math.cos(S),.378,.048,.084,.031,-S)}h(r,0,.813,.174,.54,.538,.304),h("#753d62",0,.813,.423,.273,.273,.098);for(let _=0;_<2;_++)h(a,0,.813,.532,.057,.181,.038,_*1.571)}else if(n===6){f(new ss(1).scale(.772,.542,.708),r,0,.603,0);for(let _ of[-1,0,1])m(_*.397,1.081-Math.abs(_)*.179,-.044,.251,.518,a,-_*.623),f(new ss(.315),o,_*.567,.71,-.295);p(.589,.608,.201)}else if(n===7){h(r,0,.852,0,.556,.554,.556),h(o,0,.944,.124,.512,.451,.476),x(0,.598,0,.823,.069,a,.26),M(0,1.294,0,.06,.336);for(let _=-1;_<=1;_+=2)h(a,_*.763,.99+_*.493,.259,.086,.086,.086);p(.998,.576,.155)}else if(n===8){h(o,0,.691,0,.767,.66,.606);for(let _ of[-1,1])h(r,_*.67,.593,0,.206,.473,.293,_*.448),h(o,_*.78,.329,.072,.206,.2,.262),g(r,[[_*.351,1.091,.036],[_*.623,1.248,.039],[_*.603,1.533,.021]],[.231,.181,.006]),h(a,_*.608,1.396,.038,.093,.099,.093),h(r,_*.428,.715,.45,.132,.141,.101);p(.885,.561,.177),h(r,0,1.281,-.016,.348,.19,.336)}else if(n===9){h(r,0,.682,0,.479,.425,.625),h(o,0,.786,.451,.364,.303,.208),h(r,0,.799,.632,.141,.146,.072),h(a,.028,.856,.704,.046,.046,.027);for(let _ of[-1,1]){M(_*.11,1,.194,.188*_,.427);for(let S of[-1,1])h(r,_*.471,.818,.309*S,.221,.091,.481,_*.42,_*S*.891),h(a,_*.468,.87,.312*S,.149,.081,.386,_*.42,_*S*.891)}}else if(n===10){h(o,0,.56,0,.621,.492,.544);for(let _ of[-1,1])M(.21*_,.904,0,.232*_,.456),h(r,.497*_,.753,.177,.16,.213,.105,-_*.57),h(a,.386*_,.577,.418,.085,.091,.049);p(.637,.519)}else{h(r,0,.894,0,.55,.575,.48),h(o,0,.843,.361,.388,.275,.201);for(let _=0;_<5;_++){let S=1.2566*_,E=Math.sin(S),C=Math.cos(S);h(r,E*.43,.594,C*.363,.181,.214,.186),h(a,E*.488,.582,C*.5,.05,.059,.053)}for(let _ of[-1,1])g(r,[[_*.349,1.174,0],[_*.658,1.285,-.01],[_*.812,1.525,.065],[_*.834,1.733,.09]],[.219,.168,.092,.018]),h(a,_*.791,1.547,.059,.097,.114,.108);m(0,1.358,.284,.128,.279,a),p(.87,.534,.139)}if(t){x(0,.172,0,.794,.027,a);for(let _ of[-1,1]){for(let S=0;S<3;S++)m((.452+S*.17)*_,.977-S*.143,-.348,.12,.48,a,-_*(.427+S*.302));m(_*.934,1.341,.196,.072,.154,"#fff3b9")}}}),d=K_(n,t,r,o);c.castShadow=!0;let u=new be;return u.add(c,...d,li(2.01,1.517)),u.scale.setScalar(t?1.32:.956),{group:u,body:c,legs:d,phase:0,motion:0}}function hd(){let n=Pa("ore",(t,e)=>{for(let i=-1;i<=1;i++){let s=i?1:1.52,r=Te([[0,.145],[s*.179,.242],[s*.694,.215],[s,0]],5).toNonIndexed();r.computeVertexNormals(),e(r,["#47cacb","#54c7ff","#9c90ff"][i+1],i*.194,0,.09*i,-i*.355,.26),t("#8586ad",i*.318,.145,.069,.284,.221,.266)}});return n.castShadow=!0,n.add(li(1.83,1.36)),n}var Mn=n=>60+4*(n-1),ps=n=>60+24*(n-1),ms=[17,18,19],gs=["#ffffff","#92dcd7","#c8acf2","#faa9b5","#ffda88","#8aa5ce"],Zr=["hpSkill","hpItem","spSkill","spItem"],ud=["\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E43\u0E0A\u0E49\u0E2A\u0E01\u0E34\u0E25\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E41\u0E25\u0E30\u0E43\u0E0A\u0E49\u0E2A\u0E01\u0E34\u0E25"];function Eh(n){let t=Math.floor(n/1e3)%3600,e=t>=1800,i=["wind","clear","rain","wind","clear","snow"][Math.floor(t/300)%6];return{night:e,weather:i,remaining:1800-t%1800}}var Da=(n,t)=>!!n.nocturnal===t.night,fd=(n,t)=>Da(n,t)?1.1:.9,dd=(n,t)=>Da(n,t)?1.05:.95;function La(n,t=At){if(n==="item")return[19];if(n==="hpItem")return[17];if(n==="spItem")return[18];let e=n==="hpSkill"?"hp":n==="spSkill"?"sp":n;return t.skills.filter(i=>i.role===e).map(i=>i.id)}function Jr(n={},t=At){let e={mode:[0,1,2].includes(n.mode)?n.mode:2,all:n.all!==!1,counter:n.counter!==!1,idle:n.idle===!0,storage:n.storage===!0,targets:[],recovery:{}};Array.isArray(n.targets)&&(e.targets=[...new Set(n.targets.filter(i=>Number.isInteger(i)&&t.monsters[i]))]);for(let i of["active","buff","item"]){let s=La(i,t),r=n[i]??(i==="active"?[1,5]:[]);e[i]=Array.from({length:10},(o,a)=>s.includes(r[a])?r[a]:null)}for(let i of Zr){let s=n.recovery?.[i],r=La(i,t),o=Number.isInteger(s?.at)?Math.max(1,Math.min(100,s.at)):i.endsWith("Skill")?50:25;e.recovery[i]={id:s===void 0&&i.endsWith("Skill")?r[0]:r.includes(s?.id)?s.id:null,at:o}}return e}function Ah(n,t,e){let i=n.config[t];for(let s=0;s<10;s++){let r=(n.cursor[t]+s)%10,o=i[r];if(o!==null&&e(o))return{index:r,id:o}}}var rr=[];function pd(n){let t=[];function e(h,f,l=0,m=0,g=0,x=0){h.rotateZ(x).translate(l,m,g),qe(h,f),t.push(h.index?h.toNonIndexed():h)}let i="#473c62",s="#e97a4e",r="#ffc363",o=n?gs[n]:"#ffe3be",a=Te([[0,1.48],[.17,1.51],[.71,1.392],[1.12,1.216],[1.53,.991],[1.947,.668],[2.12,.324],[2.14,.002]],16);e(a,o),e(Te([[.02,1.51],[.13,1.544],[.42,1.497],[.51,1.452]],16),i),e(Te([[.43,1.5],[.527,1.47]],16),s),e(Te([[1.67,.92],[1.993,.68],[2.165,.328],[2.178,0]],16),"#e58159");for(let h=0;h<8;h++){let f=(h+.5)*Math.PI/4,l=new ci([[0,1.546],[.61,1.45],[1.19,1.21],[1.83,.78],[2.082,.282]].map(([m,g])=>new k(Math.sin(f)*g,m,Math.cos(f)*g)));e(new ca(l,11,.034,6,!1),i),e(He(.189,.165,.18),r,Math.sin(f)*1.54,.109,Math.cos(f)*1.54)}for(let[h,f,l]of[[.679,1.226,s],[.58,1.353,i],[.491,1.475,"#655171"]])e(He(h*2,1.095,.32,.11),l,0,.644,f),e(new en(h,h,.32,28).rotateX(1.571),l,0,1.052,f);e(He(.067,1.324,.054),r,0,.792,1.654),e(He(1.045,.128,.563),i,0,.096,1.73);for(let h of[-1,1])e(un(.17,.322,.326),i,h*1.246,1.084,.03),e(un(.12,.241,.244),"#83f3e2",h*1.329,1.084,.03),e(He(.129,.237,.095),r,.342*h,1.096,1.652);e(He(.741,.099,.151),i,0,2.177,0),e(un(.131,.131,.131),r,0,2.315,0);let c=new Kt(sr(t),new Ve({vertexColors:!0,roughness:.86}));c.castShadow=!0;let d=new be,u=new Kt(He(.926,1.472,.052,.026),new xe({color:"#ffcd8a"}));return u.position.set(0,.896,1.699),d.add(c,li(4.58,4.58,.51),u),d}function md(n,t,e,i,s){var h,f;if(!n.camp&&!t.sit)return!1;n.camp||(n.camp=(rr[h=t.tent]??(rr[h]=pd(t.tent))).clone(),n.color=t.tent,e.add(n.camp),n.fold=0),n.color!==t.tent&&(n.color=t.tent,n.camp.children[0].geometry=(rr[f=t.tent]??(rr[f]=pd(t.tent))).children[0].geometry);let r=n.camp,o=n.mesh,a=n.fold=ie.clamp(n.fold+i*(t.sit?.765:-1.42),0,1),c=ie.smoothstep(a,.435,1),d=ie.smoothstep(a,0,.552);r.position.copy(n.group.position),r.position.x-=Math.sin(s)*1.41*(1-c),r.position.z-=Math.cos(s)*1.41*(1-c),r.rotation.y=s+.185,r.scale.setScalar(Math.max(.001,Math.sqrt(d))),r.scale.y=Math.max(.001,d);let u=ie.smoothstep(a,.28,.51)-ie.smoothstep(a,.81,1);return r.children[2].visible=u>.001,r.children[2].scale.x=u,o.position.set(Math.sin(s-t.yaw)*1.3,0,Math.cos(s-t.yaw)*1.3).multiplyScalar(Math.sin(c*Math.PI)),o.rotation.y=(s-t.yaw+Math.PI)%(Math.PI*2)*ie.smoothstep(a,.27,.53),o.scale.setScalar(1-.61*c),o.visible=c<.83,n.group.children[1].visible=c<.8,a||(r.removeFromParent(),n.camp=null),a>0}function gd(n){let t=new ns(new Ne(1),new xe({toneMapped:!1}),208);t.instanceMatrix.setUsage(Wr),t.frustumCulled=!1,n.add(t);let e=new ye,i=new Ot,s=Wn(376),r=Array.from({length:121},()=>({x:-37+s()*74,t:s()*7,z:(s()-.5)*2.13})),o=[];function a(h,f){let l={level:16768097,heal:8912820,pulse:8844799,damage:16763755,hurt:16744804,loot:9694463}[h.kind];l&&(o.push({...h,color:l,time:f}),o.length>5&&o.shift())}let c=0;function d(h,f,l,m,g,x,p,M){c>=208||(e.position.set(h,f,l),e.scale.set(m,g,x),e.rotation.set(0,0,p),e.updateMatrix(),t.setMatrixAt(c,e.matrix),t.setColorAt(c++,i.setHex(M)))}function u(h,f,l){c=0;for(let m of r){let g=(m.x+37+h*.257)%74-37,x=_e(g)+m.z;if(vn.some(M=>Math.abs(g-M)<1.63)||Math.abs(f.x-g)>15||Math.abs(f.z-x)>14)continue;let p=Math.sin(h*1.91+m.t)**6;d(g,.024,x,.209*p,.013,.039,0,13631481)}for(let m of l)if(!(m.time||Math.abs(f.x-m.x)>12||Math.abs(f.z-m.z)>13))for(let g=0;g<5;g++){let x=h+g*2.72,p=(h*.44+g*.21)%1,M=.607+.121*Math.cos(x),b=.038*Math.sin(p*Math.PI);d(m.x+Math.cos(x)*M,.282+1.57*p,m.z+Math.sin(x)*M,b,b*1.91,b,.22,14941695)}for(let m=o.length-1;m>=0;m--){let g=o[m],x=g.kind==="damage"||g.kind==="hurt",p=(h-g.time)/(x?.348:.85);if(p>=1){o.splice(m,1);continue}let M=x?.75*Math.sqrt(p):g.kind==="pulse"?p*4.1:.856;for(let b=0;b<16;b++){let _=b*Math.PI/8+p*(x?.13:1.8),S=x?.97+Math.sin(_)*M:b%5*.141+p*2.5,E=(1-p)*(x?.088:.06);d(g.x+Math.cos(_)*M,S,g.z+(x?(b%5-2)*.206:Math.sin(_)*M),E,E*(x?2.45:1.85),E,x?_+Math.PI/2:.29,b%3?g.color:16774600)}}t.count=c,c&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}return{emit:a,update:u}}var Ua=ie.lerp,xd=new k,_d=()=>{let n=new qs(-1,1,1,-1,.1,88);return n.position.set(0,0,26),n.lookAt(0,0,0),n};function Ch(n,t,e,i,s,r){let o=27*Math.cos(r);n.position.set(t+o*Math.sin(s),e+27*Math.sin(r),i+o*Math.cos(s)),n.lookAt(t,e,i),n.updateMatrixWorld()}function Rh(n,t,e,i){n.left=-(n.right=i*t/e*.5),n.bottom=-(n.top=i*.5),n.updateProjectionMatrix()}function or(n,t,e,i=.84,s=Math.PI*2){let r=new Kt(new Hn(n-t,n,64,1,0,s),new xe({color:e,side:Xe,transparent:!0,opacity:i,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r}function vd(n){let t=matchMedia("(pointer: coarse)").matches||innerWidth<720,e=new Jo({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"}),i=new Or,s=_d();i.background=new Ot("#747da3"),i.fog=new Ko(8618153,28.7,49);let r=uh(i,!0);e.shadowMap.type=Kl,e.shadowMap.enabled=!t;let o=new be;i.add(o);let a=Wf(o,t),c=rd(i,r),d=new be;d.add(or(1,.064,16739412,1),or(.91,.032,16773031,1));for(let F=0;F<4;F++){let ht=or(1.12,.105,16768629,1,.44);ht.rotation.z=F*Math.PI/2-.22,d.add(ht)}i.add(d);let u=new Map,h=[],f=[],l=or(.48,.072,16777215),m=or(.87,.027,16776693),g=ad(),x=li(.947,.619),p=or(1,.063,5760767),M=[],b=Wn(73);for(let F=0;F<668;F++)M.push(b()*76-38,.23+b()*2.12,b()*86-56);let _=new ue;_.setAttribute("position",new Zt(M,3));let S=new $s(_,new is({color:10420213,size:.049,transparent:!0,opacity:.83,depthWrite:!1}));i.add(S,m,g,x,l,p),p.visible=l.visible=!1;let E=new fa,C=new Cn(new k(0,1,0),0),L=new Or,w=_d(),T=li(3.74,1.74,.34),v=gd(i);L.add(T),uh(L);let y={weather:!0,quality:t?"low":"high",zoom:1,yaw:0,studio:!1,angle:0,pose:"idle",elevation:0},R=0,I=0,N=0,O=-20,q=-20,z,it,ut,ft=1.27,Ut=.06,H=0;function B(){I=innerWidth,N=innerHeight;let F=y.quality==="low"?Math.min(1.34,devicePixelRatio):Math.min(1.85,devicePixelRatio);e.setPixelRatio(Math.min(F,Math.sqrt(32e5/(I*N)))),e.setSize(I,N,!1),e.shadowMap.enabled=y.quality==="high"}B(),window.addEventListener("resize",B);function U(F,ht,st=0){let tt=xd.set(F,st,ht).project(s);return{x:I*(1+tt.x)/2,y:N*(1-tt.y)/2}}function $(F,ht){return E.setFromCamera({x:2*F/I-1,y:1-2*ht/N},s),E.ray.intersectPlane(C,new k)}function K(F){l.position.set(F.x,.143,F.z),O=R}function nt(F){v.emit(F,R),(F.kind==="pulse"||F.kind==="heal"||F.kind==="level")&&(p.position.set(F.x,.137,F.z),p.material.color.set(F.kind==="pulse"?7003903:F.kind==="heal"?8519596:16768597),q=R)}let ot=F=>[F.suit,F.skin,F.hairId,F.haircut,F.faceId,...F.gear].join(":");function gt(F,ht){if(it===ot(F))return;it=ot(F),z?.dispose(),z=bh(F),L.add(z.group),T.visible=!1,z.group.rotation.y=.257;let st=Math.min(220,Math.floor(Math.min(I,N)*e.getPixelRatio()));e.setViewport(0,0,st/e.getPixelRatio(),st/e.getPixelRatio()),Rh(w,1,1,2.13),Ch(w,0,4.641,0,0,.048),e.render(L,w),ht.getContext("2d").drawImage(n,0,n.height-st,st,st,0,0,ht.width,ht.height),e.setViewport(0,0,I,N),T.visible=!0}function Rt(F,ht){let st=ht.width,tt=ht.height,ct=Math.min(1,n.width/st,n.height/tt),yt=e.getPixelRatio();e.setViewport(0,0,st*ct/yt,tt*ct/yt),Rh(w,st,tt,Math.max(6.41,3.86*tt/st)),Ch(w,0,2.65,0,0,y.elevation||.065),z.group.rotation.y=y.angle,Ra(z,y.pose,R,F,R*.98%1),e.render(L,w);let pt=ht.getContext("2d");pt.clearRect(0,0,st,tt),pt.drawImage(n,0,n.height-tt*ct,st*ct,tt*ct,0,0,st,tt),e.setViewport(0,0,I,N)}function Tt(F,ht,st,tt,ct){let yt=F.players.find(J=>J.id===ht);if(!yt)return;R+=st,c(yt,F.sky,R,st,y),o.visible=S.visible=!yt.area,gt(yt,tt),y.studio&&ct&&Rt(st,ct),(!u.has(ht)||ut!==ht)&&(ut=ht,ft=yt.x+1.28,Ut=yt.z-.11);for(let[J,zt]of u)F.players.some(lt=>lt.id===J)||(zt.dispose(),u.delete(J));let pt=1-Math.exp(-st*20);for(let J of F.players){let zt=y.quality==="low"||ht!==J.id,lt=!!J.tablet&&J.pose==="idle"&&!J.dead,St=ot(J)+zt+lt,Et=u.get(J.id);(!Et||Et.style!==St)&&(Et?.dispose(),Et=bh({...J,lite:zt,holding:lt}),Et.style=St,Et.tilt=.24,Et.group.scale.setScalar(.515),Et.group.rotation.y=J.yaw,Et.group.position.set(J.x,0,J.z),Et.group.add(li(3.36,1.85,.44)),u.set(J.id,Et),i.add(Et.group));let Nt=Et.group;if(Nt.visible=J.id===ht||$t(yt,J)<Math.max(18,24/y.zoom),!Nt.visible)continue;let Ct=J.yaw-Nt.rotation.y;Nt.rotation.y+=Math.atan2(Math.sin(Ct),Math.cos(Ct))*pt;let Jt=$t(J,Nt.position)>2.6;Nt.position.x=Ua(Nt.position.x,J.x,Jt?1:pt),Nt.position.z=Ua(Nt.position.z,J.z,Jt?1:pt),Nt.position.y=Math.abs(J.z-_e(J.x))<2.37&&vn.some(V=>Math.abs(J.x-V)<1.55)?.11:0;let Ht=md(Et,J,i,st,H),te=J.dead?"death":J.hit>0&&J.pose!=="attack"?"hit":Ht?Et.fold>.32?"walk":"cast":lt?"tablet":J.pose;Ra(Et,te,te==="walk"||te==="run"?R*1.3:R,st,Ht?Et.fold*2:J.dead?Math.min(1,(3-J.dead)*1.34):J.time?1-J.action/J.time:0),jf(Et,te,J.time?1-J.action/J.time:0),Et.mesh.material.emissive.setHex(J.hit>0?8921618:0)}let D=u.get(ht).group,{x:A,y:X,z:j}=D.position,at=Math.max(8.68,Math.min(10.58,16.4*N/I),I/N<.74?11.6:10.18)/y.zoom;Rh(s,I,N,at),i.fog.far=49+Math.max(0,at-11);let et=Math.max(19,Math.hypot(s.right,s.top*1.94)+4),It=y.yaw-H;H+=Math.atan2(Math.sin(It),Math.cos(It))*(1-Math.exp(-st*9)),Ch(s,A,1.127,j,H,.543),yt.area||a(A,j,H,s.right,s.top),d.visible=!1,r.position.set(A-8,14,j+7),r.target.position.set(A,0,j),m.position.set(A,X+.015,j),m.visible=!yt.dead,m.scale.setScalar(1+.042*Math.sin(R*2.53));let _t=Math.hypot(ft-A,Ut-j)>8?1:1-Math.exp(-st*4);ft=Ua(ft,A+1.339*Math.cos(H),_t),Ut=Ua(Ut,j-.089-1.339*Math.sin(H),_t),g.position.set(ft,1.474+.097*Math.sin(R*2.43),Ut),g.rotation.set(.02,H-.349+.17*Math.sin(R*1.51),.095*Math.cos(R*2.43)),x.position.set(ft,X+.017,Ut),p.visible=R-q<.68,p.scale.setScalar(.83+(R-q)*5.77),p.material.opacity=js(1-(R-q)*1.5,0,1),l.visible=R-O<1,l.material.opacity=js(1-(R-O),0,1),l.scale.setScalar(1+Math.sin((R-O)*9)*.218),S.position.set(Math.sin(R*.65)*.38,Math.cos(R*.83)*.33,0);for(let J of F.enemies){if($t(yt,J)>et+2&&!h[J.id])continue;h[J.id]||(h[J.id]=ld(J.species,J.elite),i.add(h[J.id].group),h[J.id].group.position.set(J.x,0,J.z));let zt=h[J.id],{group:lt}=zt;if(lt.visible=!yt.area&&(J.hp>0||J.dead>J.respawn-.32)&&$t(yt,J)<et,!lt.visible)continue;let St=$t(lt.position,J);lt.position.lerp(xd.set(J.x,0,J.z),St>3?1:pt),cd(zt,J,st,R,St*pt),J.hp&&J.id===yt.selected&&(d.visible=!0,d.position.copy(lt.position),d.position.y=.068,d.scale.setScalar((J.elite?1.3:1)*(1+.04*Math.sin(R*5))),d.rotation.y=R*.8)}for(let J of F.nodes){if(!f[J.id]){let zt=f[J.id]=hd();i.add(zt),zt.position.set(J.x,0,J.z)}f[J.id].visible=!yt.area&&J.time<=0&&$t(yt,J)<et,f[J.id].material.emissive.setScalar(.056+.039*Math.sin(R*3+J.id))}v.update(R,yt,F.nodes),e.render(i,s)}function kt(F,ht,st){let tt=u.get(F)?.camp;return tt?(E.setFromCamera({x:2*ht/I-1,y:1-2*st/N},s),!!E.intersectObject(tt.children[0]).length):!1}return{onTent:kt,draw:Tt,options:y,resize:B,place:U,unproject:$,markerAt:K,effect:nt,actors:u,renderer:e}}var j_={back:'<path d="m20 7-9 9 9 9"/>',rotate:'<path d="M5 15a11 11 0 1 1 3 9M4 6v10h10"/>',heart:'<path fill="white" stroke="none" d="M16 28 4 17C-5 6 10-2 16 8 22-2 37 6 28 17Z"/>',next:'<path d="m12 7 9 9-9 9"/>',close:'<path d="m8 8 16 16M8 24 24 8"/>',bag:'<path d="M12 7V5q0-3 4-3t4 3v2M5 17H3v8q0 2 4 2m20-10h2v8q0 2-4 2"/><rect fill="#f5b76a" x="6" y="7" width="20" height="22" rx="6"/><path fill="#ffe8ad" d="M10 26v-6q0-2 3-2h6q3 0 3 2v6z"/><path d="M13 13h6"/>',skills:'<path fill="#9c93ee" d="m14 3 3.4 9.6L27 16l-9.6 3.4L14 29l-3.4-9.6L1 16l9.6-3.4Z"/><path d="M25 2v7m-3.5-3.5h7M25 23v6m-3-3h6"/>',sit:'<path fill="#efac6e" d="M2 26 13 6l8 20Z"/><path fill="#fff0cd" d="M13 6h8l9 20h-9z"/><path fill="#66496a" d="M8 26l5-12 3 12Z"/>',blade:'<path fill="#b9f7fa" d="M9 20 23 4l6-1-1 7-15 14Z"/><path d="M6 17l10 10M4 28l7-7"/>',stand:'<circle cx="16" cy="5" r="3"/><path d="M16 9v10L11 29M16 19l5 10M8 17l8-6 8 6"/>',chat:'<path d="M28 16c0 7-6 11-12 11q-3 0-5-1l-7 2 2-6q-3-3-3-7C3 0 28 0 28 16Z" fill="#a6dbed"/><path d="M10 16h.2m5.6 0h.2m5.6 0h.2" stroke-width="3.5"/>',audio:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="M21 11q5 5 0 10m4-14q9 9 0 18"/>',mute:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="m22 13 7 7m0-7-7 7"/>',settings:'<path d="m13 3 6 0 1 3 3 2 3-.5 3 5-2.5 3v2l2.5 3-3 5-3-.5-3 1.5-1 3h-6l-1-3L9 25l-3 .5-3-5 2.5-3v-3L3 12l3-5 3 .5L12 6Z"/><circle cx="16" cy="16" r="4.5"/>',crystal:'<g stroke="#264c72" stroke-width="1.4"><path fill="#a495f2" d="m3 14 2-4 6 3 5 15-10-4Z"/><path fill="#55bde6" d="M8 10 18 2l6 7-6 20-7-2Z"/><path stroke="none" fill="#c9fcff" d="m10 10 7-6-2 9-3 11Z"/><path stroke="none" fill="#89f5fc" d="m17 13 5-4-4-5Z"/><path fill="#81e9e4" d="m19 19 9-5 1 8-11 7Z"/></g><path stroke="white" stroke-width="1.5" d="M5 3v5M2.5 5.5h5M27 6v4m-2-2h4"/>',heal:'<path d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8Z" stroke="white" fill="white"/><path stroke="#c2ffe0" d="M25 3v4m-2-2h4M5 25v3m-1.5-1.5h3"/>',pulse:'<path d="m16 3 3 9 9 4-9 3-3 10-3-10-9-3 9-4Z" stroke="white" fill="white"/><path stroke="#c4faff" stroke-width="2" d="M4 11a13 13 0 0 1 7-7m10 0a13 13 0 0 1 7 7m0 10a13 13 0 0 1-7 7m-10 0a13 13 0 0 1-7-7"/>',fist:'<g transform="rotate(28 16 16)" stroke="#b74738" stroke-width="1.26" fill="#fff7e8"><path d="M7 19V9q0-3 4-2 1-4 5-2 4-3 6 1 4-1 4 3v9l-4 5v4H10v-4Z"/><path d="M11.2 7v5m5-7v7m5.3-6v7M10 23q-5-3-5-9 0-2 2-2h8q2 0 2 2 0 3-6 3 3 2 3 4"/><path fill="#ffe798" d="M9 23h14v5H9z"/></g><path d="m6 6 2 3M3 12l3 1M11 3v2" stroke="#ffe196" stroke-width="2"/>'};function Re(n){return'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+j_[n]+"</svg>"}function yd(){document.querySelectorAll("[data-icon]").forEach(n=>n.insertAdjacentHTML("afterbegin",Re(n.dataset.icon)))}var ar=n=>60+(n-1)*36,bn=n=>100+(n-1)*12,Ly=At.skills.map(n=>n.cooldown),Dy=At.monsters.map(n=>n.name),Uy=At.skills.map(n=>n.name);var Md=(n,t,e=1/0)=>t.reduce((i,s)=>s.hp>0&&$t(n,s)<(i?$t(n,i):e)?s:i,null),Kr=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z),jr=(n,t)=>n+Math.random()*(t-n),Q_=["suit","skin","hairId","haircut","faceId"],bd={skillLevel:1,skillExp:0,tent:0,worldUntil:0,party:"",guild:"",config:null,stock:null,vault:null,offlineSince:0,scandium:0,yttrium:0,name:"REO",job:0,haircut:0,faceId:0,issued:!1,lv:1,xp:0,sp:0,stone:0,research:0,ranks:[1,1,1],suit:0,skin:0,hairId:0,gear:Ea,owned:Array.from({length:11},(n,t)=>t),kills:0,cores:0,cleared:[0,0,0]};function tv(n){let{scandium:t,yttrium:e,path:i,dir:s,task:r,auto:o,contrib:a,moveTTL:c,cursor:d,retaliate:u,offlineSince:h,chatAt:f,searchAt:l,planAt:m,...g}=n;return g}function Ih(n){let t={};for(let e of Object.keys(bd))t[e]=n[e];return t}function Ph(n=At,t=Date.now,e=!1){let i=Eh(t()),s=0,r=new Map,o=(n.nests??dh).map(([v,y,R,I],N)=>{let O=R*2+I,q=n.monsters[O],z=q.hp;return{id:N,x:v,z:y,max:z,hp:z,type:O,species:R,elite:I,level:q.level,respawn:q.respawn,homeX:v,homeZ:y,yaw:jr(-1,1),cool:1,dead:0,hit:0,contributors:new Set,target:null,roam:null,pause:jr(.3,3),walking:!1}}),a=(n.deposits??ya).map(([v,y],R)=>({x:v,z:y,id:R,time:0})),c=[];function d(v,y={}){let R={...bd,ranks:[1,1,1],...y,id:v,x:0,z:0,yaw:.22,cd:n.skills.map(()=>0),itemCD:{},area:0,ward:0,boost:0,wardTime:0,boostTime:0,running:!1,selected:null,cursor:{active:0,buff:0,item:0},retaliate:null,searchAt:0,planAt:0,pose:"idle",sit:!1,action:0,hit:0,dead:0,path:[],dir:null,task:null,auto:null,moveTTL:0,walk:0,time:0};return R.name==="PHOENIX"&&(R.name="REO"),R.owned=[...new Set(R.owned.filter(I=>Number.isInteger(I)&&n.items[I]?.slot))],R.gear=[...new Set(R.gear.filter(I=>R.owned.includes(I)&&Oi(I,R.job)))],R.cleared=[...R.cleared],R.ranks=n.skills.map(I=>R.ranks[I.id]??1),R.config=Jr(R.config??{},n),R.stock={17:5,18:5,19:2,...R.stock},R.vault={...R.vault},R.energy=Mn(R.lv),R.hp=bn(R.lv),r.set(v,R),R}function u(v,y,R="info",I=v.x,N=v.z){c.push({id:v.id,text:y,kind:R,x:I,z:N,...["damage","pulse"].includes(R)?{area:v.area}:{privateTo:v.id}})}function h(v,y){v.xp+=y,u(v,"+"+y+" XP","xp");let R=Math.ceil(y/2);for(v.skillExp+=R,u(v,"+"+R+" Skill EXP","skillxp");v.skillExp>=ps(v.skillLevel);)v.skillExp-=ps(v.skillLevel),v.skillLevel++,v.sp++,u(v,"Skill Lv. "+v.skillLevel+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25","level");for(;v.xp>=ar(v.lv);)v.xp-=ar(v.lv),v.lv++,v.energy=Mn(v.lv),v.sp++,v.hp=bn(v.lv),u(v,"\u0E40\u0E25\u0E40\u0E27\u0E25 "+v.lv+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25","level")}function f(v){v.dir=null,v.path=[],v.task=v.auto=null,v.sit=!1}function l(v,y,R){v.pose=y,v.action=v.time=R,v.sit=!1}function m(v,y,R){v.config.storage?v.vault[y]=(v.vault[y]??0)+R:y===13?v.cores+=R:y===12?v.stone+=R:v.stock[y]=(v.stock[y]??0)+R,u(v,n.items[y].name+" +"+R+(v.config.storage?"  \u2192 \u0E04\u0E25\u0E31\u0E07":""),"loot")}function g(v,y,R){if(y.hp&&(y.contributors.add(v.id),y.hp=Math.max(0,y.hp-R),y.hit=.24,y.target=v.id,u(v,"\u2212"+R,"damage",y.x,y.z),y.hp===0)){let I=n.monsters[y.type];y.dead=I.respawn;for(let N of y.contributors){let O=r.get(N);if(O&&!O.dead&&$t(O,y)<12){h(O,I.xp),O.kills++;for(let q of n.drops)if(q.monster===y.type){let z=q.chance*dd(I,i)/100,it=Math.floor(z)+ +(Math.random()<z%1);it&&m(O,q.item,it)}}}y.contributors.clear()}}function x(v,y,R){v.task=y,v.path=$r(v,R),v.planAt=s+.35,v.dir=null,v.sit=!1}function p(v,y){if(!y||v.dead)return;let{cmd:R,id:I}=y;if(R==="collect"){let N=a[I];if(!N||N.time){v.task=null;return}if($t(v,N)>1.8)return x(v,y,N);f(v),N.time=18,v.yaw=Kr(v,N),l(v,"cast",.61),v.stone++,u(v,"Rare Earth Stone +1","loot"),h(v,12)}else if(R==="lab"){if($t(v,ae)>2.12)return x(v,y,ae);f(v);let N=n.quests[0];if(v.stone<N.goal)return u(v,"\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A "+N.goal+" \u0E01\u0E49\u0E2D\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22");v.stone-=N.goal,v.cleared[0]++,v.research++,l(v,"cast",.8),h(v,N.xp),u(v,"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08  \u2022  +"+N.xp+" XP","loot")}else if(R==="attack"){let N=y.skill??0,O=o[I];if(!O?.hp||v.area){f(v),v.selected=null;return}v.selected=O.id;let q=N===1?4.2:N===5?5:2.05;if($t(v,O)>q||Gn(v)||Di(v)!==Di(O)){!v.path.length||s>=v.planAt&&$t(v.path.at(-1),O)>.85?x(v,y,O):v.task=y;return}if(v.path=[],v.dir=null,v.task=y,!M(v,N)||v.action>0)return;if(f(v),v.yaw=Kr(v,O),b(v,N),N)if(l(v,"cast",.62),u(v,"","pulse"),N===1)for(let z of o)v.running&&!S(v,z)||$t(v,z)<4.4&&Di(v)===Di(z)&&g(v,z,qn(v,1,n));else g(v,O,qn(v,N,n));else l(v,"attack",.495),g(v,O,qn(v,0,n)),O.hp&&!v.running&&(v.auto=O.id)}}function M(v,y){return v.cd[y]<=.01&&v.energy>=n.skills[y].cost}function b(v,y){v.cd[y]=n.skills[y].cooldown,v.energy-=n.skills[y].cost}function _(v,y,R=!1){if(v.action>0||(R?!ms.includes(y)||!v.stock[y]||v.itemCD[y]>0:![2,3,4].includes(y)||!M(v,y)))return!1;let I=R?n.items[y].value:qn(v,y,n);if(y===2||y===17){if(v.hp>=bn(v.lv))return!1;let N=Math.min(bn(v.lv)-v.hp,I);v.hp+=N,u(v,"+"+Math.ceil(N),"heal")}else if(y===3||y===18){if(v.energy>=Mn(v.lv))return!1;let N=Math.min(Mn(v.lv)-v.energy,I);v.energy+=N,u(v,"+"+Math.ceil(N)+" SP","heal")}else if(y===4){if(v.wardTime>0)return!1;v.ward=I,v.wardTime=30}else{if(v.boostTime>0)return!1;v.boost=I,v.boostTime=60}return R?(v.stock[y]--,v.itemCD[y]=n.items[y].cooldown):(b(v,y),l(v,"cast",.57)),!0}function S(v,y){return v.config.all||v.config.targets.includes(y.type)||v.config.counter&&y.id===v.retaliate&&y.target===v.id}function E(v){let y=v.config;for(let N of Zr){let{id:O,at:q}=y.recovery[N],z=N.startsWith("hp")?v.hp/bn(v.lv):v.energy/Mn(v.lv);if(O!==null&&z*100<=q&&_(v,O,N.endsWith("Item")))return}let R=o[y.counter&&o[v.retaliate]?.target===v.id&&o[v.retaliate].hp?v.retaliate:v.selected];if(!R?.hp||!S(v,R)){if(s<v.searchAt)return;if(R=Md(v,o.filter(N=>S(v,N))),!R){v.searchAt=s+.5,f(v),v.selected=null;return}}R.id!==v.selected&&(f(v),v.selected=R.id);for(let N of["buff","item"]){if(N==="buff"?v.wardTime>0:v.boostTime>0)continue;let O=Ah(v,N,q=>_(v,q,N==="item"));if(O){v.cursor[N]=(O.index+1)%10;return}}let I=y.mode!==0&&Ah(v,"active",N=>M(v,N));if(y.mode===1&&!I){v.path=[];return}p(v,{cmd:"attack",id:R.id,skill:I?I.id:0}),I&&v.cd[I.id]>0&&(v.cursor.active=(I.index+1)%10)}function C(v,y){let R=t(),I=y.channel??"area";if(typeof y.text!="string"||!["world","area","party","guild"].includes(I))return;let N=["party","guild"].includes(I),O=N?v[I]:void 0;if(N&&!O)return;let q=y.text.replace(/[\u0000-\u001f]/g," ").trim().slice(0,100);if(q){if(I==="world"){if(R<v.worldUntil)return u(v,"\u0E41\u0E0A\u0E17\u0E42\u0E25\u0E01\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 "+Math.ceil((v.worldUntil-R)/1e3)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35");v.worldUntil=R+3e5}else if(R-(v.chatAt??-1/0)<850)return;v.chatAt=R,c.push({id:v.id,kind:"chat",channel:I,area:v.area,group:O,name:v.name,text:q})}}function L(v,y){if(!v||!y)return;if(y.cmd==="tablet"){v.tablet=y.open===!0;return}let{cmd:R,id:I}=y;if(R==="say")return C(v,y);if(R==="config"&&y.config&&typeof y.config=="object"){v.config=Jr(y.config,n),v.running&&(f(v),v.selected=null,v.searchAt=0,v.config.mode===1&&!v.config.active.some(N=>N!==null)&&(v.running=!1,u(v,"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 Active Skills \u0E01\u0E48\u0E2D\u0E19")));return}if(R==="tent"&&Number.isInteger(I)&&gs[I]&&(v.tent=I),R==="withdraw"&&[12,13,...ms].includes(I)&&v.vault[I]){let N=v.vault[I];I===12?v.stone+=N:I===13?v.cores+=N:v.stock[I]+=N,delete v.vault[I],u(v,"\u0E16\u0E2D\u0E19 "+n.items[I].name+" \xD7 "+N,"loot")}if(!v.dead){if(R==="auto"&&typeof y.on=="boolean"){if(v.area&&y.on)return u(v,"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E21\u0E2D\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07");if(y.on&&v.config.mode===1&&!v.config.active.some(N=>N!==null))return u(v,"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 Active Skills \u0E01\u0E48\u0E2D\u0E19");f(v),v.running=y.on,v.selected=null,v.searchAt=0;return}if(["go","move","sit","home","attack","collect","lab","job"].includes(R)&&(v.running=!1,v.selected=null),v.area&&["attack","collect","lab"].includes(R))return u(v,"\u0E01\u0E25\u0E31\u0E1A\u0E1C\u0E48\u0E32\u0E19\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E17\u0E34\u0E28\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E01\u0E48\u0E2D\u0E19");if(R==="use"||R==="heal"){_(v,R==="heal"?2:I,y.item===!0)||u(v,"\u0E22\u0E31\u0E07\u0E43\u0E0A\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u2022 \u0E15\u0E23\u0E27\u0E08\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E25\u0E30\u0E04\u0E39\u0E25\u0E14\u0E32\u0E27\u0E19\u0E4C");return}if(R==="job"&&(I===0||I===1)&&I!==v.job){f(v),v.job=I,I&&!v.issued&&(v.owned.push(14,15,16),v.issued=!0),v.gear=v.gear.filter(N=>Oi(N,I));for(let N of I?[v.owned.includes(15)?15:14,16]:[5,6])v.owned.includes(N)&&v.gear.push(N);v.gear.sort((N,O)=>N-O)}if(R==="discard"&&y.confirm===!0&&Number.isInteger(I)&&(I===12&&v.stone?v.stone--:I===13&&v.cores?v.cores--:ms.includes(I)&&v.stock[I]?v.stock[I]--:v.owned.includes(I)&&Oi(I,v.job)&&(v.gear=v.gear.filter(N=>N!==I),v.owned=v.owned.filter(N=>N!==I))),R==="gear"&&Oi(I,v.job)&&Number.isInteger(I)&&v.owned.includes(I)&&typeof y.equip=="boolean"){let N=n.items[I].slot;v.gear=v.gear.filter(O=>n.items[O].slot!==N),y.equip&&v.gear.push(I),v.gear.sort((O,q)=>O-q)}if(R==="claim"&&(I===1||I===2)){let N=n.quests[I];if(v[N.field]<N.goal)return;v[N.field]-=N.goal,v.cleared[I]++,h(v,N.xp),I===2&&!v.owned.includes(11)&&(v.owned.push(11),u(v,"\u0E1B\u0E25\u0E14\u0E25\u0E47\u0E2D\u0E01 Aether Ring","loot"))}if(R==="look"){for(let[N,O]of Q_.entries())Number.isInteger(y[O])&&y[O]>=0&&y[O]<[4,4,3,10,10][N]&&(v[O]=y[O]);typeof y.name=="string"&&/^[\p{L}\p{M}0-9_]{2,14}$/u.test(y.name)&&(v.name=y.name)}if(R==="up"&&Number.isInteger(I)&&I>=0&&I<n.skills.length&&v.sp>0&&v.ranks[I]<n.skills[I].max_rank&&(v.ranks[I]++,v.sp--,u(v,n.skills[I].name+" Lv. "+v.ranks[I],"loot")),R==="sit"){let N=!v.sit;f(v),v.sit=N,N&&(v.action=0)}if(R==="move"&&Number.isFinite(y.x)&&Number.isFinite(y.z)){f(v);let N=Math.hypot(y.x,y.z);N>.02&&(v.action=0),N>.02&&(v.dir={x:y.x/N,z:y.z/N,run:!!y.run}),v.moveTTL=.55}if(R==="go"&&Number.isFinite(y.x)&&Number.isFinite(y.z)&&(f(v),v.action=0,v.path=$r(v,y)),R==="home"&&(f(v),v.action=0,v.path=$r(v,v.area?fn[1]:{x:0,z:0})),R==="attack"||R==="lab"||R==="collect"){if(I!=null&&(!Number.isInteger(I)||I<0||I>=(R==="collect"?a.length:o.length)))return;let N=[1,5].includes(y.skill)?y.skill:0;if(R==="attack"){if(v.energy<n.skills[N].cost)return u(v,"SP \u0E44\u0E21\u0E48\u0E1E\u0E2D");let O=o[I]??Md(v,o);if(!O?.hp)return u(v,"\u0E23\u0E2D\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07");f(v),p(v,{cmd:R,id:O.id,skill:N})}else v.auto=null,p(v,{cmd:R,id:I})}}}function w(v){i=Eh(t()),s+=v;for(let y of r.values()){if(y.dead){y.dead=Math.max(0,y.dead-v),y.dead||Object.assign(y,{x:0,z:0,yaw:.22,hp:bn(y.lv),pose:"idle",hit:0,action:0});continue}y.cd=y.cd.map(O=>Math.max(0,O-v));for(let O of ms)y.itemCD[O]&&(y.itemCD[O]=Math.max(0,y.itemCD[O]-v));if(y.wardTime=Math.max(0,y.wardTime-v),y.boostTime=Math.max(0,y.boostTime-v),y.wardTime||(y.ward=0),y.boostTime||(y.boost=0),y.energy=Math.min(Mn(y.lv),y.energy+v*(y.sit?6:Gn(y)?3:1.2)),y.selected!==null&&!o[y.selected]?.hp&&(y.selected=null),y.hit=Math.max(0,y.hit-v),y.action=Math.max(0,y.action-v),y.moveTTL-=v,y.moveTTL<=0&&(y.dir=null),(y.sit||Gn(y))&&(y.hp=Math.min(bn(y.lv),y.hp+v*(y.sit?8:2))),y.action>0||(y.running?E(y):y.task&&(y.task.cmd==="attack"||!y.path.length||$t(y,y.path.at(-1))<1.31)?p(y,y.task):y.auto!=null&&p(y,{cmd:"attack",id:y.auto}),y.action>0))continue;let R=y.path[0],I=y.dir,N=!!R||I?.run;if(y.pose=y.sit?"sit":"idle",R||I){let O=R?Kr(y,R):Math.atan2(I.x,I.z),q=v*1.3*(N?4.72:2.54)*(100+Ni(y,"speed",n))/105;if(y.yaw=O,R&&$t(y,R)<=q)y.x=R.x,y.z=R.z,y.path.shift();else{let z=R&&$t(y,R);ph(y,Math.sin(O)*q,Math.cos(O)*q),R&&$t(y,R)>=z-1e-6&&(y.path=$r(y,y.path.at(-1)))}!y.running&&!y.task&&$t(y,fn[y.area])<1.32&&(f(y),y.running=!1,y.selected=null,y.area=1-y.area,y.x=0,y.z=y.area?81:23,u(y,n.maps[y.area].name)),y.walk+=v,y.pose=N?"run":"walk"}}if(!e)for(let y of a)y.time=Math.max(0,y.time-v);for(let y of o){if(y.dead){y.dead=Math.max(0,y.dead-v),y.dead||Object.assign(y,{x:y.homeX,z:y.homeZ,hp:y.max,hit:0,target:null,walking:!1,roam:null,pause:1});continue}y.cool=Math.max(0,y.cool-v),y.hit=Math.max(0,y.hit-v);let R=r.get(y.target),I={x:y.homeX,z:y.homeZ},N=n.monsters[y.type];if((!R||!(it=>!it.area&&!it.dead&&!Gn(it)&&Di(it)===N.zone&&$t(it,I)<8.5)(R))&&(R=null,y.target=null),y.walking=!1,R)y.roam=null;else{if(e)continue;if(y.pause-=v,!y.roam&&y.pause<=0){let it=jr(0,Math.PI*2),ut=jr(1,3.3),ft={x:I.x+Math.sin(it)*ut,z:I.z+Math.cos(it)*ut};!Gn(ft)&&Di(ft)===N.zone&&hi(ft.x,ft.z)?y.roam=ft:y.pause=.7}if(!y.roam)continue}let q=R??y.roam,z=$t(y,q);if(z>(R?1.41:.14)){y.yaw=Kr(y,q);let it=Math.min(z,v*(R?1.09+N.zone*.19+y.elite*.31:.72+.07*(y.species%4))),ut=y.x,ft=y.z;ph(y,Math.sin(y.yaw)*it,Math.cos(y.yaw)*it),(Gn(y)||Di(y)!==N.zone)&&(y.x=ut,y.z=ft),y.walking=$t(y,q)<z-1e-4,y.walking||(y.roam=null,y.pause=1)}else if(!R)y.roam=null,y.pause=jr(1,4);else if(y.cool<=0){y.cool=1.61,y.yaw=Kr(y,R);let it=Math.max(1,Math.round(N.attack*fd(N,i))+4-Ni(R,"def",n)-R.ward);R.hp=Math.max(0,R.hp-it),R.hit=.245,R.retaliate=y.id,u(R,"\u2212"+it,"hurt"),R.hp<=0&&(f(R),R.dead=3,R.selected=null,R.pose="death")}}}function T(){return{sky:i,players:[...r.values()].map(tv),enemies:o.map(({contributors:v,homeX:y,homeZ:R,pause:I,roam:N,...O})=>O),nodes:a,events:c.splice(0)}}return{add:d,players:r,enemies:o,nodes:a,events:c,step:w,input:L,snapshot:T}}function*ev(n,t=At,e=Date.now()){if(!n.offlineSince||!n.config?.idle)return;let i=Math.min(21600,Math.max(0,Math.floor((e-n.offlineSince)/1e3))),s=n.offlineSince;if(n.offlineSince=0,!i)return;let r=Ph(t,()=>s,!0),o=r.add("idle",n);r.input(o,{cmd:"auto",on:!0});let a=o.kills,c=0,d=0;for(let u=0;o.running&&u<i*4;u++){u%480===479&&(yield),s+=250,r.step(.25);for(let h of r.events)h.kind==="xp"&&(c+=parseInt(h.text)),h.kind==="skillxp"&&(d+=parseInt(h.text));r.events.length=0}return Object.assign(n,Ih(o)),{seconds:i,kills:o.kills-a,xp:c,skill:d}}function Sd(...n){let t=ev(...n),e;do e=t.next();while(!e.done);return e.value}var wd=n=>"Offline Idle \u2022 "+Math.floor(n.seconds/60)+" \u0E19\u0E32\u0E17\u0E35 \u2022 "+n.kills+" \u0E15\u0E31\u0E27 \u2022 +"+n.xp+" EXP \u2022 +"+n.skill+" Skill EXP";var Ie=(n,t)=>{try{return JSON.parse(localStorage.getItem("reo."+n))??t}catch{return t}},Un=(n,t)=>{try{localStorage.setItem("reo."+n,JSON.stringify(t))}catch{}};function Td(n){let t,e,i,s=Ie("guest",null),r=0,o=0,a=0,c="";try{s=sessionStorage.getItem("reo.tab")||s}catch{}let d=location.protocol==="file:"||location.search.includes("solo"),u={state:null,id:null,mode:"connecting",wallet:null,send:h,tick:x};function h(p){t?t.input(i,p):e?.readyState===1&&e.send(JSON.stringify(p))}function f(p){if(p.patch){let M=u.state;M.sky=p.sky;for(let b of["players","enemies","nodes"])for(let _ of p[b]){let S=M[b].findIndex(E=>E.id===_.id);S<0?M[b].push(_):M[b][S]=_}M.players=M.players.filter(b=>p.online.includes(b.id))}else u.state=p;for(let M of p.events)n(M)}function l(){if(!t)return;let p=Ih(i),M=JSON.stringify(p);c!==M&&Un("solo",p),c=M}function m(){t=Ph(),u.id="solo";let p=Ie("solo",{}),M=Sd(p);u.wallet=i=t.add(u.id,p),l(),u.mode="solo",f(t.snapshot()),M&&t.events.push({id:i.id,kind:"loot",x:0,z:0,text:wd(M)}),addEventListener("pagehide",()=>{i.config.idle&&(i.offlineSince=Date.now()),l()}),addEventListener("pageshow",()=>{i.offlineSince=0})}function g(){e=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/world"),e.onopen=()=>h({cmd:"join",token:s}),e.onmessage=({data:p})=>{let M=JSON.parse(p);if(M.id){ed(M.catalog),u.wallet=M.wallet,u.id=M.id,u.mode="online",(!s||!Ie("guest",null)||s===M.token&&Ie("guest",null)===s)&&Un("guest",M.token);try{sessionStorage.setItem("reo.tab",M.token)}catch{}s=M.token,r=0}else f(M)},e.onclose=()=>{if(!u.state&&++r>=2){m();return}u.mode="reconnecting",o=performance.now()+1500}}function x(p){if(t){for(a+=p;a>=1/60;)t.step(1/60),a-=1/60;f(t.snapshot()),l()}else o&&performance.now()>o&&(o=0,g())}return d?m():g(),u}function Ed(n){let t='<svg xmlns="http://www.w3.org/2000/svg" width="38" height="40" viewBox="0 0 38 40"><g stroke-linecap="round" stroke-linejoin="round" stroke="#392f52" stroke-width="1.85" fill="#fffdf2">'+n+"</g></svg>";return'url("data:image/svg+xml,'+encodeURIComponent(t)+'") 7 3, pointer'}var nv=["M13 32C9 28 1 19 4 16Q6 13 12 20L4 6C2 1 8 0 10 4L17 15Q17 10 22 12L24 15Q26 11 30 15L32 18Q36 17 36 23Q35 30 29 34Z","M11 31 3 22Q0 16 5 16L10 20 5 7Q4 2 9 3Q11 3 15 14L14 6Q15 1 19 4L21 15 23 8Q26 4 29 9L28 17Q32 11 35 15L33 25 28 33Z","M12 32 5 24Q0 17 6 15L8 11Q11 6 16 10Q19 5 24 10Q31 8 32 15Q37 17 34 24L28 33Z"],Lh=nv.map(n=>Ed('<path d="'+n+'"/><path fill="none" stroke="#9289af" d="m16 21 3 5m2-7 3 5m2-7 3 5"/><rect x="11" y="30" width="20" height="7" rx="3.5" fill="#ffc376"/>')),iv=Ed('<path d="M5 2 15 6 30 24 23 29 7 12Z" fill="#9bedff"/><path d="m10 8 14 15" stroke="white"/><path fill="#9369be" d="m24 27 4-3 8 10-4 3Z"/><path fill="#ffca6d" d="m17 28 13-12 4 4-14 12Z"/><circle cx="26" cy="24" r="3" fill="#f07e6b"/>');function Ad(n){document.documentElement.style.setProperty("--hand",Lh[0]);let t="";return(e,i)=>{let s=e==="loot"?Lh[[0,1,2,1][Math.floor(i/155)%4]]:e==="enemy"?iv:e==="rotate"?"grabbing":Lh[0];t!==s&&(n.style.cursor=t=s)}}var Cd=new Path2D("M0 -1.14 L.34 -.38 1.1 -.33 .55 .19 .69 .94 0 .59 -.69 .94 -.55 .19 -1.1 -.33 -.34 -.38Z"),Rd=new Path2D("M0 1.36 L-.96 -.96 0 -.58 .96 -.96Z"),sv=mh.map(n=>{let t=new Path2D;for(let[e,i]of n)t.lineTo(e,i);return t}),Dh=new Path2D;for(let n=-37;n<=37;n+=.25)Dh.lineTo(n,_e(n));var Na=new Path2D(Dh);Na.lineTo(37,29);Na.lineTo(-37,29);Na.closePath();function Fa(n,t,e,i=0,s=!1){let r=n.width,o=n.height,a=n.getContext("2d"),c=e.area?s?r/34:r/27:s?Math.min(r/76,o/88):r/27,d=s?0:e.x,u=s?e.area?88:-13:e.z,h=(l,m,g,x)=>{a.fillStyle=x,a.beginPath(),a.arc(l,m,g,0,Math.PI*2),a.fill()};if(a.setTransform(1,0,0,1,0,0),a.fillStyle="#383150",a.fillRect(0,0,r,o),a.save(),a.translate(r/2,o/2),a.scale(c,c),a.rotate(i),a.translate(-d,-u),e.area){a.fillStyle="#89afb1",a.fillRect(-14,75,28,26),a.fillStyle="#d4bdad",a.fillRect(-2,75,4,26),a.fillRect(-14,86,28,4);for(let[l,m]of qr)h(l,m,2.4,"#4a4266"),h(l,m,2,"#eb9a70")}else{a.save(),a.beginPath(),a.rect(fi.left,fi.top,fi.right-fi.left,fi.bottom-fi.top),a.clip(),a.fillStyle="#778294",a.fillRect(-36,-55,72,84),a.fillStyle="#76658c",a.fillRect(-36,-55,72,27),a.fillStyle="#689595",a.fill(Na),a.fillStyle="#bdfbd331",a.fillRect(-10.4,-6,20.8,14),a.lineJoin="round",a.lineCap="round",a.strokeStyle="#d6c3b7",a.lineWidth=1.18;for(let l of sv)a.stroke(l);a.strokeStyle="#326481",a.lineWidth=2.85,a.stroke(Dh);for(let l of vn)a.fillStyle="#edd6ac",a.fillRect(l-1.38,_e(l)-2.03,2.76,4.06);for(let[l,m,g]of ui)h(l,m,g*1.19,"#353d626e"),h(l-.18,m-.29,g*.86,"#acc6cc5e");if(h(ae.x,ae.z,1.71,"#fff8e7"),h(ae.x,ae.z,1.41,"#db7658"),a.fillStyle="white",a.fillRect(ae.x-.94,ae.z-.26,1.88,.52),a.fillRect(ae.x-.26,ae.z-.94,.52,1.88),a.restore(),s){a.font="600 2.48px Fredoka",a.textAlign="center",a.lineWidth=.69,a.strokeStyle="#4b435c",a.fillStyle="#fff5df";for(let[l,m]of[11,-8.2,-30].entries()){let g=At.zones[l].name;a.strokeText(g,-7,m),a.fillText(g,-7,m)}}for(let l of t.nodes)l.time||(a.save(),a.translate(l.x,l.z),a.rotate(.785),a.fillStyle="#314364",a.fillRect(-.62,-.62,1.24,1.24),a.fillStyle="#8bfaff",a.fillRect(-.44,-.44,.88,.88),a.restore());for(let l of t.enemies)l.hp&&(l.elite?(a.save(),a.translate(l.x,l.z),a.fillStyle="#ffc554",a.strokeStyle="#553451",a.lineWidth=.32,a.stroke(Cd),a.fill(Cd),a.restore()):(h(l.x,l.z,.538,"#fff3d9"),h(l.x,l.z,.414,"#d94354")))}let f=fn[e.area];if(h(f.x,f.z,1.35,"#49326c"),h(f.x,f.z,.96,"#83fffd"),s){a.font="600 1.55px Fredoka",a.textAlign="center",a.lineWidth=.37,a.strokeStyle="#302847",a.fillStyle="#e4ffff";let l="\u2726 "+At.maps[1-e.area].name;a.strokeText(l,0,f.z-1.7),a.fillText(l,0,f.z-1.7)}for(let l of t.players)e.area===l.area&&e.id!==l.id&&h(l.x,l.z,.58,"white");a.translate(e.x,e.z),a.rotate(-e.yaw),a.strokeStyle="white",a.lineWidth=.35,a.fillStyle="#272644",a.stroke(Rd),a.fill(Rd),a.restore()}var rv=["orbit-shell","halo-relay","echo-visor","thermal-collar","pioneer-vest","pulse-reader","prism-cell","drift-cargo","trek-boots","link-gloves","field-band","aether-ring","rare-earth-stone","elite-core","shard-knife","dusk-saber","orbit-guard"];function Id(n){return`<span class="fieldIcon gear-art" style="background-position:${n%3*50}% ${n>=3?100:0}%"></span>`}function Oa(n){return n>=3?Id(n):`<img class="tablet-icon" src="public/tablet-${["star-punch","nova-pulse","regen"][n]}.png" alt="" draggable="false">`}function Ba(n){return n>=17?Id(n-17):`<img class="gear-art" src="./public/item-${rv[n]}.png" alt="" draggable="false">`}function cr(n){let t=n?"r":"l";return`<svg viewBox="0 0 250 480" style="overflow:visible" class="grip ${n?"east":"west"}" aria-hidden="true">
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
  </svg>`}var Ae=n=>document.getElementById(n),ov=["1234567890","QWERTYUIOP[","ASDFGHJKL;'"],av=n=>({"[":"BracketLeft",";":"Semicolon","'":"Quote"})[n]??(/\d/.test(n)?"Digit":"Key")+n,lr=n=>n>=17?Ba(n):Oa(n),hr=n=>(n>=17?At.items:At.skills)[n].name;function Ld(n,t,e){let i=Ie("bindings",{1:1,2:2,3:0,4:5,5:3,6:4,7:17,8:18,9:19}),s=Ie("rows",1),r=Ae("keys"),o=Ae("assign"),a=new Map;function c(l){let m=i[l],g=n();return m==null||!g?!1:(m>=17||["hp","sp","buff"].includes(At.skills[m].role)?t({cmd:"use",id:m,item:m>=17}):t({cmd:"attack",id:g.selected??void 0,skill:m}),!0)}function d(l){o.hidden=!1,o.replaceChildren();let m=document.createElement("strong");m.textContent="\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07 \u2022 "+l,o.append(m);for(let g of[...At.skills.map(x=>x.id),...ms,null]){let x=document.createElement("button");g!==null&&(x.innerHTML=lr(g)),x.append(g===null?"\u0E25\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07":hr(g)),x.onclick=()=>{i[l]=g,Un("bindings",i),o.hidden=!0,u()},o.append(x)}}function u(){r.replaceChildren(),a.clear();for(let m of ov.slice(0,s).reverse())for(let g of m){let x=i[g],p=document.createElement("button");p.className="slot",p.dataset.key=g,p.title=x==null?"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 \u2022 "+g:hr(x)+" \u2022 "+g+" \u2022 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19",p.setAttribute("aria-label",p.title),p.innerHTML="<kbd>"+g+"</kbd>"+(x==null?"\uFF0B":lr(x))+'<span class="cool"></span><small></small>',p.onclick=()=>{c(g)||d(g)},p.oncontextmenu=M=>{M.preventDefault(),d(g)},a.set(av(g),p),r.append(p)}let l=document.createElement("button");l.id="rows",l.innerHTML="TAB<br>"+(s===3?"ALL":s+"/3"),l.onclick=()=>{s=s%3+1,Un("rows",s),u()},r.append(l),document.documentElement.style.setProperty("--rows",s)}u(),addEventListener("pointerdown",l=>{o.contains(l.target)||(o.hidden=!0)}),Ae("autoPrefs").onclick=e,Ae("auto").onclick=()=>t({cmd:"auto",on:!n().running});function h(l){Ae("auto").setAttribute("aria-pressed",l.running),Ae("auto").firstElementChild.textContent=l.running?"\u2161":"\u25B6";for(let m of a.values()){let g=i[m.dataset.key];if(g==null)continue;let x=g>=17?l.itemCD[g]:l.cd[g],p=x>.02?String(Math.ceil(x)):"",M=m.querySelector(".cool");M.textContent!==p&&(M.textContent=p),m.classList.toggle("empty",g>=17?!l.stock[g]:l.energy<At.skills[g].cost),g>=17&&(m.lastElementChild.textContent=l.stock[g])}}function f(l){let m=a.get(l.code);return!m||i[m.dataset.key]==null?!1:(l.repeat||m.click(),!0)}return{update:h,press:f}}var Pd={world:"\u0E42\u0E25\u0E01",area:"\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48",party:"\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49",guild:"\u0E01\u0E34\u0E25",log:"\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19"},ka={announcement:"\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28",system:"\u0E23\u0E30\u0E1A\u0E1A",gm:"GM"};function Dd(n,t,e){let i=[],s=Ae("messages"),r=Ae("chatBox"),o=Ae("message"),a="area",c="";function d(){s.replaceChildren();for(let l of i){if(!ka[l.channel]&&l.channel!==a||l.channel==="area"&&l.area!==t()?.area)continue;let m=document.createElement("div"),g=document.createElement("b");g.textContent=ka[l.channel]??l.name??"",m.append(g,(g.textContent?"  ":"")+l.text),m.className=l.channel,s.append(m)}s.childElementCount||(s.textContent=a==="log"?"EXP \u0E41\u0E25\u0E30\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E17\u0E35\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E30\u0E41\u0E2A\u0E14\u0E07\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48":n.mode==="solo"?"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21"),s.scrollTop=s.scrollHeight}function u(){let l=t();if(!l)return;let m=Object.keys(Pd).filter(g=>!["party","guild"].includes(g)||l[g]);m.includes(a)||(a="area"),Ae("channels").replaceChildren();for(let g of m){let x=document.createElement("button");x.textContent=Pd[g],x.dataset.channel=g,x.setAttribute("aria-pressed",g===a),x.onclick=()=>{a=g,u(),a!=="log"&&o.focus()},Ae("channels").append(x)}Ae("sendChat").hidden=a==="log",d(),h()}function h(){if(r.hidden||!t())return;let l=t(),m=[l.party,l.guild,l.area].join(":");if(c!==m){c=m,u();return}let g=a==="world"?Math.max(0,Math.ceil((l.worldUntil-Date.now())/1e3)):0;o.disabled=Ae("sendChat").lastElementChild.disabled=!!g,o.placeholder=g?"\u0E15\u0E30\u0E42\u0E01\u0E19\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 "+Math.floor(g/60)+":"+String(g%60).padStart(2,"0"):a==="world"?"\u0E15\u0E30\u0E42\u0E01\u0E19\u0E17\u0E31\u0E48\u0E27\u0E42\u0E25\u0E01 \u2022 \u0E17\u0E38\u0E01 5 \u0E19\u0E32\u0E17\u0E35":"\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u2026"}Ae("chat").onclick=()=>{r.hidden=!r.hidden,Ae("chat").setAttribute("aria-expanded",!r.hidden),Ae("chat").classList.remove("unread"),r.hidden?o.blur():(dispatchEvent(new Event("stopmovement")),u(),a!=="log"&&o.focus())},o.onkeydown=l=>{l.key==="Escape"&&Ae("chat").click(),l.stopPropagation()},Ae("sendChat").onsubmit=l=>{l.preventDefault();let m=o.value.trim();m&&n.send({cmd:"say",channel:a,text:m}),o.value=""};function f(l){l.kind!=="chat"&&(l={channel:l.kind==="info"?"system":"log",text:l.text}),i.push(l),i.length>240&&i.shift(),r.hidden&&l.channel!=="log"&&Ae("chat").classList.add("unread"),ka[l.channel]&&l.kind==="chat"&&e(ka[l.channel]+" \u2022 "+l.text),r.hidden||d()}return{line:f,update:h}}var za=n=>document.getElementById(n),ur=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Uh=(n,t,e)=>`<button class="toggle" data-toggle="${n}" aria-pressed="${e}">${t}<b>${e?"ON":"OFF"}</b></button>`,cv=(n,t)=>`<button class="pick" data-pick="${n}">${t==null?"\uFF0B \u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19":lr(t)+ur(hr(t))}</button>`;function Ud(n,t,e,i,s){let r=n?["\u0E2A\u0E35\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C","\u0E02\u0E2D\u0E07\u0E15\u0E01\u0E41\u0E15\u0E48\u0E07","\u0E2D\u0E31\u0E1B\u0E40\u0E01\u0E23\u0E14"]:["Basic Setup","Monster Target","Recovery","VIP"],o=n?"My Tent":"Auto Setting",a=Jr(e().config);i("tablet",o,`
    ${cr(!1)}${cr(!0)}
    <div class="case"><div class="screen app">
      <header><h2>${Re(n?"sit":"settings")}${o}</h2>
      <nav>${r.map((S,E)=>`<button data-page="${E}">${S}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${Re("close")}</button></header>
      <section id="appPage"></section>
      <section id="register" hidden></section>
    </div></div>`),za("panel").dataset.theme=Ie("tabletTheme",0),za("sleep").onclick=s,t.send({cmd:"tablet",open:!0});let c=0,d=e().tent,u=za("appPage"),h=za("register"),f=()=>{t.send({cmd:"config",config:a}),b()};function l(S){let[E,C]=S.split("-"),L=La(E);h.hidden=!1,h.innerHTML=`<div><div class="row"><h3>\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19</h3><button aria-label="\u0E1B\u0E34\u0E14">${Re("close")}</button></div>
      ${L.map(w=>`<button class="pick" data-id="${w}">${lr(w)}${ur(hr(w))}${w>=17?" \xD7 "+e().stock[w]:""}</button>`).join("")}
      <button class="sub" data-id="">\u0E25\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07</button></div>`,h.onclick=w=>{let T=w.target.closest("button");if(!T&&w.target!==h||(h.hidden=!0,!T?.hasAttribute("data-id")))return;let v=T.dataset.id===""?null:+T.dataset.id;C===void 0?a.recovery[E].id=v:a[E][+C]=v,f()}}function m(){return c?`<div class="preview"><h3>${r[c]}</h3><p>\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07 \u2022 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</p>
      <div class="row">${(c===1?["\u0E42\u0E04\u0E21\u0E44\u0E1F","\u0E1E\u0E23\u0E21","\u0E18\u0E07\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E17\u0E35\u0E21"]:["\u0E40\u0E15\u0E35\u0E22\u0E07\u0E1E\u0E31\u0E01","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1C\u0E25\u0E34\u0E15 SP","\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07"]).map(S=>'<button disabled class="sub">'+S+"</button>").join("")}</div></div>`:`<div class="preview"><div class="tentView" style="--fabric:${d?gs[d]:"#ffe3be"}">${Re("sit")}</div>
      <h3>\u0E2A\u0E35\u0E1C\u0E49\u0E32\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C</h3><p>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2A\u0E35\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</p>
      <div class="colors">${gs.map((S,E)=>`<button data-color="${E}" aria-label="\u0E2A\u0E35\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C ${E+1}" style="background:${E?S:"#ffe3be"}" aria-pressed="${d===E}"></button>`).join("")}</div></div>`}function g(){let S=(E,C)=>`<section><h3>${C}</h3><div class="registerRow">${a[E].map((L,w)=>`<button class="slot" data-pick="${E}-${w}" title="${L===null?C+" "+(w+1):ur(hr(L))}"><kbd>${w+1}</kbd>${L===null?"\uFF0B":lr(L)}</button>`).join("")}</div></section>`;return`<div class="row"><h3>\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E01\u0E32\u0E23\u0E15\u0E48\u0E2D\u0E2A\u0E39\u0E49</h3><button class="main" id="mode">${ud[a.mode]} \u21BB</button></div>
    ${S("active","Active Skills")}${S("buff","Buff Skills")}${S("item","Item Buff")}
    <p>\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 \u2022 \u0E27\u0E19\u0E08\u0E32\u0E01\u0E0B\u0E49\u0E32\u0E22\u0E44\u0E1B\u0E02\u0E27\u0E32 \u0E02\u0E49\u0E32\u0E21\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E22\u0E31\u0E07\u0E15\u0E34\u0E14\u0E04\u0E39\u0E25\u0E14\u0E32\u0E27\u0E19\u0E4C \u0E41\u0E25\u0E30\u0E15\u0E48\u0E2D\u0E1A\u0E31\u0E1F\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32</p>`}function x(){let S=new Set(t.state.enemies.map(C=>C.type)),E=e().area?[]:At.monsters.filter(C=>S.has(C.id));return`<div class="choices">${["\u0E2A\u0E39\u0E49\u0E21\u0E2D\u0E19\u0E17\u0E38\u0E01\u0E15\u0E31\u0E27\u0E43\u0E19\u0E41\u0E21\u0E1E","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E21\u0E2D\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E39\u0E49"].map((C,L)=>`<button data-all="${1-L}" aria-pressed="${a.all===!L}">${C}</button>`).join("")}</div>
      ${Uh("counter","\u0E2A\u0E39\u0E49\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E42\u0E14\u0E19\u0E15\u0E35",a.counter)}
      <h3>${ur(At.maps[e().area].name)}</h3>
      <div class="mobList">${E.map(C=>`<button data-type="${C.id}" aria-pressed="${a.all||a.targets.includes(C.id)}">${C.elite?"\u2605 ":""}${ur(C.name)}<small>Lv. ${C.level} \xB7 ${C.nocturnal?"\u263E":"\u2600"}</small></button>`).join("")||"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E21\u0E2D\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07"}</div>`}function p(){return Zr.map((S,E)=>{let{id:C,at:L}=a.recovery[S];return`${E%2?"":"<h3>"+(E?"SP":"HP")+"</h3>"}<div class="recover"><b>${E%2?"\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21":"\u0E2A\u0E01\u0E34\u0E25"}</b>${cv(S,C)}
      <input type="range" data-at="${S}" min="1" max="100" value="${L}" aria-label="${S}"><output>\u2264 ${L}%</output></div>`}).join("")}function M(){let S=Object.entries(e().vault);return`${Uh("idle","Offline Idle",a.idle)}
      <p>\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22 \u0E04\u0E33\u0E19\u0E27\u0E13\u0E1C\u0E25 Auto \u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 6 \u0E0A\u0E31\u0E48\u0E27\u0E42\u0E21\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21</p>
      ${Uh("storage","Auto storage",a.storage)}
      <p>\u0E2A\u0E48\u0E07\u0E02\u0E2D\u0E07\u0E14\u0E23\u0E2D\u0E1B\u0E08\u0E32\u0E01\u0E21\u0E2D\u0E19\u0E40\u0E02\u0E49\u0E32\u0E04\u0E25\u0E31\u0E07\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E16\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E43\u0E0A\u0E49\u0E2B\u0E23\u0E37\u0E2D\u0E2A\u0E48\u0E07\u0E40\u0E04\u0E27\u0E2A</p>
      <h3>\u0E04\u0E25\u0E31\u0E07\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25</h3><div class="mobList">${S.map(([E,C])=>`<button data-withdraw="${E}">\u0E16\u0E2D\u0E19 ${ur(At.items[E].name)} \xD7 ${C}</button>`).join("")||"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21"}</div>`}function b(){document.querySelectorAll("[data-page]").forEach(S=>S.setAttribute("aria-pressed",+S.dataset.page===c)),u.innerHTML=n?m():[g,x,p,M][c]()}for(let S of document.querySelectorAll("[data-page]"))S.onclick=()=>{c=+S.dataset.page,u.scrollTop=0,b()};u.onclick=S=>{let E=S.target.closest("button");if(!E)return;let C=E.dataset;if(C.color!==void 0){d=+C.color,t.send({cmd:"tent",id:d}),b();return}if(C.withdraw!==void 0){t.send({cmd:"withdraw",id:+C.withdraw}),E.disabled=!0;return}if(C.pick)return l(C.pick);if(C.toggle)a[C.toggle]=!a[C.toggle];else if(C.all!==void 0)a.all=!!+C.all;else if(C.type!==void 0){let L=+C.type;a.all?(a.all=!1,a.targets=[L]):a.targets.includes(L)?a.targets=a.targets.filter(w=>w!==L):a.targets.push(L)}else if(E.id==="mode")a.mode=(a.mode+1)%3;else return;f()},u.oninput=S=>{if(!S.target.dataset.at)return;let E=+S.target.value;a.recovery[S.target.dataset.at].at=E,S.target.nextElementSibling.textContent="\u2264 "+E+"%"},u.onchange=()=>t.send({cmd:"config",config:a}),b();let _=JSON.stringify(e().vault);return()=>{if(c!==3)return;let S=JSON.stringify(e().vault);S!==_&&(_=S,b())}}var Ye=n=>document.getElementById(n),pi=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),lv=["\u0E42\u0E14\u0E21\u0E43\u0E2A\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2D\u0E2D\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E40\u0E02\u0E15\u0E2A\u0E1B\u0E2D\u0E23\u0E4C","\u0E2A\u0E48\u0E07\u0E15\u0E48\u0E2D\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07 Nova Pulse","\u0E40\u0E25\u0E19\u0E2A\u0E4C\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E17\u0E35\u0E48\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E23\u0E31\u0E01\u0E29\u0E32\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E02\u0E49\u0E32\u0E21\u0E40\u0E02\u0E15\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1A\u0E38\u0E41\u0E1C\u0E48\u0E19\u0E23\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E15\u0E31\u0E27\u0E25\u0E39\u0E01\u0E40\u0E23\u0E37\u0E2D \u0E0A\u0E48\u0E27\u0E22\u0E02\u0E22\u0E32\u0E22\u0E1E\u0E25\u0E31\u0E07 Nova Pulse","\u0E1A\u0E23\u0E23\u0E08\u0E38\u0E1C\u0E25\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E23\u0E30\u0E1A\u0E1A\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 Regen","\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32\u0E14\u0E49\u0E32\u0E19\u0E02\u0E49\u0E32\u0E07\u0E41\u0E25\u0E30\u0E2A\u0E19\u0E31\u0E1A\u0E40\u0E02\u0E48\u0E32\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E44\u0E01\u0E25","\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27\u0E43\u0E19\u0E01\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E41\u0E25\u0E30\u0E27\u0E34\u0E48\u0E07","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19","\u0E1B\u0E23\u0E31\u0E1A\u0E2A\u0E21\u0E14\u0E38\u0E25\u0E01\u0E32\u0E23\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39\u0E14\u0E49\u0E27\u0E22 Regen","\u0E2A\u0E48\u0E07 Elite Core \u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32 Quests \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19","\u0E40\u0E01\u0E47\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E25\u0E38\u0E48\u0E21\u0E1C\u0E25\u0E36\u0E01\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E19\u0E33\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E32\u0E23\u0E01\u0E33\u0E08\u0E31\u0E14 Elite \u0E43\u0E0A\u0E49\u0E2A\u0E48\u0E07\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Dusk Saber \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Shard Knife \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E27\u0E21\u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E21\u0E35\u0E14\u0E2B\u0E23\u0E37\u0E2D\u0E14\u0E32\u0E1A\u0E44\u0E14\u0E49\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E2D\u0E07\u0E41\u0E1A\u0E1A"],hv=["\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14","\u0E02\u0E2D\u0E07\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","Gears","\u0E02\u0E22\u0E30","\u0E02\u0E2D\u0E07\u0E40\u0E04\u0E27\u0E2A"],Nd=["\u0E0A\u0E37\u0E48\u0E2D","\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17","\u0E23\u0E32\u0E04\u0E32","\u0E04\u0E27\u0E32\u0E21\u0E41\u0E23\u0E23\u0E4C"],uv=[120,230,170,80,140,180,135,75,125,115,190,950,20,450,340,550,290],fv=[1,2,2,1,1,2,2,1,2,1,2,4,1,3,2,3,2],Nh=n=>At.items[n].price??uv[n]??0,Fh=n=>At.items[n].rarity??fv[n]??1,Fd=n=>n.slot?2:{usable:1,junk:3,quest:4}[n.category]??4;function Od(n,t,e){let i=null,s=!1,r,o=0,a=0,c="",d=0,u=p=>p>=17?n().stock[p]:p===12?n().stone:p===13?n().cores:Number(n().owned.includes(p)),h=p=>Ba(p);function f(){let p=n();Ye("mounts").innerHTML=Fi.map((M,b)=>{let _=p.gear.find(L=>At.items[L].slot===M),S=_!==void 0,E=M+" \xB7 "+(S?At.items[_].name:"\u0E27\u0E48\u0E32\u0E07"),C=_??(p.job&&b===5?15:p.job&&b===6?16:b);return`<button class="mount ${S?"on":""}" data-slot="${b}" ${S?'data-item="'+_+'"':""} title="${pi(E)}" aria-label="${pi(E)}">${h(C)}</button>`}).join(""),document.querySelectorAll(".mount").forEach(M=>M.onclick=()=>{let b=+M.dataset.slot,_=M.dataset.item??p.owned.find(S=>Oi(S,p.job)&&At.items[S].slot===Fi[b])??(p.job&&b===5?15:p.job&&b===6?16:b);l(Number(_))})}function l(p){Date.now()<o||(i=p,s=!1,g())}function m(){i=null,s=!1}function g(){let p=n(),M=Ye("pageContent"),b=i;if(b!==null){let _=At.items[b],S=p.gear.includes(b),E=u(b),C=p.gear.find(v=>At.items[v].slot===_.slot&&v!==b),L=!E&&_.slot&&b!==11,w=_.slot?Aa[_.stat]+" +"+_.value:"\xD7 "+E,T=b>=17?"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E":b>=14?"Vanguard":b===5||b===6?"Beginner":"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E";M.innerHTML=`<button class="return" id="inventoryBack">${Re("back")} \u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32</button>
      <article class="item-info"><div class="item-figure" ${E?'data-item="'+b+'"':""}>${h(b)}</div>
      <div><small>${_.slot||(b>=17?"Consumable":"Quest item")} \xB7 ${T}</small><h3>${pi(_.name)}</h3>
      <b>${w}</b><p>${pi(_.description)}</p><small>${Nh(b)} Scandium \xB7 ${["","Common","Uncommon","Rare","Epic"][Fh(b)]}</small></div></article>
      <p class="description">${pi(lv[b]||_.description)}${C!==void 0?" \xB7 \u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E08\u0E30\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48 "+pi(At.items[C].name):""}</p>
      ${s?`<div role="alertdialog" aria-label="\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E17\u0E34\u0E49\u0E07" class="discard-box"><b>\u0E17\u0E34\u0E49\u0E07 ${pi(_.name)} 1 \u0E0A\u0E34\u0E49\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48</b>
      <p>\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E08\u0E30\u0E16\u0E39\u0E01\u0E25\u0E1A\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E41\u0E25\u0E30\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32 \u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49</p><div class="row"><button class="sub" id="keep">\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</button><button class="main hot" id="discard">\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E17\u0E34\u0E49\u0E07</button></div></div>`:`<div class="row info-actions">${E?'<button id="askDrop" class="sub">\u0E17\u0E34\u0E49\u0E07\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21</button>':""}
      <button class="main" id="equip" ${L?"disabled":""}>${E&&b>=17?"\u0E43\u0E0A\u0E49\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21":L?"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E43\u0E19\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32":!E||!_.slot?"\u0E14\u0E39\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08":S?"\u0E16\u0E2D\u0E14\u0E2D\u0E2D\u0E01":"\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"}</button></div>`}`,Ye("inventoryBack").onclick=()=>{m(),g()},s?(Ye("keep").onclick=()=>{s=!1,g()},Ye("discard").onclick=()=>{t({cmd:"discard",id:b,confirm:!0}),m(),g()},Ye("keep").focus()):(Ye("askDrop")&&(Ye("askDrop").onclick=()=>{s=!0,g()}),Ye("equip").onclick=()=>E&&b>=17?t({cmd:"use",id:b,item:!0}):E&&_.slot?t({cmd:"gear",id:b,equip:!S}):e(2))}else{let _=(w,T)=>At.items[w].name.localeCompare(At.items[T].name),S=w=>Fd(At.items[w])*100+Fi.indexOf(At.items[w].slot),E=[_,(w,T)=>S(w)-S(T),(w,T)=>Nh(T)-Nh(w),(w,T)=>Fh(T)-Fh(w)],C=[...p.owned.filter(w=>Oi(w,p.job)),12,13,17,18,19].filter(w=>{let T=At.items[w];return u(w)&&(!a||Fd(T)===a)&&(a!==2||!c||T.slot===c)}).sort((w,T)=>E[d](w,T)||_(w,T)),L=w=>{let T=At.items[w],v=p.gear.includes(w);return`<button class="stored ${v?"equipped":""}" data-item="${w}" data-gear="${w}" title="${pi(T.name)}" aria-label="${pi(T.name)}${v?" \u0E2A\u0E27\u0E21\u0E2D\u0E22\u0E39\u0E48":""}">${h(w)}${T.slot?"":"<b>\xD7 "+u(w)+"</b>"}</button>`};M.innerHTML=`<div class="filters">${hv.map((w,T)=>`<button data-filter="${T}" aria-pressed="${a===T}">${w}</button>`).join("")}</div>
        <div class="sortRow">${a===2?`<select id="gearSlot" aria-label="\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"><option value="">\u0E17\u0E38\u0E01\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07</option>${Fi.map(w=>`<option ${c===w?"selected":""}>${w}</option>`).join("")}</select>`:`<small>${C.length} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23</small>`}
        <button id="sortBag">\u0E40\u0E23\u0E35\u0E22\u0E07\u0E15\u0E32\u0E21${Nd[d]}</button></div>
        ${C.length?`<div class="pack">${C.map(L).join("")}</div>`:'<p class="emptyBag">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E43\u0E19\u0E2B\u0E21\u0E27\u0E14\u0E19\u0E35\u0E49</p>'}
        <p>\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 \xB7 \u0E25\u0E32\u0E01\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48</p>`,M.querySelectorAll("[data-item]").forEach(w=>w.onclick=()=>l(+w.dataset.item)),M.querySelectorAll("[data-filter]").forEach(w=>w.onclick=()=>{a=+w.dataset.filter,c="",g()}),Ye("gearSlot")&&(Ye("gearSlot").onchange=w=>{c=w.target.value,g()}),Ye("sortBag").onclick=()=>{d=(d+1)%Nd.length,g()}}Ye("readout").scrollTop=0}function x(){let p=Ye("body");r=null,a=0,c="";let M=Ye("readout");M.addEventListener("click",_=>{Date.now()<o&&_.stopImmediatePropagation()},!0),p.onpointerdown=_=>{if(r||_.button!==0||_.target.closest("select"))return;o=0;let S=_.target.closest("[data-item]"),E=M.contains(_.target);if(!E&&!S)return;let C=S&&!s&&u(+S.dataset.item)?+S.dataset.item:null;_.target.setPointerCapture(_.pointerId),r={x:_.clientX,y:_.clientY,id:C,from:!!S?.hasAttribute("data-slot"),pid:_.pointerId,scroll:E,top:M.scrollTop,el:S}};let b=_=>{if(!r||_.pointerId!==r.pid)return;let S=r;if(r=null,!S.ghost&&!S.panning||(o=Date.now()+210,S.panning)||(S.ghost.remove(),p.classList.remove("dragging"),p.querySelectorAll(".valid,.over").forEach(C=>C.classList.remove("valid","over")),_.type!=="pointerup"))return;let E=document.elementFromPoint(_.clientX,_.clientY);if(E?.closest(".bio")){let C=E.closest("[data-slot]")?.dataset.slot;At.items[S.id].slot&&(C===void 0||Fi[C]===At.items[S.id].slot)&&t({cmd:"gear",id:S.id,equip:!0})}else S.from&&E?.closest("#readout")&&t({cmd:"gear",id:S.id,equip:!1})};p.onpointermove=_=>{if(!r||_.pointerId!==r.pid)return;if(!r.ghost){if(!r.panning&&Math.hypot(_.clientX-r.x,_.clientY-r.y)<8)return;if(r.scroll&&(r.panning||r.id===null||M.scrollHeight>M.clientHeight&&Math.abs(_.clientY-r.y)>Math.abs(_.clientX-r.x))){r.panning=!0,M.setPointerCapture(_.pointerId),M.scrollTop=r.top+r.y-_.clientY;return}if(r.id===null)return;r.el.setPointerCapture(_.pointerId);let E=r.ghost=document.createElement("div");E.className="held-item",E.innerHTML=h(r.id),p.append(E),p.classList.add("dragging"),p.querySelector('[data-slot="'+Fi.indexOf(At.items[r.id].slot)+'"]')?.classList.add("valid")}let S=p.getBoundingClientRect();r.ghost.style.transform="translate("+(_.clientX-S.left-31)+"px,"+(_.clientY-S.top-31)+"px)"},p.onpointercancel=p.onpointerup=b,p.onlostpointercapture=_=>{_.buttons||b(_)}}return{render:g,reset:m,ring:f,bind:x}}var Me=n=>document.getElementById(n),dv=["Inventory","Stats","Quests","Skills"],pv=["Inventory","Stats","Research log","Skills"],Bd=n=>`<img class="tablet-icon" src="public/tablet-${n}.png" alt="" draggable="false">`,Va=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function kd({view:n,client:t,self:e,close:i,navigate:s}){let r=n.options,o=t.send,a=0,c,d=Od(e,o,g),u=()=>{let _=e();Me("career").textContent=er[_.job],Me("owner").textContent=_.name,Me("level").textContent="Lv. "+_.lv;for(let S of["scandium","yttrium"])Me(S).textContent=(t.wallet?.[S]??0).toLocaleString("en-US");Me("mana")&&(Me("mana").textContent=Math.floor(_.energy)+" / "+Mn(_.lv)),Me("life")&&(Me("life").textContent=Math.ceil(_.hp)+" / "+bn(_.lv))};function h(_){let S=e(),E=t.state.enemies.filter(w=>w.hp&&!!w.elite==(_===2)),C=S.lv+(_===2?3:0),L=w=>Math.max(0,w.level-C)*120+Math.hypot(w.x-S.x,w.z-S.z);return E.sort((w,T)=>L(w)-L(T))[0]}function f(){let _=e();Me("pageContent").innerHTML=`<div class="taskList">${At.quests.map(S=>{let E=_[S.field],C=E>=S.goal,L=S.id&&!C?h(S.id):null,w=L?" \xB7 "+Va(At.monsters[L.type].name)+" Lv. "+L.level:"";return`<div class="record"><div class="row"><b>${Va(S.name)}</b><strong>+${S.xp} XP</strong></div>
       <p>${Va(S.objective)} \xB7 ${Math.min(E,S.goal)} / ${S.goal}${w}</p>
       <div class="row"><div class="meter"><i style="width:${Math.min(E/S.goal,1)*100}%"></i></div>
       <button class="main ${C?"hot":""}" ${S.id===0?'id="navigate"':""} data-job="${S.id}">${S.id===0?C?"\u0E44\u0E1B\u0E2A\u0E48\u0E07\u0E17\u0E35\u0E48\u0E10\u0E32\u0E19":"\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19":C?"\u0E23\u0E31\u0E1A\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25":L?S.id===2?"\u0E04\u0E49\u0E19\u0E2B\u0E32 Elite":"\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22":"\u0E23\u0E2D\u0E40\u0E01\u0E34\u0E14\u0E43\u0E2B\u0E21\u0E48"}</button></div></div>`}).join("")}</div><p>\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22\u0E41\u0E25\u0E49\u0E27 ${_.research} \u0E04\u0E23\u0E31\u0E49\u0E07 \xB7 \u0E2A\u0E48\u0E07 Elite Core \u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A Aether Ring</p>`,Me("navigate").onclick=s;for(let S of[1,2])document.querySelector('[data-job="'+S+'"]').onclick=()=>{let E=e(),C=At.quests[S];if(E[C.field]>=C.goal)o({cmd:"claim",id:S});else{let L=h(S);if(!L){p();return}o({cmd:"attack",id:L.id}),i()}}}function l(){let _=e();Me("pageContent").innerHTML=`<div class="row"><b>\u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D</b><strong>${_.sp} \u0E41\u0E15\u0E49\u0E21</strong></div>
      <div class="taskList">${At.skills.map(S=>`<div class="line">
       <div class="ability ability${S.id}">${Oa(S.id)}</div><div><b>${Va(S.name)} \xB7 Lv. ${_.ranks[S.id]} / ${S.max_rank}</b>
        <p>${["\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E1E\u0E25\u0E31\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27","\u0E1F\u0E37\u0E49\u0E19 HP","\u0E1F\u0E37\u0E49\u0E19 SP","DEF 30 \u0E27\u0E34 +","\u0E42\u0E08\u0E21\u0E15\u0E35\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25"][S.id]} ${qn(_,S.id)} \xB7 ${S.cost} SP \xB7 ${S.cooldown} \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35</p></div>
       <button class="main upgrade" ${_.sp<1||_.ranks[S.id]>=S.max_rank?"disabled":""}>${_.ranks[S.id]>=S.max_rank?"MAX":"+1"}</button></div>`).join("")}</div>
      <p>\u0E40\u0E21\u0E37\u0E48\u0E2D Base Level \u0E2B\u0E23\u0E37\u0E2D Skill Level \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E30\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21 \u0E2D\u0E31\u0E1B\u0E2A\u0E01\u0E34\u0E25\u0E44\u0E14\u0E49\u0E08\u0E19\u0E16\u0E36\u0E07\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14</p>`,document.querySelectorAll(".upgrade").forEach((S,E)=>S.onclick=()=>{o({cmd:"up",id:E}),S.disabled=!0})}function m(){let _=e(),S=nd(_),E=(C,L)=>`<div class="line"><span>${C}</span><b>${L}</b></div>`;Me("pageContent").innerHTML=`<h3>Basic Stats</h3>
      <div class="statGrid">${E("HP",'<span id="life"></span>')}${E("SP",'<span id="mana"></span>')}${E("Skill Lv. "+_.skillLevel,_.skillExp+" / "+ps(_.skillLevel))}${E("XP",_.xp+" / "+ar(_.lv))}
      ${E("ATK",S.atk)}${E("DEF",S.def)}${E("SPD",S.speed+"%")}${E("Skill Points",_.sp)}</div>
      <h3>Stats Info</h3><p>\u0E04\u0E48\u0E32\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19\u0E23\u0E27\u0E21\u0E40\u0E25\u0E40\u0E27\u0E25\u0E41\u0E25\u0E30\u0E2A\u0E01\u0E34\u0E25 + \u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E08\u0E32\u0E01\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C</p>
      ${Object.entries(Aa).map(([C,L])=>{let w={atk:S.atk,def:S.def,speed:S.speed,pulse:qn(_,1),heal:qn(_,2)}[C],T=Ni(_,C);return E(L,w-T+" + "+T+" = "+w)}).join("")}`,u()}function g(_){d.reset(),a=_,r.pose="idle",r.elevation=0,Me("sectionTitle").textContent=pv[_],document.querySelectorAll("[data-tab]").forEach(S=>S.setAttribute("aria-pressed",Number(S.dataset.tab)===_)),Me("mounts").hidden=_!==0,Me("pageContent").className="tab"+_,Me("readout").scrollTop=0,p()}let x=_=>[..._.gear,"/",_.sp,..._.ranks,_.lv,_.xp,_.stone,_.cores,_.kills,_.research,_.owned.length,_.job,_.ward,_.boost,...Object.values(_.stock),a===2?t.state.enemies.filter(S=>S.hp).length:0].join(":");function p(){c=x(e()),d.ring(),[d.render,m,f,l][a]()}function M(){Me("owner")&&(u(),x(e())!==c&&p())}function b(_=0){Me("panel").dataset.theme=Ie("tabletTheme",0),Me("body").innerHTML=`
    ${cr(!1)}${cr(!0)}
    <div class="case"><div class="screen">
      <header><h2><img src="public/reo.svg" alt="">My Tablet</h2>
      <nav>${dv.map((S,E)=>`<button data-tab="${E}">${Bd(S.toLowerCase())}${S}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${Re("close")}</button></header>
      <div class="readings">
        <section class="bio">
          <div class="pilot"><div class="row"><strong id="owner"></strong><b id="level"></b></div><span id="career"></span></div>
          <div class="studio"><canvas id="studio" width="530" height="780"></canvas>
          <div id="mounts"></div></div>
        </section>
        <section id="readout"><div class="readout-title row"><h3 id="sectionTitle"></h3><div id="wallet">${["Scandium","Yttrium"].map(S=>`<div title="${S}">${Bd(S.toLowerCase())}<span>${S}</span><b id="${S.toLowerCase()}"></b></div>`).join("")}</div></div>
        <div id="pageContent"></div></section>
      </div>
    </div></div>`,d.bind(),r.angle=0,r.studio=!0,o({cmd:"tablet",open:!0}),Me("sleep").onclick=i,document.querySelectorAll("[data-tab]").forEach(S=>S.onclick=()=>g(Number(S.dataset.tab))),u(),g(_)}return{open:b,update:M}}var mt=n=>document.getElementById(n);function zd(n,t,e,i,s,r){let o=mt("panel"),a=mt("body"),c=n.options,d=Dd(t,e,i),u=t.send,h="",f;function l(y=!1){f=Ud(y,t,e,g,m)}function m(){if(h!=="tablet"||matchMedia("(prefers-reduced-motion: reduce)").matches)return o.close();o.classList.contains("lowering")||(o.classList.add("lowering"),Promise.allSettled(o.getAnimations().map(y=>y.finished)).then(()=>o.close()))}o.oncancel=y=>{y.preventDefault(),m()};function g(y,R,I){a.onpointerdown=a.onpointermove=a.onpointerup=a.onpointercancel=a.onlostpointercapture=null,h=y,o.className=y,o.querySelector("h2").textContent=R,a.innerHTML=I,o.open||o.showModal(),window.dispatchEvent(new Event("stopmovement"))}mt("close").onclick=m,o.onclose=()=>{h==="tablet"&&u({cmd:"tablet",open:!1}),c.studio=!1,h="",f=null,a.innerHTML=""},o.onclick=y=>{let R=o.getBoundingClientRect();(y.clientX<R.left||y.clientX>R.right||y.clientY<R.top||y.clientY>R.bottom)&&m()};function x(){let y=e();if(y.stone>=At.quests[0].goal)u({cmd:"lab"});else{let R=t.state.nodes.filter(I=>I.time<=0).sort((I,N)=>$t(I,y)-$t(N,y))[0];R?u({cmd:"collect",id:R.id}):i("\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E15\u0E31\u0E27\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}m()}let p=kd({view:n,client:t,self:e,close:m,navigate:x});function M(y){g("tablet","My Tablet",""),p.open(y)}let b=()=>M(0),_=b,S=()=>M(2),E=()=>M(3);function C(){let y=e().area;g("mapPanel",At.maps[y].name,`
      <canvas id="largeMap" width="760" height="880"></canvas>
      <p>\u0E41\u0E15\u0E30\u0E1A\u0E19\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19 \u0E27\u0E07\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E04\u0E37\u0E2D\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E01\u0E31\u0E1A\u0E10\u0E32\u0E19</p>
      <button class="main" id="home">\u0E01\u0E25\u0E31\u0E1A Gadolinium Base</button>`),mt("home").onclick=()=>{u({cmd:"home"}),m()},mt("largeMap").onclick=R=>{let I=R.target.getBoundingClientRect(),N=Math.min(I.width/760,I.height/880)*(y?760/34:10),O=(R.clientX-I.left-I.width/2)/N,q=(R.clientY-I.top-I.height/2)/N+(y?88:-13),z=fn[y],it=$t({x:O,z:q},z)<2.6?z:{x:O,z:q};u({cmd:"go",...it}),n.markerAt(it),m()}}function L(){let y=e(),R=(I,N)=>N.map((O,q)=>`<button class="swatch ${y[I]===q?"current":""}" data-field="${I}" data-choice="${q}" style="background:${O}" aria-label="${I} ${q+1}"></button>`).join("");mt("appearance").innerHTML=`<div class="col">
      <div class="row"><input id="name" maxlength="14" aria-label="\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19"><button id="rename" class="main">\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D</button></div>
      <div class="line">\u0E0A\u0E38\u0E14\u0E2A\u0E33\u0E23\u0E27\u0E08<div class="row">${R("suit",ir.map(I=>I[0]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E21<div class="row">${R("hairId",Mh.map(I=>I[1]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E34\u0E27<div class="row">${R("skin",ds)}</div></div>
      ${[["haircut","\u0E17\u0E23\u0E07\u0E1C\u0E21",Xf],["faceId","\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32",qf],["job","\u0E2D\u0E32\u0E0A\u0E35\u0E1E",er]].map(([I,N,O])=>`<div class="line picker"><label for="${I}">${N}</label><div>
        <button aria-label="${N}\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32" data-step="-1">${Re("back")}</button>
        <select id="${I}">${O.map((q,z)=>'<option value="'+z+'" '+(z===y[I]?"selected":"")+">"+(I==="job"?"":String(z+1).padStart(2,"0")+" \xB7 ")+q+"</option>").join("")}</select>
        <button aria-label="${N}\u0E16\u0E31\u0E14\u0E44\u0E1B" data-step="1">${Re("next")}</button></div></div>`).join("")}
      <button class="main hot" id="done">\u0E01\u0E25\u0E31\u0E1A\u0E2A\u0E39\u0E48\u0E40\u0E01\u0E21</button></div>`;for(let I of["haircut","faceId","job"]){let N=mt(I);N.onchange=()=>u(I==="job"?{cmd:I,id:+N.value}:{cmd:"look",[I]:+N.value});for(let O of N.parentNode.querySelectorAll("button"))O.onclick=()=>{N.selectedIndex=(N.selectedIndex+ +O.dataset.step+N.length)%N.length,N.onchange()}}mt("name").value=y.name,mt("rename").onclick=()=>{let I=mt("name").value.trim();/^[\p{L}\p{M}0-9_]{2,14}$/u.test(I)?(u({cmd:"look",name:I}),mt("rename").textContent="\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27"):(mt("name").setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),mt("name").reportValidity())},mt("name").oninput=()=>{mt("name").setCustomValidity(""),mt("rename").textContent="\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D"},mt("done").onclick=m,document.querySelectorAll(".swatch").forEach(I=>I.onclick=()=>{let{field:N,choice:O}=I.dataset;u({cmd:"look",[N]:Number(O)}),I.parentElement.querySelector(".current")?.classList.remove("current"),I.classList.add("current")})}function w(){let y=["\u0E21\u0E48\u0E27\u0E07\u0E25\u0E32\u0E40\u0E27\u0E19\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E1F\u0E49\u0E32\u0E17\u0E30\u0E40\u0E25","\u0E40\u0E02\u0E35\u0E22\u0E27\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C","\u0E0A\u0E21\u0E1E\u0E39\u0E01\u0E38\u0E2B\u0E25\u0E32\u0E1A","\u0E2A\u0E49\u0E21\u0E2D\u0E33\u0E1E\u0E31\u0E19","\u0E01\u0E23\u0E21\u0E17\u0E48\u0E32","\u0E21\u0E48\u0E27\u0E07\u0E25\u0E32\u0E22\u0E08\u0E38\u0E14","\u0E40\u0E02\u0E35\u0E22\u0E27\u0E25\u0E32\u0E22\u0E17\u0E32\u0E07"];g("prefs","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32",`
      <nav class="choices">${["\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B","\u0E20\u0E32\u0E1E","\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E1A\u0E31\u0E0D\u0E0A\u0E35"].map((O,q)=>'<button data-pref="'+q+'">'+O+"</button>").join("")}</nav>
      <section id="graphics" class="col">
      <label class="line">\u0E40\u0E2D\u0E1F\u0E40\u0E1F\u0E01\u0E15\u0E4C\u0E2A\u0E20\u0E32\u0E1E\u0E2D\u0E32\u0E01\u0E32\u0E28 <input id="weather" type="checkbox"></label>
      <div class="line"><b>\u0E04\u0E38\u0E13\u0E20\u0E32\u0E1E\u0E20\u0E32\u0E1E</b><select id="quality"><option value="high">\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14</option><option value="low">\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19</option></select></div>
      <div class="line"><b>\u0E23\u0E30\u0E22\u0E30\u0E01\u0E25\u0E49\u0E2D\u0E07</b><button class="sub" id="minus" aria-label="\u0E0B\u0E39\u0E21\u0E2D\u0E2D\u0E01"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16"/></svg></button><b id="zoom"></b><button class="sub" id="plus" aria-label="\u0E0B\u0E39\u0E21\u0E40\u0E02\u0E49\u0E32"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16M12 4v16"/></svg></button></div>
      <div class="line"><b>\u0E21\u0E38\u0E21\u0E01\u0E25\u0E49\u0E2D\u0E07</b><button class="sub" id="leftTurn" aria-label="\u0E2B\u0E21\u0E38\u0E19\u0E0B\u0E49\u0E32\u0E22">${Re("rotate")}</button><button class="sub" id="reset">\u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15</button><button class="sub" id="rightTurn" aria-label="\u0E2B\u0E21\u0E38\u0E19\u0E02\u0E27\u0E32">${Re("rotate")}</button></div>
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
      <details><summary>\u0E2A\u0E35 My Tablet</summary><div class="themes">${y.map((O,q)=>`<button data-theme="${q}" aria-pressed="${Ie("tabletTheme",0)===q}">${O}</button>`).join("")}</div></details>
      <p>\u0E01\u0E14 WASD \u0E2B\u0E23\u0E37\u0E2D\u0E1B\u0E38\u0E48\u0E21\u0E25\u0E39\u0E01\u0E28\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E01\u0E14 Shift \u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E34\u0E48\u0E07 \u0E1A\u0E19\u0E21\u0E37\u0E2D\u0E16\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E08\u0E2D\u0E22\u0E17\u0E32\u0E07\u0E0B\u0E49\u0E32\u0E22 \u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E34\u0E48\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</p>
      <p>\u0E41\u0E15\u0E30\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E14 Space \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E42\u0E08\u0E21\u0E15\u0E35\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07 \u0E40\u0E14\u0E34\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 \u0E01\u0E14 1 \u0E43\u0E0A\u0E49 Nova Pulse \u0E41\u0E25\u0E30 2 \u0E1F\u0E37\u0E49\u0E19\u0E1E\u0E25\u0E31\u0E07 \u0E01\u0E14 X \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E01\u0E32\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E01\u0E47\u0E1A\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E17\u0E35\u0E48\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E2A\u0E35 \u0E14\u0E31\u0E1A\u0E40\u0E1A\u0E34\u0E25\u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E04\u0E37\u0E19\u0E21\u0E38\u0E21\u0E01\u0E25\u0E49\u0E2D\u0E07 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E25\u0E32\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E38\u0E19 \u0E0B\u0E39\u0E21\u0E14\u0E49\u0E27\u0E22\u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C\u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E2A\u0E2D\u0E07\u0E19\u0E34\u0E49\u0E27\u0E1A\u0E19\u0E08\u0E2D\u0E2A\u0E31\u0E21\u0E1C\u0E31\u0E2A</p>
      <p>\u0E41\u0E15\u0E30\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22 \u0E41\u0E15\u0E30\u0E23\u0E39\u0E1B\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E14 C \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15\u0E41\u0E25\u0E30\u0E08\u0E31\u0E14\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C</p>
      <p>\u0E04\u0E25\u0E34\u0E01\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19\u0E04\u0E35\u0E22\u0E4C\u0E25\u0E31\u0E14 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E41\u0E01\u0E49\u0E44\u0E02 \u0E41\u0E16\u0E27\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E30\u0E21\u0E35\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E08\u0E30\u0E43\u0E0A\u0E49\u0E41\u0E17\u0E19\u0E1B\u0E38\u0E48\u0E21\u0E40\u0E14\u0E34\u0E21 \u0E01\u0E14\u0E25\u0E39\u0E01\u0E28\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E14\u0E49\u0E15\u0E25\u0E2D\u0E14</p></section>`),L();let R=["general","graphics","sound","account"];function I(O){R.forEach((q,z)=>mt(q).hidden=z!==O);for(let q of a.querySelectorAll("[data-pref]"))q.setAttribute("aria-pressed",+q.dataset.pref===O)}for(let O of a.querySelectorAll("[data-pref]"))O.onclick=()=>I(+O.dataset.pref);I(0),mt("weather").checked=c.weather,mt("weather").onchange=O=>{c.weather=O.target.checked,Un("weather",c.weather)};function N(){mt("audio").innerHTML=Re(r.enabled?"audio":"mute")+" \u0E40\u0E2A\u0E35\u0E22\u0E07\u0E40\u0E01\u0E21 <b>"+(r.enabled?"ON":"OFF")+"</b>",mt("audio").setAttribute("aria-pressed",r.enabled)}N(),mt("audio").onclick=()=>{r.enabled=!r.enabled,Un("sound",r.enabled),N(),s(580,822)},mt("volume").value=r.volume*100,mt("volume").oninput=O=>{r.volume=+O.target.value/100,Un("volume",r.volume)};for(let O of a.querySelectorAll("[data-theme]"))O.onclick=()=>{Un("tabletTheme",+O.dataset.theme);for(let q of O.parentElement.children)q.setAttribute("aria-pressed",q===O)};mt("quality").value=c.quality,mt("quality").onchange=O=>{c.quality=O.target.value,n.resize(),Un("quality",c.quality)},mt("leftTurn").onclick=()=>c.yaw-=Math.PI/4,mt("rightTurn").onclick=()=>c.yaw+=Math.PI/4,mt("reset").onclick=()=>{c.zoom=1,c.yaw=0},mt("minus").onclick=()=>c.zoom=Math.max(.44,c.zoom-.125),mt("plus").onclick=()=>c.zoom=Math.min(1.75,c.zoom+.125)}let T={bag:_,skills:E,profile:b,quest:S,settings:w,radar:C};for(let[y,R]of Object.entries(T))mt(y).onclick=R;function v(){if(d.update(),!o.open)return;if(f)return f();let y=e();h==="tablet"&&p.update(),h==="mapPanel"&&Fa(mt("largeMap"),t.state,y,0,!0),h==="prefs"&&(mt("zoom").textContent=Math.round(c.zoom*100)+"%",mt("online").textContent=t.mode==="online"?t.state.players.length+" \u0E04\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C":"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27")}return{update:v,line:d.line,app:l}}yd();var Je;try{Je=vd(mt("game"))}catch(n){throw mt("load").textContent="\u0E40\u0E1B\u0E34\u0E14\u0E09\u0E32\u0E01 3D \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E42\u0E1B\u0E23\u0E14\u0E43\u0E0A\u0E49\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E17\u0E35\u0E48\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A WebGL 2",n}var Le=Je.options;Le.weather=Ie("weather",!0);Le.quality=Ie("quality",Le.quality);Je.resize();var $d=matchMedia("(pointer:coarse)").matches||innerWidth<740,xi,Ga={enabled:Ie("sound",!0),volume:Ie("volume",1)};function mi(n,t=n,e=.137,i=.063){if(!Ga.enabled||!Ga.volume||!xi)return;i*=Ga.volume;let s=xi.createOscillator(),r=xi.createGain(),o=xi.currentTime;s.type="sine",s.frequency.setValueAtTime(n,o),s.frequency.exponentialRampToValueAtTime(t,o+e),r.gain.setValueAtTime(.001,o),r.gain.exponentialRampToValueAtTime(i,o+.011),r.gain.exponentialRampToValueAtTime(.001,o+e),s.connect(r).connect(xi.destination),s.start(),s.stop(o+e)}function Yd(){!xi&&window.AudioContext&&(xi=new AudioContext),xi?.state==="suspended"&&xi.resume()}addEventListener("pointerdown",n=>{Yd(),n.target.closest("button")&&mi(480,760,.096,.036)});var me=Td(mv),ki=me.send,sn=()=>me.state?.players.find(n=>n.id===me.id),mr=zd(Je,me,sn,eo,mi,Ga),Zd=Ld(sn,ki,()=>mr.app()),gi=null,Bh=!1,Vd="",Hd=0,to=new Map;function eo(n){let t=document.createElement("div");t.className="notice",t.textContent=n,mt("notices").appendChild(t),mt("notices").childElementCount>3&&mt("notices").firstChild.remove(),setTimeout(()=>t.remove(),2500)}function Qr(n,t,e,i,s,r){let o=to.get(n);o||(o=document.createElement("div"),o.className="label "+t,mt("labels").appendChild(o),to.set(n,o)),o.dataset.text!==e&&(o.textContent=e,o.dataset.text=e);let a=Je.place(i,r,s);return o.style.transform="translate("+Math.round(a.x)+"px,"+Math.round(a.y)+"px) translate(-50%,-100%)",o.hidden=!1,o}function mv(n){if(n.kind==="chat"){mr.line(n);return}if(!(n.id!==me.id&&n.kind!=="damage"&&n.kind!=="pulse")&&(["xp","skillxp","level","loot","info"].includes(n.kind)&&mr.line(n),n.kind!=="skillxp"))if(Je.effect(n),["xp","damage","hurt","heal"].includes(n.kind)){let t=Symbol(),e=Qr(t,"gain "+n.kind,n.text,n.x,n.kind==="damage"?1.82:n.kind==="xp"?3.63:3,n.z);setTimeout(()=>{to.delete(t),e.remove()},950),n.kind==="damage"&&mi(234,57,.158,.114),n.kind==="hurt"&&mi(166,85),n.kind==="heal"&&mi(315,977,.39)}else n.kind==="pulse"?mi(877,155,.393):(eo(n.text),(n.kind==="level"||n.kind==="loot")&&(mi(661,674),setTimeout(()=>mi(891,948,.2),127),n.kind==="level"&&setTimeout(()=>mi(1347,1350,.4),266)))}function gv(n){if(n.sit)return{cmd:"tentApp",text:"\u0E41\u0E15\u0E48\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C"};let t=fn[n.area];if($t(n,t)<5)return{cmd:"go",x:t.x,z:t.z,text:"\u0E44\u0E1B "+At.maps[1-n.area].name};let e=me.state.nodes.find(i=>!i.time&&$t(i,n)<2.07);return e?{cmd:"collect",id:e.id,text:"\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:$t(n,ae)<2.37&&n.stone>=At.quests[0].goal?{cmd:"lab",text:"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:null}mt("action").onclick=()=>{gi?.cmd==="tentApp"?mr.app(!0):gi&&ki(gi)};function Jd(n,t){!sn()||sn().dead||(ki(n===2?{cmd:"heal"}:{cmd:"attack",id:t,skill:n}),n!==2&&Gn(sn())&&eo("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22"))}mt("sit").onclick=()=>ki({cmd:"sit"});var _i=mt("game"),Gd=Ad(_i),Nn=null,Ze=null,fr=null,Bi=null;function Kd(n,t){if(sn()?.area)return null;let e=null,i=1/0,s=(r,o,a)=>{if(r.hp===0||r.time>0)return;let c=Je.place(r.x,r.z,o),d=Je.place(r.x,r.z,0),u=Math.max($d?24:12,Math.abs(d.y-c.y)*a),h=Math.hypot((c.x-n)*1.19,c.y-t)/u;h<=1&&h<i&&(i=h,e=r)};for(let r of me.state.enemies)s(r,r.elite?1.12:.828,1.22);for(let r of me.state.nodes)s(r,.71,1.17);return s(ae,1,.78),e}var $n=new Map,pr,jd=()=>{let[n,t]=$n.values();return Math.hypot(n.x-t.x,n.y-t.y)};_i.oncontextmenu=n=>n.preventDefault();_i.onpointerdown=n=>{if(n.pointerType==="touch"&&($n.set(n.pointerId,{x:n.clientX,y:n.clientY}),$n.size>=2)){Nn=null,pr={size:Math.max(jd(),8),zoom:Le.zoom};return}n.button===2?(Nn=null,Ze={x:n.clientX,y:n.clientY,yaw:Le.yaw,moved:!1},_i.setPointerCapture(n.pointerId)):n.button===0&&sn()&&(n.pointerType==="mouse"?(Nn=null,Qd(n.clientX,n.clientY)):Nn=[n.clientX,n.clientY])};_i.onpointermove=n=>{$n.has(n.pointerId)&&$n.set(n.pointerId,{x:n.clientX,y:n.clientY}),pr&&$n.size>=2&&(Le.zoom=Math.max(.44,Math.min(1.75,pr.zoom*jd()/pr.size))),Ze&&(Math.hypot(n.clientX-Ze.x,n.clientY-Ze.y)>5&&(Ze.moved=!0),Ze.moved&&(Le.yaw=Ze.yaw-(n.clientX-Ze.x)*.008)),n.pointerType==="mouse"&&(fr={x:n.clientX,y:n.clientY})};_i.onpointerleave=()=>{fr=null};_i.onlostpointercapture=_i.onpointercancel=n=>{$n.delete(n.pointerId),$n.size<2&&(pr=null),Ze=null,Nn=null};_i.onpointerup=n=>{if($n.delete(n.pointerId),$n.size<2&&(pr=null),Ze||n.button!==0){let i=n.clientX,s=n.clientY;Ze&&!Ze.moved&&n.button===2?sn()?.sit&&Je.onTent(me.id,i,s)?(Bi=null,mr.app(!0)):Bi&&n.timeStamp-Bi.at<420&&Math.hypot(i-Bi.x,s-Bi.y)<12?(Le.yaw=0,Le.zoom=1,Bi=null):Bi={x:i,y:s,at:n.timeStamp}:Bi=null,Ze=null,Nn=null;return}if(!Nn||!sn())return;let t=n.clientX,e=n.clientY;if(Math.hypot(Nn[0]-t,Nn[1]-e)>20){Nn=null;return}Nn=null,Qd(t,e)};function Qd(n,t){gr.size&&Wa();let e=fn[sn().area],i=Je.place(e.x,e.z,1.35),s=Je.place(e.x,e.z),r=Math.hypot(i.x-n,i.y-t)<Math.abs(s.y-i.y)*1.2?e:Je.unproject(n,t),o=Kd(n,t);o?o===ae?sn().stone<At.quests[0].goal?mt("quest").click():ki({cmd:"lab"}):o.hp?Jd(0,o.id):ki({cmd:"collect",id:o.id}):(ki({cmd:"go",x:r.x,z:r.z}),Je.markerAt(r))}mt("game").onwheel=n=>{Le.zoom=Math.max(.44,Math.min(1.75,Le.zoom-Math.sign(n.deltaY)*Math.min(.11,Math.abs(n.deltaY)*.002)))};var gr=new Set,xv=["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"],zi=mt("pad"),dr=null,Wd="",Oh=0;function no(n=!1){let t=(d,u)=>gr.has(d)||gr.has(u)?1:0,e=dr?.x??t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),i=dr?.z??t("KeyS","ArrowDown")-t("KeyW","ArrowUp"),s=dr?.run??!!t("ShiftLeft","ShiftRight"),r=e*Math.cos(Le.yaw)+i*Math.sin(Le.yaw),o=i*Math.cos(Le.yaw)-e*Math.sin(Le.yaw),a={cmd:"move",x:r,z:o,run:s},c=r||o?JSON.stringify(a):"";c===Wd&&(!c||performance.now()-Oh<186)||!n&&dr&&performance.now()-Oh<47||(Wd=c,Oh=performance.now(),ki(a))}function Wa(){gr.clear(),dr=null,zi.firstElementChild.style.transform="",no(!0)}function tp(n){let t=zi.getBoundingClientRect(),e=t.width*.364,i=(n.clientX-t.left-t.width/2)/e,s=(n.clientY-t.top-t.height/2)/e,r=Math.hypot(i,s),o=Math.max(1,r);dr={x:i/o,z:s/o,run:r>.76},zi.firstElementChild.style.transform="translate("+i/o*e+"px,"+s/o*e+"px)",no()}zi.onpointerdown=n=>{zi.setPointerCapture(n.pointerId),tp(n)};zi.onpointermove=n=>{zi.hasPointerCapture(n.pointerId)&&tp(n)};zi.onlostpointercapture=Wa;addEventListener("blur",Wa);addEventListener("stopmovement",Wa);addEventListener("keydown",n=>{if(!sn()||mt("panel").open||n.target.closest("input,select,textarea")||n.ctrlKey||n.altKey||n.metaKey)return;if(Yd(),Zd.press(n)){n.preventDefault();return}if(xv.includes(n.code)){n.preventDefault(),gr.add(n.code),no();return}if(n.repeat)return;if(n.code==="Space"){n.preventDefault(),Jd(0,sn().selected??void 0);return}if(n.code==="Escape"&&!mt("chatBox").hidden){mt("chat").click();return}let t={KeyX:"sit",KeyB:"bag",KeyK:"skills",KeyM:"radar",KeyC:"profile",Enter:"chat",Escape:"settings",KeyF:"action"}[n.code];t&&(n.preventDefault(),mt(t).click())});addEventListener("keyup",n=>{gr.delete(n.code)&&no()});var Pe=(n,t)=>{mt(n).textContent!==t&&(mt(n).textContent=t)},Ha=!1;function _v(n){if(Bh||(mt("load").hidden=!0,mt("hud").hidden=!1,mt("tip").innerHTML=$d?"\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E08\u0E2D\u0E22\u0E0B\u0E49\u0E32\u0E22":"<kbd>W A S D</kbd> \u0E40\u0E14\u0E34\u0E19 &nbsp; <kbd>Shift</kbd> \u0E27\u0E34\u0E48\u0E07 &nbsp; \xB7 &nbsp; \u0E04\u0E25\u0E34\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19",Bh=!0,Hd=performance.now()),Vd!==me.mode&&(me.mode==="reconnecting"&&eo("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48\u2026"),me.mode==="solo"&&location.protocol!=="file:"&&eo("\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27"),Vd=me.mode),mt("tip").style.opacity=n.walk>.25||n.sit||performance.now()-Hd>17e3?0:1,Pe("playerName",n.name),Pe("jobName",er[n.job]),Zd.update(n),(fr||Ze)&&!mt("panel").open){let r=fr&&Kd(fr.x,fr.y);Gd(Ze?"rotate":r?.hp?"enemy":r&&r!==ae?"loot":"hand",performance.now())}else Gd("hand",0);Pe("lv","Base Lv. "+n.lv),Pe("skillLevel","Skill Lv. "+n.skillLevel),Pe("hp",Math.ceil(n.hp)+" / "+bn(n.lv)),Pe("energy",Math.floor(n.energy)+" / "+Mn(n.lv)),Pe("buffs",[n.ward?"DEF +"+n.ward+" \u2022 "+Math.ceil(n.wardTime)+"s":"",n.boost?"ATK +"+n.boost+" \u2022 "+Math.ceil(n.boostTime)+"s":""].filter(Boolean).join("   ")),mt("buffs").hidden=!(n.ward||n.boost);for(let[r,o,a]of[["hp",n.hp,bn(n.lv)],["energy",n.energy,Mn(n.lv)],["xp",n.xp,ar(n.lv)],["skillExp",n.skillExp,ps(n.skillLevel)]]){let c=100*o/a,d=mt(r);d.parentElement.querySelector("i").style.width=c+"%",r==="xp"||r==="skillExp"?Pe(r,c.toFixed(2).padStart(5,"0")+"%"):d.parentElement.style.setProperty("--shade",Math.max(0,1-c/65))}let t=me.state.sky,e=me.state.enemies[n.selected];if(mt("target").hidden=!e?.hp,e?.hp){let r=At.monsters[e.type];Pe("monsterName",(e.elite?"\u2605 ":"")+r.name+" \u2022 Lv. "+e.level),Pe("monsterHP",e.hp+" / "+e.max),Pe("affinity",(r.nocturnal?"\u263E":"\u2600")+(Da(r,t)?" ATK +10%":" ATK \u221210%")),mt("target").querySelector("i").style.width=e.hp/e.max*100+"%"}let i={rain:"\u0E1D\u0E19\u0E40\u0E1A\u0E32",wind:"\u0E25\u0E21\u0E41\u0E23\u0E07",snow:"\u0E2B\u0E34\u0E21\u0E30",clear:"\u0E42\u0E1B\u0E23\u0E48\u0E07"};if(Pe("sky",(t.night?"\u263E \u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19":"\u2600 \u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19")+"  "+Math.floor(t.remaining/60)+":"+String(t.remaining%60).padStart(2,"0")+"  \u2022  "+i[t.weather]),Pe("qtitle",At.quests[0].name),Pe("qcount",Math.min(n.stone,At.quests[0].goal)+"/"+At.quests[0].goal),Pe("qdesc",n.stone<At.quests[0].goal?At.quests[0].objective:"\u0E2A\u0E48\u0E07\u0E2B\u0E34\u0E19\u0E17\u0E35\u0E48\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E27\u0E34\u0E08\u0E31\u0E22"),Pe("location",At.maps[n.area].name),mt("location").dataset.zone=Gn(n)?"base":"wild",mt("sp").hidden=n.sp===0,Pe("sp",String(n.sp)),n.sit!==Ha&&(Ha=n.sit,mt("sit").setAttribute("aria-label",Ha?"\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C":"\u0E01\u0E32\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C\u0E1E\u0E31\u0E01\u0E1F\u0E37\u0E49\u0E19"),mt("sit").innerHTML=Re(Ha?"stand":"sit")+"<kbd>X</kbd>"),gi=gv(n),mt("action").hidden=!gi,gi&&mt("action").dataset.label!==gi.text){mt("action").dataset.label=gi.text;let r=document.createElement("kbd");r.textContent="F",mt("action").replaceChildren(r,gi.text)}mt("respawn").hidden=!n.dead,n.dead&&Pe("respawn","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E43\u0E19 "+Math.ceil(n.dead)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35"),Fa(mt("minimap"),me.state,n,Le.yaw);let s=mt("minimap").offsetWidth*.48;mt("north").style.transform="translate("+Math.sin(Le.yaw)*s+"px,"+(1-Math.cos(Le.yaw))*s+"px)",mr.update()}function vv(n){let t=new Set,e=fn[n.area];$t(n,e)<12&&$t(n,e)>5&&(Qr("gate","portal","\u2726 "+At.maps[1-n.area].name,e.x,3.23,e.z),t.add("gate"));for(let[i,s]of Je.actors){let r=me.state.players.find(d=>d.id===i);if(!r||r.dead||!s.group.visible)continue;let{x:o,y:a,z:c}=s.group.position;Qr("p"+i,i===me.id?"mine":"other",r.name,o,a+(r.sit?3.03:2.89),c),t.add("p"+i)}for(let i of me.state.enemies){if(!i.hp||$t(n,i)>(i.elite?8:5.4))continue;let s=Qr("e"+i.id,i.elite?"enemy elite":"enemy",(i.elite?"\u2605 Elite ":"")+At.monsters[i.type].name+"  Lv. "+i.level,i.x,2.07+i.elite*.69,i.z);s.firstElementChild||s.appendChild(document.createElement("i")),s.style.setProperty("--pc",i.hp/i.max*100+"%"),t.add("e"+i.id)}for(let i of me.state.nodes){if(i.time||$t(n,i)>11)continue;let s=Qr("n"+i.id,"stone","",i.x,1.48,i.z);s.firstElementChild||(s.innerHTML="<em>\u2726</em>"),t.add("n"+i.id)}for(let[i,s]of to)typeof i=="string"&&!t.has(i)&&(s.remove(),to.delete(i))}var Xd=performance.now(),qd=0;function ep(n){let t=Math.min(.16,(n-Xd)/1e3);Xd=n,me.tick(t);let e=sn();e&&(no(),Je.draw(me.state,me.id,t,mt("avatar"),mt("studio")),(n-qd>=62||!Bh)&&(_v(e),qd=n),vv(e)),requestAnimationFrame(ep)}requestAnimationFrame(ep);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
