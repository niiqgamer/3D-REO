(()=>{var Pg=0,Xd=1,Lg=2;var xp=1,zu=2,wi=3,ss=0,mn=1,Ve=2,ns=0,Er=1,gn=2,$d=3,qd=4,Dg=5,Ps=100,Ug=101,Ng=102,kg=103,Fg=104,Bg=200,Og=201,zg=202,Vg=203,ph=204,mh=205,Hg=206,Gg=207,Wg=208,Xg=209,$g=210,qg=211,Yg=212,Zg=213,Jg=214,gh=0,xh=1,yh=2,Pr=3,vh=4,_h=5,Mh=6,bh=7,yp=0,Kg=1,jg=2,is=0,Qg=1,t1=2,e1=3,n1=4,i1=5,s1=6,r1=7,Yd="attached",o1="detached",vp=300,Lr=301,Dr=302,Sh=303,wh=304,Vc=306,Th=1e3,Ds=1001,Ah=1002,Pn=1003,a1=1004;var Ca=1005;var ui=1006,Ll=1007;var Us=1008;var Ci=1009,_p=1010,Mp=1011,Fo=1012,Vu=1013,Ns=1014,Zn=1015,Jo=1016,Hu=1017,Gu=1018,Ur=1020,bp=35902,Sp=1021,wp=1022,Fn=1023,Tp=1024,Ap=1025,Cr=1026,Nr=1027,Wu=1028,Xu=1029,Ep=1030,$u=1031;var qu=1033,oc=33776,ac=33777,cc=33778,lc=33779,Eh=35840,Ch=35841,Rh=35842,Ih=35843,Ph=36196,Lh=37492,Dh=37496,Uh=37808,Nh=37809,kh=37810,Fh=37811,Bh=37812,Oh=37813,zh=37814,Vh=37815,Hh=37816,Gh=37817,Wh=37818,Xh=37819,$h=37820,qh=37821,hc=36492,Yh=36494,Zh=36495,Cp=36283,Jh=36284,Kh=36285,jh=36286;var uc=2300,Qh=2301,Dl=2302,Zd=2400,Jd=2401,Kd=2402;var c1=3200,l1=3201;var Rp=0,h1=1,es="",fn="srgb",Gr="srgb-linear",Hc="linear",he="srgb";var lr=7680;var jd=519,u1=512,d1=513,f1=514,Ip=515,p1=516,m1=517,g1=518,x1=519,Qd=35044,Xs=35048;var tf="300 es",Ai=2e3,dc=2001,rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,Lo=Math.PI/180,Bo=180/Math.PI;function $s(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function ze(n,t,e){return Math.max(t,Math.min(e,n))}function Yu(n,t){return(n%t+t)%t}function y1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function v1(n,t,e){return n!==t?(e-n)/(t-n):0}function Do(n,t,e){return(1-e)*n+e*t}function _1(n,t,e,i){return Do(n,t,1-Math.exp(-e*i))}function M1(n,t=1){return t-Math.abs(Yu(n,t*2)-t)}function b1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function S1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function w1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function T1(n,t){return n+Math.random()*(t-n)}function A1(n){return n*(.5-Math.random())}function E1(n){n!==void 0&&(ef=n);let t=ef+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function C1(n){return n*Lo}function R1(n){return n*Bo}function I1(n){return(n&n-1)===0&&n!==0}function P1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function L1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function D1(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),d=r((t+i)/2),l=o((t+i)/2),h=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*l,c*h,c*u,a*d);break;case"YZY":n.set(c*u,a*l,c*h,a*d);break;case"ZXZ":n.set(c*h,c*u,a*l,a*d);break;case"XZX":n.set(a*l,c*p,c*f,a*d);break;case"YXY":n.set(c*f,a*l,c*p,a*d);break;case"ZYZ":n.set(c*p,c*f,a*l,a*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qt={DEG2RAD:Lo,RAD2DEG:Bo,generateUUID:$s,clamp:ze,euclideanModulo:Yu,mapLinear:y1,inverseLerp:v1,lerp:Do,damp:_1,pingpong:M1,smoothstep:b1,smootherstep:S1,randInt:w1,randFloat:T1,randFloatSpread:A1,seededRandom:E1,degToRad:C1,radToDeg:R1,isPowerOfTwo:I1,ceilPowerOfTwo:P1,floorPowerOfTwo:L1,setQuaternionFromProperEuler:D1,normalize:an,denormalize:wr},Ot=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class n{constructor(t,e,i,s,r,o,a,c,d){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,d)}set(t,e,i,s,r,o,a,c,d){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],d=i[1],l=i[4],h=i[7],u=i[2],f=i[5],p=i[8],x=s[0],m=s[3],g=s[6],T=s[1],b=s[4],M=s[7],A=s[2],v=s[5],E=s[8];return r[0]=o*x+a*T+c*A,r[3]=o*m+a*b+c*v,r[6]=o*g+a*M+c*E,r[1]=d*x+l*T+h*A,r[4]=d*m+l*b+h*v,r[7]=d*g+l*M+h*E,r[2]=u*x+f*T+p*A,r[5]=u*m+f*b+p*v,r[8]=u*g+f*M+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],d=t[7],l=t[8];return e*o*l-e*a*d-i*r*l+i*a*c+s*r*d-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],d=t[7],l=t[8],h=l*o-a*d,u=a*c-l*r,f=d*r-o*c,p=e*h+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*d-l*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(l*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*c-d*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),d=Math.sin(r);return this.set(i*c,i*d,-i*(c*o+d*a)+o+t,-s*d,s*c,-s*(-d*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new Kt;function Pp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function U1(){let n=fc("canvas");return n.style.display="block",n}var nf={};function Io(n){n in nf||(nf[n]=!0,console.warn(n))}function N1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function k1(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function F1(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Qt={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(n.r=Ei(n.r),n.g=Ei(n.g),n.b=Ei(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(n.r=Rr(n.r),n.g=Rr(n.g),n.b=Rr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===es?Hc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sf=[.64,.33,.3,.6,.15,.06],rf=[.2126,.7152,.0722],of=[.3127,.329],af=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[Gr]:{primaries:sf,whitePoint:of,transfer:Hc,toXYZ:af,fromXYZ:cf,luminanceCoefficients:rf,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:sf,whitePoint:of,transfer:he,toXYZ:af,fromXYZ:cf,luminanceCoefficients:rf,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var hr,tu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hr===void 0&&(hr=fc("canvas")),hr.width=t.width,hr.height=t.height;let i=hr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=hr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ei(e[i]/255)*255):e[i]=Ei(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},B1=0,pc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var O1=0,xn=class n extends rs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ds,s=Ds,r=ui,o=Us,a=Fn,c=Ci,d=n.DEFAULT_ANISOTROPY,l=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=$s(),this.name="",this.source=new pc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Th:t.x=t.x-Math.floor(t.x);break;case Ds:t.x=t.x<0?0:1;break;case Ah:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Th:t.y=t.y-Math.floor(t.y);break;case Ds:t.y=t.y<0?0:1;break;case Ah:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=vp;xn.DEFAULT_ANISOTROPY=1;var ie=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,d=c[0],l=c[4],h=c[8],u=c[1],f=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(l-u)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(d+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(d+1)/2,M=(f+1)/2,A=(g+1)/2,v=(l+u)/4,E=(h+x)/4,R=(p+m)/4;return b>M&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=v/i,r=E/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=v/s,r=R/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=R/r),this.set(i,s,r,e),this}let T=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(u-l)*(u-l));return Math.abs(T)<.001&&(T=1),this.x=(m-p)/T,this.y=(h-x)/T,this.z=(u-l)/T,this.w=Math.acos((d+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eu=class extends rs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new pc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends eu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},mc=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nu=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],d=i[s+1],l=i[s+2],h=i[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=d,t[e+2]=l,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(h!==x||c!==u||d!==f||l!==p){let m=1-a,g=c*u+d*f+l*p+h*x,T=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){let A=Math.sqrt(b),v=Math.atan2(A,g*T);m=Math.sin(m*v)/A,a=Math.sin(a*v)/A}let M=a*T;if(c=c*m+u*M,d=d*m+f*M,l=l*m+p*M,h=h*m+x*M,m===1-a){let A=1/Math.sqrt(c*c+d*d+l*l+h*h);c*=A,d*=A,l*=A,h*=A}}t[e]=c,t[e+1]=d,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],d=i[s+2],l=i[s+3],h=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+l*h+c*f-d*u,t[e+1]=c*p+l*u+d*h-a*f,t[e+2]=d*p+l*f+a*u-c*h,t[e+3]=l*p-a*h-c*u-d*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,d=a(i/2),l=a(s/2),h=a(r/2),u=c(i/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*l*h+d*f*p,this._y=d*f*h-u*l*p,this._z=d*l*p+u*f*h,this._w=d*l*h-u*f*p;break;case"YXZ":this._x=u*l*h+d*f*p,this._y=d*f*h-u*l*p,this._z=d*l*p-u*f*h,this._w=d*l*h+u*f*p;break;case"ZXY":this._x=u*l*h-d*f*p,this._y=d*f*h+u*l*p,this._z=d*l*p+u*f*h,this._w=d*l*h-u*f*p;break;case"ZYX":this._x=u*l*h-d*f*p,this._y=d*f*h+u*l*p,this._z=d*l*p-u*f*h,this._w=d*l*h+u*f*p;break;case"YZX":this._x=u*l*h+d*f*p,this._y=d*f*h+u*l*p,this._z=d*l*p-u*f*h,this._w=d*l*h-u*f*p;break;case"XZY":this._x=u*l*h-d*f*p,this._y=d*f*h-u*l*p,this._z=d*l*p+u*f*h,this._w=d*l*h+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],d=e[2],l=e[6],h=e[10],u=i+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-d)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(l-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+d)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-d)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+d)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,d=e._z,l=e._w;return this._x=i*l+o*a+s*d-r*c,this._y=s*l+o*c+r*a-i*d,this._z=r*l+o*d+i*c-s*a,this._w=o*l-i*a-s*c-r*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let d=Math.sqrt(c),l=Math.atan2(d,a),h=Math.sin((1-e)*l)/d,u=Math.sin(e*l)/d;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,d=2*(o*s-a*i),l=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*d+o*h-a*l,this.y=i+c*l+a*d-r*h,this.z=s+c*h+r*l-o*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return kl.copy(this).projectOnVector(t),this.sub(kl)}reflect(t){return this.sub(kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new B,lf=new yn,di=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ra.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ra.copy(i.boundingBox)),Ra.applyMatrix4(t.matrixWorld),this.union(Ra)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bo),Ia.subVectors(this.max,bo),ur.subVectors(t.a,bo),dr.subVectors(t.b,bo),fr.subVectors(t.c,bo),Zi.subVectors(dr,ur),Ji.subVectors(fr,dr),ws.subVectors(ur,fr);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-ws.z,ws.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,ws.z,0,-ws.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-ws.y,ws.x,0];return!Fl(e,ur,dr,fr,Ia)||(e=[1,0,0,0,1,0,0,0,1],!Fl(e,ur,dr,fr,Ia))?!1:(Pa.crossVectors(Zi,Ji),e=[Pa.x,Pa.y,Pa.z],Fl(e,ur,dr,fr,Ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vi=[new B,new B,new B,new B,new B,new B,new B,new B],Xn=new B,Ra=new di,ur=new B,dr=new B,fr=new B,Zi=new B,Ji=new B,ws=new B,bo=new B,Ia=new B,Pa=new B,Ts=new B;function Fl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ts.fromArray(n,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=t.dot(Ts),d=e.dot(Ts),l=i.dot(Ts);if(Math.max(-Math.max(c,d,l),Math.min(c,d,l))>a)return!1}return!0}var z1=new di,So=new B,Bl=new B,Jn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):z1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(So,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(Bl)),this.expandByPoint(So.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new B,Ol=new B,La=new B,Ki=new B,zl=new B,Da=new B,Vl=new B,ks=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ol.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(Ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(La),a=Ki.dot(this.direction),c=-Ki.dot(La),d=Ki.lengthSq(),l=Math.abs(1-o*o),h,u,f,p;if(l>0)if(h=o*c-a,u=o*a-c,p=r*l,h>=0)if(u>=-p)if(u<=p){let x=1/l;h*=x,u*=x,f=h*(h+o*u+2*a)+u*(o*h+u+2*c)+d}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+d;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+d;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+d):u<=p?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+d):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+d);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ol).addScaledVector(La,u),f}intersectSphere(t,e){_i.subVectors(t.center,this.origin);let i=_i.dot(this.direction),s=_i.dot(_i)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,d=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return d>=0?(i=(t.min.x-u.x)*d,s=(t.max.x-u.x)*d):(i=(t.max.x-u.x)*d,s=(t.min.x-u.x)*d),l>=0?(r=(t.min.y-u.y)*l,o=(t.max.y-u.y)*l):(r=(t.max.y-u.y)*l,o=(t.min.y-u.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,i,s,r){zl.subVectors(e,t),Da.subVectors(i,t),Vl.crossVectors(zl,Da);let o=this.direction.dot(Vl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,t);let c=a*this.direction.dot(Da.crossVectors(Ki,Da));if(c<0)return null;let d=a*this.direction.dot(zl.cross(Ki));if(d<0||c+d>o)return null;let l=-a*Ki.dot(Vl);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class n{constructor(t,e,i,s,r,o,a,c,d,l,h,u,f,p,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,d,l,h,u,f,p,x,m)}set(t,e,i,s,r,o,a,c,d,l,h,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=d,g[6]=l,g[10]=h,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),d=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*l,f=o*h,p=a*l,x=a*h;e[0]=c*l,e[4]=-c*h,e[8]=d,e[1]=f+p*d,e[5]=u-x*d,e[9]=-a*c,e[2]=x-u*d,e[6]=p+f*d,e[10]=o*c}else if(t.order==="YXZ"){let u=c*l,f=c*h,p=d*l,x=d*h;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*d,e[1]=o*h,e[5]=o*l,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*l,f=c*h,p=d*l,x=d*h;e[0]=u-x*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*l,e[9]=x-u*a,e[2]=-o*d,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*l,f=o*h,p=a*l,x=a*h;e[0]=c*l,e[4]=p*d-f,e[8]=u*d+x,e[1]=c*h,e[5]=x*d+u,e[9]=f*d-p,e[2]=-d,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*d,p=a*c,x=a*d;e[0]=c*l,e[4]=x-u*h,e[8]=p*h+f,e[1]=h,e[5]=o*l,e[9]=-a*l,e[2]=-d*l,e[6]=f*h+p,e[10]=u-x*h}else if(t.order==="XZY"){let u=o*c,f=o*d,p=a*c,x=a*d;e[0]=c*l,e[4]=-h,e[8]=d*l,e[1]=u*h+x,e[5]=o*l,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*l,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(V1,t,H1)}lookAt(t,e,i){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ji.crossVectors(i,Rn),ji.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ji.crossVectors(i,Rn)),ji.normalize(),Ua.crossVectors(Rn,ji),s[0]=ji.x,s[4]=Ua.x,s[8]=Rn.x,s[1]=ji.y,s[5]=Ua.y,s[9]=Rn.y,s[2]=ji.z,s[6]=Ua.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],d=i[12],l=i[1],h=i[5],u=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],T=i[3],b=i[7],M=i[11],A=i[15],v=s[0],E=s[4],R=s[8],S=s[12],w=s[1],P=s[5],N=s[9],U=s[13],O=s[2],z=s[6],V=s[10],J=s[14],H=s[3],ht=s[7],pt=s[11],st=s[15];return r[0]=o*v+a*w+c*O+d*H,r[4]=o*E+a*P+c*z+d*ht,r[8]=o*R+a*N+c*V+d*pt,r[12]=o*S+a*U+c*J+d*st,r[1]=l*v+h*w+u*O+f*H,r[5]=l*E+h*P+u*z+f*ht,r[9]=l*R+h*N+u*V+f*pt,r[13]=l*S+h*U+u*J+f*st,r[2]=p*v+x*w+m*O+g*H,r[6]=p*E+x*P+m*z+g*ht,r[10]=p*R+x*N+m*V+g*pt,r[14]=p*S+x*U+m*J+g*st,r[3]=T*v+b*w+M*O+A*H,r[7]=T*E+b*P+M*z+A*ht,r[11]=T*R+b*N+M*V+A*pt,r[15]=T*S+b*U+M*J+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],d=t[13],l=t[2],h=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*c*h-s*d*h-r*a*u+i*d*u+s*a*f-i*c*f)+x*(+e*c*f-e*d*u+r*o*u-s*o*f+s*d*l-r*c*l)+m*(+e*d*h-e*a*f-r*o*h+i*o*f+r*a*l-i*d*l)+g*(-s*a*l-e*c*h+e*a*u+s*o*h-i*o*u+i*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],d=t[7],l=t[8],h=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],T=h*m*d-x*u*d+x*c*f-a*m*f-h*c*g+a*u*g,b=p*u*d-l*m*d-p*c*f+o*m*f+l*c*g-o*u*g,M=l*x*d-p*h*d+p*a*f-o*x*f-l*a*g+o*h*g,A=p*h*c-l*x*c-p*a*u+o*x*u+l*a*m-o*h*m,v=e*T+i*b+s*M+r*A;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/v;return t[0]=T*E,t[1]=(x*u*r-h*m*r-x*s*f+i*m*f+h*s*g-i*u*g)*E,t[2]=(a*m*r-x*c*r+x*s*d-i*m*d-a*s*g+i*c*g)*E,t[3]=(h*c*r-a*u*r-h*s*d+i*u*d+a*s*f-i*c*f)*E,t[4]=b*E,t[5]=(l*m*r-p*u*r+p*s*f-e*m*f-l*s*g+e*u*g)*E,t[6]=(p*c*r-o*m*r-p*s*d+e*m*d+o*s*g-e*c*g)*E,t[7]=(o*u*r-l*c*r+l*s*d-e*u*d-o*s*f+e*c*f)*E,t[8]=M*E,t[9]=(p*h*r-l*x*r-p*i*f+e*x*f+l*i*g-e*h*g)*E,t[10]=(o*x*r-p*a*r+p*i*d-e*x*d-o*i*g+e*a*g)*E,t[11]=(l*a*r-o*h*r-l*i*d+e*h*d+o*i*f-e*a*f)*E,t[12]=A*E,t[13]=(l*x*s-p*h*s+p*i*u-e*x*u-l*i*m+e*h*m)*E,t[14]=(p*a*s-o*x*s-p*i*c+e*x*c+o*i*m-e*a*m)*E,t[15]=(o*h*s-l*a*s+l*i*c-e*h*c-o*i*u+e*a*u)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,d=r*o,l=r*a;return this.set(d*o+i,d*a-s*c,d*c+s*a,0,d*a+s*c,l*a+i,l*c-s*o,0,d*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,d=r+r,l=o+o,h=a+a,u=r*d,f=r*l,p=r*h,x=o*l,m=o*h,g=a*h,T=c*d,b=c*l,M=c*h,A=i.x,v=i.y,E=i.z;return s[0]=(1-(x+g))*A,s[1]=(f+M)*A,s[2]=(p-b)*A,s[3]=0,s[4]=(f-M)*v,s[5]=(1-(u+g))*v,s[6]=(m+T)*v,s[7]=0,s[8]=(p+b)*E,s[9]=(m-T)*E,s[10]=(1-(u+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),a=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);let d=1/r,l=1/o,h=1/a;return $n.elements[0]*=d,$n.elements[1]*=d,$n.elements[2]*=d,$n.elements[4]*=l,$n.elements[5]*=l,$n.elements[6]*=l,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,e.setFromRotationMatrix($n),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ai){let c=this.elements,d=2*r/(e-t),l=2*r/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s),f,p;if(a===Ai)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===dc)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=l,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ai){let c=this.elements,d=1/(e-t),l=1/(i-s),h=1/(o-r),u=(e+t)*d,f=(i+s)*l,p,x;if(a===Ai)p=(o+r)*h,x=-2*h;else if(a===dc)p=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},pr=new B,$n=new $t,V1=new B(0,0,0),H1=new B(1,1,1),ji=new B,Ua=new B,Rn=new B,hf=new $t,uf=new yn,vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],d=s[5],l=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,d),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,d),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,d),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uf.setFromEuler(this),this.setFromQuaternion(uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},G1=0,df=new B,mr=new yn,Mi=new $t,Na=new B,wo=new B,W1=new B,X1=new yn,ff=new B(1,0,0),pf=new B(0,1,0),mf=new B(0,0,1),gf={type:"added"},$1={type:"removed"},gr={type:"childadded",child:null},Hl={type:"childremoved",child:null},we=class n extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new vn,i=new yn,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Kt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(ff,t)}rotateY(t){return this.rotateOnAxis(pf,t)}rotateZ(t){return this.rotateOnAxis(mf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ff,t)}translateY(t){return this.translateOnAxis(pf,t)}translateZ(t){return this.translateOnAxis(mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Na.copy(t):Na.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(wo,Na,this.up):Mi.lookAt(Na,wo,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Mi),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gf),gr.child=t,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($1),Hl.child=t,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gf),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,W1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,X1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let d=0,l=c.length;d<l;d++){let h=c[d];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,d=this.material.length;c<d;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),d=o(t.textures),l=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),d.length>0&&(i.textures=d),l.length>0&&(i.images=l),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let d in a){let l=a[d];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};we.DEFAULT_UP=new B(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new B,bi=new B,Gl=new B,Si=new B,xr=new B,yr=new B,xf=new B,Wl=new B,Xl=new B,$l=new B,ql=new ie,Yl=new ie,Zl=new ie,Ti=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qn.subVectors(s,e),bi.subVectors(i,e),Gl.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(bi),c=qn.dot(Gl),d=bi.dot(bi),l=bi.dot(Gl),h=o*d-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(d*c-a*l)*u,p=(o*l-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(o,Si.y),c.addScaledVector(a,Si.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return ql.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),ql.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,i),Zl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ql,r.x),o.addScaledVector(Yl,r.y),o.addScaledVector(Zl,r.z),o}static isFrontFacing(t,e,i,s){return qn.subVectors(i,e),bi.subVectors(t,e),qn.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),qn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,i),yr.subVectors(r,i),Wl.subVectors(t,i);let c=xr.dot(Wl),d=yr.dot(Wl);if(c<=0&&d<=0)return e.copy(i);Xl.subVectors(t,s);let l=xr.dot(Xl),h=yr.dot(Xl);if(l>=0&&h<=l)return e.copy(s);let u=c*h-l*d;if(u<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(i).addScaledVector(xr,o);$l.subVectors(t,r);let f=xr.dot($l),p=yr.dot($l);if(p>=0&&f<=p)return e.copy(r);let x=f*d-c*p;if(x<=0&&d>=0&&p<=0)return a=d/(d-p),e.copy(i).addScaledVector(yr,a);let m=l*p-f*h;if(m<=0&&h-l>=0&&f-p>=0)return xf.subVectors(r,s),a=(h-l)/(h-l+(f-p)),e.copy(s).addScaledVector(xf,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(i).addScaledVector(xr,o).addScaledVector(yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Jl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Qt.workingColorSpace){if(t=Yu(t,1),e=ze(e,0,1),i=ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Jl(o,r,t+1/3),this.g=Jl(o,r,t),this.b=Jl(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let i=Lp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return Qt.fromWorkingColorSpace(en.copy(this),t),Math.round(ze(en.r*255,0,255))*65536+Math.round(ze(en.g*255,0,255))*256+Math.round(ze(en.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(en.copy(this),e);let i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,d,l=(a+o)/2;if(a===o)c=0,d=0;else{let h=o-a;switch(d=l<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=d,t.l=l,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=fn){Qt.fromWorkingColorSpace(en.copy(this),t);let e=en.r,i=en.g,s=en.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(ka);let i=Do(Qi.h,ka.h,e),s=Do(Qi.s,ka.s,e),r=Do(Qi.l,ka.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Et;Et.NAMES=Lp;var q1=0,Ii=class extends rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=$s(),this.name="",this.blending=Er,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(i.blending=this.blending),this.side!==ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ph&&(i.blendSrc=this.blendSrc),this.blendDst!==mh&&(i.blendDst=this.blendDst),this.blendEquation!==Ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Me=class extends Ii{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=yp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new B,Fa=new Ot,Xe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qd,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=an(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array),s=an(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qd&&(t.usage=this.usage),t}};var kr=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var gc=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Y1=0,kn=new $t,Kl=new we,vr=new B,In=new di,To=new di,Oe=new B,ae=class n extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pp(t)?gc:kr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,i){return kn.makeTranslation(t,e,i),this.applyMatrix4(kn),this}scale(t,e,i){return kn.makeScale(t,e,i),this.applyMatrix4(kn),this}lookAt(t){return Kl.lookAt(t),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(In.min,To.min),In.expandByPoint(Oe),Oe.addVectors(In.max,To.max),In.expandByPoint(Oe)):(In.expandByPoint(To.min),In.expandByPoint(To.max))}In.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let d=0,l=a.count;d<l;d++)Oe.fromBufferAttribute(a,d),c&&(vr.fromBufferAttribute(t,d),Oe.add(vr)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new B,c[R]=new B;let d=new B,l=new B,h=new B,u=new Ot,f=new Ot,p=new Ot,x=new B,m=new B;function g(R,S,w){d.fromBufferAttribute(i,R),l.fromBufferAttribute(i,S),h.fromBufferAttribute(i,w),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,w),l.sub(d),h.sub(d),f.sub(u),p.sub(u);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(x.copy(l).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(P),m.copy(h).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(P),a[R].add(x),a[S].add(x),a[w].add(x),c[R].add(m),c[S].add(m),c[w].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,S=T.length;R<S;++R){let w=T[R],P=w.start,N=w.count;for(let U=P,O=P+N;U<O;U+=3)g(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new B,M=new B,A=new B,v=new B;function E(R){A.fromBufferAttribute(s,R),v.copy(A);let S=a[R];b.copy(S),b.sub(A.multiplyScalar(A.dot(S))).normalize(),M.crossVectors(v,S);let P=M.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,P)}for(let R=0,S=T.length;R<S;++R){let w=T[R],P=w.start,N=w.count;for(let U=P,O=P+N;U<O;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,d=new B,l=new B,h=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),d.fromBufferAttribute(i,m),a.add(l),c.add(l),d.add(l),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,d.x,d.y,d.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),i.setXYZ(u+0,l.x,l.y,l.z),i.setXYZ(u+1,l.x,l.y,l.z),i.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){let d=a.array,l=a.itemSize,h=a.normalized,u=new d.constructor(c.length*l),f=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*l;for(let g=0;g<l;g++)u[p++]=d[f++]}return new Xe(u,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],d=t(c,i);e.setAttribute(a,d)}let r=this.morphAttributes;for(let a in r){let c=[],d=r[a];for(let l=0,h=d.length;l<h;l++){let u=d[l],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let d=o[a];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let d in c)c[d]!==void 0&&(t[d]=c[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let d=i[c];t.data.attributes[c]=d.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],l=[];for(let h=0,u=d.length;h<u;h++){let f=d[h];l.push(f.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let d in s){let l=s[d];this.setAttribute(d,l.clone(e))}let r=t.morphAttributes;for(let d in r){let l=[],h=r[d];for(let u=0,f=h.length;u<f;u++)l.push(h[u].clone(e));this.morphAttributes[d]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let d=0,l=o.length;d<l;d++){let h=o[d];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new $t,As=new ks,Ba=new Jn,vf=new B,Oa=new B,za=new B,Va=new B,jl=new B,Ha=new B,_f=new B,Ga=new B,Xt=class extends we{constructor(t=new ae,e=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ha.set(0,0,0);for(let c=0,d=r.length;c<d;c++){let l=a[c],h=r[c];l!==0&&(jl.fromBufferAttribute(h,t),o?Ha.addScaledVector(jl,l):Ha.addScaledVector(jl.sub(e),l))}e.add(Ha)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(Ba.containsPoint(As.origin)===!1&&(As.intersectSphere(Ba,vf)===null||As.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(yf.copy(r).invert(),As.copy(t.ray).applyMatrix4(yf),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,d=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=T,A=b;M<A;M+=3){let v=a.getX(M),E=a.getX(M+1),R=a.getX(M+2);s=Wa(this,g,t,i,d,l,h,v,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let T=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=Wa(this,o,t,i,d,l,h,T,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=T,A=b;M<A;M+=3){let v=M,E=M+1,R=M+2;s=Wa(this,g,t,i,d,l,h,v,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let T=m,b=m+1,M=m+2;s=Wa(this,o,t,i,d,l,h,T,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Z1(n,t,e,i,s,r,o,a){let c;if(t.side===mn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ss,a),c===null)return null;Ga.copy(a),Ga.applyMatrix4(n.matrixWorld);let d=e.ray.origin.distanceTo(Ga);return d<e.near||d>e.far?null:{distance:d,point:Ga.clone(),object:n}}function Wa(n,t,e,i,s,r,o,a,c,d){n.getVertexPosition(a,Oa),n.getVertexPosition(c,za),n.getVertexPosition(d,Va);let l=Z1(n,t,e,i,Oa,za,Va,_f);if(l){let h=new B;Ti.getBarycoord(_f,Oa,za,Va,h),s&&(l.uv=Ti.getInterpolatedAttribute(s,a,c,d,h,new Ot)),r&&(l.uv1=Ti.getInterpolatedAttribute(r,a,c,d,h,new Ot)),o&&(l.normal=Ti.getInterpolatedAttribute(o,a,c,d,h,new B),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:c,c:d,normal:new B,materialIndex:0};Ti.getNormal(Oa,za,Va,u.normal),l.face=u,l.barycoord=h}return l}var ve=class n extends ae{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],d=[],l=[],h=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(h,2));function p(x,m,g,T,b,M,A,v,E,R,S){let w=M/E,P=A/R,N=M/2,U=A/2,O=v/2,z=E+1,V=R+1,J=0,H=0,ht=new B;for(let pt=0;pt<V;pt++){let st=pt*P-U;for(let Mt=0;Mt<z;Mt++){let y=Mt*w-N;ht[x]=y*T,ht[m]=st*b,ht[g]=O,d.push(ht.x,ht.y,ht.z),ht[x]=0,ht[m]=0,ht[g]=v>0?1:-1,l.push(ht.x,ht.y,ht.z),h.push(Mt/E),h.push(1-pt/R),J+=1}}for(let pt=0;pt<R;pt++)for(let st=0;st<E;st++){let Mt=u+st+z*pt,y=u+st+z*(pt+1),_=u+(st+1)+z*(pt+1),C=u+(st+1)+z*pt;c.push(Mt,y,C),c.push(y,_,C),H+=6}a.addGroup(f,H,S),f+=H,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function cn(n){let t={};for(let e=0;e<n.length;e++){let i=Fr(n[e]);for(let s in i)t[s]=i[s]}return t}function J1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Dp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var K1={clone:Fr,merge:cn},j1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Ii{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j1,this.fragmentShader=Q1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=J1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},xc=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new B,Mf=new Ot,bf=new Ot,pn=class extends xc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Mf,bf),e.subVectors(bf,Mf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,d=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/d,s*=o.width/c,i*=o.height/d}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_r=-90,Mr=1,iu=class extends we{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(_r,Mr,t,e);s.layers=this.layers,this.add(s);let r=new pn(_r,Mr,t,e);r.layers=this.layers,this.add(r);let o=new pn(_r,Mr,t,e);o.layers=this.layers,this.add(o);let a=new pn(_r,Mr,t,e);a.layers=this.layers,this.add(a);let c=new pn(_r,Mr,t,e);c.layers=this.layers,this.add(c);let d=new pn(_r,Mr,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let d of e)this.remove(d);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===dc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,d,l]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,d),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,l),t.setRenderTarget(h,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},yc=class extends xn{constructor(t,e,i,s,r,o,a,c,d,l){t=t!==void 0?t:[],e=e!==void 0?e:Lr,super(t,e,i,s,r,o,a,c,d,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},su=class extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new yc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ui}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ve(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:ns});r.uniforms.tEquirect.value=e;let o=new Xt(s,r),a=e.minFilter;return e.minFilter===Us&&(e.minFilter=ui),new iu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ql=new B,tx=new B,ex=new Kt,Yn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ql.subVectors(i,e).cross(tx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ql),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ex.getNormalMatrix(t),s=this.coplanarPoint(Ql).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new Jn,Xa=new B,zo=class{constructor(t=new Yn,e=new Yn,i=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],d=s[4],l=s[5],h=s[6],u=s[7],f=s[8],p=s[9],x=s[10],m=s[11],g=s[12],T=s[13],b=s[14],M=s[15];if(i[0].setComponents(c-r,u-d,m-f,M-g).normalize(),i[1].setComponents(c+r,u+d,m+f,M+g).normalize(),i[2].setComponents(c+o,u+l,m+p,M+T).normalize(),i[3].setComponents(c-o,u-l,m-p,M-T).normalize(),i[4].setComponents(c-a,u-h,m-x,M-b).normalize(),e===Ai)i[5].setComponents(c+a,u+h,m+x,M+b).normalize();else if(e===dc)i[5].setComponents(a,h,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Up(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function nx(n){let t=new WeakMap;function e(a,c){let d=a.array,l=a.usage,h=d.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,d,l),a.onUploadCallback();let f;if(d instanceof Float32Array)f=n.FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=n.SHORT;else if(d instanceof Uint32Array)f=n.UNSIGNED_INT;else if(d instanceof Int32Array)f=n.INT;else if(d instanceof Int8Array)f=n.BYTE;else if(d instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,d){let l=c.array,h=c.updateRanges;if(n.bindBuffer(d,a),h.length===0)n.bufferSubData(d,0,l);else{h.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<h.length;f++){let p=h[u],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,h[u]=x)}h.length=u+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];n.bufferSubData(d,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let d=t.get(a);if(d===void 0)t.set(a,e(a,c));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,a,c),d.version=a.version}}return{get:s,remove:r,update:o}}var $e=class n extends ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),d=a+1,l=c+1,h=t/a,u=e/c,f=[],p=[],x=[],m=[];for(let g=0;g<l;g++){let T=g*u-o;for(let b=0;b<d;b++){let M=b*h-r;p.push(M,-T,0),x.push(0,0,1),m.push(b/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let T=0;T<a;T++){let b=T+d*g,M=T+d*(g+1),A=T+1+d*(g+1),v=T+1+d*g;f.push(b,M,v),f.push(M,A,v)}this.setIndex(f),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lx=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ux=`#ifdef USE_BATCHING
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
#endif`,dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gx=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cx=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ty=`PhysicalMaterial material;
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
#endif`,ey=`struct PhysicalMaterial {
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
}`,ny=`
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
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
#endif`,sy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ry=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,py=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,my=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`#ifdef USE_MORPHTARGETS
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
#endif`,vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,My=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ty=`#ifdef USE_NORMALMAP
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
#endif`,Ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vy=`float getShadowMask() {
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
}`,Hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,$y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`#include <common>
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
}`,lv=`#if DEPTH_PACKING == 3200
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
}`,hv=`#define DISTANCE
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
}`,uv=`#define DISTANCE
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,xv=`uniform vec3 diffuse;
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
}`,yv=`#define LAMBERT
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
}`,vv=`#define LAMBERT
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
}`,_v=`#define MATCAP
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
}`,Mv=`#define MATCAP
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
}`,bv=`#define NORMAL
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
}`,Sv=`#define NORMAL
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
}`,wv=`#define PHONG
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
}`,Tv=`#define PHONG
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
}`,Av=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
}`,Cv=`#define TOON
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
}`,Rv=`#define TOON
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
}`,Iv=`uniform float size;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Dv=`uniform vec3 color;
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
}`,Uv=`uniform float rotation;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:ix,alphahash_pars_fragment:sx,alphamap_fragment:rx,alphamap_pars_fragment:ox,alphatest_fragment:ax,alphatest_pars_fragment:cx,aomap_fragment:lx,aomap_pars_fragment:hx,batching_pars_vertex:ux,batching_vertex:dx,begin_vertex:fx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:xx,clipping_planes_fragment:yx,clipping_planes_pars_fragment:vx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:Mx,color_fragment:bx,color_pars_fragment:Sx,color_pars_vertex:wx,color_vertex:Tx,common:Ax,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:Cx,displacementmap_pars_vertex:Rx,displacementmap_vertex:Ix,emissivemap_fragment:Px,emissivemap_pars_fragment:Lx,colorspace_fragment:Dx,colorspace_pars_fragment:Ux,envmap_fragment:Nx,envmap_common_pars_fragment:kx,envmap_pars_fragment:Fx,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Zx,envmap_vertex:Ox,fog_vertex:zx,fog_pars_vertex:Vx,fog_fragment:Hx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:qx,lights_pars_begin:Yx,lights_toon_fragment:Jx,lights_toon_pars_fragment:Kx,lights_phong_fragment:jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:ty,lights_physical_pars_fragment:ey,lights_fragment_begin:ny,lights_fragment_maps:iy,lights_fragment_end:sy,logdepthbuf_fragment:ry,logdepthbuf_pars_fragment:oy,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:cy,map_fragment:ly,map_pars_fragment:hy,map_particle_fragment:uy,map_particle_pars_fragment:dy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:py,morphinstance_vertex:my,morphcolor_vertex:gy,morphnormal_vertex:xy,morphtarget_pars_vertex:yy,morphtarget_vertex:vy,normal_fragment_begin:_y,normal_fragment_maps:My,normal_pars_fragment:by,normal_pars_vertex:Sy,normal_vertex:wy,normalmap_pars_fragment:Ty,clearcoat_normal_fragment_begin:Ay,clearcoat_normal_fragment_maps:Ey,clearcoat_pars_fragment:Cy,iridescence_pars_fragment:Ry,opaque_fragment:Iy,packing:Py,premultiplied_alpha_fragment:Ly,project_vertex:Dy,dithering_fragment:Uy,dithering_pars_fragment:Ny,roughnessmap_fragment:ky,roughnessmap_pars_fragment:Fy,shadowmap_pars_fragment:By,shadowmap_pars_vertex:Oy,shadowmap_vertex:zy,shadowmask_pars_fragment:Vy,skinbase_vertex:Hy,skinning_pars_vertex:Gy,skinning_vertex:Wy,skinnormal_vertex:Xy,specularmap_fragment:$y,specularmap_pars_fragment:qy,tonemapping_fragment:Yy,tonemapping_pars_fragment:Zy,transmission_fragment:Jy,transmission_pars_fragment:Ky,uv_pars_fragment:jy,uv_pars_vertex:Qy,uv_vertex:tv,worldpos_vertex:ev,background_vert:nv,background_frag:iv,backgroundCube_vert:sv,backgroundCube_frag:rv,cube_vert:ov,cube_frag:av,depth_vert:cv,depth_frag:lv,distanceRGBA_vert:hv,distanceRGBA_frag:uv,equirect_vert:dv,equirect_frag:fv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:xv,meshlambert_vert:yv,meshlambert_frag:vv,meshmatcap_vert:_v,meshmatcap_frag:Mv,meshnormal_vert:bv,meshnormal_frag:Sv,meshphong_vert:wv,meshphong_frag:Tv,meshphysical_vert:Av,meshphysical_frag:Ev,meshtoon_vert:Cv,meshtoon_frag:Rv,points_vert:Iv,points_frag:Pv,shadow_vert:Lv,shadow_frag:Dv,sprite_vert:Uv,sprite_frag:Nv},Tt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},hi={basic:{uniforms:cn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:cn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Et(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:cn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:cn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:cn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Et(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:cn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:cn([Tt.points,Tt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:cn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:cn([Tt.common,Tt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:cn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:cn([Tt.sprite,Tt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:cn([Tt.common,Tt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:cn([Tt.lights,Tt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};hi.physical={uniforms:cn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var $a={r:0,b:0,g:0},Cs=new vn,kv=new $t;function Fv(n,t,e,i,s,r,o){let a=new Et(0),c=r===!0?0:1,d,l,h=null,u=0,f=null;function p(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?e:t).get(b)),b}function x(T){let b=!1,M=p(T);M===null?g(a,c):M&&M.isColor&&(g(M,1),b=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,b){let M=p(b);M&&(M.isCubeTexture||M.mapping===Vc)?(l===void 0&&(l=new Xt(new ve(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Fr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,v,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Cs.copy(b.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),l.material.uniforms.envMap.value=M,l.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(kv.makeRotationFromEuler(Cs)),l.material.toneMapped=Qt.getTransfer(M.colorSpace)!==he,(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(d===void 0&&(d=new Xt(new $e(2,2),new nn({name:"BackgroundMaterial",uniforms:Fr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=M,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.toneMapped=Qt.getTransfer(M.colorSpace)!==he,M.matrixAutoUpdate===!0&&M.updateMatrix(),d.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null))}function g(T,b){T.getRGB($a,Dp(n)),i.buffers.color.setClear($a.r,$a.g,$a.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),c=b,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,g(a,c)},render:x,addToRenderList:m}}function Bv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(w,P,N,U,O){let z=!1,V=h(U,N,P);r!==V&&(r=V,d(r.object)),z=f(w,U,N,O),z&&p(w,U,N,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(w,P,N,U),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function d(w){return n.bindVertexArray(w)}function l(w){return n.deleteVertexArray(w)}function h(w,P,N){let U=N.wireframe===!0,O=i[w.id];O===void 0&&(O={},i[w.id]=O);let z=O[P.id];z===void 0&&(z={},O[P.id]=z);let V=z[U];return V===void 0&&(V=u(c()),z[U]=V),V}function u(w){let P=[],N=[],U=[];for(let O=0;O<e;O++)P[O]=0,N[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:U,object:w,attributes:{},index:null}}function f(w,P,N,U){let O=r.attributes,z=P.attributes,V=0,J=N.getAttributes();for(let H in J)if(J[H].location>=0){let pt=O[H],st=z[H];if(st===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(st=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(st=w.instanceColor)),pt===void 0||pt.attribute!==st||st&&pt.data!==st.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function p(w,P,N,U){let O={},z=P.attributes,V=0,J=N.getAttributes();for(let H in J)if(J[H].location>=0){let pt=z[H];pt===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(pt=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(pt=w.instanceColor));let st={};st.attribute=pt,pt&&pt.data&&(st.data=pt.data),O[H]=st,V++}r.attributes=O,r.attributesNum=V,r.index=U}function x(){let w=r.newAttributes;for(let P=0,N=w.length;P<N;P++)w[P]=0}function m(w){g(w,0)}function g(w,P){let N=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;N[w]=1,U[w]===0&&(n.enableVertexAttribArray(w),U[w]=1),O[w]!==P&&(n.vertexAttribDivisor(w,P),O[w]=P)}function T(){let w=r.newAttributes,P=r.enabledAttributes;for(let N=0,U=P.length;N<U;N++)P[N]!==w[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function b(w,P,N,U,O,z,V){V===!0?n.vertexAttribIPointer(w,P,N,O,z):n.vertexAttribPointer(w,P,N,U,O,z)}function M(w,P,N,U){x();let O=U.attributes,z=N.getAttributes(),V=P.defaultAttributeValues;for(let J in z){let H=z[J];if(H.location>=0){let ht=O[J];if(ht===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(ht=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(ht=w.instanceColor)),ht!==void 0){let pt=ht.normalized,st=ht.itemSize,Mt=t.get(ht);if(Mt===void 0)continue;let y=Mt.buffer,_=Mt.type,C=Mt.bytesPerElement,L=_===n.INT||_===n.UNSIGNED_INT||ht.gpuType===Vu;if(ht.isInterleavedBufferAttribute){let k=ht.data,W=k.stride,q=ht.offset;if(k.isInstancedInterleavedBuffer){for(let it=0;it<H.locationSize;it++)g(H.location+it,k.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let it=0;it<H.locationSize;it++)m(H.location+it);n.bindBuffer(n.ARRAY_BUFFER,y);for(let it=0;it<H.locationSize;it++)b(H.location+it,st/H.locationSize,_,pt,W*C,(q+st/H.locationSize*it)*C,L)}else{if(ht.isInstancedBufferAttribute){for(let k=0;k<H.locationSize;k++)g(H.location+k,ht.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let k=0;k<H.locationSize;k++)m(H.location+k);n.bindBuffer(n.ARRAY_BUFFER,y);for(let k=0;k<H.locationSize;k++)b(H.location+k,st/H.locationSize,_,pt,st*C,st/H.locationSize*k*C,L)}}else if(V!==void 0){let pt=V[J];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(H.location,pt);break;case 3:n.vertexAttrib3fv(H.location,pt);break;case 4:n.vertexAttrib4fv(H.location,pt);break;default:n.vertexAttrib1fv(H.location,pt)}}}}T()}function A(){R();for(let w in i){let P=i[w];for(let N in P){let U=P[N];for(let O in U)l(U[O].object),delete U[O];delete P[N]}delete i[w]}}function v(w){if(i[w.id]===void 0)return;let P=i[w.id];for(let N in P){let U=P[N];for(let O in U)l(U[O].object),delete U[O];delete P[N]}delete i[w.id]}function E(w){for(let P in i){let N=i[P];if(N[w.id]===void 0)continue;let U=N[w.id];for(let O in U)l(U[O].object),delete U[O];delete N[w.id]}}function R(){S(),o=!0,r!==s&&(r=s,d(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function Ov(n,t,e){let i;function s(d){i=d}function r(d,l){n.drawArrays(i,d,l),e.update(l,i,1)}function o(d,l,h){h!==0&&(n.drawArraysInstanced(i,d,l,h),e.update(l,i,h))}function a(d,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];e.update(f,i,1)}function c(d,l,h,u){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)o(d[p],l[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(i,d,0,l,0,u,0,h);let p=0;for(let x=0;x<h;x++)p+=l[x]*u[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function zv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Fn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Jo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Ci&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zn&&!R)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",l=c(d);l!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",l,"instead."),d=l);let h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,v=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:A,maxSamples:v}}function Vv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Yn,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=l(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!m)r?l(null):d();else{let T=r?0:i,b=T*4,M=g.clippingState||null;c.value=M,M=l(p,u,b,f);for(let A=0;A!==b;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function d(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(h,u,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=f+x*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=f;b!==x;++b,M+=4)o.copy(h[b]).applyMatrix4(T,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Hv(n){let t=new WeakMap;function e(o,a){return a===Sh?o.mapping=Lr:a===wh&&(o.mapping=Dr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sh||a===wh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let d=new su(c.height);return d.fromEquirectangularTexture(n,o),t.set(o,d),o.addEventListener("dispose",s),e(d.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Br=class extends xc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tr=4,Sf=[.125,.215,.35,.446,.526,.582],Ls=20,th=new Br,wf=new Et,eh=null,nh=0,ih=0,sh=!1,Is=(1+Math.sqrt(5))/2,br=1/Is,Tf=[new B(-Is,br,0),new B(Is,br,0),new B(-br,0,Is),new B(br,0,Is),new B(0,Is,-br),new B(0,Is,br),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],vc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){eh=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(eh,nh,ih),this._renderer.xr.enabled=sh,t.scissorTest=!1,qa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Lr||t.mapping===Dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),eh=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Jo,format:Fn,colorSpace:Gr,depthBuffer:!1},s=Af(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gv(r)),this._blurMaterial=Wv(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,th)}_sceneToCubeUV(t,e,i,s){let a=new pn(90,1,e,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(wf),l.toneMapping=is,l.autoClear=!1;let f=new Me({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),p=new Xt(new ve,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(wf),x=!0);for(let g=0;g<6;g++){let T=g%3;T===0?(a.up.set(0,c[g],0),a.lookAt(d[g],0,0)):T===1?(a.up.set(0,0,c[g]),a.lookAt(0,d[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,d[g]));let b=this._cubeSize;qa(s,T*b,g>2?b:0,b,b),l.setRenderTarget(s),x&&l.render(p,a),l.render(t,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Lr||t.mapping===Dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ef());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;qa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,th)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tf[(s-r-1)%Tf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,h=new Xt(this._lodPlanes[s],d),u=d.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ls-1),x=r/p,m=isFinite(r)?1+Math.floor(l*x):Ls;m>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ls}`);let g=[],T=0;for(let E=0;E<Ls;++E){let R=E/x,S=Math.exp(-R*R/2);g.push(S),E===0?T+=S:E<m&&(T+=2*S)}for(let E=0;E<g.length;E++)g[E]=g[E]/T;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-i;let M=this._sizeLods[s],A=3*M*(s>b-Tr?s-b+Tr:0),v=4*(this._cubeSize-M);qa(e,A,v,3*M,2*M),c.setRenderTarget(e),c.render(h,th)}};function Gv(n){let t=[],e=[],i=[],s=n,r=n-Tr+1+Sf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Tr?c=Sf[o-n+Tr-1]:o===0&&(c=0),i.push(c);let d=1/(a-2),l=-d,h=1+d,u=[l,l,h,l,h,h,l,l,h,h,l,h],f=6,p=6,x=3,m=2,g=1,T=new Float32Array(x*p*f),b=new Float32Array(m*p*f),M=new Float32Array(g*p*f);for(let v=0;v<f;v++){let E=v%3*2/3-1,R=v>2?0:-1,S=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];T.set(S,x*p*v),b.set(u,m*p*v);let w=[v,v,v,v,v,v];M.set(w,g*p*v)}let A=new ae;A.setAttribute("position",new Xe(T,x)),A.setAttribute("uv",new Xe(b,m)),A.setAttribute("faceIndex",new Xe(M,g)),t.push(A),s>Tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Af(n,t,e){let i=new Ri(n,t,e);return i.texture.mapping=Vc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Wv(n,t,e){let i=new Float32Array(Ls),s=new B(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Ef(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Cf(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Zu(){return`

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
	`}function Xv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,d=c===Sh||c===wh,l=c===Lr||c===Dr;if(d||l){let h=t.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new vc(n)),h=d?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return d&&f&&f.height>0||l&&f&&s(f)?(e===null&&(e=new vc(n)),h=d?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,d=6;for(let l=0;l<d;l++)a[l]!==void 0&&c++;return c===d}function r(a){let c=a.target;c.removeEventListener("dispose",r);let d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function $v(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Io("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qv(n,t,e,i){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(h){let u=h.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER);let f=h.morphAttributes;for(let p in f){let x=f[p];for(let m=0,g=x.length;m<g;m++)t.update(x[m],n.ARRAY_BUFFER)}}function d(h){let u=[],f=h.index,p=h.attributes.position,x=0;if(f!==null){let T=f.array;x=f.version;for(let b=0,M=T.length;b<M;b+=3){let A=T[b+0],v=T[b+1],E=T[b+2];u.push(A,v,v,E,E,A)}}else if(p!==void 0){let T=p.array;x=p.version;for(let b=0,M=T.length/3-1;b<M;b+=3){let A=b+0,v=b+1,E=b+2;u.push(A,v,v,E,E,A)}}else return;let m=new(Pp(u)?gc:kr)(u,1);m.version=x;let g=r.get(h);g&&t.remove(g),r.set(h,m)}function l(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&d(h)}else d(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:l}}function Yv(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function d(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,u*o,p),e.update(f,i,p))}function l(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];e.update(m,i,1)}function h(u,f,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)d(u[g]/o,f[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,x,0,p);let g=0;for(let T=0;T<p;T++)g+=f[T]*x[T];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=d,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function Zv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Jv(n,t,e){let i=new WeakMap,s=new ie;function r(o,a,c){let d=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=i.get(a);if(u===void 0||u.count!==h){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*A*4*h),E=new mc(v,M,A,h);E.type=Zn,E.needsUpdate=!0;let R=b*4;for(let w=0;w<h;w++){let P=m[w],N=g[w],U=T[w],O=M*A*4*w;for(let z=0;z<P.count;z++){let V=z*R;f===!0&&(s.fromBufferAttribute(P,z),v[O+V+0]=s.x,v[O+V+1]=s.y,v[O+V+2]=s.z,v[O+V+3]=0),p===!0&&(s.fromBufferAttribute(N,z),v[O+V+4]=s.x,v[O+V+5]=s.y,v[O+V+6]=s.z,v[O+V+7]=0),x===!0&&(s.fromBufferAttribute(U,z),v[O+V+8]=s.x,v[O+V+9]=s.y,v[O+V+10]=s.z,v[O+V+11]=U.itemSize===4?s.w:1)}}u={count:h,texture:E,size:new Ot(M,A)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<d.length;x++)f+=d[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",d)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Kv(n,t,e,i){let s=new WeakMap;function r(c){let d=i.render.frame,l=c.geometry,h=t.get(c,l);if(s.get(h)!==d&&(t.update(h),s.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==d&&(u.update(),s.set(u,d))}return h}function o(){s=new WeakMap}function a(c){let d=c.target;d.removeEventListener("dispose",a),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}var _c=class extends xn{constructor(t,e,i,s,r,o,a,c,d,l=Cr){if(l!==Cr&&l!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===Cr&&(i=Ns),i===void 0&&l===Nr&&(i=Ur),super(null,s,r,o,a,c,l,i,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pn,this.minFilter=c!==void 0?c:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Np=new xn,Rf=new _c(1,1),kp=new mc,Fp=new nu,Bp=new yc,If=[],Pf=[],Lf=new Float32Array(16),Df=new Float32Array(9),Uf=new Float32Array(4);function Wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ne(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Gc(n,t){let e=Pf[t];e===void 0&&(e=new Int32Array(t),Pf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function jv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function n_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Ne(e,i))return;Uf.set(i),n.uniformMatrix2fv(this.addr,!1,Uf),ke(e,i)}}function i_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Ne(e,i))return;Df.set(i),n.uniformMatrix3fv(this.addr,!1,Df),ke(e,i)}}function s_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Ne(e,i))return;Lf.set(i),n.uniformMatrix4fv(this.addr,!1,Lf),ke(e,i)}}function r_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function l_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function f_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Rf.compareFunction=Ip,r=Rf):r=Np,e.setTexture2D(t||r,s)}function p_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Fp,s)}function m_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bp,s)}function g_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||kp,s)}function x_(n){switch(n){case 5126:return jv;case 35664:return Qv;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return c_;case 5125:return l_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function y_(n,t){n.uniform1fv(this.addr,t)}function v_(n,t){let e=Wr(t,this.size,2);n.uniform2fv(this.addr,e)}function __(n,t){let e=Wr(t,this.size,3);n.uniform3fv(this.addr,e)}function M_(n,t){let e=Wr(t,this.size,4);n.uniform4fv(this.addr,e)}function b_(n,t){let e=Wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function S_(n,t){let e=Wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function w_(n,t){let e=Wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function T_(n,t){n.uniform1iv(this.addr,t)}function A_(n,t){n.uniform2iv(this.addr,t)}function E_(n,t){n.uniform3iv(this.addr,t)}function C_(n,t){n.uniform4iv(this.addr,t)}function R_(n,t){n.uniform1uiv(this.addr,t)}function I_(n,t){n.uniform2uiv(this.addr,t)}function P_(n,t){n.uniform3uiv(this.addr,t)}function L_(n,t){n.uniform4uiv(this.addr,t)}function D_(n,t,e){let i=this.cache,s=t.length,r=Gc(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Np,r[o])}function U_(n,t,e){let i=this.cache,s=t.length,r=Gc(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Fp,r[o])}function N_(n,t,e){let i=this.cache,s=t.length,r=Gc(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bp,r[o])}function k_(n,t,e){let i=this.cache,s=t.length,r=Gc(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kp,r[o])}function F_(n){switch(n){case 5126:return y_;case 35664:return v_;case 35665:return __;case 35666:return M_;case 35674:return b_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return E_;case 35669:case 35673:return C_;case 5125:return R_;case 36294:return I_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return k_}}var ru=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=x_(e.type)}},ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},rh=/(\w+)(\])?(\[|\.)?/g;function Nf(n,t){n.seq.push(t),n.map[t.id]=t}function B_(n,t,e){let i=n.name,s=i.length;for(rh.lastIndex=0;;){let r=rh.exec(i),o=rh.lastIndex,a=r[1],c=r[2]==="]",d=r[3];if(c&&(a=a|0),d===void 0||d==="["&&o+2===s){Nf(e,d===void 0?new ru(a,n,t):new ou(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new au(a),Nf(e,h)),e=h}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);B_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function kf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var O_=37297,z_=0;function V_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ff=new Kt;function H_(n){Qt._getMatrix(Ff,Qt.workingColorSpace,n);let t=`mat3( ${Ff.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case Hc:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+V_(n.getShaderSource(t),o)}else return s}function G_(n,t){let e=H_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function W_(n,t){let e;switch(t){case Qg:e="Linear";break;case t1:e="Reinhard";break;case e1:e="Cineon";break;case n1:e="ACESFilmic";break;case s1:e="AgX";break;case r1:e="Neutral";break;case i1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ya=new B;function X_(){Qt.getLuminanceCoefficients(Ya);let n=Ya.x.toFixed(4),t=Ya.y.toFixed(4),e=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function q_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Y_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Po(n){return n!==""}function Of(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(n){return n.replace(Z_,K_)}var J_=new Map;function K_(n,t){let e=jt[t];if(e===void 0){let i=J_.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return cu(e)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(n){return n.replace(j_,Q_)}function Q_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function t2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function e2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Lr:case Dr:t="ENVMAP_TYPE_CUBE";break;case Vc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Dr&&(t="ENVMAP_MODE_REFRACTION"),t}function i2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case yp:t="ENVMAP_BLENDING_MULTIPLY";break;case Kg:t="ENVMAP_BLENDING_MIX";break;case jg:t="ENVMAP_BLENDING_ADD";break}return t}function s2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function r2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=t2(e),d=e2(e),l=n2(e),h=i2(e),u=s2(e),f=$_(e),p=q_(r),x=s.createProgram(),m,g,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Po).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Po).join(`
`),g.length>0&&(g+=`
`)):(m=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),g=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?jt.tonemapping_pars_fragment:"",e.toneMapping!==is?W_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),X_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),o=cu(o),o=Of(o,e),o=zf(o,e),a=cu(a),a=Of(a,e),a=zf(a,e),o=Vf(o),a=Vf(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=T+m+o,M=T+g+a,A=kf(s,s.VERTEX_SHADER,b),v=kf(s,s.FRAGMENT_SHADER,M);s.attachShader(x,A),s.attachShader(x,v),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(v).trim(),z=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,v);else{let J=Bf(s,A,"vertex"),H=Bf(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+J+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||O==="")&&(V=!1);V&&(P.diagnostics={runnable:z,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:O,prefix:g}})}s.deleteShader(A),s.deleteShader(v),R=new Ir(s,x),S=Y_(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,O_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=v,this}var o2=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new hu(t),e.set(t,i)),i}},hu=class{constructor(t){this.id=o2++,this.code=t,this.usedTimes=0}};function a2(n,t,e,i,s,r,o){let a=new Oo,c=new lu,d=new Set,l=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return d.add(S),S===0?"uv":`uv${S}`}function m(S,w,P,N,U){let O=N.fog,z=U.geometry,V=S.isMeshStandardMaterial?N.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),H=J&&J.mapping===Vc?J.image.height:null,ht=p[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let pt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,st=pt!==void 0?pt.length:0,Mt=0;z.morphAttributes.position!==void 0&&(Mt=1),z.morphAttributes.normal!==void 0&&(Mt=2),z.morphAttributes.color!==void 0&&(Mt=3);let y,_,C,L;if(ht){let ee=hi[ht];y=ee.vertexShader,_=ee.fragmentShader}else y=S.vertexShader,_=S.fragmentShader,c.update(S),C=c.getVertexShaderID(S),L=c.getFragmentShaderID(S);let k=n.getRenderTarget(),W=n.state.buffers.depth.getReversed(),q=U.isInstancedMesh===!0,it=U.isBatchedMesh===!0,rt=!!S.map,dt=!!S.matcap,gt=!!J,G=!!S.aoMap,St=!!S.lightMap,xt=!!S.bumpMap,ct=!!S.normalMap,yt=!!S.displacementMap,Vt=!!S.emissiveMap,Ct=!!S.metalnessMap,F=!!S.roughnessMap,I=S.anisotropy>0,X=S.clearcoat>0,j=S.dispersion>0,ot=S.iridescence>0,nt=S.sheen>0,ut=S.transmission>0,vt=I&&!!S.anisotropyMap,wt=X&&!!S.clearcoatMap,Wt=X&&!!S.clearcoatNormalMap,mt=X&&!!S.clearcoatRoughnessMap,At=ot&&!!S.iridescenceMap,Dt=ot&&!!S.iridescenceThicknessMap,Ht=nt&&!!S.sheenColorMap,It=nt&&!!S.sheenRoughnessMap,Yt=!!S.specularMap,Lt=!!S.specularColorMap,te=!!S.specularIntensityMap,$=ut&&!!S.transmissionMap,bt=ut&&!!S.thicknessMap,et=!!S.gradientMap,lt=!!S.alphaMap,K=S.alphaTest>0,at=!!S.alphaHash,Ft=!!S.extensions,le=is;S.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(le=n.toneMapping);let xe={shaderID:ht,shaderType:S.type,shaderName:S.name,vertexShader:y,fragmentShader:_,defines:S.defines,customVertexShaderID:C,customFragmentShaderID:L,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:it,batchingColor:it&&U._colorsTexture!==null,instancing:q,instancingColor:q&&U.instanceColor!==null,instancingMorph:q&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Gr,alphaToCoverage:!!S.alphaToCoverage,map:rt,matcap:dt,envMap:gt,envMapMode:gt&&J.mapping,envMapCubeUVHeight:H,aoMap:G,lightMap:St,bumpMap:xt,normalMap:ct,displacementMap:u&&yt,emissiveMap:Vt,normalMapObjectSpace:ct&&S.normalMapType===h1,normalMapTangentSpace:ct&&S.normalMapType===Rp,metalnessMap:Ct,roughnessMap:F,anisotropy:I,anisotropyMap:vt,clearcoat:X,clearcoatMap:wt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:mt,dispersion:j,iridescence:ot,iridescenceMap:At,iridescenceThicknessMap:Dt,sheen:nt,sheenColorMap:Ht,sheenRoughnessMap:It,specularMap:Yt,specularColorMap:Lt,specularIntensityMap:te,transmission:ut,transmissionMap:$,thicknessMap:bt,gradientMap:et,opaque:S.transparent===!1&&S.blending===Er&&S.alphaToCoverage===!1,alphaMap:lt,alphaTest:K,alphaHash:at,combine:S.combine,mapUv:rt&&x(S.map.channel),aoMapUv:G&&x(S.aoMap.channel),lightMapUv:St&&x(S.lightMap.channel),bumpMapUv:xt&&x(S.bumpMap.channel),normalMapUv:ct&&x(S.normalMap.channel),displacementMapUv:yt&&x(S.displacementMap.channel),emissiveMapUv:Vt&&x(S.emissiveMap.channel),metalnessMapUv:Ct&&x(S.metalnessMap.channel),roughnessMapUv:F&&x(S.roughnessMap.channel),anisotropyMapUv:vt&&x(S.anisotropyMap.channel),clearcoatMapUv:wt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:It&&x(S.sheenRoughnessMap.channel),specularMapUv:Yt&&x(S.specularMap.channel),specularColorMapUv:Lt&&x(S.specularColorMap.channel),specularIntensityMapUv:te&&x(S.specularIntensityMap.channel),transmissionMapUv:$&&x(S.transmissionMap.channel),thicknessMapUv:bt&&x(S.thicknessMap.channel),alphaMapUv:lt&&x(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ct||I),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(rt||lt),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:W,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Mt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:rt&&S.map.isVideoTexture===!0&&Qt.getTransfer(S.map.colorSpace)===he,decodeVideoTextureEmissive:Vt&&S.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(S.emissiveMap.colorSpace)===he,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ve,flipSided:S.side===mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ft&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&S.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return xe.vertexUv1s=d.has(1),xe.vertexUv2s=d.has(2),xe.vertexUv3s=d.has(3),d.clear(),xe}function g(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)w.push(P),w.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(T(w,S),b(w,S),w.push(n.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function T(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function b(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let w=p[S.type],P;if(w){let N=hi[w];P=K1.clone(N.uniforms)}else P=S.uniforms;return P}function A(S,w){let P;for(let N=0,U=l.length;N<U;N++){let O=l[N];if(O.cacheKey===w){P=O,++P.usedTimes;break}}return P===void 0&&(P=new r2(n,w,S,r),l.push(P)),P}function v(S){if(--S.usedTimes===0){let w=l.indexOf(S);l[w]=l[l.length-1],l.pop(),S.destroy()}}function E(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:M,acquireProgram:A,releaseProgram:v,releaseShaderCache:E,programs:l,dispose:R}}function c2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function l2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Gf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,u,f,p,x,m){let g=n[t];return g===void 0?(g={id:h.id,object:h,geometry:u,material:f,groupOrder:p,renderOrder:h.renderOrder,z:x,group:m},n[t]=g):(g.id=h.id,g.object=h,g.geometry=u,g.material=f,g.groupOrder=p,g.renderOrder=h.renderOrder,g.z=x,g.group=m),t++,g}function a(h,u,f,p,x,m){let g=o(h,u,f,p,x,m);f.transmission>0?i.push(g):f.transparent===!0?s.push(g):e.push(g)}function c(h,u,f,p,x,m){let g=o(h,u,f,p,x,m);f.transmission>0?i.unshift(g):f.transparent===!0?s.unshift(g):e.unshift(g)}function d(h,u){e.length>1&&e.sort(h||l2),i.length>1&&i.sort(u||Gf),s.length>1&&s.sort(u||Gf)}function l(){for(let h=t,u=n.length;h<u;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:l,sort:d}}function h2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Wf,n.set(i,[o])):s>=r.length?(o=new Wf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function u2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Et};break;case"SpotLight":e={position:new B,direction:new B,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function d2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var f2=0;function p2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function m2(n){let t=new u2,e=d2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new B);let s=new B,r=new $t,o=new $t;function a(d){let l=0,h=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,T=0,b=0,M=0,A=0,v=0,E=0;d.sort(p2);for(let S=0,w=d.length;S<w;S++){let P=d[S],N=P.color,U=P.intensity,O=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=N.r*U,h+=N.g*U,u+=N.b*U;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],U);E++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,H=e.get(P);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=P.shadow.matrix,T++}i.directional[f]=V,f++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(N).multiplyScalar(U),V.distance=O,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[x]=V;let J=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,J.updateMatrices(P),P.castShadow&&v++),i.spotLightMatrix[x]=J.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=z,M++}x++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(N).multiplyScalar(U),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=V,m++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let J=P.shadow,H=e.get(P);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,i.pointShadow[p]=H,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=P.shadow.matrix,b++}i.point[p]=V,p++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(U),V.groundColor.copy(P.groundColor).multiplyScalar(U),i.hemi[g]=V,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=u;let R=i.hash;(R.directionalLength!==f||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==g||R.numDirectionalShadows!==T||R.numPointShadows!==b||R.numSpotShadows!==M||R.numSpotMaps!==A||R.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+A-v,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=E,R.directionalLength=f,R.pointLength=p,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=g,R.numDirectionalShadows=T,R.numPointShadows=b,R.numSpotShadows=M,R.numSpotMaps=A,R.numLightProbes=E,i.version=f2++)}function c(d,l){let h=0,u=0,f=0,p=0,x=0,m=l.matrixWorldInverse;for(let g=0,T=d.length;g<T;g++){let b=d[g];if(b.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(b.isSpotLight){let M=i.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let M=i.rectArea[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let M=i.point[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Xf(n){let t=new m2(n),e=[],i=[];function s(l){d.camera=l,e.length=0,i.length=0}function r(l){e.push(l)}function o(l){i.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}let d={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function g2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xf(n),t.set(s,[a])):r>=o.length?(a=new Xf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var uu=class extends Ii{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=c1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},du=class extends Ii{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},x2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y2=`uniform sampler2D shadow_pass;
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
}`;function v2(n,t,e){let i=new zo,s=new Ot,r=new Ot,o=new ie,a=new uu({depthPacking:l1}),c=new du,d={},l=e.maxTextureSize,h={[ss]:mn,[mn]:ss,[Ve]:Ve},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:x2,fragmentShader:y2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ae;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xp;let g=this.type;this.render=function(v,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;let S=n.getRenderTarget(),w=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ns),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=g!==wi&&this.type===wi,O=g===wi&&this.type!==wi;for(let z=0,V=v.length;z<V;z++){let J=v[z],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ht=H.getFrameExtents();if(s.multiply(ht),r.copy(H.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/ht.x),s.x=r.x*ht.x,H.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/ht.y),s.y=r.y*ht.y,H.mapSize.y=r.y)),H.map===null||U===!0||O===!0){let st=this.type!==wi?{minFilter:Pn,magFilter:Pn}:{};H.map!==null&&H.map.dispose(),H.map=new Ri(s.x,s.y,st),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let pt=H.getViewportCount();for(let st=0;st<pt;st++){let Mt=H.getViewport(st);o.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),N.viewport(o),H.updateMatrices(J,st),i=H.getFrustum(),M(E,R,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===wi&&T(H,R),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(S,w,P)};function T(v,E){let R=t.update(x);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Ri(s.x,s.y)),u.uniforms.shadow_pass.value=v.map.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(E,null,R,u,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(E,null,R,f,x,null)}function b(v,E,R,S){let w=null,P=R.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(P!==void 0)w=P;else if(w=R.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let N=w.uuid,U=E.uuid,O=d[N];O===void 0&&(O={},d[N]=O);let z=O[U];z===void 0&&(z=w.clone(),O[U]=z,E.addEventListener("dispose",A)),w=z}if(w.visible=E.visible,w.wireframe=E.wireframe,S===wi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:h[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=n.properties.get(w);N.light=R}return w}function M(v,E,R,S,w){if(v.visible===!1)return;if(v.layers.test(E.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&w===wi)&&(!v.frustumCulled||i.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,v.matrixWorld);let U=t.update(v),O=v.material;if(Array.isArray(O)){let z=U.groups;for(let V=0,J=z.length;V<J;V++){let H=z[V],ht=O[H.materialIndex];if(ht&&ht.visible){let pt=b(v,ht,S,w);v.onBeforeShadow(n,v,E,R,U,pt,H),n.renderBufferDirect(R,null,U,pt,v,H),v.onAfterShadow(n,v,E,R,U,pt,H)}}}else if(O.visible){let z=b(v,O,S,w);v.onBeforeShadow(n,v,E,R,U,z,null),n.renderBufferDirect(R,null,U,z,v,null),v.onAfterShadow(n,v,E,R,U,z,null)}}let N=v.children;for(let U=0,O=N.length;U<O;U++)M(N[U],E,R,S,w)}function A(v){v.target.removeEventListener("dispose",A);for(let R in d){let S=d[R],w=v.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var _2={[gh]:xh,[yh]:Mh,[vh]:bh,[Pr]:_h,[xh]:gh,[Mh]:yh,[bh]:vh,[_h]:Pr};function M2(n,t){function e(){let $=!1,bt=new ie,et=null,lt=new ie(0,0,0,0);return{setMask:function(K){et!==K&&!$&&(n.colorMask(K,K,K,K),et=K)},setLocked:function(K){$=K},setClear:function(K,at,Ft,le,xe){xe===!0&&(K*=le,at*=le,Ft*=le),bt.set(K,at,Ft,le),lt.equals(bt)===!1&&(n.clearColor(K,at,Ft,le),lt.copy(bt))},reset:function(){$=!1,et=null,lt.set(-1,0,0,0)}}}function i(){let $=!1,bt=!1,et=null,lt=null,K=null;return{setReversed:function(at){if(bt!==at){let Ft=t.get("EXT_clip_control");bt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let le=K;K=null,this.setClear(le)}bt=at},getReversed:function(){return bt},setTest:function(at){at?k(n.DEPTH_TEST):W(n.DEPTH_TEST)},setMask:function(at){et!==at&&!$&&(n.depthMask(at),et=at)},setFunc:function(at){if(bt&&(at=_2[at]),lt!==at){switch(at){case gh:n.depthFunc(n.NEVER);break;case xh:n.depthFunc(n.ALWAYS);break;case yh:n.depthFunc(n.LESS);break;case Pr:n.depthFunc(n.LEQUAL);break;case vh:n.depthFunc(n.EQUAL);break;case _h:n.depthFunc(n.GEQUAL);break;case Mh:n.depthFunc(n.GREATER);break;case bh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=at}},setLocked:function(at){$=at},setClear:function(at){K!==at&&(bt&&(at=1-at),n.clearDepth(at),K=at)},reset:function(){$=!1,et=null,lt=null,K=null,bt=!1}}}function s(){let $=!1,bt=null,et=null,lt=null,K=null,at=null,Ft=null,le=null,xe=null;return{setTest:function(ee){$||(ee?k(n.STENCIL_TEST):W(n.STENCIL_TEST))},setMask:function(ee){bt!==ee&&!$&&(n.stencilMask(ee),bt=ee)},setFunc:function(ee,un,Pe){(et!==ee||lt!==un||K!==Pe)&&(n.stencilFunc(ee,un,Pe),et=ee,lt=un,K=Pe)},setOp:function(ee,un,Pe){(at!==ee||Ft!==un||le!==Pe)&&(n.stencilOp(ee,un,Pe),at=ee,Ft=un,le=Pe)},setLocked:function(ee){$=ee},setClear:function(ee){xe!==ee&&(n.clearStencil(ee),xe=ee)},reset:function(){$=!1,bt=null,et=null,lt=null,K=null,at=null,Ft=null,le=null,xe=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,d=new WeakMap,l={},h={},u=new WeakMap,f=[],p=null,x=!1,m=null,g=null,T=null,b=null,M=null,A=null,v=null,E=new Et(0,0,0),R=0,S=!1,w=null,P=null,N=null,U=null,O=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=J>=2);let ht=null,pt={},st=n.getParameter(n.SCISSOR_BOX),Mt=n.getParameter(n.VIEWPORT),y=new ie().fromArray(st),_=new ie().fromArray(Mt);function C($,bt,et,lt){let K=new Uint8Array(4),at=n.createTexture();n.bindTexture($,at),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<et;Ft++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,K):n.texImage2D(bt+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,K);return at}let L={};L[n.TEXTURE_2D]=C(n.TEXTURE_2D,n.TEXTURE_2D,1),L[n.TEXTURE_CUBE_MAP]=C(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[n.TEXTURE_2D_ARRAY]=C(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),L[n.TEXTURE_3D]=C(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(n.DEPTH_TEST),o.setFunc(Pr),xt(!1),ct(Xd),k(n.CULL_FACE),G(ns);function k($){l[$]!==!0&&(n.enable($),l[$]=!0)}function W($){l[$]!==!1&&(n.disable($),l[$]=!1)}function q($,bt){return h[$]!==bt?(n.bindFramebuffer($,bt),h[$]=bt,$===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=bt),$===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function it($,bt){let et=f,lt=!1;if($){et=u.get(bt),et===void 0&&(et=[],u.set(bt,et));let K=$.textures;if(et.length!==K.length||et[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Ft=K.length;at<Ft;at++)et[at]=n.COLOR_ATTACHMENT0+at;et.length=K.length,lt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,lt=!0);lt&&n.drawBuffers(et)}function rt($){return p!==$?(n.useProgram($),p=$,!0):!1}let dt={[Ps]:n.FUNC_ADD,[Ug]:n.FUNC_SUBTRACT,[Ng]:n.FUNC_REVERSE_SUBTRACT};dt[kg]=n.MIN,dt[Fg]=n.MAX;let gt={[Bg]:n.ZERO,[Og]:n.ONE,[zg]:n.SRC_COLOR,[ph]:n.SRC_ALPHA,[$g]:n.SRC_ALPHA_SATURATE,[Wg]:n.DST_COLOR,[Hg]:n.DST_ALPHA,[Vg]:n.ONE_MINUS_SRC_COLOR,[mh]:n.ONE_MINUS_SRC_ALPHA,[Xg]:n.ONE_MINUS_DST_COLOR,[Gg]:n.ONE_MINUS_DST_ALPHA,[qg]:n.CONSTANT_COLOR,[Yg]:n.ONE_MINUS_CONSTANT_COLOR,[Zg]:n.CONSTANT_ALPHA,[Jg]:n.ONE_MINUS_CONSTANT_ALPHA};function G($,bt,et,lt,K,at,Ft,le,xe,ee){if($===ns){x===!0&&(W(n.BLEND),x=!1);return}if(x===!1&&(k(n.BLEND),x=!0),$!==Dg){if($!==m||ee!==S){if((g!==Ps||M!==Ps)&&(n.blendEquation(n.FUNC_ADD),g=Ps,M=Ps),ee)switch($){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFunc(n.ONE,n.ONE);break;case $d:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case $d:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}T=null,b=null,A=null,v=null,E.set(0,0,0),R=0,m=$,S=ee}return}K=K||bt,at=at||et,Ft=Ft||lt,(bt!==g||K!==M)&&(n.blendEquationSeparate(dt[bt],dt[K]),g=bt,M=K),(et!==T||lt!==b||at!==A||Ft!==v)&&(n.blendFuncSeparate(gt[et],gt[lt],gt[at],gt[Ft]),T=et,b=lt,A=at,v=Ft),(le.equals(E)===!1||xe!==R)&&(n.blendColor(le.r,le.g,le.b,xe),E.copy(le),R=xe),m=$,S=!1}function St($,bt){$.side===Ve?W(n.CULL_FACE):k(n.CULL_FACE);let et=$.side===mn;bt&&(et=!et),xt(et),$.blending===Er&&$.transparent===!1?G(ns):G($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let lt=$.stencilWrite;a.setTest(lt),lt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Vt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):W(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt($){w!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),w=$)}function ct($){$!==Pg?(k(n.CULL_FACE),$!==P&&($===Xd?n.cullFace(n.BACK):$===Lg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):W(n.CULL_FACE),P=$}function yt($){$!==N&&(V&&n.lineWidth($),N=$)}function Vt($,bt,et){$?(k(n.POLYGON_OFFSET_FILL),(U!==bt||O!==et)&&(n.polygonOffset(bt,et),U=bt,O=et)):W(n.POLYGON_OFFSET_FILL)}function Ct($){$?k(n.SCISSOR_TEST):W(n.SCISSOR_TEST)}function F($){$===void 0&&($=n.TEXTURE0+z-1),ht!==$&&(n.activeTexture($),ht=$)}function I($,bt,et){et===void 0&&(ht===null?et=n.TEXTURE0+z-1:et=ht);let lt=pt[et];lt===void 0&&(lt={type:void 0,texture:void 0},pt[et]=lt),(lt.type!==$||lt.texture!==bt)&&(ht!==et&&(n.activeTexture(et),ht=et),n.bindTexture($,bt||L[$]),lt.type=$,lt.texture=bt)}function X(){let $=pt[ht];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ot(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function nt(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ut(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function vt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function wt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Wt(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function mt(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function At(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Dt(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ht($){y.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),y.copy($))}function It($){_.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),_.copy($))}function Yt($,bt){let et=d.get(bt);et===void 0&&(et=new WeakMap,d.set(bt,et));let lt=et.get($);lt===void 0&&(lt=n.getUniformBlockIndex(bt,$.name),et.set($,lt))}function Lt($,bt){let lt=d.get(bt).get($);c.get(bt)!==lt&&(n.uniformBlockBinding(bt,lt,$.__bindingPointIndex),c.set(bt,lt))}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},ht=null,pt={},h={},u=new WeakMap,f=[],p=null,x=!1,m=null,g=null,T=null,b=null,M=null,A=null,v=null,E=new Et(0,0,0),R=0,S=!1,w=null,P=null,N=null,U=null,O=null,y.set(0,0,n.canvas.width,n.canvas.height),_.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:W,bindFramebuffer:q,drawBuffers:it,useProgram:rt,setBlending:G,setMaterial:St,setFlipSided:xt,setCullFace:ct,setLineWidth:yt,setPolygonOffset:Vt,setScissorTest:Ct,activeTexture:F,bindTexture:I,unbindTexture:X,compressedTexImage2D:j,compressedTexImage3D:ot,texImage2D:At,texImage3D:Dt,updateUBOMapping:Yt,uniformBlockBinding:Lt,texStorage2D:Wt,texStorage3D:mt,texSubImage2D:nt,texSubImage3D:ut,compressedTexSubImage2D:vt,compressedTexSubImage3D:wt,scissor:Ht,viewport:It,reset:te}}function $f(n,t,e,i){let s=b2(i);switch(e){case Sp:return n*t;case Tp:return n*t;case Ap:return n*t*2;case Wu:return n*t/s.components*s.byteLength;case Xu:return n*t/s.components*s.byteLength;case Ep:return n*t*2/s.components*s.byteLength;case $u:return n*t*2/s.components*s.byteLength;case wp:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case qu:return n*t*4/s.components*s.byteLength;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cc:case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ch:case Ih:return Math.max(n,16)*Math.max(t,8)/4;case Eh:case Rh:return Math.max(n,8)*Math.max(t,8)/2;case Ph:case Lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Dh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case zh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $h:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case qh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hc:case Yh:case Zh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Cp:case Jh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kh:case jh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function b2(n){switch(n){case Ci:case _p:return{byteLength:1,components:1};case Fo:case Mp:case Jo:return{byteLength:2,components:1};case Hu:case Gu:return{byteLength:2,components:4};case Ns:case Vu:case Zn:return{byteLength:4,components:1};case bp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function S2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ot,l=new WeakMap,h,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,I){return f?new OffscreenCanvas(F,I):fc("canvas")}function x(F,I,X){let j=1,ot=Ct(F);if((ot.width>X||ot.height>X)&&(j=X/Math.max(ot.width,ot.height)),j<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let nt=Math.floor(j*ot.width),ut=Math.floor(j*ot.height);h===void 0&&(h=p(nt,ut));let vt=I?p(nt,ut):h;return vt.width=nt,vt.height=ut,vt.getContext("2d").drawImage(F,0,0,nt,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+nt+"x"+ut+")."),vt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),F;return F}function m(F){return F.generateMipmaps}function g(F){n.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(F,I,X,j,ot=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let nt=I;if(I===n.RED&&(X===n.FLOAT&&(nt=n.R32F),X===n.HALF_FLOAT&&(nt=n.R16F),X===n.UNSIGNED_BYTE&&(nt=n.R8)),I===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.R8UI),X===n.UNSIGNED_SHORT&&(nt=n.R16UI),X===n.UNSIGNED_INT&&(nt=n.R32UI),X===n.BYTE&&(nt=n.R8I),X===n.SHORT&&(nt=n.R16I),X===n.INT&&(nt=n.R32I)),I===n.RG&&(X===n.FLOAT&&(nt=n.RG32F),X===n.HALF_FLOAT&&(nt=n.RG16F),X===n.UNSIGNED_BYTE&&(nt=n.RG8)),I===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RG8UI),X===n.UNSIGNED_SHORT&&(nt=n.RG16UI),X===n.UNSIGNED_INT&&(nt=n.RG32UI),X===n.BYTE&&(nt=n.RG8I),X===n.SHORT&&(nt=n.RG16I),X===n.INT&&(nt=n.RG32I)),I===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),X===n.UNSIGNED_INT&&(nt=n.RGB32UI),X===n.BYTE&&(nt=n.RGB8I),X===n.SHORT&&(nt=n.RGB16I),X===n.INT&&(nt=n.RGB32I)),I===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),X===n.UNSIGNED_INT&&(nt=n.RGBA32UI),X===n.BYTE&&(nt=n.RGBA8I),X===n.SHORT&&(nt=n.RGBA16I),X===n.INT&&(nt=n.RGBA32I)),I===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),I===n.RGBA){let ut=ot?Hc:Qt.getTransfer(j);X===n.FLOAT&&(nt=n.RGBA32F),X===n.HALF_FLOAT&&(nt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(nt=ut===he?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(F,I){let X;return F?I===null||I===Ns||I===Ur?X=n.DEPTH24_STENCIL8:I===Zn?X=n.DEPTH32F_STENCIL8:I===Fo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Ns||I===Ur?X=n.DEPTH_COMPONENT24:I===Zn?X=n.DEPTH_COMPONENT32F:I===Fo&&(X=n.DEPTH_COMPONENT16),X}function A(F,I){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Pn&&F.minFilter!==ui?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function v(F){let I=F.target;I.removeEventListener("dispose",v),R(I),I.isVideoTexture&&l.delete(I)}function E(F){let I=F.target;I.removeEventListener("dispose",E),w(I)}function R(F){let I=i.get(F);if(I.__webglInit===void 0)return;let X=F.source,j=u.get(X);if(j){let ot=j[I.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&S(F),Object.keys(j).length===0&&u.delete(X)}i.remove(F)}function S(F){let I=i.get(F);n.deleteTexture(I.__webglTexture);let X=F.source,j=u.get(X);delete j[I.__cacheKey],o.memory.textures--}function w(F){let I=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(I.__webglFramebuffer[j]))for(let ot=0;ot<I.__webglFramebuffer[j].length;ot++)n.deleteFramebuffer(I.__webglFramebuffer[j][ot]);else n.deleteFramebuffer(I.__webglFramebuffer[j]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[j])}else{if(Array.isArray(I.__webglFramebuffer))for(let j=0;j<I.__webglFramebuffer.length;j++)n.deleteFramebuffer(I.__webglFramebuffer[j]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let j=0;j<I.__webglColorRenderbuffer.length;j++)I.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[j]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let X=F.textures;for(let j=0,ot=X.length;j<ot;j++){let nt=i.get(X[j]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(X[j])}i.remove(F)}let P=0;function N(){P=0}function U(){let F=P;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),P+=1,F}function O(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function z(F,I){let X=i.get(F);if(F.isVideoTexture&&yt(F),F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){let j=F.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_(X,F,I);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+I)}function V(F,I){let X=i.get(F);if(F.version>0&&X.__version!==F.version){_(X,F,I);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+I)}function J(F,I){let X=i.get(F);if(F.version>0&&X.__version!==F.version){_(X,F,I);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+I)}function H(F,I){let X=i.get(F);if(F.version>0&&X.__version!==F.version){C(X,F,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+I)}let ht={[Th]:n.REPEAT,[Ds]:n.CLAMP_TO_EDGE,[Ah]:n.MIRRORED_REPEAT},pt={[Pn]:n.NEAREST,[a1]:n.NEAREST_MIPMAP_NEAREST,[Ca]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[Ll]:n.LINEAR_MIPMAP_NEAREST,[Us]:n.LINEAR_MIPMAP_LINEAR},st={[u1]:n.NEVER,[x1]:n.ALWAYS,[d1]:n.LESS,[Ip]:n.LEQUAL,[f1]:n.EQUAL,[g1]:n.GEQUAL,[p1]:n.GREATER,[m1]:n.NOTEQUAL};function Mt(F,I){if(I.type===Zn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===ui||I.magFilter===Ll||I.magFilter===Ca||I.magFilter===Us||I.minFilter===ui||I.minFilter===Ll||I.minFilter===Ca||I.minFilter===Us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,ht[I.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,ht[I.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,ht[I.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,pt[I.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,pt[I.minFilter]),I.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,st[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Pn||I.minFilter!==Ca&&I.minFilter!==Us||I.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function y(F,I){let X=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",v));let j=I.source,ot=u.get(j);ot===void 0&&(ot={},u.set(j,ot));let nt=O(I);if(nt!==F.__cacheKey){ot[nt]===void 0&&(ot[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ot[nt].usedTimes++;let ut=ot[F.__cacheKey];ut!==void 0&&(ot[F.__cacheKey].usedTimes--,ut.usedTimes===0&&S(I)),F.__cacheKey=nt,F.__webglTexture=ot[nt].texture}return X}function _(F,I,X){let j=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(j=n.TEXTURE_3D);let ot=y(F,I),nt=I.source;e.bindTexture(j,F.__webglTexture,n.TEXTURE0+X);let ut=i.get(nt);if(nt.version!==ut.__version||ot===!0){e.activeTexture(n.TEXTURE0+X);let vt=Qt.getPrimaries(Qt.workingColorSpace),wt=I.colorSpace===es?null:Qt.getPrimaries(I.colorSpace),Wt=I.colorSpace===es||vt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let mt=x(I.image,!1,s.maxTextureSize);mt=Vt(I,mt);let At=r.convert(I.format,I.colorSpace),Dt=r.convert(I.type),Ht=b(I.internalFormat,At,Dt,I.colorSpace,I.isVideoTexture);Mt(j,I);let It,Yt=I.mipmaps,Lt=I.isVideoTexture!==!0,te=ut.__version===void 0||ot===!0,$=nt.dataReady,bt=A(I,mt);if(I.isDepthTexture)Ht=M(I.format===Nr,I.type),te&&(Lt?e.texStorage2D(n.TEXTURE_2D,1,Ht,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Ht,mt.width,mt.height,0,At,Dt,null));else if(I.isDataTexture)if(Yt.length>0){Lt&&te&&e.texStorage2D(n.TEXTURE_2D,bt,Ht,Yt[0].width,Yt[0].height);for(let et=0,lt=Yt.length;et<lt;et++)It=Yt[et],Lt?$&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,It.width,It.height,At,Dt,It.data):e.texImage2D(n.TEXTURE_2D,et,Ht,It.width,It.height,0,At,Dt,It.data);I.generateMipmaps=!1}else Lt?(te&&e.texStorage2D(n.TEXTURE_2D,bt,Ht,mt.width,mt.height),$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt.width,mt.height,At,Dt,mt.data)):e.texImage2D(n.TEXTURE_2D,0,Ht,mt.width,mt.height,0,At,Dt,mt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Lt&&te&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Ht,Yt[0].width,Yt[0].height,mt.depth);for(let et=0,lt=Yt.length;et<lt;et++)if(It=Yt[et],I.format!==Fn)if(At!==null)if(Lt){if($)if(I.layerUpdates.size>0){let K=$f(It.width,It.height,I.format,I.type);for(let at of I.layerUpdates){let Ft=It.data.subarray(at*K/It.data.BYTES_PER_ELEMENT,(at+1)*K/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,at,It.width,It.height,1,At,Ft)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,It.width,It.height,mt.depth,At,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Ht,It.width,It.height,mt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?$&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,It.width,It.height,mt.depth,At,Dt,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Ht,It.width,It.height,mt.depth,0,At,Dt,It.data)}else{Lt&&te&&e.texStorage2D(n.TEXTURE_2D,bt,Ht,Yt[0].width,Yt[0].height);for(let et=0,lt=Yt.length;et<lt;et++)It=Yt[et],I.format!==Fn?At!==null?Lt?$&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,It.width,It.height,At,It.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Ht,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?$&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,It.width,It.height,At,Dt,It.data):e.texImage2D(n.TEXTURE_2D,et,Ht,It.width,It.height,0,At,Dt,It.data)}else if(I.isDataArrayTexture)if(Lt){if(te&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Ht,mt.width,mt.height,mt.depth),$)if(I.layerUpdates.size>0){let et=$f(mt.width,mt.height,I.format,I.type);for(let lt of I.layerUpdates){let K=mt.data.subarray(lt*et/mt.data.BYTES_PER_ELEMENT,(lt+1)*et/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,mt.width,mt.height,1,At,Dt,K)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,At,Dt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,mt.width,mt.height,mt.depth,0,At,Dt,mt.data);else if(I.isData3DTexture)Lt?(te&&e.texStorage3D(n.TEXTURE_3D,bt,Ht,mt.width,mt.height,mt.depth),$&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,At,Dt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,mt.width,mt.height,mt.depth,0,At,Dt,mt.data);else if(I.isFramebufferTexture){if(te)if(Lt)e.texStorage2D(n.TEXTURE_2D,bt,Ht,mt.width,mt.height);else{let et=mt.width,lt=mt.height;for(let K=0;K<bt;K++)e.texImage2D(n.TEXTURE_2D,K,Ht,et,lt,0,At,Dt,null),et>>=1,lt>>=1}}else if(Yt.length>0){if(Lt&&te){let et=Ct(Yt[0]);e.texStorage2D(n.TEXTURE_2D,bt,Ht,et.width,et.height)}for(let et=0,lt=Yt.length;et<lt;et++)It=Yt[et],Lt?$&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,At,Dt,It):e.texImage2D(n.TEXTURE_2D,et,Ht,At,Dt,It);I.generateMipmaps=!1}else if(Lt){if(te){let et=Ct(mt);e.texStorage2D(n.TEXTURE_2D,bt,Ht,et.width,et.height)}$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Dt,mt)}else e.texImage2D(n.TEXTURE_2D,0,Ht,At,Dt,mt);m(I)&&g(j),ut.__version=nt.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function C(F,I,X){if(I.image.length!==6)return;let j=y(F,I),ot=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+X);let nt=i.get(ot);if(ot.version!==nt.__version||j===!0){e.activeTexture(n.TEXTURE0+X);let ut=Qt.getPrimaries(Qt.workingColorSpace),vt=I.colorSpace===es?null:Qt.getPrimaries(I.colorSpace),wt=I.colorSpace===es||ut===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Wt=I.isCompressedTexture||I.image[0].isCompressedTexture,mt=I.image[0]&&I.image[0].isDataTexture,At=[];for(let lt=0;lt<6;lt++)!Wt&&!mt?At[lt]=x(I.image[lt],!0,s.maxCubemapSize):At[lt]=mt?I.image[lt].image:I.image[lt],At[lt]=Vt(I,At[lt]);let Dt=At[0],Ht=r.convert(I.format,I.colorSpace),It=r.convert(I.type),Yt=b(I.internalFormat,Ht,It,I.colorSpace),Lt=I.isVideoTexture!==!0,te=nt.__version===void 0||j===!0,$=ot.dataReady,bt=A(I,Dt);Mt(n.TEXTURE_CUBE_MAP,I);let et;if(Wt){Lt&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Yt,Dt.width,Dt.height);for(let lt=0;lt<6;lt++){et=At[lt].mipmaps;for(let K=0;K<et.length;K++){let at=et[K];I.format!==Fn?Ht!==null?Lt?$&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,K,0,0,at.width,at.height,Ht,at.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,K,Yt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,K,0,0,at.width,at.height,Ht,It,at.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,K,Yt,at.width,at.height,0,Ht,It,at.data)}}}else{if(et=I.mipmaps,Lt&&te){et.length>0&&bt++;let lt=Ct(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Yt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(mt){Lt?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,At[lt].width,At[lt].height,Ht,It,At[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Yt,At[lt].width,At[lt].height,0,Ht,It,At[lt].data);for(let K=0;K<et.length;K++){let Ft=et[K].image[lt].image;Lt?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,K+1,0,0,Ft.width,Ft.height,Ht,It,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,K+1,Yt,Ft.width,Ft.height,0,Ht,It,Ft.data)}}else{Lt?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ht,It,At[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Yt,Ht,It,At[lt]);for(let K=0;K<et.length;K++){let at=et[K];Lt?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,K+1,0,0,Ht,It,at.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,K+1,Yt,Ht,It,at.image[lt])}}}m(I)&&g(n.TEXTURE_CUBE_MAP),nt.__version=ot.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function L(F,I,X,j,ot,nt){let ut=r.convert(X.format,X.colorSpace),vt=r.convert(X.type),wt=b(X.internalFormat,ut,vt,X.colorSpace),Wt=i.get(I),mt=i.get(X);if(mt.__renderTarget=I,!Wt.__hasExternalTextures){let At=Math.max(1,I.width>>nt),Dt=Math.max(1,I.height>>nt);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,nt,wt,At,Dt,I.depth,0,ut,vt,null):e.texImage2D(ot,nt,wt,At,Dt,0,ut,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),ct(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,ot,mt.__webglTexture,0,xt(I)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,ot,mt.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function k(F,I,X){if(n.bindRenderbuffer(n.RENDERBUFFER,F),I.depthBuffer){let j=I.depthTexture,ot=j&&j.isDepthTexture?j.type:null,nt=M(I.stencilBuffer,ot),ut=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=xt(I);ct(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,nt,I.width,I.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,nt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,nt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,F)}else{let j=I.textures;for(let ot=0;ot<j.length;ot++){let nt=j[ot],ut=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),wt=b(nt.internalFormat,ut,vt,nt.colorSpace),Wt=xt(I);X&&ct(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,wt,I.width,I.height):ct(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt,wt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,wt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function W(F,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(I.depthTexture);j.__renderTarget=I,(!j.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),z(I.depthTexture,0);let ot=j.__webglTexture,nt=xt(I);if(I.depthTexture.format===Cr)ct(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(I.depthTexture.format===Nr)ct(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function q(F){let I=i.get(F),X=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let j=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),j){let ot=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,j.removeEventListener("dispose",ot)};j.addEventListener("dispose",ot),I.__depthDisposeCallback=ot}I.__boundDepthTexture=j}if(F.depthTexture&&!I.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");W(I.__webglFramebuffer,F)}else if(X){I.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[j]),I.__webglDepthbuffer[j]===void 0)I.__webglDepthbuffer[j]=n.createRenderbuffer(),k(I.__webglDepthbuffer[j],F,!1);else{let ot=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=I.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),k(I.__webglDepthbuffer,F,!1);else{let j=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function it(F,I,X){let j=i.get(F);I!==void 0&&L(j.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&q(F)}function rt(F){let I=F.texture,X=i.get(F),j=i.get(I);F.addEventListener("dispose",E);let ot=F.textures,nt=F.isWebGLCubeRenderTarget===!0,ut=ot.length>1;if(ut||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=I.version,o.memory.textures++),nt){X.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer[vt]=[];for(let wt=0;wt<I.mipmaps.length;wt++)X.__webglFramebuffer[vt][wt]=n.createFramebuffer()}else X.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer=[];for(let vt=0;vt<I.mipmaps.length;vt++)X.__webglFramebuffer[vt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ut)for(let vt=0,wt=ot.length;vt<wt;vt++){let Wt=i.get(ot[vt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&ct(F)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let vt=0;vt<ot.length;vt++){let wt=ot[vt];X.__webglColorRenderbuffer[vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[vt]);let Wt=r.convert(wt.format,wt.colorSpace),mt=r.convert(wt.type),At=b(wt.internalFormat,Wt,mt,wt.colorSpace,F.isXRRenderTarget===!0),Dt=xt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,At,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,X.__webglColorRenderbuffer[vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),k(X.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,I);for(let vt=0;vt<6;vt++)if(I.mipmaps&&I.mipmaps.length>0)for(let wt=0;wt<I.mipmaps.length;wt++)L(X.__webglFramebuffer[vt][wt],F,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,wt);else L(X.__webglFramebuffer[vt],F,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(I)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let vt=0,wt=ot.length;vt<wt;vt++){let Wt=ot[vt],mt=i.get(Wt);e.bindTexture(n.TEXTURE_2D,mt.__webglTexture),Mt(n.TEXTURE_2D,Wt),L(X.__webglFramebuffer,F,Wt,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,0),m(Wt)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(vt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,j.__webglTexture),Mt(vt,I),I.mipmaps&&I.mipmaps.length>0)for(let wt=0;wt<I.mipmaps.length;wt++)L(X.__webglFramebuffer[wt],F,I,n.COLOR_ATTACHMENT0,vt,wt);else L(X.__webglFramebuffer,F,I,n.COLOR_ATTACHMENT0,vt,0);m(I)&&g(vt),e.unbindTexture()}F.depthBuffer&&q(F)}function dt(F){let I=F.textures;for(let X=0,j=I.length;X<j;X++){let ot=I[X];if(m(ot)){let nt=T(F),ut=i.get(ot).__webglTexture;e.bindTexture(nt,ut),g(nt),e.unbindTexture()}}}let gt=[],G=[];function St(F){if(F.samples>0){if(ct(F)===!1){let I=F.textures,X=F.width,j=F.height,ot=n.COLOR_BUFFER_BIT,nt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(F),vt=I.length>1;if(vt)for(let wt=0;wt<I.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let wt=0;wt<I.length;wt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),vt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[wt]);let Wt=i.get(I[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Wt,0)}n.blitFramebuffer(0,0,X,j,0,0,X,j,ot,n.NEAREST),c===!0&&(gt.length=0,G.length=0,gt.push(n.COLOR_ATTACHMENT0+wt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(gt.push(nt),G.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),vt)for(let wt=0;wt<I.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[wt]);let Wt=i.get(I[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,Wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let I=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function xt(F){return Math.min(s.maxSamples,F.samples)}function ct(F){let I=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function yt(F){let I=o.render.frame;l.get(F)!==I&&(l.set(F,I),F.update())}function Vt(F,I){let X=F.colorSpace,j=F.format,ot=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||X!==Gr&&X!==es&&(Qt.getTransfer(X)===he?(j!==Fn||ot!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),I}function Ct(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(d.width=F.naturalWidth||F.width,d.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(d.width=F.displayWidth,d.height=F.displayHeight):(d.width=F.width,d.height=F.height),d}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=it,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=L,this.useMultisampledRTT=ct}function w2(n,t){function e(i,s=es){let r,o=Qt.getTransfer(s);if(i===Ci)return n.UNSIGNED_BYTE;if(i===Hu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_p)return n.BYTE;if(i===Mp)return n.SHORT;if(i===Fo)return n.UNSIGNED_SHORT;if(i===Vu)return n.INT;if(i===Ns)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===Jo)return n.HALF_FLOAT;if(i===Sp)return n.ALPHA;if(i===wp)return n.RGB;if(i===Fn)return n.RGBA;if(i===Tp)return n.LUMINANCE;if(i===Ap)return n.LUMINANCE_ALPHA;if(i===Cr)return n.DEPTH_COMPONENT;if(i===Nr)return n.DEPTH_STENCIL;if(i===Wu)return n.RED;if(i===Xu)return n.RED_INTEGER;if(i===Ep)return n.RG;if(i===$u)return n.RG_INTEGER;if(i===qu)return n.RGBA_INTEGER;if(i===oc||i===ac||i===cc||i===lc)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eh||i===Ch||i===Rh||i===Ih)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ph||i===Lh||i===Dh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ph||i===Lh)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Uh||i===Nh||i===kh||i===Fh||i===Bh||i===Oh||i===zh||i===Vh||i===Hh||i===Gh||i===Wh||i===Xh||i===$h||i===qh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$h)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hc||i===Yh||i===Zh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hc)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cp||i===Jh||i===Kh||i===jh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var fu=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Re=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},T2={type:"move"},Uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(d,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let l=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],u=l.position.distanceTo(h.position),f=.02,p=.005;d.inputState.pinching&&u>f+p?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&u<=f-p&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},A2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E2=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new nn({vertexShader:A2,fragmentShader:E2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new $e(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends rs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,d=null,l=null,h=null,u=null,f=null,p=null,x=new pu,m=e.getContextAttributes(),g=null,T=null,b=[],M=[],A=new Ot,v=null,E=new pn;E.viewport=new ie;let R=new pn;R.viewport=new ie;let S=[E,R],w=new fu,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(_){let C=b[_];return C===void 0&&(C=new Uo,b[_]=C),C.getTargetRaySpace()},this.getControllerGrip=function(_){let C=b[_];return C===void 0&&(C=new Uo,b[_]=C),C.getGripSpace()},this.getHand=function(_){let C=b[_];return C===void 0&&(C=new Uo,b[_]=C),C.getHandSpace()};function U(_){let C=M.indexOf(_.inputSource);if(C===-1)return;let L=b[C];L!==void 0&&(L.update(_.inputSource,_.frame,d||o),L.dispatchEvent({type:_.type,data:_.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let _=0;_<b.length;_++){let C=M[_];C!==null&&(M[_]=null,b[_].disconnect(C))}P=null,N=null,x.reset(),t.setRenderTarget(g),f=null,u=null,h=null,s=null,T=null,y.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(_){r=_,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(_){a=_,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(_){d=_},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(_){if(s=_,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let C={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,C),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Ri(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let C=null,L=null,k=null;m.depth&&(k=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,C=m.stencil?Nr:Cr,L=m.stencil?Ur:Ns);let W={colorFormat:e.RGBA8,depthFormat:k,scaleFactor:r};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(W),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new Ri(u.textureWidth,u.textureHeight,{format:Fn,type:Ci,depthTexture:new _c(u.textureWidth,u.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,C),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),d=null,o=await s.requestReferenceSpace(a),y.setContext(s),y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(_){for(let C=0;C<_.removed.length;C++){let L=_.removed[C],k=M.indexOf(L);k>=0&&(M[k]=null,b[k].disconnect(L))}for(let C=0;C<_.added.length;C++){let L=_.added[C],k=M.indexOf(L);if(k===-1){for(let q=0;q<b.length;q++)if(q>=M.length){M.push(L),k=q;break}else if(M[q]===null){M[q]=L,k=q;break}if(k===-1)break}let W=b[k];W&&W.connect(L)}}let V=new B,J=new B;function H(_,C,L){V.setFromMatrixPosition(C.matrixWorld),J.setFromMatrixPosition(L.matrixWorld);let k=V.distanceTo(J),W=C.projectionMatrix.elements,q=L.projectionMatrix.elements,it=W[14]/(W[10]-1),rt=W[14]/(W[10]+1),dt=(W[9]+1)/W[5],gt=(W[9]-1)/W[5],G=(W[8]-1)/W[0],St=(q[8]+1)/q[0],xt=it*G,ct=it*St,yt=k/(-G+St),Vt=yt*-G;if(C.matrixWorld.decompose(_.position,_.quaternion,_.scale),_.translateX(Vt),_.translateZ(yt),_.matrixWorld.compose(_.position,_.quaternion,_.scale),_.matrixWorldInverse.copy(_.matrixWorld).invert(),W[10]===-1)_.projectionMatrix.copy(C.projectionMatrix),_.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let Ct=it+yt,F=rt+yt,I=xt-Vt,X=ct+(k-Vt),j=dt*rt/F*Ct,ot=gt*rt/F*Ct;_.projectionMatrix.makePerspective(I,X,j,ot,Ct,F),_.projectionMatrixInverse.copy(_.projectionMatrix).invert()}}function ht(_,C){C===null?_.matrixWorld.copy(_.matrix):_.matrixWorld.multiplyMatrices(C.matrixWorld,_.matrix),_.matrixWorldInverse.copy(_.matrixWorld).invert()}this.updateCamera=function(_){if(s===null)return;let C=_.near,L=_.far;x.texture!==null&&(x.depthNear>0&&(C=x.depthNear),x.depthFar>0&&(L=x.depthFar)),w.near=R.near=E.near=C,w.far=R.far=E.far=L,(P!==w.near||N!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,N=w.far),E.layers.mask=_.layers.mask|2,R.layers.mask=_.layers.mask|4,w.layers.mask=E.layers.mask|R.layers.mask;let k=_.parent,W=w.cameras;ht(w,k);for(let q=0;q<W.length;q++)ht(W[q],k);W.length===2?H(w,E,R):w.projectionMatrix.copy(E.projectionMatrix),pt(_,w,k)};function pt(_,C,L){L===null?_.matrix.copy(C.matrixWorld):(_.matrix.copy(L.matrixWorld),_.matrix.invert(),_.matrix.multiply(C.matrixWorld)),_.matrix.decompose(_.position,_.quaternion,_.scale),_.updateMatrixWorld(!0),_.projectionMatrix.copy(C.projectionMatrix),_.projectionMatrixInverse.copy(C.projectionMatrixInverse),_.isPerspectiveCamera&&(_.fov=Bo*2*Math.atan(1/_.projectionMatrix.elements[5]),_.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(_){c=_,u!==null&&(u.fixedFoveation=_),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=_)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let st=null;function Mt(_,C){if(l=C.getViewerPose(d||o),p=C,l!==null){let L=l.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let k=!1;L.length!==w.cameras.length&&(w.cameras.length=0,k=!0);for(let q=0;q<L.length;q++){let it=L[q],rt=null;if(f!==null)rt=f.getViewport(it);else{let gt=h.getViewSubImage(u,it);rt=gt.viewport,q===0&&(t.setRenderTargetTextures(T,gt.colorTexture,u.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(T))}let dt=S[q];dt===void 0&&(dt=new pn,dt.layers.enable(q),dt.viewport=new ie,S[q]=dt),dt.matrix.fromArray(it.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(it.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(rt.x,rt.y,rt.width,rt.height),q===0&&(w.matrix.copy(dt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),k===!0&&w.cameras.push(dt)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")){let q=h.getDepthInformation(L[0]);q&&q.isValid&&q.texture&&x.init(t,q,s.renderState)}}for(let L=0;L<b.length;L++){let k=M[L],W=b[L];k!==null&&W!==void 0&&W.update(k,C,d||o)}st&&st(_,C),C.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:C}),p=null}let y=new Up;y.setAnimationLoop(Mt),this.setAnimationLoop=function(_){st=_},this.dispose=function(){}}},Rs=new vn,C2=new $t;function R2(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Dp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,T,b,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),l(m,g)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,T,b):g.isSpriteMaterial?d(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let T=t.get(g),b=T.envMap,M=T.envMapRotation;b&&(m.envMap.value=b,Rs.copy(M),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(C2.makeRotationFromEuler(Rs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,T,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*T,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function d(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,T){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let T=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function I2(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,b){let M=b.program;i.uniformBlockBinding(T,M)}function d(T,b){let M=s[T.id];M===void 0&&(p(T),M=l(T),s[T.id]=M,T.addEventListener("dispose",m));let A=b.program;i.updateUBOMapping(T,A);let v=t.render.frame;r[T.id]!==v&&(u(T),r[T.id]=v)}function l(T){let b=h();T.__bindingPointIndex=b;let M=n.createBuffer(),A=T.__size,v=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){let b=s[T.id],M=T.uniforms,A=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let v=0,E=M.length;v<E;v++){let R=Array.isArray(M[v])?M[v]:[M[v]];for(let S=0,w=R.length;S<w;S++){let P=R[S];if(f(P,v,S,A)===!0){let N=P.__offset,U=Array.isArray(P.value)?P.value:[P.value],O=0;for(let z=0;z<U.length;z++){let V=U[z],J=x(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,N+O,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,O),O+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(T,b,M,A){let v=T.value,E=b+"_"+M;if(A[E]===void 0)return typeof v=="number"||typeof v=="boolean"?A[E]=v:A[E]=v.clone(),!0;{let R=A[E];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[E]=v,!0}else if(R.equals(v)===!1)return R.copy(v),!0}return!1}function p(T){let b=T.uniforms,M=0,A=16;for(let E=0,R=b.length;E<R;E++){let S=Array.isArray(b[E])?b[E]:[b[E]];for(let w=0,P=S.length;w<P;w++){let N=S[w],U=Array.isArray(N.value)?N.value:[N.value];for(let O=0,z=U.length;O<z;O++){let V=U[O],J=x(V),H=M%A,ht=H%J.boundary,pt=H+ht;M+=ht,pt!==0&&A-pt<J.storage&&(M+=A-pt),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=J.storage}}}let v=M%A;return v>0&&(M+=A-v),T.__size=M,T.__cache={},this}function x(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){let b=T.target;b.removeEventListener("dispose",m);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:d,dispose:g}}var Mc=class{constructor(t={}){let{canvas:e=U1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=is,this.toneMappingExposure=1;let M=this,A=!1,v=0,E=0,R=null,S=-1,w=null,P=new ie,N=new ie,U=null,O=new Et(0),z=0,V=e.width,J=e.height,H=1,ht=null,pt=null,st=new ie(0,0,V,J),Mt=new ie(0,0,V,J),y=!1,_=new zo,C=!1,L=!1,k=new $t,W=new $t,q=new B,it=new ie,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function gt(){return R===null?H:1}let G=i;function St(D,Y){return e.getContext(D,Y)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",K,!1),e.addEventListener("webglcontextcreationerror",at,!1),G===null){let Y="webgl2";if(G=St(Y,D),G===null)throw St(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let xt,ct,yt,Vt,Ct,F,I,X,j,ot,nt,ut,vt,wt,Wt,mt,At,Dt,Ht,It,Yt,Lt,te,$;function bt(){xt=new $v(G),xt.init(),Lt=new w2(G,xt),ct=new zv(G,xt,t,Lt),yt=new M2(G,xt),ct.reverseDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),Vt=new Zv(G),Ct=new c2,F=new S2(G,xt,yt,Ct,ct,Lt,Vt),I=new Hv(M),X=new Xv(M),j=new nx(G),te=new Bv(G,j),ot=new qv(G,j,Vt,te),nt=new Kv(G,ot,j,Vt),Ht=new Jv(G,ct,F),mt=new Vv(Ct),ut=new a2(M,I,X,xt,ct,te,mt),vt=new R2(M,Ct),wt=new h2,Wt=new g2(xt),Dt=new Fv(M,I,X,yt,nt,f,c),At=new v2(M,nt,ct),$=new I2(G,Vt,ct,yt),It=new Ov(G,xt,Vt),Yt=new Yv(G,xt,Vt),Vt.programs=ut.programs,M.capabilities=ct,M.extensions=xt,M.properties=Ct,M.renderLists=wt,M.shadowMap=At,M.state=yt,M.info=Vt}bt();let et=new mu(M,G);this.xr=et,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let D=xt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=xt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(D){D!==void 0&&(H=D,this.setSize(V,J,!1))},this.getSize=function(D){return D.set(V,J)},this.setSize=function(D,Y,Q=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=D,J=Y,e.width=Math.floor(D*H),e.height=Math.floor(Y*H),Q===!0&&(e.style.width=D+"px",e.style.height=Y+"px"),this.setViewport(0,0,D,Y)},this.getDrawingBufferSize=function(D){return D.set(V*H,J*H).floor()},this.setDrawingBufferSize=function(D,Y,Q){V=D,J=Y,H=Q,e.width=Math.floor(D*Q),e.height=Math.floor(Y*Q),this.setViewport(0,0,D,Y)},this.getCurrentViewport=function(D){return D.copy(P)},this.getViewport=function(D){return D.copy(st)},this.setViewport=function(D,Y,Q,tt){D.isVector4?st.set(D.x,D.y,D.z,D.w):st.set(D,Y,Q,tt),yt.viewport(P.copy(st).multiplyScalar(H).round())},this.getScissor=function(D){return D.copy(Mt)},this.setScissor=function(D,Y,Q,tt){D.isVector4?Mt.set(D.x,D.y,D.z,D.w):Mt.set(D,Y,Q,tt),yt.scissor(N.copy(Mt).multiplyScalar(H).round())},this.getScissorTest=function(){return y},this.setScissorTest=function(D){yt.setScissorTest(y=D)},this.setOpaqueSort=function(D){ht=D},this.setTransparentSort=function(D){pt=D},this.getClearColor=function(D){return D.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(D=!0,Y=!0,Q=!0){let tt=0;if(D){let Z=!1;if(R!==null){let _t=R.texture.format;Z=_t===qu||_t===$u||_t===Xu}if(Z){let _t=R.texture.type,Pt=_t===Ci||_t===Ns||_t===Fo||_t===Ur||_t===Hu||_t===Gu,Ut=Dt.getClearColor(),Nt=Dt.getClearAlpha(),Zt=Ut.r,Jt=Ut.g,kt=Ut.b;Pt?(p[0]=Zt,p[1]=Jt,p[2]=kt,p[3]=Nt,G.clearBufferuiv(G.COLOR,0,p)):(x[0]=Zt,x[1]=Jt,x[2]=kt,x[3]=Nt,G.clearBufferiv(G.COLOR,0,x))}else tt|=G.COLOR_BUFFER_BIT}Y&&(tt|=G.DEPTH_BUFFER_BIT),Q&&(tt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",at,!1),wt.dispose(),Wt.dispose(),Ct.dispose(),I.dispose(),X.dispose(),nt.dispose(),te.dispose(),$.dispose(),ut.dispose(),et.dispose(),et.removeEventListener("sessionstart",yo),et.removeEventListener("sessionend",vo),ai.stop()};function lt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function K(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let D=Vt.autoReset,Y=At.enabled,Q=At.autoUpdate,tt=At.needsUpdate,Z=At.type;bt(),Vt.autoReset=D,At.enabled=Y,At.autoUpdate=Q,At.needsUpdate=tt,At.type=Z}function at(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ft(D){let Y=D.target;Y.removeEventListener("dispose",Ft),le(Y)}function le(D){xe(D),Ct.remove(D)}function xe(D){let Y=Ct.get(D).programs;Y!==void 0&&(Y.forEach(function(Q){ut.releaseProgram(Q)}),D.isShaderMaterial&&ut.releaseShaderCache(D))}this.renderBufferDirect=function(D,Y,Q,tt,Z,_t){Y===null&&(Y=rt);let Pt=Z.isMesh&&Z.matrixWorld.determinant()<0,Ut=Cg(D,Y,Q,tt,Z);yt.setMaterial(tt,Pt);let Nt=Q.index,Zt=1;if(tt.wireframe===!0){if(Nt=ot.getWireframeAttribute(Q),Nt===void 0)return;Zt=2}let Jt=Q.drawRange,kt=Q.attributes.position,ne=Jt.start*Zt,ue=(Jt.start+Jt.count)*Zt;_t!==null&&(ne=Math.max(ne,_t.start*Zt),ue=Math.min(ue,(_t.start+_t.count)*Zt)),Nt!==null?(ne=Math.max(ne,0),ue=Math.min(ue,Nt.count)):kt!=null&&(ne=Math.max(ne,0),ue=Math.min(ue,kt.count));let pe=ue-ne;if(pe<0||pe===1/0)return;te.setup(Z,tt,Ut,Q,Nt);let dn,re=It;if(Nt!==null&&(dn=j.get(Nt),re=Yt,re.setIndex(dn)),Z.isMesh)tt.wireframe===!0?(yt.setLineWidth(tt.wireframeLinewidth*gt()),re.setMode(G.LINES)):re.setMode(G.TRIANGLES);else if(Z.isLine){let Bt=tt.linewidth;Bt===void 0&&(Bt=1),yt.setLineWidth(Bt*gt()),Z.isLineSegments?re.setMode(G.LINES):Z.isLineLoop?re.setMode(G.LINE_LOOP):re.setMode(G.LINE_STRIP)}else Z.isPoints?re.setMode(G.POINTS):Z.isSprite&&re.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)re.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))re.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Bt=Z._multiDrawStarts,yi=Z._multiDrawCounts,oe=Z._multiDrawCount,Wn=Nt?j.get(Nt).bytesPerElement:1,cr=Ct.get(tt).currentProgram.getUniforms();for(let Cn=0;Cn<oe;Cn++)cr.setValue(G,"_gl_DrawID",Cn),re.render(Bt[Cn]/Wn,yi[Cn])}else if(Z.isInstancedMesh)re.renderInstances(ne,pe,Z.count);else if(Q.isInstancedBufferGeometry){let Bt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,yi=Math.min(Q.instanceCount,Bt);re.renderInstances(ne,pe,yi)}else re.render(ne,pe)};function ee(D,Y,Q){D.transparent===!0&&D.side===Ve&&D.forceSinglePass===!1?(D.side=mn,D.needsUpdate=!0,Ea(D,Y,Q),D.side=ss,D.needsUpdate=!0,Ea(D,Y,Q),D.side=Ve):Ea(D,Y,Q)}this.compile=function(D,Y,Q=null){Q===null&&(Q=D),g=Wt.get(Q),g.init(Y),b.push(g),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),D!==Q&&D.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),g.setupLights();let tt=new Set;return D.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _t=Z.material;if(_t)if(Array.isArray(_t))for(let Pt=0;Pt<_t.length;Pt++){let Ut=_t[Pt];ee(Ut,Q,Z),tt.add(Ut)}else ee(_t,Q,Z),tt.add(_t)}),b.pop(),g=null,tt},this.compileAsync=function(D,Y,Q=null){let tt=this.compile(D,Y,Q);return new Promise(Z=>{function _t(){if(tt.forEach(function(Pt){Ct.get(Pt).currentProgram.isReady()&&tt.delete(Pt)}),tt.size===0){Z(D);return}setTimeout(_t,10)}xt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let un=null;function Pe(D){un&&un(D)}function yo(){ai.stop()}function vo(){ai.start()}let ai=new Up;ai.setAnimationLoop(Pe),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(D){un=D,et.setAnimationLoop(D),D===null?ai.stop():ai.start()},et.addEventListener("sessionstart",yo),et.addEventListener("sessionend",vo),this.render=function(D,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(Y),Y=et.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,Y,R),g=Wt.get(D,b.length),g.init(Y),b.push(g),W.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),_.setFromProjectionMatrix(W),L=this.localClippingEnabled,C=mt.init(this.clippingPlanes,L),m=wt.get(D,T.length),m.init(),T.push(m),et.enabled===!0&&et.isPresenting===!0){let _t=M.xr.getDepthSensingMesh();_t!==null&&Un(_t,Y,-1/0,M.sortObjects)}Un(D,Y,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ht,pt),dt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,dt&&Dt.addToRenderList(m,D),this.info.render.frame++,C===!0&&mt.beginShadows();let Q=g.state.shadowsArray;At.render(Q,D,Y),C===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=m.opaque,Z=m.transmissive;if(g.setupLights(),Y.isArrayCamera){let _t=Y.cameras;if(Z.length>0)for(let Pt=0,Ut=_t.length;Pt<Ut;Pt++){let Nt=_t[Pt];ci(tt,Z,D,Nt)}dt&&Dt.render(D);for(let Pt=0,Ut=_t.length;Pt<Ut;Pt++){let Nt=_t[Pt];$i(m,D,Nt,Nt.viewport)}}else Z.length>0&&ci(tt,Z,D,Y),dt&&Dt.render(D),$i(m,D,Y);R!==null&&(F.updateMultisampleRenderTarget(R),F.updateRenderTargetMipmap(R)),D.isScene===!0&&D.onAfterRender(M,D,Y),te.resetDefaultState(),S=-1,w=null,b.pop(),b.length>0?(g=b[b.length-1],C===!0&&mt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Un(D,Y,Q,tt){if(D.visible===!1)return;if(D.layers.test(Y.layers)){if(D.isGroup)Q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Y);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||_.intersectsSprite(D)){tt&&it.setFromMatrixPosition(D.matrixWorld).applyMatrix4(W);let Pt=nt.update(D),Ut=D.material;Ut.visible&&m.push(D,Pt,Ut,Q,it.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||_.intersectsObject(D))){let Pt=nt.update(D),Ut=D.material;if(tt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),it.copy(D.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),it.copy(Pt.boundingSphere.center)),it.applyMatrix4(D.matrixWorld).applyMatrix4(W)),Array.isArray(Ut)){let Nt=Pt.groups;for(let Zt=0,Jt=Nt.length;Zt<Jt;Zt++){let kt=Nt[Zt],ne=Ut[kt.materialIndex];ne&&ne.visible&&m.push(D,Pt,ne,Q,it.z,kt)}}else Ut.visible&&m.push(D,Pt,Ut,Q,it.z,null)}}let _t=D.children;for(let Pt=0,Ut=_t.length;Pt<Ut;Pt++)Un(_t[Pt],Y,Q,tt)}function $i(D,Y,Q,tt){let Z=D.opaque,_t=D.transmissive,Pt=D.transparent;g.setupLightsView(Q),C===!0&&mt.setGlobalState(M.clippingPlanes,Q),tt&&yt.viewport(P.copy(tt)),Z.length>0&&Aa(Z,Y,Q),_t.length>0&&Aa(_t,Y,Q),Pt.length>0&&Aa(Pt,Y,Q),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function ci(D,Y,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[tt.id]===void 0&&(g.state.transmissionRenderTarget[tt.id]=new Ri(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?Jo:Ci,minFilter:Us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let _t=g.state.transmissionRenderTarget[tt.id],Pt=tt.viewport||P;_t.setSize(Pt.z,Pt.w);let Ut=M.getRenderTarget();M.setRenderTarget(_t),M.getClearColor(O),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),dt&&Dt.render(Q);let Nt=M.toneMapping;M.toneMapping=is;let Zt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),g.setupLightsView(tt),C===!0&&mt.setGlobalState(M.clippingPlanes,tt),Aa(D,Q,tt),F.updateMultisampleRenderTarget(_t),F.updateRenderTargetMipmap(_t),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let kt=0,ne=Y.length;kt<ne;kt++){let ue=Y[kt],pe=ue.object,dn=ue.geometry,re=ue.material,Bt=ue.group;if(re.side===Ve&&pe.layers.test(tt.layers)){let yi=re.side;re.side=mn,re.needsUpdate=!0,Vd(pe,Q,tt,dn,re,Bt),re.side=yi,re.needsUpdate=!0,Jt=!0}}Jt===!0&&(F.updateMultisampleRenderTarget(_t),F.updateRenderTargetMipmap(_t))}M.setRenderTarget(Ut),M.setClearColor(O,z),Zt!==void 0&&(tt.viewport=Zt),M.toneMapping=Nt}function Aa(D,Y,Q){let tt=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,_t=D.length;Z<_t;Z++){let Pt=D[Z],Ut=Pt.object,Nt=Pt.geometry,Zt=tt===null?Pt.material:tt,Jt=Pt.group;Ut.layers.test(Q.layers)&&Vd(Ut,Y,Q,Nt,Zt,Jt)}}function Vd(D,Y,Q,tt,Z,_t){D.onBeforeRender(M,Y,Q,tt,Z,_t),D.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Z.onBeforeRender(M,Y,Q,tt,D,_t),Z.transparent===!0&&Z.side===Ve&&Z.forceSinglePass===!1?(Z.side=mn,Z.needsUpdate=!0,M.renderBufferDirect(Q,Y,tt,Z,D,_t),Z.side=ss,Z.needsUpdate=!0,M.renderBufferDirect(Q,Y,tt,Z,D,_t),Z.side=Ve):M.renderBufferDirect(Q,Y,tt,Z,D,_t),D.onAfterRender(M,Y,Q,tt,Z,_t)}function Ea(D,Y,Q){Y.isScene!==!0&&(Y=rt);let tt=Ct.get(D),Z=g.state.lights,_t=g.state.shadowsArray,Pt=Z.state.version,Ut=ut.getParameters(D,Z.state,_t,Y,Q),Nt=ut.getProgramCacheKey(Ut),Zt=tt.programs;tt.environment=D.isMeshStandardMaterial?Y.environment:null,tt.fog=Y.fog,tt.envMap=(D.isMeshStandardMaterial?X:I).get(D.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&D.envMap===null?Y.environmentRotation:D.envMapRotation,Zt===void 0&&(D.addEventListener("dispose",Ft),Zt=new Map,tt.programs=Zt);let Jt=Zt.get(Nt);if(Jt!==void 0){if(tt.currentProgram===Jt&&tt.lightsStateVersion===Pt)return Gd(D,Ut),Jt}else Ut.uniforms=ut.getUniforms(D),D.onBeforeCompile(Ut,M),Jt=ut.acquireProgram(Ut,Nt),Zt.set(Nt,Jt),tt.uniforms=Ut.uniforms;let kt=tt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(kt.clippingPlanes=mt.uniform),Gd(D,Ut),tt.needsLights=Ig(D),tt.lightsStateVersion=Pt,tt.needsLights&&(kt.ambientLightColor.value=Z.state.ambient,kt.lightProbe.value=Z.state.probe,kt.directionalLights.value=Z.state.directional,kt.directionalLightShadows.value=Z.state.directionalShadow,kt.spotLights.value=Z.state.spot,kt.spotLightShadows.value=Z.state.spotShadow,kt.rectAreaLights.value=Z.state.rectArea,kt.ltc_1.value=Z.state.rectAreaLTC1,kt.ltc_2.value=Z.state.rectAreaLTC2,kt.pointLights.value=Z.state.point,kt.pointLightShadows.value=Z.state.pointShadow,kt.hemisphereLights.value=Z.state.hemi,kt.directionalShadowMap.value=Z.state.directionalShadowMap,kt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,kt.spotShadowMap.value=Z.state.spotShadowMap,kt.spotLightMatrix.value=Z.state.spotLightMatrix,kt.spotLightMap.value=Z.state.spotLightMap,kt.pointShadowMap.value=Z.state.pointShadowMap,kt.pointShadowMatrix.value=Z.state.pointShadowMatrix),tt.currentProgram=Jt,tt.uniformsList=null,Jt}function Hd(D){if(D.uniformsList===null){let Y=D.currentProgram.getUniforms();D.uniformsList=Ir.seqWithValue(Y.seq,D.uniforms)}return D.uniformsList}function Gd(D,Y){let Q=Ct.get(D);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function Cg(D,Y,Q,tt,Z){Y.isScene!==!0&&(Y=rt),F.resetTextureUnits();let _t=Y.fog,Pt=tt.isMeshStandardMaterial?Y.environment:null,Ut=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gr,Nt=(tt.isMeshStandardMaterial?X:I).get(tt.envMap||Pt),Zt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Jt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),kt=!!Q.morphAttributes.position,ne=!!Q.morphAttributes.normal,ue=!!Q.morphAttributes.color,pe=is;tt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(pe=M.toneMapping);let dn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,re=dn!==void 0?dn.length:0,Bt=Ct.get(tt),yi=g.state.lights;if(C===!0&&(L===!0||D!==w)){let Nn=D===w&&tt.id===S;mt.setState(tt,D,Nn)}let oe=!1;tt.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==yi.state.version||Bt.outputColorSpace!==Ut||Z.isBatchedMesh&&Bt.batching===!1||!Z.isBatchedMesh&&Bt.batching===!0||Z.isBatchedMesh&&Bt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Bt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Bt.instancing===!1||!Z.isInstancedMesh&&Bt.instancing===!0||Z.isSkinnedMesh&&Bt.skinning===!1||!Z.isSkinnedMesh&&Bt.skinning===!0||Z.isInstancedMesh&&Bt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Bt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Bt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Bt.instancingMorph===!1&&Z.morphTexture!==null||Bt.envMap!==Nt||tt.fog===!0&&Bt.fog!==_t||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==mt.numPlanes||Bt.numIntersection!==mt.numIntersection)||Bt.vertexAlphas!==Zt||Bt.vertexTangents!==Jt||Bt.morphTargets!==kt||Bt.morphNormals!==ne||Bt.morphColors!==ue||Bt.toneMapping!==pe||Bt.morphTargetsCount!==re)&&(oe=!0):(oe=!0,Bt.__version=tt.version);let Wn=Bt.currentProgram;oe===!0&&(Wn=Ea(tt,Y,Z));let cr=!1,Cn=!1,_o=!1,me=Wn.getUniforms(),li=Bt.uniforms;if(yt.useProgram(Wn.program)&&(cr=!0,Cn=!0,_o=!0),tt.id!==S&&(S=tt.id,Cn=!0),cr||w!==D){yt.buffers.depth.getReversed()?(k.copy(D.projectionMatrix),k1(k),F1(k),me.setValue(G,"projectionMatrix",k)):me.setValue(G,"projectionMatrix",D.projectionMatrix),me.setValue(G,"viewMatrix",D.matrixWorldInverse);let qi=me.map.cameraPosition;qi!==void 0&&qi.setValue(G,q.setFromMatrixPosition(D.matrixWorld)),ct.logarithmicDepthBuffer&&me.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&me.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,Cn=!0,_o=!0)}if(Z.isSkinnedMesh){me.setOptional(G,Z,"bindMatrix"),me.setOptional(G,Z,"bindMatrixInverse");let Nn=Z.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),me.setValue(G,"boneTexture",Nn.boneTexture,F))}Z.isBatchedMesh&&(me.setOptional(G,Z,"batchingTexture"),me.setValue(G,"batchingTexture",Z._matricesTexture,F),me.setOptional(G,Z,"batchingIdTexture"),me.setValue(G,"batchingIdTexture",Z._indirectTexture,F),me.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&me.setValue(G,"batchingColorTexture",Z._colorsTexture,F));let Mo=Q.morphAttributes;if((Mo.position!==void 0||Mo.normal!==void 0||Mo.color!==void 0)&&Ht.update(Z,Q,Wn),(Cn||Bt.receiveShadow!==Z.receiveShadow)&&(Bt.receiveShadow=Z.receiveShadow,me.setValue(G,"receiveShadow",Z.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(li.envMap.value=Nt,li.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&Y.environment!==null&&(li.envMapIntensity.value=Y.environmentIntensity),Cn&&(me.setValue(G,"toneMappingExposure",M.toneMappingExposure),Bt.needsLights&&Rg(li,_o),_t&&tt.fog===!0&&vt.refreshFogUniforms(li,_t),vt.refreshMaterialUniforms(li,tt,H,J,g.state.transmissionRenderTarget[D.id]),Ir.upload(G,Hd(Bt),li,F)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ir.upload(G,Hd(Bt),li,F),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&me.setValue(G,"center",Z.center),me.setValue(G,"modelViewMatrix",Z.modelViewMatrix),me.setValue(G,"normalMatrix",Z.normalMatrix),me.setValue(G,"modelMatrix",Z.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let Nn=tt.uniformsGroups;for(let qi=0,Yi=Nn.length;qi<Yi;qi++){let Wd=Nn[qi];$.update(Wd,Wn),$.bind(Wd,Wn)}}return Wn}function Rg(D,Y){D.ambientLightColor.needsUpdate=Y,D.lightProbe.needsUpdate=Y,D.directionalLights.needsUpdate=Y,D.directionalLightShadows.needsUpdate=Y,D.pointLights.needsUpdate=Y,D.pointLightShadows.needsUpdate=Y,D.spotLights.needsUpdate=Y,D.spotLightShadows.needsUpdate=Y,D.rectAreaLights.needsUpdate=Y,D.hemisphereLights.needsUpdate=Y}function Ig(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(D,Y,Q){Ct.get(D.texture).__webglTexture=Y,Ct.get(D.depthTexture).__webglTexture=Q;let tt=Ct.get(D);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Y){let Q=Ct.get(D);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(D,Y=0,Q=0){R=D,v=Y,E=Q;let tt=!0,Z=null,_t=!1,Pt=!1;if(D){let Nt=Ct.get(D);if(Nt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(G.FRAMEBUFFER,null),tt=!1;else if(Nt.__webglFramebuffer===void 0)F.setupRenderTarget(D);else if(Nt.__hasExternalTextures)F.rebindTextures(D,Ct.get(D.texture).__webglTexture,Ct.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let kt=D.depthTexture;if(Nt.__boundDepthTexture!==kt){if(kt!==null&&Ct.has(kt)&&(D.width!==kt.image.width||D.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(D)}}let Zt=D.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Pt=!0);let Jt=Ct.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Jt[Y])?Z=Jt[Y][Q]:Z=Jt[Y],_t=!0):D.samples>0&&F.useMultisampledRTT(D)===!1?Z=Ct.get(D).__webglMultisampledFramebuffer:Array.isArray(Jt)?Z=Jt[Q]:Z=Jt,P.copy(D.viewport),N.copy(D.scissor),U=D.scissorTest}else P.copy(st).multiplyScalar(H).floor(),N.copy(Mt).multiplyScalar(H).floor(),U=y;if(yt.bindFramebuffer(G.FRAMEBUFFER,Z)&&tt&&yt.drawBuffers(D,Z),yt.viewport(P),yt.scissor(N),yt.setScissorTest(U),_t){let Nt=Ct.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Nt.__webglTexture,Q)}else if(Pt){let Nt=Ct.get(D.texture),Zt=Y||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nt.__webglTexture,Q||0,Zt)}S=-1},this.readRenderTargetPixels=function(D,Y,Q,tt,Z,_t,Pt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Ct.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ut=Ut[Pt]),Ut){yt.bindFramebuffer(G.FRAMEBUFFER,Ut);try{let Nt=D.texture,Zt=Nt.format,Jt=Nt.type;if(!ct.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=D.width-tt&&Q>=0&&Q<=D.height-Z&&G.readPixels(Y,Q,tt,Z,Lt.convert(Zt),Lt.convert(Jt),_t)}finally{let Nt=R!==null?Ct.get(R).__webglFramebuffer:null;yt.bindFramebuffer(G.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(D,Y,Q,tt,Z,_t,Pt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Ct.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ut=Ut[Pt]),Ut){let Nt=D.texture,Zt=Nt.format,Jt=Nt.type;if(!ct.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=D.width-tt&&Q>=0&&Q<=D.height-Z){yt.bindFramebuffer(G.FRAMEBUFFER,Ut);let kt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,kt),G.bufferData(G.PIXEL_PACK_BUFFER,_t.byteLength,G.STREAM_READ),G.readPixels(Y,Q,tt,Z,Lt.convert(Zt),Lt.convert(Jt),0);let ne=R!==null?Ct.get(R).__webglFramebuffer:null;yt.bindFramebuffer(G.FRAMEBUFFER,ne);let ue=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await N1(G,ue,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,kt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,_t),G.deleteBuffer(kt),G.deleteSync(ue),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Y=null,Q=0){D.isTexture!==!0&&(Io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,D=arguments[1]);let tt=Math.pow(2,-Q),Z=Math.floor(D.image.width*tt),_t=Math.floor(D.image.height*tt),Pt=Y!==null?Y.x:0,Ut=Y!==null?Y.y:0;F.setTexture2D(D,0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Pt,Ut,Z,_t),yt.unbindTexture()},this.copyTextureToTexture=function(D,Y,Q=null,tt=null,Z=0){D.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,D=arguments[1],Y=arguments[2],Z=arguments[3]||0,Q=null);let _t,Pt,Ut,Nt,Zt,Jt,kt,ne,ue,pe=D.isCompressedTexture?D.mipmaps[Z]:D.image;Q!==null?(_t=Q.max.x-Q.min.x,Pt=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,Nt=Q.min.x,Zt=Q.min.y,Jt=Q.isBox3?Q.min.z:0):(_t=pe.width,Pt=pe.height,Ut=pe.depth||1,Nt=0,Zt=0,Jt=0),tt!==null?(kt=tt.x,ne=tt.y,ue=tt.z):(kt=0,ne=0,ue=0);let dn=Lt.convert(Y.format),re=Lt.convert(Y.type),Bt;Y.isData3DTexture?(F.setTexture3D(Y,0),Bt=G.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(F.setTexture2DArray(Y,0),Bt=G.TEXTURE_2D_ARRAY):(F.setTexture2D(Y,0),Bt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Y.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Y.unpackAlignment);let yi=G.getParameter(G.UNPACK_ROW_LENGTH),oe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Wn=G.getParameter(G.UNPACK_SKIP_PIXELS),cr=G.getParameter(G.UNPACK_SKIP_ROWS),Cn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,pe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Nt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Zt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Jt);let _o=D.isDataArrayTexture||D.isData3DTexture,me=Y.isDataArrayTexture||Y.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let li=Ct.get(D),Mo=Ct.get(Y),Nn=Ct.get(li.__renderTarget),qi=Ct.get(Mo.__renderTarget);yt.bindFramebuffer(G.READ_FRAMEBUFFER,Nn.__webglFramebuffer),yt.bindFramebuffer(G.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let Yi=0;Yi<Ut;Yi++)_o&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ct.get(D).__webglTexture,Z,Jt+Yi),D.isDepthTexture?(me&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ct.get(Y).__webglTexture,Z,ue+Yi),G.blitFramebuffer(Nt,Zt,_t,Pt,kt,ne,_t,Pt,G.DEPTH_BUFFER_BIT,G.NEAREST)):me?G.copyTexSubImage3D(Bt,Z,kt,ne,ue+Yi,Nt,Zt,_t,Pt):G.copyTexSubImage2D(Bt,Z,kt,ne,ue+Yi,Nt,Zt,_t,Pt);yt.bindFramebuffer(G.READ_FRAMEBUFFER,null),yt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else me?D.isDataTexture||D.isData3DTexture?G.texSubImage3D(Bt,Z,kt,ne,ue,_t,Pt,Ut,dn,re,pe.data):Y.isCompressedArrayTexture?G.compressedTexSubImage3D(Bt,Z,kt,ne,ue,_t,Pt,Ut,dn,pe.data):G.texSubImage3D(Bt,Z,kt,ne,ue,_t,Pt,Ut,dn,re,pe):D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Z,kt,ne,_t,Pt,dn,re,pe.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Z,kt,ne,pe.width,pe.height,dn,pe.data):G.texSubImage2D(G.TEXTURE_2D,Z,kt,ne,_t,Pt,dn,re,pe);G.pixelStorei(G.UNPACK_ROW_LENGTH,yi),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,oe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Wn),G.pixelStorei(G.UNPACK_SKIP_ROWS,cr),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Cn),Z===0&&Y.generateMipmaps&&G.generateMipmap(Bt),yt.unbindTexture()},this.copyTextureToTexture3D=function(D,Y,Q=null,tt=null,Z=0){return D.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,D=arguments[2],Y=arguments[3],Z=arguments[4]||0),Io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,Y,Q,tt,Z)},this.initRenderTarget=function(D){Ct.get(D).__webglFramebuffer===void 0&&F.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?F.setTextureCube(D,0):D.isData3DTexture?F.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?F.setTexture2DArray(D,0):F.setTexture2D(D,0),yt.unbindTexture()},this.resetState=function(){v=0,E=0,R=null,yt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var bc=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vo=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qf=new B,Yf=new ie,Zf=new ie,P2=new B,Jf=new $t,Za=new B,oh=new Jn,Kf=new $t,ah=new ks,Sc=class extends Xt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yd,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Za),this.boundingSphere.expandByPoint(Za)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(s),t.ray.intersectsSphere(oh)!==!1&&(Kf.copy(s).invert(),ah.copy(t.ray).applyMatrix4(Kf),!(this.boundingBox!==null&&ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ah)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ie,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Yd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===o1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Yf.fromBufferAttribute(s.attributes.skinIndex,t),Zf.fromBufferAttribute(s.attributes.skinWeight,t),qf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Zf.getComponent(r);if(o!==0){let a=Yf.getComponent(r);Jf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(P2.copy(qf).applyMatrix4(Jf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ho=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},Or=class extends xn{constructor(t=null,e=1,i=1,s,r,o,a,c,d=Pn,l=Pn,h,u){super(null,o,a,c,d,l,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jf=new $t,L2=new $t,wc=class n{constructor(t=[],e=[]){this.uuid=$s(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new $t;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:L2;jf.multiplyMatrices(a,e[r]),jf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Or(e,t,t,Fn,Zn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ho),this.bones.push(o),this.boneInverses.push(new $t().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Fs=class extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new $t,Qf=new $t,Ja=[],tp=new di,D2=new $t,Ao=new Xt,Eo=new Jn,Bs=class extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,D2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sr),tp.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(tp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sr),Eo.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(i),t.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Qf.multiplyMatrices(i,Sr),Ao.matrixWorld=Qf,Ao.raycast(t,Ja);for(let o=0,a=Ja.length;o<a;o++){let c=Ja[o];c.instanceId=r,c.object=this,e.push(c)}Ja.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(s*this.count),s,this.count,Wu,Zn));let r=this.morphTexture.source.data.data,o=0;for(let d=0;d<i.length;d++)o+=i[d];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Go=class extends Ii{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tc=new B,Ac=new B,ep=new $t,Co=new ks,Ka=new Jn,ch=new B,np=new B,gu=class extends we{constructor(t=new ae,e=new Go){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Tc.fromBufferAttribute(e,s-1),Ac.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Tc.distanceTo(Ac);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;ep.copy(s).invert(),Co.copy(t.ray).applyMatrix4(ep);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=this.isLineSegments?2:1,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=d){let g=l.getX(x),T=l.getX(x+1),b=ja(this,t,Co,c,g,T);b&&e.push(b)}if(this.isLineLoop){let x=l.getX(p-1),m=l.getX(f),g=ja(this,t,Co,c,x,m);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=d){let g=ja(this,t,Co,c,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=ja(this,t,Co,c,p-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ja(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Tc.fromBufferAttribute(o,s),Ac.fromBufferAttribute(o,r),e.distanceSqToSegment(Tc,Ac,ch,np)>i)return;ch.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ch);if(!(c<t.near||c>t.far))return{distance:c,point:np.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ip=new B,sp=new B,Ec=class extends gu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ip.fromBufferAttribute(e,s),sp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ip.distanceTo(sp);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Os=class extends Ii{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rp=new $t,xu=new ks,Qa=new Jn,tc=new B,zr=class extends we{constructor(t=new ae,e=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,t.ray.intersectsSphere(Qa)===!1)return;rp.copy(s).invert(),xu.copy(t.ray).applyMatrix4(rp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=i.index,h=i.attributes.position;if(d!==null){let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let m=d.getX(p);tc.fromBufferAttribute(h,m),op(tc,m,c,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=u,x=f;p<x;p++)tc.fromBufferAttribute(h,p),op(tc,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function op(n,t,e,i,s,r,o){let a=xu.distanceSqToPoint(n);if(a<e){let c=new B;xu.closestPointToPoint(n,c),c.applyMatrix4(i);let d=s.ray.origin.distanceTo(c);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vr=class extends xn{constructor(t,e,i,s,r,o,a,c,d){super(t,e,i,s,r,o,a,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,d;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),d=i[s]-o,d<0)a=s+1;else if(d>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let l=i[s],u=i[s+1]-l,f=(o-l)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ot:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new B,s=[],r=[],o=[],a=new B,c=new $t;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let d=Number.MAX_VALUE,l=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);l<=d&&(d=l,i.set(1,0,0)),h<=d&&(d=h,i.set(0,1,0)),u<=d&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ze(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Cc=class extends Kn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),d=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=d-this.aY;c=u*l-f*h+this.aX,d=u*h+f*l+this.aY}return i.set(c,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yu=class extends Cc{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ju(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,d){s(o,a,d*(a-r),d*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,d,l,h){let u=(o-r)/d-(a-r)/(d+l)+(a-o)/l,f=(a-o)/l-(c-o)/(l+h)+(c-a)/h;u*=l,f*=l,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ec=new B,lh=new Ju,hh=new Ju,uh=new Ju,jn=class extends Kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let d,l;this.closed||a>0?d=s[(a-1)%r]:(ec.subVectors(s[0],s[1]).add(s[0]),d=ec);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(ec.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=ec),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(d.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(l),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),lh.initNonuniformCatmullRom(d.x,h.x,u.x,l.x,p,x,m),hh.initNonuniformCatmullRom(d.y,h.y,u.y,l.y,p,x,m),uh.initNonuniformCatmullRom(d.z,h.z,u.z,l.z,p,x,m)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(d.x,h.x,u.x,l.x,this.tension),hh.initCatmullRom(d.y,h.y,u.y,l.y,this.tension),uh.initCatmullRom(d.z,h.z,u.z,l.z,this.tension));return i.set(lh.calc(c),hh.calc(c),uh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ap(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function U2(n,t){let e=1-n;return e*e*t}function N2(n,t){return 2*(1-n)*n*t}function k2(n,t){return n*n*t}function No(n,t,e,i){return U2(n,t)+N2(n,e)+k2(n,i)}function F2(n,t){let e=1-n;return e*e*e*t}function B2(n,t){let e=1-n;return 3*e*e*n*t}function O2(n,t){return 3*(1-n)*n*n*t}function z2(n,t){return n*n*n*t}function ko(n,t,e,i,s){return F2(n,t)+B2(n,e)+O2(n,i)+z2(n,s)}var vu=class extends Kn{constructor(t=new Ot,e=new Ot,i=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ot){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ko(t,s.x,r.x,o.x,a.x),ko(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_u=class extends Kn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ko(t,s.x,r.x,o.x,a.x),ko(t,s.y,r.y,o.y,a.y),ko(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mu=class extends Kn{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bu=class extends Kn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Su=class extends Kn{constructor(t=new Ot,e=new Ot,i=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ot){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(No(t,s.x,r.x,o.x),No(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends Kn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(No(t,s.x,r.x,o.x),No(t,s.y,r.y,o.y),No(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wu=class extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],d=s[o],l=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(ap(a,c.x,d.x,l.x,h.x),ap(a,c.y,d.y,l.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},V2=Object.freeze({__proto__:null,ArcCurve:yu,CatmullRomCurve3:jn,CubicBezierCurve:vu,CubicBezierCurve3:_u,EllipseCurve:Cc,LineCurve:Mu,LineCurve3:bu,QuadraticBezierCurve:Su,QuadraticBezierCurve3:Rc,SplineCurve:wu});var qe=class n extends ae{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let d=this;s=Math.floor(s),r=Math.floor(r);let l=[],h=[],u=[],f=[],p=0,x=[],m=i/2,g=0;T(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(l),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function T(){let M=new B,A=new B,v=0,E=(e-t)/i;for(let R=0;R<=r;R++){let S=[],w=R/r,P=w*(e-t)+t;for(let N=0;N<=s;N++){let U=N/s,O=U*c+a,z=Math.sin(O),V=Math.cos(O);A.x=P*z,A.y=-w*i+m,A.z=P*V,h.push(A.x,A.y,A.z),M.set(z,E,V).normalize(),u.push(M.x,M.y,M.z),f.push(U,1-w),S.push(p++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let w=x[S][R],P=x[S+1][R],N=x[S+1][R+1],U=x[S][R+1];(t>0||S!==0)&&(l.push(w,P,U),v+=3),(e>0||S!==r-1)&&(l.push(P,N,U),v+=3)}d.addGroup(g,v,0),g+=v}function b(M){let A=p,v=new Ot,E=new B,R=0,S=M===!0?t:e,w=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,m*w,0),u.push(0,w,0),f.push(.5,.5),p++;let P=p;for(let N=0;N<=s;N++){let O=N/s*c+a,z=Math.cos(O),V=Math.sin(O);E.x=S*V,E.y=m*w,E.z=S*z,h.push(E.x,E.y,E.z),u.push(0,w,0),v.x=z*.5+.5,v.y=V*.5*w+.5,f.push(v.x,v.y),p++}for(let N=0;N<s;N++){let U=A+N,O=P+N;M===!0?l.push(O,O+1,U):l.push(O+1,O,U),R+=3}d.addGroup(g,R,M===!0?1:2),g+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ic=class n extends qe{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wo=class n extends ae{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),d(i),l(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let b=new B,M=new B,A=new B;for(let v=0;v<e.length;v+=3)f(e[v+0],b),f(e[v+1],M),f(e[v+2],A),c(b,M,A,T)}function c(T,b,M,A){let v=A+1,E=[];for(let R=0;R<=v;R++){E[R]=[];let S=T.clone().lerp(M,R/v),w=b.clone().lerp(M,R/v),P=v-R;for(let N=0;N<=P;N++)N===0&&R===v?E[R][N]=S:E[R][N]=S.clone().lerp(w,N/P)}for(let R=0;R<v;R++)for(let S=0;S<2*(v-R)-1;S++){let w=Math.floor(S/2);S%2===0?(u(E[R][w+1]),u(E[R+1][w]),u(E[R][w])):(u(E[R][w+1]),u(E[R+1][w+1]),u(E[R+1][w]))}}function d(T){let b=new B;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(T),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function l(){let T=new B;for(let b=0;b<r.length;b+=3){T.x=r[b+0],T.y=r[b+1],T.z=r[b+2];let M=m(T)/2/Math.PI+.5,A=g(T)/Math.PI+.5;o.push(M,1-A)}p(),h()}function h(){for(let T=0;T<o.length;T+=6){let b=o[T+0],M=o[T+2],A=o[T+4],v=Math.max(b,M,A),E=Math.min(b,M,A);v>.9&&E<.1&&(b<.2&&(o[T+0]+=1),M<.2&&(o[T+2]+=1),A<.2&&(o[T+4]+=1))}}function u(T){r.push(T.x,T.y,T.z)}function f(T,b){let M=T*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let T=new B,b=new B,M=new B,A=new B,v=new Ot,E=new Ot,R=new Ot;for(let S=0,w=0;S<r.length;S+=9,w+=6){T.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),v.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),R.set(o[w+4],o[w+5]),A.copy(T).add(b).add(M).divideScalar(3);let P=m(A);x(v,w+0,T,P),x(E,w+2,b,P),x(R,w+4,M,P)}}function x(T,b,M,A){A<0&&T.x===1&&(o[b]=T.x-1),M.x===0&&M.z===0&&(o[b]=A/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function g(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},zs=class n extends Wo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var H2={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Op(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,d,l,h,u,f;if(i&&(r=q2(n,t,r,e)),n.length>80*e){a=d=n[0],c=l=n[1];for(let p=e;p<s;p+=e)h=n[p],u=n[p+1],h<a&&(a=h),u<c&&(c=u),h>d&&(d=h),u>l&&(l=u);f=Math.max(d-a,l-c),f=f!==0?32767/f:0}return Xo(r,o,e,a,c,f,0),o}};function Op(n,t,e,i,s){let r,o;if(s===sM(n,t,e,i)>0)for(r=t;r<e;r+=i)o=cp(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=cp(r,n[r],n[r+1],o);return o&&Wc(o,o.next)&&(qo(o),o=o.next),o}function Vs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Wc(e,e.next)||_e(e.prev,e,e.next)===0)){if(qo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&j2(n,i,s,r);let a=n,c,d;for(;n.prev!==n.next;){if(c=n.prev,d=n.next,r?W2(n,i,s,r):G2(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(d.i/e|0),qo(n),n=d.next,a=d.next;continue}if(n=d,n===a){o?o===1?(n=X2(Vs(n),t,e),Xo(n,t,e,i,s,r,2)):o===2&&$2(n,t,e,i,s,r):Xo(Vs(n),t,e,i,s,r,1);break}}}function G2(n){let t=n.prev,e=n,i=n.next;if(_e(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,d=i.y,l=s<r?s<o?s:o:r<o?r:o,h=a<c?a<d?a:d:c<d?c:d,u=s>r?s>o?s:o:r>o?r:o,f=a>c?a>d?a:d:c>d?c:d,p=i.next;for(;p!==t;){if(p.x>=l&&p.x<=u&&p.y>=h&&p.y<=f&&Ar(s,a,r,c,o,d,p.x,p.y)&&_e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function W2(n,t,e,i){let s=n.prev,r=n,o=n.next;if(_e(s,r,o)>=0)return!1;let a=s.x,c=r.x,d=o.x,l=s.y,h=r.y,u=o.y,f=a<c?a<d?a:d:c<d?c:d,p=l<h?l<u?l:u:h<u?h:u,x=a>c?a>d?a:d:c>d?c:d,m=l>h?l>u?l:u:h>u?h:u,g=Tu(f,p,t,e,i),T=Tu(x,m,t,e,i),b=n.prevZ,M=n.nextZ;for(;b&&b.z>=g&&M&&M.z<=T;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Ar(a,l,c,h,d,u,b.x,b.y)&&_e(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ar(a,l,c,h,d,u,M.x,M.y)&&_e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Ar(a,l,c,h,d,u,b.x,b.y)&&_e(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=T;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ar(a,l,c,h,d,u,M.x,M.y)&&_e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function X2(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Wc(s,r)&&zp(s,i,i.next,r)&&$o(s,r)&&$o(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),qo(i),qo(i.next),i=n=r),i=i.next}while(i!==n);return Vs(i)}function $2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&eM(o,a)){let c=Vp(o,a);o=Vs(o,o.next),c=Vs(c,c.next),Xo(o,t,e,i,s,r,0),Xo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function q2(n,t,e,i){let s=[],r,o,a,c,d;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,d=Op(n,a,c,i,!1),d===d.next&&(d.steiner=!0),s.push(tM(d));for(s.sort(Y2),r=0;r<s.length;r++)e=Z2(s[r],e);return e}function Y2(n,t){return n.x-t.x}function Z2(n,t){let e=J2(n,t);if(!e)return t;let i=Vp(e,n);return Vs(i,i.next),Vs(e,e.next)}function J2(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,d=s.y,l=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ar(o<d?r:i,o,c,d,o<d?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),$o(e,n)&&(h<l||h===l&&(e.x>s.x||e.x===s.x&&K2(s,e)))&&(s=e,l=h)),e=e.next;while(e!==a);return s}function K2(n,t){return _e(n.prev,n,t.prev)<0&&_e(t.next,n,n.next)<0}function j2(n,t,e,i){let s=n;do s.z===0&&(s.z=Tu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Q2(s)}function Q2(n){let t,e,i,s,r,o,a,c,d=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<d&&(a++,i=i.nextZ,!!i);t++);for(c=d;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,d*=2}while(o>1);return n}function Tu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function tM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ar(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function eM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!nM(n,t)&&($o(n,t)&&$o(t,n)&&iM(n,t)&&(_e(n.prev,n,t.prev)||_e(n,t.prev,t))||Wc(n,t)&&_e(n.prev,n,n.next)>0&&_e(t.prev,t,t.next)>0)}function _e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Wc(n,t){return n.x===t.x&&n.y===t.y}function zp(n,t,e,i){let s=ic(_e(n,t,e)),r=ic(_e(n,t,i)),o=ic(_e(e,i,n)),a=ic(_e(e,i,t));return!!(s!==r&&o!==a||s===0&&nc(n,e,t)||r===0&&nc(n,i,t)||o===0&&nc(e,n,i)||a===0&&nc(e,t,i))}function nc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ic(n){return n>0?1:n<0?-1:0}function nM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function $o(n,t){return _e(n.prev,n,n.next)<0?_e(n,t,n.next)>=0&&_e(n,n.prev,t)>=0:_e(n,t,n.prev)<0||_e(n,n.next,t)<0}function iM(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vp(n,t){let e=new Au(n.i,n.x,n.y),i=new Au(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function cp(n,t,e,i){let s=new Au(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Au(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sM(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Pc=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];lp(t),hp(i,t);let o=t.length;e.forEach(lp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,hp(i,e[c]);let a=H2.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function lp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function hp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Lc=class n extends Wo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ln=class n extends Wo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Pi=class n extends ae{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],d=[],l=[],h=t,u=(e-t)/s,f=new B,p=new Ot;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),c.push(f.x,f.y,f.z),d.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,l.push(p.x,p.y)}h+=u}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let T=g+m,b=T,M=T+i+1,A=T+i+2,v=T+1;a.push(b,M,v),a.push(M,A,v)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Hs=class n extends ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),d=0,l=[],h=new B,u=new B,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let T=[],b=g/i,M=0;g===0&&o===0?M=.5/e:g===i&&c===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){let v=A/e;h.x=-t*Math.cos(s+v*r)*Math.sin(o+b*a),h.y=t*Math.cos(o+b*a),h.z=t*Math.sin(s+v*r)*Math.sin(o+b*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),m.push(v+M,1-b),T.push(d++)}l.push(T)}for(let g=0;g<i;g++)for(let T=0;T<e;T++){let b=l[g][T+1],M=l[g][T],A=l[g+1][T],v=l[g+1][T+1];(g!==0||o>0)&&f.push(b,M,v),(g!==i-1||c<Math.PI)&&f.push(M,A,v)}this.setIndex(f),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var He=class n extends ae{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],d=[],l=new B,h=new B,u=new B;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){let x=p/s*r,m=f/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),l.x=t*Math.cos(x),l.y=t*Math.sin(x),u.subVectors(h,l).normalize(),c.push(u.x,u.y,u.z),d.push(p/s),d.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,m=(s+1)*(f-1)+p-1,g=(s+1)*(f-1)+p,T=(s+1)*f+p;o.push(x,m,T),o.push(m,g,T)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Dc=class n extends ae{constructor(t=new Rc(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,d=new Ot,l=new B,h=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),T(),g()}function m(b){l=t.getPointAt(b/e,l);let M=o.normals[b],A=o.binormals[b];for(let v=0;v<=s;v++){let E=v/s*Math.PI*2,R=Math.sin(E),S=-Math.cos(E);c.x=S*M.x+R*A.x,c.y=S*M.y+R*A.y,c.z=S*M.z+R*A.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=l.x+i*c.x,a.y=l.y+i*c.y,a.z=l.z+i*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let A=(s+1)*(b-1)+(M-1),v=(s+1)*b+(M-1),E=(s+1)*b+M,R=(s+1)*(b-1)+M;p.push(A,v,R),p.push(v,E,R)}}function T(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)d.x=b/e,d.y=M/s,f.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new V2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Fe=class extends Ii{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rp,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function sc(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function rM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Hr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eu=class extends Hr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zd,endingEnd:Zd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jd:r=t,a=2*e-i;break;case Kd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Jd:o=t,c=2*i-e;break;case Kd:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let d=(i-e)*.5,l=this.valueSize;this._weightPrev=d/(e-a),this._weightNext=d/(c-i),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,d=c-a,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,T=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,b=(-1-f)*m+(1.5+f)*x+.5*p,M=f*m-f*x;for(let A=0;A!==a;++A)r[A]=g*o[l+A]+T*o[d+A]+b*o[c+A]+M*o[h+A];return r}},Cu=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,d=c-a,l=(i-e)/(s-e),h=1-l;for(let u=0;u!==a;++u)r[u]=o[d+u]*h+o[c+u]*l;return r}},Ru=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sc(e,this.TimeBufferType),this.values=sc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:sc(t.times,Array),values:sc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ru(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case uc:e=this.InterpolantFactoryMethodDiscrete;break;case Qh:e=this.InterpolantFactoryMethodLinear;break;case Dl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uc;case this.InterpolantFactoryMethodLinear:return Qh;case this.InterpolantFactoryMethodSmooth:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&rM(s))for(let a=0,c=s.length;a!==c;++a){let d=s[a];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Dl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,d=t[a],l=t[a+1];if(d!==l&&(a!==1||d!==t[0]))if(s)c=!0;else{let h=a*i,u=h-i,f=h+i;for(let p=0;p!==i;++p){let x=e[h+p];if(x!==e[u+p]||x!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,d=0;d!==i;++d)e[c+d]=e[a+d];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Qh;var Gs=class extends Qn{constructor(t,e,i){super(t,e,i)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=uc;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Iu=class extends Qn{};Iu.prototype.ValueTypeName="color";var Pu=class extends Qn{};Pu.prototype.ValueTypeName="number";var Lu=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),d=t*a;for(let l=d+a;d!==l;d+=4)yn.slerpFlat(r,0,o,d-a,o,d,c);return r}},Uc=class extends Qn{InterpolantFactoryMethodLinear(t){return new Lu(this.times,this.values,this.getValueSize(),t)}};Uc.prototype.ValueTypeName="quaternion";Uc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends Qn{constructor(t,e,i){super(t,e,i)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=uc;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Du=class extends Qn{};Du.prototype.ValueTypeName="vector";var Uu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return d.push(l,h),this},this.removeHandler=function(l){let h=d.indexOf(l);return h!==-1&&d.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=d.length;h<u;h+=2){let f=d[h],p=d[h+1];if(f.global&&(f.lastIndex=0),f.test(l))return p}return null}}},oM=new Uu,Nu=class{constructor(t){this.manager=t!==void 0?t:oM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Nu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yo=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Nc=class extends Yo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dh=new $t,up=new B,dp=new B,kc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;up.setFromMatrixPosition(t.matrixWorld),e.position.copy(up),dp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dp),e.updateMatrixWorld(),dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var fp=new $t,Ro=new B,fh=new B,ku=class extends kc{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ro.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ro),fh.copy(i.position),fh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(fh),i.updateMatrixWorld(),s.makeTranslation(-Ro.x,-Ro.y,-Ro.z),fp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fp)}},Fc=class extends Yo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Fu=class extends kc{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends Yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Fu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bc=class extends ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ku="\\[\\]\\.:\\/",aM=new RegExp("["+Ku+"]","g"),ju="[^"+Ku+"]",cM="[^"+Ku.replace("\\.","")+"]",lM=/((?:WC+[\/:])*)/.source.replace("WC",ju),hM=/(WCOD+)?/.source.replace("WCOD",cM),uM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),dM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),fM=new RegExp("^"+lM+hM+uM+dM+"$"),pM=["material","materials","bones","map"],Bu=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(aM,"")}static parseTrackName(t){let e=fM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);pM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let d=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===d){d=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(d!==void 0){if(t[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let o=t[s];if(o===void 0){let d=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Bu;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iS=new Float32Array(1);var pp=new $t,Oc=class{constructor(t,e,i=0,s=1/0){this.ray=new ks(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pp),this}intersectObject(t,e=!0,i=[]){return Ou(t,this,i,e),i.sort(mp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ou(t[s],this,i,e);return i.sort(mp),i}};function mp(n,t){return n.distance-t.distance}function Ou(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ou(r[o],t,e,!0)}}var gp=new B,rc=new B,zc=class{constructor(t=new B,e=new B){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){gp.subVectors(t,this.start),rc.subVectors(this.end,this.start);let i=rc.dot(rc),r=rc.dot(gp)/i;return e&&(r=ze(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Xc(n){return Math.max(40,Math.min(160,Math.round(n/20)*20))}var Hp=n=>n/125;function td(n,t=!1){let e=new Nc(t?13818367:16775935,t?13544653:16768745,t?1.47:1.54),i=new Zo(t?16768969:16773604,t?1.77:1.91);i.position.set(-6,10,5);let s=new Zo(t?11924735:14282239,t?1.37:1.18);return s.position.set(4,5,-6),n.add(i,e,s,i.target),t&&(i.castShadow=!0,Object.assign(i.shadow.camera,{left:-13,right:13,top:14,bottom:-14,near:.05,far:40}),i.shadow.normalBias=.019,i.shadow.bias=-38e-5,i.shadow.radius=3,i.shadow.mapSize.set(2048,2048)),i}var Qu,Gp=10;function qs(){if(Qu)return Qu;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.24,.89],[.53,.54],[.84,.094],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),Qu=new Vr(n)}function Li(n,t,e=.34){let i=new Xt(new $e(n,t),new Me({map:qs(),color:4141399,transparent:!0,opacity:e,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.018,i}var Ko=new B;function Bn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ko.copy(t),Ko[i]=0,Ko.normalize();let d=.5*o/(o+a),l=1-Ko.angleTo(n)/c;return Math.sign(Ko[e])===1?l*d:a/(o+a)+d+d*(1-l)}var $c=class extends ve{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new B,c=new B,d=new B(t,e,i).divideScalar(2).subScalar(r),l=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,f=l.length/6,p=new B,x=.5/s;for(let m=0,g=0;m<l.length;m+=3,g+=2)switch(a.fromArray(l,m),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),l[m+0]=d.x*Math.sign(a.x)+c.x*r,l[m+1]=d.y*Math.sign(a.y)+c.y*r,l[m+2]=d.z*Math.sign(a.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/f)){case 0:p.set(1,0,0),u[g+0]=Bn(p,c,"z","y",r,i),u[g+1]=1-Bn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),u[g+0]=1-Bn(p,c,"z","y",r,i),u[g+1]=1-Bn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),u[g+0]=1-Bn(p,c,"x","z",r,t),u[g+1]=Bn(p,c,"z","x",r,i);break;case 3:p.set(0,-1,0),u[g+0]=1-Bn(p,c,"x","z",r,t),u[g+1]=1-Bn(p,c,"z","x",r,i);break;case 4:p.set(0,0,1),u[g+0]=1-Bn(p,c,"x","y",r,t),u[g+1]=1-Bn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),u[g+0]=Bn(p,c,"x","y",r,t),u[g+1]=1-Bn(p,c,"y","x",r,e);break}}};var Xp=Math.PI*2,Wp=(n,t)=>Math.sign(n)*Math.abs(n)**t;function $p(n,t,e,i=!0){let s=[],r=[],o=[],a=[],c=i?n:n+1;for(let l=0;l<t;l++)for(let h=0;h<c;h++){let[u,f,p,x=1,m=0,g=0]=e(h/n,l,h);if(s.push(u,f,p),a.push(x),o.push(m,g),l){if(h===n)continue;let T=(l-1)*c+h,b=(l-1)*c+(h+1)%c;r.push(T,b,T+c,T+c,b,b+c)}}let d=new ae;return d.setAttribute("position",new zt(s,3)),d.setAttribute("uv",new zt(o,2)),d.setIndex(r),d.computeVertexNormals(),d.userData.ao=a,d}function be(n,t=16,e=1,i=!1){let s=$p(t,n.length,(r,o)=>{let[a,c,d=c,l=0,h=1,u=0]=n[o],f=(r-.5)*Xp,p=qt.clamp(.5+f/3.36,0,1);return[u+c*Wp(Math.sin(f),e),a,l+d*Wp(Math.cos(f),e),h,p,(a+.54)/1.08]},!i);if(i){let r=s.attributes.normal;for(let o=0;o<n.length;o++){let a=o*(t+1);r.setXYZ(a,0,r.getY(a),r.getZ(a)),r.setXYZ(a+t,0,r.getY(a),r.getZ(a))}}return s}function _n(n,t,e,i=12,s=8){return new Hs(1,i,s).scale(n,t,e)}function Te(n,t,e,i=.06,s=1){return i?new $c(n,t,e,s,i):new ve(n,t,e)}function Di(n,t,e=8,i=1,s=0,r=[0,0,1]){let o=n.map(d=>new B(...d));if(s){let d=new jn(o);o=Array.from({length:s+1},(h,u)=>d.getPoint(u/s));let l=t;t=o.map((h,u)=>{let f=u/s*(l.length-1),p=Math.floor(f);return qt.lerp(l[p],l[p+1]??l[p],f-p)})}let a=new B(...r),c=o.map((d,l)=>{let h=o[Math.min(l+1,o.length-1)].clone().sub(o[Math.max(l-1,0)]).normalize();Math.abs(h.dot(a))>.995&&(a=new B(1,0,0));let u=a.clone().cross(h).normalize();return a=h.clone().cross(u).normalize(),[u,a]});return $p(e,o.length,(d,l)=>{let[h,u]=c[l],f=d*Xp,p=o[l].clone().addScaledVector(h,t[l]*Math.cos(f)).addScaledVector(u,t[l]*i*Math.sin(f));return[p.x,p.y,p.z,.8+.2*Math.sin(Math.PI*l/(o.length-1))]})}function Ye(n,t,e=1){let i=new Et(t),s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=(n.userData.ao?.[o]??1)*(typeof e=="function"?e(s.getX(o),s.getY(o),s.getZ(o)):e);r.push(i.r*a,i.g*a,i.b*a)}return n.setAttribute("color",new zt(r,3)),n}var de={x:-3.42,z:-1.74},mM=3.25,$r=(n,t,e)=>Math.min(e,Math.max(t,n)),qc=(n,t)=>Math.hypot(n,t),Gt=(n,t)=>qc(n.x-t.x,n.z-t.z),Ae=n=>-6.22-.6*Math.sin(n*.52),qp=n=>n.z<Ae(n.x),Ni={left:-36,right:36,top:-55,bottom:29},Zc={left:-13,right:13,top:76,bottom:100},Mn=[{x:0,z:26},{x:0,z:78}],jo=[[-8,81],[8,81],[-9,88],[9,88],[-8,96],[8,96],[0,97]],Jc=n=>n.z>=Zc.top?1:0,On=[mM,-22.5,22.5],Yp=n=>On.some(t=>Math.abs(n-t)<=1.28),bn=n=>Jc(n)===1||!qp(n)&&Math.abs(n.x)<10.4&&n.z<8,sn=n=>qp(n)?n.z<-28?2:1:0,Ui=[[-8.45,-.62,.94],[-8.6,-4.7,.83],[-1.11,-4.19,.67],[7.42,-3.29,1.15],[8.42,1.659,.78],[-7.92,7.2,.99],[-4.93,11.38,.82],[7.71,9.59,.99],[10.7,6.7,1.13],[-12,1.33,1.18],[-14,6.44,1.3],[-12,-3,.9],[14,-2.32,1.17],[-7.64,-10.81,1.32],[-4.32,-9.63,.95],[.59,-12.54,1.09],[9.43,-11.1,.94],[11.2,-12.3,1.26],[-12.63,-14.66,1.16],[-8.93,-17.42,.91],[-6.45,-23.45,1.22],[.13,-19.51,1.12],[7.38,-18.37,1.26],[11.37,-16.61,.95],[12.5,-23.17,1.26],[4.3,-26.42,1.21],[-10.55,-28.33,1.04],[-14.57,-21.21,.86],[-3.38,-29.71,.96],[14.59,-29.24,1.1]],Ys=[[-5.17,3.96,1],[5.32,4.26,.91],[8.2,-.06,.6],[1.16,-4.6,.58],[-9.45,5.38,.83],[-10.23,-10.8,.92],[-1.06,-10.43,.69],[7.62,-9.66,.61],[7.44,-21.5,1.1],[-6.53,-15.1,.72],[-13.6,-25.5,1.1],[1.43,-24.31,.81],[12.5,3.66,.69]],Kc=[[1.77,-9.84],[6.29,-11.32],[-2.42,-14.43],[3.16,-16.08],[12.46,-14.67],[-10.74,-13.69],[-5.3,-19.4],[10.54,-22.29],[.3,-22.46],[-11.8,-22.36],[-4.91,-26.33],[5.77,-28.72],[13.67,-26.48],[-13.19,-9.16]];Kc.push([-29,-14],[30,-10],[-23,-24],[20,-22],[32,-28],[27,-45],[8,-49],[-9,-51],[-17,-38],[-32,-49],[-30,-34],[3,-36],[14,-31],[-21,-46]);var ed=[[4.65,-10.23,4,0],[-2.26,-12.2,4,0],[19,-19,4,1],[9.11,-16.4,5,0],[-8.65,-12.6,5,0],[-16.4,-18.2,5,1],[-4.03,-17.15,6,0],[24.43,-12.11,6,0],[30.45,-23.52,6,1],[13.21,-21.82,7,0],[-29,-11.1,7,0],[-22,-25.16,7,1],[-12.18,4.03,0,0],[4.12,11.82,0,0],[-25,8,0,1],[12.73,2.03,1,0],[21.71,13.1,1,0],[29,19.5,1,1],[-5.5,14.88,2,0],[16.6,16.3,2,0],[7,24.85,2,1],[-15.36,21.08,3,0],[-28.82,18.1,3,0],[-11.52,26,3,1],[-12,-32,8,0],[6.35,-33.5,8,0],[17,-42,8,1],[10,-39.3,9,0],[-27,-37.4,9,0],[-30,-45.55,9,1],[-21,-34,10,0],[28,-35,10,0],[-14,-49,10,1],[-4.8,-40.51,11,0],[26.51,-47.4,11,0],[1.5,-51.6,11,1]],gM=[...Kc,...ed];for(let n=0;n<258;n++){let t=Math.sin(n*78.59)*35,e=Math.cos(n*33.15)*41-13;Math.abs(t)<2.8&&e>22||Math.abs(t)<17&&e>=-31&&e<=11||Math.abs(e-Ae(t))<3||gM.some(([i,s])=>qc(t-i,e-s)<2.45)||Ui.some(([i,s])=>qc(t-i,e-s)<3.3)||Ys.some(([i,s])=>qc(t-i,e-s)<2.5)||(n%3===1?Ys:Ui).push([t,e,.74+n%11*.057])}var Zp=[[-4.62,-3.98,2.47],[-2.17,-3.33,.72],[5.41,-2.42,.45],[-3.62,-1.91,.47],...[-4.32,4.32].flatMap(n=>[78,84,92,98].map(t=>[n,t,.87])),...jo.map(([n,t])=>[n,t,2.28]),...Ui.map(([n,t,e])=>[n,t,e*.582]),...Ys.map(([n,t,e])=>[n,t,e*.83])],Yc=new Map,xM=(n,t)=>Math.floor(n/4)*256+Math.floor(t/4);for(let n of Zp){let[t,e,i]=n;for(let s=Math.floor((t-i)/4);s<=Math.floor((t+i)/4);s++)for(let r=Math.floor((e-i)/4);r<=Math.floor((e+i)/4);r++){let o=s*256+r;Yc.has(o)||Yc.set(o,[]),Yc.get(o).push(n)}}var yM=[];function Ze(n,t){let e=t>=Zc.top?Zc:Ni;if(n<e.left||n>e.right||t<e.top||t>e.bottom||Math.abs(t-Ae(n))<1.57&&!Yp(n))return!1;for(let[i,s,r]of Yc.get(xM(n,t))??yM)if((i-n)**2+(s-t)**2<r*r)return!1;return!0}function nd(n,t,e,i,s){let[r,o]=n,a=Math.floor(Math.random()*121);for(let c=0;c<121;c++){let d=(a+37*c)%121,l={x:r+d%11-5,z:o+Math.floor(d/11)-5};if(!(s&&l.x===s.homeX&&l.z===s.homeZ)&&!(bn(l)||sn(l)!==t||Math.abs(l.z-Ae(l.x))<1.9||Gt(l,Mn[0])<2.2)&&!(!Ze(l.x,l.z)||!Ze(l.x+.35,l.z)||!Ze(l.x-.35,l.z)||!Ze(l.x,l.z+.35)||!Ze(l.x,l.z-.35))&&!(e.some(h=>h.hp&&Gt(h,l)<1.65)||i.some(h=>Gt(h,l)<1.1)))return l}return{x:r,z:o}}function id(n,t,e){Ze(n.x+t,n.z+e)?(n.x+=t,n.z+=e):Ze(n.x+t,n.z)?n.x+=t:Ze(n.x,n.z+e)&&(n.z+=e)}function Xr(n,t){let e=t.x-n.x,i=t.z-n.z,s=e*e+i*i;if(!s)return!0;for(let[r,o,a]of Zp){if(r+a<Math.min(n.x,t.x)||r-a>Math.max(n.x,t.x)||o+a<Math.min(n.z,t.z)||o-a>Math.max(n.z,t.z))continue;let c=$r(((r-n.x)*e+(o-n.z)*i)/s,0,1);if((n.x+c*e-r)**2+(n.z+c*i-o)**2<a*a)return!1}if(Math.min(n.z,t.z)<-4&&Math.max(n.z,t.z)>-8.5){let r=Math.ceil(Math.sqrt(s)*24);for(let o=1;o<=r;o++){let a=n.x+e*o/r;if(Math.abs(n.z+i*o/r-Ae(a))<1.57&&!Yp(a))return!1}}return!0}function Qo(n,t){let e=Jc(n)?Zc:Ni,i={x:$r(t.x,e.left,e.right),z:$r(t.z,e.top,e.bottom)};if(!Ze(i.x,i.z))t:for(let l=.24;l<4;l+=.24)for(let h=0;h<24;h++){let u=Math.atan2(n.z-i.z,n.x-i.x)+Math.PI/12*h,f=i.x+l*Math.cos(u),p=i.z+l*Math.sin(u);if(Ze(f,p)){i.x=f,i.z=p;break t}}if(Xr(n,i))return[i];let s=[{...n,g:0,f:0}],r=new Map,o=s[0],a=l=>{let h=s.length;for(;h>0;){let u=h-1>>1;if(s[u].f<=l.f)break;s[h]=s[u],h=u}s[h]=l},c=()=>{let l=s[0],h=s.pop();if(s.length){let u=0;for(;2*u+1<s.length;){let f=2*u+1;if(f+1<s.length&&s[f+1].f<s[f].f&&f++,s[f].f>=h.f)break;s[u]=s[f],u=f}s[u]=h}return l};for(let l=0;s.length&&l<34500;l++){let h=c();if(!(h.g>(r.get(h.x*256+h.z)??1/0))){if(Gt(h,i)<Gt(o,i)&&(o=h),Gt(h,i)<.76&&Xr(h,i)){o={...i,prev:h};break}for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){let p={x:Math.round(2*h.x+u)/2,z:Math.round(2*h.z+f)/2,prev:h},x=p.x*256+p.z,m=h.g+Gt(h,p);(r.get(x)??1/0)<=m||!Ze(p.x,p.z)||!Ze((h.x+p.x)/2,(h.z+p.z)/2)||(r.set(x,m),a({...p,g:m,f:m+Gt(p,i)*1.12}))}}}let d=[];for(;o.prev;){d.unshift({x:o.x,z:o.z});let l=o.prev;for(;l.prev&&Xr(o,l.prev);)l=l.prev;o=l}return d}function zn(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var jc=136,vM=-13,sd=[[[0,27],[-2,22],[-2,13],[1.1,8],[-.7,3.5],[0,.72],[1.1,-.9],[3.25,-3.12],[3.25,-7],[3.25,-9.4],[2.3,-12.31],[3.32,-15.7],[.43,-18.5],[-2.1,-22.6],[-2.8,-27]],[[.23,.33],[-1.9,-.16],[-3.48,-1.09],[-4.15,-2.3]],[[-2.7,-.62],[-7,1.74],[-12,.16],[-17,2.4]],[[.38,1.01],[3.1,1.1],[6,.03],[11.27,1.1],[17,-.1]],[[2.85,-11.32],[6.9,-13.52],[11,-14.24],[14.76,-18.33],[12.04,-22.64],[7.33,-24.36],[3,-28.94]],[[2.5,-15.5],[-2.3,-15.4],[-5.88,-13.1],[-10.33,-12.2],[-14.8,-16.8],[-14.3,-22.8],[-19,-30],[-22,-42],[-13,-50]],[[-17,2.4],[-22.5,-3],[-22.5,-11],[-16,-16],[-14,-21]],[[17,-.1],[22.5,-3],[22.5,-10],[17,-17],[20,-26],[26,-36],[20,-48],[3,-52]],[[-2.8,-27],[3,-32],[6,-39],[-4,-45],[1,-52]],[[-30,15],[-16,19],[-2,22],[10,20],[23,14],[22.5,-3]],[[-22.5,-3],[-28,6],[-30,15]]],Qc=sd.map(n=>new jn(n.map(([t,e])=>new B(t,0,e))).getSpacedPoints(n.length*6));function qr(n,t,e=0){if(n*n+t*t<(2.05+e)**2)return!0;for(let[i,s]of Qc.entries()){let r=(i===0?1.41:i===1?1.11:.838)+e;for(let o of s)if((o.x-n)**2+(o.z-t)**2<r*r)return!0}return!1}function Jp(n){let t=zn(307),e=n?3072:4096,i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d");s.scale(e/jc,e/jc),s.translate(68,81);let r=(u,f,p,x,m,g=0)=>{s.fillStyle=m,s.beginPath(),s.ellipse(u,f,p,x,g,0,Math.PI*2),s.fill()};function o(u,f,p,x,m){s.save(),s.translate(u,f),s.scale(p,x);let g=s.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,m),g.addColorStop(.43,m+"ac"),g.addColorStop(1,m+"00"),r(0,0,1,1,g),s.restore()}let a=s.createLinearGradient(0,24,1,-52);[[0,"#566675"],[.295,"#728b93"],[.42,"#617783"],[.59,"#688e89"],[.65,"#827a91"],[.78,"#695881"],[1,"#544c72"]].forEach(([u,f])=>a.addColorStop(u,f)),s.fillStyle=a,s.fillRect(-68,-81,136,136);for(let u=0;u<1130;u++){let f=t()*98-49,p=t()*110-70;s.globalAlpha=t()*.31,o(f,p,1+t()*5,.6+t()*4,t()>.5?"#c697a9":"#203853")}s.globalAlpha=1;for(let u=0;u<32e3;u++){let f=t()*90-45,p=t()*100-64;r(f,p,.043+t()*.23,.033+t()*.077,t()>.5?"#c5e9e125":"#162f572a",t()*2)}s.lineCap=s.lineJoin="round";let c=(u,f,p)=>{s.beginPath();for(let x of u)s.lineTo(x.x,x.z);s.strokeStyle=f,s.lineWidth=p,s.stroke()};for(let[u,f]of[["#73838b",.58],["#b1a099",.168],["#bdaea4",0]]){for(let[p,x]of Qc.entries())c(x,u,(p===0?2.97:p===1?2.3:1.61)+f);r(.02,0,2.36+f,2.03+f,u,-.57)}for(let u=0;u<2900;u++){let f=Qc[Math.floor(t()*Qc.length)],p=f[Math.floor(t()*f.length)],x=p.x+t()*3.6-1.8,m=p.z+t()*3.6-1.8;qr(x,m,.1)&&r(x,m,.037+t()*.122,.019+t()*.064,t()<.45?"#7b637545":"#f9dfbf45",t()-.5)}for(let u=0;u<290;u++){let f=t()*72-36,p=t()*84-55;if(!qr(f,p,-.15))continue;let x=.094+t()*.284,m=x*.72;r(f,p+.038,x,m,"#837788"),r(f,p,x,m,"#c2b8b4")}let d=Array.from({length:690},(u,f)=>{let p=-65+f*.19;return{x:p,z:Ae(p)}});for(let[u,f]of[[3.58,"#48435f"],[3.21,"#635574"],[2.96,"#384266"],[2.765,"#85e4dc"],[2.64,"#3d97ab"],[2.26,"#236083"],[1.84,"#223e69"]])c(d,f,u);for(let u=0;u<478;u++){let f=t()*84-42,p=Ae(f)+(t()-.5)*2.31;r(f,p,t()*.22+.03,.014+t()*.046,t()<.3?"#e1fff99d":"#2cb8ce66",-.17*Math.cos(f*.52))}for(let[u,f,p]of Ui)o(u+.52*p,f-.53*p,2.77*p,2.4*p,"#373851"),o(u,f,.93*p,.78*p,"#1a293b");for(let[u,f,p]of Ys)o(u,f,1.6*p,1.29*p,"#414058");o(-4.53,-3.35,4.88,3.37,"#386976"),o(-2.11,-3.44,1.33,.83,"#6a6860");for(let u of On)o(u,Ae(u),2.3,3.42,"#192742");for(let u=0;u<225;u++){let f=t()*82-41,p=t()*94-59;if(qr(f,p,.82)||Math.abs(p-Ae(f))<2.5)continue;let x=.5+t()*1.4;for(let m=0;m<3;m++)s.strokeStyle=m?"#c9b4d54f":"#4259706b",s.lineWidth=.042,s.beginPath(),s.ellipse(f,p,x+m*.127,x*.72+m*.11,.53,.2+m*.27,4.98),s.stroke()}for(let u=0;u<12;u++){s.beginPath(),s.arc(0,0,2.035,u*.524,u*.524+.388),s.strokeStyle="#ede2cead",s.lineWidth=.049,s.stroke();let f=u*.524;r(2.033*Math.cos(f),2.033*Math.sin(f),.064,.064,"#685873")}let l=new Vr(i);l.colorSpace=fn,l.anisotropy=4;let h=new Xt(new $e(jc,jc),new Fe({map:l,roughness:1}));return h.rotation.x=-Math.PI/2,h.position.z=vM,h.receiveShadow=!0,h}var fi="#394766",_M="#29445c",Je="#d6ccca",Yr="#dfa46a",rd="#8a6582",tl="#84edde",os="#fffdf0",el=Math.PI,{cos:Vn,sin:ti}=Math;function Kp(n,t){let e=zn(147),i=y=>y[Math.floor(e()*y.length)],s=new Map,r={},o=new $t,a=new yn,c=new B,d=new B,l=new vn;function h(y,_){return r[y]||(r[y]=_()),r[y]}function u(y,_,C,L,k,W,q,it,rt=0,dt=0,gt=0,G=!0){let St=y.id+"-"+G;s.has(St)||s.set(St,{g:y,cast:G,items:[]}),o.compose(d.set(C,L,k),a.setFromEuler(l.set(rt,dt,gt,"YXZ")),c.set(W,q,it)),s.get(St).items.push({matrix:o.clone(),color:new Et(_),x:C,y:L,z:k,r:Math.max(W,q,it),cluster:x})}let f=[];function p(y,_,C,L,k){f.push({x:y,y:_,z:C,r:L,color:new Et(k),cluster:x})}let x=null,m=(y,_,C,L,k,W,q,it=0,rt=0,dt=0,gt=!0)=>u(h("orb",()=>Ye(_n(1,1,1,12,8),os,(G,St)=>.84+St*.17)),y,_,C,L,k,W,q,it,rt,dt,gt),g=(y,_,C,L,k,W,q,it=0,rt=0,dt=0,gt=.09)=>u(h("box"+gt,()=>Te(1,1,1,gt)),y,_,C,L,k,W,q,it,rt,dt),T=(y,_,C,L,k,W,q,it=0,rt=0,dt=0)=>u(h("cyl",()=>new qe(1,1,1,30)),y,_,C,L,k,W,q,it,rt,dt),b=(y,_,C,L,k,W,q,it=0,rt=0,dt=0,gt=!1)=>u(h("small",()=>_n(1,1,1,6,4)),y,_,C,L,k,W,q,it,rt,dt,gt),M=(y,_,C,L,k,W,q,it=0,rt=!1)=>u(h("rock",()=>Ye(new zs(1,0),os,(dt,gt)=>.8+.22*gt)),y,_,C,L,k,W,q,.11,it,.14,rt);function A(y,_,C,L,k=5){let W=e()*6.28;for(let q=0;q<k;q++){let it=W+q*2.4,rt=C*(.65+.55*e()),dt=h("petal",()=>Ye(be([[0,.047,.03],[.34,.18,.086],[.63,.165,.077],[.911,.095,.048,.048],[1,.002,.002,.09]],5),os,(gt,G)=>.54+.55*G));u(dt,i(L),y,.008,_,rt,rt,rt,e()*.9+.28,it,0,C>.45)}}let v=["#8ca4ae","#8595b5","#ad9aba","#8fbfb6"],E=["#384964","#5a6791","#709aab","#64baae"];n.add(Jp(t));function R(y,_,C,L){if(qr(y,_,.28))return;let k=h("stalk",()=>Di([[0,0,0],[.16,.57,0],[.12,.87,0],[0,1,0]],[.072,.049,.071,.045],5));u(k,"#675580",y,0,_,C,C,C),b(L,y,C,_,.172*C,.256*C,.169*C),b(Je,y-.04*C,C*1.112,_+.085*C,.109*C,.116*C,.102*C)}function S(y,_,C,L){let k=_<-28,W=L%4===1,q=k?"#695580":"#485471",it=k?"#f59b94":W?"#9fe6d6":"#ffbd90",rt=k?"#8a657f":W?"#417f8c":"#906884",dt=h("spire",()=>Ye(be([[0,.528],[.294,.34],[.645,.21,.219,0,1,-.091],[1.31,.135,.135,0,1,-.241],[1.86,.172,.17,0,1,-.143],[2.22,.31],[2.48,.523]],10),os,(St,xt)=>.72+xt*.09)),gt=h("saucer",()=>{let St=be([[-.31,.035],[-.255,.59],[-.157,1.24],[-.062,1.445],[.051,1.478],[.194,1.15],[.28,.596],[.473,.281],[.508,.002]],28),xt=St.attributes.position;for(let ct=0;ct<xt.count;ct++){let yt=Math.atan2(xt.getX(ct),xt.getZ(ct));xt.setY(ct,xt.getY(ct)+.091*Math.sin(yt*4)*Math.hypot(xt.getX(ct),xt.getZ(ct)))}return St.computeVertexNormals(),Ye(St,os,(ct,yt)=>.87+yt*.58)});function G(St,xt,ct,yt){u(dt,q,St,0,xt,ct,ct,ct);for(let Vt=0;Vt<3;Vt++){let Ct=2.132+Vt*.109;T(Vt===1?it:rt,St,Ct*ct,xt,(.319+Vt*.071)*ct,.074*ct,(.319+Vt*.071)*ct)}u(gt,it,St,2.491*ct,xt,1.018*ct,ct,1.018*ct,yt,.11,yt),u(gt,rt,St,2.597*ct,xt,ct,ct,ct,yt,.11,yt),m(it,St,3.094*ct,xt,.186*ct,.151*ct,.186*ct);for(let Vt=0;Vt<9;Vt++){let Ct=Vt*2.399,F=.962*ti(Ct),I=.962*Vn(Ct),X=yt*(F-I)+.09*Math.sin(4*(Ct-.11));if(b(it,St+F*ct,(2.831+X)*ct,xt+I*ct,.098*ct,.047*ct,.11*ct),Vt%2===0){let j=.31+.232*Math.cos(Vt*6.9);b(q,St+F*ct,(2.31-j*.5+X)*ct,xt+I*ct,.024*ct,(j*.6+.026)*ct,.024*ct),b(it,St+F*ct,(2.29-j+X)*ct,xt+I*ct,.069*ct,.135*ct,.069*ct),p(St+F*ct,(2.29-j+X)*ct,xt+I*ct,.704*ct,it)}}}if(x={x:y,z:_,s:C},L%5===2){let St=h("ancient",()=>new He(1,.17,7,36,5.59));u(St,"#484268",y,1.48*C,_,C,C,C,.03,-.4,.962),u(St,"#88ccd4",y,1.48*C,_,.975*C,.975*C,.975*C,.03,-.4,.81),u(St,q,y,1.48*C,_,1.12*C,1.12*C,1.12*C,.03,-.4,1.53);let xt=h("seed",()=>new ln(1));u(xt,it,y,1.58*C,_,.297*C,.557*C,.297*C,0,.62),p(y,1.58*C,_,2.08*C,it),M(q,y,.293*C,_,.885*C,.598*C,.68*C,.62)}else if(k){let St=h("curl",()=>Ye(Di([[.13,0,0],[.47,.46,.05],[.88,1.07,-.07],[.75,1.714,-.267],[.37,2.16,-.228],[.38,2.538,-.144]],[.295,.301,.209,.174,.109,.018],t?6:9,.77,t?5:12),os,(ct,yt)=>.57+.175*yt));for(let ct=0;ct<4;ct++){let yt=ct*el*.5+L*.53,Vt=.84+.23*Vn(ct*1.8+L);u(St,ct%2?"#997aab":"#627e99",y,0,_,C,C*Vt,C,0,yt);for(let Ct=0;Ct<3;Ct++){let F=.737+.154*Ct,I=.04-Ct*.07,X=.68+.19*Ct,j=(.093-Ct*.012)*C;b(ct%2?"#ffc887":"#aadcca",y+(Vn(yt)*F+ti(yt)*I)*C,C*Vt*X,_+(Vn(yt)*I-ti(yt)*F)*C,j,j,j)}b("#eeb09f",y+(.38*Vn(yt)-.15*ti(yt))*C,2.62*C*Vt,_+(-.15*Vn(yt)-.38*ti(yt))*C,.055*C,.13*C,.055*C)}let xt=h("violet-seed",()=>Ye(be([[0,.012],[.16,.211],[.59,.363],[.81,.299],[1,.012]],7),os,(ct,yt)=>.76+.4*yt));p(y,1.951*C,_,2.436*C,"#ee85ab"),u(xt,"#eda3a7",y,1.275*C,_,C,1.135*C,C,0,L),u(xt,"#ffd695",y,1.616*C,_,1.075*C,.521*C,1.075*C,0,L),u(xt,"#ffd695",y,2.597*C,_,.304*C,.328*C,.304*C,0,L)}else if(_<Ae(y)&&L%3===0){let St=h("lens",()=>new He(1,.077,6,29));for(let xt of[-1,1]){let ct=h("fin",()=>Ye(be([[0,.36,.329],[.577,.435,.341],[1.252,.184,.258],[2,.115,.181],[2.18,0,0]],6),os,(yt,Vt)=>.74+.12*Vt));u(ct,"#484361",y+.526*xt*C,0,_,C,C,C,0,.07,-xt*.202),u(St,"#9adaa9",y+.83*xt*C,1.47*C,_,.218*C,.248*C,.195*C,1.57,0,.14)}p(y,1.87*C,_,2.88*C,"#8ffff2"),m("#447486",y,1.87*C,_,.392*C,.39*C,.392*C),m("#a5f2d5",y,1.878*C,_,.281*C,.281*C,.48*C),u(St,"#d5b48b",y,1.87*C,_,.571*C,.571*C,.571*C,.11,-.21),u(St,"#95ccc1",y,1.87*C,_,.751*C,.751*C,.751*C,.81,1.34);for(let xt=0;xt<3;xt++)b("#c4e7e4",y,(.57+.286*xt)*C,_,.074*C,.11*C,.074*C)}else G(y,_,C,.14*Math.sin(L+1)),G(y-.839*C,_+.4*C,.48*C,-.172);x=null;for(let St=0;St<6;St++){let xt=St*2.39;A(y+.553*C*Vn(xt),_+.553*C*ti(xt),(.64+.447*e())*C,k?v:E,5),St<3&&R(y+.918*C*Vn(xt),_+.918*C*ti(xt),C*.644,it)}}Ui.forEach(([y,_,C],L)=>S(y,_,C,L));for(let y=0;y<20;y++)for(let _ of[-1,1]){let C=_*40,L=y*4.65-57;M("#57627f",C,0,L,3.36,3+e()*4,4.71,y,!0),M("#514967",y*4.45-40,0,_>0?33:-60,4.29,3+e()*3,4.2,y,!0)}function w(y,_,C){for(let L=0;L<5;L++){let k=L*2.4,W=L?.718:0,q=C*(L?.25+e()*.35:1);M(i(["#414966","#555472","#6e627d"]),y+C*W*Vn(k),.24*q,_+C*W*ti(k),q,.834*q,q*.86,k,!0),A(y+C*Vn(k),_+C*ti(k),C*(.47+e()*.64),E)}for(let L=0;L<3;L++){let k=(L-1)*C*.376,W=C*(L===1?1.59:1.15),q=h("spike",()=>new Ic(1,1,5));u(q,["#987dab","#9eb6c8","#a38991"][L],y+k,.54*W,_,W*.245,W,W*.25,0,.39,-k*.7)}}for(let y of Ys)w(...y);for(let y=0;y<(t?3160:5530);y++){let _=e()*76-38,C=e()*88-57;if(Math.abs(C-Ae(_))<1.78||qr(_,C,.02))continue;let L=e();if(L<.11){let k=i(["#ce9e91","#80c0d4","#ffb791","#a786ce"]);for(let W=0;W<3;W++)R(_+e()*.53,C+e()*.37,.39+e()*.41,k)}else if(L<.25)A(_,C,.36+e()*.41,e()<.6?E:v,5);else if(L<.35)for(let k=0;k<3;k++){let W=e()*.186+.047;M("#6e6383",_+e()*.44,.007,C+e()*.4,W,.6*W,W,e()*6)}else A(_,C,.11+e()*.201,v,3)}for(let y=0;y<204;y++){let _=e()*76-38;if(On.some(W=>Math.abs(_-W)<1.86))continue;let C=y%2?1:-1,L=Ae(_)+C*(1.39+e()*.179),k=e()*.363+.088;M("#595677",_,.008,L,k,.762*k,k*.968,e()*4,!0),y%3===0&&A(_,L+C*.3,.85,E),y%6===0&&m("#58909f",_,.014,L-C*.65,.231,.029,.167)}let P=-4.65,N=-4.02;x={x:P,z:N,s:1.4,lab:!0},T(fi,P,.18,N,2.49,.34,2.21),T(Je,P,.373,N,2.45,.12,2.188),T("#c1ced4",P,1.27,N,2.21,1.71,2.03),T(Je,P,1.44,N,2.23,1.511,2.059),T(fi,P,1.665,N,2.264,.956,2.088),T("#30637e",P,1.698,N,2.282,.707,2.095),T("#6caabb",P,1.913,N,2.287,.19,2.102);for(let y=0;y<12;y++){let _=y*el/6;g(Je,P+2.22*ti(_),1.69,N+2.055*Vn(_),.135,1.15,.107,0,_)}m(Je,P,2.23,N,2.342,1.317,2.186),T(rd,P,2.364,N,2.365,.241,2.193),T(Je,P,2.167,N,2.4,.217,2.239),T(fi,P,3.437,N,.99,.188,.893),T(Yr,P,3.594,N,.852,.136,.765),m("#5d91ab",P,3.65,N,.674,.319,.61),T(fi,P-1.031,3.762,N-.13,.048,1.786,.048),m(Yr,P-1.031,4.639,N-.13,.131,.131,.131),g(Je,P,.82,N+1.973,1.67,2.56,.648,0,0,0,.173),g(fi,P,.91,N+2.081,1.426,2.055,.636,0,0,0,.158),g("#5d849b",P,.906,N+2.225,1.17,1.81,.389,0,0,0,.128),g(fi,P,.853,N+2.431,.052,1.674,.04);for(let y of[-1,1])g(tl,P+.306*y,1.252,N+2.43,.355,.356,.057,0,0,0,.282);g(rd,P,2.115,N+2.149,1.893,.311,.947),g(Je,P,2.1,N+2.645,.928,.092,.045);for(let y=0;y<3;y++)g(y===2?"#8ba2b0":Je,P,.345-y*.127,N+2.408+y*.245,1.723+.079*y,.194,.411);let U=P+.027;T(Je,U,2.822,N+1.948,.525,.124,.525,el/2),T(rd,U,2.822,N+2.023,.425,.062,.425,el/2),m(Yr,U,2.822,N+2.105,.209,.209,.093),u(h("logo",()=>new He(.299,.032,6,26)),Je,U,2.822,N+2.179,1,.44,1,0,0,.388);for(let y of[-1,1])g(fi,P+1.25*y,1.049,N+1.698,.253,1.98,.213,0,.644*y),g(tl,P+1.289*y,1.042,N+1.783,.069,.603,.117,0,.644*y);x=null,g(fi,de.x,.614,de.z,.396,1.226,.375),g(Je,de.x,1.098,de.z,.865,.694,.323,-.29),g(_M,de.x,1.132,de.z+.117,.742,.548,.161,-.29),g(tl,de.x,1.176,de.z+.218,.231,.24,.044,-.29,0,.785);for(let[y,_,C]of[[-2.09,.426,-3.056],[-1.386,.365,-3.69],[-2.041,1.101,-3.181],[-7.181,.404,-2.224]]){let L=_>1?.72:1;g("#535671",y,_,C,.899*L,.822*L,.825*L,0,-.258),g(Yr,y,_+.254*L,C,.934*L,.186*L,.848*L,0,-.258),g(Je,y-.091,_-.052,C+.394*L,.416*L,.229*L,.052*L,0,-.258)}for(let y of On){let _=Ae(y);for(let C=0;C<11;C++){let L=_-2.167+.433*C;g(C%2?"#686b81":"#777c90",y,.045,L,3.17,.115,.418,0,0,0,.049);for(let k of[-1,1])if(g(tl,y+k*1.276,.108,L,.056,.021,.357),C%4===1&&g("#e6dacc",y+k*.16,.108,L,.362,.021,.069,0,-.539*k),C%5===0){let W=y+k*1.549;T(fi,W,.447,L,.132,.878,.132),T(Je,W,.717,L,.168,.49,.168),T(Yr,W,.94,L,.182,.13,.182)}}for(let C of[-1,1])g("#444061",y+C*1.54,.164,_,.153,.249,4.707),g("#89d2da",y+C*1.54,.678,_,.121,.109,4.473)}let O=5.41,z=-2.42;T("#353c5a",O,.868,z,.105,1.736,.105),T(Je,O,1.727,z,.15,.182,.15),g("#6d7591",O,1.277,z,1.5,.55,.17,0,-.25,.09),g("#374661",O-.024,1.307,z+.053,1.417,.433,.124,0,-.25,.09);for(let y of[-1,1])g(Je,O-.22,1.342+.075*y,z+.126,.305,.105,.058,0,-.25,y*.668);g(Je,O+.032,1.34,z+.157,.535,.097,.06,0,-.25,.09);for(let y=0;y<=12;y++)for(let _ of[-1,1])for(let[C,L]of[[36.36*_,-55+7*y],[-36+y*6,_>0?29.33:-55.33]])T(fi,C,.293,L,.148,.58,.148),T(Yr,C,.629,L,.129,.107,.129);let V=new Fe({roughness:.92});for(let y of s.values()){let{g:_,cast:C,items:L}=y,k=new Map;for(let q of L){let it=Math.floor(q.x/8)*8+4,rt=Math.floor(q.z/8)*8+4,dt=it*256+rt;k.has(dt)||k.set(dt,{x:it,z:rt,r:0,items:[]});let gt=k.get(dt);gt.r=Math.max(gt.r,q.r+6+Math.abs(q.y-1.127)*1.68),gt.items.push(q)}y.cells=[...k.values()],y.items=null;let W=y.mesh=new Bs(_,V,L.length);W.instanceMatrix.setUsage(Xs),W.setColorAt(0,L[0].color),W.instanceColor.setUsage(Xs),W.frustumCulled=!1,W.castShadow=C,W.receiveShadow=!0,n.add(W)}let J=new Bs(new $e(1,1),new Me({transparent:!0,map:qs(),depthWrite:!1,blending:gn,opacity:.35,fog:!1}),f.length);J.frustumCulled=!1,n.add(J);let H=-100,ht=-100,pt=0,st=0,Mt=0;return(y,_,C,L,k)=>{if(Math.hypot(y-H,_-ht)<.22&&Math.abs(C-pt)<.015&&L===st&&k===Mt)return;H=y,ht=_,pt=C,st=L,Mt=k;let W=ti(C),q=Vn(C);a.setFromEuler(l.set(-.543,C,0,"YXZ"));let it=0;for(let rt of f){let{x:dt,y:gt,z:G,r:St,color:xt,cluster:ct}=rt,yt=(dt-y)*q-(G-_)*W,Vt=(G-_)*q+(dt-y)*W;if(Math.abs(yt)>L+St||Math.abs((gt-1.127)*.856-Vt*.517)>k+St)continue;let Ct=(ct.z-_)*q+(ct.x-y)*W;Ct>.24&&Math.abs((ct.x-y)*q-(ct.z-_)*W)<1.77*ct.s+.42&&Ct<6.8*ct.s||(o.compose(d.set(dt+W*St*.23,gt+St*.14,G+q*St*.23),a,c.set(St,St,1)),J.setMatrixAt(it,o),J.setColorAt(it++,xt))}J.count=it,it&&(J.instanceMatrix.needsUpdate=!0,J.instanceColor.needsUpdate=!0);for(let{mesh:rt,cells:dt,cast:gt}of s.values()){let G=0;for(let St of dt){let xt=St.x-y,ct=St.z-_;if(!(Math.abs(xt*q-ct*W)>L+St.r+2||Math.abs(xt*W+ct*q)>k*1.94+St.r*2+2))for(let yt of St.items){let Vt=yt.x-y,Ct=yt.z-_;if(yt.r>=4.2&&(Math.abs(yt.x)>=40||yt.z>=33||yt.z<=-60)&&Vt*W+Ct*q>0)continue;let F=yt.r+(gt?1.07:.45);if(Math.abs(Vt*q-Ct*W)>L+F||Math.abs((yt.y-1.127)*.856-(Vt*W+Ct*q)*.517)>k+F)continue;let I=yt.cluster;if(I){let X=(I.x-y)*q-(I.z-_)*W,j=(I.z-_)*q+(I.x-y)*W;if(I.lab){if(j>.24&&j<5.85&&Math.abs(X)<2.77&&yt.y>.41)continue}else if(j>.24&&Math.abs(X)<1.77*I.s+.42&&j<6.8*I.s)continue}rt.setMatrixAt(G,yt.matrix),rt.setColorAt(G,yt.color),G++}}if(rt.count=G,rt.visible=G>0,!!G)for(let St of[rt.instanceMatrix,rt.instanceColor])St.clearUpdateRanges(),St.addUpdateRange(0,St.itemSize*G),St.needsUpdate=!0}}}var as=["mass","speed","hardness","energy","resonance","chaos"],jp={mass:{short:"M",name:"Mass",th:"\u0E21\u0E27\u0E25",tip:"ATK \u0E15\u0E35\u0E43\u0E01\u0E25\u0E49 \xB7 DEF % \xB7 \u0E14\u0E32\u0E40\u0E21\u0E08\u0E04\u0E23\u0E34"},speed:{short:"S",name:"Speed",th:"\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27",tip:"ASPD (\u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A Resonance) \xB7 Flee \xB7 \u0E2D\u0E31\u0E15\u0E23\u0E32\u0E04\u0E23\u0E34 \xB7 ATK \u0E15\u0E35\u0E44\u0E01\u0E25"},hardness:{short:"H",name:"Hardness",th:"\u0E04\u0E27\u0E32\u0E21\u0E41\u0E02\u0E47\u0E07",tip:"Max HP \xB7 \u0E40\u0E08\u0E32\u0E30 DEF \xB7 \u0E14\u0E32\u0E40\u0E21\u0E08\u0E04\u0E23\u0E34"},energy:{short:"E",name:"Energy",th:"\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19",tip:"MATK \xB7 Max SP \xB7 SP Regen \xB7 \u0E40\u0E08\u0E32\u0E30 MDEF"},resonance:{short:"R",name:"Resonance",th:"\u0E2A\u0E31\u0E48\u0E19\u0E1E\u0E49\u0E2D\u0E07",tip:"Hit \xB7 ASPD (\u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A Speed) \xB7 MDEF % \xB7 ATK \u0E15\u0E35\u0E44\u0E01\u0E25"},chaos:{short:"C",name:"Chaos",th:"\u0E42\u0E01\u0E25\u0E32\u0E2B\u0E25",tip:"MATK Max \xB7 Overload \xB7 \u0E2B\u0E25\u0E1A/\u0E41\u0E21\u0E48\u0E19\u0E22\u0E33\u0E2A\u0E21\u0E1A\u0E39\u0E23\u0E13\u0E4C"}},cs=99,MM=50,ta=()=>Object.fromEntries(as.map(n=>[n,1])),ea=n=>Math.floor((n-1)/10)+2,od=[0,0];for(let n=2;n<=cs;n++)od[n]=od[n-1]+ea(n-1);var bM=n=>od[Math.max(1,Math.min(cs,n))];function nl(n){let t=MM;for(let e=1;e<n;e++)t+=Math.floor(e/5)+6;return t}var Qp=n=>as.reduce((t,e)=>t+bM(n?.[e]??1),0),Zs=n=>nl(n.lv)-Qp(n.stats);function tm(n,t){let e=ta();for(let i of as){let s=n?.[i];Number.isInteger(s)&&(e[i]=Math.max(1,Math.min(cs,s)))}return Qp(e)>nl(t)?ta():e}var Zr=(n,t,e)=>t*n/(n+e);function ei(n){let t=n.stats??ta(),e=t.mass,i=t.speed,s=t.hardness,r=t.energy,o=t.resonance,a=t.chaos,c=n.lv??1,d=c-1,l=Math.max(1,r*2+o*1.2-a*.35),h=Math.max(l,r*2.2+a*2.4+o*.6),u=100+12*d+.12*d*d,p=(60+4*d+.04*d*d)*(1+r/100)+r*2,x=i*.3+o*.1+Math.sqrt(i*o)*.5;return{melee:e*2.2+s*1.4+e*i*.03,ranged:i*2+s*1.8+o*1.2,matkMin:l,matkMax:h,matk:(l+h)/2,hp:Math.round(u*(1+s/100)+s*5),sp:Math.round(p),regen:Math.max(.2,1+p*.01-s*.01),defPct:Zr(e,70,180),mdefPct:Zr(o,70,180),aspdPct:x,aspd:Math.min(3,1+x/100),flee:Math.max(0,c+i*1.5+o*.5-e*.3),hit:c+o*1.5+i*.5,dodge:Math.max(0,Zr(a,30,200)-r*.02),sure:Zr(a*.7+o*.3,30,200),critRate:Zr(i*.6+s*.4,60,150),critMult:1.4+s*.005+e*.003,overRate:Zr(a*.7+r*.3,60,150),overMult:1.3+a/(a+100)*.6+r*.002,pen:Math.min(30,(s*.8+o*.2)*.3),mpen:Math.min(30,(r*.6+o*.4)*.3)}}var Sn=n=>ei(n).hp,wn=n=>ei(n).sp;function il(n){let t=n.level??1;return{flee:2+t*2,hit:5+t*3,defPct:Math.min(50,t*1.5),def:t*2,mdefPct:Math.min(50,t*1.5),mdef:t*2,dodge:n.elite?5:0}}var SM=(n,t,e)=>Math.max(t,Math.min(e,n)),sl=(n,t)=>SM(80+n-t,5,100);function rl(n,{defPct:t,def:e,pen:i,burst:s,mult:r,skill:o}){let a=t*(1-i/100)*(s?o?.5:0:1),c=s?0:e;return Math.max(1,n*(1-a/100)-c)*(s?r:1)}var De=[20,21,22,23,24],ls=[25,26,27,28,29],em=[["Nano Ion Cell","\u0E40\u0E0B\u0E25\u0E25\u0E4C\u0E44\u0E2D\u0E2D\u0E2D\u0E19\u0E02\u0E19\u0E32\u0E14\u0E40\u0E21\u0E47\u0E14\u0E22\u0E32 \u0E40\u0E2A\u0E35\u0E22\u0E1A\u0E40\u0E15\u0E34\u0E21\u0E44\u0E1F\u0E44\u0E14\u0E49\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E41\u0E1A\u0E15 AI-Droid 10%","battery",10,null,"battery"],["Graphene Pulse Pack","\u0E41\u0E1C\u0E07\u0E01\u0E23\u0E32\u0E1F\u0E35\u0E19\u0E25\u0E32\u0E22\u0E23\u0E31\u0E07\u0E1C\u0E36\u0E49\u0E07\u0E17\u0E35\u0E48\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E1E\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E08\u0E31\u0E07\u0E2B\u0E27\u0E30 \u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E41\u0E1A\u0E15 AI-Droid 25%","battery",25,null,"battery"],["Quantum Flux Capsule","\u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25\u0E01\u0E31\u0E01\u0E2D\u0E19\u0E38\u0E20\u0E32\u0E04\u0E17\u0E35\u0E48\u0E2A\u0E31\u0E48\u0E19\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E2A\u0E2D\u0E07\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19 \u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E41\u0E1A\u0E15 AI-Droid 50%","battery",50,null,"battery"],["Fusion Prism Core","\u0E1B\u0E23\u0E34\u0E0B\u0E36\u0E21\u0E1F\u0E34\u0E27\u0E0A\u0E31\u0E19\u0E02\u0E19\u0E32\u0E14\u0E1D\u0E48\u0E32\u0E21\u0E37\u0E2D\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E44\u0E1F\u0E14\u0E32\u0E27\u0E08\u0E34\u0E4B\u0E27\u0E44\u0E27\u0E49\u0E02\u0E49\u0E32\u0E07\u0E43\u0E19 \u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E41\u0E1A\u0E15 AI-Droid 75%","battery",75,null,"battery"],["Singularity Heart","\u0E2B\u0E25\u0E38\u0E21\u0E14\u0E33\u0E08\u0E34\u0E4B\u0E27\u0E43\u0E19\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E41\u0E21\u0E48\u0E40\u0E2B\u0E25\u0E47\u0E01 \u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E41\u0E1A\u0E15 AI-Droid \u0E40\u0E15\u0E47\u0E21 100%","battery",100,null,"battery"],["Basalt Grit","\u0E40\u0E28\u0E29\u0E2B\u0E34\u0E19\u0E1A\u0E30\u0E0B\u0E2D\u0E25\u0E15\u0E4C\u0E08\u0E32\u0E01\u0E0A\u0E31\u0E49\u0E19\u0E1C\u0E34\u0E27\u0E14\u0E32\u0E27 \u0E02\u0E38\u0E14\u0E40\u0E08\u0E2D\u0E44\u0E14\u0E49\u0E17\u0E38\u0E01 Model","",0,null,"ore"],["Cerium Flake","\u0E40\u0E01\u0E25\u0E47\u0E14\u0E0B\u0E35\u0E40\u0E23\u0E35\u0E22\u0E21\u0E2A\u0E35\u0E40\u0E07\u0E34\u0E19 \u0E02\u0E31\u0E14\u0E41\u0E25\u0E49\u0E27\u0E40\u0E07\u0E32\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19\u0E01\u0E23\u0E30\u0E08\u0E01","",0,null,"ore"],["Neodymium Nugget","\u0E01\u0E49\u0E2D\u0E19\u0E19\u0E35\u0E42\u0E2D\u0E14\u0E34\u0E40\u0E21\u0E35\u0E22\u0E21\u0E17\u0E35\u0E48\u0E14\u0E39\u0E14\u0E40\u0E28\u0E29\u0E42\u0E25\u0E2B\u0E30\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07 \u0E1E\u0E1A\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48 Model 5","",0,null,"ore"],["Europium Glowstone","\u0E2B\u0E34\u0E19\u0E22\u0E39\u0E42\u0E23\u0E40\u0E1E\u0E35\u0E22\u0E21\u0E40\u0E23\u0E37\u0E2D\u0E07\u0E41\u0E2A\u0E07\u0E2A\u0E35\u0E2A\u0E49\u0E21\u0E41\u0E14\u0E07\u0E43\u0E19\u0E17\u0E35\u0E48\u0E21\u0E37\u0E14 \u0E1E\u0E1A\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48 Model 12","",0,null,"ore"],["Lutetium Prism","\u0E1B\u0E23\u0E34\u0E0B\u0E36\u0E21\u0E25\u0E39\u0E17\u0E35\u0E40\u0E17\u0E35\u0E22\u0E21 \u0E41\u0E23\u0E48\u0E2B\u0E32\u0E22\u0E32\u0E01\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14\u0E43\u0E15\u0E49 Gadolinium \u0E1E\u0E1A\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48 Model 20","",0,null,"ore"]],ol=[60,140,300,480,700,8,18,45,120,320],nm=[1,2,3,4,5,1,1,2,3,4],im={17:5,18:5,19:2,20:3,21:1},ki=50,na=20,Js=n=>100+50*(n-1),ia=10,sm=.1,rm=1/6,om=[3,4,6,9,14],am=1,cm=20,hs=1.5,cd=8,lm=1800,al=[];for(let n=0;n<=cd;n++){let t=[];for(let e=-n;e<=n;e++)for(let i=-n;i<=n;i++)Math.max(Math.abs(e),Math.abs(i))===n&&t.push([e,i]);t.sort((e,i)=>Math.atan2(e[1],e[0])-Math.atan2(i[1],i[0])),al.push(...t)}var ld=n=>Math.round(n/hs),sa=[{zone:0,name:"Aurora Basin",gear:[0,3,7,8]},{zone:1,name:"Luma Fields",gear:[2,9,10,14]},{zone:2,name:"Violet Reach",gear:[1,4,15,16]}],hm=n=>Math.max(.2,.35-.003*(n-1)),um=n=>.015+5e-4*(n-1),ad=[1,1,5,12,20],wM=[60,30,12,6,3],TM=[-.02,.02,.06,.08,.1],Jr=n=>[10,25,50,75,100][De.indexOf(n)]??0;function dm(n){return ls.map((t,e)=>n<ad[e]?0:Math.max(e?0:10,wM[e]*(1+TM[e]*(n-ad[e]))))}function fm(n){let t=dm(n),e=t.reduce((i,s)=>i+s,0);return t.map(i=>i/e)}var pm=n=>Math.min(.5,(n-1)*.01),hd=.03;function mm(n,t=!0){let e=hm(n),i=t?(1-e)*um(n):0;return{empty:e,gear:i,ore:1-e-i}}function gm(n,t=[]){let{empty:e,gear:i,ore:s}=mm(n,t.length>0),r=fm(n);return{empty:e,items:[...ls.map((o,a)=>({item:o,kind:"ore",chance:s*r[a],unlock:ad[a]})),{item:De[0],kind:"cell",chance:s*hd,unlock:1},...t.map(o=>({item:o,kind:"gear",chance:i/t.length,unlock:1}))]}}function xm(n){let{empty:t,ore:e}=mm(n);return e*fm(n).reduce((i,s,r)=>i+s*ol[5+r],0)*(1+pm(n))+(1-t)*hd*ol[0]}function ym(n,t=Math.random,e=[]){if(t()<hm(n))return{kind:"empty",tier:-1};if(t()<um(n)&&e.length)return{kind:"gear",tier:5,item:e[Math.min(e.length-1,Math.floor(t()*e.length))],count:1};let s=dm(n),r=t()*s.reduce((c,d)=>c+d,0),o=0;for(;o<s.length-1&&r>=s[o];)r-=s[o],o++;let a=1+(t()<pm(n)?1:0);return{kind:"ore",tier:o,item:ls[o],count:a,cell:t()<hd}}var AM="AI-Droid";function ra(n){if(typeof n!="string")return null;let t=n.trim().replace(/\s+/g," ");return/^[\p{L}\p{M}0-9_\- ]{2,14}$/u.test(t)?t:null}function vm(n){let t=n&&typeof n=="object"?n:{},e=(s,r,o,a)=>Number.isInteger(s)?Math.max(r,Math.min(o,s)):a,i=e(t.model,1,ki,1);return{name:ra(t.name)??AM,model:i,exp:i>=ki?0:Math.max(0,Math.min(Js(i)-1,Number.isFinite(t.exp)?Math.floor(t.exp):0)),share:e(t.share,0,na,0),battery:Number.isFinite(t.battery)?Math.max(0,Math.min(100,t.battery)):100,at:e(t.at,1,95,20),cells:Array.isArray(t.cells)?De.filter(s=>t.cells.includes(s)):[...De]}}var ds=["Headgear","Overhead-Gear","Facegear","Neckgear","Bodygear","Mainhand-Gear","Offhand-Gear","Leggear","Footgear","Handgear","Wristgear","Auragear"],Kr=["Beginner","Vanguard"],ni=(n,t)=>n===5||n===6?!t:n>=14?!!t:!0,Ks=n=>n.gear.includes(14)?"thrust":n.gear.includes(15)?"slash":n.gear.includes(5)?"scan":"punch",Hn={thrust:.4,slash:.5,scan:.4},oa=[[.27,.72],[.31,.56]],ud=n=>n==="scan"?4.2:2.05,cl=[3,4,5,6,7,8,9,10],EM=[["Orbit Shell","\u0E2B\u0E21\u0E27\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E0A\u0E31\u0E49\u0E19\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E01\u0E32\u0E28","def",2],["Halo Relay","\u0E40\u0E2A\u0E32\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E27\u0E07\u0E42\u0E04\u0E08\u0E23","pulse",4],["Echo Visor","\u0E41\u0E27\u0E48\u0E19\u0E27\u0E34\u0E40\u0E04\u0E23\u0E32\u0E30\u0E2B\u0E4C\u0E41\u0E23\u0E48","atk",2],["Thermal Collar","\u0E1B\u0E01\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E1B\u0E23\u0E31\u0E1A\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34","def",1],["Pioneer Vest","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E41\u0E23\u0E48","def",2],["Pulse Reader","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E2A\u0E41\u0E01\u0E19\u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E23\u0E48","pulse",3,"neutral"],["Prism Cell","\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E01\u0E1C\u0E25\u0E36\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19","heal",3],["Drift Cargo","\u0E01\u0E32\u0E07\u0E40\u0E01\u0E07\u0E40\u0E2A\u0E23\u0E34\u0E21\u0E40\u0E01\u0E23\u0E32\u0E30\u0E40\u0E02\u0E48\u0E32","def",1],["Trek Boots","\u0E23\u0E2D\u0E07\u0E40\u0E17\u0E49\u0E32\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1C\u0E34\u0E27\u0E14\u0E32\u0E27","speed",5],["Link Gloves","\u0E16\u0E38\u0E07\u0E21\u0E37\u0E2D\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C","atk",2],["Field Band","\u0E2A\u0E32\u0E22\u0E23\u0E31\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E37\u0E2D\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","heal",2],["Aether Ring","\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E08\u0E32\u0E01 Elite","atk",6],["Rare Earth Stone","\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E27\u0E34\u0E08\u0E31\u0E22","",0],["Elite Core","\u0E41\u0E01\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15 Elite","",0],["Shard Knife","\u0E21\u0E35\u0E14\u0E1C\u0E25\u0E36\u0E01\u0E02\u0E19\u0E32\u0E14\u0E2A\u0E31\u0E49\u0E19\u0E08\u0E32\u0E01 Luma Fields \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E41\u0E17\u0E07","atk",5,"dark"],["Dusk Saber","\u0E14\u0E32\u0E1A\u0E41\u0E2A\u0E07\u0E08\u0E32\u0E01\u0E41\u0E23\u0E48\u0E21\u0E48\u0E27\u0E07\u0E02\u0E2D\u0E07 Violet Reach \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1F\u0E31\u0E19\u0E42\u0E04\u0E49\u0E07","atk",7,"water"],["Orbit Guard","\u0E42\u0E25\u0E48\u0E2A\u0E19\u0E32\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E02\u0E2D\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E41\u0E19\u0E27\u0E2B\u0E19\u0E49\u0E32 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19","def",3],["Life Tonic","\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 HP \u0E17\u0E31\u0E19\u0E17\u0E35","hp",45],["Azure Tonic","\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 SP \u0E17\u0E31\u0E19\u0E17\u0E35","energy",35],["Solar Tonic","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35 60 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","boost",6],...em].map(([n,t,e,i,s=null,r],o)=>({id:o,name:n,description:t,stat:e,value:i,element:s,category:r??(o>=17?"usable":o===12||o===13?"quest":"gear"),cooldown:o>=17&&o<20?o===19?60:8:0,slot:o>=17?null:ds[o>=14?o===16?6:5:o]??null})),_m={12:2},Mm={atk:"ATK",def:"DEF",speed:"SPD %",pulse:"Pulse",heal:"Regen"},CM=[{id:0,name:"Star Punch",base:8,growth:5,scaling:3,cooldown:.64,stat:"atk",max_rank:10},{id:1,name:"Nova Pulse",element:"spirit",base:25,growth:12,scaling:3,cooldown:5,stat:"pulse",max_rank:10},{id:2,name:"Regen",base:20,growth:10,scaling:0,cooldown:12,stat:"heal",max_rank:10},{id:3,name:"Flux",base:22,growth:4,scaling:0,cooldown:16,stat:"energy",max_rank:10},{id:4,name:"Prism Ward",base:2,growth:1,scaling:0,cooldown:18,stat:"ward",max_rank:10},{id:5,name:"Comet",element:"fire",base:17,growth:7,scaling:3,cooldown:2.5,stat:"atk",max_rank:10}].map((n,t)=>({element:null,...n,cost:[0,12,10,0,8,6][t],role:["normal","active","hp","sp","buff","active"][t]})),RM=[{id:0,name:"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E2A\u0E33\u0E23\u0E27\u0E08",objective:"\u0E40\u0E01\u0E47\u0E1A Rare Earth Stone",goal:3,xp:80,field:"stone"},{id:1,name:"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E0A\u0E35\u0E27\u0E20\u0E32\u0E1E",objective:"\u0E01\u0E33\u0E08\u0E31\u0E14\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E15\u0E48\u0E32\u0E07\u0E14\u0E32\u0E27",goal:5,xp:65,field:"kills"},{id:2,name:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34",objective:"\u0E40\u0E01\u0E47\u0E1A Elite Core",goal:1,xp:120,field:"cores"}],IM=[{id:0,name:"Gadolinium Base"},{id:1,name:"Gadolinium Settlement"}],PM=[{id:0,name:"Aurora Basin",terrain:"\u0E17\u0E35\u0E48\u0E23\u0E32\u0E1A\u0E2A\u0E1B\u0E2D\u0E23\u0E4C",level:1},{id:1,name:"Luma Fields",terrain:"\u0E17\u0E38\u0E48\u0E07\u0E1C\u0E25\u0E36\u0E01",level:3},{id:2,name:"Violet Reach",terrain:"\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E2A\u0E35\u0E21\u0E48\u0E27\u0E07",level:6}],LM=[["Velora","earth",0,1,44,7,23],["Nimbi","water",0,1,50,8,25],["Fenn","fire",0,2,62,9,30],["Clove","wind",0,2,70,10,32],["Myla","earth",1,1,48,9,30],["Aster","fire",1,3,80,12,38],["Rook","neutral",1,4,104,14,50],["Orbis","wind",1,4,93,13,47],["Tauri","spirit",2,6,158,18,66],["Vesper","dark",2,6,145,19,70],["Mirra","holy",2,7,172,20,80],["Koru","dark",2,8,210,22,96]],DM=n=>Math.max(1,2.6-.2*(n-1)),bm=LM.flatMap(([n,t,e,i,s,r,o],a)=>[0,1].map(c=>({id:a*2+c,name:n,element:t,zone:e,species:a,elite:c,nocturnal:a%2,level:i+c*3,hp:Math.round(s*(c?2.35:1)*DM(i+c*3)),attack:Math.round(r*(c?1.55:1)),xp:o*(c?3:1),respawn:c?29:11,drop_id:c?13:null}))),UM=bm.flatMap(n=>[{monster:n.id,item:17+n.species%3,chance:40},...n.elite?[{monster:n.id,item:13,chance:100}]:[]]).map((n,t)=>({id:t,...n})),Rt={items:EM,skills:CM,monsters:bm,quests:RM,zones:PM,maps:IM,drops:UM};function Sm(n){if(n)for(let t of Object.keys(Rt))Rt[t].splice(0,Rt[t].length,...n[t])}function Fi(n,t=0,e=Rt){if(e.skills[t]?.element)return e.skills[t].element;let i=n.gear.find(s=>e.items[s]?.slot==="Mainhand-Gear");return e.items[i]?.element??"neutral"}function us(n,t,e=Rt){return n.gear.reduce((i,s)=>i+(e.items[s]?.stat===t?e.items[s].value:0),0)}function wm(n,t,e=Rt,i=ei(n)){let s=e.skills[t];return s.stat==="pulse"?i.matk:s.stat!=="atk"?0:t===5||Ks(n)==="scan"?i.ranged:i.melee}function js(n,t,e=Rt,i=wm(n,t,e)){let s=e.skills[t];return Math.round(s.base+s.growth*(n.ranks[t]??1)+i*s.scaling/3+us(n,s.stat,e)+([0,1,5].includes(t)?n.boost??0:0))}function Tm(n,t=Rt){return{atk:js(n,0,t),def:us(n,"def",t)+(n.ward||0),speed:100+us(n,"speed",t)}}function Am(n,t,e,i=Rt,s=Math.random){let r=ei(n),o=il(t),c=i.skills[e].stat==="pulse",d=e===0;if(d&&s()*100<o.dodge)return{text:"\u0E2B\u0E25\u0E1A"};let l=s()*100<(c?r.overRate:r.critRate);if(d&&!l&&s()*100>=r.sure&&s()*100>=sl(r.hit,o.flee))return{text:"\u0E1E\u0E25\u0E32\u0E14"};let h=c?r.matkMin+(r.matkMax-r.matkMin)*s():wm(n,e,i,r);return{base:rl(js(n,e,i,h),c?{defPct:o.mdefPct,def:o.mdef,pen:r.mpen,burst:l,mult:r.overMult,skill:!d}:{defPct:o.defPct,def:o.def,pen:r.pen,burst:l,mult:r.critMult,skill:!d}),flag:l?c?{overload:!0}:{critical:!0}:void 0}}var Bi=2.71,jr=1.05,Qs=1.358,ll=.302,dd=.53,Ke=.77,NM=28*Math.PI/180,ce=[-1,1],je=n=>n<0?"R":"L",tr=["Little","Ring","Middle","Index"],fd=n=>(n-1.5)*.071,pd=n=>[.155,.197,.219,.198][n];function Em(){let n=[],t={};function e(h,u,f=0,p=0,x=0){let m=new Ho;return m.name=h,m.position.set(f,p,x),m.userData.index=n.length,n.push(m),t[h]=m,u&&u.add(m),m}function i(h,u,f=0,p=0,x=0){let m=new we;m.name="Socket_"+h,m.position.set(f,p,x),u.add(m)}let s=e("root"),r=e("hip",s,0,Bi),o=e("Spine_Lower",r,0,.045),a=e("Spine_Mid",o,0,.055),c=e("chest",a,0,.06),d=e("Neck",c,0,1.23),l=e("head",d,0,dd,.015);i("Waist",r,0,.145),i("Back",c,0,.57,-.29),i("Chest",c,0,.68,.31),i("Neck",d),i("Head",l,0,.38),i("AboveHead",l,0,.81),i("Face",l,0,-.04,.39),e("Smile",l,0,-.313*Ke,.44*Ke);for(let h of ce){let u=je(h);i("Ear_"+u,l,h*.435,-.104,.032),e("Gaze_"+u,l,h*.158*Ke,-.064*Ke,.314*Ke),e("Brow_"+u,l,h*.207*Ke,.135*Ke,.452*Ke);let f=e("Clavicle_"+u,c,h*.185,.958),p=e("arm"+h,f,.338*h);p.rotation.z=h*NM;let x=e("elbow"+h,p,0,-.622),m=e("hand"+h,x,0,-.552);i("Shoulder_"+u,p),i("Wrist_"+u,m),i("Hand_"+u,m,0,-.166,.012);let g=e("grip"+h,m,0,-.178);for(let v=0;v<4;v++){let E=tr[v]+"_"+u,R=e(E,g,0,0,fd(v));e(E+"_Tip",R,0,-pd(v)*.52)}let T=e("Thumb_"+u,m,-h*.045,-.08,.093);e("Thumb_"+u+"_Tip",T,-h*.035,-.083,.05),e("BeltMount_"+u,r);let b=e("thigh"+h,r,h*.284);i("Hip_"+u,r,h*.446,.12);let M=e("shin"+h,b,0,-jr),A=e("foot"+h,M,0,-Qs);e("Toe_"+u,A,0,-.12,.245),i("Foot_"+u,A)}return s.updateMatrixWorld(!0),{bones:n,byName:t,root:s}}var md="#f5ae51",hl="#413754",kM="#ffecca",Cm="#81faff";function Rm(n,t){let{patch:e,ball:i,put:s}=n;if(t(14)||t(15)){let r="hand-1",o=t(15),a=o?1.42:.716;n.module(o?"saber":"shard"),e(r,hl,0,-.164,.023,.101,.461,.107,.032),i(r,md,0,.066,.023,.092,.087,.092),e(r,md,0,-.361,.023,.521,.091,.139,.042),e(r,hl,0,-.412,.023,.268,.161,.174,.029);let c=be([[-a,.001,.002],[-a*.74,.114,.054],[-a*.17,.157,.072],[0,.104,.056]],4);s(r,c,o?"#8cdfee":"#cfacff",0,-.442,.023),s(r,new ln(1).scale(.044,a*.409,.024),kM,0,-.442-a*.383,.079),i(r,Cm,0,-.412,.113,.058,.053,.029)}if(t(16)){n.module("orbitGuard");let r="hand1";for(let[o,a,c]of[[.114,.469,hl],[.164,.448,md],[.183,.391,"#7160ae"],[.223,.286,hl]])s(r,new qe(a,a,.104,10),c,o,-.091,.105,[0,-.52,1.57]);s(r,new ln(1).scale(.105,.229,.146),Cm,.307,-.086,.162,[0,-.52,0])}}function Im(n,t,e,i,s){let r=n==="slash",o=Hn[n],a=(b,M)=>qt.smoothstep(t,b,M),c=r?.3:.21,d=a(0,c)-a(c,o),l=a(c,o)-(r?a(o,.65):a(.51,.86)),h=r?a(o,.65)-a(.68,1):0,u=a(0,.2)-a(.7,1),f=l+h,p=(r?-.45:-.24)*d+.31*l+.52*h,x=-.1*d+.38*l+.53*h,m=-.14*d+(r?.38:.58)*l+.44*h,g=a(.14,o)-a(.64,1),T=Bi-.01-.09*d-.24*f-.1*h-.1*g;if(i.hip.position.z=qt.lerp(i.hip.position.z,m,s),i.hip.position.y=qt.lerp(i.hip.position.y,T,s),e("hip"),e("chest",.02+x,p,-.11*d+.08*f),e("head",-.18-x*.79,-p*.85,.05*d),e("arm1",-.24*u+.43*f,0,.24+.24*u),e("elbow1",-.34-1.14*u,-.24*u,-.08),e("hand1",0,.14+.49*u,-.45*u),r)e("arm-1",-.04-2.41*d-1.15*l-.88*h,0,-.23-.43*d+.06*l+.29*h),e("elbow-1",-.34-.45*d+.15*l+.1*h,0,.08*f),e("hand-1",-.38*d-.2*l+.16*h,-.13,0);else{let b=d+.65*(a(.51,.8)-a(.8,1));e("arm-1",-.04+.66*b-1.39*l,0,-.23-.2*b+.12*l),e("elbow-1",-.34-1.53*b+.23*l,0,.12*b),e("hand-1",-.24*b-.11*l,-.13,.22*b)}return e("grip-1",0,0,.09+.72*u),e("grip1",0,0,-.09-.72*u),g}function Pm(n,t,e,i){let s=(h,u)=>qt.smoothstep(n,h,u),r=Hn.scan,o=s(0,.23)-s(.66,1),a=s(.14,r)-s(.68,.98),c=s(r,.49)-s(.49,.64),d=s(.02,r)-s(.68,1),l=.32*a-.13*o;return e.hip.position.z=qt.lerp(e.hip.position.z,.12*a-.04*c,i),e.hip.position.y=qt.lerp(e.hip.position.y,Bi-.002-.064*o,i),t("hip"),t("chest",.03+.075*a-.065*c,l,-.035*o),t("head",-.08+.18*a,-l,.035*o),t("arm-1",-.02-.35*o-.88*a+.12*c,0,-.25+.2*a),t("elbow-1",-.18-1.26*o+1.2*a-.23*c,0,.06+.09*a),t("hand-1",-.07*o+.24*a,-.13+.11*a),t("grip-1",0,0,.83),t("arm1",.03+.26*a,0,.25+.18*o),t("elbow1",-.18-.98*o,0,-.07),t("hand1",0,.14,-.23*o),t("grip1",0,0,-.09-.5*o),d}function Lm(n,t,e,i,s){let[r,o]=oa[n],a=(x,m)=>qt.smoothstep(t,x,m),c=a(0,.14)-a(.8,1),d=n?.19:.27,l=x=>a(x-d,x)-a(x,x+d),h=l(r),u=l(o),f=(h-u)*(n?.35:.52),p=(h+u)*(n?.15:.24);i.hip.position.y=qt.lerp(i.hip.position.y,Bi-.14*c-.16*p,s),i.hip.position.z=qt.lerp(i.hip.position.z,.08*c+p,s),e("hip"),e("chest",.03+p,f,.07*(h-u)),e("head",-.11-p*.78,-f*.84);for(let x of[-1,1]){let m=x<0?h:u;e("arm"+x,-.28*c-1.16*m,0,x*(.24+.21*c-.46*m)),e("elbow"+x,-.19-1.54*c+1.58*m,-x*.23*(c-m),-x*.19*(c-m)),e("hand"+x,0,x*(.14+.3*c-.48*m),-x*.29*(c-m)),e("grip"+x,0,0,-x*(.09+.98*c))}return c}function Dm(n,t,e,i){let s=(d,l)=>qt.smoothstep(n,d,l),r=s(0,.23)-s(.23,.47),o=s(.19,.45)-s(.57,.98),a=s(0,.15)-s(.69,1),c=-.43*r+.51*o;e.hip.position.z=qt.lerp(e.hip.position.z,.297*o-.126*r,i),t("chest",.04+.27*o-.1*r,c,0),t("head",-.183,-c*.76,.05*a),t("arm1",-.39*a,0,.19+.24*a),t("elbow1",-.34-a*1.316,-.24*a,-.12),t("hand1",0,.61*a,-.49*a),t("arm-1",.311*r-1.493*o,-.208*o,-.222-.246*r),t("elbow-1",-.36-1.171*r+.258*o,.153,0),t("hand-1",0,.04,0),t("thigh-1",-.056-.584*o,0,-.14),t("shin-1",.094+.49*o),t("thigh1",.22*o,0,.168),t("shin1",.075+.18*r)}var xd={slash:new Pi(2.66,3.21,24,1,-Math.PI/2,1.22),punch:new Pi(.387,.479,16)},Um=[],aa=xd.slash.attributes.position,gd=aa.count/2;for(let n=0;n<aa.count;n++){let t=n%gd/(gd-1);n<gd&&aa.setXYZ(n,aa.getX(n)*(1+.2*t),aa.getY(n)*(1+.2*t),0),Um.push(.38,.9,1,(1-t)**1.56)}xd.slash.setAttribute("color",new zt(Um,4));function Nm(n,t,e){let i=n.mode;if(i==="thrust"||i==="scan")return;let s=i==="slash",r=s?(e-.32)/.34:(e-.15)/.705,o=n.bones["hand-1"];if(i==="punch"&&n.punchStep!=null){let[c,d]=oa[n.punchStep],l=e>(c+d)/2;l&&(o=n.bones.hand1),r=.45+(e-(l?d:c))/(n.punchStep?.24:.36)}if(t!=="attack"||r<=0||r>=1){n.trace&&(n.trace.visible=!1);return}if(!n.trace){let c=new Me({color:i==="punch"?"#ffeac0":"#9fffff",vertexColors:s,transparent:!0,depthWrite:!1,side:Ve,blending:gn});n.trace=new Xt(xd[i],c)}let a=n.trace;a.parent!==o&&o.add(a),a.visible=!0,a.material.opacity=.65*Math.sin(r*Math.PI),s?(a.position.set(0,1.37,.023),a.rotation.y=-Math.PI/2):(a.position.set(0,-.283-r*.721,.03),a.rotation.x=1.57,a.scale.setScalar(.27+r*1.798))}var FM=[["#663934",1,0,1],["#7367bb",1.06,-.08,.63],["#de6636",.91,-.19,1.1],["#379581",.98,.18,.72],["#448bd7",1,.12,.83],["#514162",.91,0,1.06],["#daa443",1.04,-.03,.66],["#67bdca",.97,-.17,.76],["#82479c",.94,.15,.84],["#cc527a",1.065,.075,.68]],ul="#402739";function BM(n,t,e,i){let s=n.detail(18,12,7),r=.161,o=[[3.14,"#ffeadd"],[2.3,"#ffefdf"],[1.58,"#fff6ec"],[1.03,"#fff7ee"],[.78,"#fff7ee"],[.533*i,"#fff7ee"],[.51*i,"#341f2b"],[.455*i,e],[.357*i,e],[.337*i,"#241929"],[.14,"#23192a"],[.001,"#23192a"]];n.lod&&o.splice(1,2),n.lite&&(o.splice(1,1),o.splice(-2,1));let a=be(o.map(([u])=>[r*Math.cos(u),r*Math.sin(u)]),s),c=[],d=Array.from(a.index.array),l=(o.length-1)*s;for(let u=1;u<s-1;u++)d.push(0,u+1,u,l,l+u,l+u+1);for(let[,u]of o){let f=new Et(u);for(let p=0;p<s;p++)c.push(f.r,f.g,f.b)}a.setIndex(d),a.setAttribute("color",new zt(c,3)),a.rotateX(Math.PI/2);let h="Gaze_"+je(t);n.put(h,a,null,0,0,0,[0,t*.192,0]),n.ball(h,"#fffefa",t*.031-.031,.036,.155,.018,.018,.009,null,8,5),n.lod||n.ball(h,"#fff3d7",t*.031+.034,-.018,.148,.007,.007,.005,null,7,4)}function km(n,t,e){let{module:i,ball:s,tuft:r,lite:o}=n,a="head",[c,d,l,h]=FM[e];i("Head_Base",1);let u=new Et(t).multiply(new Et("#ffb597")),f=[[-.54,.042,.061,.187],[-.525,.126,.17,.153],[-.483,.245,.267,.109],[-.416,.351,.362,.061],[-.327,.437,.426,.031],[-.23,.491,.455,.013],[-.155,.503,.467,.006],[-.07,.507,.474],[.005,.509,.474],[.094,.512,.479],[.216,.488,.465],[.34,.423,.412],[.477,.243,.27],[.515,.034,.049]];if(o)for(let v of[12,8,6,4,2,1])f.splice(v,1);let p=be(f,n.detail(38,25,12),.97),x=p.attributes.position,m=[],g=x.count/f.length,T=x.count-g,b=Array.from(p.index.array);for(let v=1;v<g-1;v++)b.push(0,v+1,v,T,T+v,T+v+1);p.setIndex(b);for(let v=0;v<x.count;v++){let E=Math.abs(x.getX(v)),R=x.getY(v),S=x.getZ(v),w=S>0?Math.exp(-(((E-.285)/.149)**2+((R+.218)/.103)**2)):0,P=S>0?Math.exp(-((E/.085)**2+((R+.181)/.11)**2)):0;x.setZ(v,S+w*.021+P*.041),m.push(...new Et(t).lerp(u,.57*w+.32*P).toArray())}p.computeVertexNormals(),p.setAttribute("color",new zt(m,3)),n.put(a,p);let M="#ce7f6a";s(a,t,0,-.194,.5,.071,.048,.061,null,16,9);for(let v of ce)o||s(a,M,v*.033,-.221,.538,.011,.006,.007,null,7,4),s(a,t,v*.503,-.145,-.023,.123,.158,.103,[0,.34*v,-.12*v],14,10),o||s(a,M,v*.548,-.144,.051,.062,.092,.028,[0,.63*v,0]),o||s(a,t,v*.522,-.165,.076,.036,.051,.022);for(let v of ce){let E=je(v),R="Gaze_"+E;i("Eye_"+E,3),BM(n,v,c,d),i("Lid_"+E,1),r(R,ul,[[-.079*v,.016,.146],[-.036*v,.069,.14],[.031*v,.091,.128],[.107*v,.076,.096],[.148*v,.028,.051]],[.004,.012,.015,.014,.004],1,7,9),o||r(R,t,[[-.048*v,-.052,.146],[.031*v,-.088,.128],[.097*v,-.074,.099],[.145*v,-.023,.056]],[.005,.015,.016,.005],1,6,6),i("Eyebrow_"+E,1),r("Brow_"+E,ul,[[-.123*v,-.003-l*.09,.023],[-.104*v,.014-l*.09,.023],[-.026*v,.03,.007],[.062*v,.027+l*.04,-.035],[.136*v,-.01+l*.1,-.09]],[.012,.036*h,.036*h,.027*h,.006],.75,9,9),[1,7,9].includes(e)&&r(R,ul,[[.1*v,.078,.085],[.154*v,.098,.048]],[.013,.002],1,6,3),[5,8].includes(e)&&s(a,ul,.296*v,-.225,.397,.012,.011,.009)}i("Mouth",1);let A=[.022,.047,.023,.03,.042,.003,.036,.019,.013,.038][e];r("Smile","#974f4c",[[-.134,A,.006],[-.082,.001,.013],[.012,-.008,.018],[.086,.002,.013],[.137,A+.006,.007]],[.004,.009,.01,.009,.004],1,7,9),o||r("Smile",t,[[-.078,-.019,.01],[.008,-.027,.014],[.079,-.018,.01]],[.003,.013,.003],1,6,6)}var Fm=["Drift","Comet","Halo bob","Twin orbit","Cinder","Tide","Meteor","Lunar","Breeze","Nova"],ca=Fm.length,OM=["Buzz","Wave fade","Swoop","Curtains","Ripple","Short locs","Bangs bob","Silk bob","Feather","Cascade","High pony","Siren","Cloud","Gold locs"],Qr=[...Fm,...OM],to=["Dawn","Iris","Ember","Fern","Sky","Onyx","Sol","Frost","Dusk","Rose"];function Bm(n,t,e,i,s,r){let o="head",a=r?.84:1,c=(h,u,f,p,x,m,g,T=0)=>n.ball(o,h,u*a,f*a,p*a,x*a,m*a,g*a,[0,0,T],14,10),d=(h,u,f,p=1)=>n.tuft(o,h,u.map(x=>x.map(m=>m*a)),f.map(x=>x*a),p,10,10),l=[-1,1];for(let h of l)d(e,[[.31*h,.48,.1],[.49*h,.29,.218],[.515*h,.046,.146],[.481*h,-.094,.139]],[.143,.128,.083,.012]);if([2,3,7].includes(t))for(let h=-4;h<=4;h++){let u=h*.357,f=Math.sin(u),p=-Math.cos(u),x=t===7?.84:t===2?.415:.207;d(h%2?i:e,[[f*.36,.434,p*.33-.078],[f*.514,.187,p*.512-.097],[f*.543,-x*.74,p*.554-.125],[f*.478,-x,p*.485-.163]],[.105,.166,.156,.03],1.21)}if(t===1||t===6){for(let h=-2;h<=2;h++){let u=h*.213,f=1.056-Math.abs(h)*.14;d(h===0?s:i,[[u*.92,.297,.275],[u,.51,.373],[u*1.21,f*.844,.161],[u*1.57+(t===1?.25:0),f,-.187]],[.084,.154,.124,.005],1.5)}if(t===6)for(let h of l)for(let u=0;u<3;u++)d(e,[[h*.254,.39,-.14],[h*.568,.47-u*.139,-.218],[h*.871,.597-u*.207,-.345]],[.13,.176,.006])}else if(t===4){for(let h=0;h<12;h++){let u=h*.5236;c(h%3?i:e,.491*Math.sin(u),.367+.071*Math.cos(u*3),.392*Math.cos(u)-.023,.208,.224,.219)}for(let h=-1;h<=1;h++)c(i,h*.292,.615-h*h*.087,.052,.252,.243,.319);c(s,.318,.574,.367,.118,.11,.105)}else if(t===2||t===3){for(let h=-3;h<=3;h++){let u=h*.15;d(h===-2?s:i,[[u*.7,.57,.127],[u,.429,.459-u*u],[u,.187,.514-u*u],[u-.026,.116-Math.abs(h)*.018,.47-u*u]],[.096,.14,.106,.022])}if(t===3)for(let h of l)c(e,h*.567,.526,-.165,.302,.295,.274),c(i,h*.563,.576,-.135,.279,.27,.277),c(s,h*.671,.659,.083,.093,.056,.044,.39*h)}else{let h=t===8?-1:1;for(let u of l){let f=t===7?.06:t===9?.167:.128;d(i,[[.061*u,.608,.123],[.236*u,.491,.448],[.462*u,.207,.338],[.536*u,f,.286]],[.082,.207,.139,.013],1.2)}if((t===5||t===8)&&(d(i,[[-h*.421,.343,.27],[-h*.169,.594,.378],[h*.199,.357,.506],[h*.562,.062,.292],[h*.715,.164,.201]],[.068,.172,.218,.108,.004]),d(s,[[-h*.314,.487,.379],[0,.559,.558],[h*.318,.296,.599],[h*.507,.164,.435]],[.021,.08,.067,.003])),t===5)for(let u of l)d(e,[[u*.37,.324,.027],[u*.517,.052,-.16],[u*.625,-.223,-.268],[u*.791,-.123,-.321]],[.108,.162,.119,.008]),d(i,[[u*.32,.263,-.089],[u*.489,-.085,-.25],[u*.499,-.431,-.297],[u*.673,-.378,-.392]],[.169,.172,.104,.029]);if(t===8&&(d(i,[[-.263,.519,.088],[.103,.718,.125],[.423,.689,.063],[.547,.831,-.052]],[.106,.147,.079,.003]),d(s,[[.012,.53,.407],[.193,.694,.367],[.387,.695,.309],[.542,.788,.213]],[.101,.079,.044,.004])),t===7&&(c(i,0,.678,-.219,.27,.241,.26),c(s,0,.586,-.26,.293,.071,.265)),t===9){for(let u=-1;u<=1;u++)d(u?i:s,[[0,.496,-.226],[.056,.743,-.345],[u*.167,.782,-.626],[u*.281,.259,-.934],[u*.29,-.299,-.867]],[.139,.193,.228,.17,.011]);c(s,0,.703,-.212,.252,.083,.202)}}}var Ge="#8ce5eb",zM=["Textile","Vinyl","Polymer","Cornea","Indicator"],Om=[.86,.64,.58,.19,.48];function zm(n){let t=new Or(Uint8Array.from(n.flat()),n.length,1);return t.needsUpdate=!0,t}var VM=zm(Om.map(n=>[0,Math.round(n*255),0,255])),HM=zm(Om.map((n,t)=>t===4?[32,82,87,255]:[0,0,0,255]));function Vm(){return new Fe({vertexColors:!0,roughness:1,roughnessMap:VM,emissive:16777215,emissiveMap:HM})}function la(n,t){let e=n.attributes.position,i=Array.from(n.index.array),s=Array.from(e.array),r=Array.from(n.attributes.normal.array),o=n.userData.ao;for(let a of[0,e.count-t]){let c=new Ti().setFromAttributeAndIndices(e,a,a+1,a+2).getNormal(new B);a||c.negate();let d=s.length/3;for(let l=0;l<t;l++){let h=a+l;s.push(e.getX(h),e.getY(h),e.getZ(h)),r.push(c.x,c.y,c.z),o.push(o[h])}for(let l=1;l<t-1;l++)a?i.push(d,d+l,d+l+1):i.push(d,d+l+1,d+l)}return n.deleteAttribute("uv"),n.setAttribute("position",new zt(s,3)),n.setAttribute("normal",new zt(r,3)),n.setIndex(i),n}function GM(n,t,e,i){let s=[],r=[],o=[],a=[n/2,t/2,e/2],c=(h,u)=>h*3+u;for(let h=0;h<8;h++){for(let f=0;f<3;f++)for(let p=0;p<3;p++){let x=h&1<<p?1:-1;s.push(x*(a[p]-(p===f?0:i))),r.push(p===f?x:0)}let u=[c(h,0),c(h,1),c(h,2)];o.push(...[0,3,5,6].includes(h)?u.reverse():u)}function d(h,u,f,p,x){o.push(...x?[h,f,u,h,p,f]:[h,u,f,h,f,p])}for(let h=0;h<3;h++){let u=(h+1)%3,f=(h+2)%3,p=1<<u,x=1<<f;for(let m of[0,1<<h])d(c(m,h),c(m+p,h),c(m+p+x,h),c(m+x,h),m===0);for(let m of[0,p,x,p+x]){let g=m+(1<<h);d(c(m,u),c(g,u),c(g,f),c(m,f),m===0||m===p+x)}}let l=new ae;return l.setAttribute("position",new zt(s,3)),l.setAttribute("normal",new zt(r,3)),l.setIndex(o),l}function WM(n,t){let e=n.slice(),i=([s,r,o=r,a=0])=>new B(r,s,o+a);for(;e.length>t;){let s=1,r=1/0;for(let o=1;o<e.length-1;o++){let a=new zc(i(e[o-1]),i(e[o+1])),c=i(e[o]),d=a.closestPointToPoint(c,!0,new B).distanceToSquared(c);d<r&&(r=d,s=o)}e.splice(s,1)}return e}function Hm(n,t){let e=[],i=[],s=[],r=[],o=[],a=[],c=[],d={},l,h,u=(v,E=0)=>{l=v,h=E},f=(v,E,R)=>[v,E,R][t],p=v=>Math.max(4,Math.round(v*f(.93,.58,.35))),x=t===2;function m(v,E,R,S=0,w=0,P=0,N=null,U=null,O=1){let z=n.byName[v],V=e.length/3,J=R===Ge?4:h;R&&Ye(E,R,O),N&&E.applyMatrix4(new $t().makeRotationFromEuler(new vn(...N,"YXZ"))),E.translate(S,w,P),(v==="head"||v.startsWith("Gaze_")||v.startsWith("Brow_")||v==="Smile")&&E.scale(Ke,Ke,Ke);let H=E.attributes;for(let Mt=0;Mt<H.position.count;Mt++){let y=H.position.getY(Mt),[_,C,L]=typeof U=="function"?U(H.position.getX(Mt),y):[v,U?.[0],U?U[1](y,H.position.getZ(Mt)):0];a.push(n.byName[_].userData.index,L?n.byName[C].userData.index:0,0,0),c.push(1-L,L,0,0),s.push((J+.5)/zM.length,.5)}E.applyMatrix4(z.matrixWorld);let ht=o.length;if(E.index)for(let Mt of E.index.array)o.push(V+Mt);else for(let Mt=0;Mt<H.position.count;Mt++)o.push(V+Mt);let pt=d[l]??(d[l]=[]),st=pt.at(-1);st&&st.finish===J&&st.start+st.count===ht?st.count+=o.length-ht:pt.push({start:ht,count:o.length-ht,finish:J}),e.push(...H.position.array),i.push(...H.normal.array),r.push(...H.color.array),E.dispose()}let g=(v,E,R,S,w,P,N,U,O,z=12,V=8)=>m(v,_n(P,N,U,p(z),Math.max(3,Math.round(V*f(.94,.62,.39)))),E,R,S,w,O),T=(v,E,R,S=1,w=16,P=null)=>{let N=p(w),U=x?Math.max(2,Math.round(R.length*.65)):t?Math.max(3,Math.round(R.length*.9)):R.length;R.length>U&&(R=WM(R,U)),m(v,la(be(R,N,S),N),E,0,0,0,null,P)},b=(v,E,R,S,w,P,N,U,O,z,V)=>{let J=Math.min(O,Math.min(P,N,U)*.47),H=t===0&&J>.04?Te(P,N,U,J):x||!J||t===1&&J<.03?Te(P,N,U,0):GM(P,N,U,J);m(v,H,E,R,S,w,z,V)},M=(v,E,R,S,w=1,P=9,N=8,U,O)=>{let z=p(P),V=x?0:Math.max(R.length-1,Math.round(N*(t?.55:.94)));if(x&&R.length>3&&l!=="Backpack_Handle"){let J=R.map((H,ht)=>ht).filter(H=>H===0||H===R.length-1||H%2===R.length%2);R=J.map(H=>R[H]),S=J.map(H=>S[H])}m(v,la(Di(R,S,z,w,V,U),z),E,0,0,0,null,O)};function A(){let v=[[0,4.61,0,.39],[0,3.96,0,.325],[0,3.39,0,.325],[0,3.41,-.487,.38],[0,2.87,0,.35],[0,2.6,0,.31]];for(let R of[-1,1])v.push([R*.18,4.936,.369,.145],[R*.405,4.57,0,.091],[R*.405,2.72,.218,.14],[R*.51,3.81,0,.21],[R*.284,2.35,.014,.25],[R*.284,1.92,0,.215],[R*.284,.8,0,.2],[R*.284,.22,.16,.24]);for(let R=0;R<e.length;R+=3){let S=1;for(let[w,P,N,U]of v){let O=P-e[R+1];if(Math.abs(O)>U+.37)continue;let z=w-e[R],V=N-e[R+2],J=z*i[R]+O*i[R+1]+V*i[R+2];if(J<=0)continue;let H=Math.sqrt(z*z+O*O+V*V);S*=1-.36*Math.min(1,U*U/(H*H))*J/H*Math.max(0,1-(H-U)/.37)}S=Math.max(.6,S);for(let w=0;w<3;w++)r[R+w]*=S}let E=new ae;for(let[R,S,w]of[["position",e,3],["normal",i,3],["color",r,3],["uv",s,2],["skinWeight",c,4]])E.setAttribute(R,new zt(S,w));return E.setAttribute("skinIndex",new kr(a,4)),E.setIndex(o),E.userData.modules=d,E}return{lite:x,lod:t,count:p,detail:f,module:u,put:m,ball:g,band:T,patch:b,tuft:M,finish:A}}var{sin:Ee,cos:rn,PI:no}=Math,{lerp:XM,smoothstep:fs}=qt,ha="head",Gn=(n,t)=>t.map(([e,i,s])=>[n*e,i,s]),eo=["chest",n=>.84*fs(-n/Ke,.44,1.09)];function $M(n,t,e,i,s){let r=n.detail(56,32,18),o=n.detail(18,12,8),a=be(Array.from({length:o},(l,h)=>[h,1]),r),c=a.attributes.position,d=[];for(let l=0;l<c.count;l++){let h=(l%r/r-.5)*2*no,u=Math.abs(h),f=Math.floor(l/r),p=.37-.024*fs(u,0,.74)-.363*fs(u,.76,1.223)-.45*fs(u,1.62,2.52),x=Math.max(0,(f-1)/(o-2)),m=XM(Math.asin((p-.044)/.56),1.555,x),g=f===0?.58:rn(m),T=.044+.56*Ee(m);c.setXYZ(l,.538*g*Ee(h),f===0?.015:T,.545*g*rn(h)-.029);let b=s?fs(T,p-.03,.274+.15*rn(h)):.83,M=new Et(i).lerp(new Et(s?e:t),b);d.push(...M.multiplyScalar(.97+.035*Ee(73*l)+.034*rn(l*47)).toArray())}a.computeVertexNormals(),la(a,r),d.push(...d.slice(0,r*3),...d.slice(-r*3)),a.setAttribute("color",new zt(d,3)),n.put(ha,a)}function Gm(n,t,e,i,s,r,o,a){let c=new Et(e),d=new Et(s),l=new Et(i).lerp(d,.14),h=l.clone().lerp(c,.55),u=l.clone().lerp(d,.52),{detail:f,lod:p}=n,x=a&&!p,m=[],g=[];function T(b,M,A,v=1,E=[0,0,1],R=9,S=9,w=null){x&&M.forEach(([P,N,U],O)=>g.push({x:P,y:N,z:U,r:A[O],path:M})),m.push({color:b,path:M,widths:A,depth:v,axis:E,steps:R,segments:S,blend:w})}qM(n,t,r,o,x,T,{root:c,mid:l,deep:h,bright:u,light:d,base:i,shade:e});for(let{color:b,path:M,widths:A,depth:v,axis:E,steps:R,segments:S,blend:w}of m){let P=x?S*2:f(S-1,5,4),N=x?R*2:f(Math.round(R*.88),Math.round(R*.52),R===1?1:Math.max(2,Math.round(R*.28))),U=la(Di(M,A,P,v,N,E),P),{position:O,normal:z}=U.attributes,V=[],J=new Et;for(let H=0;H<O.count;H++){let ht=H%P/P,pt=Math.floor(H/P),st=pt<=N?pt/N:pt===N+1?0:1,Mt=O.getY(H),y=O.getX(H),_=O.getZ(H),C=z.getX(H)*y+z.getZ(H)*(_+.06)+z.getY(H)*Math.max(0,Mt),L=fs(C,.14,.61)*Ee(no*st)**2,k=p||R===1?1:1+.09*Ee(ht*6*no+st)+.063*rn(ht*10*no-st),W=1;if(x)for(let it of g){let rt=it.y-Mt;if(Math.abs(rt)>.32||it.path===M)continue;let dt=it.x-y,gt=it.z-_,G=it.r*it.r,St=dt*dt+rt*rt+gt*gt;if(St>5*G)continue;let xt=dt*z.getX(H)+rt*z.getY(H)+gt*z.getZ(H);W*=1-.42*fs(xt,-.034,.095)*(1-St/(5*G))}let q=.51+.74*fs(C,-.12,.57);J.copy(b).lerp(d,R===1?0:.41*L).multiplyScalar(k*q*(.72+.28*Ee(no*st))*Math.max(.41,W)),V.push(...J.toArray())}U.setAttribute("color",new zt(V,3)),o&&U.scale(.94,.94,.9),n.put(ha,U,null,0,0,0,null,w)}}function qM(n,t,e,i,s,r,o){let{root:a,mid:c,deep:d,bright:l,light:h,base:u,shade:f}=o,{lite:p}=n;if(t<=2){if($M(n,u,f,e,t===2),t===1)return;for(let v=-4;v<=4;v++){let E=v*.49,R=Ee(E),S=-rn(E);r(v%2?c:d,[[R*.1,.49,S*.13],[R*.29-.07,.545,S*.33],[R*.411+.048,.435,S*.487],[R*.391+.134,.302,S*.497]],[.075,.124,.105,.012],.85,[R,0,S],7,8)}for(let v=0;v<4;v++){let E=.4-v*.174,R=.477+v*.033;r(v===0?l:c,[[.36,R-.115,E-.09],[.236,R+.118,E-.065],[.025,R+.066,E+.048],[-.219,R-.033,E+.049],[-.387,R+.005,E-.03],[-.452,R+.084,E-.112]],[.044,.114,.113,.088,.053,.006],.91,[0,0,1],12,11)}r(c,[[.43,.283,.212],[.367,.507,.259],[.245,.654,.22],[.093,.743,.144]],[.058,.114,.082,.007]);return}let x=t===5||t===13;n.ball(ha,a,0,.006,-.185,.51,.462,.44,null,s?28:12,s?16:8),n.ball(ha,d,0,.312,-.103,.533,.334,.481,null,s?28:12,s?16:8);function m(v){for(let E of ce)r(d,Gn(E,[[.302,.416,.285],[.452,.266,.299],[.504,.061,.197],[v<-.3?.398:.48,v,v<-.3?.336:.174]]),[.108,.14,.077,.009],.85,[E,0,.44],8,8)}function g(v=0,E=!0){for(let R of ce){let S=v*R<0,w=v*R>0?.78:1,P=R*v;r(S?l:c,Gn(R,[[P,.538,.06],[P+.052,.624,.225],[P+.119*w,.566,.374],[P+.236*w,.456,.441],[.373,.31,.405],[.495,.225,.308],[.589,.182,.135]]),[.058,.091,.121,.141,.132,.09,.009],.88,[0,0,1],12,11),E&&r(S?h:l,Gn(R,[[P+.008,.597,.188],[P+.07,.628,.326],[P+.166*w,.527,.466],[.321,.309,.521],[.498,.217,.394],[.646,.305,.223]]),[.022,.046,.075,.096,.064,.008],.68,[0,0,1],12,10)}}if(t===3||t===4||t===11){m(t===11?-.456:-.092);for(let v=-4;v<=4;v++){let E=v<0?-1:1,R=v*.367,S=Ee(R),w=-rn(R),P=Math.abs(v)/4,N=t===3?.123:0;r(v%2?c:d,[[N,.52,.26-P*.1],[S*.254+N*.45,.579,-.066+w*.142],[.535*S,.31,w*.481-.133],[.498*S,-.025+.18*P,w*.533-.127],[.253*S,-.469+.429*P*P,w*.341-.103]],[.064,.144,.16,.151,.015],.86,[S,0,w],11,9),v&&(!p||v%2===0)&&t!==11&&r(v%2?d:c,[[S*.24,.556,-.184],[S*.421+E*.084,.369,w*.488-.228],[S*.443+E*.137,.107,w*.504-.261],[S*.356,-.144+.116*P,w*.477-.169],[S*.294,-.443+.244*P,w*.348-.155]],[.054,.124,.139,.118,.012],.72,[S,0,w],9,8)}if(!p)for(let v of ce)r(c,Gn(v,[[.137,.501,.243],[.338,.411,.326],[.489,.352,.225],[.545,.282,.075],[.557,.21,-.063],[.487,.119,-.261]]),[.078,.136,.13,.137,.108,.009],.85,[v,0,.2],10,8);if(t===4?g():(r(c,[[.14,.406,.198],[.053,.611,.307],[-.131,.604,.368],[-.336,.442,.373],[-.57,.351,.206],[-.625,.416,.094]],[.071,.152,.151,.139,.077,.008],.97,[0,0,1],13,11),r(l,[[.113,.527,.024],[.093,.636,.235],[.044,.567,.424],[-.068,.53,.534],[-.244,.31,.49],[-.467,.284,.391],[-.571,.366,.254]],[.036,.076,.089,.116,.124,.087,.007],.86,[0,0,1],13,12),r(h,[[.03,.568,.481],[-.135,.347,.619],[-.32,.24,.553],[-.492,.309,.443]],[.009,.059,.057,.006],.62,[0,0,1],10,8),r(c,[[.078,.561,.156],[.22,.553,.317],[.313,.471,.381],[.444,.366,.322],[.534,.185,.223],[.553,.095,.142]],[.058,.092,.115,.125,.084,.009],.83,[0,0,1],11,10)),t===11){let v=i?.72:1;n.ball(ha,"#ffbb52",0,.661*v,-.425*v,.254,.143,.184,[.7,0,0],16,10);for(let E=-2;E<=2;E++){if(p&&Math.abs(E)===2)continue;let R=E*.11,S=.91-.022*E*E,w=[[0,.572,-.371],[R*.46,S-.079,-.574],[R*.94,S,-.79],[R+.034,.589,-1.008],[R*.91-.038,.228+.058*E,-1.109+.027*E*E],[R*1.1,-.121+.041*E*E+.04*E,-1.054+.039*E*E],[R*1.32+.064,-.409+.049*E*E+.031*E,-.847+.02*E*E]];r(E===-1?l:E%2?d:c,w.map(([P,N,U])=>[P,v*N,v*U]),[.084,.119,.133,.139,.137,.088,.011],.89,[0,0,-1],15,9)}}return}if(x){let v=t===13,E=v?1.18:1;for(let R=0;R<3;R++){let S=(p?[4,6,6]:[7,9,8])[R];for(let w=0;w<S;w++){let P=(w-(S-1)*.5)*(p?[.75,.725,.83]:[.42,.485,.605])[R],N=w%3===0?-1:1,U=[-.244,.028,.281][R]+.086*Ee(4*w+R)+.057*Math.abs(P),O=[.483,.557,.515][R]*E+.037*rn(w*5+R),z=(H,ht,pt)=>[pt*Ee(P+H*N),ht+U,-.109-pt*rn(P+H*N)],V=[z(-.335,.165,O*.695),z(-.183,.108,O*.942),z(-.078,-.023,O*1.086),z(.166,-.084,O*1.122),z(.339,v?.016:.043,O*1.117),z(.345,.146,O*1.079)],J=(v?.18:.138)*(R===0?.84:1);r(w%3?c:d,V,[.074,J*.94,J,J*.84,J*.48,v?.026:.009],1,[Ee(P),0,-rn(P)],9,8)}}for(let R=0;R<3;R++){let S=.181-R*.234,w=(v?.692:.62)-.038*R;r(R%2?d:c,Gn(R%2?-1:1,[[.337,w-.175,S],[.148,w+.028,S+.052],[-.065,w+.018,S],[-.253,w-.036,S],[-.371,w+.085,S-.026]]),[.069,.174,.181,.132,.009],1,[0,0,1],9,8)}for(let R of ce)r(c,Gn(R,[[.21,.459,.184],[.372,.474,.316],[.543,.278,.302],[.612,.228,.234],[.699,.317,.143]]),[.075,.145,.127,.081,.007],.85,[0,0,1],9,8);r(l,[[.328,.397,.219],[.231,.579,.339],[.051,.585,.436],[-.128,.357,.516],[-.352,.335,.449],[-.51,.482,.342]],[.061,.127,.133,.147,.109,.009],.91,[0,0,1],12,10),p||r(h,[[.09,.545,.494],[-.089,.339,.623],[-.26,.263,.562],[-.397,.391,.484]],[.026,.096,.072,.005],.81,[0,0,1],9,8);return}if(t===6||t===14){let v=t===14,E=(S,w,P=0)=>{let N=v?.071:.065,U=S.map((H,ht)=>ht===0?.049:ht===S.length-1?.019:N);if(r(w,S,U,1,[0,0,1],v?11:9,8,v?eo:null),!P)return;let O=new jn(S.map(H=>new B(...H))),z=O.getPoint(P),V=O.getTangent(P),J=[-.052,.052].map(H=>z.clone().addScaledVector(V,H).toArray());r(new Et(P>.8?"#ffe5bd":"#ffbf5e"),J,[.083,.083],1,[0,0,1],1,10,eo)},R=p?5:v?10:14;for(let S=0;S<R;S++){let w=(S/(R-1)-.5)*3.29,P=Ee(w),N=-rn(w),U=.08*Ee(7.1*S),O=.543+.034*rn(4.3*S),z=[[P*.272,.412,N*.27],[P*.46,.249,N*.48-.106],[P*O,.014,N*O-.131],[P*(O-.024),-.245+U,N*.527-.156],[P*.483,-.48+U+.194*P*P,N*.523-.147]];v&&z.splice(4,1,[P*.617,-.569,N*.564-.158],[P*.723,-.945+U,N*.558-.249]),E(z,S%2?d:c,v&&S%4===2?.763:0)}for(let S=-5;S<=5;S++){let w=S*(v?.335:.406),P=Ee(w),N=-rn(w),U=Math.abs(S)/5;if(p&&v&&Math.abs(S)===4)continue;let O=.047*Ee(S*1.95),z=[[P*.043,.574,.046],[P*.25-.05,.645+O,N*.297],[P*.478,.473+O,N*.49-.097],[P*.61,.238+O,N*.604-.126],[P*.627,-.09+O+.256*U,N*.625-.156]];v&&z.push([P*.601,-.19,N*.622-.167],[P*.68,-.54,N*.604-.195],[P*.757,-.939+O,N*.58-.282]),E(z,S%3?c:l,v&&S%3===0?.714+.046*S:v&&S===-4?.21:0)}for(let S of ce)if(v)E(Gn(S,[[.005,.526,.272],[.125,.588,.314],[.324,.453,.36],[.464,.212,.317],[.457,-.094,.274],[.44,-.531,.297],[.482,-.976,.487]]),S<0?l:c,S<0?.816:.763),E(Gn(S,[[.031,.56,.231],[.217,.566,.284],[.418,.41,.278],[.511,.24,.154],[.564,.147,-.082],[.607,-.157,-.335],[.644,-.586,-.295],[.767,-.982,-.219]]),c,S<0?.305:.84);else for(let w=0;w<3;w++)E(Gn(S,[[.025,.539,.116],[.054+w*.067,.642,.283-w*.092],[.156+w*.119,.543,.464-w*.071],[.246+w*.119,.377,.539-w*.119],[.217+w*.136,.224-w*.113+.036*S,.539-w*.122]]),w===0&&S<0?h:w===1?d:c);return}let T=t===7||t===8,b=t===10,M=t===12,A=p?4:M?5:6;for(let v=-A;v<=A;v++){let E=v/A*1.526,R=Ee(E),S=-rn(E),w=Math.abs(v/A),P=.026*rn(v*2.21),N=p?.216:M?.18:.16,U=[[R*.022,.567,.132],[R*.269,.563+P*.56,S*.336+.03*w],[R*.485,.324,S*.503+.105*w-.056*(1-w)],[R*.545,.014,S*.53-.124]],O=[.074,N*.86,N,N];if(T)U.push([R*.609,-.24,S*.543-.18],[R*.57,-.422+P,S*.47-.154],[R*.357,-.483+.152*w*w,S*.309-.14]),O.push(N,.117,.018);else if(M)for(let z=0;z<=8;z++){let V=z*no/2+v*.57,J=.59+.036*rn(V)+.08*z/8,H=.129*Ee(V);U.push([J*R+H*S,-.134-z*.117+P,S*J-H*R-.169-.087*z/8]),O.push(z===8?.012:z===7?.076:N*.84)}else{let z=b?1.13:.865;U.push([R*.537+.043*Ee(v),-.296,S*.529-.157],[R*.581-.055*Ee(v),-.576,S*.562-.167],[R*.599,-z+.102,S*.546-.246],[R*(b?.569:.526)+.052*Ee(v*4),-z+P,S*.517-.207]),O.push(N,N*.96,.115,b?.068:.009)}r(v%3?c:d,U,O,.77,[R,0,S],M?16:13,M?8:9,T?null:eo)}if(t===7||b){for(let v=-3;v<=3;v++){let E=v*.112,R=b?.052+.047*Math.abs(v)+.049*Ee(v*2):.235-.018*Math.abs(v);r(v%3===-1?l:c,[[E*.17,.543,.127],[E*.59,.576,.354],[E*.91,.411,.496-E*E],[E,.26,.528-E*E],[E+(b?.068:.003),R,.521-E*E]],[.037,.092,.094,.084,b?.009:.069],.72,[0,0,1],10,9)}for(let v of ce)r(c,Gn(v,[[.044,.572,.128],[.263,.558,.235],[.396,.416,.284],[.46,.188,.259],[.455,-.182,.237],[.452,b?-.497:-.362,.255],[b?.391:.368,b?-.797:-.476,.392]]),[.059,.12,.138,.085,.062,.056,.007],.82,[v,0,.47],12,9,eo)}else{g(t===8?.087:t===12?.06:0,t!==8);for(let v of ce)if(M)for(let E=0;E<(p?1:2);E++)r(E?c:l,Gn(v,[[.112,.51,.229],[.391,.392,.292],[.526,.114,.224],[.612,.069,-.026],[.608,-.168,-.114],[.772,-.318,.078],[.716,-.482,.195],[.532,-.611,.273],[.523,-.73,.392],[.674,-.848,.442],[.671,-.976,.434],[.565,-1.016,.398],[.539,-.963,.388]].map(([S,w,P],N)=>[S+E*.123,w+.06*E+.029*v*Ee(N),P-E*.276])),[.062,.129,.094,.09,.084,.104,.106,.104,.091,.073,.055,.029,.006],.94,[v,0,.62],21,8,eo);else{let E=[[.082,.566,.151],[.333,.421,.281],[.511,.164,.211],[.602,.018,-.077],[.662,-.193,-.106],[.588,-.415,-.052],[.427,-.449,.053]];T||E.splice(4,3,[.574,-.207,-.019],[.532,-.495,.039],[.507,-.74,.238],[.304,-.819,.354]),r(l,Gn(v,E),T?[.06,.114,.099,.092,.084,.069,.006]:[.068,.11,.101,.087,.122,.132,.101,.007],.84,[v,0,.59],14,10,eo)}}}var Wm="#f1e5d7",Xm="#51465d",$m="#bbb0bc";function qm(n,[t,e,i],s,r,o,a,c){let{module:d,ball:l,band:h,tuft:u,patch:f,put:p}=n,x="head";if(d(o?"Hair_"+o:"Hair_Explorer_Purple_01",1),o>=ca?Gm(n,o-ca+1,t,e,i,a,r(0),c):(l(x,t,0,.042,-.204,.581,.532,.486,null,22,14),l(x,e,0,.312,-.112,.598,.384,.565,null,20,12),o&&Bm(n,o,t,e,i,r(0))),!o){let m=(b,M,A,v=1)=>u(x,b,M,A,v,11,10),g="#795391",T=e==="#6e4a85"?g:e;for(let b=-2;b<=2;b++){let M=b*.55,A=Math.sin(M),v=-Math.cos(M),E=.042*b*b;m(b%2?e:t,[[A*.33,.412,v*.36-.16],[A*.5,.228,v*.5-.138],[A*.536-.054,.002+E*.45,v*.553-.104],[A*.48-.035,-.26+E,v*.489-.119],[A*.44,-.315+E,v*.425-.139]],[.078,.182,.183,.112,.027],1.06)}for(let b=-2;b<=2;b++){let M=b*.595,A=Math.sin(M),v=-Math.cos(M);m(b===-1||b===2?T:e,[[-.16+A*.221,.582,v*.208-.119],[A*.344-.099,.499,v*.403-.16],[A*.544+.018,.331,v*.548-.136],[A*.6+.069,.216,v*.57-.131],[A*.637+.108,.144+b*.058,v*.53-.12]],[.076,.181,.202,.141,.035],1.07)}for(let b of ce)m(t,[[b*.315,.381,.192],[b*.467,.221,.237],[b*.497,.04,.192],[b*.462,-.088,.164]],[.063,.118,.087,.019],1.18),m(e,[[.297*b,.482,.146],[.48*b,.394,.185],[.585*b,.197,.102],[.701*b,.126,.004],[.765*b,.18,-.071]],[.091,.175,.147,.085,.023],1.14);m(e,[[.435,.255,.225],[.409,.561,.206],[.19,.675,.19],[-.047,.786,.205],[-.103,.899,.176]],[.079,.137,.142,.1,.048],1.47),m(T,[[-.432,.383,-.21],[-.228,.551,-.389],[.095,.61,-.326],[.308,.642,-.276],[.388,.701,-.221]],[.09,.18,.17,.129,.032],1.26),m(e,[[.247,.452,.273],[.001,.569,.264],[-.32,.496,.246],[-.541,.563,.173],[-.578,.689,.095]],[.063,.211,.202,.112,.027],1.24),m(t,[[.327,.465,.282],[.003,.363,.38],[-.259,.287,.361],[-.474,.119,.22],[-.652,.079,.153]],[.073,.158,.145,.1,.024]),m(e,[[.398,.238,.332],[.306,.528,.424],[.037,.51,.473],[-.301,.432,.448],[-.502,.49,.321],[-.539,.628,.249]],[.04,.156,.177,.159,.109,.024],1.07),m(i,[[.348,.39,.375],[.246,.549,.506],[.012,.423,.592],[-.197,.298,.559],[-.361,.302,.467],[-.451,.38,.408]],[.034,.088,.114,.096,.063,.018])}if(d("Ear_Communicator",2),f(x,$m,-.599,-.126,.065,.111,.121,.274,.052,[0,.32,0]),f(x,Ge,-.648,-.122,.082,.034,.048,.172,.016,[0,.32,0]),f(x,Ge,-.534,.042,.112,.061,.052,.184,.023,[.236,-.26,0]),r(0)){d("helmet"),h(x,Wm,[[-.562,.44,.514],[-.526,.67,.72],[-.4,.721,.756],[-.381,.61,.62]],1,24),f(x,Xm,0,-.464,.729,.39,.159,.081,.03),f(x,Ge,0,-.446,.771,.27,.052,.022,.009);for(let m of ce)l(x,s,.741*m,.024,0,.144,.302,.284),l(x,Xm,.82*m,.027,0,.114,.243,.245),l(x,Wm,.87*m,.028,0,.098,.184,.183)}if(r(1)&&(d("overhead"),p(x,new He(.436,.03,5,22),s,0,1.144,0,[1.57,0,.16]),f(x,Ge,0,1.144,.443,.119,.119,.048,.019,[0,0,.785])),r(2)){d("visor"),u(x,Ge,[[-.526,.096,.187],[-.389,.099,.473],[0,.106,.574],[.389,.099,.473],[.526,.096,.187]],[.026,.016,.019,.016,.026]);for(let m of ce)f(x,$m,m*.512,.047,.219,.091,.153,.223,.041,[.08,.184*m,0])}}var fa="#f1e5d7",Tn="#51465d",Zm="#41364c",da="#b9aabb",ua="#9a8d9d",Ln=qt.smoothstep;function Ym(n,t,e){let i=n.detail(22,14,8),s=e.length,r=[],o=[];for(let l=0;l<=i;l++)for(let h=0;h<s;h++){let[u,f,p,x,m=0]=e[h],g=x+l/i*(Math.PI*2-2*x);if(r.push(f*Math.sin(g),u,p*Math.cos(g)+m),l<i){let T=l*s+h,b=l*s+(h+1)%s;o.push(T,T+s,b,b,T+s,b+s)}}let a=i*s,c=e.map(([l,h,u,f,p=0])=>new Ot(u*Math.cos(f)+p+.33*h*Math.sin(f),l));for(let[l,h,u]of Pc.triangulateShape(c,[]))for(let f of[l,h,u,a+l,a+u,a+h])o.push(r.length/3),r.push(...r.slice(f*3,f*3+3));let d=new ae;d.setAttribute("position",new zt(r,3)),d.setIndex(o),d.computeVertexNormals(),n.put("chest",d,t)}function Jm(n,t,[e,i,s,r],o,a){let{module:c,band:d,patch:l,tuft:h,lite:u}=n,f="chest";if(c("Body_Base",1),d("Neck",t,[[-.18,.165],[-.042,.135],[.18,.13],[.268,.151]],1,14,["head",p=>Ln(p,.12,.268)]),c("InnerSuit"),d(f,Zm,[[-.091,.413,.252],[.193,.417,.263],[.582,.423,.278],[.898,.449,.267],[1.057,.33,.219],[1.138,.186,.175]],.86,18),d(f,Tn,[[1,.22,.19],[1.16,.213,.197],[1.224,.208,.193],[1.243,.178,.162]],.9),l(f,Ge,0,.826,.276,.052,.157,.029,.014),o(4)){c("OuterJacket"),Ym(n,e,[[.122,.439,.308,.37],[.15,.504,.355,.335],[.255,.506,.355,.34],[.519,.474,.342,.33],[.85,.519,.358,.366],[.991,.556,.321,.521],[1.073,.478,.279,.661],[1.114,.339,.258,.783],[1.06,.291,.21,.688],[.861,.406,.272,.43],[.212,.403,.258,.395]]);for(let p of ce)h(f,fa,[[.175*p,.147,.31],[.17*p,.268,.332],[.155*p,.593,.322],[.207*p,.87,.333],[.297*p,1.041,.213]],[.026,.036,.032,.031,.022],.88,7,9),u||l(f,fa,.267*p,.184,.296,.216,.058,.049,.022,[0,.41*p,0])}o(3)&&(c("Jacket_Collar"),Ym(n,s,[[.81,.273,.354,.598],[.957,.355,.385,.572],[1.102,.399,.388,.589,-.014],[1.237,.441,.386,.678,-.033],[1.277,.414,.354,.696,-.035],[1.272,.359,.285,.71,-.032],[1.205,.341,.242,.68,-.032],[.844,.214,.289,.641]])),o(4)&&a&&YM(n,r)}function YM(n,t){let{module:e,patch:i,tuft:s,band:r,lite:o}=n,a="chest";e("Backpack_Straps");for(let c of ce)s(a,Tn,[[.424*c,.23,-.329],[.463*c,.293,.013],[.368*c,.374,.264],[.361*c,.693,.281],[.413*c,.982,.212],[.411*c,1.081,.092],[.421*c,1.09,-.118],[.409*c,.969,-.341]],[.068,.067,.067,.071,.077,.077,.08,.074],.52,9,17,[0,0,1]),i(a,da,.395*c,.852,.285,.169,.166,.076,.028,[.17,c*.568,0]),i(a,Zm,.414*c,.847,.318,.111,.088,.025,.011,[.17,c*.568,0]),o||i(a,ua,.423*c,.85,.33,.098,.02,.012,.005,[.17,c*.568,0]);e("Backpack_Body",2),i(a,Tn,0,.545,-.433,.93,1.103,.444,.129),i(a,"#74627e",0,.557,-.57,.806,1.048,.343,.115),i(a,ua,0,.34,-.725,.376,.403,.086,.039),i(a,fa,0,.907,-.593,.772,.364,.305,.091),i(a,"#776986",0,.873,-.709,.664,.239,.143,.068),s(a,Ge,[[-.2,.849,-.784],[-.158,.889,-.784],[-.063,.92,-.784],[.064,.92,-.784],[.158,.889,-.784],[.2,.849,-.784]],[.01,.02,.022,.022,.02,.01],1,7,10),e("Backpack_Handle",2),s(a,t,[[-.2,1.02,-.496],[-.19,1.153,-.496],[-.119,1.177,-.496],[.121,1.177,-.496],[.19,1.153,-.496],[.2,1.02,-.496]],[.035,.036,.039,.039,.036,.035],1,8,12),o||i(a,Tn,0,1.177,-.496,.24,.085,.091,.034),e("Backpack_Flap",2),r(a,"#e5d5c7",[[.386,.23,.052,-.736],[.422,.297,.067,-.737],[.5,.362,.077,-.737],[.742,.37,.073,-.737],[.777,.333,.051,-.737]],.42,16),i(a,t,0,.411,-.832,.223,.194,.08,.03),i(a,"#a56d38",0,.402,-.876,.128,.045,.017,.008);for(let c of ce){let d=c*.497;e("Backpack_Side_"+je(c),2),i(a,da,d,.829,-.477,.229,.467,.327,.086),i(a,fa,c*.563,.92,-.477,.136,.261,.324,.061),i(a,ua,c*.609,.761,-.478,.039,.249,.099,.019),i(a,Ge,c*.631,.7,-.478,.024,.103,.062,.011),i(a,t,c*.636,.885,-.478,.083,.178,.148,.036),e("Backpack_Canister_"+je(c),2);let l=(h,u)=>r(a,h,u.map(([f,p])=>[f,p,p,-.514,1,d]),1,14);l(Tn,[[.009,.091],[.038,.141],[.097,.157],[.408,.155],[.47,.147],[.495,.118]]),l(da,[[.11,.153],[.139,.167],[.291,.168],[.312,.16]]),l(Ge,[[.314,.163],[.346,.163]]),l(ua,[[.449,.16],[.481,.156],[.529,.134],[.55,.088]]),o||i(a,Tn,d,.246,-.675,.064,.126,.028,.013)}}function Km(n,t){let{module:e,band:i,tuft:s,patch:r}=n,o="hip";e("Utility_Belt"),i(o,Tn,[[.196,.442,.269],[.423,.41,.26],[.509,.384,.253]],.8,16,["chest",c=>Ln(c,.194,.503)]),i(o,"#493d50",[[.061,.457,.283],[.08,.495,.31],[.217,.482,.306],[.239,.444,.287]],.72),e("Belt_Buckle",2),r(o,da,0,.148,.326,.292,.184,.085,.039),r(o,Ge,0,.15,.372,.173,.057,.026,.012),e("Hip_Satchel",2),s("BeltMount_R",t,[[-.206,.144,.287],[-.235,-.044,.318],[-.314,-.187,.309],[-.452,-.276,.283]],[.046,.058,.052,.036],.4,8,9);let a=[-.118,-.574,-.137];for(let c of[-.474,-.323])r(o,Tn,c,.023,.26,.084,.365,.116,.032,a);r("BeltMount_R",Tn,-.453,-.221,.298,.428,.526,.218,.09,a),r("BeltMount_R","#806990",-.498,-.222,.373,.403,.451,.151,.062,a),r("BeltMount_R",da,-.514,-.083,.425,.414,.214,.1,.049,a),r("BeltMount_R",t,-.562,-.26,.485,.106,.362,.064,.029,a),r("BeltMount_R",t,-.572,-.186,.517,.151,.143,.06,.023,a),r("BeltMount_R","#ac7039",-.591,-.19,.544,.083,.039,.016,.007,a),e("Sample_Cartridge_Holder",2),r("BeltMount_L",Tn,.447,-.016,.21,.268,.394,.173,.049,[0,.673,0]);for(let c=0;c<2;c++){e("Sample_Cartridge_0"+(c+1),2);let d=(l,h)=>i("BeltMount_L",l,h.map(([u,f])=>[u,f,f,.365-c*.095,1,.433+c*.121]),1,12);d("#78cedf",[[-.307,.049],[-.265,.062],[.119,.061]]),d(ua,[[.026,.071],[.134,.071],[.155,.055]]),d(Tn,[[-.341,.052],[-.334,.07],[-.247,.071]]),d(Tn,[[-.083,.073],[.016,.073]]),n.lite||r("BeltMount_L",Ge,.456+c*.121,-.163,.42-c*.095,.019,.143,.014,.006,[0,.51,0])}}function jm(n,t,[e,i,,s],r){let{module:o,band:a,ball:c,patch:d,tuft:l,lite:h}=n;for(let u of ce){let f="arm"+u,p="elbow"+u,x="hand"+u,m=je(u);o("Jacket_Sleeve_"+m),a(f,e,[[-1.023,.135,.138],[-.986,.204,.19],[-.927,.246,.248],[-.805,.238,.242],[-.681,.216,.221],[-.597,.208,.216],[-.468,.212,.22],[-.25,.202,.214],[-.113,.18,.187],[.064,.123,.148]],1,16,[p,M=>Ln(-M,.447,.818)]),a(f,i,[[-.381,.208,.222],[-.343,.218,.229],[-.113,.226,.235],[.016,.211,.221],[.112,.167,.184],[.157,.113,.127],[.175,.041,.06]],1,16),c(f,"#ea9973",.214*u,-.189,.008,.026,.091,.091);let g=new He(.134,.012,n.detail(4,3,3),n.detail(12,8,6));g.rotateX(Math.PI/2).scale(.36,1,1),n.put(f,g,s,.21*u,-.19,.008,[.23,0,0]),a(p,s,[[-.493,.155],[-.475,.172],[-.359,.179],[-.329,.15]],1,16),a(p,Tn,[[-.609,.112],[-.569,.138],[-.484,.143]],1,12,[x,M=>Ln(-M,.48,.606)]),u<0&&r(10)&&d(p,i,-.131,-.53,0,.028,.071,.148,.014);let T=r(9)?"#503c5b":t;o((r(9)?"Glove_":"Hand_")+m,1),a(x,T,[[-.213,.062,.117],[-.176,.091,.146],[-.114,.101,.143],[-.023,.096,.123],[.024,.076,.106]],.83,12),r(9)&&d(x,i,u*.094,-.094,0,.034,.113,.161,.016);let b="Thumb_"+m;l(b,T,[[.02*u,.02,-.016],[0,-.026,.02],[-.04*u,-.078,.052],[-.061*u,-.147,.06],[-.068*u,-.177,.05]],[.025,.054,.05,.043,.015],.95,9,8,[1,0,0],[b+"_Tip",M=>Ln(-M,.049,.118)]);for(let M=0;M<4;M++){let A=tr[M]+"_"+m,v=pd(M),E=(.046-M*.007)*u;l(A,T,[[0,.021,0],[0,-.024,0],[-.006*u,-.5*v,0],[-E*.69,-v*.88,-fd(M)*.03],[-E,-v,0]],[.032,.039,.037,.032,.014],1.22,h?10:8,6,[1,0,0],[A+"_Tip",R=>Ln(-R,.28*v,.76*v)])}}}function ZM(n,t){let e=n.detail(16,12,8),i=e*3/4,s=[],r=[],o=new Map;function a(l,h,u){let f=Math.abs(l)<1e-6,p=h+":"+u.toFixed(5);if(f&&o.has(p))return o.get(p);let x=s.length/3;return s.push(f?0:l,h,u),f&&o.set(p,x),x}let c=a(0,.153,0);for(let l of ce){let h=function(p,x,m){l>0?r.push(p,x,m):r.push(p,m,x)},u=function(p,x,m){for(let g=0;g<m;g++){let T=(g+1)%e;h(p[g],p[T],x[g]),h(x[g],p[T],x[T])}},f;for(let[p,x,m]of[[-1.109,.166,.161],[-.991,.206,.216],[-.842,.219,.227],[-.553,.249,.25],[-.318,.268,.267]]){let g=Array.from({length:e},(T,b)=>{let M=b/e*Math.PI*2-Math.PI/4;return a(l*(.284+x*Math.sin(M)),p,m*Math.cos(M))});if(f)u(f,g,e);else for(let T=1;T<e-1;T++)h(g[0],g[T+1],g[T]);f=g}for(let[p,x,m]of[[-.178,.542,.265],[-.078,.543,.272],[.065,.516,.284],[.153,.458,.267]]){let g=p===-.178,T=[];for(let b=0;b<=i;b++){let M=b/i*Math.PI,A=Math.sign(Math.cos(M))*Math.abs(Math.cos(M))**.69;T.push(a(l*x*Math.sin(M),p,A*m*(g?1-.23*Math.abs(A)**14:1)))}if(g)for(let b=1;b<e-i;b++){let M=b/(e-i);T.push(a(0,p-.086*Math.sin(M*Math.PI),m*.77*(2*M-1)))}u(f,T,g?e:i),f=T}for(let p=0;p<i;p++)h(c,f[p],f[p+1])}let d=new ae;d.setAttribute("position",new zt(s,3)),d.setIndex(r),d.computeVertexNormals(),n.put("hip",d,t,0,0,0,null,(l,h)=>{let u=Math.sign(l)||1;return h<-.8?["thigh"+u,"shin"+u,Ln(-h,.894,1.186)]:["hip","thigh"+u,Ln(-h,.018,.311)*Math.max(Ln(-h,.264,.318),Ln(Math.abs(l),0,.149))]})}function Qm(n,[,t,,e],i,s){let{module:r,band:o,patch:a,ball:c}=n;r("Cargo_Pants"),ZM(n,s);for(let d of ce){let l="thigh"+d,h="shin"+d,u=je(d);r("Cargo_Pants"),o(h,s,[[-.71,.143],[-.665,.158],[-.63,.186],[-.578,.238],[-.485,.277],[-.402,.273],[-.181,.229],[-.078,.213],[.014,.184],[.086,.14]],.87,16,[l,f=>Ln(f,-.12,.113)]),o(h,"#625071",[[-.89,.152],[-.684,.177],[-.607,.17]],.94,12),i(7)&&(r("Cargo_Pocket_"+u),a(l,s,d*.226,-.666,.008,.157,.349,.32,.063,[0,.184*d,0]),a(l,t,d*.274,-.563,.018,.091,.142,.329,.044,[0,.184*d,0]),r("KneePad_"+u,2),o(h,"#493d50",[[-.102,.23,.235],[-.084,.239,.246],[.048,.242,.247],[.065,.231,.237]],.89,n.lite?22:14),c(h,e,0,-.004,.209,.169,.239,.074,null,14,10),c(h,"#e5d5c7",0,-.003,.246,.162,.231,.096,null,16,12)),JM(n,d,i(8),t,e)}}function JM(n,t,e,i,s){let{module:r,band:o,patch:a,lite:c}=n,d=je(t),l="foot"+t,h="shin"+t,u=e?fa:i,f=e?"#e97d5a":Tn,p=[h,m=>Ln(m,.009,.267)],x=["Toe_"+d,(m,g)=>Ln(g,.211,.407)];r("Boot_"+d,2),o(l,i,[[-.103,.173,.203],[.033,.188,.19],[.194,.207,.214],[.448,.208,.209],[.52,.176,.183]],.86,16,p),o(l,u,[[.322,.211,.212],[.372,.226,.229],[.486,.238,.241],[.531,.224,.227],[.547,.173,.176]],.86,16,p),o(l,u,[[-.188,.241,.461,.166],[-.128,.261,.474,.169],[-.049,.254,.461,.168],[.018,.239,.432,.162],[.062,.219,.381,.141],[.094,.196,.282,.079],[.111,.181,.231,.039]],.79,20,x),e&&(a(l,i,0,.298,.188,.208,.443,.114,.052,[.103,0,0],p),o(l,i,[[.204,.213,.222],[.218,.232,.239],[.322,.235,.245],[.34,.222,.23]],.8,16,p),a(l,s,0,.275,.203,.394,.146,.126,.043,null,p),a(l,s,t*.222,.273,.093,.071,.163,.194,.032,null,p),a(l,s,0,.091,.337,.36,.105,.144,.035,[.416,0,0],x),a(l,Ge,t*(c?.213:.249),-.043,-.008,.03,.044,.18,.014,[.028,.212*t,0]),c||a(l,i,0,-.071,-.289,.194,.152,.072,.031)),r("Outsole_"+d),o(l,f,[[-.257,.261,.472,.165],[-.221,.272,.485,.165],[-.163,.267,.484,.165],[-.137,.257,.473,.165]],.72,20,x);for(let[m,g,T]of[[-.184,.409,.203],[.044,.502,.19],[.274,.514,.194],[.501,.426,.189]])a(l,f,0,-.26,m,g,.084,T,.021,null,x)}var ms=[["#e9d9ca","#9376ac","#e47c5a","#f2b744"],["#58c5db","#33749b","#abedea","#ff916c"],["#9c83e7","#635290","#d8c0ff","#ffd97e"],["#f6bc4e","#cc7138","#ffe199","#6cdbdf"]],gs=["#edaf90","#b97453","#754337","#ffd2ac"],pa=[["#523461","#6e4a85","#9f70c1"],["#222741","#353958","#534c77"],["#b16836","#f69649","#ffd073"]],KM="#51465d",t0="#78618d";function jM(n,t){let e=n.bones,i=[],s=(r,o,a,c,d,l,h)=>{let u=new Xt(o,new Fe({color:a,transparent:!0,opacity:h,roughness:.29,depthWrite:!1}));return u.position.set(c,d,l),r===e.head&&(u.scale.setScalar(Ke),u.position.multiplyScalar(Ke)),r.add(u),i.push(u),u};if(t(0)&&s(e.head,_n(.937,1.014,.911,22,16),"#b4eefe",0,.111,-.014,.235),t(2)&&s(e.head,_n(.561,.167,.254,18,8),"#45e0ff",0,-.039,.331,.345),t(11)){let r=s(e.root,new He(1.32,.022,5,46),"#ffe5a7",0,.155,0,.94);r.rotation.x=1.57;for(let o=0;o<5;o++)s(r,new ln(.101),Ge,1.32*Math.sin(o*1.2566),1.32*Math.cos(o*1.2566),0,.98);n.aura=r}return()=>i.forEach(r=>{r.geometry.dispose(),r.material.dispose()})}function QM(n){n.module("tablet");let t=(e,i,s,r,o,a,c)=>n.patch("chest",e,0,.405+o*Math.cos(.65)-a*Math.sin(.65),.921+o*Math.sin(.65)+a*Math.cos(.65),i,s,r,c,[.65,0,0]);t("#6c567b",1.215,.797,.129,0,0,.057),t("#efdfce",1.189,.763,.082,0,.039,.039),t("#615077",1.14,.713,.02,0,-.064,.009),t("#83cbda",1.048,.612,.014,0,-.077,.005),t("#ae8bb1",.264,.23,.019,0,.084,.009),t(Ge,.17,.055,.021,0,.098,.005)}var io=new Map;function yd({suit:n=0,skin:t=0,hairId:e=0,haircut:i=0,faceId:s=0,lite:r=!1,lod:o=r?2:0,gear:a=cl,holding:c=!1,backpack:d=!0,studio:l=!1}={}){let h=v=>a.includes(v),u=l&&o===0&&i>=ca,f=Em(),p=[n,t,e,i,s,o,c,d,u,...a].join(".");if(!io.has(p)){let v=Hm(f,o);km(v,gs[t],s),qm(v,pa[e],ms[n][3],h,i,gs[t],u);let E=h(4)?ms[n]:[t0,KM,ms[n][2],ms[n][3]];if(Jm(v,gs[t],E,h,d),Km(v,E[3]),jm(v,gs[t],E,h),Qm(v,E,h,[t0,"#316784","#695494","#a8583d"][n]),c?QM(v):Rm(v,h),io.set(p,v.finish()),io.size>12){for(let[R,S]of io)if(!S.userData.users&&R!==p){S.dispose(),io.delete(R);break}}}let x=io.get(p);x.userData.users=(x.userData.users||0)+1;let m=Vm(),g=new Sc(x,m);g.add(f.root);let T=new wc(f.bones);g.bind(T),g.frustumCulled=!1,g.castShadow=!0;let b=new Re;b.add(g);let M={mode:Ks({gear:a}),group:b,mesh:g,bones:f.byName,triangles:x.index.count/3,expression(v){let E=v==="blink"||v==="down";for(let R of ce){let S=je(R),w=f.byName["Gaze_"+S];w.scale.y=E?.05:1;let P=f.byName["Brow_"+S];P.rotation.z=R*(v==="focus"?.32:v==="down"?-.22:0)}f.byName.Smile.rotation.z=v==="down"?Math.PI:0},dispose(){M.trace?.material.dispose(),M.reader?.dispose(),M.camp?.removeFromParent(),b.removeFromParent(),x.userData.users--,A(),T.dispose(),m.dispose()}},A=jM(M,h);return dl(M,"idle",0,1),M}var Oi=qt.lerp,ps=Math.sin;function tb(n,t,e,i){let s=(d,l)=>qt.smoothstep(n,d,l),r=s(0,.39)-s(.68,1),o=s(.14,.52)-s(.57,.87),a=s(.46,.58)-s(.84,1),c=.91*r+.3*o;return e.hip.position.y=Oi(e.hip.position.y,Bi-.002-1.36*r-.28*o,i),e.hip.position.z=Oi(e.hip.position.z,-.31*r+.13*o,i),t("hip"),t("chest",c,.19*r,.16*o),t("head",-.44*r,-.23*r,-.1*o),t("arm-1",-.98*r-.48*o,0,-.25+.14*o),t("elbow-1",-.18-.69*r+.69*o-.46*a*(1-o),.11,.08),t("hand-1",-.08*o,-.16,.22*o),t("grip-1",0,0,.09+.91*a),t("arm1",-.29*r,0,.25+.51*r),t("elbow1",-.18-.8*r,-.32*r,-.38*r),t("hand1",.21*r,.14,-.21*r),t("grip1",0,0,-.09-.26*r),r}function dl(n,t,e,i,s=0){if(n.aura&&(n.aura.rotation.z=e),t==="a"){n.mesh.skeleton.pose(),n.expression("smile");return}let r=t==="gather",o=t==="attack"&&n.mode==="punch"&&n.punchStep!=null,a=r||o||t==="attack"&&!!Hn[n.mode],c=n.bones,d=a?qt.smoothstep(s,0,.12):1-Math.exp(-i*17);function l(st,Mt=0,y=0,_=0){let C=c[st].rotation;C.set(Oi(C.x,Mt,d),Oi(C.y,y,d),Oi(C.z,_,d))}let h=t==="sit",u=t==="death",f=t==="hit",p=t==="cast",x=t==="attack",m=t==="run",g=t==="walk",T=m||g,b=t==="tablet",M=e*(m?11.3:7.6),A=Math.sin(M),v=ps(e*2.55),E=Math.sin(Math.PI*Math.min(s*1.29,1))**2,R=x?E:0,S=p?Math.sin(Math.PI*s):0,w=u?qt.smoothstep(s,0,.87):0,P=M/(2*Math.PI)%1,N=m?.34:.5,U=(m?4.72:2.54)*2*Math.PI/(m?11.3:7.6)/.515,O=(m?.177:.191)*Math.cos((P-N*.5)*2*Math.PI)**2,z=1.52*w,V=z-.27*w,J=jr*Math.cos(z)+(Qs+ll)*Math.cos(V)+.318*ps(V),H=h?.304:u?J:T?Bi-.31+O:Bi-.002,ht=a?r?tb(s,l,c,d):o?Lm(n.punchStep,s,l,c,d):n.mode==="scan"?Pm(s,l,c,d):Im(n.mode,s,l,c,d):0,pt=ht*(r?.35:o?n.punchStep?.36:.57:n.mode==="scan"?.32:1);a||(c.hip.position.y=Oi(c.hip.position.y,H,d),l("hip",-z,T?A*.108:0,0),l("chest",h?.115:f?-.39:T?m?.245:.114:.022+v*.016+R*.228,T?-A*.24:f?.145:R*.95-S*.36,f?.14:0),l("head",b?.441:h?-.135:f?-.218:T?-.117:-.041-(n.tilt??0)+v*.025+w*.28,R*-.66+(T?.095*A:ps(e*.89)*.083),T?0:ps(e*1.1)*.041)),c.head.position.y=Oi(c.head.position.y,dd+v*.01,d);for(let st of ce){let Mt=(P+(st<0?.5:0))%1,y=Math.max(0,(Mt-N)/(1-N)),_=ps(Math.PI*y)**2,C=a?(st<0?pt:0)-c.hip.position.z:U*N*(y?-.5*Math.cos(Math.PI*y):.5-Mt/N),L=a&&st<0?.16*ps(Math.PI*ht):0,k=a?c.hip.position.y-ll-L:H-ll-_*(m?.625:.285),W=Math.acos(qt.clamp((k*k+C*C-jr**2-Qs**2)/(2*jr*Qs),-1,1)),q=-Math.atan2(C,k)-Math.atan2(Qs*ps(W),jr+Qs*Math.cos(W));if(a){l("thigh"+st,q,0,st*(.03+.08*pt)),l("shin"+st,W),l("foot"+st,-q-W,st*.115);continue}let it=C/(U*N*.5),rt=st<0?R:0;if(l("thigh"+st,h?-1.91:u?0:T?q:-.039-R*.29*st,0,st*(h?.2:.03)),l("shin"+st,h?.49:u?.27*w:T?W:.074+R*.225),l("foot"+st,h?.47:u?0:T?-q-W+_*(m?.42:.21):-.035,st*(h?.239:.115),h?0:-st*.03),b){l("arm"+st,-.351,0,st*.201),l("elbow"+st,-1.29,-st*.173,-st*.044),l("hand"+st,-.143,st*.37,0),l("grip"+st);continue}let dt=T?it*(m?.84:.529):.018+v*.014;l("arm"+st,h?-.75:f?.39:dt-rt*1.72-S*1.95,rt*-.38,st*(h?.12:.252+v*.015+S*.68+w*.74+R*.167)),l("elbow"+st,h?-.78:T?m?-.82:-.32:-.173-R*.29-S*.28,st*(h?.48:.053),-st*.066),l("hand"+st,0,st*(T?.12:.14),0),l("grip"+st,0,0,-st*(n.reader&&st<0?.83:x?1.02:m?.61:p?-.19:.09))}!x&&!r?c.hip.position.z=Oi(c.hip.position.z,0,d):a||Dm(s,l,c,d);for(let st of ce){l("BeltMount_"+je(st),Math.min(0,c["thigh"+st].rotation.x+.05)*.84);let Mt=c["Gaze_"+je(st)];Mt.rotation.y=Oi(Mt.rotation.y,T?0:.043*ps(e*1.63),d);let y=r?st<0?c["grip-1"].rotation.z*.29:.05:x||m||n.reader&&st<0?.23:.046;for(let _ of tr)l(_+"_"+je(st)+"_Tip",0,0,-st*y)}n.expression(u?"down":x||p||f||r?"focus":e%4.31>4.16?"blink":"smile")}function xs(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ae,d=0;for(let l=0;l<n.length;++l){let h=n[l],u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(d,f,l),d+=f}}if(e){let l=0,h=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+l);l+=n[u].attributes.position.count}c.setIndex(h)}for(let l in r){let h=e0(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,h)}for(let l in o){let h=o[l][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let u=0;u<h;++u){let f=[];for(let x=0;x<o[l].length;++x)f.push(o[l][x][u]);let p=e0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(p)}}return c}function e0(n){let t,e,i,s=-1,r=0;for(let d=0;d<n.length;++d){let l=n[d];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new Xe(o,e,i),c=0;for(let d=0;d<n.length;++d){let l=n[d];if(l.isInterleavedBufferAttribute){let h=c/e;for(let u=0,f=l.count;u<f;u++)for(let p=0;p<e;p++){let x=l.getComponent(u,p);a.setComponent(u+h,p,x)}}else o.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}function eb(){let n=new Re,t=new Map,e=[],i=n,s=zn(452),r="#544b6b",o="#f1b26e",a="#98f4ed",c=(u,f,p,x,m)=>d(new Lc(x,1),m,u,f,p);function d(u,f,p,x,m,g=!1){t.has(f)||t.set(f,g?new Me({color:f}):new Fe({color:f}));let T=new Xt(u,t.get(f));return T.position.set(p,x,m),T.castShadow=T.receiveShadow=!0,i.add(T),T}let l=(u,f,p,x,m,g,T=x)=>d(new qe(T,x,m,24),g,u,f,p);d(new ve(100,.4,90),"#639598",0,-.3,88),d(new ve(30,.2,27),"#887f8d",0,-.1,88);for(let u=-7;u<=7;u++)for(let f=-6;f<=6;f++){let p=u*2,x=88+f*2,g=Math.abs(p)<3||Math.abs(x-88)<3?["#d9bda1","#d6b7a9","#ceb3a2"]:["#af99a2","#ae9ca2","#b9a3a4"];d(new ve(1.97,.024,1.97),g[Math.floor(s()*3)],p,0,x),u%2===0&&f%2===0&&l(p,.018,x,.15,.01,o)}for(let u of[-1,1]){let f=88+u*12.83;d(new ve(28,.46,.65),r,0,.2,f),d(new ve(28,.11,.68),o,0,.44,f);for(let p=-5;p<=5;p++){let x=p*2.56;p&&(l(x,1.1,f,.14,1.5,r),h(x,1.97,f,.26));for(let m=0;m<3;m++){let g=s()*3+1.5;c(x+s()*2,g*.23,f+u*(2+m),g*.75,["#5c637e","#747098","#4c6e82"][m])}}}function h(u,f,p,x){d(new Hs(x,12,8),"#ffdb88",u,f,p,!0),l(u,f-x,p,x*.82,.14,o),l(u,f+x,p,x*.56,.1,r)}for(let u of[-1,1])for(let f of[-10,-4,4,10]){let p=u*4.32,x=88+f;l(p,.15,x,.84,.29,r),l(p,.33,x,.76,.16,o),l(p,.5,x,.68,.25,"#c38773",.78);for(let m=0;m<7;m++){let g=p+Math.cos(m*2.2)*.54,T=x+Math.sin(m*2.2)*.54;c(g,.69,T,.39,m%2?"#629389":"#54928f"),c(g,.92,T,.15,m%2?"#ffa386":"#efc68b")}l(p,1.39,x,.095,2.45,r),h(p,2.72,x,.36)}for(let u=0;u<16;u++){let f=u*Math.PI/8;for(let p of[2.4,4.7])d(new ve(.29,.018,.29),u%2?o:r,Math.sin(f)*p,.023,88+Math.cos(f)*p).rotation.y=f+Math.PI/4}for(let u of[-1,1]){d(new ve(.096,.02,25),"#f1d3a5",u*2,.013,88),d(new ve(28,.02,.096),"#f1d3a5",0,.013,88+u*2);for(let f=-2;f<=2;f++){let p=u*13.8,x=88+f*5.4;l(p,.95,x,.23,2,"#534b6b"),d(new Hs(.46,12,8),"#ffdb88",p,2,x,!0)}}for(let u of[3.6,4,5.4])d(new Pi(u-.12,u,48),"#f1d3a5",0,.02,88).rotation.x=-Math.PI/2;for(let[u,[f,p]]of jo.entries()){i=new Re,n.add(i),e.push({x:f,z:p,batch:i});let x=["#eb8265","#50849d","#876ca9"][u%3];l(f,.2,p,2.38,.4,"#514465"),l(f,1.44,p,2,2.68,"#f4d6ae"),l(f,1.86,p,2.04,.8,"#414461"),l(f,2.35,p,2.1,.14,"#ffac56"),l(f,3.2,p,2.49,1.45,x,.98),l(f,4.05,p,.82,.35,"#63516c"),l(f,4.24,p,.65,.09,o),c(f,4.29,p,.44,a);for(let g of[.41,1.44,2.28,2.54])l(f,g,p,g>2?2.46:2.12,.075,g===2.54?o:r);for(let g=0;g<12;g++){let T=g*Math.PI/6;d(new ve(.11,2.1,.12),"#f8d7b1",f+2.07*Math.sin(T),1.37,p+2.07*Math.cos(T)).rotation.y=T,c(f+2.49*Math.sin(T),2.52,p+2.49*Math.cos(T),.09,o)}for(let g=0;g<8;g++){let T=Math.PI*g/4;d(new ve(.84,.51,.11),"#91e4fa",f+2.02*Math.sin(T),1.84,p+2.02*Math.cos(T),!0).rotation.y=T}let m=Math.atan2(-f,88-p);for(let g of[-1,1]){let T=f+2.29*Math.sin(m)+g*.31*Math.cos(m),b=p+2.29*Math.cos(m)-g*.31*Math.sin(m);d(new ve(.37,.43,.1),a,T,1.37,b,!0).rotation.y=m,d(new ve(.07,.33,.14),o,T,.86,b).rotation.y=m}d(new ve(1.94,.21,.96),o,f+2.22*Math.sin(m),2.17,p+2.22*Math.cos(m)).rotation.y=m;for(let[g,T,b,M]of[[2,1.35,2,"#55445e"],[2.09,1.07,1.83,x],[2.2,1.8,.23,"#e7cdac"]])d(new ve(T,b,.28),M,f+g*Math.sin(m),b/2,p+g*Math.cos(m)).rotation.y=m}for(let u of[n,...e.map(f=>f.batch)]){let f=new Map;for(let p of[...u.children]){if(!p.isMesh)continue;p.updateMatrix();let x=p.geometry.applyMatrix4(p.matrix);f.has(p.material)||f.set(p.material,[]),f.get(p.material).push(x.index?x.toNonIndexed():x),p.removeFromParent()}for(let[p,x]of f){let m=new Xt(xs(x),p);m.receiveShadow=m.castShadow=!0,u.add(m);for(let g of x)g.dispose()}}return n.userData.districts=e,n}function n0(n,t){let e=n.children.find(E=>E.isHemisphereLight),i=eb(),s=new Re,r=[];n.add(i,s);for(let[E,R,S]of[[1.5,.15,4801383],[1.34,.053,15715986],[1.16,.06,8519671]]){let w=new Xt(new He(E,R,8,60),new Me({color:S}));w.position.y=1.35,s.add(w),r.push(w)}for(let E of[-1,1]){let R=new Xt(new qe(.18,.27,1.45,8),new Fe({color:5982828}));R.position.set(1.61*E,.74,0);let S=new Xt(new ln(.32),new Me({color:16764800}));S.scale.y=1.77,S.position.set(E*1.61,1.91,0),s.add(R,S)}let o=new Xt(new $e(4,4),new Me({color:6881279,map:qs(),transparent:!0,depthWrite:!1,side:Ve,blending:gn}));o.position.y=1.35,s.add(o);for(let E of s.children)E.material.transparent=!0;let a=zn(213),c=Array.from({length:520},()=>[a(),a(),a(),a()]);function d(E,R,S,w=!1){let P=new ae,N=new Xe(new Float32Array(E*(w?6:3)),3);P.setAttribute("position",N);let U={color:R,transparent:!0,depthWrite:!1,fog:!1},O=w?new Ec(P,new Go(U)):new zr(P,new Os({...U,size:S,map:qs(),blending:gn}));return O.frustumCulled=!1,n.add(O),{obj:O,pos:N,n:E}}let l=d(280,16770711,Gp),h=d(520,15661823,7),u=d(48,12450303,1,!0),f=d(450,10346495,1,!0),p=new Et(8618153),x=new Et(4344191),m=new Et(16768969),g=new Et(9218047),T=new Fc(16769453,0,5.9,2),b=new Xt(new $e(7.6,7.6),new Me({map:qs(),color:16766113,transparent:!0,depthWrite:!1,blending:gn}));b.rotation.x=-Math.PI/2,n.add(T,b);let M,A=new B;function v(E,R,S){let w=R.dead?0:E;A.set(R.x+.56*Math.sin(R.yaw),4.08,R.z+.56*Math.cos(R.yaw)),T.position.lerp(A,T.position.distanceToSquared(A)>9?1:1-Math.exp(-S*14)),T.intensity=w*5.1,b.position.set(T.position.x,.045,T.position.z),b.visible=w>.001,b.material.opacity=.22*w}return(E,R,S,w,P)=>{let{night:N,weather:U}=R,O=N?1:0;if(M=qt.lerp(M??O,O,1-Math.exp(-w*.8)),t.color.lerpColors(m,g,M),t.intensity=(U==="rain"?1.37:1.77)-M*.68,e.intensity=1.47-M*.7,v(M,E,w),n.fog.color.lerpColors(p,x,M),i.visible=!!E.area,E.area)for(let{x:Mt,z:y,batch:_}of i.userData.districts){let C=Mt-E.x,L=y-E.z,k=Math.sin(P.yaw),W=Math.cos(P.yaw);_.visible=!(C*k+L*W>.25&&C*k+L*W<8&&Math.abs(C*W-L*k)<2.82)}let z=Mn[E.area];s.position.set(z.x,.06,z.z),s.rotation.y=P.yaw,r[2].scale.setScalar(.95+.048*Math.sin(S*3));let V=z.x-E.x,J=z.z-E.z,H=V*Math.sin(P.yaw)+J*Math.cos(P.yaw),ht=V*Math.cos(P.yaw)-J*Math.sin(P.yaw),pt=H>0&&H<5&&Math.abs(ht)<1.9?.34:1;for(let Mt of s.children)Mt.material.opacity=pt;o.material.opacity*=.72+.2*Math.cos(S*2);let st=Math.max(0,Math.sin(S*.64))**3*(U==="wind"?1:.38);for(let[Mt,y]of[[l,N],[h,U==="snow"],[f,U==="rain"],[u,st>.02]]){let{obj:_,pos:C,n:L}=Mt;if(_.visible=P.weather&&y,!_.visible)continue;_.material.opacity=Mt===u?.49*st:Mt===f?.54:Mt===h?.83:.91,_.position.set(E.x,0,E.z);let k=32/P.zoom,W=P.quality==="low"?Math.ceil(L*.55):L;_.geometry.setDrawRange(0,W*(_.isLineSegments?2:1));for(let q=0;q<W;q++){let[it,rt,dt,gt]=c[q],G=(it-.5)*k,St=(rt-.5)*k;if(Mt===u){let xt=((it+S*.32)%1-.5)*k,ct=.5+3*dt+.22*Math.sin(S*4+gt*7);C.setXYZ(2*q,xt,ct,St),C.setXYZ(2*q+1,xt+.5+gt*1.5,ct+.08*Math.sin(S*4+gt*7),St-.15)}else if(Mt===f){let xt=10-(dt+S*(.89+gt*.18))%1*10;C.setXYZ(2*q,G-.18*xt,xt,St),C.setXYZ(2*q+1,G-.18*xt-.062,xt+.35,St)}else Mt===h?C.setXYZ(q,G+Math.sin(S+gt*12)*.62+st,9-(dt+S*(.14+gt*.055))%1*9,St):C.setXYZ(q,G+Math.cos(S*.68+gt*13),.42+4*((dt+S*.072)%1),St+Math.sin(S*.35+gt*12))}C.needsUpdate=!0}}}var vd=new Map;function pl(n,t){if(!vd.has(n)){let i=function(o,a,c,d,l,h=0,u=0,f=0){o.rotateZ(h).rotateX(f).rotateY(u).translate(c,d,l),Ye(o,a),e.push(o.index?o.toNonIndexed():o)},e=[];t((o,a,c,d,l,h,u,...f)=>i(_n(l,h,u,10,7),o,a,c,d,...f),i);let r=xs(e);vd.set(n,r),e.forEach(o=>o.dispose())}return new Xt(vd.get(n),new Fe({roughness:.83,vertexColors:!0}))}var _d="#313457",fl="#fffaeb",i0="#63f6ff",Md="#ffbe39";function s0(){return pl("bot",(n,t)=>{n(fl,0,0,0,.335,.292,.282),n(_d,0,-.011,.123,.296,.231,.218),n("#2e4660",0,0,.161,.276,.197,.199),n(Md,0,-.258,0,.145,.068,.154),n(i0,0,-.301,.006,.096,.056,.113);for(let e of[-1,1])n(i0,e*.102,.014,.351,.031,.073,.014,0,.18*e),n(Md,e*.301,.023,.024,.086,.15,.128),n(_d,e*.34,.041,.046,.063,.089,.071),n(fl,e*.399,.163,-.004,.068,.176,.078,-.59*e);n(_d,0,.289,0,.029,.113,.029),n(Md,0,.418,0,.065,.066,.066)})}var nb=[["#aa8bc6","#f3dac4","#e98873"],["#d48b9e","#ead4be","#ffbc81"],["#cd695e","#ffe1c5","#ef985d"],["#69a289","#ecdfbb","#e7c76b"],["#9781c0","#e4cfbf","#a7dfdb"],["#d97977","#f3d5ab","#fff0a7"],["#666988","#a1a2ba","#ffc379"],["#597eb3","#d2e2ea","#ffd589"],["#856baf","#edcfbf","#b49adc"],["#6655a1","#aa93d8","#f6c18a"],["#478d96","#95ceb8","#e3c074"],["#954e91","#b781b3","#efb477"]];function ib(n,t,e,i){let s=[],r=[2,2,4,4,7,5,4,2,2,4,6,5][n],o=r>4;for(let a=0;a<r;a++){let c=a%2?1:-1,d=a>1?1:-1,l=2*Math.PI*a/r,h=n===8?.48:o?.43:.39,u=o?.37*Math.sin(l):c*(n===8?.35:.258),f=o?.34*Math.cos(l):r===4?.286*d:0,p=n===8?.266:r===2?.18:n===9?.103:o?.115:.141,x=pl("leg"+n+"-"+t,(m,g)=>{m(i,0,-h*.38,0,p*.87,h*.66,p*.88),m(e,0,-h+p*.68,.045,p,p*.68,p*1.26),m(i,0,-h+p*.56,p*1.02,p*.77,p*.44,p*.56)});x.position.set(u,h,f),x.userData={hip:h,z:f,phase:o?a*2.51:c*d>0?0:Math.PI},x.castShadow=!0,s.push(x)}return s}function r0(n,t,e,i,s){let{body:r,legs:o,group:a}=n,c=t.yaw-a.rotation.y;a.rotation.y+=Math.atan2(Math.sin(c),Math.cos(c))*(1-Math.exp(-e*11)),n.phase+=Math.min(.3,s)*8/a.scale.x,n.motion=qt.lerp(n.motion,t.walking?1:0,1-Math.exp(-e*13));let d=n.motion*Math.sin(n.phase),l=Math.sin(i*2.6+t.id),h=t.hp?0:qt.clamp((t.respawn-t.dead)/.45,0,1),u=(t.elite?1.32:.956)*(1-.3*h);for(let p of a.children)p===n.shadow?p.material.opacity=n.shadowOpacity*(1-h*h):(p.material.transparent=h>0,p.material.opacity=1-h*h);a.scale.setScalar(u);let f=t.hit>0?11879989:0;r.material.emissive.setHex(f),r.position.y=.043+.016*l+.038*Math.abs(d),r.rotation.z=d*.081,r.rotation.x=t.cool>1.37?.27:.022*l+.042*Math.abs(d),r.scale.y=1+l*.016-(t.hit>0?.11:0);for(let p of o){let{hip:x,z:m,phase:g}=p.userData,T=n.phase+g,b=Math.max(0,Math.cos(T))*n.motion;p.position.y=x+b*.112,p.position.z=m+Math.sin(T)*.099*n.motion,p.rotation.x=-Math.sin(T)*.31*n.motion,p.material.emissive.setHex(f)}}function o0(n,t=0){let[e,i,s]=nb[n],r=t?new Et(e).multiplyScalar(.46):e,o=t?new Et(i).lerp(new Et("#947cba"),.44):i,a=t?"#ffbd56":s,c=pl("mob"+n+"-"+t,(u,f)=>{let p="#37283e",x=(A,v,E,R,S,w,P=0)=>f(new ln(1).scale(R,S,R),w,A,v,E,P,.58),m=(A,v,E)=>f(Di(v,E,7,1,7),A,0,0,0);function g(A,v,E,R,S,w,P=0){f(new He(R,S,7,28),w,A,v,E,P,0,1.39)}function T(A,v,E=.176){for(let R of[-1,1])u(p,R*E,A,v,.044,.086,.042,R*.031),u(t?a:fl,R*E-.009,A+.036,v+.036,.015,.021,.009);u(p,0,A-.044,v+.034,.044,.014,.018)}function b(A,v,E,R,S,w=a){let P=A+R,N=v+S;m(r,[[A,v,E],[A+R*.254,N-.111,E],[P,N,E]],[.072,.058,.053]),u(w,P,N,E,.114,.128,.118)}function M(A,v,E){let R=be([[-.128,.01],[-.128,.6],[-.071,.91],[.01,1],[.123,.94],[.28,.75],[.462,.49],[.54,.21],[.556,.001]],30),S=R.attributes.position;for(let w=0;w<S.count;w++){let P=S.getX(w),N=S.getZ(w);S.setY(w,S.getY(w)+Math.cos(5*Math.atan2(P,N))*.109*(P*P+N*N))}R.computeVertexNormals(),f(R.scale(v,v,v),E,0,A,0);for(let w=0;w<7;w++){let P=w*Math.PI*2/7+.32;u(o,v*.624*Math.sin(P),A+v*(.369+.031*Math.cos(5*P)),v*.624*Math.cos(P),.094,.051,.109,0,P,-.42)}}if(n===0||n===1){u(o,0,.61,0,.561,.541,.46),u(o,0,1.055,.024,.525,.44,.438);for(let A of[-1,1]){if(u(r,A*.557,.568,0,.159,.28,.17,A*.479),n===0)m(r,[[A*.242,1.329,0],[A*.589,1.137,0],[A*.802,1.114,0],[A*1.03,1.243,0]],[.142,.225,.186,.004]),u(o,A*.608,1.266,.143,.079,.057,.041,A*.18);else for(let v=0;v<2;v++)u(r,A*.552,.827+.25*v,-.141,.311,.147,.238,-A*.59);b(A*.11,1.37,-.013,A*.176,n===1?.502:.42)}if(n===0){u(r,0,1.307,-.042,.53,.252,.412),b(0,1.412,-.038,0,.517);for(let A of[-1,1])u(fl,A*.079,.965,.475,.027,.039,.024);u(a,0,.824,0,.604,.113,.519)}else M(1.31,.756,r);T(1.09,.434),m("#926856",[[-.435,.802,.291],[-.092,.636,.478],[.378,.424,.388]],[.043,.054,.057]),f(Te(.352,.295,.146,.063),"#c9926c",.341,.432,.408,-.32,.332),u(a,.348,.473,.493,.094,.066,.036)}else if(n===2||n===3)if(u(o,0,.522,-.05,.463,.389,.671),n===2){u(o,0,.984,.323,.531,.419,.449);for(let A of[-1,1]){m(o,[[A*.25,1.127,.297],[A*.55,1.277,.274],[A*.787,1.597,.197]],[.143,.182,.004]),u(r,.54*A,1.326,.392,.093,.211,.083,-A*.707);for(let v=0;v<2;v++)u(v?r:a,A*(.16+v*.165),.602+.134*v,-.66,.178,.206,.506,0,-.544*A,.547);u(r,A*.271,.608,.368,.117,.196,.092,-.45*A)}x(0,1.192,.722,.087,.121,r),x(0,1.367,.348,.14,.29,r),T(.981,.739,.237)}else{m(o,[[0,.543,.276],[0,.877,.357],[0,1.244,.491]],[.281,.216,.183]),u(o,0,1.241,.489,.338,.27,.349),T(1.269,.796,.124);for(let A=0;A<6;A++){let v=A*.95;u(A%2?r:a,.271*Math.cos(v),.898,-.173+.301*Math.sin(v),.157,.397,.187,-.864*Math.cos(v),0,-.56)}for(let A=-1;A<2;A++)u(r,A*.146,1.465,.383,.111,.126,.219,0,0,.29)}else if(n===4)u(o,0,.752,0,.475,.559,.433),M(1.032,.831,r),T(.741,.411,.171),u(a,0,1.456,0,.154,.079,.161);else if(n===5){u(o,0,.588,0,.423,.535,.369);for(let A=0;A<5;A++){let v=A*1.25664;u(r,.42*Math.sin(v),.813+.42*Math.cos(v),.186,.234,.464,.239,-v),u(o,.572*Math.sin(v),.813+.572*Math.cos(v),.378,.048,.084,.031,-v)}u(r,0,.813,.174,.54,.538,.304),u("#753d62",0,.813,.423,.273,.273,.098);for(let A=0;A<2;A++)u(a,0,.813,.532,.057,.181,.038,A*1.571)}else if(n===6){f(new zs(1).scale(.772,.542,.708),r,0,.603,0);for(let A of[-1,0,1])x(A*.397,1.081-Math.abs(A)*.179,-.044,.251,.518,a,-A*.623),f(new zs(.315),o,A*.567,.71,-.295);T(.589,.608,.201)}else if(n===7){u(r,0,.852,0,.556,.554,.556),u(o,0,.944,.124,.512,.451,.476),g(0,.598,0,.823,.069,a,.26),b(0,1.294,0,.06,.336);for(let A=-1;A<=1;A+=2)u(a,A*.763,.99+A*.493,.259,.086,.086,.086);T(.998,.576,.155)}else if(n===8){u(o,0,.691,0,.767,.66,.606);for(let A of[-1,1])u(r,A*.67,.593,0,.206,.473,.293,A*.448),u(o,A*.78,.329,.072,.206,.2,.262),m(r,[[A*.351,1.091,.036],[A*.623,1.248,.039],[A*.603,1.533,.021]],[.231,.181,.006]),u(a,A*.608,1.396,.038,.093,.099,.093),u(r,A*.428,.715,.45,.132,.141,.101);T(.885,.561,.177),u(r,0,1.281,-.016,.348,.19,.336)}else if(n===9){u(r,0,.682,0,.479,.425,.625),u(o,0,.786,.451,.364,.303,.208),u(r,0,.799,.632,.141,.146,.072),u(a,.028,.856,.704,.046,.046,.027);for(let A of[-1,1]){b(A*.11,1,.194,.188*A,.427);for(let v of[-1,1])u(r,A*.471,.818,.309*v,.221,.091,.481,A*.42,A*v*.891),u(a,A*.468,.87,.312*v,.149,.081,.386,A*.42,A*v*.891)}}else if(n===10){u(o,0,.56,0,.621,.492,.544);for(let A of[-1,1])b(.21*A,.904,0,.232*A,.456),u(r,.497*A,.753,.177,.16,.213,.105,-A*.57),u(a,.386*A,.577,.418,.085,.091,.049);T(.637,.519)}else{u(r,0,.894,0,.55,.575,.48),u(o,0,.843,.361,.388,.275,.201);for(let A=0;A<5;A++){let v=1.2566*A,E=Math.sin(v),R=Math.cos(v);u(r,E*.43,.594,R*.363,.181,.214,.186),u(a,E*.488,.582,R*.5,.05,.059,.053)}for(let A of[-1,1])m(r,[[A*.349,1.174,0],[A*.658,1.285,-.01],[A*.812,1.525,.065],[A*.834,1.733,.09]],[.219,.168,.092,.018]),u(a,A*.791,1.547,.059,.097,.114,.108);x(0,1.358,.284,.128,.279,a),T(.87,.534,.139)}if(t){g(0,.172,0,.794,.027,a);for(let A of[-1,1]){for(let v=0;v<3;v++)x((.452+v*.17)*A,.977-v*.143,-.348,.12,.48,a,-A*(.427+v*.302));x(A*.934,1.341,.196,.072,.154,"#fff3b9")}}}),d=ib(n,t,r,o);c.castShadow=!0;let l=new Re,h=Li(2.01,1.517);return l.add(c,...d,h),l.scale.setScalar(t?1.32:.956),{group:l,body:c,legs:d,shadow:h,shadowOpacity:h.material.opacity,phase:0,motion:0}}function a0(){let n=pl("ore",(t,e)=>{for(let i=-1;i<=1;i++){let s=i?1:1.52,r=be([[0,.145],[s*.179,.242],[s*.694,.215],[s,0]],5).toNonIndexed();r.computeVertexNormals(),e(r,["#47cacb","#54c7ff","#9c90ff"][i+1],i*.194,0,.09*i,-i*.355,.26),t("#8586ad",i*.318,.145,.069,.284,.221,.266)}});return n.castShadow=!0,n.add(Li(1.83,1.36)),n}var ii=.35,d0=.246;function sb(){let n=[];function t(a,c,d,l,h){n.push(Ye(a.index?a.toNonIndexed():a,c).translate(d,l,h))}let e="#806394",i="#43365e",s="#ffc152",r="#67faff",o=(a,c,d,l,h,u)=>t(new qe(a,a,c,16).rotateX(Math.PI/2),d,l,h,u);t(Te(.18,.58,.18,.05),e,0,-.025,0),t(Te(.2,.074,.196,.03),s,0,-.28,0),t(Te(.736,.45,.34,.09),"#ffebce",0,ii,0),t(Te(.425,.034,.151,.016),e,0,.573,0),t(Te(.414,.316,.045,.022),i,.068,ii,-.164),t(new He(.105,.012,5,20),r,.068,ii,-.19),o(.029,.012,r,.068,ii,-.191),o(.05,.026,s,-.222,.268,-.176);for(let a of[.392,.458])t(Te(.111,.034,.04,.014),e,-.222,a,-.161);o(.197,.079,e,0,ii,.166),o(.153,.036,i,0,ii,.212),o(.113,.028,r,0,ii,.232),o(.059,.009,"#f4ffff",0,ii,d0);for(let a of[-.363,.363])t(new qe(.104,.104,.051,12).rotateZ(Math.PI/2),e,a,ii,0);return xs(n)}var rb=sb(),ob=new Fe({vertexColors:!0,roughness:.62}),f0=new $e(2,2),p0={transparent:!0,depthWrite:!1,toneMapped:!1,blending:gn};function ab(){return new Xt(f0,new nn({...p0,side:Ve,vertexShader:`
      varying float across;
      void main(){
        across=position.x;
        vec3 axis=modelViewMatrix[2].xyz;
        vec2 side=normalize(vec2(-axis.y,axis.x)+vec2(.00001,0.));
        vec3 v=modelViewMatrix[3].xyz+axis*uv.y;
        v.xy+=side*across*.19*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*vec4(v,1.);
      }`,fragmentShader:`
      varying float across;
      void main(){
        float d=abs(across);
        vec3 light=vec3(.06,.72,1.)*exp(-4.*d*d)+vec3(.94,1.,1.)*(1.-smoothstep(.08,.23,d));
        gl_FragColor=vec4(light,1.-smoothstep(.7,1.,d));
      }`}))}function c0(){let n=new nn({...p0,uniforms:{phase:{value:0}},vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform float phase;
      void main(){
        float r=length(p), wave=sqrt(phase);
        float a=atan(p.y,p.x+.00001);
        float star=pow(max(0.,cos(8.*a)),12.)*(.74+.26*cos(4.*a));
        float rays=star*(1.-smoothstep(.08,.9,r));
        float ring=1.-smoothstep(.008,.046,abs(r-.17-.68*wave));
        float halo=exp(-5.*r);
        float core=exp(-13.*r*r);
        vec3 light=vec3(.12,.82,1.)*(halo*2.+ring*.72+rays)+vec3(1.,.98,.79)*(core+rays);
        gl_FragColor=vec4(light,(1.-phase)*(1.-smoothstep(.9,1.,r)));
      }`}),t=new Xt(f0,n);return t.renderOrder=4,t}var bd=new B,cb=new B,lb=new B(0,1,0),l0=new $t,hb=new $t,h0=new yn,u0=new yn,ub=new yn().setFromAxisAngle(new B(1,0,0),-Math.PI/2);function db(n,t,e,i){n.getWorldPosition(bd);let s=t.distanceTo(bd),r=Math.asin(Math.min(.95,(ii+.012)*i/s));l0.lookAt(t,bd,lb).multiply(hb.makeRotationX(r)),n.parent.getWorldQuaternion(h0),u0.setFromRotationMatrix(l0).multiply(ub).premultiply(h0.invert()),n.quaternion.slerp(u0,e)}function m0(n,t){let e=n.bones["hand-1"],i=new Xt(rb,ob);i.rotation.x=Math.PI/2,e.getObjectByName("Socket_Hand_R").add(i);let s=new Re,r=c0(),o=c0(),a=ab(),c=new B;s.add(r,a,o),s.visible=!1,t.add(s);function d(h,u,f,p){if(s.visible=n.group.visible&&!!u?.group.visible&&h>.08&&h<.98,!s.visible)return;let x=Hn.scan,m=!p,g=Math.max(0,h-x),T=1-qt.smoothstep(g,.135,.29),b=qt.smoothstep(h,.17,x)-qt.smoothstep(g,.27,.53);u.body.localToWorld(c.set(0,.84,0));let M=n.group.position.distanceTo(u.group.position);n.bones["arm-1"].rotation.x+=.44*b*(1-qt.smoothstep(M,1,2.6)),db(e,c,b,n.group.scale.x),r.visible=m||T>0,i.localToWorld(r.position.set(0,ii,d0)),r.quaternion.copy(f.quaternion),r.scale.setScalar(m?.24*qt.smoothstep(h,.08,x):.38*T),r.material.uniforms.phase.value=m?.24:1-T,a.visible=p&&T>0,o.visible=p,!m&&(a.position.copy(r.position),a.lookAt(c),a.scale.set(T,T,r.position.distanceTo(c)),o.position.copy(c).addScaledVector(cb.set(0,0,1).applyQuaternion(f.quaternion),1.02*u.group.scale.x),o.quaternion.copy(f.quaternion),o.scale.setScalar((.81+.43*Math.sqrt(g))*u.group.scale.x),o.material.uniforms.phase.value=g/(.98-x))}function l(){s.removeFromParent(),i.removeFromParent(),s.traverse(h=>h.material?.dispose())}return{device:i,source:r,shaft:a,burst:o,update:d,dispose:l}}var er=n=>60+24*(n-1),so=[17,18,19],Sd=[...so,...De,...ls],nr=["#ffffff","#92dcd7","#c8acf2","#faa9b5","#ffda88","#8aa5ce"],ma=["hpSkill","hpItem","spSkill","spItem"],g0=["\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E43\u0E0A\u0E49\u0E2A\u0E01\u0E34\u0E25\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E41\u0E25\u0E30\u0E43\u0E0A\u0E49\u0E2A\u0E01\u0E34\u0E25"];function wd(n){let t=Math.floor(n/1e3)%3600,e=t>=1800,i=["wind","clear","rain","wind","clear","snow"][Math.floor(t/300)%6];return{night:e,weather:i,remaining:1800-t%1800}}var gl=(n,t)=>!!n.nocturnal===t.night,x0=(n,t)=>gl(n,t)?1.1:.9,y0=(n,t)=>gl(n,t)?1.05:.95;function ml(n,t=Rt){if(n==="item")return[19];if(n==="hpItem")return[17];if(n==="spItem")return[18];let e=n==="hpSkill"?"hp":n==="spSkill"?"sp":n;return t.skills.filter(i=>i.role===e).map(i=>i.id)}function ga(n={},t=Rt){let e={mode:[0,1,2].includes(n.mode)?n.mode:2,all:n.all!==!1,counter:n.counter!==!1,pickup:n.pickup===!0,idle:n.idle===!0,storage:n.storage===!0,targets:[],recovery:{}};Array.isArray(n.targets)&&(e.targets=[...new Set(n.targets.filter(i=>Number.isInteger(i)&&t.monsters[i]))]);for(let i of["active","buff","item"]){let s=ml(i,t),r=n[i]??(i==="active"?[1,5]:[]);e[i]=Array.from({length:10},(o,a)=>s.includes(r[a])?r[a]:null)}for(let i of ma){let s=n.recovery?.[i],r=ml(i,t),o=Number.isInteger(s?.at)?Math.max(1,Math.min(100,s.at)):i.endsWith("Skill")?50:25;e.recovery[i]={id:s===void 0&&i.endsWith("Skill")?r[0]:r.includes(s?.id)?s.id:null,at:o}}return e}function Td(n,t,e){let i=n.config[t];for(let s=0;s<10;s++){let r=(n.cursor[t]+s)%10,o=i[r];if(o!==null&&e(o))return{index:r,id:o}}}var ro=[];function v0(n){let t=[];function e(h,u,f=0,p=0,x=0,m=0){h.rotateZ(m).translate(f,p,x),Ye(h,u),t.push(h.index?h.toNonIndexed():h)}let i="#473c62",s="#e97a4e",r="#ffc363",o=n?nr[n]:"#ffe3be",a=be([[0,1.48],[.17,1.51],[.71,1.392],[1.12,1.216],[1.53,.991],[1.947,.668],[2.12,.324],[2.14,.002]],16);e(a,o),e(be([[.02,1.51],[.13,1.544],[.42,1.497],[.51,1.452]],16),i),e(be([[.43,1.5],[.527,1.47]],16),s),e(be([[1.67,.92],[1.993,.68],[2.165,.328],[2.178,0]],16),"#e58159");for(let h=0;h<8;h++){let u=(h+.5)*Math.PI/4,f=new jn([[0,1.546],[.61,1.45],[1.19,1.21],[1.83,.78],[2.082,.282]].map(([p,x])=>new B(Math.sin(u)*x,p,Math.cos(u)*x)));e(new Dc(f,11,.034,6,!1),i),e(Te(.189,.165,.18),r,Math.sin(u)*1.54,.109,Math.cos(u)*1.54)}for(let[h,u,f]of[[.679,1.226,s],[.58,1.353,i],[.491,1.475,"#655171"]])e(Te(h*2,1.095,.32,.11),f,0,.644,u),e(new qe(h,h,.32,28).rotateX(1.571),f,0,1.052,u);e(Te(.067,1.324,.054),r,0,.792,1.654),e(Te(1.045,.128,.563),i,0,.096,1.73);for(let h of[-1,1])e(_n(.17,.322,.326),i,h*1.246,1.084,.03),e(_n(.12,.241,.244),"#83f3e2",h*1.329,1.084,.03),e(Te(.129,.237,.095),r,.342*h,1.096,1.652);e(Te(.741,.099,.151),i,0,2.177,0),e(_n(.131,.131,.131),r,0,2.315,0);let c=new Xt(xs(t),new Fe({vertexColors:!0,roughness:.86}));c.castShadow=!0;let d=new Re,l=new Xt(Te(.926,1.472,.052,.026),new Me({color:"#ffcd8a"}));return l.position.set(0,.896,1.699),d.add(c,Li(4.58,4.58,.51),l),d}function _0(n,t,e,i,s){var h,u;if(!n.camp&&!t.sit)return!1;n.camp||(n.camp=(ro[h=t.tent]??(ro[h]=v0(t.tent))).clone(),n.color=t.tent,e.add(n.camp),n.fold=0),n.color!==t.tent&&(n.color=t.tent,n.camp.children[0].geometry=(ro[u=t.tent]??(ro[u]=v0(t.tent))).children[0].geometry);let r=n.camp,o=n.mesh,a=n.fold=qt.clamp(n.fold+i*(t.sit?.765:-1.42),0,1),c=qt.smoothstep(a,.435,1),d=qt.smoothstep(a,0,.552);r.position.copy(n.group.position),r.position.x-=Math.sin(s)*1.41*(1-c),r.position.z-=Math.cos(s)*1.41*(1-c),r.rotation.y=s+.185,r.scale.setScalar(Math.max(.001,Math.sqrt(d))),r.scale.y=Math.max(.001,d);let l=qt.smoothstep(a,.28,.51)-qt.smoothstep(a,.81,1);return r.children[2].visible=l>.001,r.children[2].scale.x=l,o.position.set(Math.sin(s-t.yaw)*1.3,0,Math.cos(s-t.yaw)*1.3).multiplyScalar(Math.sin(c*Math.PI)),o.rotation.y=(s-t.yaw+Math.PI)%(Math.PI*2)*qt.smoothstep(a,.27,.53),o.scale.setScalar(1-.61*c),o.visible=c<.83,n.group.children[1].visible=c<.8,a||(r.removeFromParent(),n.camp=null),a>0}var si={neutral:{name:"\u0E44\u0E23\u0E49\u0E18\u0E32\u0E15\u0E38",color:"#e0e6ff"},fire:{name:"\u0E44\u0E1F",color:"#ff5738"},water:{name:"\u0E19\u0E49\u0E33",color:"#25c4ff"},wind:{name:"\u0E25\u0E21",color:"#38e8a5"},earth:{name:"\u0E14\u0E34\u0E19",color:"#ffb338"},spirit:{name:"\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13",color:"#f082f5"},dark:{name:"\u0E21\u0E37\u0E14",color:"#8355ed"},holy:{name:"\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C",color:"#fff275"}},fb={wind:{water:2,earth:.5},water:{fire:2,wind:.5},fire:{earth:2,water:.5},earth:{wind:2,fire:.5},spirit:{holy:2,neutral:2,dark:0},holy:{spirit:2,dark:2,neutral:0},dark:{holy:2,neutral:2,spirit:0},neutral:{dark:2,spirit:2,holy:0}},zi=(n,t)=>fb[n]?.[t]??1;function Ad(n,t,e){let i=zi(t,e);return i===0?0:Math.max(1,Math.round(n*i))}var Ed=8,M0=38,pb=.55,Vi=.022,mb=new Et("#ffffff"),b0=new Et("#ffd76a"),S0=Object.fromEntries(Object.entries(si).map(([n,t])=>[n,new Et(t.color)])),gb=`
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
`,xb=`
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
`;function w0(n){let t=new Bc;t.setIndex([0,1,2,0,2,3]),t.setAttribute("position",new zt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));function e(b,M){let A=new Fs(new Float32Array(Ed*M0*M),M);return t.setAttribute(b,A.setUsage(Xs)),A}let i=e("head",4),s=e("tail",3),r=e("spin",2),o=e("tint",3),a=new Xt(t,new nn({vertexShader:gb,fragmentShader:xb,transparent:!0,depthWrite:!1,toneMapped:!1}));a.visible=a.frustumCulled=!1,a.renderOrder=2,n.add(a);let c=new $e(2,2),d=Array.from({length:Ed},()=>{let b=new Xt(c,new nn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{tint:{value:new Et},progress:{value:0},radius:{value:1}},vertexShader:`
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
        }`}));return b.rotation.x=-Math.PI/2,b.visible=!1,n.add(b),b}),l=zn(928),h=[],u=new B,f=new B,p=new B,x=new B(1,0,0);function m(b,M){let A=S0[b.element]??S0.neutral,v=b.elite?1.25:1,E=[A,A,mb,b.elite?b0:A],R=[];for(let S=0;S<(b.elite?M0:22);S++){let w=l()*Math.PI*2,P=(18+l()*42)*v*Vi;R.push({dx:Math.cos(w)*P,dz:Math.sin(w)*P,up:(14+l()*34)*Vi,y:64*v*(.15+l()*.7)*Vi,x:(l()-.5)*16*v*Vi,size:(2.6+l()*3*v)*Vi,rotation:l()*Math.PI*2,speed:(l()-.5)*14,color:E[S%4],launch:.45+l()*.3,phase:l()*Math.PI*2,bend:(l()-.5)*90*Vi})}h.push({x:b.x,z:b.z,time:M,stars:R,flash:b.elite?b0:A,radius:(b.elite?70:44)*Vi}),h.length>Ed&&h.shift()}function g(b,M){let A=Math.sin(b*Math.PI);f.copy(p).lerp(u,b*b).addScaledVector(x,M*A),f.y+=A*28*Vi}function T(b,M,A,v,E){A&&(h.length=0);let R=0,S=0;h.length&&M.localToWorld(u.set(0,.62,0)),E&&x.setFromMatrixColumn(E.matrixWorld,0);for(let w=h.length-1;w>=0;w--){let P=h[w],N=b-P.time;if(N>=1.3){h.splice(w,1);continue}if(!(N<=0)){if(N>=.95){let U=d[S++],O=(N-.95)/.35;U.visible=!0;let z=U.material.uniforms;z.tint.value.copy(P.flash),z.progress.value=O,z.radius.value=P.radius/(P.radius+.07),U.position.set(v.x,(v.y??0)+.06,v.z),U.scale.setScalar(P.radius+.07)}for(let U of P.stars){let O=(N-U.launch)/pb;if(O>=1)continue;let z=1-(1-Math.min(1,N/U.launch))**3;p.set(P.x+z*U.dx,U.y+z*U.up,P.z+z*U.dz).addScaledVector(x,U.x+Math.sin(N*7+U.phase)*5*Vi*z),O<0?(i.setXYZW(R,p.x,p.y,p.z,U.size),r.setXY(R,U.rotation+U.speed*N,Math.min(1,N*12))):(g(Math.max(0,O-.12),U.bend),s.setXYZ(R,f.x,f.y,f.z),g(O,U.bend),i.setXYZW(R,f.x,f.y,f.z,U.size*(1-O*.55)),r.setXY(R,0,-1)),o.setXYZ(R,U.color.r,U.color.g,U.color.b),R++}}}for(;S<d.length;S++)d[S].visible=!1;t.instanceCount=R,a.visible=R>0,R&&(i.needsUpdate=s.needsUpdate=r.needsUpdate=o.needsUpdate=!0)}return{emit:m,update:T}}var T0=208;function A0(n){let t=new Bs(new ln(1),new Me({toneMapped:!1}),T0);t.instanceMatrix.setUsage(Xs),t.frustumCulled=!1,n.add(t);let e=w0(n),i=new we,s=new Et,r=zn(376),o=Array.from({length:121},()=>({x:-37+r()*74,t:r()*7,z:(r()-.5)*2.13})),a=[];function c(u,f){if(u.kind==="defeat")return e.emit(u,f);let p={level:16768097,heal:8912820,pulse:8844799,damage:16763755,hurt:16744804,loot:9694463,droid:u.tier>=3?16763228:8256722}[u.kind];p&&(a.push({...u,color:p,time:f}),a.length>5&&a.shift())}let d=0;function l(u,f,p,x,m,g,T,b){d>=T0||(i.position.set(u,f,p),i.scale.set(x,m,g),i.rotation.set(0,0,T),i.updateMatrix(),t.setMatrixAt(d,i.matrix),t.setColorAt(d++,s.setHex(b)))}function h(u,f,p,x,m=f,g){d=0,e.update(u,x,f.area,m,g);for(let T of o){let b=(T.x+37+u*.257)%74-37,M=Ae(b)+T.z;if(On.some(v=>Math.abs(b-v)<1.63)||Math.abs(f.x-b)>15||Math.abs(f.z-M)>14)continue;let A=Math.sin(u*1.91+T.t)**6;l(b,.024,M,.209*A,.013,.039,0,13631481)}for(let T of p)if(!(T.time||Math.abs(f.x-T.x)>12||Math.abs(f.z-T.z)>13))for(let b=0;b<5;b++){let M=u+b*2.72,A=(u*.44+b*.21)%1,v=.607+.121*Math.cos(M),E=.038*Math.sin(A*Math.PI);l(T.x+Math.cos(M)*v,.282+1.57*A,T.z+Math.sin(M)*v,E,E*1.91,E,.22,14941695)}for(let T=a.length-1;T>=0;T--){let b=a[T],M=b.kind==="damage"||b.kind==="hurt",A=(u-b.time)/(M?.348:.85);if(A>=1){a.splice(T,1);continue}let v=M?.75*Math.sqrt(A):b.kind==="pulse"?A*4.1:.856;for(let E=0;E<16;E++){let R=E*Math.PI/8+A*(M?.13:1.8),S=M?.97+Math.sin(R)*v:E%5*.141+A*2.5,w=(1-A)*(M?.088:.06);l(b.x+Math.cos(R)*v,S,b.z+(M?(E%5-2)*.206:Math.sin(R)*v),w,w*(M?2.45:1.85),w,M?R+Math.PI/2:.29,E%3?b.color:16774600)}}t.count=d,d&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}return{emit:c,update:h}}var xa=qt.lerp,Cd=new B,E0=()=>{let n=new Br(-1,1,1,-1,.1,88);return n.position.set(0,0,26),n.lookAt(0,0,0),n};function xl(n,t,e,i,s,r,o=27){let a=o*Math.cos(r);n.position.set(t+a*Math.sin(s),e+o*Math.sin(r),i+a*Math.cos(s)),n.lookAt(t,e,i),n.updateMatrixWorld()}function yl(n,t,e,i){n.left=-(n.right=i*t/e*.5),n.bottom=-(n.top=i*.5),n.updateProjectionMatrix()}function ys(n,t,e,i=.84,s=Math.PI*2){let r=new Xt(new Pi(n-t,n,64,1,0,s),new Me({color:e,side:Ve,transparent:!0,opacity:i,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r}function C0(n){let t=matchMedia("(pointer: coarse)").matches||innerWidth<720,e=new Mc({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"}),i=new Vo,s=E0();i.background=new Et("#747da3"),i.fog=new bc(8618153,28.7,49);let r=td(i,!0);e.shadowMap.type=zu,e.shadowMap.enabled=!t;let o=new Re;i.add(o);let a=Kp(o,t),c=n0(i,r),d=new Re;d.add(ys(1,.064,16739412,1),ys(.91,.032,16773031,1));for(let I=0;I<4;I++){let X=ys(1.12,.105,16768629,1,.44);X.rotation.z=I*Math.PI/2-.22,d.add(X)}i.add(d);let l=new Map,h=[],u=[],f=ys(.48,.072,16777215),p=ys(.87,.027,16776693),x=s0(),m=Li(.947,.619),g=new Xt(new qe(.035,.26,1,18,1,!0),new Me({color:6551295,transparent:!0,opacity:.42,depthWrite:!1,side:Ve,blending:gn})),T=ys(.62,.07,6551295,.8),b=ys(.82,.045,16765803,.9,Math.PI*1.2);i.add(g,T,b);let M=ys(1,.063,5760767),A=[],v=zn(73);for(let I=0;I<668;I++)A.push(v()*76-38,.23+v()*2.12,v()*86-56);let E=new ae;E.setAttribute("position",new zt(A,3));let R=new zr(E,new Os({color:10420213,size:.049,transparent:!0,opacity:.83,depthWrite:!1}));i.add(R,p,x,m,f,M),M.visible=f.visible=!1;let S=new Oc,w=new Yn(new B(0,1,0),0),P=new Vo,N=E0(),U=Li(3.74,1.74,.34),O=A0(i);P.add(U),td(P);let z={weather:!0,quality:t?"low":"high",zoomPercent:100,get zoom(){return Hp(this.zoomPercent)},yaw:0,studio:!1,angle:0,pose:"idle",elevation:0},V=0,J=0,H=0,ht=-20,pt=-20,st,Mt,y,_=1.27,C=.06,L=1.474,k=0,W=!1,q=0;function it(){J=innerWidth,H=innerHeight;let I=z.quality==="low"?Math.min(1.34,devicePixelRatio):Math.min(1.85,devicePixelRatio);e.setPixelRatio(Math.min(I,Math.sqrt(32e5/(J*H)))),e.setSize(J,H,!1),e.shadowMap.enabled=z.quality==="high"}it(),window.addEventListener("resize",it);function rt(I,X,j=0){let ot=Cd.set(I,j,X).project(s);return{x:J*(1+ot.x)/2,y:H*(1-ot.y)/2}}function dt(I,X){return S.setFromCamera({x:2*I/J-1,y:1-2*X/H},s),S.ray.intersectPlane(w,new B)}function gt(I){f.position.set(I.x,.143,I.z),ht=V}function G(I){O.emit(I,V),(I.kind==="pulse"||I.kind==="heal"||I.kind==="level")&&(M.position.set(I.x,.137,I.z),M.material.color.set(I.kind==="pulse"?7003903:I.kind==="heal"?8519596:16768597),pt=V)}let St=I=>[I.suit,I.skin,I.hairId,I.haircut,I.faceId,...I.gear].join(":");function xt(I,X){if(Mt===St(I))return;Mt=St(I),st?.dispose(),st=yd({...I,studio:!0}),P.add(st.group),U.visible=!1,st.group.rotation.y=.257;let j=Math.min(220,Math.floor(Math.min(J,H)*e.getPixelRatio()));e.setViewport(0,0,j/e.getPixelRatio(),j/e.getPixelRatio()),yl(N,1,1,1.73),xl(N,0,4.641,0,0,.048),e.render(P,N),X.getContext("2d").drawImage(n,0,n.height-j,j,j,0,0,X.width,X.height),e.setViewport(0,0,J,H),U.visible=!0}function ct(I,X,j){let ot=X.width,nt=X.height,ut=Math.min(1,n.width/ot,n.height/nt),vt=e.getPixelRatio();e.setViewport(0,0,ot*ut/vt,nt*ut/vt);let wt=j?.close;yl(N,ot,nt,wt?2.48:j?6.1:Math.max(6.41,3.86*nt/ot)),xl(N,0,wt?4.41:2.65,0,0,j?.12:z.elevation||.065),st.group.rotation.y=j?.angle??z.angle,dl(st,z.pose,V,I,V*.98%1),e.render(P,N);let Wt=X.getContext("2d");Wt.clearRect(0,0,ot,nt),Wt.drawImage(n,0,n.height-nt*ut,ot*ut,nt*ut,0,0,ot,nt),e.setViewport(0,0,J,H)}function yt(I,X,j,ot,nt){V+=X,xt(I,j),ct(X,ot,nt)}function Vt(){let{mesh:I,bones:X,group:j}=st,ot=I.geometry,nt=ot.userData.modules;for(let ut of ce){let vt=je(ut),wt=document.querySelector('[data-hand="'+vt+'"]');if(!wt||wt.dataset.outfit===Mt)continue;let Wt=nt["Jacket_Sleeve_"+vt][0],mt=(nt["Glove_"+vt]??nt["Hand_"+vt]).at(-1),At=new Map,Dt=(et,lt,K,at)=>{let Ft=X[et].rotation;At.set(Ft,Ft.clone()),Ft.set(lt,K,at,"ZXY")},Ht=j.rotation.y;j.rotation.y=0,Dt("hip",0,0,0),Dt("chest",0,0,0),Dt("arm"+ut,.26,-ut*.28,ut*2.74),Dt("elbow"+ut,0,0,0),Dt("hand"+ut,.16,-ut*.11,ut*.12),Dt("grip"+ut,0,0,-ut*1.12);for(let et of tr)Dt(et+"_"+vt+"_Tip",0,0,-ut*.61);Dt("Thumb_"+vt,-.05,0,-ut*.09);let It=X["hand"+ut].getWorldPosition(Cd),Yt=wt.width,Lt=wt.height,te=e.getPixelRatio(),$=Math.min(1,n.width/Yt,n.height/Lt);e.setViewport(0,0,Yt*$/te,Lt*$/te),yl(N,Yt,Lt,1.56),xl(N,It.x-ut*.244,It.y-.36,It.z,0,0),ot.setDrawRange(Wt.start,mt.start+mt.count-Wt.start),U.visible=!1,e.render(P,N);let bt=wt.getContext("2d");bt.clearRect(0,0,Yt,Lt),bt.drawImage(n,0,n.height-Lt*$,Yt*$,Lt*$,0,0,Yt,Lt),wt.dataset.outfit=Mt,ot.setDrawRange(0,1/0),U.visible=!0,j.rotation.y=Ht;for(let[et,lt]of At)et.copy(lt);e.setViewport(0,0,J,H)}}function Ct(I,X,j,ot,nt){let ut=I.players.find(K=>K.id===X);if(!ut)return;V+=j,c(ut,I.sky,V,j,z),o.visible=R.visible=!ut.area,xt(ut,ot),z.studio&&nt&&ct(j,nt),document.querySelector(".tablet[open]")&&Vt(),(!l.has(X)||y!==X)&&(y=X,_=ut.x+1.28,C=ut.z-.11);for(let[K,at]of l)I.players.some(Ft=>Ft.id===K)||(at.dispose(),l.delete(K));let vt=1-Math.exp(-j*20);for(let K of I.players){let at=l.get(K.id),Ft=Gt(ut,K),le=z.quality==="low"?2:X===K.id?0:Ft<(at?.lod===1?10:8)?1:2,xe=!!K.tablet&&K.pose==="idle"&&!K.dead,ee=K.pose==="gather"&&K.gear.some(ci=>ci===14||ci===15),un=St(K)+":"+le+":"+xe+":"+ee;(!at||at.style!==un)&&(at?.dispose(),at=yd({...K,gear:ee?K.gear.filter(ci=>ci!==14&&ci!==15):K.gear,lod:le,holding:xe}),at.mode==="scan"&&!xe&&(at.reader=m0(at,i)),at.lod=le,at.style=un,at.tilt=.24,at.group.scale.setScalar(.515),at.group.rotation.y=K.yaw,at.group.position.set(K.x,0,K.z),at.group.add(Li(3.36,1.85,.44)),l.set(K.id,at),i.add(at.group));let Pe=at.group;if(Pe.visible=K.id===X||Ft<Math.max(18,24/z.zoom),!Pe.visible)continue;let yo=K.yaw-Pe.rotation.y;Pe.rotation.y+=Math.atan2(Math.sin(yo),Math.cos(yo))*vt;let vo=Gt(K,Pe.position)>2.6;Pe.position.x=xa(Pe.position.x,K.x,vo?1:vt),Pe.position.z=xa(Pe.position.z,K.z,vo?1:vt),Pe.position.y=Math.abs(K.z-Ae(K.x))<2.37&&On.some(ci=>Math.abs(K.x-ci)<1.55)?.11:0;let ai=_0(at,K,i,j,q),Un=K.dead?"death":K.hit>0&&K.pose!=="attack"&&K.pose!=="gather"?"hit":ai?at.fold>.32?"walk":"cast":xe?"tablet":K.pose;at.punchStep=K.punchStep,at.reader&&(at.reader.device.visible=Un!=="gather");let $i=K.time?1-K.action/K.time:0;(Un==="gather"||Un==="attack"&&(Hn[at.mode]||at.punchStep!=null))&&K.time?(at.remaining!==K.action&&(at.remaining=K.action,at.sampleTime=V),$i=Math.min(1,$i+Math.min(.05,V-at.sampleTime)/K.time)):at.remaining=null,dl(at,Un,Un==="walk"||Un==="run"?V*1.3:V,j,ai?at.fold*2:K.dead?Math.min(1,(3-K.dead)*1.34):$i),at.reader?at.readerProgress=Un==="attack"?$i:0:Nm(at,Un,$i),at.mesh.material.color.setRGB(1,K.hit>0?.48:1,K.hit>0?.41:1)}let wt=l.get(X).group,{x:Wt,y:mt,z:At}=wt.position,Dt=Math.max(8.68,Math.min(10.58,16.4*H/J),J/H<.74?11.6:10.18)/z.zoom;yl(s,J,H,Dt);let Ht=Math.max(0,Dt-24);i.fog.near=28.7+Ht,i.fog.far=49+Ht+Math.max(0,Dt-11);let It=Math.max(19,Math.hypot(s.right,s.top*1.94)+4),Yt=z.yaw-q;q+=Math.atan2(Math.sin(Yt),Math.cos(Yt))*(1-Math.exp(-j*9)),xl(s,Wt,1.127,At,q,.543,27+Ht),ut.area||a(Wt,At,q,s.right,s.top),d.visible=!1,r.position.set(Wt-8,14,At+7),r.target.position.set(Wt,0,At),p.position.set(Wt,mt+.015,At),p.visible=!ut.dead,p.scale.setScalar(1+.042*Math.sin(V*2.53));let Lt=ut.dig?.area===ut.area?ut.dig:null;ut.area!==k&&(k=ut.area,W=!1,_=Wt+1.28,C=At-.11);let te=Lt?Lt.x+.42*Math.sin(V*.8):Wt+1.339*Math.cos(q),$=Lt?Lt.z+.42*Math.cos(V*.8):At-.089-1.339*Math.sin(q);Lt&&(W=!0);let bt=Math.hypot(_-te,C-$);W&&!Lt&&bt<1.5&&(W=!1);let et=!W&&bt>8?1:1-Math.exp(-j*(W?Math.max(1.6,9/Math.max(bt,1)):4));_=xa(_,te,et),C=xa(C,$,et),L=xa(L,Lt&&bt<2?1.02:1.474,1-Math.exp(-j*3)),x.position.set(_,L+.097*Math.sin(V*2.43),C),x.rotation.set(Lt&&bt<2?.38:.02,(Lt?V*.8+Math.PI:q-.349)+.17*Math.sin(V*1.51),.095*Math.cos(V*2.43)),m.position.set(_,(Lt?0:mt)+.017,C);let lt=!!Lt&&bt<2;g.visible=T.visible=b.visible=lt,lt&&(g.scale.set(1,L-.1,1),g.position.set(_,(L-.1)/2,C),g.material.opacity=.3+.14*Math.sin(V*11),T.position.set(Lt.x,.05,Lt.z),T.scale.setScalar(1+.08*Math.sin(V*4)),b.position.set(Lt.x,.06,Lt.z),b.rotation.z=V*2.2),M.visible=V-pt<.68,M.scale.setScalar(.83+(V-pt)*5.77),M.material.opacity=$r(1-(V-pt)*1.5,0,1),f.visible=V-ht<1,f.material.opacity=$r(1-(V-ht),0,1),f.scale.setScalar(1+Math.sin((V-ht)*9)*.218),R.position.set(Math.sin(V*.65)*.38,Math.cos(V*.83)*.33,0);for(let K of I.enemies){if(Gt(ut,K)>It+2&&!h[K.id])continue;h[K.id]||(h[K.id]=o0(K.species,K.elite),i.add(h[K.id].group),h[K.id].group.position.set(K.x,0,K.z));let at=h[K.id],{group:Ft}=at,le=Ft.visible;if(Ft.visible=!ut.area&&(K.hp>0||K.dead>K.respawn-.45)&&Gt(ut,K)<It,!Ft.visible)continue;let xe=Gt(Ft.position,K);Ft.position.lerp(Cd.set(K.x,0,K.z),!le||xe>3?1:vt),r0(at,K,j,V,xe*vt),K.hp&&K.id===ut.selected&&(d.visible=!0,d.position.copy(Ft.position),d.position.y=.068,d.scale.setScalar((K.elite?1.3:1)*(1+.04*Math.sin(V*5))),d.rotation.y=V*.8)}for(let K of I.players){let at=l.get(K.id);at.reader?.update(at.readerProgress,h[K.beam??K.aim],s,K.beam!=null)}for(let K of I.nodes){if(!u[K.id]){let at=u[K.id]=a0();i.add(at),at.position.set(K.x,0,K.z)}u[K.id].visible=!ut.area&&K.time<=0&&Gt(ut,K)<It,u[K.id].material.emissive.setScalar(.056+.039*Math.sin(V*3+K.id))}O.update(V,ut,I.nodes,l.get(X).bones.chest,wt.position,s),e.render(i,s)}function F(I,X,j){let ot=l.get(I)?.camp;return ot?(S.setFromCamera({x:2*X/J-1,y:1-2*j/H},s),!!S.intersectObject(ot.children[0]).length):!1}return{onTent:F,draw:Ct,dress:yt,options:z,resize:it,place:rt,unproject:dt,markerAt:gt,effect:G,actors:l,renderer:e}}var yb=["#ffe9d6","#ffc639","#ff686e","#ff953d","#c3ea36","#4ce1be","#66bcff","#b687fa","#de6df0","#ff8fcb"],vb=0;function R0(n,t){let e=t.text.replace(/^[−-]/,"");if(!/^\d+$/.test(e))return;let i=t.overload?"overload":t.critical?"critical":"",s=t.kind==="hurt"||!!i;n.classList.add("clayHit"),n.setAttribute("aria-label",(i==="overload"?"\u0E42\u0E2D\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E42\u0E2B\u0E25\u0E14! ":i?"\u0E04\u0E23\u0E34\u0E15\u0E34\u0E04\u0E2D\u0E25! ":"")+t.text);let r=document.createElement("span");r.className="clayDigits",t.hand!=null&&(r.style.translate=t.hand?"calc(55% + .35em) .15em":"calc(-55% - .35em) -.15em"),r.setAttribute("aria-hidden","true");let o=new Map,a=e.length>1?++vb:0;for(let[c,d]of[...e].entries()){let l=document.createElement("span"),h=o.get(d)||0;if(o.set(d,h+1),l.style.setProperty("--x",-.75*Number(d)+"em"),a){let u=.052+.065*((a*.618034+c*.381966+c*c*.073)%1);l.style.top=((a+c)%2?-u:u).toFixed(4)+"em"}l.style.setProperty("--delay",c*Math.min(48,300/e.length)+"ms"),l.style.setProperty("--clay",s?"#ff972b":yb[d]),h&&!s&&(l.style.filter="hue-rotate("+h*137+"deg) saturate(1.15) brightness(1.34)"),r.append(l)}if(s&&r.classList.add("warm"),i){let c=document.createElement("span");c.className="clayBadge "+i,r.append(c),r.classList.add(i)}n.replaceChildren(r)}var _b={dice:'<g transform="rotate(-13 16 16)"><rect x="4" y="4" width="24" height="24" rx="6"/><path stroke-width="4" d="M10.5 10.5h.1m10.9 0h.1M16 16h.1m-5.6 5.5h.1m10.9 0h.1"/></g>',inspect:'<circle cx="13" cy="13" r="9"/><path d="m20 20 8 8M9 13h8m-4-4v8"/>',auto:`<path class="play" fill="currentColor" d="M10 6 26 16 10 26Z"/>
    <g class="pause">
      <circle cx="16" cy="16" r="14" opacity=".22"/>
      <circle class="spinner" cx="16" cy="16" r="14" stroke-dasharray="56 32"/>
      <path stroke-width="4.5" d="M12 10.5v11m8-11v11"/>
    </g>`,back:'<path d="m20 7-9 9 9 9"/>',rotate:'<path d="M5 15a11 11 0 1 1 3 9M4 6v10h10"/>',heart:'<path fill="white" stroke="none" d="M16 28 4 17C-5 6 10-2 16 8 22-2 37 6 28 17Z"/>',next:'<path d="m12 7 9 9-9 9"/>',close:'<path d="m8 8 16 16M8 24 24 8"/>',bag:'<path d="M12 7V5q0-3 4-3t4 3v2M5 17H3v8q0 2 4 2m20-10h2v8q0 2-4 2"/><rect fill="#f5b76a" x="6" y="7" width="20" height="22" rx="6"/><path fill="#ffe8ad" d="M10 26v-6q0-2 3-2h6q3 0 3 2v6z"/><path d="M13 13h6"/>',skills:'<path fill="#9c93ee" d="m14 3 3.4 9.6L27 16l-9.6 3.4L14 29l-3.4-9.6L1 16l9.6-3.4Z"/><path d="M25 2v7m-3.5-3.5h7M25 23v6m-3-3h6"/>',sit:'<path fill="#efac6e" d="M2 26 13 6l8 20Z"/><path fill="#fff0cd" d="M13 6h8l9 20h-9z"/><path fill="#66496a" d="M8 26l5-12 3 12Z"/>',blade:'<path fill="#b9f7fa" d="M9 20 23 4l6-1-1 7-15 14Z"/><path d="M6 17l10 10M4 28l7-7"/>',stand:'<circle cx="16" cy="5" r="3"/><path d="M16 9v10L11 29M16 19l5 10M8 17l8-6 8 6"/>',chat:'<path d="M28 16c0 7-6 11-12 11q-3 0-5-1l-7 2 2-6q-3-3-3-7C3 0 28 0 28 16Z" fill="#a6dbed"/><path d="M10 16h.2m5.6 0h.2m5.6 0h.2" stroke-width="3.5"/>',audio:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="M21 11q5 5 0 10m4-14q9 9 0 18"/>',mute:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="m22 13 7 7m0-7-7 7"/>',settings:'<path d="m13 3 6 0 1 3 3 2 3-.5 3 5-2.5 3v2l2.5 3-3 5-3-.5-3 1.5-1 3h-6l-1-3L9 25l-3 .5-3-5 2.5-3v-3L3 12l3-5 3 .5L12 6Z"/><circle cx="16" cy="16" r="4.5"/>',crystal:'<g stroke="#264c72" stroke-width="1.4"><path fill="#a495f2" d="m3 14 2-4 6 3 5 15-10-4Z"/><path fill="#55bde6" d="M8 10 18 2l6 7-6 20-7-2Z"/><path stroke="none" fill="#c9fcff" d="m10 10 7-6-2 9-3 11Z"/><path stroke="none" fill="#89f5fc" d="m17 13 5-4-4-5Z"/><path fill="#81e9e4" d="m19 19 9-5 1 8-11 7Z"/></g><path stroke="white" stroke-width="1.5" d="M5 3v5M2.5 5.5h5M27 6v4m-2-2h4"/>',heal:'<path d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8Z" stroke="white" fill="white"/><path stroke="#c2ffe0" d="M25 3v4m-2-2h4M5 25v3m-1.5-1.5h3"/>',pulse:'<path d="m16 3 3 9 9 4-9 3-3 10-3-10-9-3 9-4Z" stroke="white" fill="white"/><path stroke="#c4faff" stroke-width="2" d="M4 11a13 13 0 0 1 7-7m10 0a13 13 0 0 1 7 7m0 10a13 13 0 0 1-7 7m-10 0a13 13 0 0 1-7-7"/>',fist:'<g transform="rotate(28 16 16)" stroke="#b74738" stroke-width="1.26" fill="#fff7e8"><path d="M7 19V9q0-3 4-2 1-4 5-2 4-3 6 1 4-1 4 3v9l-4 5v4H10v-4Z"/><path d="M11.2 7v5m5-7v7m5.3-6v7M10 23q-5-3-5-9 0-2 2-2h8q2 0 2 2 0 3-6 3 3 2 3 4"/><path fill="#ffe798" d="M9 23h14v5H9z"/></g><path d="m6 6 2 3M3 12l3 1M11 3v2" stroke="#ffe196" stroke-width="2"/>'};function Ce(n){return'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+_b[n]+"</svg>"}function P0(){document.querySelectorAll("[data-icon]").forEach(n=>n.insertAdjacentHTML("afterbegin",Ce(n.dataset.icon)))}var Mb=["tent","menu","bag","settings","character","skills","quest","party","guild","sun","moon","wind","clear","rain","snow","palette"],I0=["show","hide"];function ir(n){if(I0.includes(n))return`<span aria-hidden="true" class="hudIcon toggle" style="background-position:${I0.indexOf(n)*100}% 0"></span>`;let t=Mb.indexOf(n);return`<span aria-hidden="true" class="hudIcon" style="background-position:${t%4*100/3}% ${Math.floor(t/4)*100/3}%"></span>`}var vl=30,oo=45,bb=1.05,Rd=(n,t)=>Gt(n,t)<=bb&&Xr(n,t);function Sb(n,t,e){if(t===1)return{x:n.x,z:n.z};let i=e.length*Math.PI*2/t;for(let s of[.85,1.25,.44,.18])for(let r=0;r<24;r++){let o=i+Math.PI/12*r,a={x:n.x+Math.cos(o)*s,z:n.z+Math.sin(o)*s};if(Ze(a.x,a.z)&&Xr(n,a)&&e.every(c=>Gt(c,a)>s*.66))return a}return{x:n.x,z:n.z}}function L0(n,t){let e=new Map,i=0,s=0,r=h=>Math.max(s-h.born,(t()-h.stamp)/1e3);function o(h,u){let f=[];for(let T of n.drops)if(T.monster===h.type){let b=T.chance*y0(n.monsters[h.type],u)/100,M=Math.floor(b)+ +(Math.random()<b%1);for(let A=0;A<M;A++)f.push(T.item)}if(!f.length)return;let p=null,x=0;for(let[T,b]of h.contributors)b>x&&(p=T,x=b);let m=t(),g=[];for(let T of f){let b=++i,M=Sb(h,f.length,g);g.push(M),e.set(b,{id:b,...M,items:[{item:T,count:1}],owner:p,born:s,stamp:m})}}function a(h){s+=h;for(let u of e.values())r(u)>=oo-1e-8&&e.delete(u.id)}function c(h,u){if(!h||u.area||u.dead)return!1;let f=r(h);return f<oo-1e-8&&(h.owner===u.id||f>=vl-1e-8)}function d(h,u=0){let f=8,p=null;for(let x of e.values()){let m=Gt(h,x);m<=f&&r(x)>=u&&c(x,h)&&(f=m,p=x)}return p}function l(){let h=[];for(let u of e.values()){let f=Math.ceil(oo-r(u)-1e-8);f>0&&h.push({id:u.id,x:u.x,z:u.z,items:u.items,seconds:f,owner:f>oo-vl?u.owner:null})}return h}return{piles:e,drop:o,step:a,available:c,nearest:d,snapshot:l}}var ao=n=>60+(n-1)*36;var pw=Rt.skills.map(n=>n.cooldown),mw=Rt.monsters.map(n=>n.name),gw=Rt.skills.map(n=>n.name);var D0=(n,t,e=1/0)=>t.reduce((i,s)=>s.hp>0&&Gt(n,s)<(i?Gt(n,i):e)?s:i,null),sr=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z),va=(n,t)=>n+Math.random()*(t-n),U0={suit:4,skin:4,hairId:3,haircut:Qr.length,faceId:to.length},N0=Object.keys(U0),_a=n=>typeof n=="string"&&/^[\p{L}\p{M}0-9_]{2,14}$/u.test(n),Id={skillLevel:1,skillExp:0,tent:0,worldUntil:0,party:"",guild:"",config:null,stats:null,stock:null,vault:null,offlineSince:0,droid:null,bytes:0,tokens:0,name:"REO",job:0,haircut:0,faceId:0,issued:!1,lv:1,xp:0,sp:0,stone:0,research:0,ranks:[1,1,1],suit:0,skin:0,hairId:0,gear:cl,owned:Array.from({length:11},(n,t)=>t),kills:0,cores:0,cleared:[0,0,0]};function k0(n={}){let t={...Id,...n},e={name:t.name==="PHOENIX"?"REO":t.name,gear:[...t.gear]};for(let i of N0)e[i]=t[i];return e}function wb(n){let{bytes:t,tokens:e,dug:i,path:s,dir:r,task:o,auto:a,contrib:c,pendingHit:d,pendingRoll:l,moveTTL:h,cursor:u,retaliate:f,offlineSince:p,chatAt:x,searchAt:m,planAt:g,picking:T,comboUntil:b,...M}=n;return d?.mode==="scan"&&(M.aim=d.id),M.droid&&(M.droid={...M.droid,battery:Math.floor(M.droid.battery*10)/10}),M.dig&&(M.dig={...M.dig,time:Math.floor(M.dig.time*2)/2}),M}function Pd(n){let t={};for(let e of Object.keys(Id))t[e]=n[e];return t}var Tb={roll:Math.random};function Ld(n=Rt,t=Date.now,e=!1,i=()=>Tb.roll()){let s=wd(t()),r=0,o=new Map,a=L0(n,t),c=n.nests??ed,d=(n.deposits??Kc).map(([y,_,C=12],L)=>({x:y,z:_,id:L,item:C,duration:_m[C]??2,time:0})),l=[];for(let[y,_]of c.entries()){let[,,C,L]=_,k=C*2+L,W=n.monsters[k],q=W.hp,{x:it,z:rt}=nd(_,W.zone,l,d);l.push({id:y,x:it,z:rt,max:q,hp:q,type:k,species:C,elite:L,element:W.element,level:W.level,respawn:W.respawn,homeX:it,homeZ:rt,yaw:va(-1,1),cool:1,dead:0,hit:0,contributors:new Map,target:null,roam:null,pause:va(.3,3),walking:!1})}let h=[];function u(y,_={}){let C={...Id,ranks:[1,1,1],..._,id:y,x:0,z:0,yaw:.22,cd:n.skills.map(()=>0),itemCD:{},area:0,ward:0,boost:0,wardTime:0,boostTime:0,running:!1,selected:null,cursor:{active:0,buff:0,item:0},retaliate:null,searchAt:0,planAt:0,pose:"idle",sit:!1,action:0,hit:0,dead:0,path:[],dir:null,task:null,mining:null,auto:null,moveTTL:0,walk:0,time:0};C.name==="PHOENIX"&&(C.name="REO");for(let[L,k]of[["scandium","bytes"],["yttrium","tokens"]])_[k]==null&&Number.isFinite(_[L])&&(C[k]=_[L]),delete C[L];return C.owned=[...new Set(C.owned.filter(L=>Number.isInteger(L)&&n.items[L]?.slot))],C.gear=[...new Set(C.gear.filter(L=>C.owned.includes(L)&&ni(L,C.job)))],C.cleared=[...C.cleared],C.ranks=n.skills.map(L=>C.ranks[L.id]??1),C.config=ga(C.config??{},n),C.stock={...im,...C.stock},C.vault={...C.vault},C.droid=vm(C.droid),C.dig=null,C.dug=new Map,C.stats=tm(C.stats,C.lv),C.energy=wn(C),C.hp=Sn(C),o.set(y,C),C}function f(y,_,C="info",L=y.x,k=y.z,W,q){h.push({id:y.id,text:_,kind:C,x:L,z:k,hand:W,...q,...["damage","pulse"].includes(C)?{area:y.area}:{privateTo:y.id}})}function p(y,_){let[C,L]=_.elite?[3,5]:[1,2],k=_.level*(C+Math.min(L-C,Math.floor(i()*(L-C+1))));y.bytes+=k,f(y,"+"+k+" Bytes","byte",_.x,_.z,void 0,{total:y.bytes})}function x(y,_){let C=Math.round(_*y.droid.share/100);y.xp+=_-C,f(y,"+"+(_-C)+" XP","xp"),C&&m(y,C);let L=Math.ceil(_/2);for(y.skillExp+=L,f(y,"+"+L+" Skill EXP","skillxp");y.skillExp>=er(y.skillLevel);)y.skillExp-=er(y.skillLevel),y.skillLevel++,y.sp++,f(y,"Skill Lv. "+y.skillLevel+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25","level");for(;y.xp>=ao(y.lv);)y.xp-=ao(y.lv),y.lv++,y.sp++,y.energy=wn(y),y.hp=Sn(y),f(y,"\u0E40\u0E25\u0E40\u0E27\u0E25 "+y.lv+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25 \u0E41\u0E25\u0E30 "+(Math.floor((y.lv-1)/5)+6)+" \u0E41\u0E15\u0E49\u0E21\u0E04\u0E48\u0E32\u0E2A\u0E16\u0E32\u0E19\u0E30","level")}function m(y,_){let C=y.droid;if(!(C.model>=ki)){for(C.exp+=_,f(y,"+"+_+" Droid EXP","droidxp");C.model<ki&&C.exp>=Js(C.model);)C.exp-=Js(C.model),C.model++,f(y,C.name+" \u0E2D\u0E31\u0E1B\u0E40\u0E1B\u0E47\u0E19 Model "+C.model,"level");C.model>=ki&&(C.exp=0)}}function g(y,_,C=!1){let L=y.droid;if(!De.includes(_)||!y.stock[_]||L.battery>=100)return!1;let k=L.battery;return L.battery=Math.min(100,L.battery+Jr(_)),y.stock[_]--,f(y,(C?"\u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34":"\u0E0A\u0E32\u0E23\u0E4C\u0E08")+" "+L.name+" +"+Math.round(L.battery-k)+"% \u2022 "+n.items[_].name,"droid"),!0}function T(y){let _=y.droid;if(!(_.battery>_.at)){for(let C of De)if(_.cells.includes(C)&&g(y,C,!0))return}}function b(y,_){y.dig=null,f(y,_,"info")}function M(y,_){let C=y.droid,L=y.dig;if(!L){bn(y)&&(C.battery=Math.min(100,C.battery+_*rm));return}if(L.area!==y.area)return b(y,C.name+" \u0E2B\u0E22\u0E38\u0E14\u0E02\u0E38\u0E14\u0E40\u0E1E\u0E23\u0E32\u0E30\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E41\u0E21\u0E1E \u0E41\u0E25\u0E30\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E2D\u0E22\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E04\u0E38\u0E13\u0E41\u0E25\u0E49\u0E27");if(T(y),C.battery<=0)return b(y,"\u0E41\u0E1A\u0E15 "+C.name+" \u0E2B\u0E21\u0E14 \u2022 \u0E2B\u0E22\u0E38\u0E14\u0E02\u0E38\u0E14\u0E41\u0E25\u0E30\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E2B\u0E32\u0E04\u0E38\u0E13");C.battery=Math.max(0,C.battery-_*sm),L.time+=_,!(L.time<ia)&&(L.time-=ia,v(y),A(y)||b(y,C.name+" \u0E02\u0E38\u0E14\u0E23\u0E2D\u0E1A\u0E08\u0E38\u0E14\u0E19\u0E35\u0E49\u0E04\u0E23\u0E1A\u0E41\u0E25\u0E49\u0E27 \u2022 \u0E2A\u0E31\u0E48\u0E07\u0E02\u0E38\u0E14\u0E08\u0E38\u0E14\u0E43\u0E2B\u0E21\u0E48\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22"))}function A(y){let _=y.dig;for(;_.next<al.length;_.next++){let[C,L]=al[_.next],k=_.ix+C,W=_.iz+L,q={x:k*hs,z:W*hs},it=_.area+":"+k+":"+W;if(!((y.dug.get(it)??-1)>r||!Ze(q.x,q.z)||bn(q)||Jc(q)!==_.area))return _.next++,Object.assign(_,q,{key:it}),!0}return!1}function v(y){let _=y.droid,C=y.dig,L=[C.x,C.z];if(y.dug.size>400)for(let[it,rt]of y.dug)rt<=r&&y.dug.delete(it);y.dug.set(C.key,r+lm),C.cells++;let k=(sa[sn(C)]?.gear??[]).filter(it=>!y.owned.includes(it)&&ni(it,y.job)),W=ym(_.model,i,k);if(W.kind==="empty")return f(y,_.name+" \u0E02\u0E38\u0E14\u0E0A\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E41\u0E25\u0E49\u0E27\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E2D\u0E30\u0E44\u0E23","droid",...L,void 0,{tier:-1,label:"\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E2D\u0E30\u0E44\u0E23"}),m(y,am);let q=n.items[W.item].name;if(C.finds+=W.count,W.kind==="gear")return y.owned.push(W.item),f(y,_.name+" \u0E02\u0E38\u0E14\u0E1E\u0E1A\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C "+q+"!","droid",...L,void 0,{tier:5,label:q}),m(y,cm);y.stock[W.item]=(y.stock[W.item]??0)+W.count,f(y,_.name+" \u0E02\u0E38\u0E14\u0E1E\u0E1A "+q+" +"+W.count,"droid",...L,void 0,{tier:W.tier,label:q+" +"+W.count}),W.cell&&(y.stock[De[0]]=(y.stock[De[0]]??0)+1,C.finds++,f(y,_.name+" \u0E02\u0E38\u0E14\u0E1E\u0E1A "+n.items[De[0]].name+" +1","droid",...L,void 0,{tier:0,label:n.items[De[0]].name+" +1"})),m(y,om[W.tier])}function E(y,_){let C=y.droid;if(_.op==="name"){let L=ra(_.name);L&&(C.name=L)}else if(_.op==="share"&&Number.isInteger(_.value))C.share=Math.max(0,Math.min(na,_.value));else if(_.op==="at"&&Number.isInteger(_.value))C.at=Math.max(1,Math.min(95,_.value));else if(_.op==="cells"&&Array.isArray(_.ids))C.cells=De.filter(L=>_.ids.includes(L));else if(_.op==="charge")g(y,_.id)||f(y,C.battery>=100?"\u0E41\u0E1A\u0E15 "+C.name+" \u0E40\u0E15\u0E47\u0E21\u0E41\u0E25\u0E49\u0E27":"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E41\u0E1A\u0E15\u0E40\u0E15\u0E2D\u0E23\u0E35\u0E48\u0E0A\u0E19\u0E34\u0E14\u0E19\u0E35\u0E49\u0E43\u0E19\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32");else if(_.op==="dig"&&typeof _.on=="boolean"){if(!_.on){y.dig&&b(y,C.name+" \u0E2B\u0E22\u0E38\u0E14\u0E02\u0E38\u0E14\u0E41\u0E25\u0E30\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E2B\u0E32\u0E04\u0E38\u0E13");return}if(y.dead)return;if(bn(y))return f(y,"\u0E02\u0E38\u0E14\u0E43\u0E19\u0E25\u0E32\u0E19\u0E27\u0E34\u0E08\u0E31\u0E22\u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u2022 \u0E2D\u0E2D\u0E01\u0E44\u0E1B\u0E43\u0E19\u0E40\u0E02\u0E15\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E01\u0E48\u0E2D\u0E19");if(T(y),C.battery<=0)return f(y,"\u0E41\u0E1A\u0E15 "+C.name+" \u0E2B\u0E21\u0E14 \u2022 \u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E01\u0E48\u0E2D\u0E19\u0E2A\u0E31\u0E48\u0E07\u0E02\u0E38\u0E14");let L=!!y.dig,k=y.dig;if(y.dig={ax:y.x,az:y.z,ix:ld(y.x),iz:ld(y.z),area:y.area,next:0,time:0,cells:k?.cells??0,finds:k?.finds??0},!A(y))return y.dig=null,f(y,"\u0E23\u0E2D\u0E1A\u0E08\u0E38\u0E14\u0E19\u0E35\u0E49\u0E02\u0E38\u0E14\u0E04\u0E23\u0E1A\u0E41\u0E25\u0E49\u0E27 \u2022 \u0E25\u0E2D\u0E07\u0E22\u0E49\u0E32\u0E22\u0E44\u0E1B\u0E08\u0E38\u0E14\u0E2D\u0E37\u0E48\u0E19");f(y,C.name+(L?" \u0E22\u0E49\u0E32\u0E22\u0E44\u0E1B\u0E02\u0E38\u0E14\u0E08\u0E38\u0E14\u0E43\u0E2B\u0E21\u0E48":" \u0E40\u0E23\u0E34\u0E48\u0E21\u0E02\u0E38\u0E14\u0E23\u0E2D\u0E1A\u0E08\u0E38\u0E14\u0E19\u0E35\u0E49"),"droid",y.x,y.z)}}function R(y){y.pose==="gather"&&(y.mining=null,y.picking=null,y.action=0,y.pose="idle"),y.dir=null,y.path=[],y.task=y.auto=null,y.sit=!1}function S(y,_,C){y.pose=_,y.action=y.time=C,y.sit=!1}function w(y,_,C,L=y.config.storage){L?y.vault[_]=(y.vault[_]??0)+C:_===13?y.cores+=C:_===12?y.stone+=C:y.stock[_]=(y.stock[_]??0)+C,f(y,n.items[_].name+" +"+C+(L?"  \u2192 \u0E04\u0E25\u0E31\u0E07":""),"loot")}function P(y,_,C,L,k){if(!_.hp)return;let W=k===1&&y.pendingRoll?y.pendingRoll:Am(y,n.monsters[_.type],C,n,i);if(y.pendingRoll=k===0?W:null,W.text){k!==1&&f(y,W.text,"immune",_.x,_.z),_.target=y.id;return}let q=Ad(W.base,L,_.element),it=k===0?Math.ceil(q/2):k===1?Math.floor(q/2):q;if(!it){f(y,"\u0E44\u0E23\u0E49\u0E1C\u0E25","immune",_.x,_.z);return}if(_.contributors.set(y.id,(_.contributors.get(y.id)??0)+Math.min(it,_.hp)),_.hp=Math.max(0,_.hp-it),_.hit=.24,_.target=y.id,f(y,"\u2212"+it,"damage",_.x,_.z,k,W.flag),_.hp===0){let rt=n.monsters[_.type];_.dead=rt.respawn,a.drop(_,s);for(let dt of _.contributors.keys()){let gt=o.get(dt);gt&&!gt.dead&&Gt(gt,_)<12&&(e||h.push({kind:"defeat",id:gt.id,privateTo:gt.id,x:_.x,z:_.z,element:_.element,elite:_.elite}),x(gt,rt.xp),p(gt,_),gt.kills++)}_.contributors.clear()}}function N(y,_,C){y.task=_,y.path=Qo(y,C),y.planAt=r+.35,y.dir=null,y.sit=!1}function U(y,_){if(!_||y.dead)return;let{cmd:C,id:L}=_;if(C==="pickup"){let k=a.piles.get(L);if(!a.available(k,y)){R(y),y.running||f(y,k?"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E22\u0E31\u0E07\u0E2A\u0E07\u0E27\u0E19\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E17\u0E33\u0E14\u0E32\u0E40\u0E21\u0E08\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14":"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E16\u0E39\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32\u0E41\u0E25\u0E49\u0E27");return}if(!Rd(y,k)){(y.task?.cmd!=="pickup"||y.task.id!==L||!y.path.length)&&N(y,_,k);return}R(y),y.yaw=sr(y,k),y.picking=L,S(y,"gather",.62)}else if(C==="collect"){let k=d[L];if(!k||k.time){y.task=null;return}if(Gt(y,k)>1.8)return N(y,_,k);R(y),y.mining=L,y.yaw=sr(y,k),S(y,"gather",k.duration)}else if(C==="lab"){if(Gt(y,de)>2.12)return N(y,_,de);R(y);let k=n.quests[0];if(y.stone<k.goal)return f(y,"\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A "+k.goal+" \u0E01\u0E49\u0E2D\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22");y.stone-=k.goal,y.cleared[0]++,y.research++,S(y,"cast",.8),x(y,k.xp),f(y,"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08  \u2022  +"+k.xp+" XP","loot")}else if(C==="attack"){let k=_.skill??0,W=l[L];if(!W?.hp||y.area){R(y),y.selected=null;return}y.selected=W.id;let q=Ks(y),it=k===1?4.2:k===5?5:ud(q);if(Gt(y,W)>it||bn(y)||sn(y)!==sn(W)){!y.path.length||r>=y.planAt&&Gt(y.path.at(-1),W)>.85?N(y,_,W):y.task=_;return}if(y.path=[],y.dir=null,y.task=_,!O(y,k)||y.action>0)return;R(y),y.yaw=sr(y,W),z(y,k);let rt=Fi(y,k,n),dt=ei(y).aspd;if(k)if(S(y,"cast",.62),f(y,"","pulse"),k===1)for(let gt of l)y.running&&!J(y,gt)||Gt(y,gt)<4.4&&sn(y)===sn(gt)&&P(y,gt,k,rt);else P(y,W,k,rt);else{let gt=q==="punch"&&!y.job;S(y,"attack",(gt?.6:.495)/dt),y.cd[0]/=dt,gt?(y.punchStep=r<y.comboUntil&&y.punchStep===0?1:0,y.comboUntil=r+1.25,y.pendingHit={id:W.id,mode:q,element:rt,hand:0}):Hn[q]?y.pendingHit={id:W.id,mode:q,element:rt}:P(y,W,0,rt),W.hp&&!y.running&&zi(rt,W.element)&&(y.auto=W.id)}}}function O(y,_){return y.cd[_]<=.01&&y.energy>=n.skills[_].cost}function z(y,_){y.cd[_]=n.skills[_].cooldown,y.energy-=n.skills[_].cost}function V(y,_,C=!1){if(y.action>0||(C?!so.includes(_)||!y.stock[_]||y.itemCD[_]>0:![2,3,4].includes(_)||!O(y,_)))return!1;let L=C?n.items[_].value:js(y,_,n);if(_===2||_===17){if(y.hp>=Sn(y))return!1;let k=Math.min(Sn(y)-y.hp,L);y.hp+=k,f(y,"+"+Math.ceil(k),"heal")}else if(_===3||_===18){if(y.energy>=wn(y))return!1;let k=Math.min(wn(y)-y.energy,L);y.energy+=k,f(y,"+"+Math.ceil(k)+" SP","heal")}else if(_===4){if(y.wardTime>0)return!1;y.ward=L,y.wardTime=30}else{if(y.boostTime>0)return!1;y.boost=L,y.boostTime=60}return C?(y.stock[_]--,y.itemCD[_]=n.items[_].cooldown):(z(y,_),S(y,"cast",.57)),!0}function J(y,_){return y.config.all||y.config.targets.includes(_.type)||y.config.counter&&_.id===y.retaliate&&_.target===y.id}function H(y){let _=y.config;for(let rt of ma){let{id:dt,at:gt}=_.recovery[rt],G=rt.startsWith("hp")?y.hp/Sn(y):y.energy/wn(y);if(dt!==null&&G*100<=gt&&V(y,dt,rt.endsWith("Item")))return}if(_.pickup){if(y.task?.cmd==="pickup"){if(a.available(a.piles.get(y.task.id),y))return U(y,y.task);R(y)}let rt=a.nearest(y,.45);if(rt)return U(y,{cmd:"pickup",id:rt.id})}let C=Fi(y,0,n),L=(rt,dt)=>zi(n.skills[dt].element??C,rt.element)>0,k=rt=>rt?.hp&&J(y,rt)&&(_.mode!==1&&L(rt,0)||_.mode!==0&&_.active.some(dt=>dt!==null&&L(rt,dt))),W=l[y.retaliate],q=_.counter&&W?.target===y.id&&k(W)?W:l[y.selected];if(!k(q)){if(r<y.searchAt)return;if(q=D0(y,l.filter(k)),!q){y.searchAt=r+.5,R(y),y.selected=null;return}}q.id!==y.selected&&(R(y),y.selected=q.id);for(let rt of["buff","item"]){if(rt==="buff"?y.wardTime>0:y.boostTime>0)continue;let dt=Td(y,rt,gt=>V(y,gt,rt==="item"));if(dt){y.cursor[rt]=(dt.index+1)%10;return}}let it=_.mode!==0&&Td(y,"active",rt=>O(y,rt)&&L(q,rt));if(!it&&(_.mode===1||!L(q,0))){y.path=[];return}U(y,{cmd:"attack",id:q.id,skill:it?it.id:0}),it&&y.cd[it.id]>0&&(y.cursor.active=(it.index+1)%10)}function ht(y,_){let C=t(),L=_.channel??"area";if(typeof _.text!="string"||!["world","area","party","guild"].includes(L))return;let k=["party","guild"].includes(L),W=k?y[L]:void 0;if(k&&!W)return;let q=_.text.replace(/[\u0000-\u001f]/g," ").trim().slice(0,100);if(q){if(L==="world"){if(C<y.worldUntil)return f(y,"\u0E41\u0E0A\u0E17\u0E42\u0E25\u0E01\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 "+Math.ceil((y.worldUntil-C)/1e3)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35");y.worldUntil=C+3e5}else if(C-(y.chatAt??-1/0)<850)return;y.chatAt=C,h.push({id:y.id,kind:"chat",channel:L,area:y.area,group:W,name:y.name,text:q})}}function pt(y,_){if(!y||!_)return;if(_.cmd==="tablet"){y.tablet=_.open===!0;return}let{cmd:C,id:L}=_;if(C==="say")return ht(y,_);if(C==="droid")return E(y,_);if(C==="config"&&_.config&&typeof _.config=="object"){y.config=ga(_.config,n),y.running&&(R(y),y.selected=null,y.searchAt=0,y.config.mode===1&&!y.config.active.some(k=>k!==null)&&(y.running=!1,f(y,"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 Active Skills \u0E01\u0E48\u0E2D\u0E19")));return}if(C==="tent"&&Number.isInteger(L)&&nr[L]&&(y.tent=L),C==="withdraw"&&[12,13,...Sd].includes(L)&&y.vault[L]){let k=y.vault[L];L===12?y.stone+=k:L===13?y.cores+=k:y.stock[L]+=k,delete y.vault[L],f(y,"\u0E16\u0E2D\u0E19 "+n.items[L].name+" \xD7 "+k,"loot")}if(!y.dead){if(C==="auto"&&typeof _.on=="boolean"){if(y.area&&_.on)return f(y,"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E21\u0E2D\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07");if(_.on&&y.config.mode===1&&!y.config.active.some(k=>k!==null))return f(y,"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 Active Skills \u0E01\u0E48\u0E2D\u0E19");R(y),y.running=_.on,y.selected=null,y.searchAt=0;return}if(C==="pickup"&&!y.area&&(L===void 0||Number.isSafeInteger(L))){if(y.pose==="gather"&&y.mining===null)return;let k=L??a.nearest(y)?.id;return k===void 0?f(y,"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E14\u0E49\u0E43\u0E01\u0E25\u0E49 \u0E46"):(y.running=!1,y.selected=null,R(y),U(y,{cmd:C,id:k}))}if(["go","move","sit","home","attack","collect","lab","job"].includes(C)&&(y.running=!1,y.selected=null),y.area&&["attack","collect","lab"].includes(C))return f(y,"\u0E01\u0E25\u0E31\u0E1A\u0E1C\u0E48\u0E32\u0E19\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E17\u0E34\u0E28\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E01\u0E48\u0E2D\u0E19");if(C==="use"||C==="heal"){V(y,C==="heal"?2:L,_.item===!0)||f(y,"\u0E22\u0E31\u0E07\u0E43\u0E0A\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u2022 \u0E15\u0E23\u0E27\u0E08\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E25\u0E30\u0E04\u0E39\u0E25\u0E14\u0E32\u0E27\u0E19\u0E4C");return}if(C==="job"&&(L===0||L===1)&&L!==y.job){R(y),y.punchStep=void 0,y.job=L,L&&!y.issued&&(y.owned.push(14,15,16),y.issued=!0),y.gear=y.gear.filter(k=>ni(k,L));for(let k of L?[y.owned.includes(15)?15:14,16]:[5,6])y.owned.includes(k)&&y.gear.push(k);y.gear.sort((k,W)=>k-W)}if(C==="discard"&&_.confirm===!0&&Number.isInteger(L)&&(L===12&&y.stone?y.stone--:L===13&&y.cores?y.cores--:Sd.includes(L)&&y.stock[L]?y.stock[L]--:y.owned.includes(L)&&ni(L,y.job)&&(y.gear=y.gear.filter(k=>k!==L),y.owned=y.owned.filter(k=>k!==L))),C==="gear"&&ni(L,y.job)&&Number.isInteger(L)&&y.owned.includes(L)&&typeof _.equip=="boolean"){let k=n.items[L].slot;k==="Mainhand-Gear"&&(y.punchStep=void 0),y.gear=y.gear.filter(W=>n.items[W].slot!==k),_.equip&&y.gear.push(L),y.gear.sort((W,q)=>W-q)}if(C==="claim"&&(L===1||L===2)){let k=n.quests[L];if(y[k.field]<k.goal)return;y[k.field]-=k.goal,y.cleared[L]++,x(y,k.xp),L===2&&!y.owned.includes(11)&&(y.owned.push(11),f(y,"\u0E1B\u0E25\u0E14\u0E25\u0E47\u0E2D\u0E01 Aether Ring","loot"))}if(C==="look"){for(let k of N0)Number.isInteger(_[k])&&_[k]>=0&&_[k]<U0[k]&&(y[k]=_[k]);_a(_.name)&&(y.name=_.name)}if(C==="respec"&&_.confirm===!0){y.stats=ta(),y.hp=Math.min(y.hp,Sn(y)),y.energy=Math.min(y.energy,wn(y)),f(y,"\u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15\u0E41\u0E15\u0E49\u0E21\u0E04\u0E48\u0E32\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E41\u0E25\u0E49\u0E27 \u2022 \u0E04\u0E37\u0E19 "+Zs(y)+" \u0E41\u0E15\u0E49\u0E21");return}if(C==="stat"&&as.includes(_.key)&&(_.n===void 0||Number.isInteger(_.n))){let k=Number.isInteger(_.n)?Math.max(1,Math.min(cs,_.n)):1;for(let W=0;W<k&&y.stats[_.key]<cs&&Zs(y)>=ea(y.stats[_.key]);W++)y.stats[_.key]++;return}if(C==="up"&&Number.isInteger(L)&&L>=0&&L<n.skills.length&&y.sp>0&&y.ranks[L]<n.skills[L].max_rank&&(y.ranks[L]++,y.sp--,f(y,n.skills[L].name+" Lv. "+y.ranks[L],"loot")),C==="sit"){let k=!y.sit;R(y),y.sit=k,k&&(y.action=0)}if(C==="move"&&Number.isFinite(_.x)&&Number.isFinite(_.z)){R(y);let k=Math.hypot(_.x,_.z);k>.02&&(y.action=0),k>.02&&(y.dir={x:_.x/k,z:_.z/k,run:!!_.run}),y.moveTTL=.55}if(C==="go"&&Number.isFinite(_.x)&&Number.isFinite(_.z)&&(R(y),y.action=0,y.path=Qo(y,_)),C==="home"&&(R(y),y.action=0,y.path=Qo(y,y.area?Mn[1]:{x:0,z:0})),C==="attack"||C==="lab"||C==="collect"){if(C==="collect"&&y.mining===L||L!=null&&(!Number.isInteger(L)||L<0||L>=(C==="collect"?d.length:l.length)))return;let k=[1,5].includes(_.skill)?_.skill:0;if(C==="attack"){if(y.energy<n.skills[k].cost)return f(y,"SP \u0E44\u0E21\u0E48\u0E1E\u0E2D");let W=l[L]??D0(y,l);if(!W?.hp)return f(y,"\u0E23\u0E2D\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07");R(y),U(y,{cmd:C,id:W.id,skill:k})}else R(y),U(y,{cmd:C,id:L})}}}function st(y){if(s=wd(t()),r+=y,a.step(y),!e)for(let _ of d)_.time=Math.max(0,_.time-y);for(let _ of o.values()){if(M(_,y),_.dead){_.dead=Math.max(0,_.dead-y),_.dead||Object.assign(_,{x:0,z:0,yaw:.22,hp:Sn(_),pose:"idle",hit:0,action:0});continue}_.cd=_.cd.map(q=>Math.max(0,q-y));for(let q of so)_.itemCD[q]&&(_.itemCD[q]=Math.max(0,_.itemCD[q]-y));_.wardTime=Math.max(0,_.wardTime-y),_.boostTime=Math.max(0,_.boostTime-y),_.wardTime||(_.ward=0),_.boostTime||(_.boost=0),_.energy=Math.min(wn(_),_.energy+y*ei(_).regen*(_.sit?5:bn(_)?2.5:1)),_.selected!==null&&!l[_.selected]?.hp&&(_.selected=null),_.hit=Math.max(0,_.hit-y);let C=_.pendingHit;if(C)if(!_.action||_.pose!=="attack"||Ks(_)!==C.mode||C.hand!=null&&_.punchStep==null)_.pendingHit=null;else{let q=C.hand==null?[Hn[C.mode]]:oa[_.punchStep],it=l[C.id];for(;_.pendingHit&&_.time-_.action+y+1e-8>=_.time*q[C.hand??0]&&(_.pendingHit=null,!(!it.hp||Gt(_,it)>ud(C.mode)||sn(_)!==sn(it)));)C.mode==="scan"&&(_.yaw=sr(_,it),_.beam=it.id),P(_,it,0,C.element,C.hand),C.hand===0&&it.hp&&zi(C.element,it.element)&&(C.hand=1,_.pendingHit=C)}if(_.action=_.action<=y+1e-8?0:_.action-y,_.picking!=null&&_.action<=_.time*.46){let q=a.piles.get(_.picking);_.picking=null,a.available(q,_)&&Rd(_,q)?(a.piles.delete(q.id),w(_,q.items[0].item,1)):_.running||f(_,"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E16\u0E39\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32\u0E41\u0E25\u0E49\u0E27")}if(_.beam!=null&&(!_.action||Ks(_)!=="scan")&&(_.beam=void 0),_.mining!==null){let q=d[_.mining];q.time||_.area||Gt(_,q)>1.8?R(_):_.action||(_.mining=null,q.time=18,w(_,q.item,1,!1),x(_,12))}if(_.moveTTL-=y,_.moveTTL<=0&&(_.dir=null),(_.sit||bn(_))&&(_.hp=Math.min(Sn(_),_.hp+y*(_.sit?8:2))),_.action>0||(_.running?H(_):_.task&&(_.task.cmd==="attack"||_.task.cmd==="pickup"||!_.path.length||Gt(_,_.path.at(-1))<1.31)?U(_,_.task):_.auto!=null&&U(_,{cmd:"attack",id:_.auto}),_.action>0))continue;let L=_.path[0],k=_.dir,W=!!L||k?.run;if(_.pose=_.sit?"sit":"idle",L||k){let q=L?sr(_,L):Math.atan2(k.x,k.z),it=y*1.3*(W?4.72:2.54)*(100+us(_,"speed",n))/105;if(_.yaw=q,L&&Gt(_,L)<=it)_.x=L.x,_.z=L.z,_.path.shift();else{let rt=L&&Gt(_,L);id(_,Math.sin(q)*it,Math.cos(q)*it),L&&Gt(_,L)>=rt-1e-6&&(_.path=Qo(_,_.path.at(-1)))}!_.running&&!_.task&&Gt(_,Mn[_.area])<1.32&&(R(_),_.running=!1,_.selected=null,_.area=1-_.area,_.x=0,_.z=_.area?81:23,f(_,n.maps[_.area].name)),_.walk+=y,_.pose=W?"run":"walk"}}for(let _ of l){if(_.dead){if(_.dead=Math.max(0,_.dead-y),!_.dead){let{x:rt,z:dt}=nd(c[_.id],n.monsters[_.type].zone,l,d,_);Object.assign(_,{x:rt,z:dt,homeX:rt,homeZ:dt,hp:_.max,hit:0,target:null,walking:!1,roam:null,pause:1})}continue}_.cool=Math.max(0,_.cool-y),_.hit=Math.max(0,_.hit-y);let C=o.get(_.target),L={x:_.homeX,z:_.homeZ},k=n.monsters[_.type];if((!C||!(rt=>!rt.area&&!rt.dead&&!bn(rt)&&sn(rt)===k.zone&&Gt(rt,L)<8.5)(C))&&(C=null,_.target=null),_.walking=!1,C)_.roam=null;else{if(e)continue;if(_.pause-=y,!_.roam&&_.pause<=0){let rt=va(0,Math.PI*2),dt=va(1,3.3),gt={x:L.x+Math.sin(rt)*dt,z:L.z+Math.cos(rt)*dt};!bn(gt)&&sn(gt)===k.zone&&Ze(gt.x,gt.z)?_.roam=gt:_.pause=.7}if(!_.roam)continue}let q=C??_.roam,it=Gt(_,q);if(it>(C?1.41:.14)){_.yaw=sr(_,q);let rt=Math.min(it,y*(C?1.09+k.zone*.19+_.elite*.31:.72+.07*(_.species%4))),dt=_.x,gt=_.z;id(_,Math.sin(_.yaw)*rt,Math.cos(_.yaw)*rt),(bn(_)||sn(_)!==k.zone)&&(_.x=dt,_.z=gt),_.walking=Gt(_,q)<it-1e-4,_.walking||(_.roam=null,_.pause=1)}else if(!C)_.roam=null,_.pause=va(1,4);else if(_.cool<=0){_.cool=1.61,_.yaw=sr(_,C);let rt=ei(C),dt=il(k);if(i()*100<rt.dodge||i()*100>=sl(dt.hit,rt.flee)){f(C,"\u0E2B\u0E25\u0E1A","immune");continue}let gt=Math.round(rl(k.attack*x0(k,s)+4,{defPct:rt.defPct,def:us(C,"def",n)+C.ward,pen:0})),G=Ad(gt,_.element,Fi(C,0,n));if(!G){f(C,"\u0E44\u0E23\u0E49\u0E1C\u0E25","immune");continue}C.hp=Math.max(0,C.hp-G),C.hit=.245,C.retaliate=_.id,f(C,"\u2212"+G,"hurt"),C.hp<=0&&(R(C),C.dead=3,C.selected=null,C.pendingHit=null,C.beam=void 0,C.pose="death")}}}function Mt(){return{sky:s,ground:a.snapshot(),players:[...o.values()].map(wb),enemies:l.map(({contributors:y,homeX:_,homeZ:C,pause:L,roam:k,...W})=>W),nodes:d,events:h.splice(0)}}return{add:u,players:o,enemies:l,nodes:d,events:h,step:st,input:pt,snapshot:Mt}}function*Ab(n,t=Rt,e=Date.now()){if(!n.offlineSince||!n.config?.idle)return;let i=Math.min(21600,Math.max(0,Math.floor((e-n.offlineSince)/1e3))),s=n.offlineSince;if(n.offlineSince=0,!i)return;let r=Ld(t,()=>s,!0),o=r.add("idle",n);r.input(o,{cmd:"auto",on:!0});let a=o.kills,c=0,d=0,l=0;for(let h=0;o.running&&h<i*4;h++){h%480===479&&(yield),s+=250,r.step(.25);for(let u of r.events)u.kind==="xp"&&(c+=parseInt(u.text)),u.kind==="skillxp"&&(d+=parseInt(u.text)),u.kind==="byte"&&(l+=parseInt(u.text));r.events.length=0}return Object.assign(n,Pd(o)),{seconds:i,kills:o.kills-a,xp:c,skill:d,bytes:l}}function F0(...n){let t=Ab(...n),e;do e=t.next();while(!e.done);return e.value}var B0=n=>"Offline Idle \u2022 "+Math.floor(n.seconds/60)+" \u0E19\u0E32\u0E17\u0E35 \u2022 "+n.kills+" \u0E15\u0E31\u0E27 \u2022 +"+n.xp+" EXP \u2022 +"+n.skill+" Skill EXP \u2022 +"+(n.bytes??0)+" Bytes";var Ue=(n,t)=>{try{return JSON.parse(localStorage.getItem("reo."+n))??t}catch{return t}},Dn=(n,t)=>{try{localStorage.setItem("reo."+n,JSON.stringify(t))}catch{}};function O0(n){let t,e,i,s=Ue("guest",null),r=0,o=0,a=0,c="";try{s=sessionStorage.getItem("reo.tab")||s}catch{}let d=location.protocol==="file:"||location.search.includes("solo"),l,h={state:null,id:null,mode:"connecting",wallet:null,preview:null,send:f,tick:b,enter:u};function u(M){!h.preview||l||h.mode==="reconnecting"||(l=M,h.mode="entering",e?f({cmd:"join",look:l}):g())}function f(M){t?t.input(i,M):e?.readyState===1&&e.send(JSON.stringify(M))}function p(M){if(M.patch){let A=h.state;A.sky=M.sky,M.ground&&(A.ground=M.ground);for(let v of["players","enemies","nodes"])for(let E of M[v]){let R=A[v].findIndex(S=>S.id===E.id);R<0?A[v].push(E):A[v][R]=E}A.players=A.players.filter(v=>M.online.includes(v.id))}else h.state=M;for(let A of M.events)n(A)}function x(){if(!t)return;let M=Pd(i),A=JSON.stringify(M);c!==A&&Dn("solo",M),c=A}function m(){e=null,h.mode="solo",h.preview=k0(Ue("solo",{}))}function g(){t=Ld(),h.id="solo";let M=Ue("solo",{}),A=F0(M);h.wallet=i=t.add(h.id,M),t.input(i,{...l,cmd:"look"}),x(),h.mode="solo",p(t.snapshot()),A&&t.events.push({id:i.id,kind:"loot",x:0,z:0,text:B0(A)}),addEventListener("pagehide",()=>{i.config.idle&&(i.offlineSince=Date.now()),x()}),addEventListener("pageshow",()=>{i.offlineSince=0})}function T(){e=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/world"),e.onopen=()=>f(h.id||l?{cmd:"join",token:s,look:l}:{cmd:"fitting",token:s}),e.onmessage=({data:M})=>{let A=JSON.parse(M);if(A.preview)h.preview=A.preview,h.mode="online",r=0;else if(A.id){l=void 0,Sm(A.catalog),h.wallet=A.wallet,h.id=A.id,h.mode="online",(!s||!Ue("guest",null)||s===A.token&&Ue("guest",null)===s)&&Dn("guest",A.token);try{sessionStorage.setItem("reo.tab",A.token)}catch{}s=A.token,r=0}else p(A)},e.onclose=()=>{if(!h.preview&&!h.id&&++r>=2){m();return}h.mode="reconnecting",o=performance.now()+1500}}function b(M){if(t){for(a+=M;a>=1/60;)t.step(1/60),a-=1/60;p(t.snapshot()),x()}else o&&performance.now()>o&&(o=0,T())}return d?m():T(),h}function z0(n){let t='<svg xmlns="http://www.w3.org/2000/svg" width="38" height="40" viewBox="0 0 38 40"><g stroke-linecap="round" stroke-linejoin="round" stroke="#392f52" stroke-width="1.85" fill="#fffdf2">'+n+"</g></svg>";return'url("data:image/svg+xml,'+encodeURIComponent(t)+'") 7 3, pointer'}var Eb=["M13 32C9 28 1 19 4 16Q6 13 12 20L4 6C2 1 8 0 10 4L17 15Q17 10 22 12L24 15Q26 11 30 15L32 18Q36 17 36 23Q35 30 29 34Z","M11 31 3 22Q0 16 5 16L10 20 5 7Q4 2 9 3Q11 3 15 14L14 6Q15 1 19 4L21 15 23 8Q26 4 29 9L28 17Q32 11 35 15L33 25 28 33Z","M12 32 5 24Q0 17 6 15L8 11Q11 6 16 10Q19 5 24 10Q31 8 32 15Q37 17 34 24L28 33Z"],Dd=Eb.map(n=>z0('<path d="'+n+'"/><path fill="none" stroke="#9289af" d="m16 21 3 5m2-7 3 5m2-7 3 5"/><rect x="11" y="30" width="20" height="7" rx="3.5" fill="#ffc376"/>')),Cb=z0('<path d="M5 2 15 6 30 24 23 29 7 12Z" fill="#9bedff"/><path d="m10 8 14 15" stroke="white"/><path fill="#9369be" d="m24 27 4-3 8 10-4 3Z"/><path fill="#ffca6d" d="m17 28 13-12 4 4-14 12Z"/><circle cx="26" cy="24" r="3" fill="#f07e6b"/>');function V0(n){document.documentElement.style.setProperty("--hand",Dd[0]);let t="";return(e,i)=>{let s=e==="loot"?Dd[[0,1,2,1][Math.floor(i/155)%4]]:e==="enemy"?Cb:e==="rotate"?"grabbing":Dd[0];t!==s&&(n.style.cursor=t=s)}}var H0=new Path2D("M0 -1.14 L.34 -.38 1.1 -.33 .55 .19 .69 .94 0 .59 -.69 .94 -.55 .19 -1.1 -.33 -.34 -.38Z"),G0=new Path2D("M0 1.36 L-.96 -.96 0 -.58 .96 -.96Z"),Rb=sd.map(n=>{let t=new Path2D;for(let[e,i]of n)t.lineTo(e,i);return t}),Ud=new Path2D;for(let n=-37;n<=37;n+=.25)Ud.lineTo(n,Ae(n));var _l=new Path2D(Ud);_l.lineTo(37,29);_l.lineTo(-37,29);_l.closePath();function Ml(n,t,e,i=0,s=!1){let r=n.width,o=n.height,a=n.getContext("2d"),c=e.area?s?r/34:r/27:s?Math.min(r/76,o/88):r/27,d=s?0:e.x,l=s?e.area?88:-13:e.z,h=(f,p,x,m)=>{a.fillStyle=m,a.beginPath(),a.arc(f,p,x,0,Math.PI*2),a.fill()};if(a.setTransform(1,0,0,1,0,0),a.fillStyle="#383150",a.fillRect(0,0,r,o),a.save(),a.translate(r/2,o/2),a.scale(c,c),a.rotate(i),a.translate(-d,-l),e.area){a.fillStyle="#89afb1",a.fillRect(-14,75,28,26),a.fillStyle="#d4bdad",a.fillRect(-2,75,4,26),a.fillRect(-14,86,28,4);for(let[f,p]of jo)h(f,p,2.4,"#4a4266"),h(f,p,2,"#eb9a70")}else{a.save(),a.beginPath(),a.rect(Ni.left,Ni.top,Ni.right-Ni.left,Ni.bottom-Ni.top),a.clip(),a.fillStyle="#778294",a.fillRect(-36,-55,72,84),a.fillStyle="#76658c",a.fillRect(-36,-55,72,27),a.fillStyle="#689595",a.fill(_l),a.fillStyle="#bdfbd331",a.fillRect(-10.4,-6,20.8,14),a.lineJoin="round",a.lineCap="round",a.strokeStyle="#d6c3b7",a.lineWidth=1.18;for(let f of Rb)a.stroke(f);a.strokeStyle="#326481",a.lineWidth=2.85,a.stroke(Ud);for(let f of On)a.fillStyle="#edd6ac",a.fillRect(f-1.38,Ae(f)-2.03,2.76,4.06);for(let[f,p,x]of Ui)h(f,p,x*1.19,"#353d626e"),h(f-.18,p-.29,x*.86,"#acc6cc5e");if(h(de.x,de.z,1.71,"#fff8e7"),h(de.x,de.z,1.41,"#db7658"),a.fillStyle="white",a.fillRect(de.x-.94,de.z-.26,1.88,.52),a.fillRect(de.x-.26,de.z-.94,.52,1.88),a.restore(),s){a.font="600 2.48px Fredoka",a.textAlign="center",a.lineWidth=.69,a.strokeStyle="#4b435c",a.fillStyle="#fff5df";for(let[f,p]of[11,-8.2,-30].entries()){let x=Rt.zones[f].name;a.strokeText(x,-7,p),a.fillText(x,-7,p)}}for(let f of t.nodes)f.time||(a.save(),a.translate(f.x,f.z),a.rotate(.785),a.fillStyle="#314364",a.fillRect(-.62,-.62,1.24,1.24),a.fillStyle="#8bfaff",a.fillRect(-.44,-.44,.88,.88),a.restore());for(let f of t.enemies)f.hp&&(f.elite?(a.save(),a.translate(f.x,f.z),a.fillStyle="#ffc554",a.strokeStyle="#553451",a.lineWidth=.32,a.stroke(H0),a.fill(H0),a.restore()):(h(f.x,f.z,.538,"#fff3d9"),h(f.x,f.z,.414,"#d94354")))}let u=Mn[e.area];if(h(u.x,u.z,1.35,"#49326c"),h(u.x,u.z,.96,"#83fffd"),s){a.font="600 1.55px Fredoka",a.textAlign="center",a.lineWidth=.37,a.strokeStyle="#302847",a.fillStyle="#e4ffff";let f="\u2726 "+Rt.maps[1-e.area].name;a.strokeText(f,0,u.z-1.7),a.fillText(f,0,u.z-1.7)}for(let f of t.players)e.area===f.area&&e.id!==f.id&&h(f.x,f.z,.58,"white");if(e.dig?.area===e.area){let f=(cd+.5)*hs;a.save(),a.strokeStyle="#63f6ff88",a.lineWidth=.25,a.setLineDash([.8,.6]),a.strokeRect(e.dig.ix*hs-f,e.dig.iz*hs-f,f*2,f*2),a.restore(),a.save(),a.translate(e.dig.x,e.dig.z),a.rotate(-i),h(0,0,.92,"#203a55"),h(0,0,.68,"#63f6ff"),a.fillStyle="#203a55",a.fillRect(-.12,-.42,.24,.84),a.fillRect(-.42,-.12,.84,.24),a.restore()}a.translate(e.x,e.z),a.rotate(-e.yaw),a.strokeStyle="white",a.lineWidth=.35,a.fillStyle="#272644",a.stroke(G0),a.fill(G0),a.restore()}var An="#2c3352",Ma=(n,t,e="")=>`<svg class="gear-art droid-art" data-item-art="${n}" viewBox="0 0 64 64" aria-hidden="true"><defs>${e}</defs>${t}</svg>`,co=(n,t,e=1,i=0)=>`<linearGradient id="${n}" x1="0" y1="0" x2="${e}" y2="${i}">${t.map((s,r)=>`<stop offset="${r/(t.length-1)}" stop-color="${s}"/>`).join("")}</linearGradient>`,Ib=(n,t)=>`<radialGradient id="${n}" cx=".38" cy=".34" r=".7">${t.map((e,i)=>`<stop offset="${i/(t.length-1)}" stop-color="${e}"/>`).join("")}</radialGradient>`,Pb={25:()=>Ma(25,`
    <path d="M9 44 15 27l12-7 14 3 11 12-3 13-16 5-18-3Z" fill="url(#o25)" stroke="${An}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M15 27l10 9 16-13M25 36l2 16M41 23l-1 15 12-3M40 38l-7 11" fill="none" stroke="#2c2c3e" stroke-width="1.3" opacity=".55"/>
    <path d="M17 29l7-5" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".45"/>`,co("o25",["#8c8a9b","#5a5868","#3b3a49"],1,1)),26:()=>Ma(26,`
    <path d="M8 40 24 14l14 8-8 30Z" fill="url(#o26)" stroke="${An}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M30 52 38 22l18 10-6 16Z" fill="url(#o26)" stroke="${An}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M24 14l6 38M38 22l12 26" stroke="#fff" stroke-width="1.4" opacity=".7"/>
    <path d="M16 31l7-11" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M51 10v6m-3-3h6" stroke="#cfe4ff" stroke-width="1.6" stroke-linecap="round"/>`,co("o26",["#ffffff","#c5ccdd","#8692ad"],1,1)),27:()=>Ma(27,`
    <path d="M12 22a20 20 0 0 1 40 0" fill="none" stroke="#8fd3ff" stroke-width="1.6" stroke-dasharray="2 3"/>
    <path d="M7 26a25 25 0 0 1 50 0" fill="none" stroke="#8fd3ff" stroke-width="1.3" stroke-dasharray="2 4" opacity=".6"/>
    <path d="M13 42 18 28l14-6 15 5 5 14-9 11H22Z" fill="url(#o27)" stroke="${An}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M18 28l12 7 17-8M30 35l-6 17M30 35l13 17" fill="none" stroke="#9aa4c9" stroke-width="1.3" opacity=".75"/>
    <path d="M21 30l8-5" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <circle cx="46" cy="33" r="1.6" fill="#cfe9ff"/>`,co("o27",["#7d86a8","#454d6e","#272c44"],1,1)),28:()=>Ma(28,`
    <circle cx="32" cy="34" r="24" fill="url(#o28g)"/>
    <path d="M14 44 20 22l12-10 13 8 6 20-9 12H22Z" fill="url(#o28)" stroke="${An}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M20 22l11 9 14-11M31 31l-1 21M31 31l20 9" fill="none" stroke="#ffe0b3" stroke-width="1.4" opacity=".8"/>
    <path d="M23 24l7-7" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>`,co("o28",["#ffd38a","#ff7a45","#c73a3a"],1,1)+'<radialGradient id="o28g"><stop offset=".35" stop-color="#ffb066" stop-opacity=".55"/><stop offset="1" stop-color="#ffb066" stop-opacity="0"/></radialGradient>'),29:()=>Ma(29,`
    <circle cx="32" cy="32" r="26" fill="url(#o29g)"/>
    <path d="M32 4 41 22 36 56H28L23 22Z" fill="url(#o29)" stroke="${An}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M17 18 25 30 24 52 14 44 11 28Z" fill="url(#o29b)" stroke="${An}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M47 18 53 28 50 44 40 52 39 30Z" fill="url(#o29b)" stroke="${An}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M32 4v52M23 22h18" stroke="#fff" stroke-width="1.3" opacity=".8"/>
    <path d="M29 10l-3 9" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M54 6v6m-3-3h6M9 50v4m-2-2h4" stroke="#fff6b0" stroke-width="1.6" stroke-linecap="round"/>`,co("o29",["#9ff7ff","#c7a6ff","#ffb3e1","#fff1a8"],1,1)+co("o29b",["#d3fbff","#8fb9ff","#c792ff"],1,1)+'<radialGradient id="o29g"><stop offset=".3" stop-color="#e9d7ff" stop-opacity=".7"/><stop offset="1" stop-color="#e9d7ff" stop-opacity="0"/></radialGradient>')},W0=n=>Pb[n]?.()??"";function ba(n=!1){return`<svg class="droidFace" viewBox="0 0 64 64" aria-hidden="true">
    <defs>${Ib("df",["#ffffff","#fff6df","#d9cdb5"])}</defs>
    <path d="M32 6v7" stroke="${An}" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="6" r="4" fill="#ffbe39" stroke="${An}" stroke-width="1.6"/>
    <ellipse cx="9" cy="31" rx="6" ry="9" fill="#ffbe39" stroke="${An}" stroke-width="2"/><ellipse cx="55" cy="31" rx="6" ry="9" fill="#ffbe39" stroke="${An}" stroke-width="2"/>
    <ellipse cx="32" cy="32" rx="22" ry="19" fill="url(#df)" stroke="${An}" stroke-width="2.4"/>
    <ellipse cx="32" cy="34" rx="16" ry="11" fill="#313457"/>
    <g fill="#63f6ff"><rect x="23" y="29" width="5" height="${n?3:8}" rx="2.5"/><rect x="36" y="29" width="5" height="${n?3:8}" rx="2.5"/></g>
    <ellipse cx="32" cy="52" rx="9" ry="4" fill="#ffbe39" stroke="${An}" stroke-width="1.8"/>
    ${n?'<path d="M32 56v6M26 57l-3 5M38 57l3 5" stroke="#63f6ff" stroke-width="2.4" stroke-linecap="round"/>':""}
  </svg>`}function vs(n){let t=si[n];return t?`<span class="elementTag" style="--element:${t.color}">${t.name}</span>`:""}var Lb=["orbit-shell","halo-relay","echo-visor","thermal-collar","pioneer-vest","pulse-reader","prism-cell","drift-cargo","trek-boots","link-gloves","field-band","aether-ring","rare-earth-stone","elite-core","shard-knife","dusk-saber","orbit-guard"],Db=["1.25% 2%","49.75% 2%","98.2% 2%",".75% 99.4%","49.25% 98.65%","99.65% 97.7%"];function X0(n){return`<span class="fieldIcon gear-art" style="background-position:${Db[n]}"></span>`}function bl(n){return n>=3?X0(n):`<img class="tablet-icon" src="public/tablet-${["star-punch","nova-pulse","regen"][n]}.png" alt="" draggable="false">`}var Ub=["nano-ion-cell","graphene-pulse-pack","quantum-flux-capsule","fusion-prism-core","singularity-heart"];function Hi(n){return n>=20&&n<25?`<img class="gear-art" src="./public/item-${Ub[n-20]}.png" alt="" draggable="false">`:n>=20?W0(n):n>=17?X0(n-17):`<img class="gear-art" src="./public/item-${Lb[n]}.png" alt="" draggable="false">`}var lo=["L","R"].map(n=>'<canvas class="grip" data-hand="'+n+'" width="496" height="720" aria-hidden="true"></canvas>').join("");var fe=n=>document.getElementById(n),Nb=["1234567890","QWERTYUIOP[","ASDFGHJKL;'"],kb=n=>({"[":"BracketLeft",";":"Semicolon","'":"Quote"})[n]??(/\d/.test(n)?"Digit":"Key")+n,ho=n=>n>=17?Hi(n):bl(n),rr=n=>(n>=17?Rt.items:Rt.skills)[n].name;function Y0(n,t,e){let i=Ue("bindings",{1:1,2:2,3:0,4:5,5:3,6:4,7:17,8:18,9:19}),s=Ue("rows",1),r=fe("keys"),o=fe("assign"),a=new Map;function c(f){let p=i[f],x=n();return p==null||!x?!1:(p>=17||["hp","sp","buff"].includes(Rt.skills[p].role)?t({cmd:"use",id:p,item:p>=17}):t({cmd:"attack",id:x.selected??void 0,skill:p}),!0)}function d(f){o.hidden=!1,o.replaceChildren();let p=document.createElement("strong");p.textContent="\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07 \u2022 "+f,o.append(p);for(let x of[...Rt.skills.map(m=>m.id),...so,null]){let m=document.createElement("button");x!==null&&(m.innerHTML=ho(x)),m.append(x===null?"\u0E25\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07":rr(x)),m.onclick=()=>{i[f]=x,Dn("bindings",i),o.hidden=!0,l()},o.append(m)}}function l(){r.replaceChildren(),a.clear();for(let p of Nb.slice(0,s).reverse())for(let x of p){let m=i[x],g=document.createElement("button");g.className="slot",g.dataset.key=x,g.dataset.hint=m==null?"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 \u2022 "+x:rr(m),g.setAttribute("aria-label",g.dataset.hint+" \u2022 "+x+" \u2022 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19"),g.innerHTML="<kbd>"+x+"</kbd>"+(m==null?"\uFF0B":ho(m))+'<span class="cool"></span><small></small>',g.onclick=()=>{c(x)||d(x)},g.oncontextmenu=T=>{T.preventDefault(),d(x)},a.set(kb(x),g),r.append(g)}let f=document.createElement("button");f.id="rows",f.innerHTML="TAB<br>"+(s===3?"ALL":s+"/3"),f.onclick=()=>{s=s%3+1,Dn("rows",s),l()},r.append(f),document.documentElement.style.setProperty("--rows",s)}l(),addEventListener("pointerdown",f=>{o.contains(f.target)||(o.hidden=!0)}),fe("autoPrefs").onclick=e,fe("auto").onclick=()=>t({cmd:"auto",on:!n().running});function h(f){fe("auto").setAttribute("aria-pressed",f.running);for(let p of a.values()){let x=i[p.dataset.key];if(x==null)continue;let m=x>=17?f.itemCD[x]:f.cd[x],g=m>.02?String(Math.ceil(m)):"",T=p.querySelector(".cool");T.textContent!==g&&(T.textContent=g),p.classList.toggle("empty",x>=17?!f.stock[x]:f.energy<Rt.skills[x].cost),x>=17&&(p.lastElementChild.textContent=f.stock[x])}}function u(f){let p=a.get(f.code);return!p||i[p.dataset.key]==null?!1:(f.repeat||p.click(),!0)}return{update:h,press:u}}var $0={world:"\u0E42\u0E25\u0E01",area:"\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48",party:"\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49",guild:"\u0E01\u0E34\u0E25",log:"\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19"},Sl={announcement:"\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28",system:"\u0E23\u0E30\u0E1A\u0E1A",gm:"GM"};function Z0(n,t,e){let i=[],s=fe("messages"),r=fe("chatBox"),o=fe("message"),a="area",c="";function d(){s.replaceChildren();for(let p of i){if(!Sl[p.channel]&&p.channel!==a||p.channel==="area"&&p.area!==t()?.area)continue;let x=document.createElement("div"),m=document.createElement("b");m.textContent=Sl[p.channel]??p.name??"",x.append(m,(m.textContent?"  ":"")+p.text),x.className=p.channel,s.append(x)}s.childElementCount||(s.textContent=a==="log"?"EXP \u0E41\u0E25\u0E30\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E17\u0E35\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E30\u0E41\u0E2A\u0E14\u0E07\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48":n.mode==="solo"?"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21"),s.scrollTop=s.scrollHeight}function l(){let p=t();if(!p)return;let x=Object.keys($0).filter(m=>!["party","guild"].includes(m)||p[m]);x.includes(a)||(a="area"),fe("channels").replaceChildren();for(let m of x){let g=document.createElement("button");g.textContent=$0[m],g.dataset.channel=m,g.setAttribute("aria-pressed",m===a),g.onclick=()=>{a=m,l(),a!=="log"&&o.focus()},fe("channels").append(g)}fe("sendChat").hidden=a==="log",d(),h()}function h(){if(r.hidden||!t())return;let p=t(),x=[p.party,p.guild,p.area].join(":");if(c!==x){c=x,l();return}let m=a==="world"?Math.max(0,Math.ceil((p.worldUntil-Date.now())/1e3)):0;o.disabled=fe("sendChat").lastElementChild.disabled=!!m,o.placeholder=m?"\u0E15\u0E30\u0E42\u0E01\u0E19\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 "+Math.floor(m/60)+":"+String(m%60).padStart(2,"0"):a==="world"?"\u0E15\u0E30\u0E42\u0E01\u0E19\u0E17\u0E31\u0E48\u0E27\u0E42\u0E25\u0E01 \u2022 \u0E17\u0E38\u0E01 5 \u0E19\u0E32\u0E17\u0E35":"\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u2026"}fe("chat").onclick=()=>{r.hidden=!r.hidden,fe("chat").setAttribute("aria-expanded",!r.hidden),fe("chat").classList.remove("unread"),r.hidden?o.blur():(dispatchEvent(new Event("stopmovement")),l(),a!=="log"&&o.focus())},o.onkeydown=p=>{p.key==="Escape"&&fe("chat").click(),p.stopPropagation()},fe("sendChat").onsubmit=p=>{p.preventDefault();let x=o.value.trim();x&&n.send({cmd:"say",channel:a,text:x}),o.value=""};function u(p){p.kind!=="chat"&&(p={channel:p.kind==="info"?"system":"log",text:p.text}),i.push(p),i.length>240&&i.shift(),r.hidden&&p.channel!=="log"&&fe("chat").classList.add("unread"),Sl[p.channel]&&p.kind==="chat"&&e(Sl[p.channel]+" \u2022 "+p.text),r.hidden||d()}function f(p){if(!t()?.[p]){e(p==="party"?"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E40\u0E02\u0E49\u0E32\u0E23\u0E48\u0E27\u0E21\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E40\u0E02\u0E49\u0E32\u0E23\u0E48\u0E27\u0E21\u0E01\u0E34\u0E25\u0E14\u0E4C");return}a=p,r.hidden?fe("chat").click():(l(),o.focus())}return{line:u,update:h,openGroup:f}}var q0={rain:"\u0E1D\u0E19\u0E40\u0E1A\u0E32",wind:"\u0E25\u0E21\u0E41\u0E23\u0E07",snow:"\u0E2B\u0E34\u0E21\u0E30",clear:"\u0E42\u0E1B\u0E23\u0E48\u0E07"},wl=n=>(n??0).toLocaleString("en-US");function J0(){let n=fe("more"),t=fe("extra");function e(d){n.setAttribute("aria-expanded",d),n.setAttribute("aria-label",n.dataset.hint=d?"\u0E0B\u0E48\u0E2D\u0E19\u0E17\u0E32\u0E07\u0E25\u0E31\u0E14":"\u0E41\u0E2A\u0E14\u0E07\u0E17\u0E32\u0E07\u0E25\u0E31\u0E14"),n.innerHTML=ir(d?"hide":"show"),t.hidden=!d}n.onclick=()=>{e(t.hidden),Dn("shortcutsOpen",!t.hidden)},e(Ue("shortcutsOpen",!1)),document.querySelectorAll("[data-art]").forEach(d=>d.insertAdjacentHTML("afterbegin",ir(d.dataset.art)));let i=fe("orbitIcon"),s=fe("weatherIcon");function r(d,l,h){d.dataset.kind!==l&&(d.dataset.kind=l,d.innerHTML=ir(l),d.dataset.hint=h)}let o,a=0,c;return d=>{if(d.remaining===c?.remaining&&d.night===c.night&&d.weather===c.weather)return;c=d;let l=d.night?"\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19":"\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19";r(i,d.night?"moon":"sun",l),r(s,d.weather,q0[d.weather]),o&&o!==l&&a++,o=l;let h=360*(a+1-d.remaining/1800)-90;i.style.transform="rotate("+h+"deg) translateY(calc(-1 * var(--radius))) rotate("+-h+"deg)",fe("radar").setAttribute("aria-label","\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48 \u2022 "+l+" \u2022 "+q0[d.weather])}}function K0(){let n=fe("hoverName"),t,e,i=()=>{e&&n.hidePopover(),e=t=null};return addEventListener("pointermove",s=>{s.pointerType==="mouse"&&!s.buttons?t={x:s.clientX,y:s.clientY}:i()}),addEventListener("pointerdown",i),addEventListener("blur",i),document.addEventListener("pointerleave",i),s=>{if(!t)return;let{x:r,y:o}=t,a=document.elementFromPoint(r,o),c=a?.closest("[data-hint],[data-art]"),d=c?.dataset.hint??c?.getAttribute("aria-label")??(a===fe("game")?s:null);if(!d){e&&n.hidePopover(),e=null;return}e!==d&&(n.textContent=d,e||n.showPopover(),e=d),n.style.left=Math.max(5,Math.min(innerWidth-n.offsetWidth-5,r+14))+"px",n.style.top=(o>n.offsetHeight+20?o-n.offsetHeight-12:o+19)+"px"}}var Tl=n=>document.getElementById(n),or=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Al=(n,t,e)=>`<button class="toggle" data-toggle="${n}" aria-pressed="${e}">${t}<b>${e?"ON":"OFF"}</b></button>`,Fb=(n,t)=>`<button class="pick" data-pick="${n}">${t==null?"\uFF0B \u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19":ho(t)+or(rr(t))}</button>`;function j0(n,t,e,i,s){let r=n?["\u0E2A\u0E35\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C","\u0E02\u0E2D\u0E07\u0E15\u0E01\u0E41\u0E15\u0E48\u0E07","\u0E2D\u0E31\u0E1B\u0E40\u0E01\u0E23\u0E14"]:["Basic Setup","Monster Target","Recovery","VIP"],o=n?"My Tent":"Auto Setting",a=ga(e().config);i("tablet",o,`
    ${lo}
    <div class="case"><div class="screen app">
      <header><h2>${Ce(n?"sit":"settings")}${o}</h2>
      <nav>${r.map((A,v)=>`<button data-page="${v}">${A}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${Ce("close")}</button></header>
      <section id="appPage"></section>
      <section id="register" hidden></section>
    </div></div>`),Tl("panel").dataset.theme=Ue("tabletTheme",0),Tl("sleep").onclick=s,t.send({cmd:"tablet",open:!0});let c=0,d=e().tent,l=Tl("appPage"),h=Tl("register"),u=()=>{t.send({cmd:"config",config:a}),b()};function f(A){let[v,E]=A.split("-"),R=ml(v);h.hidden=!1,h.innerHTML=`<div><div class="row"><h3>\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19</h3><button aria-label="\u0E1B\u0E34\u0E14">${Ce("close")}</button></div>
      ${R.map(S=>`<button class="pick" data-id="${S}">${ho(S)}${or(rr(S))}${S>=17?" \xD7 "+e().stock[S]:""}</button>`).join("")}
      <button class="sub" data-id="">\u0E25\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07</button></div>`,h.onclick=S=>{let w=S.target.closest("button");if(!w&&S.target!==h||(h.hidden=!0,!w?.hasAttribute("data-id")))return;let P=w.dataset.id===""?null:+w.dataset.id;E===void 0?a.recovery[v].id=P:a[v][+E]=P,u()}}function p(){return c?`<div class="preview"><h3>${r[c]}</h3><p>\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07 \u2022 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</p>
      <div class="row">${(c===1?["\u0E42\u0E04\u0E21\u0E44\u0E1F","\u0E1E\u0E23\u0E21","\u0E18\u0E07\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E17\u0E35\u0E21"]:["\u0E40\u0E15\u0E35\u0E22\u0E07\u0E1E\u0E31\u0E01","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1C\u0E25\u0E34\u0E15 SP","\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07"]).map(A=>'<button disabled class="sub">'+A+"</button>").join("")}</div></div>`:`<div class="preview"><div class="tentView" style="--fabric:${d?nr[d]:"#ffe3be"}">${Ce("sit")}</div>
      <h3>\u0E2A\u0E35\u0E1C\u0E49\u0E32\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C</h3><p>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2A\u0E35\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</p>
      <div class="colors">${nr.map((A,v)=>`<button data-color="${v}" aria-label="\u0E2A\u0E35\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C ${v+1}" style="background:${v?A:"#ffe3be"}" aria-pressed="${d===v}"></button>`).join("")}</div></div>`}function x(){let A=(v,E)=>`<section><h3>${E}</h3><div class="registerRow">${a[v].map((R,S)=>`<button class="slot" data-pick="${v}-${S}" data-hint="${R===null?E+" "+(S+1):or(rr(R))}" aria-label="${R===null?E+" "+(S+1):or(rr(R))}"><kbd>${S+1}</kbd>${R===null?"\uFF0B":ho(R)}</button>`).join("")}</div></section>`;return`<div class="row"><h3>\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E01\u0E32\u0E23\u0E15\u0E48\u0E2D\u0E2A\u0E39\u0E49</h3><button class="main" id="mode">${g0[a.mode]} \u21BB</button></div>
    ${Al("pickup","\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34",a.pickup)}
    ${A("active","Active Skills")}${A("buff","Buff Skills")}${A("item","Item Buff")}
    <p>\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 \u2022 \u0E27\u0E19\u0E08\u0E32\u0E01\u0E0B\u0E49\u0E32\u0E22\u0E44\u0E1B\u0E02\u0E27\u0E32 \u0E02\u0E49\u0E32\u0E21\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E22\u0E31\u0E07\u0E15\u0E34\u0E14\u0E04\u0E39\u0E25\u0E14\u0E32\u0E27\u0E19\u0E4C \u0E41\u0E25\u0E30\u0E15\u0E48\u0E2D\u0E1A\u0E31\u0E1F\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32</p>`}function m(){let A=new Set(t.state.enemies.map(E=>E.type)),v=e().area?[]:Rt.monsters.filter(E=>A.has(E.id));return`<div class="choices">${["\u0E2A\u0E39\u0E49\u0E21\u0E2D\u0E19\u0E17\u0E38\u0E01\u0E15\u0E31\u0E27\u0E43\u0E19\u0E41\u0E21\u0E1E","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E21\u0E2D\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E39\u0E49"].map((E,R)=>`<button data-all="${1-R}" aria-pressed="${a.all===!R}">${E}</button>`).join("")}</div>
      ${Al("counter","\u0E2A\u0E39\u0E49\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E42\u0E14\u0E19\u0E15\u0E35",a.counter)}
      <h3>${or(Rt.maps[e().area].name)}</h3>
      <div class="mobList">${v.map(E=>`<button data-type="${E.id}" aria-pressed="${a.all||a.targets.includes(E.id)}"><span>${E.elite?"\u2605 ":""}${or(E.name)} <small>Lv. ${E.level} ${E.nocturnal?"\u263E":"\u2600"}</small></span>${vs(E.element)}</button>`).join("")||"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E21\u0E2D\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07"}</div>`}function g(){return ma.map((A,v)=>{let{id:E,at:R}=a.recovery[A];return`${v%2?"":"<h3>"+(v?"SP":"HP")+"</h3>"}<div class="recover"><b>${v%2?"\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21":"\u0E2A\u0E01\u0E34\u0E25"}</b>${Fb(A,E)}
      <input type="range" data-at="${A}" min="1" max="100" value="${R}" aria-label="${A}"><output>\u2264 ${R}%</output></div>`}).join("")}function T(){let A=Object.entries(e().vault);return`${Al("idle","Offline Idle",a.idle)}
      <p>\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22 \u0E04\u0E33\u0E19\u0E27\u0E13\u0E1C\u0E25 Auto \u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 6 \u0E0A\u0E31\u0E48\u0E27\u0E42\u0E21\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21</p>
      ${Al("storage","Auto storage",a.storage)}
      <p>\u0E2A\u0E48\u0E07\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E02\u0E49\u0E32\u0E04\u0E25\u0E31\u0E07 \u0E2B\u0E32\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E43\u0E2B\u0E49 Auto \u0E40\u0E14\u0E34\u0E19\u0E40\u0E01\u0E47\u0E1A \u0E43\u0E2B\u0E49\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34\u0E43\u0E19 Basic Setup</p>
      <h3>\u0E04\u0E25\u0E31\u0E07\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25</h3><div class="mobList">${A.map(([v,E])=>`<button data-withdraw="${v}">\u0E16\u0E2D\u0E19 ${or(Rt.items[v].name)} \xD7 ${E}</button>`).join("")||"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21"}</div>`}function b(){document.querySelectorAll("[data-page]").forEach(A=>A.setAttribute("aria-pressed",+A.dataset.page===c)),l.innerHTML=n?p():[x,m,g,T][c]()}for(let A of document.querySelectorAll("[data-page]"))A.onclick=()=>{c=+A.dataset.page,l.scrollTop=0,b()};l.onclick=A=>{let v=A.target.closest("button");if(!v)return;let E=v.dataset;if(E.color!==void 0){d=+E.color,t.send({cmd:"tent",id:d}),b();return}if(E.withdraw!==void 0){t.send({cmd:"withdraw",id:+E.withdraw}),v.disabled=!0;return}if(E.pick)return f(E.pick);if(E.toggle)a[E.toggle]=!a[E.toggle];else if(E.all!==void 0)a.all=!!+E.all;else if(E.type!==void 0){let R=+E.type;a.all?(a.all=!1,a.targets=[R]):a.targets.includes(R)?a.targets=a.targets.filter(S=>S!==R):a.targets.push(R)}else if(v.id==="mode")a.mode=(a.mode+1)%3;else return;u()},l.oninput=A=>{if(!A.target.dataset.at)return;let v=+A.target.value;a.recovery[A.target.dataset.at].at=v,A.target.nextElementSibling.textContent="\u2264 "+v+"%"},l.onchange=()=>t.send({cmd:"config",config:a}),b();let M=JSON.stringify(e().vault);return()=>{if(c!==3)return;let A=JSON.stringify(e().vault);A!==M&&(M=A,b())}}var pi=n=>document.getElementById(n),uo=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Q0=n=>(Math.round(n*10)/10).toFixed(n>=10?0:1)+"%",tg=["AI-Droid Info","AI-Droid Battery"];function Nd(n){return n.dig?"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E02\u0E38\u0E14":n.droid.battery<=0?"\u0E41\u0E1A\u0E15\u0E2B\u0E21\u0E14":"\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21"}function eg(n){return(sa[sn(n.dig??n)]?.gear??[]).filter(t=>!n.owned.includes(t)&&ni(t,n.job))}function ng(n,t,e,i,s=0){let r=n.send;e("tablet","AI-Droid Setting",`
    ${lo}
    <div class="case"><div class="screen app droidApp">
      <header><h2>${ba()}AI-Droid Setting</h2>
      <nav>${tg.map((T,b)=>`<button data-page="${b}">${T}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${Ce("close")}</button></header>
      <section id="appPage"></section>
    </div></div>`),pi("panel").dataset.theme=Ue("tabletTheme",0),pi("sleep").onclick=i,r({cmd:"tablet",open:!0});let o=Math.min(s,tg.length-1),a="",c=pi("appPage"),d=(T,b)=>`<div class="droidGauge ${T}"><span>${b}</span><div class="meter"><i id="${T}Bar"></i></div><b id="${T}Text"></b></div>`;function l(T){let b=T.droid,M=!T.area&&sa[sn(T.dig??T)];if(!M)return"<h3>\u0E02\u0E38\u0E14\u0E40\u0E08\u0E2D\u0E2D\u0E30\u0E44\u0E23\u0E1A\u0E49\u0E32\u0E07</h3><p>\u0E41\u0E21\u0E1E\u0E19\u0E35\u0E49\u0E22\u0E31\u0E07\u0E02\u0E38\u0E14\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E2D\u0E2D\u0E01\u0E44\u0E1B\u0E43\u0E19\u0E40\u0E02\u0E15\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E02\u0E2D\u0E07 Gadolinium Base \u0E01\u0E48\u0E2D\u0E19</p>";let{empty:A,items:v}=gm(b.model,eg(T)),E=({item:w,kind:P,chance:N,unlock:U})=>{let O=uo(Rt.items[w].name),z=b.model<U;return`<div class="find ${P}${z?" locked":""}" data-hint="${O}">${Hi(w)}<span>${O}</span><b>${z?"Model "+U:Q0(N*100)}</b></div>`},R=v.filter(w=>b.model>=w.unlock),S=v.filter(w=>b.model<w.unlock);return`<h3>\u0E02\u0E38\u0E14\u0E40\u0E08\u0E2D\u0E43\u0E19 ${uo(M.name)} \xB7 Model ${b.model}</h3>
    <div class="findList">${R.map(E).join("")}<div class="find empty"><i aria-hidden="true">\u2205</i><span>\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E2D\u0E30\u0E44\u0E23</span><b>${Q0(A*100)}</b></div>${S.map(E).join("")}</div>
    <p>\u0E40\u0E1B\u0E2D\u0E23\u0E4C\u0E40\u0E0B\u0E47\u0E19\u0E15\u0E4C\u0E15\u0E48\u0E2D\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E0A\u0E48\u0E2D\u0E07 \xB7 \u0E21\u0E39\u0E25\u0E04\u0E48\u0E32\u0E41\u0E23\u0E48\u0E40\u0E09\u0E25\u0E35\u0E48\u0E22\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13 ${Math.round(xm(b.model))} Byte \u0E15\u0E48\u0E2D\u0E0A\u0E48\u0E2D\u0E07 \xB7 \u0E02\u0E2D\u0E07\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48\u0E41\u0E2A\u0E14\u0E07\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E0A\u0E34\u0E49\u0E19\u0E17\u0E35\u0E48\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E41\u0E25\u0E30\u0E2D\u0E32\u0E0A\u0E35\u0E1E\u0E19\u0E35\u0E49\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49</p>`}function h(){let T=t(),b=T.droid;return`<div class="droidHero">
      <div class="droidPortrait" id="droidPortrait">${ba(!!T.dig)}</div>
      <div class="droidCard">
        <label for="droidRename">AI-Droid's Name</label>
        <div class="row nameRow"><input id="droidRename" maxlength="14" autocomplete="off" spellcheck="false" value="${uo(b.name)}"><button class="main" id="rename">\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D</button></div>
        <div class="row modelRow"><span>Model Level</span><strong id="dModel"></strong></div>
        ${d("dExp","AI-Droid Exp")}
        ${d("dBat","Battery")}
      </div>
    </div>
    <button class="digButton" id="digToggle" aria-pressed="${!!T.dig}">
      <span><b>Auto Digging</b><small id="digLine"></small></span><em>${T.dig?"\u0E2B\u0E22\u0E38\u0E14\u0E02\u0E38\u0E14":"\u0E40\u0E23\u0E34\u0E48\u0E21\u0E02\u0E38\u0E14\u0E15\u0E23\u0E07\u0E19\u0E35\u0E49"}</em>
    </button>
    <div class="recover shareRow"><b>Exp Sharing</b><input type="range" id="share" min="0" max="${na}" value="${b.share}" aria-label="\u0E40\u0E1B\u0E2D\u0E23\u0E4C\u0E40\u0E0B\u0E47\u0E19\u0E15\u0E4C EXP \u0E17\u0E35\u0E48\u0E41\u0E0A\u0E23\u0E4C\u0E43\u0E2B\u0E49 AI-Droid"><output id="shareOut">${b.share}%</output></div>
    <small class="shareNote" id="shareExample"></small>
    ${l(T)}`}function u(){let T=t(),b=T.droid;return`${d("dBat","Battery")}
    <h3>\u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</h3>
    <div class="recover atRow"><b>\u0E40\u0E15\u0E34\u0E21\u0E40\u0E21\u0E37\u0E48\u0E2D</b><input type="range" id="chargeAt" min="1" max="95" value="${b.at}" aria-label="\u0E40\u0E15\u0E34\u0E21\u0E41\u0E1A\u0E15\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E40\u0E2B\u0E25\u0E37\u0E2D"><output id="atOut">\u2264 ${b.at}%</output></div>
    <div class="cellList">${De.map(M=>{let A=b.cells.includes(M),v=T.stock[M]??0,E=Rt.items[M];return`<div class="cellRow" data-hint="${uo(E.name)}">${Hi(M)}
        <span><b>${uo(E.name)}</b><small>+${Jr(M)}% \xB7 \u0E21\u0E35 \xD7 ${v}</small></span>
        <button class="toggle mini" data-cell="${M}" aria-pressed="${A}" aria-label="\u0E43\u0E0A\u0E49 ${uo(E.name)} \u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34">\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34<b>${A?"ON":"OFF"}</b></button>
        <button class="main" data-charge="${M}" ${!v||b.battery>=100?"disabled":""}>\u0E0A\u0E32\u0E23\u0E4C\u0E08</button></div>`}).join("")}</div>
    <p>\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E41\u0E1A\u0E15\u0E25\u0E14\u0E16\u0E36\u0E07\u0E04\u0E48\u0E32\u0E17\u0E35\u0E48\u0E15\u0E31\u0E49\u0E07 \u0E23\u0E30\u0E1A\u0E1A\u0E43\u0E0A\u0E49\u0E41\u0E1A\u0E15\u0E01\u0E49\u0E2D\u0E19\u0E40\u0E25\u0E47\u0E01\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34\u0E44\u0E27\u0E49\u0E41\u0E25\u0E30\u0E21\u0E35\u0E43\u0E19\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32\u0E01\u0E48\u0E2D\u0E19 AI-Droid \u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E40\u0E2D\u0E07\u0E0A\u0E49\u0E32 \u0E46 1% \u0E17\u0E38\u0E01 6 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35\u0E02\u0E13\u0E30\u0E2D\u0E22\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E04\u0E38\u0E13\u0E43\u0E19\u0E25\u0E32\u0E19\u0E27\u0E34\u0E08\u0E31\u0E22\u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07</p>
    <div class="record shopNote"><b>\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07</b><p>\u0E0B\u0E37\u0E49\u0E2D\u0E41\u0E1A\u0E15\u0E40\u0E15\u0E2D\u0E23\u0E35\u0E48\u0E17\u0E31\u0E49\u0E07 5 \u0E02\u0E19\u0E32\u0E14\u0E44\u0E14\u0E49\u0E17\u0E35\u0E48\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32\u0E43\u0E19 Gadolinium Settlement \u0E40\u0E23\u0E47\u0E27 \u0E46 \u0E19\u0E35\u0E49 \xB7 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35 NPC \u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32</p></div>`}let f=T=>[o,T.droid.model,!!T.dig,T.job,eg(T).join(),T.area,sn(T.dig??T),T.droid.cells.join(),...De.map(b=>T.stock[b]??0),T.droid.battery>=100].join(":");function p(){let T=t();a=f(T),document.querySelectorAll("[data-page]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.page===o)),c.innerHTML=[h,u][o](),g(!0)}let x=(T,b)=>{let M=pi(T);M&&M.textContent!==b&&(M.textContent=b)},m=(T,b)=>{let M=pi(T+"Bar");M&&(M.style.width=Math.max(0,Math.min(1,b))*100+"%")};function g(T=!1){let b=t(),M=b.droid;if(!T&&f(b)!==a)return p();let A=M.model>=ki;x("dModel","Lv. "+M.model+" / "+ki),m("dExp",A?1:M.exp/Js(M.model)),x("dExpText",A?"MAX":M.exp+" / "+Js(M.model)),m("dBat",M.battery/100),x("dBatText",Math.ceil(M.battery)+"%"),pi("dBatBar")?.parentElement.parentElement.classList.toggle("low",M.battery<=M.at),b.dig?x("digLine","\u0E02\u0E38\u0E14\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48 "+(b.dig.cells+1)+" \xB7 \u0E2D\u0E35\u0E01 "+Math.max(0,Math.ceil(ia-b.dig.time))+" \u0E27\u0E34 \xB7 \u0E1E\u0E1A\u0E02\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27 "+b.dig.finds+" \u0E0A\u0E34\u0E49\u0E19"):x("digLine",M.battery<=0?"\u0E41\u0E1A\u0E15\u0E2B\u0E21\u0E14 \xB7 \u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E01\u0E48\u0E2D\u0E19\u0E2A\u0E31\u0E48\u0E07\u0E02\u0E38\u0E14":"\u0E02\u0E38\u0E14\u0E23\u0E2D\u0E1A\u0E08\u0E38\u0E14\u0E17\u0E35\u0E48\u0E04\u0E38\u0E13\u0E22\u0E37\u0E19 \u0E17\u0E35\u0E25\u0E30\u0E0A\u0E48\u0E2D\u0E07 \u0E44\u0E21\u0E48\u0E0B\u0E49\u0E33\u0E0A\u0E48\u0E2D\u0E07\u0E40\u0E14\u0E34\u0E21");let v=+(pi("share")?.value??M.share),E=100,R=E-Math.round(E*v/100);x("shareExample",v?"\u0E44\u0E14\u0E49 100 EXP \u2192 \u0E04\u0E38\u0E13 "+R+" \xB7 "+M.name+" "+(E-R)+" (Skill EXP \u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E2B\u0E31\u0E01)":"\u0E44\u0E21\u0E48\u0E41\u0E0A\u0E23\u0E4C \xB7 "+M.name+" \u0E44\u0E14\u0E49 EXP \u0E08\u0E32\u0E01\u0E01\u0E32\u0E23\u0E02\u0E38\u0E14\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19")}for(let T of document.querySelectorAll("[data-page]"))T.onclick=()=>{o=+T.dataset.page,c.scrollTop=0,p()};return c.onclick=T=>{let b=T.target.closest("button");if(!b)return;let M=t(),A=M.droid;if(b.id==="rename"){let v=pi("droidRename"),E=ra(v.value);if(!E){v.setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07 - \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),v.reportValidity();return}r({cmd:"droid",op:"name",name:E}),b.textContent="\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27"}else if(b.id==="digToggle")r({cmd:"droid",op:"dig",on:!M.dig});else if(b.dataset.cell){let v=+b.dataset.cell;r({cmd:"droid",op:"cells",ids:A.cells.includes(v)?A.cells.filter(E=>E!==v):[...A.cells,v]})}else b.dataset.charge&&(r({cmd:"droid",op:"charge",id:+b.dataset.charge}),b.disabled=!0)},c.oninput=T=>{T.target.id==="share"?(x("shareOut",T.target.value+"%"),g(!0)):T.target.id==="chargeAt"?x("atOut","\u2264 "+T.target.value+"%"):T.target.id==="droidRename"&&(T.target.setCustomValidity(""),pi("rename").textContent="\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D")},c.onchange=T=>{T.target.id==="share"?r({cmd:"droid",op:"share",value:+T.target.value}):T.target.id==="chargeAt"&&r({cmd:"droid",op:"at",value:+T.target.value})},c.onkeydown=T=>{T.target.id==="droidRename"&&T.key==="Enter"&&(T.preventDefault(),pi("rename").click())},p(),()=>g()}var hn=n=>document.getElementById(n),Gi=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Bb=["\u0E42\u0E14\u0E21\u0E43\u0E2A\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2D\u0E2D\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E40\u0E02\u0E15\u0E2A\u0E1B\u0E2D\u0E23\u0E4C","\u0E2A\u0E48\u0E07\u0E15\u0E48\u0E2D\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07 Nova Pulse","\u0E40\u0E25\u0E19\u0E2A\u0E4C\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E17\u0E35\u0E48\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E23\u0E31\u0E01\u0E29\u0E32\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E02\u0E49\u0E32\u0E21\u0E40\u0E02\u0E15\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1A\u0E38\u0E41\u0E1C\u0E48\u0E19\u0E23\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E22\u0E34\u0E07\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34 \u0E41\u0E25\u0E30\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07 Nova Pulse","\u0E1A\u0E23\u0E23\u0E08\u0E38\u0E1C\u0E25\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E23\u0E30\u0E1A\u0E1A\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 Regen","\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32\u0E14\u0E49\u0E32\u0E19\u0E02\u0E49\u0E32\u0E07\u0E41\u0E25\u0E30\u0E2A\u0E19\u0E31\u0E1A\u0E40\u0E02\u0E48\u0E32\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E44\u0E01\u0E25","\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27\u0E43\u0E19\u0E01\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E41\u0E25\u0E30\u0E27\u0E34\u0E48\u0E07","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19","\u0E1B\u0E23\u0E31\u0E1A\u0E2A\u0E21\u0E14\u0E38\u0E25\u0E01\u0E32\u0E23\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39\u0E14\u0E49\u0E27\u0E22 Regen","\u0E2A\u0E48\u0E07 Elite Core \u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32 Quests \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19","\u0E40\u0E01\u0E47\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E25\u0E38\u0E48\u0E21\u0E1C\u0E25\u0E36\u0E01\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E19\u0E33\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E32\u0E23\u0E01\u0E33\u0E08\u0E31\u0E14 Elite \u0E43\u0E0A\u0E49\u0E2A\u0E48\u0E07\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Dusk Saber \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Shard Knife \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E27\u0E21\u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E21\u0E35\u0E14\u0E2B\u0E23\u0E37\u0E2D\u0E14\u0E32\u0E1A\u0E44\u0E14\u0E49\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E2D\u0E07\u0E41\u0E1A\u0E1A"],Ob=["\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14","\u0E02\u0E2D\u0E07\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","Gears","\u0E02\u0E22\u0E30","\u0E02\u0E2D\u0E07\u0E40\u0E04\u0E27\u0E2A","\u0E41\u0E23\u0E48"],ig=["\u0E0A\u0E37\u0E48\u0E2D","\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17","\u0E23\u0E32\u0E04\u0E32","\u0E04\u0E27\u0E32\u0E21\u0E41\u0E23\u0E23\u0E4C"],zb=[120,230,170,80,140,180,135,75,125,115,190,950,20,450,340,550,290],Vb=[1,2,2,1,1,2,2,1,2,1,2,4,1,3,2,3,2],kd=n=>Rt.items[n].price??zb[n]??ol[n-20]??0,Fd=n=>Rt.items[n].rarity??Vb[n]??nm[n-20]??1,sg=n=>n.slot?2:{usable:1,battery:1,junk:3,quest:4,ore:5}[n.category]??4;function rg(n,t,e){let i=null,s=!1,r,o=0,a=0,c="",d=0,l=g=>g>=17?n().stock[g]:g===12?n().stone:g===13?n().cores:Number(n().owned.includes(g)),h=g=>Hi(g);function u(){let g=n();hn("mounts").innerHTML=ds.map((T,b)=>{let M=g.gear.find(R=>Rt.items[R].slot===T),A=M!==void 0,v=T+" \xB7 "+(A?Rt.items[M].name:"\u0E27\u0E48\u0E32\u0E07"),E=M??(g.job&&b===5?15:g.job&&b===6?16:b);return`<button class="mount ${A?"on":""}" data-slot="${b}" ${A?'data-item="'+M+'"':""} data-hint="${Gi(A?Rt.items[M].name:v)}" aria-label="${Gi(v)}">${h(E)}</button>`}).join(""),document.querySelectorAll(".mount").forEach(T=>T.onclick=()=>{let b=+T.dataset.slot,M=T.dataset.item??g.owned.find(A=>ni(A,g.job)&&Rt.items[A].slot===ds[b])??(g.job&&b===5?15:g.job&&b===6?16:b);f(Number(M))})}function f(g){Date.now()<o||(i=g,s=!1,x())}function p(){i=null,s=!1}function x(){let g=n(),T=hn("pageContent"),b=i;if(b!==null){let M=Rt.items[b],A=g.gear.includes(b),v=l(b),E=g.gear.find(U=>Rt.items[U].slot===M.slot&&U!==b),R=!v&&M.slot&&b!==11,S=De.includes(b),w=ls.includes(b),P=M.slot?Mm[M.stat]+" +"+M.value:(S?"\u0E41\u0E1A\u0E15 +"+Jr(b)+"% \xB7 ":"")+"\xD7 "+v,N=b>=17?"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E":b>=14?"Vanguard":b===5||b===6?"Beginner":"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E";T.innerHTML=`<button class="return" id="inventoryBack">${Ce("back")} \u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32</button>
      <article class="item-info"><div class="item-figure" ${v?'data-item="'+b+'"':""}>${h(b)}</div>
      <div><small>${M.slot||(S?"AI-Droid Battery":w?"AI-Droid Ore":b>=17?"Consumable":"Quest item")} \xB7 ${N}</small><h3>${Gi(M.name)}</h3>
      <b>${P}</b> ${vs(M.element)}<p>${Gi(M.description)}</p><small>${kd(b)} Byte \xB7 ${["","Common","Uncommon","Rare","Epic","Legendary"][Fd(b)]}</small></div></article>
      <p class="description">${Gi(Bb[b]||(S?"\u0E01\u0E14\u0E0A\u0E32\u0E23\u0E4C\u0E08 AI-Droid \u0E44\u0E14\u0E49\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E1B\u0E34\u0E14\u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34\u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32 AI-Droid Battery":w?"AI-Droid \u0E02\u0E38\u0E14\u0E44\u0E14\u0E49\u0E08\u0E32\u0E01 Auto Digging \xB7 \u0E22\u0E34\u0E48\u0E07 Model \u0E2A\u0E39\u0E07\u0E22\u0E34\u0E48\u0E07\u0E1E\u0E1A\u0E41\u0E23\u0E48\u0E2B\u0E32\u0E22\u0E32\u0E01\u0E1A\u0E48\u0E2D\u0E22\u0E02\u0E36\u0E49\u0E19 \xB7 \u0E02\u0E32\u0E22\u0E44\u0E14\u0E49\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E40\u0E1B\u0E34\u0E14":M.description))}${E!==void 0?" \xB7 \u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E08\u0E30\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48 "+Gi(Rt.items[E].name):""}</p>
      ${s?`<div role="alertdialog" aria-label="\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E17\u0E34\u0E49\u0E07" class="discard-box"><b>\u0E17\u0E34\u0E49\u0E07 ${Gi(M.name)} 1 \u0E0A\u0E34\u0E49\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48</b>
      <p>\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E08\u0E30\u0E16\u0E39\u0E01\u0E25\u0E1A\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E41\u0E25\u0E30\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32 \u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49</p><div class="row"><button class="sub" id="keep">\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</button><button class="main hot" id="discard">\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E17\u0E34\u0E49\u0E07</button></div></div>`:`<div class="row info-actions">${v?'<button id="askDrop" class="sub">\u0E17\u0E34\u0E49\u0E07\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21</button>':""}
      <button class="main" id="equip" ${R||w||S&&(!v||g.droid.battery>=100)?"disabled":""}>${S?g.droid.battery>=100?"\u0E41\u0E1A\u0E15 AI-Droid \u0E40\u0E15\u0E47\u0E21":"\u0E0A\u0E32\u0E23\u0E4C\u0E08 AI-Droid":w?"\u0E02\u0E32\u0E22\u0E17\u0E35\u0E48\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07 \xB7 \u0E40\u0E23\u0E47\u0E27 \u0E46 \u0E19\u0E35\u0E49":v&&b>=17?"\u0E43\u0E0A\u0E49\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21":R?"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E43\u0E19\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32":!v||!M.slot?"\u0E14\u0E39\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08":A?"\u0E16\u0E2D\u0E14\u0E2D\u0E2D\u0E01":"\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"}</button></div>`}`,hn("inventoryBack").onclick=()=>{p(),x()},s?(hn("keep").onclick=()=>{s=!1,x()},hn("discard").onclick=()=>{t({cmd:"discard",id:b,confirm:!0}),p(),x()},hn("keep").focus()):(hn("askDrop")&&(hn("askDrop").onclick=()=>{s=!0,x()}),hn("equip").onclick=()=>S?t({cmd:"droid",op:"charge",id:b}):v&&b>=17?t({cmd:"use",id:b,item:!0}):v&&M.slot?t({cmd:"gear",id:b,equip:!A}):e(2))}else{let M=(S,w)=>Rt.items[S].name.localeCompare(Rt.items[w].name),A=S=>sg(Rt.items[S])*100+ds.indexOf(Rt.items[S].slot),v=[M,(S,w)=>A(S)-A(w),(S,w)=>kd(w)-kd(S),(S,w)=>Fd(w)-Fd(S)],E=[...g.owned.filter(S=>ni(S,g.job)),12,13,17,18,19,...De,...ls].filter(S=>{let w=Rt.items[S];return l(S)&&(!a||sg(w)===a)&&(a!==2||!c||w.slot===c)}).sort((S,w)=>v[d](S,w)||M(S,w)),R=S=>{let w=Rt.items[S],P=g.gear.includes(S);return`<button class="stored ${P?"equipped":""}" data-item="${S}" data-gear="${S}" data-hint="${Gi(w.name)}" aria-label="${Gi(w.name)}${P?" \u0E2A\u0E27\u0E21\u0E2D\u0E22\u0E39\u0E48":""}">${h(S)}${w.slot?"":"<b>\xD7 "+l(S)+"</b>"}</button>`};T.innerHTML=`<div class="filters">${Ob.map((S,w)=>`<button data-filter="${w}" aria-pressed="${a===w}">${S}</button>`).join("")}</div>
        <div class="sortRow">${a===2?`<select id="gearSlot" aria-label="\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"><option value="">\u0E17\u0E38\u0E01\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07</option>${ds.map(S=>`<option ${c===S?"selected":""}>${S}</option>`).join("")}</select>`:`<small>${E.length} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23</small>`}
        <button id="sortBag">\u0E40\u0E23\u0E35\u0E22\u0E07\u0E15\u0E32\u0E21${ig[d]}</button></div>
        ${E.length?`<div class="pack">${E.map(R).join("")}</div>`:'<p class="emptyBag">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E43\u0E19\u0E2B\u0E21\u0E27\u0E14\u0E19\u0E35\u0E49</p>'}
        <p>\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 \xB7 \u0E25\u0E32\u0E01\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48</p>`,T.querySelectorAll("[data-item]").forEach(S=>S.onclick=()=>f(+S.dataset.item)),T.querySelectorAll("[data-filter]").forEach(S=>S.onclick=()=>{a=+S.dataset.filter,c="",x()}),hn("gearSlot")&&(hn("gearSlot").onchange=S=>{c=S.target.value,x()}),hn("sortBag").onclick=()=>{d=(d+1)%ig.length,x()}}hn("readout").scrollTop=0}function m(){let g=hn("body");r=null,a=0,c="";let T=hn("readout");T.addEventListener("click",M=>{Date.now()<o&&M.stopImmediatePropagation()},!0),g.onpointerdown=M=>{if(r||M.button!==0||M.target.closest("select"))return;o=0;let A=M.target.closest("[data-item]"),v=T.contains(M.target);if(!v&&!A)return;let E=A&&!s&&l(+A.dataset.item)?+A.dataset.item:null;M.target.setPointerCapture(M.pointerId),r={x:M.clientX,y:M.clientY,id:E,from:!!A?.hasAttribute("data-slot"),pid:M.pointerId,scroll:v,el:A}};let b=M=>{if(!r||M.pointerId!==r.pid)return;let A=r;if(r=null,!A.ghost&&!A.panning||(o=Date.now()+210,A.panning)||(A.ghost.remove(),g.classList.remove("dragging"),g.querySelectorAll(".valid,.over").forEach(E=>E.classList.remove("valid","over")),M.type!=="pointerup"))return;let v=document.elementFromPoint(M.clientX,M.clientY);if(v?.closest(".bio")){let E=v.closest("[data-slot]")?.dataset.slot;Rt.items[A.id].slot&&(E===void 0||ds[E]===Rt.items[A.id].slot)&&t({cmd:"gear",id:A.id,equip:!0})}else A.from&&v?.closest("#readout")&&t({cmd:"gear",id:A.id,equip:!1})};g.onpointermove=M=>{if(!r||M.pointerId!==r.pid)return;if(!r.ghost){if(!r.panning&&Math.hypot(M.clientX-r.x,M.clientY-r.y)<8)return;if(r.scroll&&(r.panning||r.id===null||T.scrollHeight>T.clientHeight&&Math.abs(M.clientY-r.y)>Math.abs(M.clientX-r.x))){r.panning=!0;return}if(r.id===null)return;r.el.setPointerCapture(M.pointerId);let v=r.ghost=document.createElement("div");v.className="held-item",v.innerHTML=h(r.id),g.append(v),g.classList.add("dragging"),g.querySelector('[data-slot="'+ds.indexOf(Rt.items[r.id].slot)+'"]')?.classList.add("valid")}let A=g.getBoundingClientRect();r.ghost.style.transform="translate("+(M.clientX-A.left-31)+"px,"+(M.clientY-A.top-31)+"px)"},g.onpointercancel=g.onpointerup=b,g.onlostpointercapture=M=>{M.buttons||b(M)}}return{render:x,reset:p,ring:u,bind:m}}var ge=n=>document.getElementById(n),Hb=["Inventory","Stats","Quests","Skills"],Gb=["Inventory","Stats","Research log","Skills"],og=[{key:"bytes",name:"Byte",icon:"scandium"},{key:"tokens",name:"Token",icon:"yttrium"}],Wb=n=>`<img class="tablet-icon" src="public/tablet-${n}.png" alt="" draggable="false">`,El=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Xb(){let n=["wind","water","fire","earth","spirit","holy","dark","neutral"],t=n.map(i=>`<th scope="col"><span>${si[i].name}</span></th>`).join(""),e=n.map(i=>{let s=n.map(r=>{let o=zi(i,r);return`<td data-factor="${o}">${o===1?"\u2013":o===.5?"\xBD":"\xD7"+o}</td>`});return`<tr><th scope="row">${vs(i)}</th>${s.join("")}</tr>`});return`<table><thead><tr><th>\u0E42\u0E08\u0E21\u0E15\u0E35 \u2193</th>${t}</tr></thead><tbody>${e.join("")}</tbody></table>`}function ag({view:n,client:t,self:e,close:i,navigate:s}){let r=n.options,o=t.send,a=0,c,d=!1,l=rg(e,o,m),h=()=>{let A=e();ge("career").textContent=Kr[A.job],ge("owner").textContent=A.name,ge("level").textContent="Lv. "+A.lv;for(let{key:v}of og)ge(v).textContent=wl(t.wallet?.[v]);ge("mana")&&(ge("mana").textContent=Math.floor(A.energy)+" / "+wn(A)),ge("life")&&(ge("life").textContent=Math.ceil(A.hp)+" / "+Sn(A))};function u(A){let v=e(),E=t.state.enemies.filter(w=>w.hp&&!!w.elite==(A===2)),R=v.lv+(A===2?3:0),S=w=>Math.max(0,w.level-R)*120+Math.hypot(w.x-v.x,w.z-v.z);return E.sort((w,P)=>S(w)-S(P))[0]}function f(){let A=e();ge("pageContent").innerHTML=`<div class="taskList">${Rt.quests.map(v=>{let E=A[v.field],R=E>=v.goal,S=v.id&&!R?u(v.id):null,w=S?" \xB7 "+El(Rt.monsters[S.type].name)+" Lv. "+S.level:"";return`<div class="record"><div class="row"><b>${El(v.name)}</b><strong>+${v.xp} XP</strong></div>
       <p>${El(v.objective)} \xB7 ${Math.min(E,v.goal)} / ${v.goal}${w}</p>
       <div class="row"><div class="meter"><i style="width:${Math.min(E/v.goal,1)*100}%"></i></div>
       <button class="main ${R?"hot":""}" ${v.id===0?'id="navigate"':""} data-job="${v.id}">${v.id===0?R?"\u0E44\u0E1B\u0E2A\u0E48\u0E07\u0E17\u0E35\u0E48\u0E10\u0E32\u0E19":"\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19":R?"\u0E23\u0E31\u0E1A\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25":S?v.id===2?"\u0E04\u0E49\u0E19\u0E2B\u0E32 Elite":"\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22":"\u0E23\u0E2D\u0E40\u0E01\u0E34\u0E14\u0E43\u0E2B\u0E21\u0E48"}</button></div></div>`}).join("")}</div><p>\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22\u0E41\u0E25\u0E49\u0E27 ${A.research} \u0E04\u0E23\u0E31\u0E49\u0E07 \xB7 \u0E2A\u0E48\u0E07 Elite Core \u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A Aether Ring</p>`,ge("navigate").onclick=s;for(let v of[1,2])document.querySelector('[data-job="'+v+'"]').onclick=()=>{let E=e(),R=Rt.quests[v];if(E[R.field]>=R.goal)o({cmd:"claim",id:v});else{let S=u(v);if(!S){T();return}o({cmd:"attack",id:S.id}),i()}}}function p(){let A=e();ge("pageContent").innerHTML=`<div class="row"><b>\u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D</b><strong>${A.sp} \u0E41\u0E15\u0E49\u0E21</strong></div>
      <div class="taskList">${Rt.skills.map(v=>`<div class="line">
       <div class="ability ability${v.id}">${bl(v.id)}</div><div><b>${El(v.name)} \xB7 Lv. ${A.ranks[v.id]} / ${v.max_rank}</b> ${v.id===0||v.role==="active"?vs(Fi(A,v.id)):""}
        <p>${["\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E1E\u0E25\u0E31\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27","\u0E1F\u0E37\u0E49\u0E19 HP","\u0E1F\u0E37\u0E49\u0E19 SP","DEF 30 \u0E27\u0E34 +","\u0E42\u0E08\u0E21\u0E15\u0E35\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25"][v.id]} ${js(A,v.id)} \xB7 ${v.cost} SP \xB7 ${v.cooldown} \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35</p></div>
       <button class="main upgrade" ${A.sp<1||A.ranks[v.id]>=v.max_rank?"disabled":""}>${A.ranks[v.id]>=v.max_rank?"MAX":"+1"}</button></div>`).join("")}</div>
      <p>\u0E40\u0E21\u0E37\u0E48\u0E2D Base Level \u0E2B\u0E23\u0E37\u0E2D Skill Level \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E30\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21 \u0E2D\u0E31\u0E1B\u0E2A\u0E01\u0E34\u0E25\u0E44\u0E14\u0E49\u0E08\u0E19\u0E16\u0E36\u0E07\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14</p>`,document.querySelectorAll(".upgrade").forEach((v,E)=>v.onclick=()=>{o({cmd:"up",id:E}),v.disabled=!0})}function x(){let A=e(),v=Tm(A),E=ei(A),R=Zs(A),S=(U,O)=>`<div class="line"><span>${U}</span><b>${O}</b></div>`,w=(U,O=0)=>U.toFixed(O),P=us(A,"def")+(A.ward||0);ge("pageContent").innerHTML=`<div class="row statHead"><b>\u0E41\u0E15\u0E49\u0E21\u0E04\u0E48\u0E32\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D</b><strong>${R} \u0E41\u0E15\u0E49\u0E21</strong><button class="main" id="respec" ${R===nl(A.lv)?"disabled":""}>\u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15\u0E1F\u0E23\u0E35</button></div>
      <div class="taskList statList">${as.map(U=>{let O=jp[U],z=A.stats[U],V=ea(z),J=z>=cs;return`<div class="line stat-${U}"><span class="statChip">${O.short}</span>
          <div><b>${O.name} <small>${O.th}</small></b><p>${O.tip}</p></div>
          <strong class="statValue">${z}</strong>
          <span class="statCost">${J?"MAX":"\u0E43\u0E0A\u0E49 "+V}</span>
          <button class="main raise" data-key="${U}" data-n="1" ${J||R<V?"disabled":""} aria-label="\u0E40\u0E1E\u0E34\u0E48\u0E21 ${O.name} 1">+1</button>
          <button class="main raise" data-key="${U}" data-n="10" ${J||R<V?"disabled":""} aria-label="\u0E40\u0E1E\u0E34\u0E48\u0E21 ${O.name} \u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 10">+10</button></div>`}).join("")}</div>
      <p>Lv. 1 \u0E21\u0E35 50 \u0E41\u0E15\u0E49\u0E21 \u0E40\u0E25\u0E40\u0E27\u0E25\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E44\u0E14\u0E49 floor(\u0E40\u0E25\u0E40\u0E27\u0E25 \xF7 5) + 6 \u0E41\u0E15\u0E49\u0E21 \u0E04\u0E48\u0E32\u0E17\u0E35\u0E48\u0E2A\u0E39\u0E07\u0E02\u0E36\u0E49\u0E19\u0E43\u0E0A\u0E49\u0E41\u0E15\u0E49\u0E21\u0E15\u0E48\u0E2D\u0E02\u0E31\u0E49\u0E19\u0E21\u0E32\u0E01\u0E02\u0E36\u0E49\u0E19 \u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15\u0E44\u0E14\u0E49\u0E1F\u0E23\u0E35\u0E44\u0E21\u0E48\u0E08\u0E33\u0E01\u0E31\u0E14\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E17\u0E14\u0E25\u0E2D\u0E07\u0E23\u0E30\u0E1A\u0E1A</p>
      <h3>\u0E04\u0E48\u0E32\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E22\u0E48\u0E2D\u0E22</h3>
      <div class="statGrid subStats">
        ${S("ATK \u0E15\u0E35\u0E43\u0E01\u0E25\u0E49 / \u0E44\u0E01\u0E25",w(E.melee)+" / "+w(E.ranged))}${S("MATK",w(E.matkMin)+" ~ "+w(E.matkMax))}
        ${S("HP",'<span id="life"></span>')}${S("SP \xB7 Regen",'<span id="mana"></span> \xB7 '+w(E.regen,1)+"/\u0E27\u0E34")}
        ${S("DEF % / +\u0E2B\u0E19\u0E48\u0E27\u0E22",w(E.defPct,1)+"% / "+P)}${S("MDEF % / +\u0E2B\u0E19\u0E48\u0E27\u0E22",w(E.mdefPct,1)+"% / 0")}
        ${S("ASPD","+"+w(E.aspdPct,1)+"%")}${S("Hit / Flee",w(E.hit)+" / "+w(E.flee))}
        ${S("\u0E2D\u0E31\u0E15\u0E23\u0E32\u0E04\u0E23\u0E34 / \u0E14\u0E32\u0E40\u0E21\u0E08\u0E04\u0E23\u0E34",w(E.critRate,1)+"% / \xD7"+w(E.critMult,2))}${S("Overload / \u0E14\u0E32\u0E40\u0E21\u0E08",w(E.overRate,1)+"% / \xD7"+w(E.overMult,2))}
        ${S("\u0E40\u0E08\u0E32\u0E30 DEF / MDEF",w(E.pen,1)+"% / "+w(E.mpen,1)+"%")}${S("\u0E2B\u0E25\u0E1A / \u0E41\u0E21\u0E48\u0E19\u0E22\u0E33\u0E2A\u0E21\u0E1A\u0E39\u0E23\u0E13\u0E4C",w(E.dodge,1)+"% / "+w(E.sure,1)+"%")}
      </div>
      <h3>\u0E2A\u0E01\u0E34\u0E25\u0E41\u0E25\u0E30\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C</h3>
      <div class="statGrid">${S("Skill Lv. "+A.skillLevel,A.skillExp+" / "+er(A.skillLevel))}${S("XP",A.xp+" / "+ao(A.lv))}
        ${S("Star Punch",v.atk)}${S("Nova Pulse",js(A,1))}${S("\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27\u0E40\u0E14\u0E34\u0E19",v.speed+"%")}${S("Skill Points",A.sp)}</div>
      <details id="elementChart" ${d?"open":""}>
      <summary><span>\u0E18\u0E32\u0E15\u0E38\u0E2D\u0E32\u0E27\u0E38\u0E18 ${vs(Fi(A))}</span><span>\u0E15\u0E32\u0E23\u0E32\u0E07\u0E18\u0E32\u0E15\u0E38</span></summary>
      <p>\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E18\u0E32\u0E15\u0E38\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E41\u0E25\u0E30\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19 \u0E2A\u0E01\u0E34\u0E25\u0E42\u0E08\u0E21\u0E15\u0E35\u0E43\u0E0A\u0E49\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E2A\u0E01\u0E34\u0E25\u0E40\u0E2D\u0E07 \u0E18\u0E32\u0E15\u0E38\u0E04\u0E39\u0E13\u0E2B\u0E25\u0E31\u0E07\u0E2A\u0E38\u0E14\u0E2B\u0E25\u0E31\u0E07\u0E2B\u0E31\u0E01\u0E40\u0E01\u0E23\u0E32\u0E30\u0E41\u0E25\u0E30\u0E04\u0E23\u0E34</p>
      ${Xb()}
      <p>\u0E41\u0E16\u0E27\u0E04\u0E37\u0E2D\u0E1C\u0E39\u0E49\u0E42\u0E08\u0E21\u0E15\u0E35 \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C\u0E04\u0E37\u0E2D\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A \xB7 \xD72 \u0E2A\u0E2D\u0E07\u0E40\u0E17\u0E48\u0E32 \xB7 \xBD \u0E04\u0E23\u0E36\u0E48\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 \xB7 \xD70 \u0E44\u0E23\u0E49\u0E1C\u0E25 \xB7 \u2013 \u0E1B\u0E01\u0E15\u0E34</p>
    </details>`,ge("elementChart").ontoggle=U=>{d=U.target.open};let N=ge("respec");N.onclick=()=>{if(N.dataset.armed){o({cmd:"respec",confirm:!0}),N.disabled=!0;return}N.dataset.armed="1",N.textContent="\u0E01\u0E14\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19",N.classList.add("hot"),setTimeout(()=>{N.isConnected&&!N.disabled&&(delete N.dataset.armed,N.textContent="\u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15\u0E1F\u0E23\u0E35",N.classList.remove("hot"))},4e3)},document.querySelectorAll(".raise").forEach(U=>U.onclick=()=>{o({cmd:"stat",key:U.dataset.key,n:Number(U.dataset.n)}),document.querySelectorAll(".raise").forEach(O=>{O.disabled=!0})}),h()}function m(A){l.reset(),a=A,r.pose="idle",r.elevation=0,ge("sectionTitle").textContent=Gb[A],document.querySelectorAll("[data-tab]").forEach(v=>v.setAttribute("aria-pressed",Number(v.dataset.tab)===A)),ge("mounts").hidden=A!==0,ge("pageContent").className="tab"+A,ge("readout").scrollTop=0,T()}let g=A=>[...A.gear,"/",A.sp,...as.map(v=>A.stats?.[v]),...A.ranks,A.lv,A.xp,A.stone,A.cores,A.kills,A.research,A.owned.length,A.job,A.ward,A.boost,...Object.values(A.stock),A.droid?.battery>=100,a===2?t.state.enemies.filter(v=>v.hp).length:0].join(":");function T(){c=g(e()),l.ring(),[l.render,x,f,p][a]()}function b(){ge("owner")&&(h(),g(e())!==c&&T())}function M(A=0){let v=["\u0E25\u0E32\u0E40\u0E27\u0E19\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E1F\u0E49\u0E32\u0E17\u0E30\u0E40\u0E25","\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C","\u0E01\u0E38\u0E2B\u0E25\u0E32\u0E1A","\u0E2D\u0E33\u0E1E\u0E31\u0E19","\u0E01\u0E23\u0E21\u0E17\u0E48\u0E32","\u0E1E\u0E25\u0E31\u0E21\u0E25\u0E32\u0E22\u0E08\u0E38\u0E14","\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C\u0E25\u0E32\u0E22\u0E17\u0E32\u0E07","\u0E14\u0E34\u0E19\u0E40\u0E1C\u0E32","\u0E2A\u0E19\u0E17\u0E30\u0E40\u0E25","\u0E44\u0E2D\u0E23\u0E34\u0E2A","\u0E2B\u0E21\u0E2D\u0E01\u0E04\u0E23\u0E32\u0E21","\u0E27\u0E07\u0E42\u0E04\u0E08\u0E23","\u0E15\u0E32\u0E23\u0E32\u0E07\u0E2B\u0E21\u0E32\u0E01\u0E23\u0E38\u0E01","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E17\u0E23\u0E32\u0E22","\u0E2B\u0E21\u0E39\u0E48\u0E14\u0E32\u0E27"],E=Ue("tabletTheme",0);ge("panel").dataset.theme=E,ge("body").innerHTML=`
    ${lo}
    <div class="case"><div class="screen">
      <header><h2><img src="public/reo.svg" alt="">My Tablet<button id="skinPicker" aria-label="\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15" data-hint="\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15" popovertarget="skins">${ir("palette")}</button></h2>
      <section id="skins" popover="auto" aria-label="\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">
        <strong>\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15</strong>
        <div class="themes">${v.map((S,w)=>`<button data-theme="${w}" aria-pressed="${w===E}">${S}</button>`).join("")}</div>
      </section>
      <nav>${Hb.map((S,w)=>`<button data-tab="${w}">${ir(["bag","character","quest","skills"][w])}${S}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${Ce("close")}</button></header>
      <div class="readings">
        <section class="bio">
          <div class="pilot"><div class="row"><strong id="owner"></strong><b id="level"></b></div><span id="career"></span></div>
          <div class="studio"><canvas id="studio" width="530" height="780"></canvas>
          <div id="mounts"></div></div>
        </section>
        <section id="readout"><div class="readout-title row"><h3 id="sectionTitle"></h3><div id="wallet">${og.map(({key:S,name:w,icon:P})=>`<div>${Wb(P)}<b id="${S}"></b> <span>${w}</span></div>`).join('<i aria-hidden="true">|</i>')}</div></div>
        <div id="pageContent"></div></section>
      </div>
    </div></div>`;let R=ge("skins");R.onbeforetoggle=S=>{if(S.newState!=="open")return;let w=ge("skinPicker").getBoundingClientRect();R.style.left=Math.max(10,Math.min(innerWidth-356,w.left-16))+"px",R.style.top=w.bottom+7+"px"},R.onclick=S=>{let w=S.target.closest("button[data-theme]");if(w){Dn("tabletTheme",Number(w.dataset.theme)),ge("panel").dataset.theme=w.dataset.theme;for(let P of R.querySelectorAll("button"))P.setAttribute("aria-pressed",P===w)}},l.bind(),r.angle=0,r.studio=!0,o({cmd:"tablet",open:!0}),ge("sleep").onclick=i,document.querySelectorAll("[data-tab]").forEach(S=>S.onclick=()=>m(Number(S.dataset.tab))),h(),m(A)}return{open:M,update:b}}var cg="#readout,#appPage",$b="input,textarea,select,[contenteditable],[data-noswipe]";function lg(n){let t=null,e=0,i=0,s=new WeakMap;function r(l){let h=s.get(l);return(!h||h.parentNode!==l)&&(h=document.createElement("i"),h.className="swipeBar",h.setAttribute("aria-hidden","true"),l.append(h),s.set(l,h)),h}function o(l){let h=l.scrollHeight-l.clientHeight;if(h<=1)return;let u=r(l),f=l.clientHeight-12,p=Math.max(28,f*l.clientHeight/l.scrollHeight);u.style.height=p+"px",u.style.top=l.scrollTop+6+(f-p)*l.scrollTop/h+"px",u.classList.add("show"),clearTimeout(u.fade),u.fade=setTimeout(()=>u.classList.remove("show"),t?.moving?1200:650)}function a(){cancelAnimationFrame(e),e=0}function c(l,h){a();let u=performance.now(),f=p=>{let x=Math.min(40,p-u);u=p,h*=Math.max(0,1-.0032*x);let m=l.scrollTop;if(l.scrollTop-=h*x,Math.abs(h)<.02||l.scrollTop===m){e=0;return}e=requestAnimationFrame(f)};e=requestAnimationFrame(f)}n.addEventListener("scroll",l=>{l.target.matches?.(cg)&&o(l.target)},!0),n.addEventListener("wheel",a,{passive:!0}),n.addEventListener("pointerdown",l=>{if(a(),t||l.button!==0||!n.classList.contains("tablet"))return;let h=l.target.closest(cg);!h||l.target.closest($b)||(t={pane:h,id:l.pointerId,x:l.clientX,y:l.clientY,top:h.scrollTop,moving:!1,trail:[[l.timeStamp,l.clientY]]})}),n.addEventListener("pointermove",l=>{if(!t||l.pointerId!==t.id)return;let h=l.clientX-t.x,u=l.clientY-t.y;if(!t.moving){if(Math.hypot(h,u)<8)return;if(Math.abs(h)>Math.abs(u)||t.pane.scrollHeight<=t.pane.clientHeight+1){t=null;return}if(document.querySelector(".held-item")){t=null;return}t.moving=!0,t.y=l.clientY,t.top=t.pane.scrollTop;try{t.pane.setPointerCapture(l.pointerId)}catch{}}for(t.pane.scrollTop=t.top-(l.clientY-t.y),t.trail.push([l.timeStamp,l.clientY]);t.trail.length>2&&l.timeStamp-t.trail[0][0]>90;)t.trail.shift()});let d=l=>{if(!t||l.pointerId!==t.id)return;let h=t;if(t=null,!h.moving||(i=Date.now()+250,l.type!=="pointerup"))return;let[u,f]=h.trail[0],p=l.timeStamp-u;p>0&&l.timeStamp-h.trail.at(-1)[0]<80&&c(h.pane,(l.clientY-f)/p)};return n.addEventListener("pointerup",d),n.addEventListener("pointercancel",d),n.addEventListener("click",l=>{Date.now()<i&&(l.stopPropagation(),l.preventDefault())},!0),{stop:a}}var ft=n=>document.getElementById(n);function hg(n,t,e,i,s,r){let o=ft("panel"),a=ft("body"),c=n.options,d=Z0(t,e,i),l=t.send,h="",u;lg(o);function f(U=!1){u=j0(U,t,e,m,x)}function p(){u=ng(t,e,m,x)}function x(){if(h!=="tablet"||matchMedia("(prefers-reduced-motion: reduce)").matches)return o.close();o.classList.contains("lowering")||(o.classList.add("lowering"),Promise.allSettled(o.getAnimations().map(U=>U.finished)).then(()=>o.close()))}o.oncancel=U=>{U.preventDefault(),x()};function m(U,O,z){a.onpointerdown=a.onpointermove=a.onpointerup=a.onpointercancel=a.onlostpointercapture=null,h=U,o.className=U,o.querySelector("h2").textContent=O,a.innerHTML=z,o.open||o.showModal(),window.dispatchEvent(new Event("stopmovement"))}ft("close").onclick=x,o.onclose=()=>{h==="tablet"&&l({cmd:"tablet",open:!1}),c.studio=!1,h="",u=null,a.innerHTML=""},o.onclick=U=>{if(U.target.closest("#skins"))return;let O=o.getBoundingClientRect();(U.clientX<O.left||U.clientX>O.right||U.clientY<O.top||U.clientY>O.bottom)&&x()};function g(){let U=e();if(U.stone>=Rt.quests[0].goal)l({cmd:"lab"});else{let O=t.state.nodes.filter(z=>z.time<=0).sort((z,V)=>Gt(z,U)-Gt(V,U))[0];O?l({cmd:"collect",id:O.id}):i("\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E15\u0E31\u0E27\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}x()}let T=ag({view:n,client:t,self:e,close:x,navigate:g});function b(U){m("tablet","My Tablet",""),T.open(U)}let M=()=>b(0),A=M,v=()=>b(2),E=()=>b(3);function R(){let U=e().area;m("mapPanel",Rt.maps[U].name,`
      <canvas id="largeMap" width="760" height="880"></canvas>
      <p>\u0E41\u0E15\u0E30\u0E1A\u0E19\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19 \u0E27\u0E07\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E04\u0E37\u0E2D\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E01\u0E31\u0E1A\u0E10\u0E32\u0E19</p>
      <button class="main" id="home">\u0E01\u0E25\u0E31\u0E1A Gadolinium Base</button>`),ft("home").onclick=()=>{l({cmd:"home"}),x()},ft("largeMap").onclick=O=>{let z=O.target.getBoundingClientRect(),V=Math.min(z.width/760,z.height/880)*(U?760/34:10),J=(O.clientX-z.left-z.width/2)/V,H=(O.clientY-z.top-z.height/2)/V+(U?88:-13),ht=Mn[U],pt=Gt({x:J,z:H},ht)<2.6?ht:{x:J,z:H};l({cmd:"go",...pt}),n.markerAt(pt),x()}}function S(){let U=e(),O=(z,V)=>V.map((J,H)=>`<button class="swatch ${U[z]===H?"current":""}" data-field="${z}" data-choice="${H}" style="background:${J}" aria-label="${z} ${H+1}"></button>`).join("");ft("appearance").innerHTML=`<div class="col">
      <div class="row"><input id="name" maxlength="14" aria-label="\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19"><button id="rename" class="main">\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D</button></div>
      <div class="line">\u0E0A\u0E38\u0E14\u0E2A\u0E33\u0E23\u0E27\u0E08<div class="row">${O("suit",ms.map(z=>z[0]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E21<div class="row">${O("hairId",pa.map(z=>z[1]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E34\u0E27<div class="row">${O("skin",gs)}</div></div>
      ${[["haircut","\u0E17\u0E23\u0E07\u0E1C\u0E21",Qr],["faceId","\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32",to],["job","\u0E2D\u0E32\u0E0A\u0E35\u0E1E",Kr]].map(([z,V,J])=>`<div class="line picker"><label for="${z}">${V}</label><div>
        <button aria-label="${V}\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32" data-step="-1">${Ce("back")}</button>
        <select id="${z}">${J.map((H,ht)=>'<option value="'+ht+'" '+(ht===U[z]?"selected":"")+">"+(z==="job"?"":String(ht+1).padStart(2,"0")+" \xB7 ")+H+"</option>").join("")}</select>
        <button aria-label="${V}\u0E16\u0E31\u0E14\u0E44\u0E1B" data-step="1">${Ce("next")}</button></div></div>`).join("")}
      <button class="main hot" id="done">\u0E01\u0E25\u0E31\u0E1A\u0E2A\u0E39\u0E48\u0E40\u0E01\u0E21</button></div>`;for(let z of["haircut","faceId","job"]){let V=ft(z);V.onchange=()=>l(z==="job"?{cmd:z,id:+V.value}:{cmd:"look",[z]:+V.value});for(let J of V.parentNode.querySelectorAll("button"))J.onclick=()=>{V.selectedIndex=(V.selectedIndex+ +J.dataset.step+V.length)%V.length,V.onchange()}}ft("name").value=U.name,ft("rename").onclick=()=>{let z=ft("name").value.trim();_a(z)?(l({cmd:"look",name:z}),ft("rename").textContent="\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27"):(ft("name").setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),ft("name").reportValidity())},ft("name").oninput=()=>{ft("name").setCustomValidity(""),ft("rename").textContent="\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D"},ft("done").onclick=x,document.querySelectorAll(".swatch").forEach(z=>z.onclick=()=>{let{field:V,choice:J}=z.dataset;l({cmd:"look",[V]:Number(J)}),z.parentElement.querySelector(".current")?.classList.remove("current"),z.classList.add("current")})}function w(){m("prefs","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32",`
      <nav class="choices">${["\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B","\u0E20\u0E32\u0E1E","\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E1A\u0E31\u0E0D\u0E0A\u0E35"].map((J,H)=>'<button data-pref="'+H+'">'+J+"</button>").join("")}</nav>
      <section id="graphics" class="col">
      <label class="line">\u0E40\u0E2D\u0E1F\u0E40\u0E1F\u0E01\u0E15\u0E4C\u0E2A\u0E20\u0E32\u0E1E\u0E2D\u0E32\u0E01\u0E32\u0E28 <input id="weather" type="checkbox"></label>
      <div class="line"><b>\u0E04\u0E38\u0E13\u0E20\u0E32\u0E1E\u0E20\u0E32\u0E1E</b><select id="quality"><option value="high">\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14</option><option value="low">\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19</option></select></div>
      <div class="line"><b>\u0E23\u0E30\u0E22\u0E30\u0E01\u0E25\u0E49\u0E2D\u0E07</b><button class="sub" id="minus" aria-label="\u0E0B\u0E39\u0E21\u0E2D\u0E2D\u0E01"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16"/></svg></button><b id="zoom"></b><button class="sub" id="plus" aria-label="\u0E0B\u0E39\u0E21\u0E40\u0E02\u0E49\u0E32"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16M12 4v16"/></svg></button></div>
      <div class="line"><b>\u0E21\u0E38\u0E21\u0E01\u0E25\u0E49\u0E2D\u0E07</b><button class="sub" id="leftTurn" aria-label="\u0E2B\u0E21\u0E38\u0E19\u0E0B\u0E49\u0E32\u0E22">${Ce("rotate")}</button><button class="sub" id="reset">\u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15</button><button class="sub" id="rightTurn" aria-label="\u0E2B\u0E21\u0E38\u0E19\u0E02\u0E27\u0E32">${Ce("rotate")}</button></div>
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
      <p>\u0E01\u0E14 WASD \u0E2B\u0E23\u0E37\u0E2D\u0E1B\u0E38\u0E48\u0E21\u0E25\u0E39\u0E01\u0E28\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E01\u0E14 Shift \u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E34\u0E48\u0E07 \u0E1A\u0E19\u0E21\u0E37\u0E2D\u0E16\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E08\u0E2D\u0E22\u0E17\u0E32\u0E07\u0E0B\u0E49\u0E32\u0E22 \u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E34\u0E48\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</p>
      <p>\u0E41\u0E15\u0E30\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E14 Space \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E42\u0E08\u0E21\u0E15\u0E35\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07 \u0E40\u0E14\u0E34\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 \u0E01\u0E14 1 \u0E43\u0E0A\u0E49 Nova Pulse \u0E41\u0E25\u0E30 2 \u0E1F\u0E37\u0E49\u0E19\u0E1E\u0E25\u0E31\u0E07 \u0E01\u0E14 X \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E01\u0E32\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E01\u0E47\u0E1A\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E17\u0E35\u0E48\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E2A\u0E35 \u0E14\u0E31\u0E1A\u0E40\u0E1A\u0E34\u0E25\u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E04\u0E37\u0E19\u0E21\u0E38\u0E21\u0E01\u0E25\u0E49\u0E2D\u0E07 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E25\u0E32\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E38\u0E19 \u0E0B\u0E39\u0E21\u0E14\u0E49\u0E27\u0E22\u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C\u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E2A\u0E2D\u0E07\u0E19\u0E34\u0E49\u0E27\u0E1A\u0E19\u0E08\u0E2D\u0E2A\u0E31\u0E21\u0E1C\u0E31\u0E2A</p>
      <p>\u0E01\u0E14 Z \u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E43\u0E01\u0E25\u0E49\u0E15\u0E31\u0E27\u0E17\u0E35\u0E25\u0E30\u0E0A\u0E34\u0E49\u0E19 \u0E01\u0E14 F \u0E40\u0E01\u0E47\u0E1A\u0E41\u0E23\u0E48\u0E2B\u0E23\u0E37\u0E2D\u0E42\u0E15\u0E49\u0E15\u0E2D\u0E1A \u0E41\u0E15\u0E30\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E22\u0E48\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E43\u0E2B\u0E0D\u0E48</p>
      <p>B \u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32 \xB7 C \u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23 \xB7 V \u0E2A\u0E01\u0E34\u0E25 \xB7 N \u0E20\u0E32\u0E23\u0E01\u0E34\u0E08 \xB7 M \u0E41\u0E0A\u0E17\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49 \xB7 \u0E1B\u0E38\u0E48\u0E21\u0E25\u0E39\u0E01\u0E19\u0E49\u0E33 (,) \u0E41\u0E0A\u0E17\u0E01\u0E34\u0E25\u0E14\u0E4C \xB7 Esc \u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32</p>
      <p>\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15\u0E44\u0E14\u0E49\u0E17\u0E35\u0E48\u0E1B\u0E38\u0E48\u0E21\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E35\u0E02\u0E49\u0E32\u0E07\u0E04\u0E33\u0E27\u0E48\u0E32 My Tablet</p>
      <p>\u0E04\u0E25\u0E34\u0E01\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19\u0E04\u0E35\u0E22\u0E4C\u0E25\u0E31\u0E14 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E41\u0E01\u0E49\u0E44\u0E02 \u0E41\u0E16\u0E27\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E30\u0E21\u0E35\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E08\u0E30\u0E43\u0E0A\u0E49\u0E41\u0E17\u0E19\u0E1B\u0E38\u0E48\u0E21\u0E40\u0E14\u0E34\u0E21 \u0E01\u0E14\u0E25\u0E39\u0E01\u0E28\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E14\u0E49\u0E15\u0E25\u0E2D\u0E14</p></section>`),S();let U=["general","graphics","sound","account"];function O(J){U.forEach((H,ht)=>ft(H).hidden=ht!==J);for(let H of a.querySelectorAll("[data-pref]"))H.setAttribute("aria-pressed",+H.dataset.pref===J)}for(let J of a.querySelectorAll("[data-pref]"))J.onclick=()=>O(+J.dataset.pref);O(0),ft("weather").checked=c.weather,ft("weather").onchange=J=>{c.weather=J.target.checked,Dn("weather",c.weather)};function z(){ft("audio").innerHTML=Ce(r.enabled?"audio":"mute")+" \u0E40\u0E2A\u0E35\u0E22\u0E07\u0E40\u0E01\u0E21 <b>"+(r.enabled?"ON":"OFF")+"</b>",ft("audio").setAttribute("aria-pressed",r.enabled)}z(),ft("audio").onclick=()=>{r.enabled=!r.enabled,Dn("sound",r.enabled),z(),s(580,822)},ft("volume").value=r.volume*100,ft("volume").oninput=J=>{r.volume=+J.target.value/100,Dn("volume",r.volume)},ft("quality").value=c.quality,ft("quality").onchange=J=>{c.quality=J.target.value,n.resize(),Dn("quality",c.quality)},ft("leftTurn").onclick=()=>c.yaw-=Math.PI/4,ft("rightTurn").onclick=()=>c.yaw+=Math.PI/4;function V(J){c.zoomPercent=Xc(J),ft("zoom").textContent=c.zoomPercent+"%"}V(c.zoomPercent),ft("reset").onclick=()=>{V(100),c.yaw=0},ft("minus").onclick=()=>V(c.zoomPercent-20),ft("plus").onclick=()=>V(c.zoomPercent+20)}let P={bag:A,skills:E,profile:M,character:()=>b(1),quest:v,settings:w,radar:R,droid:p,party:()=>d.openGroup("party"),guild:()=>d.openGroup("guild")};for(let[U,O]of Object.entries(P))ft(U).onclick=O;function N(){if(d.update(),!o.open)return;if(u)return u();let U=e();h==="tablet"&&T.update(),h==="mapPanel"&&Ml(ft("largeMap"),t.state,U,0,!0),h==="prefs"&&(ft("online").textContent=t.mode==="online"?t.state.players.length+" \u0E04\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C":"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27")}return{update:N,line:d.line,app:f}}var Qe=n=>document.getElementById(n),Bd=[["haircut","\u0E17\u0E23\u0E07\u0E1C\u0E21",Qr],["faceId","\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32",to],["hairId","\u0E2A\u0E35\u0E1C\u0E21",["\u0E21\u0E48\u0E27\u0E07","\u0E01\u0E23\u0E21\u0E17\u0E48\u0E32","\u0E2A\u0E49\u0E21"],pa.map(n=>n[1])],["skin","\u0E2A\u0E35\u0E1C\u0E34\u0E27",["\u0E1E\u0E35\u0E0A","\u0E19\u0E49\u0E33\u0E1C\u0E36\u0E49\u0E07","\u0E19\u0E49\u0E33\u0E15\u0E32\u0E25\u0E40\u0E02\u0E49\u0E21","\u0E04\u0E23\u0E35\u0E21"],gs],["suit","\u0E0A\u0E38\u0E14\u0E2A\u0E33\u0E23\u0E27\u0E08",["\u0E04\u0E23\u0E35\u0E21","\u0E1F\u0E49\u0E32","\u0E21\u0E48\u0E27\u0E07","\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E07"],ms.map(([n,,t])=>"linear-gradient(135deg,"+n+" 65%,"+t+" 65%)")]],qb=n=>String(n).padStart(2,"0");function ug(n,t){let e=Qe("dressForm"),i=Qe("model"),s=Qe("dressName"),r=Qe("enterGame"),o=t.preview,a={...o},c,d,l=!1,h={angle:.22,close:!1},u=[];for(let[m,g,T,b]of Bd){let E=function(R,S){let w=document.createElement("button");return w.type="button",w.setAttribute("aria-label",R),w.title=R,w.onclick=S,v.append(w),w},M=document.createElement("div");M.setAttribute("role","group"),M.setAttribute("aria-label",g);let A=document.createElement("span");A.textContent=g;let v=document.createElement("div");if(M.append(A,v),Qe("dressOptions").append(M),b){v.className="dyes";let R=T.map((S,w)=>{let P=E(g+" "+S,()=>{a[m]=w,f()});return P.style.background=b[w],P});u.push(()=>R.forEach((S,w)=>S.setAttribute("aria-pressed",a[m]===w)))}else{v.className="cycle";let R=w=>{a[m]=(a[m]+w+T.length)%T.length,f()};E(g+"\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",()=>R(-1)).innerHTML=Ce("back");let S=document.createElement("select");S.setAttribute("aria-label",g),T.forEach((w,P)=>S.add(new Option(qb(P+1)+"  \xB7  "+w,P))),S.onchange=()=>{a[m]=+S.value},v.append(S),E(g+"\u0E16\u0E31\u0E14\u0E44\u0E1B",()=>R(1)).innerHTML=Ce("next"),u.push(()=>S.value=a[m])}}function f(){for(let m of u)m()}s.oninput=()=>{s.setCustomValidity(""),Qe("nameLength").textContent=s.value.length+"/14"};function p(m){h.close=m,h.angle=m?0:.22,i.parentElement.classList.toggle("closeup",m),Qe("detail").setAttribute("aria-pressed",m),Qe("detail").innerHTML=m?"\u0E14\u0E39\u0E40\u0E15\u0E47\u0E21\u0E15\u0E31\u0E27":Ce("inspect")+" \u0E14\u0E39\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32"}function x(){a={...o},s.value=o.name,s.oninput(),p(!1),f()}return Qe("restore").onclick=x,Qe("shuffle").onclick=()=>{for(let[m,,g]of Bd)a[m]=Math.floor(Math.random()*g.length);f()},Qe("turnLeft").onclick=()=>h.angle-=Math.PI/4,Qe("turnRight").onclick=()=>h.angle+=Math.PI/4,Qe("detail").onclick=()=>p(!h.close),i.onpointerdown=m=>{!m.isPrimary||m.button!==0||(i.setPointerCapture(m.pointerId),c={id:m.pointerId,x:m.clientX,angle:h.angle})},i.onpointermove=m=>{c?.id===m.pointerId&&(h.angle=c.angle+(m.clientX-c.x)*Math.PI*2/i.clientWidth)},i.onlostpointercapture=()=>{c=null},e.onsubmit=m=>{if(m.preventDefault(),l||t.mode==="reconnecting")return;let g=s.value.trim();if(!_a(g)){s.setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),s.reportValidity();return}l=!0,e.inert=!0,r.textContent="\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u2026";let T={name:g};for(let[b]of Bd)T[b]=a[b];t.enter(T)},x(),Qe("load").hidden=!0,Qe("wardrobe").hidden=!1,m=>{if(d!==t.mode){d=t.mode;let M=Qe("dressMode");M.textContent={online:"\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C",solo:"\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27",reconnecting:"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48\u2026",entering:"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u2026"}[d],M.dataset.mode=d,r.disabled=d==="reconnecting"||l}if(o!==t.preview){let M=JSON.stringify(o)!==JSON.stringify(t.preview);o=t.preview,M&&x()}let g=Math.min(2,devicePixelRatio),T=Math.round(i.clientWidth*g),b=Math.round(i.clientHeight*g);!T||!b||((i.width!==T||i.height!==b)&&(i.width=T,i.height=b),n.dress(a,m,Qe("avatar"),i,h))}}P0();var Yb=J0(),Zb=K0(),Ie;try{Ie=C0(ft("game"))}catch(n){throw ft("load").textContent="\u0E40\u0E1B\u0E34\u0E14\u0E09\u0E32\u0E01 3D \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E42\u0E1B\u0E23\u0E14\u0E43\u0E0A\u0E49\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E17\u0E35\u0E48\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A WebGL 2",n}var We=Ie.options;We.weather=Ue("weather",!0);We.quality=Ue("quality",We.quality);Ie.resize();var vg=matchMedia("(pointer:coarse)").matches||innerWidth<740,Xi,Rl={enabled:Ue("sound",!0),volume:Ue("volume",1)};function ri(n,t=n,e=.137,i=.063){if(!Rl.enabled||!Rl.volume||!Xi)return;i*=Rl.volume;let s=Xi.createOscillator(),r=Xi.createGain(),o=Xi.currentTime;s.type="sine",s.frequency.setValueAtTime(n,o),s.frequency.exponentialRampToValueAtTime(t,o+e),r.gain.setValueAtTime(.001,o),r.gain.exponentialRampToValueAtTime(i,o+.011),r.gain.exponentialRampToValueAtTime(.001,o+e),s.connect(r).connect(Xi.destination),s.start(),s.stop(o+e)}function _g(){!Xi&&window.AudioContext&&(Xi=new AudioContext),Xi?.state==="suspended"&&Xi.resume()}addEventListener("pointerdown",n=>{_g(),n.target.closest("button")&&ri(480,760,.096,.036)});var se=O0(Jb),wa,mi=se.send,En=()=>se.state?.players.find(n=>n.id===se.id),Ms=hg(Ie,se,En,bs,ri,Rl),Mg=Y0(En,mi,()=>Ms.app()),Wi=null,Il=!1,dg="",fg=0,go=new Map;function bs(n){let t=document.createElement("div");t.className="notice",t.textContent=n,ft("notices").appendChild(t),ft("notices").childElementCount>3&&ft("notices").firstChild.remove(),setTimeout(()=>t.remove(),2500)}function ar(n,t,e,i,s,r){let o=go.get(n);o||(o=document.createElement("div"),o.className="label "+t,ft("labels").appendChild(o),go.set(n,o)),o.dataset.text!==e&&(o.textContent=e,o.dataset.text=e);let a=Ie.place(i,r,s);return o.style.transform="translate("+Math.round(a.x)+"px,"+Math.round(a.y)+"px) translate(-50%,-100%)",o.hidden=!1,o}function Jb(n){if(n.kind==="chat"){Ms.line(n);return}if(!(n.id!==se.id&&n.kind!=="damage"&&n.kind!=="pulse")){if(n.kind==="byte"&&se.wallet&&(se.wallet.bytes=n.total),n.kind==="droidxp"){Ms.line(n);return}if(n.kind==="droid"){if(Ms.line(n),n.tier==null){bs(n.text);return}let t=n.tier<0;t||Ie.effect(n);let e=Symbol(),i=ar(e,"gain droid"+(t?" empty":n.tier>=3?" rare":""),(t?"":"+ ")+(n.label??n.text),n.x,2.4,n.z);setTimeout(()=>{go.delete(e),i.remove()},1400),n.tier>=3&&(bs(n.text),ri(740,1180,.18),setTimeout(()=>ri(1180,1480,.22),120));return}if(["xp","skillxp","byte","level","loot","info"].includes(n.kind)&&Ms.line(n),n.kind!=="skillxp"&&(Ie.effect(n),n.kind!=="defeat"))if(["xp","byte","damage","hurt","heal","immune"].includes(n.kind)){let t=Symbol(),e=ar(t,"gain "+n.kind,n.text,n.x,n.kind==="damage"?1.82:n.kind==="xp"?3.63:n.kind==="byte"?3.2:3,n.z);(n.kind==="damage"||n.kind==="hurt")&&R0(e,n),setTimeout(()=>{go.delete(t),e.remove()},950),n.kind==="damage"&&ri(234,57,.158,.114),n.kind==="hurt"&&ri(166,85),n.kind==="heal"&&ri(315,977,.39)}else n.kind==="pulse"?ri(877,155,.393):(bs(n.text),(n.kind==="level"||n.kind==="loot")&&(ri(661,674),setTimeout(()=>ri(891,948,.2),127),n.kind==="level"&&setTimeout(()=>ri(1347,1350,.4),266)))}}function Kb(n){if(n.dead||n.mining!=null)return null;if(n.sit)return{cmd:"tentApp",text:"\u0E41\u0E15\u0E48\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C"};let t=Mn[n.area];if(Gt(n,t)<5)return{cmd:"go",x:t.x,z:t.z,text:"\u0E44\u0E1B "+Rt.maps[1-n.area].name};let e=se.state.nodes.find(i=>!i.time&&Gt(i,n)<2.07);return e?{cmd:"collect",id:e.id,text:"\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:Gt(n,de)<2.37&&n.stone>=Rt.quests[0].goal?{cmd:"lab",text:"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:null}ft("action").onclick=()=>{Wi?.cmd==="tentApp"?Ms.app(!0):Wi&&mi(Wi)};function bg(n,t){!En()||En().dead||(mi(n===2?{cmd:"heal"}:{cmd:"attack",id:t,skill:n}),n!==2&&bn(En())&&bs("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22"))}ft("sit").onclick=()=>mi({cmd:"sit"});var xi=ft("game"),pg=V0(xi),oi=null,on=null,fo=null,_s=null;function Sg(n,t){if(En()?.area)return null;let e=null,i=1/0,s=(r,o,a)=>{if(r.hp===0||r.time>0)return;let c=Ie.place(r.x,r.z,o),d=Ie.place(r.x,r.z,0),l=Math.max(vg?24:12,Math.abs(d.y-c.y)*a),h=Math.hypot((c.x-n)*1.19,c.y-t)/l;h<=1&&h<i&&(i=h,e=r)};for(let r of se.state.enemies)s(r,r.elite?1.12:.828,1.22);for(let r of se.state.nodes)s(r,.71,1.17);return s(de,1,.78),e}var gi=new Map,mg;function zd(n){We.zoomPercent=Xc(n);let t=ft("zoomBadge");t.textContent="\u0E0B\u0E39\u0E21 "+We.zoomPercent+"%",t.hidden=!1,clearTimeout(mg),mg=setTimeout(()=>t.hidden=!0,1200)}var mo,wg=()=>{let[n,t]=gi.values();return Math.hypot(n.x-t.x,n.y-t.y)};xi.oncontextmenu=n=>n.preventDefault();xi.onpointerdown=n=>{if(n.pointerType==="touch"&&(gi.set(n.pointerId,{x:n.clientX,y:n.clientY}),gi.size>=2)){oi=null,mo={size:Math.max(wg(),8),zoom:We.zoomPercent};return}n.button===2?(oi=null,on={x:n.clientX,y:n.clientY,yaw:We.yaw,moved:!1},xi.setPointerCapture(n.pointerId)):n.button===0&&En()&&(n.pointerType==="mouse"?(oi=null,Tg(n.clientX,n.clientY)):oi=[n.clientX,n.clientY])};xi.onpointermove=n=>{if(gi.has(n.pointerId)&&gi.set(n.pointerId,{x:n.clientX,y:n.clientY}),mo&&gi.size>=2){let t=mo.zoom*wg()/mo.size;Math.abs(t-We.zoomPercent)>=20/2+2&&zd(t)}on&&(Math.hypot(n.clientX-on.x,n.clientY-on.y)>5&&(on.moved=!0),on.moved&&(We.yaw=on.yaw-(n.clientX-on.x)*.008)),n.pointerType==="mouse"&&(fo={x:n.clientX,y:n.clientY})};xi.onpointerleave=()=>{fo=null};xi.onlostpointercapture=xi.onpointercancel=n=>{gi.delete(n.pointerId),gi.size<2&&(mo=null),on=null,oi=null};xi.onpointerup=n=>{if(gi.delete(n.pointerId),gi.size<2&&(mo=null),on||n.button!==0){let i=n.clientX,s=n.clientY;on&&!on.moved&&n.button===2?En()?.sit&&Ie.onTent(se.id,i,s)?(_s=null,Ms.app(!0)):_s&&n.timeStamp-_s.at<420&&Math.hypot(i-_s.x,s-_s.y)<12?(We.yaw=0,zd(100),_s=null):_s={x:i,y:s,at:n.timeStamp}:_s=null,on=null,oi=null;return}if(!oi||!En())return;let t=n.clientX,e=n.clientY;if(Math.hypot(oi[0]-t,oi[1]-e)>20){oi=null;return}oi=null,Tg(t,e)};function Tg(n,t){xo.size&&Pl();let e=Mn[En().area],i=Ie.place(e.x,e.z,1.35),s=Ie.place(e.x,e.z),r=Math.hypot(i.x-n,i.y-t)<Math.abs(s.y-i.y)*1.2?e:Ie.unproject(n,t),o=Sg(n,t);o?o===de?En().stone<Rt.quests[0].goal?ft("quest").click():mi({cmd:"lab"}):o.hp?bg(0,o.id):mi({cmd:"collect",id:o.id}):(mi({cmd:"go",x:r.x,z:r.z}),Ie.markerAt(r))}xi.onwheel=n=>{n.deltaY&&zd(We.zoomPercent-Math.sign(n.deltaY)*20)};var xo=new Set,jb=["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"],Ss=ft("pad"),po=null,gg="",Od=0;function Ta(n=!1){let t=(d,l)=>xo.has(d)||xo.has(l)?1:0,e=po?.x??t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),i=po?.z??t("KeyS","ArrowDown")-t("KeyW","ArrowUp"),s=po?.run??!!t("ShiftLeft","ShiftRight"),r=e*Math.cos(We.yaw)+i*Math.sin(We.yaw),o=i*Math.cos(We.yaw)-e*Math.sin(We.yaw),a={cmd:"move",x:r,z:o,run:s},c=r||o?JSON.stringify(a):"";c===gg&&(!c||performance.now()-Od<186)||!n&&po&&performance.now()-Od<47||(gg=c,Od=performance.now(),mi(a))}function Pl(){xo.clear(),po=null,Ss.firstElementChild.style.transform="",Ta(!0)}function Ag(n){let t=Ss.getBoundingClientRect(),e=t.width*.364,i=(n.clientX-t.left-t.width/2)/e,s=(n.clientY-t.top-t.height/2)/e,r=Math.hypot(i,s),o=Math.max(1,r);po={x:i/o,z:s/o,run:r>.76},Ss.firstElementChild.style.transform="translate("+i/o*e+"px,"+s/o*e+"px)",Ta()}Ss.onpointerdown=n=>{Ss.setPointerCapture(n.pointerId),Ag(n)};Ss.onpointermove=n=>{Ss.hasPointerCapture(n.pointerId)&&Ag(n)};Ss.onlostpointercapture=Pl;addEventListener("blur",Pl);addEventListener("stopmovement",Pl);addEventListener("keydown",n=>{if(!En()||ft("panel").open||n.target.closest("input,select,textarea")||n.ctrlKey||n.altKey||n.metaKey)return;if(_g(),Mg.press(n)){n.preventDefault();return}if(jb.includes(n.code)){n.preventDefault(),xo.add(n.code),Ta();return}if(n.repeat)return;if(n.code==="Space"){n.preventDefault(),bg(0,En().selected??void 0);return}if(n.code==="Escape"&&!ft("chatBox").hidden){ft("chat").click();return}if(n.code==="KeyZ"){n.preventDefault(),mi({cmd:"pickup"});return}let t={KeyX:"sit",KeyB:"bag",KeyV:"skills",KeyN:"quest",KeyM:"party",Comma:"guild",KeyC:"character",Enter:"chat",Escape:"settings",KeyF:"action"}[n.code];t&&(n.preventDefault(),ft(t).click())});addEventListener("keyup",n=>{xo.delete(n.code)&&Ta()});var Se=(n,t)=>{ft(n).textContent!==t&&(ft(n).textContent=t)},Cl=!1;function Qb(n){let t=n.droid,e=ft("droid");if(!t)return;let i=n.dig?"dig":t.battery<=0?"empty":"follow";(e.dataset.state!==i||!ft("droidFace").firstChild)&&(e.dataset.state=i,ft("droidFace").innerHTML=ba(i==="dig")),Se("droidName",t.name),Se("droidModel","Model Lv. "+t.model),Se("droidBattery",Math.ceil(t.battery)+"%"),Se("droidStatus",Nd(n)),e.querySelector(".battery i").style.width=t.battery+"%",e.classList.toggle("low",t.battery<=t.at);let s="AI-Droid Setting \u2022 "+t.name+" \u2022 Model Lv. "+t.model+" \u2022 \u0E41\u0E1A\u0E15 "+Math.ceil(t.battery)+"% \u2022 "+Nd(n);e.dataset.hint!==s&&(e.dataset.hint=s,e.setAttribute("aria-label",s))}function tS(n){let t=vg||innerWidth<740;Il||(ft("load").hidden=!0,ft("hud").hidden=!1,Il=!0,fg=performance.now()),dg!==se.mode&&(se.mode==="reconnecting"&&bs("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48\u2026"),se.mode==="solo"&&location.protocol!=="file:"&&bs("\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27"),dg=se.mode),ft("tip").dataset.narrow!==String(t)&&(ft("tip").dataset.narrow=t,ft("tip").innerHTML=t?"\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E08\u0E2D\u0E22\u0E0B\u0E49\u0E32\u0E22":"<kbd>W A S D</kbd> \u0E40\u0E14\u0E34\u0E19 &nbsp; <kbd>Shift</kbd> \u0E27\u0E34\u0E48\u0E07 &nbsp; \xB7 &nbsp; \u0E04\u0E25\u0E34\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19"),ft("tip").style.opacity=n.walk>.25||n.sit||performance.now()-fg>17e3?0:1,Se("playerName",n.name),Se("jobName",Kr[n.job]),Mg.update(n);let e=fo&&!on&&!ft("panel").open&&Sg(fo.x,fo.y);Zb(e?.item!=null?Rt.items[e.item].name:null),(fo||on)&&!ft("panel").open?pg(on?"rotate":e?.hp?"enemy":e&&e!==de?"loot":"hand",performance.now()):pg("hand",0),Se("cash",wl(se.wallet?.bytes)),Qb(n),Se("lv","Base Lv. "+n.lv),Se("skillLevel","Skill Lv. "+n.skillLevel),Se("hp",Math.ceil(n.hp)+" / "+Sn(n)),Se("energy",Math.floor(n.energy)+" / "+wn(n)),Se("buffs",[n.ward?"DEF +"+n.ward+" \u2022 "+Math.ceil(n.wardTime)+"s":"",n.boost?"ATK +"+n.boost+" \u2022 "+Math.ceil(n.boostTime)+"s":""].filter(Boolean).join("   ")),ft("buffs").hidden=!(n.ward||n.boost);for(let[a,c,d]of[["hp",n.hp,Sn(n)],["energy",n.energy,wn(n)],["xp",n.xp,ao(n.lv)],["skillExp",n.skillExp,er(n.skillLevel)]]){let l=100*c/d,h=ft(a);h.parentElement.querySelector("i").style.width=l+"%",a==="xp"||a==="skillExp"?Se(a,l.toFixed(2).padStart(5,"0")+"%"):h.parentElement.style.setProperty("--shade",Math.max(0,1-l/65))}let i=se.state.sky,s=se.state.enemies[n.selected];if(ft("target").hidden=!s?.hp,s?.hp){let a=Rt.monsters[s.type];Se("monsterName",(s.elite?"\u2605 ":"")+a.name+" \u2022 Lv. "+s.level);let c=si[s.element]??si.neutral,d=zi(Fi(n),s.element);Se("monsterElement",c.name),ft("monsterElement").style.setProperty("--element",c.color),Se("matchup","\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34 "+d*100+"%"),ft("matchup").dataset.factor=d,Se("monsterHP",s.hp+" / "+s.max),Se("affinity",(a.nocturnal?"\u263E":"\u2600")+(gl(a,i)?" ATK +10%":" ATK \u221210%")),ft("target").querySelector("i").style.width=s.hp/s.max*100+"%"}Yb(i),ft("quest").classList.toggle("ready",Rt.quests.some(a=>n[a.field]>=a.goal)),Se("location",Rt.maps[n.area].name),ft("location").dataset.zone=bn(n)?"base":"wild",ft("sp").hidden=n.sp===0,Se("sp",String(n.sp));let r=Zs(n);if(ft("statPoints").hidden=r<2,Se("statPoints",String(r)),ft("more").classList.toggle("alert",ft("extra").hidden&&(r>=2||n.sp>0)),n.sit!==Cl&&(Cl=n.sit,ft("sit").setAttribute("aria-label",Cl?"\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C":"\u0E01\u0E32\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C\u0E1E\u0E31\u0E01\u0E1F\u0E37\u0E49\u0E19"),ft("sit").setAttribute("aria-pressed",Cl)),Wi=Kb(n),ft("action").hidden=!Wi,Wi&&ft("action").dataset.label!==Wi.text){ft("action").dataset.label=Wi.text;let a=document.createElement("kbd");a.textContent="F",ft("action").replaceChildren(a,Wi.text)}ft("respawn").hidden=!n.dead,n.dead&&Se("respawn","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E43\u0E19 "+Math.ceil(n.dead)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35"),Ml(ft("minimap"),se.state,n,We.yaw);let o=ft("minimap").offsetWidth*.36;ft("north").style.transform="translate("+Math.sin(We.yaw)*o+"px,"+-Math.cos(We.yaw)*o+"px)",Ms.update()}function eS(n,t,e){let i="drop"+n.id,s=ar(i,"pile","",n.x,.05,n.z),r=s.firstElementChild;if(!r){r=document.createElement("button");let l=n.items[0].item;r.innerHTML="<small></small><span>"+Hi(l)+"</span>",r.dataset.hint=Rt.items[l].name,r.onclick=()=>{r.dataset.state==="locked"?bs("\u0E2A\u0E07\u0E27\u0E19\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E17\u0E33\u0E14\u0E32\u0E40\u0E21\u0E08\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 \u2022 "+r.firstChild.textContent):mi({cmd:"pickup",id:n.id})},s.appendChild(r)}let o=Ie.place(n.x,n.z,.05),a=o.x,c=o.y;for(let l of[0,60,-60,120,-120]){let h=e.filter(x=>o.y+l>=x.top&&o.y+l<=x.bottom),u=x=>h.every(m=>Math.abs(x-m.x)>=m.gap);if(u(o.x)){c=o.y+l;break}let p=h.flatMap(x=>[x.x-x.gap-1,x.x+x.gap+1]).filter(x=>x>=42&&x<=innerWidth-42&&u(x)).sort((x,m)=>Math.abs(x-o.x)-Math.abs(m-o.x))[0];if(p!==void 0){a=p,c=o.y+l;break}}e.push({x:a,top:c-58,bottom:c+58,gap:82}),s.style.translate=Math.round(a-o.x)+"px "+Math.round(c-o.y)+"px";let d=n.owner==null?"public":n.owner===t.id?"mine":"locked";if(r.dataset.state!==d||r.dataset.seconds!==String(n.seconds)){r.dataset.state=d,r.dataset.seconds=n.seconds;let l=d==="public"?n.seconds:n.seconds-oo+vl,h=d==="locked"?"\u0E23\u0E2D":d==="mine"?"\u0E02\u0E2D\u0E07\u0E40\u0E23\u0E32":"\u0E17\u0E38\u0E01\u0E04\u0E19";r.firstChild.textContent=h+" \xB7 "+l+" \u0E27\u0E34",r.setAttribute("aria-label",r.dataset.hint+" \u2022 "+h+" "+l+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35")}return i}function nS(n){let t=new Set;if(ft("gather").hidden=n.mining==null,n.mining!=null){let i=se.state.nodes[n.mining];ft("gatherBar").value=1-n.action/i.duration,Se("gatherTime",(Math.ceil(n.action*10)/10).toFixed(1)+" \u0E27\u0E34")}if(!n.area&&se.state.ground?.length){let{x:i,y:s,z:r}=Ie.actors.get(n.id).group.position,o=Ie.place(i,r,s),a=Ie.place(i,r,s+2.65).y,c=[{x:o.x,top:a,bottom:o.y+52,gap:Math.min(79,38+(o.y-a)*.2)}];for(let d of se.state.ground)Gt(n,d)<16&&t.add(eS(d,n,c))}let e=Mn[n.area];Gt(n,e)<12&&Gt(n,e)>5&&(ar("gate","portal","\u2726 "+Rt.maps[1-n.area].name,e.x,3.23,e.z),t.add("gate"));for(let[i,s]of Ie.actors){let r=se.state.players.find(d=>d.id===i);if(!r||r.dead||!s.group.visible)continue;let{x:o,y:a,z:c}=s.group.position;ar("p"+i,i===se.id?"mine":"other",r.name,o,a+(r.sit?3.03:2.89),c),t.add("p"+i)}for(let i of se.state.enemies){if(!i.hp||Gt(n,i)>(i.elite?8:5.4))continue;let s=ar("e"+i.id,i.elite?"enemy elite":"enemy",(i.elite?"\u2605 Elite ":"")+Rt.monsters[i.type].name+"  Lv. "+i.level,i.x,2.07+i.elite*.69,i.z);s.firstElementChild||(s.appendChild(document.createElement("i")),s.style.setProperty("--element",(si[i.element]??si.neutral).color)),s.style.setProperty("--pc",i.hp/i.max*100+"%"),t.add("e"+i.id)}for(let i of se.state.nodes){if(i.time||Gt(n,i)>11)continue;let s=ar("n"+i.id,"stone","",i.x,1.48,i.z);s.firstElementChild||(s.innerHTML="<em>\u2726</em>"),t.add("n"+i.id)}for(let[i,s]of go)typeof i=="string"&&!t.has(i)&&(s.remove(),go.delete(i))}var xg=performance.now(),yg=0;function Eg(n){let t=Math.max(0,Math.min(.16,(n-xg)/1e3));xg=n,se.tick(t);let e=En();!Il&&!e&&se.preview&&(wa??(wa=ug(Ie,se)),wa(t)),e&&(wa&&(ft("wardrobe").remove(),wa=null),Ta(),Ie.draw(se.state,se.id,t,ft("avatar"),ft("studio")),(n-yg>=62||!Il)&&(tS(e),yg=n),nS(e)),requestAnimationFrame(Eg)}requestAnimationFrame(Eg);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
