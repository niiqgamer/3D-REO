(()=>{var sd=0,uh=1,rd=2;var Au=1,dl=2,qn=3,yi=0,Ge=1,je=2,_i=0,Ts=1,Rs=2,fh=3,dh=4,od=5,ki=100,ad=101,cd=102,ld=103,hd=104,ud=200,fd=201,dd=202,pd=203,Wa=204,Xa=205,md=206,gd=207,xd=208,_d=209,vd=210,yd=211,Md=212,bd=213,Sd=214,qa=0,Ya=1,$a=2,Is=3,Za=4,Ja=5,Ka=6,ja=7,Cu=0,wd=1,Td=2,vi=0,Ed=1,Ad=2,Cd=3,Rd=4,Id=5,Pd=6,Ld=7,ph="attached",Dd="detached",Ru=300,Ps=301,Ls=302,Qa=303,tc=304,zo=306,ec=1e3,Gi=1001,nc=1002,Qe=1003,Ud=1004;var Ur=1005;var Rn=1006,ha=1007;var Wi=1008;var Zn=1009,Iu=1010,Pu=1011,ur=1012,pl=1013,Xi=1014,xn=1015,yr=1016,ml=1017,gl=1018,Ds=1020,Lu=35902,Du=1021,Uu=1022,rn=1023,Nu=1024,Fu=1025,Es=1026,Us=1027,xl=1028,_l=1029,Ou=1030,vl=1031;var yl=1033,ao=33776,co=33777,lo=33778,ho=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,cc=37492,lc=37496,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,xc=37815,_c=37816,vc=37817,yc=37818,Mc=37819,bc=37820,Sc=37821,uo=36492,wc=36494,Tc=36495,Bu=36283,Ec=36284,Ac=36285,Cc=36286;var fo=2300,Rc=2301,ua=2302,mh=2400,gh=2401,xh=2402;var Nd=3200,Fd=3201;var zu=0,Od=1,xi="",Ie="srgb",ks="srgb-linear",ko="linear",ie="srgb";var cs=7680;var _h=519,Bd=512,zd=513,kd=514,ku=515,Vd=516,Hd=517,Gd=518,Wd=519,vh=35044,Mr=35048;var yh="300 es",Yn=2e3,po=2001,Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,or=Math.PI/180,fr=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function Ml(i,t){return(i%t+t)%t}function Xd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function qd(i,t,e){return i!==t?(e-i)/(t-i):0}function ar(i,t,e){return(1-e)*i+e*t}function Yd(i,t,e,n){return ar(i,t,1-Math.exp(-e*n))}function $d(i,t=1){return t-Math.abs(Ml(i,t*2)-t)}function Zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Kd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jd(i,t){return i+Math.random()*(t-i)}function Qd(i){return i*(.5-Math.random())}function tp(i){i!==void 0&&(Mh=i);let t=Mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ep(i){return i*or}function np(i){return i*fr}function ip(i){return(i&i-1)===0&&i!==0}function sp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function op(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),f=r((t+n)/2),l=o((t+n)/2),p=r((t-n)/2),u=o((t-n)/2),m=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*l,c*p,c*u,a*f);break;case"YZY":i.set(c*u,a*l,c*p,a*f);break;case"ZXZ":i.set(c*p,c*u,a*l,a*f);break;case"XZX":i.set(a*l,c*x,c*m,a*f);break;case"YXY":i.set(c*m,a*l,c*x,a*f);break;case"ZYZ":i.set(c*x,c*m,a*l,a*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ss(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function De(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var oe={DEG2RAD:or,RAD2DEG:fr,generateUUID:Ji,clamp:Te,euclideanModulo:Ml,mapLinear:Xd,inverseLerp:qd,lerp:ar,damp:Yd,pingpong:$d,smoothstep:Zd,smootherstep:Jd,randInt:Kd,randFloat:jd,randFloatSpread:Qd,seededRandom:tp,degToRad:ep,radToDeg:np,isPowerOfTwo:ip,ceilPowerOfTwo:sp,floorPowerOfTwo:rp,setQuaternionFromProperEuler:op,normalize:De,denormalize:Ss},Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class i{constructor(t,e,n,s,r,o,a,c,f){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,f)}set(t,e,n,s,r,o,a,c,f){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],f=n[1],l=n[4],p=n[7],u=n[2],m=n[5],x=n[8],_=s[0],d=s[3],h=s[6],v=s[1],y=s[4],g=s[7],M=s[2],w=s[5],C=s[8];return r[0]=o*_+a*v+c*M,r[3]=o*d+a*y+c*w,r[6]=o*h+a*g+c*C,r[1]=f*_+l*v+p*M,r[4]=f*d+l*y+p*w,r[7]=f*h+l*g+p*C,r[2]=u*_+m*v+x*M,r[5]=u*d+m*y+x*w,r[8]=u*h+m*g+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],l=t[8];return e*o*l-e*a*f-n*r*l+n*a*c+s*r*f-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],l=t[8],p=l*o-a*f,u=a*c-l*r,m=f*r-o*c,x=e*p+n*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=p*_,t[1]=(s*f-l*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(l*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*c-f*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),f=Math.sin(r);return this.set(n*c,n*f,-n*(c*o+f*a)+o+t,-s*f,s*c,-s*(-f*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fa=new Gt;function Vu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){let i=mo("canvas");return i.style.display="block",i}var bh={};function sr(i){i in bh||(bh[i]=!0,console.warn(i))}function cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function lp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xi?ko:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sh=[.64,.33,.3,.6,.15,.06],wh=[.2126,.7152,.0722],Th=[.3127,.329],Eh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[ks]:{primaries:Sh,whitePoint:Th,transfer:ko,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:wh,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:Sh,whitePoint:Th,transfer:ie,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:wh,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});var ls,Ic=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ls===void 0&&(ls=mo("canvas")),ls.width=t.width,ls.height=t.height;let n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},up=0,go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(da(s[o].image)):r.push(da(s[o]))}else r=da(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fp=0,We=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Rn,o=Wi,a=rn,c=Zn,f=i.DEFAULT_ANISOTROPY,l=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Ji(),this.name="",this.source=new go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ec:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ec:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Ru;We.DEFAULT_ANISOTROPY=1;var he=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,f=c[0],l=c[4],p=c[8],u=c[1],m=c[5],x=c[9],_=c[2],d=c[6],h=c[10];if(Math.abs(l-u)<.01&&Math.abs(p-_)<.01&&Math.abs(x-d)<.01){if(Math.abs(l+u)<.1&&Math.abs(p+_)<.1&&Math.abs(x+d)<.1&&Math.abs(f+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(f+1)/2,g=(m+1)/2,M=(h+1)/2,w=(l+u)/4,C=(p+_)/4,I=(x+d)/4;return y>g&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=C/n):g>M?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=w/s,r=I/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=C/r,s=I/r),this.set(n,s,r,e),this}let v=Math.sqrt((d-x)*(d-x)+(p-_)*(p-_)+(u-l)*(u-l));return Math.abs(v)<.001&&(v=1),this.x=(d-x)/v,this.y=(p-_)/v,this.z=(u-l)/v,this.w=Math.acos((f+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends Mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new We(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new go(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Pc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xo=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lc=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],f=n[s+1],l=n[s+2],p=n[s+3],u=r[o+0],m=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=f,t[e+2]=l,t[e+3]=p;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=x,t[e+3]=_;return}if(p!==_||c!==u||f!==m||l!==x){let d=1-a,h=c*u+f*m+l*x+p*_,v=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let M=Math.sqrt(y),w=Math.atan2(M,h*v);d=Math.sin(d*w)/M,a=Math.sin(a*w)/M}let g=a*v;if(c=c*d+u*g,f=f*d+m*g,l=l*d+x*g,p=p*d+_*g,d===1-a){let M=1/Math.sqrt(c*c+f*f+l*l+p*p);c*=M,f*=M,l*=M,p*=M}}t[e]=c,t[e+1]=f,t[e+2]=l,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],f=n[s+2],l=n[s+3],p=r[o],u=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+l*p+c*m-f*u,t[e+1]=c*x+l*u+f*p-a*m,t[e+2]=f*x+l*m+a*u-c*p,t[e+3]=l*x-a*p-c*u-f*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,f=a(n/2),l=a(s/2),p=a(r/2),u=c(n/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*l*p+f*m*x,this._y=f*m*p-u*l*x,this._z=f*l*x+u*m*p,this._w=f*l*p-u*m*x;break;case"YXZ":this._x=u*l*p+f*m*x,this._y=f*m*p-u*l*x,this._z=f*l*x-u*m*p,this._w=f*l*p+u*m*x;break;case"ZXY":this._x=u*l*p-f*m*x,this._y=f*m*p+u*l*x,this._z=f*l*x+u*m*p,this._w=f*l*p-u*m*x;break;case"ZYX":this._x=u*l*p-f*m*x,this._y=f*m*p+u*l*x,this._z=f*l*x-u*m*p,this._w=f*l*p+u*m*x;break;case"YZX":this._x=u*l*p+f*m*x,this._y=f*m*p+u*l*x,this._z=f*l*x-u*m*p,this._w=f*l*p-u*m*x;break;case"XZY":this._x=u*l*p-f*m*x,this._y=f*m*p-u*l*x,this._z=f*l*x+u*m*p,this._w=f*l*p+u*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],f=e[2],l=e[6],p=e[10],u=n+a+p;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(l-c)*m,this._y=(r-f)*m,this._z=(o-s)*m}else if(n>a&&n>p){let m=2*Math.sqrt(1+n-a-p);this._w=(l-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+f)/m}else if(a>p){let m=2*Math.sqrt(1+a-n-p);this._w=(r-f)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+l)/m}else{let m=2*Math.sqrt(1+p-n-a);this._w=(o-s)/m,this._x=(r+f)/m,this._y=(c+l)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,f=e._z,l=e._w;return this._x=n*l+o*a+s*f-r*c,this._y=s*l+o*c+r*a-n*f,this._z=r*l+o*f+n*c-s*a,this._w=o*l-n*a-s*c-r*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let f=Math.sqrt(c),l=Math.atan2(f,a),p=Math.sin((1-e)*l)/f,u=Math.sin(e*l)/f;return this._w=o*p+this._w*u,this._x=n*p+this._x*u,this._y=s*p+this._y*u,this._z=r*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,f=2*(o*s-a*n),l=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*f+o*p-a*l,this.y=n+c*l+a*f-r*p,this.z=s+c*p+r*l-o*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pa=new N,Ch=new In,Pn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),Fr.subVectors(this.max,js),hs.subVectors(t.a,js),us.subVectors(t.b,js),fs.subVectors(t.c,js),ui.subVectors(us,hs),fi.subVectors(fs,us),Di.subVectors(hs,fs);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Di.z,Di.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Di.z,0,-Di.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Di.y,Di.x,0];return!ma(e,hs,us,fs,Fr)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,hs,us,fs,Fr))?!1:(Or.crossVectors(ui,fi),e=[Or.x,Or.y,Or.z],ma(e,hs,us,fs,Fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Vn=[new N,new N,new N,new N,new N,new N,new N,new N],dn=new N,Nr=new Pn,hs=new N,us=new N,fs=new N,ui=new N,fi=new N,Di=new N,js=new N,Fr=new N,Or=new N,Ui=new N;function ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ui.fromArray(i,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),c=t.dot(Ui),f=e.dot(Ui),l=n.dot(Ui);if(Math.max(-Math.max(c,f,l),Math.min(c,f,l))>a)return!1}return!0}var dp=new Pn,Qs=new N,ga=new N,Ln=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(ga)),this.expandByPoint(Qs.copy(t.center).sub(ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hn=new N,xa=new N,Br=new N,di=new N,_a=new N,zr=new N,va=new N,Ns=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xa.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),di.copy(this.origin).sub(xa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Br),a=di.dot(this.direction),c=-di.dot(Br),f=di.lengthSq(),l=Math.abs(1-o*o),p,u,m,x;if(l>0)if(p=o*c-a,u=o*a-c,x=r*l,p>=0)if(u>=-x)if(u<=x){let _=1/l;p*=_,u*=_,m=p*(p+o*u+2*a)+u*(o*p+u+2*c)+f}else u=r,p=Math.max(0,-(o*u+a)),m=-p*p+u*(u+2*c)+f;else u=-r,p=Math.max(0,-(o*u+a)),m=-p*p+u*(u+2*c)+f;else u<=-x?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-c),r),m=-p*p+u*(u+2*c)+f):u<=x?(p=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+f):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-c),r),m=-p*p+u*(u+2*c)+f);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),m=-p*p+u*(u+2*c)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(xa).addScaledVector(Br,u),m}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,f=1/this.direction.x,l=1/this.direction.y,p=1/this.direction.z,u=this.origin;return f>=0?(n=(t.min.x-u.x)*f,s=(t.max.x-u.x)*f):(n=(t.max.x-u.x)*f,s=(t.min.x-u.x)*f),l>=0?(r=(t.min.y-u.y)*l,o=(t.max.y-u.y)*l):(r=(t.max.y-u.y)*l,o=(t.min.y-u.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,r){_a.subVectors(e,t),zr.subVectors(n,t),va.crossVectors(_a,zr);let o=this.direction.dot(va),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);let c=a*this.direction.dot(zr.crossVectors(di,zr));if(c<0)return null;let f=a*this.direction.dot(_a.cross(di));if(f<0||c+f>o)return null;let l=-a*di.dot(va);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class i{constructor(t,e,n,s,r,o,a,c,f,l,p,u,m,x,_,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,f,l,p,u,m,x,_,d)}set(t,e,n,s,r,o,a,c,f,l,p,u,m,x,_,d){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=f,h[6]=l,h[10]=p,h[14]=u,h[3]=m,h[7]=x,h[11]=_,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),o=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),f=Math.sin(s),l=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=o*l,m=o*p,x=a*l,_=a*p;e[0]=c*l,e[4]=-c*p,e[8]=f,e[1]=m+x*f,e[5]=u-_*f,e[9]=-a*c,e[2]=_-u*f,e[6]=x+m*f,e[10]=o*c}else if(t.order==="YXZ"){let u=c*l,m=c*p,x=f*l,_=f*p;e[0]=u+_*a,e[4]=x*a-m,e[8]=o*f,e[1]=o*p,e[5]=o*l,e[9]=-a,e[2]=m*a-x,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*l,m=c*p,x=f*l,_=f*p;e[0]=u-_*a,e[4]=-o*p,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*l,e[9]=_-u*a,e[2]=-o*f,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*l,m=o*p,x=a*l,_=a*p;e[0]=c*l,e[4]=x*f-m,e[8]=u*f+_,e[1]=c*p,e[5]=_*f+u,e[9]=m*f-x,e[2]=-f,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,m=o*f,x=a*c,_=a*f;e[0]=c*l,e[4]=_-u*p,e[8]=x*p+m,e[1]=p,e[5]=o*l,e[9]=-a*l,e[2]=-f*l,e[6]=m*p+x,e[10]=u-_*p}else if(t.order==="XZY"){let u=o*c,m=o*f,x=a*c,_=a*f;e[0]=c*l,e[4]=-p,e[8]=f*l,e[1]=u*p+_,e[5]=o*l,e[9]=m*p-x,e[2]=x*p-m,e[6]=a*l,e[10]=_*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pp,t,mp)}lookAt(t,e,n){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),pi.crossVectors(n,Ze),pi.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),pi.crossVectors(n,Ze)),pi.normalize(),kr.crossVectors(Ze,pi),s[0]=pi.x,s[4]=kr.x,s[8]=Ze.x,s[1]=pi.y,s[5]=kr.y,s[9]=Ze.y,s[2]=pi.z,s[6]=kr.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],f=n[12],l=n[1],p=n[5],u=n[9],m=n[13],x=n[2],_=n[6],d=n[10],h=n[14],v=n[3],y=n[7],g=n[11],M=n[15],w=s[0],C=s[4],I=s[8],S=s[12],b=s[1],A=s[5],L=s[9],D=s[13],O=s[2],Z=s[6],W=s[10],it=s[14],q=s[3],ut=s[7],dt=s[11],Tt=s[15];return r[0]=o*w+a*b+c*O+f*q,r[4]=o*C+a*A+c*Z+f*ut,r[8]=o*I+a*L+c*W+f*dt,r[12]=o*S+a*D+c*it+f*Tt,r[1]=l*w+p*b+u*O+m*q,r[5]=l*C+p*A+u*Z+m*ut,r[9]=l*I+p*L+u*W+m*dt,r[13]=l*S+p*D+u*it+m*Tt,r[2]=x*w+_*b+d*O+h*q,r[6]=x*C+_*A+d*Z+h*ut,r[10]=x*I+_*L+d*W+h*dt,r[14]=x*S+_*D+d*it+h*Tt,r[3]=v*w+y*b+g*O+M*q,r[7]=v*C+y*A+g*Z+M*ut,r[11]=v*I+y*L+g*W+M*dt,r[15]=v*S+y*D+g*it+M*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],f=t[13],l=t[2],p=t[6],u=t[10],m=t[14],x=t[3],_=t[7],d=t[11],h=t[15];return x*(+r*c*p-s*f*p-r*a*u+n*f*u+s*a*m-n*c*m)+_*(+e*c*m-e*f*u+r*o*u-s*o*m+s*f*l-r*c*l)+d*(+e*f*p-e*a*m-r*o*p+n*o*m+r*a*l-n*f*l)+h*(-s*a*l-e*c*p+e*a*u+s*o*p-n*o*u+n*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],l=t[8],p=t[9],u=t[10],m=t[11],x=t[12],_=t[13],d=t[14],h=t[15],v=p*d*f-_*u*f+_*c*m-a*d*m-p*c*h+a*u*h,y=x*u*f-l*d*f-x*c*m+o*d*m+l*c*h-o*u*h,g=l*_*f-x*p*f+x*a*m-o*_*m-l*a*h+o*p*h,M=x*p*c-l*_*c-x*a*u+o*_*u+l*a*d-o*p*d,w=e*v+n*y+s*g+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=v*C,t[1]=(_*u*r-p*d*r-_*s*m+n*d*m+p*s*h-n*u*h)*C,t[2]=(a*d*r-_*c*r+_*s*f-n*d*f-a*s*h+n*c*h)*C,t[3]=(p*c*r-a*u*r-p*s*f+n*u*f+a*s*m-n*c*m)*C,t[4]=y*C,t[5]=(l*d*r-x*u*r+x*s*m-e*d*m-l*s*h+e*u*h)*C,t[6]=(x*c*r-o*d*r-x*s*f+e*d*f+o*s*h-e*c*h)*C,t[7]=(o*u*r-l*c*r+l*s*f-e*u*f-o*s*m+e*c*m)*C,t[8]=g*C,t[9]=(x*p*r-l*_*r-x*n*m+e*_*m+l*n*h-e*p*h)*C,t[10]=(o*_*r-x*a*r+x*n*f-e*_*f-o*n*h+e*a*h)*C,t[11]=(l*a*r-o*p*r-l*n*f+e*p*f+o*n*m-e*a*m)*C,t[12]=M*C,t[13]=(l*_*s-x*p*s+x*n*u-e*_*u-l*n*d+e*p*d)*C,t[14]=(x*a*s-o*_*s-x*n*c+e*_*c+o*n*d-e*a*d)*C,t[15]=(o*p*s-l*a*s+l*n*c-e*p*c-o*n*u+e*a*u)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,f=r*o,l=r*a;return this.set(f*o+n,f*a-s*c,f*c+s*a,0,f*a+s*c,l*a+n,l*c-s*o,0,f*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,f=r+r,l=o+o,p=a+a,u=r*f,m=r*l,x=r*p,_=o*l,d=o*p,h=a*p,v=c*f,y=c*l,g=c*p,M=n.x,w=n.y,C=n.z;return s[0]=(1-(_+h))*M,s[1]=(m+g)*M,s[2]=(x-y)*M,s[3]=0,s[4]=(m-g)*w,s[5]=(1-(u+h))*w,s[6]=(d+v)*w,s[7]=0,s[8]=(x+y)*C,s[9]=(d-v)*C,s[10]=(1-(u+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ds.set(s[0],s[1],s[2]).length(),o=ds.set(s[4],s[5],s[6]).length(),a=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);let f=1/r,l=1/o,p=1/a;return pn.elements[0]*=f,pn.elements[1]*=f,pn.elements[2]*=f,pn.elements[4]*=l,pn.elements[5]*=l,pn.elements[6]*=l,pn.elements[8]*=p,pn.elements[9]*=p,pn.elements[10]*=p,e.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Yn){let c=this.elements,f=2*r/(e-t),l=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),m,x;if(a===Yn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===po)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=l,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn){let c=this.elements,f=1/(e-t),l=1/(n-s),p=1/(o-r),u=(e+t)*f,m=(n+s)*l,x,_;if(a===Yn)x=(o+r)*p,_=-2*p;else if(a===po)x=r*p,_=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*f,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ds=new N,pn=new qt,pp=new N(0,0,0),mp=new N(1,1,1),pi=new N,kr=new N,Ze=new N,Rh=new qt,Ih=new In,Xe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],f=s[5],l=s[9],p=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,f),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,f),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gp=0,Ph=new N,ps=new In,Gn=new qt,Vr=new N,tr=new N,xp=new N,_p=new In,Lh=new N(1,0,0),Dh=new N(0,1,0),Uh=new N(0,0,1),Nh={type:"added"},vp={type:"removed"},ms={type:"childadded",child:null},ya={type:"childremoved",child:null},_e=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Xe,n=new In,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Gt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(tr,Vr,this.up):Gn.lookAt(Vr,tr,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(Gn),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nh),ms.child=t,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vp),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nh),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,_p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let f=0,l=c.length;f<l;f++){let p=c[f];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,f=this.material.length;c<f;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),f=o(t.textures),l=o(t.images),p=o(t.shapes),u=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),f.length>0&&(n.textures=f),l.length>0&&(n.images=l),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let f in a){let l=a[f];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};_e.DEFAULT_UP=new N(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new N,Wn=new N,Ma=new N,Xn=new N,gs=new N,xs=new N,Fh=new N,ba=new N,Sa=new N,wa=new N,Ta=new he,Ea=new he,Aa=new he,Vi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),Wn.subVectors(n,e),Ma.subVectors(t,e);let o=mn.dot(mn),a=mn.dot(Wn),c=mn.dot(Ma),f=Wn.dot(Wn),l=Wn.dot(Ma),p=o*f-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,m=(f*c-a*l)*u,x=(o*l-a*c)*u;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ta.setScalar(0),Ea.setScalar(0),Aa.setScalar(0),Ta.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,n),Aa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ta,r.x),o.addScaledVector(Ea,r.y),o.addScaledVector(Aa,r.z),o}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Wn.subVectors(t,e),mn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),mn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;gs.subVectors(s,n),xs.subVectors(r,n),ba.subVectors(t,n);let c=gs.dot(ba),f=xs.dot(ba);if(c<=0&&f<=0)return e.copy(n);Sa.subVectors(t,s);let l=gs.dot(Sa),p=xs.dot(Sa);if(l>=0&&p<=l)return e.copy(s);let u=c*p-l*f;if(u<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(n).addScaledVector(gs,o);wa.subVectors(t,r);let m=gs.dot(wa),x=xs.dot(wa);if(x>=0&&m<=x)return e.copy(r);let _=m*f-c*x;if(_<=0&&f>=0&&x<=0)return a=f/(f-x),e.copy(n).addScaledVector(xs,a);let d=l*x-m*p;if(d<=0&&p-l>=0&&m-x>=0)return Fh.subVectors(r,s),a=(p-l)/(p-l+(m-x)),e.copy(s).addScaledVector(Fh,a);let h=1/(d+_+u);return o=_*h,a=u*h,e.copy(n).addScaledVector(gs,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function Ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Ml(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ca(o,r,t+1/3),this.g=Ca(o,r,t),this.b=Ca(o,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Kt.fromWorkingColorSpace(Re.copy(this),t),Math.round(Te(Re.r*255,0,255))*65536+Math.round(Te(Re.g*255,0,255))*256+Math.round(Te(Re.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Re.copy(this),e);let n=Re.r,s=Re.g,r=Re.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,f,l=(a+o)/2;if(a===o)c=0,f=0;else{let p=o-a;switch(f=l<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=f,t.l=l,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Ie){Kt.fromWorkingColorSpace(Re.copy(this),t);let e=Re.r,n=Re.g,s=Re.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Hr);let n=ar(mi.h,Hr.h,e),s=ar(mi.s,Hr.s,e),r=ar(mi.l,Hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new Ft;Ft.NAMES=Hu;var yp=0,bi=class extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Ji(),this.name="",this.blending=Ts,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pe=class extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new N,Gr=new Dt,Ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vh&&(t.usage=this.usage),t}};var Fs=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _o=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mp=0,sn=new qt,Ra=new _e,_s=new N,Je=new Pn,er=new Pn,Se=new N,pe=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vu(t)?_o:Fs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(Se.addVectors(Je.min,er.min),Je.expandByPoint(Se),Se.addVectors(Je.max,er.max),Je.expandByPoint(Se)):(Je.expandByPoint(er.min),Je.expandByPoint(er.max))}Je.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Se.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Se));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let f=0,l=a.count;f<l;f++)Se.fromBufferAttribute(a,f),c&&(_s.fromBufferAttribute(t,f),Se.add(_s)),s=Math.max(s,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new N,c[I]=new N;let f=new N,l=new N,p=new N,u=new Dt,m=new Dt,x=new Dt,_=new N,d=new N;function h(I,S,b){f.fromBufferAttribute(n,I),l.fromBufferAttribute(n,S),p.fromBufferAttribute(n,b),u.fromBufferAttribute(r,I),m.fromBufferAttribute(r,S),x.fromBufferAttribute(r,b),l.sub(f),p.sub(f),m.sub(u),x.sub(u);let A=1/(m.x*x.y-x.x*m.y);isFinite(A)&&(_.copy(l).multiplyScalar(x.y).addScaledVector(p,-m.y).multiplyScalar(A),d.copy(p).multiplyScalar(m.x).addScaledVector(l,-x.x).multiplyScalar(A),a[I].add(_),a[S].add(_),a[b].add(_),c[I].add(d),c[S].add(d),c[b].add(d))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,S=v.length;I<S;++I){let b=v[I],A=b.start,L=b.count;for(let D=A,O=A+L;D<O;D+=3)h(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new N,g=new N,M=new N,w=new N;function C(I){M.fromBufferAttribute(s,I),w.copy(M);let S=a[I];y.copy(S),y.sub(M.multiplyScalar(M.dot(S))).normalize(),g.crossVectors(w,S);let A=g.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,A)}for(let I=0,S=v.length;I<S;++I){let b=v[I],A=b.start,L=b.count;for(let D=A,O=A+L;D<O;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,f=new N,l=new N,p=new N;if(t)for(let u=0,m=t.count;u<m;u+=3){let x=t.getX(u+0),_=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,d),l.subVectors(o,r),p.subVectors(s,r),l.cross(p),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),f.fromBufferAttribute(n,d),a.add(l),c.add(l),f.add(l),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(d,f.x,f.y,f.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),l.subVectors(o,r),p.subVectors(s,r),l.cross(p),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(a,c){let f=a.array,l=a.itemSize,p=a.normalized,u=new f.constructor(c.length*l),m=0,x=0;for(let _=0,d=c.length;_<d;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*l;for(let h=0;h<l;h++)u[x++]=f[m++]}return new Ne(u,l,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],f=t(c,n);e.setAttribute(a,f)}let r=this.morphAttributes;for(let a in r){let c=[],f=r[a];for(let l=0,p=f.length;l<p;l++){let u=f[l],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let f=o[a];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let f in c)c[f]!==void 0&&(t[f]=c[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let f=n[c];t.data.attributes[c]=f.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let f=this.morphAttributes[c],l=[];for(let p=0,u=f.length;p<u;p++){let m=f[p];l.push(m.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let f in s){let l=s[f];this.setAttribute(f,l.clone(e))}let r=t.morphAttributes;for(let f in r){let l=[],p=r[f];for(let u=0,m=p.length;u<m;u++)l.push(p[u].clone(e));this.morphAttributes[f]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let f=0,l=o.length;f<l;f++){let p=o[f];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=new qt,Ni=new Ns,Wr=new Ln,Bh=new N,Xr=new N,qr=new N,Yr=new N,Ia=new N,$r=new N,zh=new N,Zr=new N,ne=class extends _e{constructor(t=new pe,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$r.set(0,0,0);for(let c=0,f=r.length;c<f;c++){let l=a[c],p=r[c];l!==0&&(Ia.fromBufferAttribute(p,t),o?$r.addScaledVector(Ia,l):$r.addScaledVector(Ia.sub(e),l))}e.add($r)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(Wr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Wr,Bh)===null||Ni.origin.distanceToSquared(Bh)>(t.far-t.near)**2))&&(Oh.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,f=r.attributes.uv,l=r.attributes.uv1,p=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let d=u[x],h=o[d.materialIndex],v=Math.max(d.start,m.start),y=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let g=v,M=y;g<M;g+=3){let w=a.getX(g),C=a.getX(g+1),I=a.getX(g+2);s=Jr(this,h,t,n,f,l,p,w,C,I),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let d=x,h=_;d<h;d+=3){let v=a.getX(d),y=a.getX(d+1),g=a.getX(d+2);s=Jr(this,o,t,n,f,l,p,v,y,g),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let d=u[x],h=o[d.materialIndex],v=Math.max(d.start,m.start),y=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let g=v,M=y;g<M;g+=3){let w=g,C=g+1,I=g+2;s=Jr(this,h,t,n,f,l,p,w,C,I),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let d=x,h=_;d<h;d+=3){let v=d,y=d+1,g=d+2;s=Jr(this,o,t,n,f,l,p,v,y,g),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function bp(i,t,e,n,s,r,o,a){let c;if(t.side===Ge?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===yi,a),c===null)return null;Zr.copy(a),Zr.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(Zr);return f<e.near||f>e.far?null:{distance:f,point:Zr.clone(),object:i}}function Jr(i,t,e,n,s,r,o,a,c,f){i.getVertexPosition(a,Xr),i.getVertexPosition(c,qr),i.getVertexPosition(f,Yr);let l=bp(i,t,e,n,Xr,qr,Yr,zh);if(l){let p=new N;Vi.getBarycoord(zh,Xr,qr,Yr,p),s&&(l.uv=Vi.getInterpolatedAttribute(s,a,c,f,p,new Dt)),r&&(l.uv1=Vi.getInterpolatedAttribute(r,a,c,f,p,new Dt)),o&&(l.normal=Vi.getInterpolatedAttribute(o,a,c,f,p,new N),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:c,c:f,normal:new N,materialIndex:0};Vi.getNormal(Xr,qr,Yr,u.normal),l.face=u,l.barycoord=p}return l}var Kn=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],f=[],l=[],p=[],u=0,m=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(p,2));function x(_,d,h,v,y,g,M,w,C,I,S){let b=g/C,A=M/I,L=g/2,D=M/2,O=w/2,Z=C+1,W=I+1,it=0,q=0,ut=new N;for(let dt=0;dt<W;dt++){let Tt=dt*A-D;for(let zt=0;zt<Z;zt++){let H=zt*b-L;ut[_]=H*v,ut[d]=Tt*y,ut[h]=O,f.push(ut.x,ut.y,ut.z),ut[_]=0,ut[d]=0,ut[h]=w>0?1:-1,l.push(ut.x,ut.y,ut.z),p.push(zt/C),p.push(1-dt/I),it+=1}}for(let dt=0;dt<I;dt++)for(let Tt=0;Tt<C;Tt++){let zt=u+Tt+Z*dt,H=u+Tt+Z*(dt+1),U=u+(Tt+1)+Z*(dt+1),P=u+(Tt+1)+Z*dt;c.push(zt,H,P),c.push(H,U,P),q+=6}a.addGroup(m,q,S),m+=q,u+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ue(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function Sp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var wp={clone:Os,merge:Ue},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vo=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new N,kh=new Dt,Vh=new Dt,Ke=class extends vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,kh,Vh),e.subVectors(Vh,kh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(or*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,f=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/f,s*=o.width/c,n*=o.height/f}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vs=-90,ys=1,Dc=class extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(vs,ys,t,e);s.layers=this.layers,this.add(s);let r=new Ke(vs,ys,t,e);r.layers=this.layers,this.add(r);let o=new Ke(vs,ys,t,e);o.layers=this.layers,this.add(o);let a=new Ke(vs,ys,t,e);a.layers=this.layers,this.add(a);let c=new Ke(vs,ys,t,e);c.layers=this.layers,this.add(c);let f=new Ke(vs,ys,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let f of e)this.remove(f);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,f,l]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,f),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(p,u,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},yo=class extends We{constructor(t,e,n,s,r,o,a,c,f,l){t=t!==void 0?t:[],e=e!==void 0?e:Ps,super(t,e,n,s,r,o,a,c,f,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uc=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:_i});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Rn),new Dc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Pa=new N,Ap=new N,Cp=new Gt,gn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pa.subVectors(n,e).cross(Ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Pa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cp.getNormalMatrix(t),s=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new Ln,Kr=new N,pr=class{constructor(t=new gn,e=new gn,n=new gn,s=new gn,r=new gn,o=new gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],f=s[4],l=s[5],p=s[6],u=s[7],m=s[8],x=s[9],_=s[10],d=s[11],h=s[12],v=s[13],y=s[14],g=s[15];if(n[0].setComponents(c-r,u-f,d-m,g-h).normalize(),n[1].setComponents(c+r,u+f,d+m,g+h).normalize(),n[2].setComponents(c+o,u+l,d+x,g+v).normalize(),n[3].setComponents(c-o,u-l,d-x,g-v).normalize(),n[4].setComponents(c-a,u-p,d-_,g-y).normalize(),e===Yn)n[5].setComponents(c+a,u+p,d+_,g+y).normalize();else if(e===po)n[5].setComponents(a,p,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Kr.x=s.normal.x>0?t.max.x:t.min.x,Kr.y=s.normal.y>0?t.max.y:t.min.y,Kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rp(i){let t=new WeakMap;function e(a,c){let f=a.array,l=a.usage,p=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,l),a.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(f instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,f){let l=c.array,p=c.updateRanges;if(i.bindBuffer(f,a),p.length===0)i.bufferSubData(f,0,l);else{p.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<p.length;m++){let x=p[u],_=p[m];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++u,p[u]=_)}p.length=u+1;for(let m=0,x=p.length;m<x;m++){let _=p[m];i.bufferSubData(f,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let f=t.get(a);if(f===void 0)t.set(a,e(a,c));else if(f.version<a.version){if(f.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,a,c),f.version=a.version}}return{get:s,remove:r,update:o}}var Un=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),f=a+1,l=c+1,p=t/a,u=e/c,m=[],x=[],_=[],d=[];for(let h=0;h<l;h++){let v=h*u-o;for(let y=0;y<f;y++){let g=y*p-r;x.push(g,-v,0),_.push(0,0,1),d.push(y/a),d.push(1-h/c)}}for(let h=0;h<c;h++)for(let v=0;v<a;v++){let y=v+f*h,g=v+f*(h+1),M=v+1+f*(h+1),w=v+1+f*h;m.push(y,g,w),m.push(g,M,w)}this.setIndex(m),this.setAttribute("position",new Yt(x,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qp=`#define PI 3.141592653589793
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
} // validated`,tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,em=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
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
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Am=`PhysicalMaterial material;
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
#endif`,Cm=`struct PhysicalMaterial {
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
}`,Rm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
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
#endif`,Qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,H0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,j0=`#define PHONG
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
}`,Q0=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,eg=`#define TOON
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
}`,ng=`#define TOON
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
}`,ig=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,ag=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Ip,alphahash_pars_fragment:Pp,alphamap_fragment:Lp,alphamap_pars_fragment:Dp,alphatest_fragment:Up,alphatest_pars_fragment:Np,aomap_fragment:Fp,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:kp,beginnormal_vertex:Vp,bsdfs:Hp,iridescence_fragment:Gp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:$p,color_fragment:Zp,color_pars_fragment:Jp,color_pars_vertex:Kp,color_vertex:jp,common:Qp,cube_uv_reflection_fragment:tm,defaultnormal_vertex:em,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:om,colorspace_pars_fragment:am,envmap_fragment:cm,envmap_common_pars_fragment:lm,envmap_pars_fragment:hm,envmap_pars_vertex:um,envmap_physical_pars_fragment:bm,envmap_vertex:fm,fog_vertex:dm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:_m,lights_lambert_fragment:vm,lights_lambert_pars_fragment:ym,lights_pars_begin:Mm,lights_toon_fragment:Sm,lights_toon_pars_fragment:wm,lights_phong_fragment:Tm,lights_phong_pars_fragment:Em,lights_physical_fragment:Am,lights_physical_pars_fragment:Cm,lights_fragment_begin:Rm,lights_fragment_maps:Im,lights_fragment_end:Pm,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:Nm,map_fragment:Fm,map_pars_fragment:Om,map_particle_fragment:Bm,map_particle_pars_fragment:zm,metalnessmap_fragment:km,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Hm,morphcolor_vertex:Gm,morphnormal_vertex:Wm,morphtarget_pars_vertex:Xm,morphtarget_vertex:qm,normal_fragment_begin:Ym,normal_fragment_maps:$m,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:Km,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:Qm,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:e0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:o0,dithering_fragment:a0,dithering_pars_fragment:c0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:f0,shadowmap_vertex:d0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:_0,specularmap_fragment:v0,specularmap_pars_fragment:y0,tonemapping_fragment:M0,tonemapping_pars_fragment:b0,transmission_fragment:S0,transmission_pars_fragment:w0,uv_pars_fragment:T0,uv_pars_vertex:E0,uv_vertex:A0,worldpos_vertex:C0,background_vert:R0,background_frag:I0,backgroundCube_vert:P0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:U0,depth_vert:N0,depth_frag:F0,distanceRGBA_vert:O0,distanceRGBA_frag:B0,equirect_vert:z0,equirect_frag:k0,linedashed_vert:V0,linedashed_frag:H0,meshbasic_vert:G0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:Y0,meshmatcap_frag:$0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:K0,meshphong_frag:j0,meshphysical_vert:Q0,meshphysical_frag:tg,meshtoon_vert:eg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:og,sprite_vert:ag,sprite_frag:cg},_t={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Cn={basic:{uniforms:Ue([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ue([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ue([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ue([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ue([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ue([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ue([_t.points,_t.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ue([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ue([_t.common,_t.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ue([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ue([_t.sprite,_t.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ue([_t.common,_t.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ue([_t.lights,_t.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Cn.physical={uniforms:Ue([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var jr={r:0,b:0,g:0},Oi=new Xe,lg=new qt;function hg(i,t,e,n,s,r,o){let a=new Ft(0),c=r===!0?0:1,f,l,p=null,u=0,m=null;function x(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function _(v){let y=!1,g=x(v);g===null?h(a,c):g&&g.isColor&&(h(g,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(v,y){let g=x(y);g&&(g.isCubeTexture||g.mapping===zo)?(l===void 0&&(l=new ne(new Kn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Os(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Oi.copy(y.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),l.material.uniforms.envMap.value=g,l.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(Oi)),l.material.toneMapped=Kt.getTransfer(g.colorSpace)!==ie,(p!==g||u!==g.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,p=g,u=g.version,m=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(f===void 0&&(f=new ne(new Un(2,2),new Dn({name:"BackgroundMaterial",uniforms:Os(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=g,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.toneMapped=Kt.getTransfer(g.colorSpace)!==ie,g.matrixAutoUpdate===!0&&g.updateMatrix(),f.material.uniforms.uvTransform.value.copy(g.matrix),(p!==g||u!==g.version||m!==i.toneMapping)&&(f.material.needsUpdate=!0,p=g,u=g.version,m=i.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null))}function h(v,y){v.getRGB(jr,Gu(i)),n.buffers.color.setClear(jr.r,jr.g,jr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,h(a,c)},render:_,addToRenderList:d}}function ug(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,A,L,D,O){let Z=!1,W=p(D,L,A);r!==W&&(r=W,f(r.object)),Z=m(b,D,L,O),Z&&x(b,D,L,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,g(b,A,L,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function f(b){return i.bindVertexArray(b)}function l(b){return i.deleteVertexArray(b)}function p(b,A,L){let D=L.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let Z=O[A.id];Z===void 0&&(Z={},O[A.id]=Z);let W=Z[D];return W===void 0&&(W=u(c()),Z[D]=W),W}function u(b){let A=[],L=[],D=[];for(let O=0;O<e;O++)A[O]=0,L[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:D,object:b,attributes:{},index:null}}function m(b,A,L,D){let O=r.attributes,Z=A.attributes,W=0,it=L.getAttributes();for(let q in it)if(it[q].location>=0){let dt=O[q],Tt=Z[q];if(Tt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(Tt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(Tt=b.instanceColor)),dt===void 0||dt.attribute!==Tt||Tt&&dt.data!==Tt.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function x(b,A,L,D){let O={},Z=A.attributes,W=0,it=L.getAttributes();for(let q in it)if(it[q].location>=0){let dt=Z[q];dt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor));let Tt={};Tt.attribute=dt,dt&&dt.data&&(Tt.data=dt.data),O[q]=Tt,W++}r.attributes=O,r.attributesNum=W,r.index=D}function _(){let b=r.newAttributes;for(let A=0,L=b.length;A<L;A++)b[A]=0}function d(b){h(b,0)}function h(b,A){let L=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;L[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),O[b]!==A&&(i.vertexAttribDivisor(b,A),O[b]=A)}function v(){let b=r.newAttributes,A=r.enabledAttributes;for(let L=0,D=A.length;L<D;L++)A[L]!==b[L]&&(i.disableVertexAttribArray(L),A[L]=0)}function y(b,A,L,D,O,Z,W){W===!0?i.vertexAttribIPointer(b,A,L,O,Z):i.vertexAttribPointer(b,A,L,D,O,Z)}function g(b,A,L,D){_();let O=D.attributes,Z=L.getAttributes(),W=A.defaultAttributeValues;for(let it in Z){let q=Z[it];if(q.location>=0){let ut=O[it];if(ut===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ut!==void 0){let dt=ut.normalized,Tt=ut.itemSize,zt=t.get(ut);if(zt===void 0)continue;let H=zt.buffer,U=zt.type,P=zt.bytesPerElement,X=U===i.INT||U===i.UNSIGNED_INT||ut.gpuType===pl;if(ut.isInterleavedBufferAttribute){let J=ut.data,nt=J.stride,at=ut.offset;if(J.isInstancedInterleavedBuffer){for(let Q=0;Q<q.locationSize;Q++)h(q.location+Q,J.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Q=0;Q<q.locationSize;Q++)d(q.location+Q);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Q=0;Q<q.locationSize;Q++)y(q.location+Q,Tt/q.locationSize,U,dt,nt*P,(at+Tt/q.locationSize*Q)*P,X)}else{if(ut.isInstancedBufferAttribute){for(let J=0;J<q.locationSize;J++)h(q.location+J,ut.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let J=0;J<q.locationSize;J++)d(q.location+J);i.bindBuffer(i.ARRAY_BUFFER,H);for(let J=0;J<q.locationSize;J++)y(q.location+J,Tt/q.locationSize,U,dt,Tt*P,Tt/q.locationSize*J*P,X)}}else if(W!==void 0){let dt=W[it];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(q.location,dt);break;case 3:i.vertexAttrib3fv(q.location,dt);break;case 4:i.vertexAttrib4fv(q.location,dt);break;default:i.vertexAttrib1fv(q.location,dt)}}}}v()}function M(){I();for(let b in n){let A=n[b];for(let L in A){let D=A[L];for(let O in D)l(D[O].object),delete D[O];delete A[L]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let A=n[b.id];for(let L in A){let D=A[L];for(let O in D)l(D[O].object),delete D[O];delete A[L]}delete n[b.id]}function C(b){for(let A in n){let L=n[A];if(L[b.id]===void 0)continue;let D=L[b.id];for(let O in D)l(D[O].object),delete D[O];delete L[b.id]}}function I(){S(),o=!0,r!==s&&(r=s,f(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:d,disableUnusedAttributes:v}}function fg(i,t,e){let n;function s(f){n=f}function r(f,l){i.drawArrays(n,f,l),e.update(l,n,1)}function o(f,l,p){p!==0&&(i.drawArraysInstanced(n,f,l,p),e.update(l,n,p))}function a(f,l,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,l,0,p);let m=0;for(let x=0;x<p;x++)m+=l[x];e.update(m,n,1)}function c(f,l,p,u){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f.length;x++)o(f[x],l[x],u[x]);else{m.multiDrawArraysInstancedWEBGL(n,f,0,l,0,u,0,p);let x=0;for(let _=0;_<p;_++)x+=l[_]*u[_];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function dg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==rn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let I=C===yr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==xn&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",l=c(f);l!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",l,"instead."),f=l);let p=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:p,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:M,maxSamples:w}}function pg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new gn,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let m=p.length!==0||u||n!==0||s;return s=u,n=p.length,m},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=l(p,u,0)},this.setState=function(p,u,m){let x=p.clippingPlanes,_=p.clipIntersection,d=p.clipShadows,h=i.get(p);if(!s||x===null||x.length===0||r&&!d)r?l(null):f();else{let v=r?0:n,y=v*4,g=h.clippingState||null;c.value=g,g=l(x,u,y,m);for(let M=0;M!==y;++M)g[M]=e[M];h.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function f(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(p,u,m,x){let _=p!==null?p.length:0,d=null;if(_!==0){if(d=c.value,x!==!0||d===null){let h=m+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<h)&&(d=new Float32Array(h));for(let y=0,g=m;y!==_;++y,g+=4)o.copy(p[y]).applyMatrix4(v,a),o.normal.toArray(d,g),d[g+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function mg(i){let t=new WeakMap;function e(o,a){return a===Qa?o.mapping=Ps:a===tc&&(o.mapping=Ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qa||a===tc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let f=new Uc(c.height);return f.fromEquirectangularTexture(i,o),t.set(o,f),o.addEventListener("dispose",s),e(f.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bs=class extends vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,o=r+f*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ws=4,Hh=[.125,.215,.35,.446,.526,.582],Hi=20,La=new Bs,Gh=new Ft,Da=null,Ua=0,Na=0,Fa=!1,zi=(1+Math.sqrt(5))/2,Ms=1/zi,Wh=[new N(-zi,Ms,0),new N(zi,Ms,0),new N(-Ms,0,zi),new N(Ms,0,zi),new N(0,zi,-Ms),new N(0,zi,Ms),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Da,Ua,Na),this._renderer.xr.enabled=Fa,t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:yr,format:rn,colorSpace:ks,depthBuffer:!1},s=Xh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gg(r)),this._blurMaterial=xg(r,t,e)}return s}_compileMaterial(t){let e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,La)}_sceneToCubeUV(t,e,n,s){let a=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],l=this._renderer,p=l.autoClear,u=l.toneMapping;l.getClearColor(Gh),l.toneMapping=vi,l.autoClear=!1;let m=new Pe({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),x=new ne(new Kn,m),_=!1,d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,_=!0):(m.color.copy(Gh),_=!0);for(let h=0;h<6;h++){let v=h%3;v===0?(a.up.set(0,c[h],0),a.lookAt(f[h],0,0)):v===1?(a.up.set(0,0,c[h]),a.lookAt(0,f[h],0)):(a.up.set(0,c[h],0),a.lookAt(0,0,f[h]));let y=this._cubeSize;Qr(s,v*y,h>2?y:0,y,y),l.setRenderTarget(s),_&&l.render(x,a),l.render(t,a)}x.geometry.dispose(),x.material.dispose(),l.toneMapping=u,l.autoClear=p,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ps||t.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,La)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wh[(s-r-1)%Wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,p=new ne(this._lodPlanes[s],f),u=f.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Hi-1),_=r/x,d=isFinite(r)?1+Math.floor(l*_):Hi;d>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Hi}`);let h=[],v=0;for(let C=0;C<Hi;++C){let I=C/_,S=Math.exp(-I*I/2);h.push(S),C===0?v+=S:C<d&&(v+=2*S)}for(let C=0;C<h.length;C++)h[C]=h[C]/v;u.envMap.value=t.texture,u.samples.value=d,u.weights.value=h,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=x,u.mipInt.value=y-n;let g=this._sizeLods[s],M=3*g*(s>y-ws?s-y+ws:0),w=4*(this._cubeSize-g);Qr(e,M,w,3*g,2*g),c.setRenderTarget(e),c.render(p,La)}};function gg(i){let t=[],e=[],n=[],s=i,r=i-ws+1+Hh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ws?c=Hh[o-i+ws-1]:o===0&&(c=0),n.push(c);let f=1/(a-2),l=-f,p=1+f,u=[l,l,p,l,p,p,l,l,p,p,l,p],m=6,x=6,_=3,d=2,h=1,v=new Float32Array(_*x*m),y=new Float32Array(d*x*m),g=new Float32Array(h*x*m);for(let w=0;w<m;w++){let C=w%3*2/3-1,I=w>2?0:-1,S=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];v.set(S,_*x*w),y.set(u,d*x*w);let b=[w,w,w,w,w,w];g.set(b,h*x*w)}let M=new pe;M.setAttribute("position",new Ne(v,_)),M.setAttribute("uv",new Ne(y,d)),M.setAttribute("faceIndex",new Ne(g,h)),t.push(M),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xh(i,t,e){let n=new Jn(i,t,e);return n.texture.mapping=zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xg(i,t,e){let n=new Float32Array(Hi),s=new N(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bl(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function qh(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Yh(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function bl(){return`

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
	`}function _g(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,f=c===Qa||c===tc,l=c===Ps||c===Ls;if(f||l){let p=t.get(a),u=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Mo(i)),p=f?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let m=a.image;return f&&m&&m.height>0||l&&m&&s(m)?(e===null&&(e=new Mo(i)),p=f?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let c=0,f=6;for(let l=0;l<f;l++)a[l]!==void 0&&c++;return c===f}function r(a){let c=a.target;c.removeEventListener("dispose",r);let f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yg(i,t,e,n){let s={},r=new WeakMap;function o(p){let u=p.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let _=u.morphAttributes[x];for(let d=0,h=_.length;d<h;d++)t.remove(_[d])}u.removeEventListener("dispose",o),delete s[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(p,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(p){let u=p.attributes;for(let x in u)t.update(u[x],i.ARRAY_BUFFER);let m=p.morphAttributes;for(let x in m){let _=m[x];for(let d=0,h=_.length;d<h;d++)t.update(_[d],i.ARRAY_BUFFER)}}function f(p){let u=[],m=p.index,x=p.attributes.position,_=0;if(m!==null){let v=m.array;_=m.version;for(let y=0,g=v.length;y<g;y+=3){let M=v[y+0],w=v[y+1],C=v[y+2];u.push(M,w,w,C,C,M)}}else if(x!==void 0){let v=x.array;_=x.version;for(let y=0,g=v.length/3-1;y<g;y+=3){let M=y+0,w=y+1,C=y+2;u.push(M,w,w,C,C,M)}}else return;let d=new(Vu(u)?_o:Fs)(u,1);d.version=_;let h=r.get(p);h&&t.remove(h),r.set(p,d)}function l(p){let u=r.get(p);if(u){let m=p.index;m!==null&&u.version<m.version&&f(p)}else f(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:l}}function Mg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,m){i.drawElements(n,m,r,u*o),e.update(m,n,1)}function f(u,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,u*o,x),e.update(m,n,x))}function l(u,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,x);let d=0;for(let h=0;h<x;h++)d+=m[h];e.update(d,n,1)}function p(u,m,x,_){if(x===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<u.length;h++)f(u[h]/o,m[h],_[h]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,r,u,0,_,0,x);let h=0;for(let v=0;v<x;v++)h+=m[v]*_[v];e.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=f,this.renderMultiDraw=l,this.renderMultiDrawInstances=p}function bg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sg(i,t,e){let n=new WeakMap,s=new he;function r(o,a,c){let f=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==p){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;m===!0&&(y=1),x===!0&&(y=2),_===!0&&(y=3);let g=a.attributes.position.count*y,M=1;g>t.maxTextureSize&&(M=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let w=new Float32Array(g*M*4*p),C=new xo(w,g,M,p);C.type=xn,C.needsUpdate=!0;let I=y*4;for(let b=0;b<p;b++){let A=d[b],L=h[b],D=v[b],O=g*M*4*b;for(let Z=0;Z<A.count;Z++){let W=Z*I;m===!0&&(s.fromBufferAttribute(A,Z),w[O+W+0]=s.x,w[O+W+1]=s.y,w[O+W+2]=s.z,w[O+W+3]=0),x===!0&&(s.fromBufferAttribute(L,Z),w[O+W+4]=s.x,w[O+W+5]=s.y,w[O+W+6]=s.z,w[O+W+7]=0),_===!0&&(s.fromBufferAttribute(D,Z),w[O+W+8]=s.x,w[O+W+9]=s.y,w[O+W+10]=s.z,w[O+W+11]=D.itemSize===4?s.w:1)}}u={count:p,texture:C,size:new Dt(g,M)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<f.length;_++)m+=f[_];let x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",f)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function wg(i,t,e,n){let s=new WeakMap;function r(c){let f=n.render.frame,l=c.geometry,p=t.get(c,l);if(s.get(p)!==f&&(t.update(p),s.set(p,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==f&&(u.update(),s.set(u,f))}return p}function o(){s=new WeakMap}function a(c){let f=c.target;f.removeEventListener("dispose",a),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:o}}var bo=class extends We{constructor(t,e,n,s,r,o,a,c,f,l=Es){if(l!==Es&&l!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Es&&(n=Xi),n===void 0&&l===Us&&(n=Ds),super(null,s,r,o,a,c,l,n,f),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=c!==void 0?c:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xu=new We,$h=new bo(1,1),qu=new xo,Yu=new Lc,$u=new yo,Zh=[],Jh=[],Kh=new Float32Array(16),jh=new Float32Array(9),Qh=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zh[s];if(r===void 0&&(r=new Float32Array(s),Zh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vo(i,t){let e=Jh[t];e===void 0&&(e=new Int32Array(t),Jh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function Rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),ye(e,n)}}function Ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;jh.set(n),i.uniformMatrix3fv(this.addr,!1,jh),ye(e,n)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Kh.set(n),i.uniformMatrix4fv(this.addr,!1,Kh),ye(e,n)}}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($h.compareFunction=ku,r=$h):r=Xu,e.setTexture2D(t||r,s)}function Vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yu,s)}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$u,s)}function Gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qu,s)}function Wg(i){switch(i){case 5126:return Tg;case 35664:return Eg;case 35665:return Ag;case 35666:return Cg;case 35674:return Rg;case 35675:return Ig;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ug;case 35669:case 35673:return Ng;case 5125:return Fg;case 36294:return Og;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Xg(i,t){i.uniform1fv(this.addr,t)}function qg(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function Yg(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function $g(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function Zg(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jg(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Kg(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jg(i,t){i.uniform1iv(this.addr,t)}function Qg(i,t){i.uniform2iv(this.addr,t)}function t1(i,t){i.uniform3iv(this.addr,t)}function e1(i,t){i.uniform4iv(this.addr,t)}function n1(i,t){i.uniform1uiv(this.addr,t)}function i1(i,t){i.uniform2uiv(this.addr,t)}function s1(i,t){i.uniform3uiv(this.addr,t)}function r1(i,t){i.uniform4uiv(this.addr,t)}function o1(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Xu,r[o])}function a1(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yu,r[o])}function c1(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$u,r[o])}function l1(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qu,r[o])}function h1(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return $g;case 35674:return Zg;case 35675:return Jg;case 35676:return Kg;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return l1}}var Nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wg(e.type)}},Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h1(e.type)}},Oc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Oa=/(\w+)(\])?(\[|\.)?/g;function tu(i,t){i.seq.push(t),i.map[t.id]=t}function u1(i,t,e){let n=i.name,s=n.length;for(Oa.lastIndex=0;;){let r=Oa.exec(n),o=Oa.lastIndex,a=r[1],c=r[2]==="]",f=r[3];if(c&&(a=a|0),f===void 0||f==="["&&o+2===s){tu(e,f===void 0?new Nc(a,i,t):new Fc(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Oc(a),tu(e,p)),e=p}}}var Cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);u1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function eu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var f1=37297,d1=0;function p1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var nu=new Gt;function m1(i){Kt._getMatrix(nu,Kt.workingColorSpace,i);let t=`mat3( ${nu.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case ko:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+p1(i.getShaderSource(t),o)}else return s}function g1(i,t){let e=m1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x1(i,t){let e;switch(t){case Ed:e="Linear";break;case Ad:e="Reinhard";break;case Cd:e="Cineon";break;case Rd:e="ACESFilmic";break;case Pd:e="AgX";break;case Ld:e="Neutral";break;case Id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var to=new N;function _1(){Kt.getLuminanceCoefficients(to);let i=to.x.toFixed(4),t=to.y.toFixed(4),e=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function y1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function rr(i){return i!==""}function su(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(i){return i.replace(b1,w1)}var S1=new Map;function w1(i,t){let e=Xt[t];if(e===void 0){let n=S1.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bc(e)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(i){return i.replace(T1,E1)}function E1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function A1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===dl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function C1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Ls:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function R1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ls&&(t="ENVMAP_MODE_REFRACTION"),t}function I1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cu:t="ENVMAP_BLENDING_MULTIPLY";break;case wd:t="ENVMAP_BLENDING_MIX";break;case Td:t="ENVMAP_BLENDING_ADD";break}return t}function P1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function L1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=A1(e),f=C1(e),l=R1(e),p=I1(e),u=P1(e),m=v1(e),x=y1(r),_=s.createProgram(),d,h,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(rr).join(`
`),d.length>0&&(d+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(rr).join(`
`),h.length>0&&(h+=`
`)):(d=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),h=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+l:"",e.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==vi?x1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,g1("linearToOutputTexel",e.outputColorSpace),_1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),o=Bc(o),o=su(o,e),o=ru(o,e),a=Bc(a),a=su(a,e),a=ru(a,e),o=ou(o),a=ou(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,h=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=v+d+o,g=v+h+a,M=eu(s,s.VERTEX_SHADER,y),w=eu(s,s.FRAGMENT_SHADER,g);s.attachShader(_,M),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(M).trim(),O=s.getShaderInfoLog(w).trim(),Z=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,w);else{let it=iu(s,M,"vertex"),q=iu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+it+`
`+q)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||O==="")&&(W=!1);W&&(A.diagnostics={runnable:Z,programLog:L,vertexShader:{log:D,prefix:d},fragmentShader:{log:O,prefix:h}})}s.deleteShader(M),s.deleteShader(w),I=new Cs(s,_),S=M1(s,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,f1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=w,this}var D1=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kc(t),e.set(t,n)),n}},kc=class{constructor(t){this.id=D1++,this.code=t,this.usedTimes=0}};function U1(i,t,e,n,s,r,o){let a=new dr,c=new zc,f=new Set,l=[],p=s.logarithmicDepthBuffer,u=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return f.add(S),S===0?"uv":`uv${S}`}function d(S,b,A,L,D){let O=L.fog,Z=D.geometry,W=S.isMeshStandardMaterial?L.environment:null,it=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),q=it&&it.mapping===zo?it.image.height:null,ut=x[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Tt=dt!==void 0?dt.length:0,zt=0;Z.morphAttributes.position!==void 0&&(zt=1),Z.morphAttributes.normal!==void 0&&(zt=2),Z.morphAttributes.color!==void 0&&(zt=3);let H,U,P,X;if(ut){let ee=Cn[ut];H=ee.vertexShader,U=ee.fragmentShader}else H=S.vertexShader,U=S.fragmentShader,c.update(S),P=c.getVertexShaderID(S),X=c.getFragmentShaderID(S);let J=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),at=D.isInstancedMesh===!0,Q=D.isBatchedMesh===!0,vt=!!S.map,ft=!!S.matcap,Ct=!!it,F=!!S.aoMap,pt=!!S.lightMap,lt=!!S.bumpMap,et=!!S.normalMap,ot=!!S.displacementMap,Ut=!!S.emissiveMap,gt=!!S.metalnessMap,R=!!S.roughnessMap,T=S.anisotropy>0,G=S.clearcoat>0,B=S.dispersion>0,tt=S.iridescence>0,j=S.sheen>0,Et=S.transmission>0,rt=T&&!!S.anisotropyMap,xt=G&&!!S.clearcoatMap,$t=G&&!!S.clearcoatNormalMap,ct=G&&!!S.clearcoatRoughnessMap,wt=tt&&!!S.iridescenceMap,Nt=tt&&!!S.iridescenceThicknessMap,Bt=j&&!!S.sheenColorMap,At=j&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,Wt=!!S.specularColorMap,se=!!S.specularIntensityMap,z=Et&&!!S.transmissionMap,yt=Et&&!!S.thicknessMap,K=!!S.gradientMap,st=!!S.alphaMap,St=S.alphaTest>0,Mt=!!S.alphaHash,Vt=!!S.extensions,de=vi;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(de=i.toneMapping);let Ae={shaderID:ut,shaderType:S.type,shaderName:S.name,vertexShader:H,fragmentShader:U,defines:S.defines,customVertexShaderID:P,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Q,batchingColor:Q&&D._colorsTexture!==null,instancing:at,instancingColor:at&&D.instanceColor!==null,instancingMorph:at&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ks,alphaToCoverage:!!S.alphaToCoverage,map:vt,matcap:ft,envMap:Ct,envMapMode:Ct&&it.mapping,envMapCubeUVHeight:q,aoMap:F,lightMap:pt,bumpMap:lt,normalMap:et,displacementMap:u&&ot,emissiveMap:Ut,normalMapObjectSpace:et&&S.normalMapType===Od,normalMapTangentSpace:et&&S.normalMapType===zu,metalnessMap:gt,roughnessMap:R,anisotropy:T,anisotropyMap:rt,clearcoat:G,clearcoatMap:xt,clearcoatNormalMap:$t,clearcoatRoughnessMap:ct,dispersion:B,iridescence:tt,iridescenceMap:wt,iridescenceThicknessMap:Nt,sheen:j,sheenColorMap:Bt,sheenRoughnessMap:At,specularMap:Zt,specularColorMap:Wt,specularIntensityMap:se,transmission:Et,transmissionMap:z,thicknessMap:yt,gradientMap:K,opaque:S.transparent===!1&&S.blending===Ts&&S.alphaToCoverage===!1,alphaMap:st,alphaTest:St,alphaHash:Mt,combine:S.combine,mapUv:vt&&_(S.map.channel),aoMapUv:F&&_(S.aoMap.channel),lightMapUv:pt&&_(S.lightMap.channel),bumpMapUv:lt&&_(S.bumpMap.channel),normalMapUv:et&&_(S.normalMap.channel),displacementMapUv:ot&&_(S.displacementMap.channel),emissiveMapUv:Ut&&_(S.emissiveMap.channel),metalnessMapUv:gt&&_(S.metalnessMap.channel),roughnessMapUv:R&&_(S.roughnessMap.channel),anisotropyMapUv:rt&&_(S.anisotropyMap.channel),clearcoatMapUv:xt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(S.sheenRoughnessMap.channel),specularMapUv:Zt&&_(S.specularMap.channel),specularColorMapUv:Wt&&_(S.specularColorMap.channel),specularIntensityMapUv:se&&_(S.specularIntensityMap.channel),transmissionMapUv:z&&_(S.transmissionMap.channel),thicknessMapUv:yt&&_(S.thicknessMap.channel),alphaMapUv:st&&_(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(et||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Z.attributes.uv&&(vt||st),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:nt,skinning:D.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:zt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:vt&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===ie,decodeVideoTextureEmissive:Ut&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===je,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=f.has(1),Ae.vertexUv2s=f.has(2),Ae.vertexUv3s=f.has(3),f.clear(),Ae}function h(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)b.push(A),b.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function g(S){let b=x[S.type],A;if(b){let L=Cn[b];A=wp.clone(L.uniforms)}else A=S.uniforms;return A}function M(S,b){let A;for(let L=0,D=l.length;L<D;L++){let O=l[L];if(O.cacheKey===b){A=O,++A.usedTimes;break}}return A===void 0&&(A=new L1(i,b,S,r),l.push(A)),A}function w(S){if(--S.usedTimes===0){let b=l.indexOf(S);l[b]=l[l.length-1],l.pop(),S.destroy()}}function C(S){c.remove(S)}function I(){c.dispose()}return{getParameters:d,getProgramCacheKey:h,getUniforms:g,acquireProgram:M,releaseProgram:w,releaseShaderCache:C,programs:l,dispose:I}}function N1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function F1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,u,m,x,_,d){let h=i[t];return h===void 0?(h={id:p.id,object:p,geometry:u,material:m,groupOrder:x,renderOrder:p.renderOrder,z:_,group:d},i[t]=h):(h.id=p.id,h.object=p,h.geometry=u,h.material=m,h.groupOrder=x,h.renderOrder=p.renderOrder,h.z=_,h.group=d),t++,h}function a(p,u,m,x,_,d){let h=o(p,u,m,x,_,d);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function c(p,u,m,x,_,d){let h=o(p,u,m,x,_,d);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function f(p,u){e.length>1&&e.sort(p||F1),n.length>1&&n.sort(u||cu),s.length>1&&s.sort(u||cu)}function l(){for(let p=t,u=i.length;p<u;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:l,sort:f}}function O1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new lu,i.set(n,[o])):s>=r.length?(o=new lu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function B1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ft};break;case"SpotLight":e={position:new N,direction:new N,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function z1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var k1=0;function V1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function H1(i){let t=new B1,e=z1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new N);let s=new N,r=new qt,o=new qt;function a(f){let l=0,p=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,x=0,_=0,d=0,h=0,v=0,y=0,g=0,M=0,w=0,C=0;f.sort(V1);for(let S=0,b=f.length;S<b;S++){let A=f[S],L=A.color,D=A.intensity,O=A.distance,Z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)l+=L.r*D,p+=L.g*D,u+=L.b*D;else if(A.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(A.sh.coefficients[W],D);C++}else if(A.isDirectionalLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let it=A.shadow,q=e.get(A);q.shadowIntensity=it.intensity,q.shadowBias=it.bias,q.shadowNormalBias=it.normalBias,q.shadowRadius=it.radius,q.shadowMapSize=it.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=A.shadow.matrix,v++}n.directional[m]=W,m++}else if(A.isSpotLight){let W=t.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(L).multiplyScalar(D),W.distance=O,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,n.spot[_]=W;let it=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,it.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[_]=it.matrix,A.castShadow){let q=e.get(A);q.shadowIntensity=it.intensity,q.shadowBias=it.bias,q.shadowNormalBias=it.normalBias,q.shadowRadius=it.radius,q.shadowMapSize=it.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=Z,g++}_++}else if(A.isRectAreaLight){let W=t.get(A);W.color.copy(L).multiplyScalar(D),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),n.rectArea[d]=W,d++}else if(A.isPointLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){let it=A.shadow,q=e.get(A);q.shadowIntensity=it.intensity,q.shadowBias=it.bias,q.shadowNormalBias=it.normalBias,q.shadowRadius=it.radius,q.shadowMapSize=it.mapSize,q.shadowCameraNear=it.camera.near,q.shadowCameraFar=it.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=Z,n.pointShadowMatrix[x]=A.shadow.matrix,y++}n.point[x]=W,x++}else if(A.isHemisphereLight){let W=t.get(A);W.skyColor.copy(A.color).multiplyScalar(D),W.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[h]=W,h++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=p,n.ambient[2]=u;let I=n.hash;(I.directionalLength!==m||I.pointLength!==x||I.spotLength!==_||I.rectAreaLength!==d||I.hemiLength!==h||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==g||I.numSpotMaps!==M||I.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=d,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=g+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,I.directionalLength=m,I.pointLength=x,I.spotLength=_,I.rectAreaLength=d,I.hemiLength=h,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=g,I.numSpotMaps=M,I.numLightProbes=C,n.version=k1++)}function c(f,l){let p=0,u=0,m=0,x=0,_=0,d=l.matrixWorldInverse;for(let h=0,v=f.length;h<v;h++){let y=f[h];if(y.isDirectionalLight){let g=n.directional[p];g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(d),p++}else if(y.isSpotLight){let g=n.spot[m];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(d),g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(d),m++}else if(y.isRectAreaLight){let g=n.rectArea[x];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(d),o.identity(),r.copy(y.matrixWorld),r.premultiply(d),o.extractRotation(r),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let g=n.point[u];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(d),u++}else if(y.isHemisphereLight){let g=n.hemi[_];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(d),_++}}}return{setup:a,setupView:c,state:n}}function hu(i){let t=new H1(i),e=[],n=[];function s(l){f.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}let f={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function G1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hu(i),t.set(s,[a])):r>=o.length?(a=new hu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vc=class extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hc=class extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},W1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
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
}`;function q1(i,t,e){let n=new pr,s=new Dt,r=new Dt,o=new he,a=new Vc({depthPacking:Fd}),c=new Hc,f={},l=e.maxTextureSize,p={[yi]:Ge,[Ge]:yi,[je]:je},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:W1,fragmentShader:X1}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new pe;x.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(x,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let h=this.type;this.render=function(w,C,I){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(_i),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=h!==qn&&this.type===qn,O=h===qn&&this.type!==qn;for(let Z=0,W=w.length;Z<W;Z++){let it=w[Z],q=it.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ut=q.getFrameExtents();if(s.multiply(ut),r.copy(q.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/ut.x),s.x=r.x*ut.x,q.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/ut.y),s.y=r.y*ut.y,q.mapSize.y=r.y)),q.map===null||D===!0||O===!0){let Tt=this.type!==qn?{minFilter:Qe,magFilter:Qe}:{};q.map!==null&&q.map.dispose(),q.map=new Jn(s.x,s.y,Tt),q.map.texture.name=it.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let dt=q.getViewportCount();for(let Tt=0;Tt<dt;Tt++){let zt=q.getViewport(Tt);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),L.viewport(o),q.updateMatrices(it,Tt),n=q.getFrustum(),g(C,I,q.camera,it,this.type)}q.isPointLightShadow!==!0&&this.type===qn&&v(q,I),q.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(S,b,A)};function v(w,C){let I=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Jn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,I,u,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,I,m,_,null)}function y(w,C,I,S){let b=null,A=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)b=A;else if(b=I.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let L=b.uuid,D=C.uuid,O=f[L];O===void 0&&(O={},f[L]=O);let Z=O[D];Z===void 0&&(Z=b.clone(),O[D]=Z,C.addEventListener("dispose",M)),b=Z}if(b.visible=C.visible,b.wireframe=C.wireframe,S===qn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:p[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=i.properties.get(b);L.light=I}return b}function g(w,C,I,S,b){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===qn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let D=t.update(w),O=w.material;if(Array.isArray(O)){let Z=D.groups;for(let W=0,it=Z.length;W<it;W++){let q=Z[W],ut=O[q.materialIndex];if(ut&&ut.visible){let dt=y(w,ut,S,b);w.onBeforeShadow(i,w,C,I,D,dt,q),i.renderBufferDirect(I,null,D,dt,w,q),w.onAfterShadow(i,w,C,I,D,dt,q)}}}else if(O.visible){let Z=y(w,O,S,b);w.onBeforeShadow(i,w,C,I,D,Z,null),i.renderBufferDirect(I,null,D,Z,w,null),w.onAfterShadow(i,w,C,I,D,Z,null)}}let L=w.children;for(let D=0,O=L.length;D<O;D++)g(L[D],C,I,S,b)}function M(w){w.target.removeEventListener("dispose",M);for(let I in f){let S=f[I],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Y1={[qa]:Ya,[$a]:Ka,[Za]:ja,[Is]:Ja,[Ya]:qa,[Ka]:$a,[ja]:Za,[Ja]:Is};function $1(i,t){function e(){let z=!1,yt=new he,K=null,st=new he(0,0,0,0);return{setMask:function(St){K!==St&&!z&&(i.colorMask(St,St,St,St),K=St)},setLocked:function(St){z=St},setClear:function(St,Mt,Vt,de,Ae){Ae===!0&&(St*=de,Mt*=de,Vt*=de),yt.set(St,Mt,Vt,de),st.equals(yt)===!1&&(i.clearColor(St,Mt,Vt,de),st.copy(yt))},reset:function(){z=!1,K=null,st.set(-1,0,0,0)}}}function n(){let z=!1,yt=!1,K=null,st=null,St=null;return{setReversed:function(Mt){if(yt!==Mt){let Vt=t.get("EXT_clip_control");yt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let de=St;St=null,this.setClear(de)}yt=Mt},getReversed:function(){return yt},setTest:function(Mt){Mt?J(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(Mt){K!==Mt&&!z&&(i.depthMask(Mt),K=Mt)},setFunc:function(Mt){if(yt&&(Mt=Y1[Mt]),st!==Mt){switch(Mt){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=Mt}},setLocked:function(Mt){z=Mt},setClear:function(Mt){St!==Mt&&(yt&&(Mt=1-Mt),i.clearDepth(Mt),St=Mt)},reset:function(){z=!1,K=null,st=null,St=null,yt=!1}}}function s(){let z=!1,yt=null,K=null,st=null,St=null,Mt=null,Vt=null,de=null,Ae=null;return{setTest:function(ee){z||(ee?J(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(ee){yt!==ee&&!z&&(i.stencilMask(ee),yt=ee)},setFunc:function(ee,un,zn){(K!==ee||st!==un||St!==zn)&&(i.stencilFunc(ee,un,zn),K=ee,st=un,St=zn)},setOp:function(ee,un,zn){(Mt!==ee||Vt!==un||de!==zn)&&(i.stencilOp(ee,un,zn),Mt=ee,Vt=un,de=zn)},setLocked:function(ee){z=ee},setClear:function(ee){Ae!==ee&&(i.clearStencil(ee),Ae=ee)},reset:function(){z=!1,yt=null,K=null,st=null,St=null,Mt=null,Vt=null,de=null,Ae=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,f=new WeakMap,l={},p={},u=new WeakMap,m=[],x=null,_=!1,d=null,h=null,v=null,y=null,g=null,M=null,w=null,C=new Ft(0,0,0),I=0,S=!1,b=null,A=null,L=null,D=null,O=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,it=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=it>=1):q.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=it>=2);let ut=null,dt={},Tt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),H=new he().fromArray(Tt),U=new he().fromArray(zt);function P(z,yt,K,st){let St=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(z,Mt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<K;Vt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(yt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Mt}let X={};X[i.TEXTURE_2D]=P(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=P(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=P(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=P(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Is),lt(!1),et(uh),J(i.CULL_FACE),F(_i);function J(z){l[z]!==!0&&(i.enable(z),l[z]=!0)}function nt(z){l[z]!==!1&&(i.disable(z),l[z]=!1)}function at(z,yt){return p[z]!==yt?(i.bindFramebuffer(z,yt),p[z]=yt,z===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=yt),z===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function Q(z,yt){let K=m,st=!1;if(z){K=u.get(yt),K===void 0&&(K=[],u.set(yt,K));let St=z.textures;if(K.length!==St.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Vt=St.length;Mt<Vt;Mt++)K[Mt]=i.COLOR_ATTACHMENT0+Mt;K.length=St.length,st=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,st=!0);st&&i.drawBuffers(K)}function vt(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let ft={[ki]:i.FUNC_ADD,[ad]:i.FUNC_SUBTRACT,[cd]:i.FUNC_REVERSE_SUBTRACT};ft[ld]=i.MIN,ft[hd]=i.MAX;let Ct={[ud]:i.ZERO,[fd]:i.ONE,[dd]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[vd]:i.SRC_ALPHA_SATURATE,[xd]:i.DST_COLOR,[md]:i.DST_ALPHA,[pd]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[gd]:i.ONE_MINUS_DST_ALPHA,[yd]:i.CONSTANT_COLOR,[Md]:i.ONE_MINUS_CONSTANT_COLOR,[bd]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function F(z,yt,K,st,St,Mt,Vt,de,Ae,ee){if(z===_i){_===!0&&(nt(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),z!==od){if(z!==d||ee!==S){if((h!==ki||g!==ki)&&(i.blendEquation(i.FUNC_ADD),h=ki,g=ki),ee)switch(z){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,y=null,M=null,w=null,C.set(0,0,0),I=0,d=z,S=ee}return}St=St||yt,Mt=Mt||K,Vt=Vt||st,(yt!==h||St!==g)&&(i.blendEquationSeparate(ft[yt],ft[St]),h=yt,g=St),(K!==v||st!==y||Mt!==M||Vt!==w)&&(i.blendFuncSeparate(Ct[K],Ct[st],Ct[Mt],Ct[Vt]),v=K,y=st,M=Mt,w=Vt),(de.equals(C)===!1||Ae!==I)&&(i.blendColor(de.r,de.g,de.b,Ae),C.copy(de),I=Ae),d=z,S=!1}function pt(z,yt){z.side===je?nt(i.CULL_FACE):J(i.CULL_FACE);let K=z.side===Ge;yt&&(K=!K),lt(K),z.blending===Ts&&z.transparent===!1?F(_i):F(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let st=z.stencilWrite;a.setTest(st),st&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ut(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(z){b!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),b=z)}function et(z){z!==sd?(J(i.CULL_FACE),z!==A&&(z===uh?i.cullFace(i.BACK):z===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),A=z}function ot(z){z!==L&&(W&&i.lineWidth(z),L=z)}function Ut(z,yt,K){z?(J(i.POLYGON_OFFSET_FILL),(D!==yt||O!==K)&&(i.polygonOffset(yt,K),D=yt,O=K)):nt(i.POLYGON_OFFSET_FILL)}function gt(z){z?J(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function R(z){z===void 0&&(z=i.TEXTURE0+Z-1),ut!==z&&(i.activeTexture(z),ut=z)}function T(z,yt,K){K===void 0&&(ut===null?K=i.TEXTURE0+Z-1:K=ut);let st=dt[K];st===void 0&&(st={type:void 0,texture:void 0},dt[K]=st),(st.type!==z||st.texture!==yt)&&(ut!==K&&(i.activeTexture(K),ut=K),i.bindTexture(z,yt||X[z]),st.type=z,st.texture=yt)}function G(){let z=dt[ut];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function B(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(z){H.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),H.copy(z))}function At(z){U.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),U.copy(z))}function Zt(z,yt){let K=f.get(yt);K===void 0&&(K=new WeakMap,f.set(yt,K));let st=K.get(z);st===void 0&&(st=i.getUniformBlockIndex(yt,z.name),K.set(z,st))}function Wt(z,yt){let st=f.get(yt).get(z);c.get(yt)!==st&&(i.uniformBlockBinding(yt,st,z.__bindingPointIndex),c.set(yt,st))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},ut=null,dt={},p={},u=new WeakMap,m=[],x=null,_=!1,d=null,h=null,v=null,y=null,g=null,M=null,w=null,C=new Ft(0,0,0),I=0,S=!1,b=null,A=null,L=null,D=null,O=null,H.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:nt,bindFramebuffer:at,drawBuffers:Q,useProgram:vt,setBlending:F,setMaterial:pt,setFlipSided:lt,setCullFace:et,setLineWidth:ot,setPolygonOffset:Ut,setScissorTest:gt,activeTexture:R,bindTexture:T,unbindTexture:G,compressedTexImage2D:B,compressedTexImage3D:tt,texImage2D:wt,texImage3D:Nt,updateUBOMapping:Zt,uniformBlockBinding:Wt,texStorage2D:$t,texStorage3D:ct,texSubImage2D:j,texSubImage3D:Et,compressedTexSubImage2D:rt,compressedTexSubImage3D:xt,scissor:Bt,viewport:At,reset:se}}function uu(i,t,e,n){let s=Z1(n);switch(e){case Du:return i*t;case Nu:return i*t;case Fu:return i*t*2;case xl:return i*t/s.components*s.byteLength;case _l:return i*t/s.components*s.byteLength;case Ou:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case Uu:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case yl:return i*t*4/s.components*s.byteLength;case ao:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:case oc:return Math.max(i,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(t,8)/2;case ac:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uo:case wc:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bu:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ac:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z1(i){switch(i){case Zn:case Iu:return{byteLength:1,components:1};case ur:case Pu:case yr:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Xi:case pl:case xn:return{byteLength:4,components:1};case Lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function J1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Dt,l=new WeakMap,p,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,T){return m?new OffscreenCanvas(R,T):mo("canvas")}function _(R,T,G){let B=1,tt=gt(R);if((tt.width>G||tt.height>G)&&(B=G/Math.max(tt.width,tt.height)),B<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(B*tt.width),Et=Math.floor(B*tt.height);p===void 0&&(p=x(j,Et));let rt=T?x(j,Et):p;return rt.width=j,rt.height=Et,rt.getContext("2d").drawImage(R,0,0,j,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+Et+")."),rt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function d(R){return R.generateMipmaps}function h(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,T,G,B,tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=T;if(T===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),T===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),T===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),T===i.RGBA){let Et=tt?ko:Kt.getTransfer(B);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Et===ie?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function g(R,T){let G;return R?T===null||T===Xi||T===Ds?G=i.DEPTH24_STENCIL8:T===xn?G=i.DEPTH32F_STENCIL8:T===ur&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xi||T===Ds?G=i.DEPTH_COMPONENT24:T===xn?G=i.DEPTH_COMPONENT32F:T===ur&&(G=i.DEPTH_COMPONENT16),G}function M(R,T){return d(R)===!0||R.isFramebufferTexture&&R.minFilter!==Qe&&R.minFilter!==Rn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function w(R){let T=R.target;T.removeEventListener("dispose",w),I(T),T.isVideoTexture&&l.delete(T)}function C(R){let T=R.target;T.removeEventListener("dispose",C),b(T)}function I(R){let T=n.get(R);if(T.__webglInit===void 0)return;let G=R.source,B=u.get(G);if(B){let tt=B[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(R),Object.keys(B).length===0&&u.delete(G)}n.remove(R)}function S(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let G=R.source,B=u.get(G);delete B[T.__cacheKey],o.memory.textures--}function b(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(T.__webglFramebuffer[B]))for(let tt=0;tt<T.__webglFramebuffer[B].length;tt++)i.deleteFramebuffer(T.__webglFramebuffer[B][tt]);else i.deleteFramebuffer(T.__webglFramebuffer[B]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[B])}else{if(Array.isArray(T.__webglFramebuffer))for(let B=0;B<T.__webglFramebuffer.length;B++)i.deleteFramebuffer(T.__webglFramebuffer[B]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let B=0;B<T.__webglColorRenderbuffer.length;B++)T.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[B]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=R.textures;for(let B=0,tt=G.length;B<tt;B++){let j=n.get(G[B]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[B])}n.remove(R)}let A=0;function L(){A=0}function D(){let R=A;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),A+=1,R}function O(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function Z(R,T){let G=n.get(R);if(R.isVideoTexture&&ot(R),R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){let B=R.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(G,R,T);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function W(R,T){let G=n.get(R);if(R.version>0&&G.__version!==R.version){U(G,R,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function it(R,T){let G=n.get(R);if(R.version>0&&G.__version!==R.version){U(G,R,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function q(R,T){let G=n.get(R);if(R.version>0&&G.__version!==R.version){P(G,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let ut={[ec]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[nc]:i.MIRRORED_REPEAT},dt={[Qe]:i.NEAREST,[Ud]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[ha]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Tt={[Bd]:i.NEVER,[Wd]:i.ALWAYS,[zd]:i.LESS,[ku]:i.LEQUAL,[kd]:i.EQUAL,[Gd]:i.GEQUAL,[Vd]:i.GREATER,[Hd]:i.NOTEQUAL};function zt(R,T){if(T.type===xn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Rn||T.magFilter===ha||T.magFilter===Ur||T.magFilter===Wi||T.minFilter===Rn||T.minFilter===ha||T.minFilter===Ur||T.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ut[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ut[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ut[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,dt[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,dt[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Tt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qe||T.minFilter!==Ur&&T.minFilter!==Wi||T.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function H(R,T){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",w));let B=T.source,tt=u.get(B);tt===void 0&&(tt={},u.set(B,tt));let j=O(T);if(j!==R.__cacheKey){tt[j]===void 0&&(tt[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[j].usedTimes++;let Et=tt[R.__cacheKey];Et!==void 0&&(tt[R.__cacheKey].usedTimes--,Et.usedTimes===0&&S(T)),R.__cacheKey=j,R.__webglTexture=tt[j].texture}return G}function U(R,T,G){let B=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(B=i.TEXTURE_3D);let tt=H(R,T),j=T.source;e.bindTexture(B,R.__webglTexture,i.TEXTURE0+G);let Et=n.get(j);if(j.version!==Et.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let rt=Kt.getPrimaries(Kt.workingColorSpace),xt=T.colorSpace===xi?null:Kt.getPrimaries(T.colorSpace),$t=T.colorSpace===xi||rt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let ct=_(T.image,!1,s.maxTextureSize);ct=Ut(T,ct);let wt=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),Bt=y(T.internalFormat,wt,Nt,T.colorSpace,T.isVideoTexture);zt(B,T);let At,Zt=T.mipmaps,Wt=T.isVideoTexture!==!0,se=Et.__version===void 0||tt===!0,z=j.dataReady,yt=M(T,ct);if(T.isDepthTexture)Bt=g(T.format===Us,T.type),se&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Bt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Bt,ct.width,ct.height,0,wt,Nt,null));else if(T.isDataTexture)if(Zt.length>0){Wt&&se&&e.texStorage2D(i.TEXTURE_2D,yt,Bt,Zt[0].width,Zt[0].height);for(let K=0,st=Zt.length;K<st;K++)At=Zt[K],Wt?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,At.width,At.height,wt,Nt,At.data):e.texImage2D(i.TEXTURE_2D,K,Bt,At.width,At.height,0,wt,Nt,At.data);T.generateMipmaps=!1}else Wt?(se&&e.texStorage2D(i.TEXTURE_2D,yt,Bt,ct.width,ct.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,wt,Nt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,ct.width,ct.height,0,wt,Nt,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Wt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Bt,Zt[0].width,Zt[0].height,ct.depth);for(let K=0,st=Zt.length;K<st;K++)if(At=Zt[K],T.format!==rn)if(wt!==null)if(Wt){if(z)if(T.layerUpdates.size>0){let St=uu(At.width,At.height,T.format,T.type);for(let Mt of T.layerUpdates){let Vt=At.data.subarray(Mt*St/At.data.BYTES_PER_ELEMENT,(Mt+1)*St/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,Mt,At.width,At.height,1,wt,Vt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,ct.depth,wt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Bt,At.width,At.height,ct.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,ct.depth,wt,Nt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Bt,At.width,At.height,ct.depth,0,wt,Nt,At.data)}else{Wt&&se&&e.texStorage2D(i.TEXTURE_2D,yt,Bt,Zt[0].width,Zt[0].height);for(let K=0,st=Zt.length;K<st;K++)At=Zt[K],T.format!==rn?wt!==null?Wt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,At.width,At.height,wt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Bt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,At.width,At.height,wt,Nt,At.data):e.texImage2D(i.TEXTURE_2D,K,Bt,At.width,At.height,0,wt,Nt,At.data)}else if(T.isDataArrayTexture)if(Wt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Bt,ct.width,ct.height,ct.depth),z)if(T.layerUpdates.size>0){let K=uu(ct.width,ct.height,T.format,T.type);for(let st of T.layerUpdates){let St=ct.data.subarray(st*K/ct.data.BYTES_PER_ELEMENT,(st+1)*K/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ct.width,ct.height,1,wt,Nt,St)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,wt,Nt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,ct.width,ct.height,ct.depth,0,wt,Nt,ct.data);else if(T.isData3DTexture)Wt?(se&&e.texStorage3D(i.TEXTURE_3D,yt,Bt,ct.width,ct.height,ct.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,wt,Nt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,ct.width,ct.height,ct.depth,0,wt,Nt,ct.data);else if(T.isFramebufferTexture){if(se)if(Wt)e.texStorage2D(i.TEXTURE_2D,yt,Bt,ct.width,ct.height);else{let K=ct.width,st=ct.height;for(let St=0;St<yt;St++)e.texImage2D(i.TEXTURE_2D,St,Bt,K,st,0,wt,Nt,null),K>>=1,st>>=1}}else if(Zt.length>0){if(Wt&&se){let K=gt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,yt,Bt,K.width,K.height)}for(let K=0,st=Zt.length;K<st;K++)At=Zt[K],Wt?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,wt,Nt,At):e.texImage2D(i.TEXTURE_2D,K,Bt,wt,Nt,At);T.generateMipmaps=!1}else if(Wt){if(se){let K=gt(ct);e.texStorage2D(i.TEXTURE_2D,yt,Bt,K.width,K.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Nt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Bt,wt,Nt,ct);d(T)&&h(B),Et.__version=j.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function P(R,T,G){if(T.image.length!==6)return;let B=H(R,T),tt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let j=n.get(tt);if(tt.version!==j.__version||B===!0){e.activeTexture(i.TEXTURE0+G);let Et=Kt.getPrimaries(Kt.workingColorSpace),rt=T.colorSpace===xi?null:Kt.getPrimaries(T.colorSpace),xt=T.colorSpace===xi||Et===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let $t=T.isCompressedTexture||T.image[0].isCompressedTexture,ct=T.image[0]&&T.image[0].isDataTexture,wt=[];for(let st=0;st<6;st++)!$t&&!ct?wt[st]=_(T.image[st],!0,s.maxCubemapSize):wt[st]=ct?T.image[st].image:T.image[st],wt[st]=Ut(T,wt[st]);let Nt=wt[0],Bt=r.convert(T.format,T.colorSpace),At=r.convert(T.type),Zt=y(T.internalFormat,Bt,At,T.colorSpace),Wt=T.isVideoTexture!==!0,se=j.__version===void 0||B===!0,z=tt.dataReady,yt=M(T,Nt);zt(i.TEXTURE_CUBE_MAP,T);let K;if($t){Wt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Zt,Nt.width,Nt.height);for(let st=0;st<6;st++){K=wt[st].mipmaps;for(let St=0;St<K.length;St++){let Mt=K[St];T.format!==rn?Bt!==null?Wt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,St,0,0,Mt.width,Mt.height,Bt,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,St,Zt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,St,0,0,Mt.width,Mt.height,Bt,At,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,St,Zt,Mt.width,Mt.height,0,Bt,At,Mt.data)}}}else{if(K=T.mipmaps,Wt&&se){K.length>0&&yt++;let st=gt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Zt,st.width,st.height)}for(let st=0;st<6;st++)if(ct){Wt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,wt[st].width,wt[st].height,Bt,At,wt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,wt[st].width,wt[st].height,0,Bt,At,wt[st].data);for(let St=0;St<K.length;St++){let Vt=K[St].image[st].image;Wt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,St+1,0,0,Vt.width,Vt.height,Bt,At,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,St+1,Zt,Vt.width,Vt.height,0,Bt,At,Vt.data)}}else{Wt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Bt,At,wt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,Bt,At,wt[st]);for(let St=0;St<K.length;St++){let Mt=K[St];Wt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,St+1,0,0,Bt,At,Mt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,St+1,Zt,Bt,At,Mt.image[st])}}}d(T)&&h(i.TEXTURE_CUBE_MAP),j.__version=tt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function X(R,T,G,B,tt,j){let Et=r.convert(G.format,G.colorSpace),rt=r.convert(G.type),xt=y(G.internalFormat,Et,rt,G.colorSpace),$t=n.get(T),ct=n.get(G);if(ct.__renderTarget=T,!$t.__hasExternalTextures){let wt=Math.max(1,T.width>>j),Nt=Math.max(1,T.height>>j);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,xt,wt,Nt,T.depth,0,Et,rt,null):e.texImage2D(tt,j,xt,wt,Nt,0,Et,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),et(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,tt,ct.__webglTexture,0,lt(T)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,tt,ct.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(R,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let B=T.depthTexture,tt=B&&B.isDepthTexture?B.type:null,j=g(T.stencilBuffer,tt),Et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=lt(T);et(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,j,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,R)}else{let B=T.textures;for(let tt=0;tt<B.length;tt++){let j=B[tt],Et=r.convert(j.format,j.colorSpace),rt=r.convert(j.type),xt=y(j.internalFormat,Et,rt,j.colorSpace),$t=lt(T);G&&et(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,xt,T.width,T.height):et(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(T.depthTexture);B.__renderTarget=T,(!B.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z(T.depthTexture,0);let tt=B.__webglTexture,j=lt(T);if(T.depthTexture.format===Es)et(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(T.depthTexture.format===Us)et(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function at(R){let T=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let B=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),B){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,B.removeEventListener("dispose",tt)};B.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=B}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");nt(T.__webglFramebuffer,R)}else if(G){T.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[B]),T.__webglDepthbuffer[B]===void 0)T.__webglDepthbuffer[B]=i.createRenderbuffer(),J(T.__webglDepthbuffer[B],R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),J(T.__webglDepthbuffer,R,!1);else{let B=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(R,T,G){let B=n.get(R);T!==void 0&&X(B.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&at(R)}function vt(R){let T=R.texture,G=n.get(R),B=n.get(T);R.addEventListener("dispose",C);let tt=R.textures,j=R.isWebGLCubeRenderTarget===!0,Et=tt.length>1;if(Et||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=T.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[rt]=[];for(let xt=0;xt<T.mipmaps.length;xt++)G.__webglFramebuffer[rt][xt]=i.createFramebuffer()}else G.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let rt=0;rt<T.mipmaps.length;rt++)G.__webglFramebuffer[rt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Et)for(let rt=0,xt=tt.length;rt<xt;rt++){let $t=n.get(tt[rt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&et(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let rt=0;rt<tt.length;rt++){let xt=tt[rt];G.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[rt]);let $t=r.convert(xt.format,xt.colorSpace),ct=r.convert(xt.type),wt=y(xt.internalFormat,$t,ct,xt.colorSpace,R.isXRRenderTarget===!0),Nt=lt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,wt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,G.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),J(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),zt(i.TEXTURE_CUBE_MAP,T);for(let rt=0;rt<6;rt++)if(T.mipmaps&&T.mipmaps.length>0)for(let xt=0;xt<T.mipmaps.length;xt++)X(G.__webglFramebuffer[rt][xt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt);else X(G.__webglFramebuffer[rt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);d(T)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let rt=0,xt=tt.length;rt<xt;rt++){let $t=tt[rt],ct=n.get($t);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),zt(i.TEXTURE_2D,$t),X(G.__webglFramebuffer,R,$t,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),d($t)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(rt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,B.__webglTexture),zt(rt,T),T.mipmaps&&T.mipmaps.length>0)for(let xt=0;xt<T.mipmaps.length;xt++)X(G.__webglFramebuffer[xt],R,T,i.COLOR_ATTACHMENT0,rt,xt);else X(G.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,rt,0);d(T)&&h(rt),e.unbindTexture()}R.depthBuffer&&at(R)}function ft(R){let T=R.textures;for(let G=0,B=T.length;G<B;G++){let tt=T[G];if(d(tt)){let j=v(R),Et=n.get(tt).__webglTexture;e.bindTexture(j,Et),h(j),e.unbindTexture()}}}let Ct=[],F=[];function pt(R){if(R.samples>0){if(et(R)===!1){let T=R.textures,G=R.width,B=R.height,tt=i.COLOR_BUFFER_BIT,j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(R),rt=T.length>1;if(rt)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);let $t=n.get(T[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,G,B,0,0,G,B,tt,i.NEAREST),c===!0&&(Ct.length=0,F.length=0,Ct.push(i.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ct.push(j),F.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);let $t=n.get(T[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function lt(R){return Math.min(s.maxSamples,R.samples)}function et(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ot(R){let T=o.render.frame;l.get(R)!==T&&(l.set(R,T),R.update())}function Ut(R,T){let G=R.colorSpace,B=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==ks&&G!==xi&&(Kt.getTransfer(G)===ie?(B!==rn||tt!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(f.width=R.naturalWidth||R.width,f.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(f.width=R.displayWidth,f.height=R.displayHeight):(f.width=R.width,f.height=R.height),f}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=it,this.setTextureCube=q,this.rebindTextures=Q,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=X,this.useMultisampledRTT=et}function K1(i,t){function e(n,s=xi){let r,o=Kt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.BYTE;if(n===Pu)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===yr)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===Uu)return i.RGB;if(n===rn)return i.RGBA;if(n===Nu)return i.LUMINANCE;if(n===Fu)return i.LUMINANCE_ALPHA;if(n===Es)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===xl)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===Ou)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===ao||n===co||n===lo||n===ho)if(o===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===cc||n===lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===cc)return o===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uo||n===wc||n===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uo)return o===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bu||n===Ec||n===Ac||n===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gc=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},on=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},j1={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){o=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),h=this._getHandJoint(f,_);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let l=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],u=l.position.distanceTo(p.position),m=.02,x=.005;f.inputState.pinching&&u>m+x?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&u<=m-x&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new We,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:Q1,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,f=null,l=null,p=null,u=null,m=null,x=null,_=new Wc,d=e.getContextAttributes(),h=null,v=null,y=[],g=[],M=new Dt,w=null,C=new Ke;C.viewport=new he;let I=new Ke;I.viewport=new he;let S=[C,I],b=new Gc,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let P=y[U];return P===void 0&&(P=new cr,y[U]=P),P.getTargetRaySpace()},this.getControllerGrip=function(U){let P=y[U];return P===void 0&&(P=new cr,y[U]=P),P.getGripSpace()},this.getHand=function(U){let P=y[U];return P===void 0&&(P=new cr,y[U]=P),P.getHandSpace()};function D(U){let P=g.indexOf(U.inputSource);if(P===-1)return;let X=y[P];X!==void 0&&(X.update(U.inputSource,U.frame,f||o),X.dispatchEvent({type:U.type,data:U.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Z);for(let U=0;U<y.length;U++){let P=g[U];P!==null&&(g[U]=null,y[U].disconnect(P))}A=null,L=null,_.reset(),t.setRenderTarget(h),m=null,u=null,p=null,s=null,v=null,H.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(U){f=U},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Z),d.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0){let P={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,P),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Jn(m.framebufferWidth,m.framebufferHeight,{format:rn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let P=null,X=null,J=null;d.depth&&(J=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,P=d.stencil?Us:Es,X=d.stencil?Ds:Xi);let nt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};p=new XRWebGLBinding(s,e),u=p.createProjectionLayer(nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Jn(u.textureWidth,u.textureHeight,{format:rn,type:Zn,depthTexture:new bo(u.textureWidth,u.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),f=null,o=await s.requestReferenceSpace(a),H.setContext(s),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(U){for(let P=0;P<U.removed.length;P++){let X=U.removed[P],J=g.indexOf(X);J>=0&&(g[J]=null,y[J].disconnect(X))}for(let P=0;P<U.added.length;P++){let X=U.added[P],J=g.indexOf(X);if(J===-1){for(let at=0;at<y.length;at++)if(at>=g.length){g.push(X),J=at;break}else if(g[at]===null){g[at]=X,J=at;break}if(J===-1)break}let nt=y[J];nt&&nt.connect(X)}}let W=new N,it=new N;function q(U,P,X){W.setFromMatrixPosition(P.matrixWorld),it.setFromMatrixPosition(X.matrixWorld);let J=W.distanceTo(it),nt=P.projectionMatrix.elements,at=X.projectionMatrix.elements,Q=nt[14]/(nt[10]-1),vt=nt[14]/(nt[10]+1),ft=(nt[9]+1)/nt[5],Ct=(nt[9]-1)/nt[5],F=(nt[8]-1)/nt[0],pt=(at[8]+1)/at[0],lt=Q*F,et=Q*pt,ot=J/(-F+pt),Ut=ot*-F;if(P.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Ut),U.translateZ(ot),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),nt[10]===-1)U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse);else{let gt=Q+ot,R=vt+ot,T=lt-Ut,G=et+(J-Ut),B=ft*vt/R*gt,tt=Ct*vt/R*gt;U.projectionMatrix.makePerspective(T,G,B,tt,gt,R),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function ut(U,P){P===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(P.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let P=U.near,X=U.far;_.texture!==null&&(_.depthNear>0&&(P=_.depthNear),_.depthFar>0&&(X=_.depthFar)),b.near=I.near=C.near=P,b.far=I.far=C.far=X,(A!==b.near||L!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,L=b.far),C.layers.mask=U.layers.mask|2,I.layers.mask=U.layers.mask|4,b.layers.mask=C.layers.mask|I.layers.mask;let J=U.parent,nt=b.cameras;ut(b,J);for(let at=0;at<nt.length;at++)ut(nt[at],J);nt.length===2?q(b,C,I):b.projectionMatrix.copy(C.projectionMatrix),dt(U,b,J)};function dt(U,P,X){X===null?U.matrix.copy(P.matrixWorld):(U.matrix.copy(X.matrixWorld),U.matrix.invert(),U.matrix.multiply(P.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=fr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(U){c=U,u!==null&&(u.fixedFoveation=U),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=U)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Tt=null;function zt(U,P){if(l=P.getViewerPose(f||o),x=P,l!==null){let X=l.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let J=!1;X.length!==b.cameras.length&&(b.cameras.length=0,J=!0);for(let at=0;at<X.length;at++){let Q=X[at],vt=null;if(m!==null)vt=m.getViewport(Q);else{let Ct=p.getViewSubImage(u,Q);vt=Ct.viewport,at===0&&(t.setRenderTargetTextures(v,Ct.colorTexture,u.ignoreDepthValues?void 0:Ct.depthStencilTexture),t.setRenderTarget(v))}let ft=S[at];ft===void 0&&(ft=new Ke,ft.layers.enable(at),ft.viewport=new he,S[at]=ft),ft.matrix.fromArray(Q.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Q.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(vt.x,vt.y,vt.width,vt.height),at===0&&(b.matrix.copy(ft.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),J===!0&&b.cameras.push(ft)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")){let at=p.getDepthInformation(X[0]);at&&at.isValid&&at.texture&&_.init(t,at,s.renderState)}}for(let X=0;X<y.length;X++){let J=g[X],nt=y[X];J!==null&&nt!==void 0&&nt.update(J,P,f||o)}Tt&&Tt(U,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),x=null}let H=new Wu;H.setAnimationLoop(zt),this.setAnimationLoop=function(U){Tt=U},this.dispose=function(){}}},Bi=new Xe,ex=new qt;function nx(i,t){function e(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,Gu(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,v,y,g){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(d,h):h.isMeshToonMaterial?(r(d,h),p(d,h)):h.isMeshPhongMaterial?(r(d,h),l(d,h)):h.isMeshStandardMaterial?(r(d,h),u(d,h),h.isMeshPhysicalMaterial&&m(d,h,g)):h.isMeshMatcapMaterial?(r(d,h),x(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),_(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&a(d,h)):h.isPointsMaterial?c(d,h,v,y):h.isSpriteMaterial?f(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,e(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===Ge&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,e(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===Ge&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,e(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,e(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let v=t.get(h),y=v.envMap,g=v.envMapRotation;y&&(d.envMap.value=y,Bi.copy(g),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),d.envMapRotation.value.setFromMatrix4(ex.makeRotationFromEuler(Bi)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform))}function a(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function c(d,h,v,y){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*v,d.scale.value=y*.5,h.map&&(d.map.value=h.map,e(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function f(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function l(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function p(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function u(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function m(d,h,v){d.ior.value=h.ior,h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ge&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,h){h.matcap&&(d.matcap.value=h.matcap)}function _(d,h){let v=t.get(h).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ix(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let g=y.program;n.uniformBlockBinding(v,g)}function f(v,y){let g=s[v.id];g===void 0&&(x(v),g=l(v),s[v.id]=g,v.addEventListener("dispose",d));let M=y.program;n.updateUBOMapping(v,M);let w=t.render.frame;r[v.id]!==w&&(u(v),r[v.id]=w)}function l(v){let y=p();v.__bindingPointIndex=y;let g=i.createBuffer(),M=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,g),g}function p(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=s[v.id],g=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,C=g.length;w<C;w++){let I=Array.isArray(g[w])?g[w]:[g[w]];for(let S=0,b=I.length;S<b;S++){let A=I[S];if(m(A,w,S,M)===!0){let L=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],O=0;for(let Z=0;Z<D.length;Z++){let W=D[Z],it=_(W);typeof W=="number"||typeof W=="boolean"?(A.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,L+O,A.__data)):W.isMatrix3?(A.__data[0]=W.elements[0],A.__data[1]=W.elements[1],A.__data[2]=W.elements[2],A.__data[3]=0,A.__data[4]=W.elements[3],A.__data[5]=W.elements[4],A.__data[6]=W.elements[5],A.__data[7]=0,A.__data[8]=W.elements[6],A.__data[9]=W.elements[7],A.__data[10]=W.elements[8],A.__data[11]=0):(W.toArray(A.__data,O),O+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,y,g,M){let w=v.value,C=y+"_"+g;if(M[C]===void 0)return typeof w=="number"||typeof w=="boolean"?M[C]=w:M[C]=w.clone(),!0;{let I=M[C];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return M[C]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function x(v){let y=v.uniforms,g=0,M=16;for(let C=0,I=y.length;C<I;C++){let S=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,A=S.length;b<A;b++){let L=S[b],D=Array.isArray(L.value)?L.value:[L.value];for(let O=0,Z=D.length;O<Z;O++){let W=D[O],it=_(W),q=g%M,ut=q%it.boundary,dt=q+ut;g+=ut,dt!==0&&M-dt<it.storage&&(g+=M-dt),L.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=g,g+=it.storage}}}let w=g%M;return w>0&&(g+=M-w),v.__size=g,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function d(v){let y=v.target;y.removeEventListener("dispose",d);let g=o.indexOf(y.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:f,dispose:h}}var So=class{constructor(t={}){let{canvas:e=ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=new Uint32Array(4),_=new Int32Array(4),d=null,h=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=vi,this.toneMappingExposure=1;let g=this,M=!1,w=0,C=0,I=null,S=-1,b=null,A=new he,L=new he,D=null,O=new Ft(0),Z=0,W=e.width,it=e.height,q=1,ut=null,dt=null,Tt=new he(0,0,W,it),zt=new he(0,0,W,it),H=!1,U=new pr,P=!1,X=!1,J=new qt,nt=new qt,at=new N,Q=new he,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Ct(){return I===null?q:1}let F=n;function pt(E,k){return e.getContext(E,k)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:l,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),F===null){let k="webgl2";if(F=pt(k,E),F===null)throw pt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let lt,et,ot,Ut,gt,R,T,G,B,tt,j,Et,rt,xt,$t,ct,wt,Nt,Bt,At,Zt,Wt,se,z;function yt(){lt=new vg(F),lt.init(),Wt=new K1(F,lt),et=new dg(F,lt,t,Wt),ot=new $1(F,lt),et.reverseDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),Ut=new bg(F),gt=new N1,R=new J1(F,lt,ot,gt,et,Wt,Ut),T=new mg(g),G=new _g(g),B=new Rp(F),se=new ug(F,B),tt=new yg(F,B,Ut,se),j=new wg(F,tt,B,Ut),Bt=new Sg(F,et,R),ct=new pg(gt),Et=new U1(g,T,G,lt,et,se,ct),rt=new nx(g,gt),xt=new O1,$t=new G1(lt),Nt=new hg(g,T,G,ot,j,m,c),wt=new q1(g,j,et),z=new ix(F,Ut,et,ot),At=new fg(F,lt,Ut),Zt=new Mg(F,lt,Ut),Ut.programs=Et.programs,g.capabilities=et,g.extensions=lt,g.properties=gt,g.renderLists=xt,g.shadowMap=wt,g.state=ot,g.info=Ut}yt();let K=new Xc(g,F);this.xr=K,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=lt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=lt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(W,it,!1))},this.getSize=function(E){return E.set(W,it)},this.setSize=function(E,k,Y=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,it=k,e.width=Math.floor(E*q),e.height=Math.floor(k*q),Y===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(W*q,it*q).floor()},this.setDrawingBufferSize=function(E,k,Y){W=E,it=k,q=Y,e.width=Math.floor(E*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(Tt)},this.setViewport=function(E,k,Y,$){E.isVector4?Tt.set(E.x,E.y,E.z,E.w):Tt.set(E,k,Y,$),ot.viewport(A.copy(Tt).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(zt)},this.setScissor=function(E,k,Y,$){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,k,Y,$),ot.scissor(L.copy(zt).multiplyScalar(q).round())},this.getScissorTest=function(){return H},this.setScissorTest=function(E){ot.setScissorTest(H=E)},this.setOpaqueSort=function(E){ut=E},this.setTransparentSort=function(E){dt=E},this.getClearColor=function(E){return E.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(E=!0,k=!0,Y=!0){let $=0;if(E){let V=!1;if(I!==null){let ht=I.texture.format;V=ht===yl||ht===vl||ht===_l}if(V){let ht=I.texture.type,bt=ht===Zn||ht===Xi||ht===ur||ht===Ds||ht===ml||ht===gl,Rt=Nt.getClearColor(),It=Nt.getClearAlpha(),kt=Rt.r,Ht=Rt.g,Pt=Rt.b;bt?(x[0]=kt,x[1]=Ht,x[2]=Pt,x[3]=It,F.clearBufferuiv(F.COLOR,0,x)):(_[0]=kt,_[1]=Ht,_[2]=Pt,_[3]=It,F.clearBufferiv(F.COLOR,0,_))}else $|=F.COLOR_BUFFER_BIT}k&&($|=F.DEPTH_BUFFER_BIT),Y&&($|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),xt.dispose(),$t.dispose(),gt.dispose(),T.dispose(),G.dispose(),j.dispose(),se.dispose(),z.dispose(),Et.dispose(),K.dispose(),K.removeEventListener("sessionstart",ih),K.removeEventListener("sessionend",sh),Li.stop()};function st(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let E=Ut.autoReset,k=wt.enabled,Y=wt.autoUpdate,$=wt.needsUpdate,V=wt.type;yt(),Ut.autoReset=E,wt.enabled=k,wt.autoUpdate=Y,wt.needsUpdate=$,wt.type=V}function Mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Vt(E){let k=E.target;k.removeEventListener("dispose",Vt),de(k)}function de(E){Ae(E),gt.remove(E)}function Ae(E){let k=gt.get(E).programs;k!==void 0&&(k.forEach(function(Y){Et.releaseProgram(Y)}),E.isShaderMaterial&&Et.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Y,$,V,ht){k===null&&(k=vt);let bt=V.isMesh&&V.matrixWorld.determinant()<0,Rt=ed(E,k,Y,$,V);ot.setMaterial($,bt);let It=Y.index,kt=1;if($.wireframe===!0){if(It=tt.getWireframeAttribute(Y),It===void 0)return;kt=2}let Ht=Y.drawRange,Pt=Y.attributes.position,jt=Ht.start*kt,re=(Ht.start+Ht.count)*kt;ht!==null&&(jt=Math.max(jt,ht.start*kt),re=Math.min(re,(ht.start+ht.count)*kt)),It!==null?(jt=Math.max(jt,0),re=Math.min(re,It.count)):Pt!=null&&(jt=Math.max(jt,0),re=Math.min(re,Pt.count));let ce=re-jt;if(ce<0||ce===1/0)return;se.setup(V,$,Rt,Y,It);let He,Qt=At;if(It!==null&&(He=B.get(It),Qt=Zt,Qt.setIndex(He)),V.isMesh)$.wireframe===!0?(ot.setLineWidth($.wireframeLinewidth*Ct()),Qt.setMode(F.LINES)):Qt.setMode(F.TRIANGLES);else if(V.isLine){let Lt=$.linewidth;Lt===void 0&&(Lt=1),ot.setLineWidth(Lt*Ct()),V.isLineSegments?Qt.setMode(F.LINES):V.isLineLoop?Qt.setMode(F.LINE_LOOP):Qt.setMode(F.LINE_STRIP)}else V.isPoints?Qt.setMode(F.POINTS):V.isSprite&&Qt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Qt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Lt=V._multiDrawStarts,kn=V._multiDrawCounts,te=V._multiDrawCount,fn=It?B.get(It).bytesPerElement:1,as=gt.get($).currentProgram.getUniforms();for(let $e=0;$e<te;$e++)as.setValue(F,"_gl_DrawID",$e),Qt.render(Lt[$e]/fn,kn[$e])}else if(V.isInstancedMesh)Qt.renderInstances(jt,ce,V.count);else if(Y.isInstancedBufferGeometry){let Lt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,kn=Math.min(Y.instanceCount,Lt);Qt.renderInstances(jt,ce,kn)}else Qt.render(jt,ce)};function ee(E,k,Y){E.transparent===!0&&E.side===je&&E.forceSinglePass===!1?(E.side=Ge,E.needsUpdate=!0,Dr(E,k,Y),E.side=yi,E.needsUpdate=!0,Dr(E,k,Y),E.side=je):Dr(E,k,Y)}this.compile=function(E,k,Y=null){Y===null&&(Y=E),h=$t.get(Y),h.init(k),y.push(h),Y.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),E!==Y&&E.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights();let $=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ht=V.material;if(ht)if(Array.isArray(ht))for(let bt=0;bt<ht.length;bt++){let Rt=ht[bt];ee(Rt,Y,V),$.add(Rt)}else ee(ht,Y,V),$.add(ht)}),y.pop(),h=null,$},this.compileAsync=function(E,k,Y=null){let $=this.compile(E,k,Y);return new Promise(V=>{function ht(){if($.forEach(function(bt){gt.get(bt).currentProgram.isReady()&&$.delete(bt)}),$.size===0){V(E);return}setTimeout(ht,10)}lt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let un=null;function zn(E){un&&un(E)}function ih(){Li.stop()}function sh(){Li.start()}let Li=new Wu;Li.setAnimationLoop(zn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(E){un=E,K.setAnimationLoop(E),E===null?Li.stop():Li.start()},K.addEventListener("sessionstart",ih),K.addEventListener("sessionend",sh),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(k),k=K.getCamera()),E.isScene===!0&&E.onBeforeRender(g,E,k,I),h=$t.get(E,y.length),h.init(k),y.push(h),nt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),U.setFromProjectionMatrix(nt),X=this.localClippingEnabled,P=ct.init(this.clippingPlanes,X),d=xt.get(E,v.length),d.init(),v.push(d),K.enabled===!0&&K.isPresenting===!0){let ht=g.xr.getDepthSensingMesh();ht!==null&&la(ht,k,-1/0,g.sortObjects)}la(E,k,0,g.sortObjects),d.finish(),g.sortObjects===!0&&d.sort(ut,dt),ft=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ft&&Nt.addToRenderList(d,E),this.info.render.frame++,P===!0&&ct.beginShadows();let Y=h.state.shadowsArray;wt.render(Y,E,k),P===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=d.opaque,V=d.transmissive;if(h.setupLights(),k.isArrayCamera){let ht=k.cameras;if(V.length>0)for(let bt=0,Rt=ht.length;bt<Rt;bt++){let It=ht[bt];oh($,V,E,It)}ft&&Nt.render(E);for(let bt=0,Rt=ht.length;bt<Rt;bt++){let It=ht[bt];rh(d,E,It,It.viewport)}}else V.length>0&&oh($,V,E,k),ft&&Nt.render(E),rh(d,E,k);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(g,E,k),se.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(h=y[y.length-1],P===!0&&ct.setGlobalState(g.clippingPlanes,h.state.camera)):h=null,v.pop(),v.length>0?d=v[v.length-1]:d=null};function la(E,k,Y,$){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)h.pushLight(E),E.castShadow&&h.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||U.intersectsSprite(E)){$&&Q.setFromMatrixPosition(E.matrixWorld).applyMatrix4(nt);let bt=j.update(E),Rt=E.material;Rt.visible&&d.push(E,bt,Rt,Y,Q.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||U.intersectsObject(E))){let bt=j.update(E),Rt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Q.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Q.copy(bt.boundingSphere.center)),Q.applyMatrix4(E.matrixWorld).applyMatrix4(nt)),Array.isArray(Rt)){let It=bt.groups;for(let kt=0,Ht=It.length;kt<Ht;kt++){let Pt=It[kt],jt=Rt[Pt.materialIndex];jt&&jt.visible&&d.push(E,bt,jt,Y,Q.z,Pt)}}else Rt.visible&&d.push(E,bt,Rt,Y,Q.z,null)}}let ht=E.children;for(let bt=0,Rt=ht.length;bt<Rt;bt++)la(ht[bt],k,Y,$)}function rh(E,k,Y,$){let V=E.opaque,ht=E.transmissive,bt=E.transparent;h.setupLightsView(Y),P===!0&&ct.setGlobalState(g.clippingPlanes,Y),$&&ot.viewport(A.copy($)),V.length>0&&Lr(V,k,Y),ht.length>0&&Lr(ht,k,Y),bt.length>0&&Lr(bt,k,Y),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function oh(E,k,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[$.id]===void 0&&(h.state.transmissionRenderTarget[$.id]=new Jn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?yr:Zn,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let ht=h.state.transmissionRenderTarget[$.id],bt=$.viewport||A;ht.setSize(bt.z,bt.w);let Rt=g.getRenderTarget();g.setRenderTarget(ht),g.getClearColor(O),Z=g.getClearAlpha(),Z<1&&g.setClearColor(16777215,.5),g.clear(),ft&&Nt.render(Y);let It=g.toneMapping;g.toneMapping=vi;let kt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),h.setupLightsView($),P===!0&&ct.setGlobalState(g.clippingPlanes,$),Lr(E,Y,$),R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Pt=0,jt=k.length;Pt<jt;Pt++){let re=k[Pt],ce=re.object,He=re.geometry,Qt=re.material,Lt=re.group;if(Qt.side===je&&ce.layers.test($.layers)){let kn=Qt.side;Qt.side=Ge,Qt.needsUpdate=!0,ah(ce,Y,$,He,Qt,Lt),Qt.side=kn,Qt.needsUpdate=!0,Ht=!0}}Ht===!0&&(R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht))}g.setRenderTarget(Rt),g.setClearColor(O,Z),kt!==void 0&&($.viewport=kt),g.toneMapping=It}function Lr(E,k,Y){let $=k.isScene===!0?k.overrideMaterial:null;for(let V=0,ht=E.length;V<ht;V++){let bt=E[V],Rt=bt.object,It=bt.geometry,kt=$===null?bt.material:$,Ht=bt.group;Rt.layers.test(Y.layers)&&ah(Rt,k,Y,It,kt,Ht)}}function ah(E,k,Y,$,V,ht){E.onBeforeRender(g,k,Y,$,V,ht),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(g,k,Y,$,E,ht),V.transparent===!0&&V.side===je&&V.forceSinglePass===!1?(V.side=Ge,V.needsUpdate=!0,g.renderBufferDirect(Y,k,$,V,E,ht),V.side=yi,V.needsUpdate=!0,g.renderBufferDirect(Y,k,$,V,E,ht),V.side=je):g.renderBufferDirect(Y,k,$,V,E,ht),E.onAfterRender(g,k,Y,$,V,ht)}function Dr(E,k,Y){k.isScene!==!0&&(k=vt);let $=gt.get(E),V=h.state.lights,ht=h.state.shadowsArray,bt=V.state.version,Rt=Et.getParameters(E,V.state,ht,k,Y),It=Et.getProgramCacheKey(Rt),kt=$.programs;$.environment=E.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(E.isMeshStandardMaterial?G:T).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",Vt),kt=new Map,$.programs=kt);let Ht=kt.get(It);if(Ht!==void 0){if($.currentProgram===Ht&&$.lightsStateVersion===bt)return lh(E,Rt),Ht}else Rt.uniforms=Et.getUniforms(E),E.onBeforeCompile(Rt,g),Ht=Et.acquireProgram(Rt,It),kt.set(It,Ht),$.uniforms=Rt.uniforms;let Pt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pt.clippingPlanes=ct.uniform),lh(E,Rt),$.needsLights=id(E),$.lightsStateVersion=bt,$.needsLights&&(Pt.ambientLightColor.value=V.state.ambient,Pt.lightProbe.value=V.state.probe,Pt.directionalLights.value=V.state.directional,Pt.directionalLightShadows.value=V.state.directionalShadow,Pt.spotLights.value=V.state.spot,Pt.spotLightShadows.value=V.state.spotShadow,Pt.rectAreaLights.value=V.state.rectArea,Pt.ltc_1.value=V.state.rectAreaLTC1,Pt.ltc_2.value=V.state.rectAreaLTC2,Pt.pointLights.value=V.state.point,Pt.pointLightShadows.value=V.state.pointShadow,Pt.hemisphereLights.value=V.state.hemi,Pt.directionalShadowMap.value=V.state.directionalShadowMap,Pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pt.spotShadowMap.value=V.state.spotShadowMap,Pt.spotLightMatrix.value=V.state.spotLightMatrix,Pt.spotLightMap.value=V.state.spotLightMap,Pt.pointShadowMap.value=V.state.pointShadowMap,Pt.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Ht,$.uniformsList=null,Ht}function ch(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Cs.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function lh(E,k){let Y=gt.get(E);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function ed(E,k,Y,$,V){k.isScene!==!0&&(k=vt),R.resetTextureUnits();let ht=k.fog,bt=$.isMeshStandardMaterial?k.environment:null,Rt=I===null?g.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ks,It=($.isMeshStandardMaterial?G:T).get($.envMap||bt),kt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ht=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Pt=!!Y.morphAttributes.position,jt=!!Y.morphAttributes.normal,re=!!Y.morphAttributes.color,ce=vi;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ce=g.toneMapping);let He=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Qt=He!==void 0?He.length:0,Lt=gt.get($),kn=h.state.lights;if(P===!0&&(X===!0||E!==b)){let nn=E===b&&$.id===S;ct.setState($,E,nn)}let te=!1;$.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==kn.state.version||Lt.outputColorSpace!==Rt||V.isBatchedMesh&&Lt.batching===!1||!V.isBatchedMesh&&Lt.batching===!0||V.isBatchedMesh&&Lt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Lt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Lt.instancing===!1||!V.isInstancedMesh&&Lt.instancing===!0||V.isSkinnedMesh&&Lt.skinning===!1||!V.isSkinnedMesh&&Lt.skinning===!0||V.isInstancedMesh&&Lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Lt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Lt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Lt.instancingMorph===!1&&V.morphTexture!==null||Lt.envMap!==It||$.fog===!0&&Lt.fog!==ht||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ct.numPlanes||Lt.numIntersection!==ct.numIntersection)||Lt.vertexAlphas!==kt||Lt.vertexTangents!==Ht||Lt.morphTargets!==Pt||Lt.morphNormals!==jt||Lt.morphColors!==re||Lt.toneMapping!==ce||Lt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Lt.__version=$.version);let fn=Lt.currentProgram;te===!0&&(fn=Dr($,k,V));let as=!1,$e=!1,Js=!1,le=fn.getUniforms(),An=Lt.uniforms;if(ot.useProgram(fn.program)&&(as=!0,$e=!0,Js=!0),$.id!==S&&(S=$.id,$e=!0),as||b!==E){ot.buffers.depth.getReversed()?(J.copy(E.projectionMatrix),lp(J),hp(J),le.setValue(F,"projectionMatrix",J)):le.setValue(F,"projectionMatrix",E.projectionMatrix),le.setValue(F,"viewMatrix",E.matrixWorldInverse);let li=le.map.cameraPosition;li!==void 0&&li.setValue(F,at.setFromMatrixPosition(E.matrixWorld)),et.logarithmicDepthBuffer&&le.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&le.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,$e=!0,Js=!0)}if(V.isSkinnedMesh){le.setOptional(F,V,"bindMatrix"),le.setOptional(F,V,"bindMatrixInverse");let nn=V.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),le.setValue(F,"boneTexture",nn.boneTexture,R))}V.isBatchedMesh&&(le.setOptional(F,V,"batchingTexture"),le.setValue(F,"batchingTexture",V._matricesTexture,R),le.setOptional(F,V,"batchingIdTexture"),le.setValue(F,"batchingIdTexture",V._indirectTexture,R),le.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&le.setValue(F,"batchingColorTexture",V._colorsTexture,R));let Ks=Y.morphAttributes;if((Ks.position!==void 0||Ks.normal!==void 0||Ks.color!==void 0)&&Bt.update(V,Y,fn),($e||Lt.receiveShadow!==V.receiveShadow)&&(Lt.receiveShadow=V.receiveShadow,le.setValue(F,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(An.envMap.value=It,An.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(An.envMapIntensity.value=k.environmentIntensity),$e&&(le.setValue(F,"toneMappingExposure",g.toneMappingExposure),Lt.needsLights&&nd(An,Js),ht&&$.fog===!0&&rt.refreshFogUniforms(An,ht),rt.refreshMaterialUniforms(An,$,q,it,h.state.transmissionRenderTarget[E.id]),Cs.upload(F,ch(Lt),An,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Cs.upload(F,ch(Lt),An,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&le.setValue(F,"center",V.center),le.setValue(F,"modelViewMatrix",V.modelViewMatrix),le.setValue(F,"normalMatrix",V.normalMatrix),le.setValue(F,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let nn=$.uniformsGroups;for(let li=0,hi=nn.length;li<hi;li++){let hh=nn[li];z.update(hh,fn),z.bind(hh,fn)}}return fn}function nd(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function id(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,k,Y){gt.get(E.texture).__webglTexture=k,gt.get(E.depthTexture).__webglTexture=Y;let $=gt.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){let Y=gt.get(E);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,Y=0){I=E,w=k,C=Y;let $=!0,V=null,ht=!1,bt=!1;if(E){let It=gt.get(E);if(It.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(F.FRAMEBUFFER,null),$=!1;else if(It.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(It.__hasExternalTextures)R.rebindTextures(E,gt.get(E.texture).__webglTexture,gt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pt=E.depthTexture;if(It.__boundDepthTexture!==Pt){if(Pt!==null&&gt.has(Pt)&&(E.width!==Pt.image.width||E.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(bt=!0);let Ht=gt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?V=Ht[k][Y]:V=Ht[k],ht=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?V=gt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?V=Ht[Y]:V=Ht,A.copy(E.viewport),L.copy(E.scissor),D=E.scissorTest}else A.copy(Tt).multiplyScalar(q).floor(),L.copy(zt).multiplyScalar(q).floor(),D=H;if(ot.bindFramebuffer(F.FRAMEBUFFER,V)&&$&&ot.drawBuffers(E,V),ot.viewport(A),ot.scissor(L),ot.setScissorTest(D),ht){let It=gt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,It.__webglTexture,Y)}else if(bt){let It=gt.get(E.texture),kt=k||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.__webglTexture,Y||0,kt)}S=-1},this.readRenderTargetPixels=function(E,k,Y,$,V,ht,bt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Rt=Rt[bt]),Rt){ot.bindFramebuffer(F.FRAMEBUFFER,Rt);try{let It=E.texture,kt=It.format,Ht=It.type;if(!et.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-$&&Y>=0&&Y<=E.height-V&&F.readPixels(k,Y,$,V,Wt.convert(kt),Wt.convert(Ht),ht)}finally{let It=I!==null?gt.get(I).__webglFramebuffer:null;ot.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,k,Y,$,V,ht,bt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Rt=Rt[bt]),Rt){let It=E.texture,kt=It.format,Ht=It.type;if(!et.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-$&&Y>=0&&Y<=E.height-V){ot.bindFramebuffer(F.FRAMEBUFFER,Rt);let Pt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Pt),F.bufferData(F.PIXEL_PACK_BUFFER,ht.byteLength,F.STREAM_READ),F.readPixels(k,Y,$,V,Wt.convert(kt),Wt.convert(Ht),0);let jt=I!==null?gt.get(I).__webglFramebuffer:null;ot.bindFramebuffer(F.FRAMEBUFFER,jt);let re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cp(F,re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Pt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ht),F.deleteBuffer(Pt),F.deleteSync(re),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,Y=0){E.isTexture!==!0&&(sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);let $=Math.pow(2,-Y),V=Math.floor(E.image.width*$),ht=Math.floor(E.image.height*$),bt=k!==null?k.x:0,Rt=k!==null?k.y:0;R.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,bt,Rt,V,ht),ot.unbindTexture()},this.copyTextureToTexture=function(E,k,Y=null,$=null,V=0){E.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],k=arguments[2],V=arguments[3]||0,Y=null);let ht,bt,Rt,It,kt,Ht,Pt,jt,re,ce=E.isCompressedTexture?E.mipmaps[V]:E.image;Y!==null?(ht=Y.max.x-Y.min.x,bt=Y.max.y-Y.min.y,Rt=Y.isBox3?Y.max.z-Y.min.z:1,It=Y.min.x,kt=Y.min.y,Ht=Y.isBox3?Y.min.z:0):(ht=ce.width,bt=ce.height,Rt=ce.depth||1,It=0,kt=0,Ht=0),$!==null?(Pt=$.x,jt=$.y,re=$.z):(Pt=0,jt=0,re=0);let He=Wt.convert(k.format),Qt=Wt.convert(k.type),Lt;k.isData3DTexture?(R.setTexture3D(k,0),Lt=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),Lt=F.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),Lt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let kn=F.getParameter(F.UNPACK_ROW_LENGTH),te=F.getParameter(F.UNPACK_IMAGE_HEIGHT),fn=F.getParameter(F.UNPACK_SKIP_PIXELS),as=F.getParameter(F.UNPACK_SKIP_ROWS),$e=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ce.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,It),F.pixelStorei(F.UNPACK_SKIP_ROWS,kt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ht);let Js=E.isDataArrayTexture||E.isData3DTexture,le=k.isDataArrayTexture||k.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let An=gt.get(E),Ks=gt.get(k),nn=gt.get(An.__renderTarget),li=gt.get(Ks.__renderTarget);ot.bindFramebuffer(F.READ_FRAMEBUFFER,nn.__webglFramebuffer),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let hi=0;hi<Rt;hi++)Js&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gt.get(E).__webglTexture,V,Ht+hi),E.isDepthTexture?(le&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gt.get(k).__webglTexture,V,re+hi),F.blitFramebuffer(It,kt,ht,bt,Pt,jt,ht,bt,F.DEPTH_BUFFER_BIT,F.NEAREST)):le?F.copyTexSubImage3D(Lt,V,Pt,jt,re+hi,It,kt,ht,bt):F.copyTexSubImage2D(Lt,V,Pt,jt,re+hi,It,kt,ht,bt);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else le?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Lt,V,Pt,jt,re,ht,bt,Rt,He,Qt,ce.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Lt,V,Pt,jt,re,ht,bt,Rt,He,ce.data):F.texSubImage3D(Lt,V,Pt,jt,re,ht,bt,Rt,He,Qt,ce):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,V,Pt,jt,ht,bt,He,Qt,ce.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,V,Pt,jt,ce.width,ce.height,He,ce.data):F.texSubImage2D(F.TEXTURE_2D,V,Pt,jt,ht,bt,He,Qt,ce);F.pixelStorei(F.UNPACK_ROW_LENGTH,kn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te),F.pixelStorei(F.UNPACK_SKIP_PIXELS,fn),F.pixelStorei(F.UNPACK_SKIP_ROWS,as),F.pixelStorei(F.UNPACK_SKIP_IMAGES,$e),V===0&&k.generateMipmaps&&F.generateMipmap(Lt),ot.unbindTexture()},this.copyTextureToTexture3D=function(E,k,Y=null,$=null,V=0){return E.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,E=arguments[2],k=arguments[3],V=arguments[4]||0),sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,Y,$,V)},this.initRenderTarget=function(E){gt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){w=0,C=0,I=null,ot.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var wo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mr=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fu=new N,du=new he,pu=new he,sx=new N,mu=new qt,eo=new N,Ba=new Ln,gu=new qt,za=new Ns,To=class extends ne{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ph,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,eo),this.boundingBox.expandByPoint(eo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,eo),this.boundingSphere.expandByPoint(eo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(s),t.ray.intersectsSphere(Ba)!==!1&&(gu.copy(s).invert(),za.copy(t.ray).applyMatrix4(gu),!(this.boundingBox!==null&&za.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,za)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;du.fromBufferAttribute(s.attributes.skinIndex,t),pu.fromBufferAttribute(s.attributes.skinWeight,t),fu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=pu.getComponent(r);if(o!==0){let a=du.getComponent(r);mu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(sx.copy(fu).applyMatrix4(mu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},gr=class extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}},Eo=class extends We{constructor(t=null,e=1,n=1,s,r,o,a,c,f=Qe,l=Qe,p,u){super(null,o,a,c,f,l,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xu=new qt,rx=new qt,Ao=class i{constructor(t=[],e=[]){this.uuid=Ji(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:rx;xu.multiplyMatrices(a,e[r]),xu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Eo(e,t,t,rn,xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new gr),this.bones.push(o),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},xr=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new qt,_u=new qt,no=[],vu=new Pn,ox=new qt,nr=new ne,ir=new Ln,qi=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ox)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),vu.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),ir.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),_u.multiplyMatrices(n,bs),nr.matrixWorld=_u,nr.raycast(t,no);for(let o=0,a=no.length;o<a;o++){let c=no[o];c.instanceId=r,c.object=this,e.push(c)}no.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Eo(new Float32Array(s*this.count),s,this.count,xl,xn));let r=this.morphTexture.source.data.data,o=0;for(let f=0;f<n.length;f++)o+=n[f];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var _r=class extends bi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yu=new qt,qc=new Ns,io=new Ln,so=new N,Co=class extends _e{constructor(t=new pe,e=new _r){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;yu.copy(s).invert(),qc.copy(t.ray).applyMatrix4(yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=n.index,p=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=u,_=m;x<_;x++){let d=f.getX(x);so.fromBufferAttribute(p,d),Mu(so,d,c,s,t,e,this)}}else{let u=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let x=u,_=m;x<_;x++)so.fromBufferAttribute(p,x),Mu(so,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mu(i,t,e,n,s,r,o){let a=qc.distanceSqToPoint(i);if(a<e){let c=new N;qc.closestPointToPoint(i,c),c.applyMatrix4(n);let f=s.ray.origin.distanceTo(c);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Si=class extends We{constructor(t,e,n,s,r,o,a,c,f){super(t,e,n,s,r,o,a,c,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,f;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),f=n[s]-o,f<0)a=s+1;else if(f>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let l=n[s],u=n[s+1]-l,m=(o-l)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Dt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],o=[],a=new N,c=new qt;for(let m=0;m<=t;m++){let x=m/t;s[m]=this.getTangentAt(x,new N)}r[0]=new N,o[0]=new N;let f=Number.MAX_VALUE,l=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);l<=f&&(f=l,n.set(1,0,0)),p<=f&&(f=p,n.set(0,1,0)),u<=f&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Te(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Te(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ro=class extends _n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),f=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,m=f-this.aY;c=u*l-m*p+this.aX,f=u*p+m*l+this.aY}return n.set(c,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yc=class extends Ro{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,f){s(o,a,f*(a-r),f*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,f,l,p){let u=(o-r)/f-(a-r)/(f+l)+(a-o)/l,m=(a-o)/l-(c-o)/(l+p)+(c-a)/p;u*=l,m*=l,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ro=new N,ka=new Sl,Va=new Sl,Ha=new Sl,jn=class extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let f,l;this.closed||a>0?f=s[(a-1)%r]:(ro.subVectors(s[0],s[1]).add(s[0]),f=ro);let p=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=ro),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(f.distanceToSquared(p),m),_=Math.pow(p.distanceToSquared(u),m),d=Math.pow(u.distanceToSquared(l),m);_<1e-4&&(_=1),x<1e-4&&(x=_),d<1e-4&&(d=_),ka.initNonuniformCatmullRom(f.x,p.x,u.x,l.x,x,_,d),Va.initNonuniformCatmullRom(f.y,p.y,u.y,l.y,x,_,d),Ha.initNonuniformCatmullRom(f.z,p.z,u.z,l.z,x,_,d)}else this.curveType==="catmullrom"&&(ka.initCatmullRom(f.x,p.x,u.x,l.x,this.tension),Va.initCatmullRom(f.y,p.y,u.y,l.y,this.tension),Ha.initCatmullRom(f.z,p.z,u.z,l.z,this.tension));return n.set(ka.calc(c),Va.calc(c),Ha.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ax(i,t){let e=1-i;return e*e*t}function cx(i,t){return 2*(1-i)*i*t}function lx(i,t){return i*i*t}function lr(i,t,e,n){return ax(i,t)+cx(i,e)+lx(i,n)}function hx(i,t){let e=1-i;return e*e*e*t}function ux(i,t){let e=1-i;return 3*e*e*i*t}function fx(i,t){return 3*(1-i)*i*i*t}function dx(i,t){return i*i*i*t}function hr(i,t,e,n,s){return hx(i,t)+ux(i,e)+fx(i,n)+dx(i,s)}var $c=class extends _n{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hr(t,s.x,r.x,o.x,a.x),hr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zc=class extends _n{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hr(t,s.x,r.x,o.x,a.x),hr(t,s.y,r.y,o.y,a.y),hr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jc=class extends _n{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends _n{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jc=class extends _n{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(lr(t,s.x,r.x,o.x),lr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends _n{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(lr(t,s.x,r.x,o.x),lr(t,s.y,r.y,o.y),lr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qc=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],f=s[o],l=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(bu(a,c.x,f.x,l.x,p.x),bu(a,c.y,f.y,l.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},px=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:jn,CubicBezierCurve:$c,CubicBezierCurve3:Zc,EllipseCurve:Ro,LineCurve:Jc,LineCurve3:Kc,QuadraticBezierCurve:jc,QuadraticBezierCurve3:Io,SplineCurve:Qc});var vn=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let f=this;s=Math.floor(s),r=Math.floor(r);let l=[],p=[],u=[],m=[],x=0,_=[],d=n/2,h=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(m,2));function v(){let g=new N,M=new N,w=0,C=(e-t)/n;for(let I=0;I<=r;I++){let S=[],b=I/r,A=b*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,O=D*c+a,Z=Math.sin(O),W=Math.cos(O);M.x=A*Z,M.y=-b*n+d,M.z=A*W,p.push(M.x,M.y,M.z),g.set(Z,C,W).normalize(),u.push(g.x,g.y,g.z),m.push(D,1-b),S.push(x++)}_.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let b=_[S][I],A=_[S+1][I],L=_[S+1][I+1],D=_[S][I+1];(t>0||S!==0)&&(l.push(b,A,D),w+=3),(e>0||S!==r-1)&&(l.push(A,L,D),w+=3)}f.addGroup(h,w,0),h+=w}function y(g){let M=x,w=new Dt,C=new N,I=0,S=g===!0?t:e,b=g===!0?1:-1;for(let L=1;L<=s;L++)p.push(0,d*b,0),u.push(0,b,0),m.push(.5,.5),x++;let A=x;for(let L=0;L<=s;L++){let O=L/s*c+a,Z=Math.cos(O),W=Math.sin(O);C.x=S*W,C.y=d*b,C.z=S*Z,p.push(C.x,C.y,C.z),u.push(0,b,0),w.x=Z*.5+.5,w.y=W*.5*b+.5,m.push(w.x,w.y),x++}for(let L=0;L<s;L++){let D=M+L,O=A+L;g===!0?l.push(O,O+1,D):l.push(O+1,O,D),I+=3}f.addGroup(h,I,g===!0?1:2),h+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Po=class i extends vn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lo=class i extends pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),f(n),l(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new N,g=new N,M=new N;for(let w=0;w<e.length;w+=3)m(e[w+0],y),m(e[w+1],g),m(e[w+2],M),c(y,g,M,v)}function c(v,y,g,M){let w=M+1,C=[];for(let I=0;I<=w;I++){C[I]=[];let S=v.clone().lerp(g,I/w),b=y.clone().lerp(g,I/w),A=w-I;for(let L=0;L<=A;L++)L===0&&I===w?C[I][L]=S:C[I][L]=S.clone().lerp(b,L/A)}for(let I=0;I<w;I++)for(let S=0;S<2*(w-I)-1;S++){let b=Math.floor(S/2);S%2===0?(u(C[I][b+1]),u(C[I+1][b]),u(C[I][b])):(u(C[I][b+1]),u(C[I+1][b+1]),u(C[I+1][b]))}}function f(v){let y=new N;for(let g=0;g<r.length;g+=3)y.x=r[g+0],y.y=r[g+1],y.z=r[g+2],y.normalize().multiplyScalar(v),r[g+0]=y.x,r[g+1]=y.y,r[g+2]=y.z}function l(){let v=new N;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let g=d(v)/2/Math.PI+.5,M=h(v)/Math.PI+.5;o.push(g,1-M)}x(),p()}function p(){for(let v=0;v<o.length;v+=6){let y=o[v+0],g=o[v+2],M=o[v+4],w=Math.max(y,g,M),C=Math.min(y,g,M);w>.9&&C<.1&&(y<.2&&(o[v+0]+=1),g<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function m(v,y){let g=v*3;y.x=t[g+0],y.y=t[g+1],y.z=t[g+2]}function x(){let v=new N,y=new N,g=new N,M=new N,w=new Dt,C=new Dt,I=new Dt;for(let S=0,b=0;S<r.length;S+=9,b+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),g.set(r[S+6],r[S+7],r[S+8]),w.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),M.copy(v).add(y).add(g).divideScalar(3);let A=d(M);_(w,b+0,v,A),_(C,b+2,y,A),_(I,b+4,g,A)}}function _(v,y,g,M){M<0&&v.x===1&&(o[y]=v.x-1),g.x===0&&g.z===0&&(o[y]=M/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function h(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Yi=class i extends Lo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fe=class i extends Lo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},wi=class i extends pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],f=[],l=[],p=t,u=(e-t)/s,m=new N,x=new Dt;for(let _=0;_<=s;_++){for(let d=0;d<=n;d++){let h=r+d/n*o;m.x=p*Math.cos(h),m.y=p*Math.sin(h),c.push(m.x,m.y,m.z),f.push(0,0,1),x.x=(m.x/e+1)/2,x.y=(m.y/e+1)/2,l.push(x.x,x.y)}p+=u}for(let _=0;_<s;_++){let d=_*(n+1);for(let h=0;h<n;h++){let v=h+d,y=v,g=v+n+1,M=v+n+2,w=v+1;a.push(y,g,w),a.push(g,M,w)}}this.setIndex(a),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Do=class i extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),f=0,l=[],p=new N,u=new N,m=[],x=[],_=[],d=[];for(let h=0;h<=n;h++){let v=[],y=h/n,g=0;h===0&&o===0?g=.5/e:h===n&&c===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let w=M/e;p.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),p.y=t*Math.cos(o+y*a),p.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),x.push(p.x,p.y,p.z),u.copy(p).normalize(),_.push(u.x,u.y,u.z),d.push(w+g,1-y),v.push(f++)}l.push(v)}for(let h=0;h<n;h++)for(let v=0;v<e;v++){let y=l[h][v+1],g=l[h][v],M=l[h+1][v],w=l[h+1][v+1];(h!==0||o>0)&&m.push(y,g,w),(h!==n-1||c<Math.PI)&&m.push(g,M,w)}this.setIndex(m),this.setAttribute("position",new Yt(x,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yn=class i extends pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],f=[],l=new N,p=new N,u=new N;for(let m=0;m<=n;m++)for(let x=0;x<=s;x++){let _=x/s*r,d=m/n*Math.PI*2;p.x=(t+e*Math.cos(d))*Math.cos(_),p.y=(t+e*Math.cos(d))*Math.sin(_),p.z=e*Math.sin(d),a.push(p.x,p.y,p.z),l.x=t*Math.cos(_),l.y=t*Math.sin(_),u.subVectors(p,l).normalize(),c.push(u.x,u.y,u.z),f.push(x/s),f.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=s;x++){let _=(s+1)*m+x-1,d=(s+1)*(m-1)+x-1,h=(s+1)*(m-1)+x,v=(s+1)*m+x;o.push(_,d,v),o.push(d,h,v)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Uo=class i extends pe{constructor(t=new Io(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,f=new Dt,l=new N,p=[],u=[],m=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(m,2));function _(){for(let y=0;y<e;y++)d(y);d(r===!1?e:0),v(),h()}function d(y){l=t.getPointAt(y/e,l);let g=o.normals[y],M=o.binormals[y];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,I=Math.sin(C),S=-Math.cos(C);c.x=S*g.x+I*M.x,c.y=S*g.y+I*M.y,c.z=S*g.z+I*M.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=l.x+n*c.x,a.y=l.y+n*c.y,a.z=l.z+n*c.z,p.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=e;y++)for(let g=1;g<=s;g++){let M=(s+1)*(y-1)+(g-1),w=(s+1)*y+(g-1),C=(s+1)*y+g,I=(s+1)*(y-1)+g;x.push(M,w,I),x.push(w,C,I)}}function v(){for(let y=0;y<=e;y++)for(let g=0;g<=s;g++)f.x=y/e,f.y=g/s,m.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new px[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var tn=class extends bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zu,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function oo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tl=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gh:r=t,a=2*e-n;break;case xh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gh:o=t,c=2*n-e;break;case xh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let f=(n-e)*.5,l=this.valueSize;this._weightPrev=f/(e-a),this._weightNext=f/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,f=c-a,l=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),_=x*x,d=_*x,h=-u*d+2*u*_-u*x,v=(1+u)*d+(-1.5-2*u)*_+(-.5+u)*x+1,y=(-1-m)*d+(1.5+m)*_+.5*x,g=m*d-m*_;for(let M=0;M!==a;++M)r[M]=h*o[l+M]+v*o[f+M]+y*o[c+M]+g*o[p+M];return r}},el=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,f=c-a,l=(n-e)/(s-e),p=1-l;for(let u=0;u!==a;++u)r[u]=o[f+u]*p+o[c+u]*l;return r}},nl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oo(e,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oo(t.times,Array),values:oo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fo:e=this.InterpolantFactoryMethodDiscrete;break;case Rc:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&mx(s))for(let a=0,c=s.length;a!==c;++a){let f=s[a];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,f=t[a],l=t[a+1];if(f!==l&&(a!==1||f!==t[0]))if(s)c=!0;else{let p=a*n,u=p-n,m=p+n;for(let x=0;x!==n;++x){let _=e[p+x];if(_!==e[u+x]||_!==e[m+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[p+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,f=0;f!==n;++f)e[c+f]=e[a+f];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Rc;var $i=class extends Mn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=fo;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Mn{};il.prototype.ValueTypeName="color";var sl=class extends Mn{};sl.prototype.ValueTypeName="number";var rl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),f=t*a;for(let l=f+a;f!==l;f+=4)In.slerpFlat(r,0,o,f-a,o,f,c);return r}},No=class extends Mn{InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=fo;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Mn{};ol.prototype.ValueTypeName="vector";var al=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,p){return f.push(l,p),this},this.removeHandler=function(l){let p=f.indexOf(l);return p!==-1&&f.splice(p,2),this},this.getHandler=function(l){for(let p=0,u=f.length;p<u;p+=2){let m=f[p],x=f[p+1];if(m.global&&(m.lastIndex=0),m.test(l))return x}return null}}},gx=new al,cl=class{constructor(t){this.manager=t!==void 0?t:gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fo=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Oo=class extends Fo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ga=new qt,Su=new N,wu=new N,ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Su.setFromMatrixPosition(t.matrixWorld),e.position.copy(Su),wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wu),e.updateMatrixWorld(),Ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hl=class extends ll{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends Fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new hl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wl="\\[\\]\\.:\\/",xx=new RegExp("["+wl+"]","g"),Tl="[^"+wl+"]",_x="[^"+wl.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",Tl),yx=/(WCOD+)?/.source.replace("WCOD",_x),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),Sx=new RegExp("^"+vx+yx+Mx+bx+"$"),wx=["material","materials","bones","map"],ul=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(t){let e=Sx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===f){f=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(f!==void 0){if(t[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let o=t[s];if(o===void 0){let f=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=ul;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);var Tu=new qt,Bo=class{constructor(t,e,n=0,s=1/0){this.ray=new Ns(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(t,e=!0,n=[]){return fl(t,this,n,e),n.sort(Eu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fl(t[s],this,n,e);return n.sort(Eu),n}};function Eu(i,t){return i.distance-t.distance}function fl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fl(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Al(i,t=!1){let e=new Oo(t?13818367:16775935,t?13544653:16768745,t?1.47:1.54),n=new vr(t?16768969:16773604,t?1.77:1.91);n.position.set(-6,10,5);let s=new vr(t?11924735:14282239,t?1.37:1.18);return s.position.set(4,5,-6),i.add(n,e,s,n.target),t&&(n.castShadow=!0,Object.assign(n.shadow.camera,{left:-13,right:13,top:14,bottom:-14,near:.05,far:40}),n.shadow.normalBias=.019,n.shadow.bias=-38e-5,n.shadow.radius=3,n.shadow.mapSize.set(2048,2048)),n}var El;function Cl(){if(El)return El;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,1],[.24,.89],[.53,.54],[.84,.094],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),El=new Si(i)}function Qn(i,t,e=.34){let n=new ne(new Un(i,t),new Pe({map:Cl(),color:4141399,transparent:!0,opacity:e,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.018,n}var br=new N;function an(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;br.copy(t),br[n]=0,br.normalize();let f=.5*o/(o+a),l=1-br.angleTo(i)/c;return Math.sign(br[e])===1?l*f:a/(o+a)+f+f*(1-l)}var Ho=class extends Kn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,c=new N,f=new N(t,e,n).divideScalar(2).subScalar(r),l=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,m=l.length/6,x=new N,_=.5/s;for(let d=0,h=0;d<l.length;d+=3,h+=2)switch(a.fromArray(l,d),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),l[d+0]=f.x*Math.sign(a.x)+c.x*r,l[d+1]=f.y*Math.sign(a.y)+c.y*r,l[d+2]=f.z*Math.sign(a.z)+c.z*r,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/m)){case 0:x.set(1,0,0),u[h+0]=an(x,c,"z","y",r,n),u[h+1]=1-an(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[h+0]=1-an(x,c,"z","y",r,n),u[h+1]=1-an(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[h+0]=1-an(x,c,"x","z",r,t),u[h+1]=an(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),u[h+0]=1-an(x,c,"x","z",r,t),u[h+1]=1-an(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),u[h+0]=1-an(x,c,"x","y",r,t),u[h+1]=1-an(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[h+0]=an(x,c,"x","y",r,t),u[h+1]=1-an(x,c,"y","x",r,e);break}}};var Ju=Math.PI*2,Zu=(i,t)=>Math.sign(i)*Math.abs(i)**t;function Ku(i,t,e,n=!0){let s=[],r=[],o=[],a=[],c=n?i:i+1;for(let l=0;l<t;l++)for(let p=0;p<c;p++){let[u,m,x,_=1,d=0,h=0]=e(p/i,l,p);if(s.push(u,m,x),a.push(_),o.push(d,h),l){if(p===i)continue;let v=(l-1)*c+p,y=(l-1)*c+(p+1)%c;r.push(v,y,v+c,v+c,y,y+c)}}let f=new pe;return f.setAttribute("position",new Yt(s,3)),f.setAttribute("uv",new Yt(o,2)),f.setIndex(r),f.computeVertexNormals(),f.userData.ao=a,f}function Me(i,t=16,e=1,n=!1){let s=Ku(t,i.length,(r,o)=>{let[a,c,f=c,l=0,p=1,u=0]=i[o],m=(r-.5)*Ju,x=oe.clamp(.5+m/3.36,0,1);return[u+c*Zu(Math.sin(m),e),a,l+f*Zu(Math.cos(m),e),p,x,(a+.54)/1.08]},!n);if(n){let r=s.attributes.normal;for(let o=0;o<i.length;o++){let a=o*(t+1);r.setXYZ(a,0,r.getY(a),r.getZ(a)),r.setXYZ(a+t,0,r.getY(a),r.getZ(a))}}return s}function en(i,t,e,n=12,s=8){return new Do(1,n,s).scale(i,t,e)}function Le(i,t,e,n=.06,s=1){return n?new Ho(i,t,e,s,n):new Kn(i,t,e)}function Ki(i,t,e=8,n=1,s=0,r=[0,0,1]){let o=i.map(f=>new N(...f));if(s){let f=new jn(o);o=Array.from({length:s+1},(p,u)=>f.getPoint(u/s));let l=t;t=o.map((p,u)=>{let m=u/s*(l.length-1),x=Math.floor(m);return oe.lerp(l[x],l[x+1]??l[x],m-x)})}let a=new N(...r),c=o.map((f,l)=>{let p=o[Math.min(l+1,o.length-1)].clone().sub(o[Math.max(l-1,0)]).normalize();Math.abs(p.dot(a))>.995&&(a=new N(1,0,0));let u=a.clone().cross(p).normalize();return a=p.clone().cross(u).normalize(),[u,a]});return Ku(e,o.length,(f,l)=>{let[p,u]=c[l],m=f*Ju,x=o[l].clone().addScaledVector(p,t[l]*Math.cos(m)).addScaledVector(u,t[l]*n*Math.sin(m));return[x.x,x.y,x.z,.8+.2*Math.sin(Math.PI*l/(o.length-1))]})}function Oe(i,t,e=1){let n=new Ft(t),s=i.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=(i.userData.ao?.[o]??1)*(typeof e=="function"?e(s.getX(o),s.getY(o),s.getZ(o)):e);r.push(n.r*a,n.g*a,n.b*a)}return i.setAttribute("color",new Yt(r,3)),i}var ae={x:-3.42,z:-1.74},Tx=3.25,Sr=(i,t,e)=>Math.min(e,Math.max(t,i)),Go=(i,t)=>Math.hypot(i,t),Jt=(i,t)=>Go(i.x-t.x,i.z-t.z),ge=i=>-6.22-.6*Math.sin(i*.52),Qu=i=>i.z<ge(i.x),Be={left:-36,right:36,top:-55,bottom:29},cn=[Tx,-22.5,22.5],Ex=i=>cn.some(t=>Math.abs(i-t)<=1.28),ei=i=>!Qu(i)&&Math.abs(i.x)<10.4&&i.z<8,ni=i=>Qu(i)?i.z<-28?2:1:0,ti=[[-8.45,-.62,.94],[-8.6,-4.7,.83],[-1.11,-4.19,.67],[7.42,-3.29,1.15],[8.42,1.659,.78],[-7.92,7.2,.99],[-4.93,11.38,.82],[7.71,9.59,.99],[10.7,6.7,1.13],[-12,1.33,1.18],[-14,6.44,1.3],[-12,-3,.9],[14,-2.32,1.17],[-7.64,-10.81,1.32],[-4.32,-9.63,.95],[.59,-12.54,1.09],[9.43,-11.1,.94],[11.2,-12.3,1.26],[-12.63,-14.66,1.16],[-8.93,-17.42,.91],[-6.45,-23.45,1.22],[.13,-19.51,1.12],[7.38,-18.37,1.26],[11.37,-16.61,.95],[12.5,-23.17,1.26],[4.3,-26.42,1.21],[-10.55,-28.33,1.04],[-14.57,-21.21,.86],[-3.38,-29.71,.96],[14.59,-29.24,1.1]],Qi=[[-5.17,3.96,1],[5.32,4.26,.91],[8.2,-.06,.6],[1.16,-4.6,.58],[-9.45,5.38,.83],[-10.23,-10.8,.92],[-1.06,-10.43,.69],[7.62,-9.66,.61],[7.44,-21.5,1.1],[-6.53,-15.1,.72],[-13.6,-25.5,1.1],[1.43,-24.31,.81],[12.5,3.66,.69]],Wo=[[1.77,-9.84],[6.29,-11.32],[-2.42,-14.43],[3.16,-16.08],[12.46,-14.67],[-10.74,-13.69],[-5.3,-19.4],[10.54,-22.29],[.3,-22.46],[-11.8,-22.36],[-4.91,-26.33],[5.77,-28.72],[13.67,-26.48],[-13.19,-9.16]];Wo.push([-29,-14],[30,-10],[-23,-24],[20,-22],[32,-28],[27,-45],[8,-49],[-9,-51],[-17,-38],[-32,-49],[-30,-34],[3,-36],[14,-31],[-21,-46]);var Rl=[[4.65,-10.23,4,0],[-2.26,-12.2,4,0],[19,-19,4,1],[9.11,-16.4,5,0],[-8.65,-12.6,5,0],[-16.4,-18.2,5,1],[-4.03,-17.15,6,0],[24.43,-12.11,6,0],[30.45,-23.52,6,1],[13.21,-21.82,7,0],[-29,-11.1,7,0],[-22,-25.16,7,1],[-12.18,4.03,0,0],[4.12,11.82,0,0],[-25,8,0,1],[12.73,2.03,1,0],[21.71,13.1,1,0],[29,19.5,1,1],[-5.5,14.88,2,0],[16.6,16.3,2,0],[7,24.85,2,1],[-15.36,21.08,3,0],[-28.82,18.1,3,0],[-11.52,26,3,1],[-12,-32,8,0],[6.35,-33.5,8,0],[17,-42,8,1],[10,-39.3,9,0],[-27,-37.4,9,0],[-30,-45.55,9,1],[-21,-34,10,0],[28,-35,10,0],[-14,-49,10,1],[-4.8,-40.51,11,0],[26.51,-47.4,11,0],[1.5,-51.6,11,1]],Ax=[...Wo,...Rl];for(let i=0;i<258;i++){let t=Math.sin(i*78.59)*35,e=Math.cos(i*33.15)*41-13;Math.abs(t)<17&&e>=-31&&e<=11||Math.abs(e-ge(t))<3||Ax.some(([n,s])=>Go(t-n,e-s)<2.45)||ti.some(([n,s])=>Go(t-n,e-s)<3.3)||Qi.some(([n,s])=>Go(t-n,e-s)<2.5)||(i%3===1?Qi:ti).push([t,e,.74+i%11*.057])}var Cx=[[-4.62,-3.98,2.47],[-2.17,-3.33,.72],[5.41,-2.42,.45],[-3.62,-1.91,.47],...ti.map(([i,t,e])=>[i,t,e*.582]),...Qi.map(([i,t,e])=>[i,t,e*.83])];function ji(i,t){if(i<Be.left||i>Be.right||t<Be.top||t>Be.bottom||Math.abs(t-ge(i))<1.57&&!Ex(i))return!1;for(let[e,n,s]of Cx)if((e-i)**2+(n-t)**2<s*s)return!1;return!0}function Il(i,t,e){ji(i.x+t,i.z+e)?(i.x+=t,i.z+=e):ji(i.x+t,i.z)?i.x+=t:ji(i.x,i.z+e)&&(i.z+=e)}function ju(i,t){let e=Math.ceil(Jt(i,t)*5);for(let n=1;n<=e;n++)if(!ji(i.x+(t.x-i.x)*n/e,i.z+(t.z-i.z)*n/e))return!1;return!0}function Xo(i,t){let e={x:Sr(t.x,Be.left,Be.right),z:Sr(t.z,Be.top,Be.bottom)};if(!ji(e.x,e.z))t:for(let f=.24;f<4;f+=.24)for(let l=0;l<24;l++){let p=Math.atan2(i.z-e.z,i.x-e.x)+Math.PI/12*l,u=e.x+f*Math.cos(p),m=e.z+f*Math.sin(p);if(ji(u,m)){e.x=u,e.z=m;break t}}if(ju(i,e))return[e];let n=[{...i,g:0,f:0}],s=new Map,r=n[0],o=f=>{let l=n.length;for(;l>0;){let p=l-1>>1;if(n[p].f<=f.f)break;n[l]=n[p],l=p}n[l]=f},a=()=>{let f=n[0],l=n.pop();if(n.length){let p=0;for(;2*p+1<n.length;){let u=2*p+1;if(u+1<n.length&&n[u+1].f<n[u].f&&u++,n[u].f>=l.f)break;n[p]=n[u],p=u}n[p]=l}return f};for(let f=0;n.length&&f<34500;f++){let l=a();if(!(l.g>(s.get(l.x*256+l.z)??1/0))){if(Jt(l,e)<Jt(r,e)&&(r=l),Jt(l,e)<.39)break;for(let p=-1;p<=1;p++)for(let u=-1;u<=1;u++){let m={x:Math.round(2*l.x+p)/2,z:Math.round(2*l.z+u)/2,prev:l},x=m.x*256+m.z,_=l.g+Jt(l,m);(s.get(x)??1/0)<=_||!ji(m.x,m.z)||(s.set(x,_),o({...m,g:_,f:_+Jt(m,e)*1.12}))}}}let c=[];for(;r.prev;){c.unshift({x:r.x,z:r.z});let f=r.prev;for(;f.prev&&ju(r,f.prev);)f=f.prev;r=f}return c}function ts(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}var qo=136,Rx=-13,Pl=[[[-2,22],[-2,13],[1.1,8],[-.7,3.5],[0,.72],[1.1,-.9],[3.25,-3.12],[3.25,-7],[3.25,-9.4],[2.3,-12.31],[3.32,-15.7],[.43,-18.5],[-2.1,-22.6],[-2.8,-27]],[[.23,.33],[-1.9,-.16],[-3.48,-1.09],[-4.15,-2.3]],[[-2.7,-.62],[-7,1.74],[-12,.16],[-17,2.4]],[[.38,1.01],[3.1,1.1],[6,.03],[11.27,1.1],[17,-.1]],[[2.85,-11.32],[6.9,-13.52],[11,-14.24],[14.76,-18.33],[12.04,-22.64],[7.33,-24.36],[3,-28.94]],[[2.5,-15.5],[-2.3,-15.4],[-5.88,-13.1],[-10.33,-12.2],[-14.8,-16.8],[-14.3,-22.8],[-19,-30],[-22,-42],[-13,-50]],[[-17,2.4],[-22.5,-3],[-22.5,-11],[-16,-16],[-14,-21]],[[17,-.1],[22.5,-3],[22.5,-10],[17,-17],[20,-26],[26,-36],[20,-48],[3,-52]],[[-2.8,-27],[3,-32],[6,-39],[-4,-45],[1,-52]],[[-30,15],[-16,19],[-2,22],[10,20],[23,14],[22.5,-3]],[[-22.5,-3],[-28,6],[-30,15]]],Yo=Pl.map(i=>new jn(i.map(([t,e])=>new N(t,0,e))).getSpacedPoints(i.length*6));function Hs(i,t,e=0){if(i*i+t*t<(2.05+e)**2)return!0;for(let[n,s]of Yo.entries()){let r=(n===0?1.41:n===1?1.11:.838)+e;for(let o of s)if((o.x-i)**2+(o.z-t)**2<r*r)return!0}return!1}function tf(i){let t=ts(307),e=i?3072:4096,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d");s.scale(e/qo,e/qo),s.translate(68,81);let r=(u,m,x,_,d,h=0)=>{s.fillStyle=d,s.beginPath(),s.ellipse(u,m,x,_,h,0,Math.PI*2),s.fill()};function o(u,m,x,_,d){s.save(),s.translate(u,m),s.scale(x,_);let h=s.createRadialGradient(0,0,0,0,0,1);h.addColorStop(0,d),h.addColorStop(.43,d+"ac"),h.addColorStop(1,d+"00"),r(0,0,1,1,h),s.restore()}let a=s.createLinearGradient(0,24,1,-52);[[0,"#566675"],[.295,"#728b93"],[.42,"#617783"],[.59,"#688e89"],[.65,"#827a91"],[.78,"#695881"],[1,"#544c72"]].forEach(([u,m])=>a.addColorStop(u,m)),s.fillStyle=a,s.fillRect(-68,-81,136,136);for(let u=0;u<1130;u++){let m=t()*98-49,x=t()*110-70;s.globalAlpha=t()*.31,o(m,x,1+t()*5,.6+t()*4,t()>.5?"#c697a9":"#203853")}s.globalAlpha=1;for(let u=0;u<32e3;u++){let m=t()*90-45,x=t()*100-64;r(m,x,.043+t()*.23,.033+t()*.077,t()>.5?"#c5e9e125":"#162f572a",t()*2)}s.lineCap=s.lineJoin="round";let c=(u,m,x)=>{s.beginPath();for(let _ of u)s.lineTo(_.x,_.z);s.strokeStyle=m,s.lineWidth=x,s.stroke()};for(let[u,m]of[["#73838b",.58],["#b1a099",.168],["#bdaea4",0]]){for(let[x,_]of Yo.entries())c(_,u,(x===0?2.97:x===1?2.3:1.61)+m);r(.02,0,2.36+m,2.03+m,u,-.57)}for(let u=0;u<2900;u++){let m=Yo[Math.floor(t()*Yo.length)],x=m[Math.floor(t()*m.length)],_=x.x+t()*3.6-1.8,d=x.z+t()*3.6-1.8;Hs(_,d,.1)&&r(_,d,.037+t()*.122,.019+t()*.064,t()<.45?"#7b637545":"#f9dfbf45",t()-.5)}for(let u=0;u<290;u++){let m=t()*72-36,x=t()*84-55;if(!Hs(m,x,-.15))continue;let _=.094+t()*.284,d=_*.72;r(m,x+.038,_,d,"#837788"),r(m,x,_,d,"#c2b8b4")}let f=Array.from({length:690},(u,m)=>{let x=-65+m*.19;return{x,z:ge(x)}});for(let[u,m]of[[3.58,"#48435f"],[3.21,"#635574"],[2.96,"#384266"],[2.765,"#85e4dc"],[2.64,"#3d97ab"],[2.26,"#236083"],[1.84,"#223e69"]])c(f,m,u);for(let u=0;u<478;u++){let m=t()*84-42,x=ge(m)+(t()-.5)*2.31;r(m,x,t()*.22+.03,.014+t()*.046,t()<.3?"#e1fff99d":"#2cb8ce66",-.17*Math.cos(m*.52))}for(let[u,m,x]of ti)o(u+.52*x,m-.53*x,2.77*x,2.4*x,"#373851"),o(u,m,.93*x,.78*x,"#1a293b");for(let[u,m,x]of Qi)o(u,m,1.6*x,1.29*x,"#414058");o(-4.53,-3.35,4.88,3.37,"#386976"),o(-2.11,-3.44,1.33,.83,"#6a6860");for(let u of cn)o(u,ge(u),2.3,3.42,"#192742");for(let u=0;u<225;u++){let m=t()*82-41,x=t()*94-59;if(Hs(m,x,.82)||Math.abs(x-ge(m))<2.5)continue;let _=.5+t()*1.4;for(let d=0;d<3;d++)s.strokeStyle=d?"#c9b4d54f":"#4259706b",s.lineWidth=.042,s.beginPath(),s.ellipse(m,x,_+d*.127,_*.72+d*.11,.53,.2+d*.27,4.98),s.stroke()}for(let u=0;u<12;u++){s.beginPath(),s.arc(0,0,2.035,u*.524,u*.524+.388),s.strokeStyle="#ede2cead",s.lineWidth=.049,s.stroke();let m=u*.524;r(2.033*Math.cos(m),2.033*Math.sin(m),.064,.064,"#685873")}let l=new Si(n);l.colorSpace=Ie,l.anisotropy=4;let p=new ne(new Un(qo,qo),new tn({map:l,roughness:1}));return p.rotation.x=-Math.PI/2,p.position.z=Rx,p.receiveShadow=!0,p}var Nn="#394766",Ix="#29445c",Ee="#d6ccca",Gs="#dfa46a",Ll="#8a6582",$o="#84edde",Ti="#fffdf0",Zo=Math.PI,{cos:ln,sin:Sn}=Math;function ef(i,t){let e=ts(147),n=H=>H[Math.floor(e()*H.length)],s=new Map,r={},o=new qt,a=new In,c=new N,f=new N,l=new Xe;function p(H,U){return r[H]||(r[H]=U()),r[H]}function u(H,U,P,X,J,nt,at,Q,vt=0,ft=0,Ct=0,F=!0){let pt=H.id+"-"+F;s.has(pt)||s.set(pt,{g:H,cast:F,items:[]}),o.compose(f.set(P,X,J),a.setFromEuler(l.set(vt,ft,Ct,"YXZ")),c.set(nt,at,Q)),s.get(pt).items.push({matrix:o.clone(),color:new Ft(U),x:P,y:X,z:J,r:Math.max(nt,at,Q),cluster:_})}let m=[];function x(H,U,P,X,J){m.push({x:H,y:U,z:P,r:X,color:new Ft(J),cluster:_})}let _=null,d=(H,U,P,X,J,nt,at,Q=0,vt=0,ft=0,Ct=!0)=>u(p("orb",()=>Oe(en(1,1,1,12,8),Ti,(F,pt)=>.84+pt*.17)),H,U,P,X,J,nt,at,Q,vt,ft,Ct),h=(H,U,P,X,J,nt,at,Q=0,vt=0,ft=0,Ct=.09)=>u(p("box"+Ct,()=>Le(1,1,1,Ct)),H,U,P,X,J,nt,at,Q,vt,ft),v=(H,U,P,X,J,nt,at,Q=0,vt=0,ft=0)=>u(p("cyl",()=>new vn(1,1,1,30)),H,U,P,X,J,nt,at,Q,vt,ft),y=(H,U,P,X,J,nt,at,Q=0,vt=0,ft=0,Ct=!1)=>u(p("small",()=>en(1,1,1,6,4)),H,U,P,X,J,nt,at,Q,vt,ft,Ct),g=(H,U,P,X,J,nt,at,Q=0,vt=!1)=>u(p("rock",()=>Oe(new Yi(1,0),Ti,(ft,Ct)=>.8+.22*Ct)),H,U,P,X,J,nt,at,.11,Q,.14,vt);function M(H,U,P,X,J=5){let nt=e()*6.28;for(let at=0;at<J;at++){let Q=nt+at*2.4,vt=P*(.65+.55*e()),ft=p("petal",()=>Oe(Me([[0,.047,.03],[.34,.18,.086],[.63,.165,.077],[.911,.095,.048,.048],[1,.002,.002,.09]],5),Ti,(Ct,F)=>.54+.55*F));u(ft,n(X),H,.008,U,vt,vt,vt,e()*.9+.28,Q,0,P>.45)}}let w=["#8ca4ae","#8595b5","#ad9aba","#8fbfb6"],C=["#384964","#5a6791","#709aab","#64baae"];i.add(tf(t));function I(H,U,P,X){if(Hs(H,U,.28))return;let J=p("stalk",()=>Ki([[0,0,0],[.16,.57,0],[.12,.87,0],[0,1,0]],[.072,.049,.071,.045],5));u(J,"#675580",H,0,U,P,P,P),y(X,H,P,U,.172*P,.256*P,.169*P),y(Ee,H-.04*P,P*1.112,U+.085*P,.109*P,.116*P,.102*P)}function S(H,U,P,X){let J=U<-28,nt=X%4===1,at=J?"#695580":"#485471",Q=J?"#f59b94":nt?"#9fe6d6":"#ffbd90",vt=J?"#8a657f":nt?"#417f8c":"#906884",ft=p("spire",()=>Oe(Me([[0,.528],[.294,.34],[.645,.21,.219,0,1,-.091],[1.31,.135,.135,0,1,-.241],[1.86,.172,.17,0,1,-.143],[2.22,.31],[2.48,.523]],10),Ti,(pt,lt)=>.72+lt*.09)),Ct=p("saucer",()=>{let pt=Me([[-.31,.035],[-.255,.59],[-.157,1.24],[-.062,1.445],[.051,1.478],[.194,1.15],[.28,.596],[.473,.281],[.508,.002]],28),lt=pt.attributes.position;for(let et=0;et<lt.count;et++){let ot=Math.atan2(lt.getX(et),lt.getZ(et));lt.setY(et,lt.getY(et)+.091*Math.sin(ot*4)*Math.hypot(lt.getX(et),lt.getZ(et)))}return pt.computeVertexNormals(),Oe(pt,Ti,(et,ot)=>.87+ot*.58)});function F(pt,lt,et,ot){u(ft,at,pt,0,lt,et,et,et);for(let Ut=0;Ut<3;Ut++){let gt=2.132+Ut*.109;v(Ut===1?Q:vt,pt,gt*et,lt,(.319+Ut*.071)*et,.074*et,(.319+Ut*.071)*et)}u(Ct,Q,pt,2.491*et,lt,1.018*et,et,1.018*et,ot,.11,ot),u(Ct,vt,pt,2.597*et,lt,et,et,et,ot,.11,ot),d(Q,pt,3.094*et,lt,.186*et,.151*et,.186*et);for(let Ut=0;Ut<9;Ut++){let gt=Ut*2.399,R=.962*Sn(gt),T=.962*ln(gt),G=ot*(R-T)+.09*Math.sin(4*(gt-.11));if(y(Q,pt+R*et,(2.831+G)*et,lt+T*et,.098*et,.047*et,.11*et),Ut%2===0){let B=.31+.232*Math.cos(Ut*6.9);y(at,pt+R*et,(2.31-B*.5+G)*et,lt+T*et,.024*et,(B*.6+.026)*et,.024*et),y(Q,pt+R*et,(2.29-B+G)*et,lt+T*et,.069*et,.135*et,.069*et),x(pt+R*et,(2.29-B+G)*et,lt+T*et,.704*et,Q)}}}if(_={x:H,z:U,s:P},X%5===2){let pt=p("ancient",()=>new yn(1,.17,7,36,5.59));u(pt,"#484268",H,1.48*P,U,P,P,P,.03,-.4,.962),u(pt,"#88ccd4",H,1.48*P,U,.975*P,.975*P,.975*P,.03,-.4,.81),u(pt,at,H,1.48*P,U,1.12*P,1.12*P,1.12*P,.03,-.4,1.53);let lt=p("seed",()=>new Fe(1));u(lt,Q,H,1.58*P,U,.297*P,.557*P,.297*P,0,.62),x(H,1.58*P,U,2.08*P,Q),g(at,H,.293*P,U,.885*P,.598*P,.68*P,.62)}else if(J){let pt=p("curl",()=>Oe(Ki([[.13,0,0],[.47,.46,.05],[.88,1.07,-.07],[.75,1.714,-.267],[.37,2.16,-.228],[.38,2.538,-.144]],[.295,.301,.209,.174,.109,.018],t?6:9,.77,t?5:12),Ti,(et,ot)=>.57+.175*ot));for(let et=0;et<4;et++){let ot=et*Zo*.5+X*.53,Ut=.84+.23*ln(et*1.8+X);u(pt,et%2?"#997aab":"#627e99",H,0,U,P,P*Ut,P,0,ot);for(let gt=0;gt<3;gt++){let R=.737+.154*gt,T=.04-gt*.07,G=.68+.19*gt,B=(.093-gt*.012)*P;y(et%2?"#ffc887":"#aadcca",H+(ln(ot)*R+Sn(ot)*T)*P,P*Ut*G,U+(ln(ot)*T-Sn(ot)*R)*P,B,B,B)}y("#eeb09f",H+(.38*ln(ot)-.15*Sn(ot))*P,2.62*P*Ut,U+(-.15*ln(ot)-.38*Sn(ot))*P,.055*P,.13*P,.055*P)}let lt=p("violet-seed",()=>Oe(Me([[0,.012],[.16,.211],[.59,.363],[.81,.299],[1,.012]],7),Ti,(et,ot)=>.76+.4*ot));x(H,1.951*P,U,2.436*P,"#ee85ab"),u(lt,"#eda3a7",H,1.275*P,U,P,1.135*P,P,0,X),u(lt,"#ffd695",H,1.616*P,U,1.075*P,.521*P,1.075*P,0,X),u(lt,"#ffd695",H,2.597*P,U,.304*P,.328*P,.304*P,0,X)}else if(U<ge(H)&&X%3===0){let pt=p("lens",()=>new yn(1,.077,6,29));for(let lt of[-1,1]){let et=p("fin",()=>Oe(Me([[0,.36,.329],[.577,.435,.341],[1.252,.184,.258],[2,.115,.181],[2.18,0,0]],6),Ti,(ot,Ut)=>.74+.12*Ut));u(et,"#484361",H+.526*lt*P,0,U,P,P,P,0,.07,-lt*.202),u(pt,"#9adaa9",H+.83*lt*P,1.47*P,U,.218*P,.248*P,.195*P,1.57,0,.14)}x(H,1.87*P,U,2.88*P,"#8ffff2"),d("#447486",H,1.87*P,U,.392*P,.39*P,.392*P),d("#a5f2d5",H,1.878*P,U,.281*P,.281*P,.48*P),u(pt,"#d5b48b",H,1.87*P,U,.571*P,.571*P,.571*P,.11,-.21),u(pt,"#95ccc1",H,1.87*P,U,.751*P,.751*P,.751*P,.81,1.34);for(let lt=0;lt<3;lt++)y("#c4e7e4",H,(.57+.286*lt)*P,U,.074*P,.11*P,.074*P)}else F(H,U,P,.14*Math.sin(X+1)),F(H-.839*P,U+.4*P,.48*P,-.172);_=null;for(let pt=0;pt<6;pt++){let lt=pt*2.39;M(H+.553*P*ln(lt),U+.553*P*Sn(lt),(.64+.447*e())*P,J?w:C,5),pt<3&&I(H+.918*P*ln(lt),U+.918*P*Sn(lt),P*.644,Q)}}ti.forEach(([H,U,P],X)=>S(H,U,P,X));for(let H=0;H<20;H++)for(let U of[-1,1]){let P=U*40,X=H*4.65-57;g("#57627f",P,0,X,3.36,3+e()*4,4.71,H,!0),g("#514967",H*4.45-40,0,U>0?33:-60,4.29,3+e()*3,4.2,H,!0)}function b(H,U,P){for(let X=0;X<5;X++){let J=X*2.4,nt=X?.718:0,at=P*(X?.25+e()*.35:1);g(n(["#414966","#555472","#6e627d"]),H+P*nt*ln(J),.24*at,U+P*nt*Sn(J),at,.834*at,at*.86,J,!0),M(H+P*ln(J),U+P*Sn(J),P*(.47+e()*.64),C)}for(let X=0;X<3;X++){let J=(X-1)*P*.376,nt=P*(X===1?1.59:1.15),at=p("spike",()=>new Po(1,1,5));u(at,["#987dab","#9eb6c8","#a38991"][X],H+J,.54*nt,U,nt*.245,nt,nt*.25,0,.39,-J*.7)}}for(let H of Qi)b(...H);for(let H=0;H<(t?3160:5530);H++){let U=e()*76-38,P=e()*88-57;if(Math.abs(P-ge(U))<1.78||Hs(U,P,.02))continue;let X=e();if(X<.11){let J=n(["#ce9e91","#80c0d4","#ffb791","#a786ce"]);for(let nt=0;nt<3;nt++)I(U+e()*.53,P+e()*.37,.39+e()*.41,J)}else if(X<.25)M(U,P,.36+e()*.41,e()<.6?C:w,5);else if(X<.35)for(let J=0;J<3;J++){let nt=e()*.186+.047;g("#6e6383",U+e()*.44,.007,P+e()*.4,nt,.6*nt,nt,e()*6)}else M(U,P,.11+e()*.201,w,3)}for(let H=0;H<204;H++){let U=e()*76-38;if(cn.some(nt=>Math.abs(U-nt)<1.86))continue;let P=H%2?1:-1,X=ge(U)+P*(1.39+e()*.179),J=e()*.363+.088;g("#595677",U,.008,X,J,.762*J,J*.968,e()*4,!0),H%3===0&&M(U,X+P*.3,.85,C),H%6===0&&d("#58909f",U,.014,X-P*.65,.231,.029,.167)}let A=-4.65,L=-4.02;_={x:A,z:L,s:1.4,lab:!0},v(Nn,A,.18,L,2.49,.34,2.21),v(Ee,A,.373,L,2.45,.12,2.188),v("#c1ced4",A,1.27,L,2.21,1.71,2.03),v(Ee,A,1.44,L,2.23,1.511,2.059),v(Nn,A,1.665,L,2.264,.956,2.088),v("#30637e",A,1.698,L,2.282,.707,2.095),v("#6caabb",A,1.913,L,2.287,.19,2.102);for(let H=0;H<12;H++){let U=H*Zo/6;h(Ee,A+2.22*Sn(U),1.69,L+2.055*ln(U),.135,1.15,.107,0,U)}d(Ee,A,2.23,L,2.342,1.317,2.186),v(Ll,A,2.364,L,2.365,.241,2.193),v(Ee,A,2.167,L,2.4,.217,2.239),v(Nn,A,3.437,L,.99,.188,.893),v(Gs,A,3.594,L,.852,.136,.765),d("#5d91ab",A,3.65,L,.674,.319,.61),v(Nn,A-1.031,3.762,L-.13,.048,1.786,.048),d(Gs,A-1.031,4.639,L-.13,.131,.131,.131),h(Ee,A,.82,L+1.973,1.67,2.56,.648,0,0,0,.173),h(Nn,A,.91,L+2.081,1.426,2.055,.636,0,0,0,.158),h("#5d849b",A,.906,L+2.225,1.17,1.81,.389,0,0,0,.128),h(Nn,A,.853,L+2.431,.052,1.674,.04);for(let H of[-1,1])h($o,A+.306*H,1.252,L+2.43,.355,.356,.057,0,0,0,.282);h(Ll,A,2.115,L+2.149,1.893,.311,.947),h(Ee,A,2.1,L+2.645,.928,.092,.045);for(let H=0;H<3;H++)h(H===2?"#8ba2b0":Ee,A,.345-H*.127,L+2.408+H*.245,1.723+.079*H,.194,.411);let D=A+.027;v(Ee,D,2.822,L+1.948,.525,.124,.525,Zo/2),v(Ll,D,2.822,L+2.023,.425,.062,.425,Zo/2),d(Gs,D,2.822,L+2.105,.209,.209,.093),u(p("logo",()=>new yn(.299,.032,6,26)),Ee,D,2.822,L+2.179,1,.44,1,0,0,.388);for(let H of[-1,1])h(Nn,A+1.25*H,1.049,L+1.698,.253,1.98,.213,0,.644*H),h($o,A+1.289*H,1.042,L+1.783,.069,.603,.117,0,.644*H);_=null,h(Nn,ae.x,.614,ae.z,.396,1.226,.375),h(Ee,ae.x,1.098,ae.z,.865,.694,.323,-.29),h(Ix,ae.x,1.132,ae.z+.117,.742,.548,.161,-.29),h($o,ae.x,1.176,ae.z+.218,.231,.24,.044,-.29,0,.785);for(let[H,U,P]of[[-2.09,.426,-3.056],[-1.386,.365,-3.69],[-2.041,1.101,-3.181],[-7.181,.404,-2.224]]){let X=U>1?.72:1;h("#535671",H,U,P,.899*X,.822*X,.825*X,0,-.258),h(Gs,H,U+.254*X,P,.934*X,.186*X,.848*X,0,-.258),h(Ee,H-.091,U-.052,P+.394*X,.416*X,.229*X,.052*X,0,-.258)}for(let H of cn){let U=ge(H);for(let P=0;P<11;P++){let X=U-2.167+.433*P;h(P%2?"#686b81":"#777c90",H,.045,X,3.17,.115,.418,0,0,0,.049);for(let J of[-1,1])if(h($o,H+J*1.276,.108,X,.056,.021,.357),P%4===1&&h("#e6dacc",H+J*.16,.108,X,.362,.021,.069,0,-.539*J),P%5===0){let nt=H+J*1.549;v(Nn,nt,.447,X,.132,.878,.132),v(Ee,nt,.717,X,.168,.49,.168),v(Gs,nt,.94,X,.182,.13,.182)}}for(let P of[-1,1])h("#444061",H+P*1.54,.164,U,.153,.249,4.707),h("#89d2da",H+P*1.54,.678,U,.121,.109,4.473)}let O=5.41,Z=-2.42;v("#353c5a",O,.868,Z,.105,1.736,.105),v(Ee,O,1.727,Z,.15,.182,.15),h("#6d7591",O,1.277,Z,1.5,.55,.17,0,-.25,.09),h("#374661",O-.024,1.307,Z+.053,1.417,.433,.124,0,-.25,.09);for(let H of[-1,1])h(Ee,O-.22,1.342+.075*H,Z+.126,.305,.105,.058,0,-.25,H*.668);h(Ee,O+.032,1.34,Z+.157,.535,.097,.06,0,-.25,.09);for(let H=0;H<=12;H++)for(let U of[-1,1])for(let[P,X]of[[36.36*U,-55+7*H],[-36+H*6,U>0?29.33:-55.33]])v(Nn,P,.293,X,.148,.58,.148),v(Gs,P,.629,X,.129,.107,.129);let W=new tn({roughness:.92});for(let H of s.values()){let{g:U,cast:P,items:X}=H,J=new Map;for(let at of X){let Q=Math.floor(at.x/8)*8+4,vt=Math.floor(at.z/8)*8+4,ft=Q*256+vt;J.has(ft)||J.set(ft,{x:Q,z:vt,r:0,items:[]});let Ct=J.get(ft);Ct.r=Math.max(Ct.r,at.r+6+Math.abs(at.y-1.127)*1.68),Ct.items.push(at)}H.cells=[...J.values()],H.items=null;let nt=H.mesh=new qi(U,W,X.length);nt.instanceMatrix.setUsage(Mr),nt.setColorAt(0,X[0].color),nt.instanceColor.setUsage(Mr),nt.frustumCulled=!1,nt.castShadow=P,nt.receiveShadow=!0,i.add(nt)}let it=new qi(new Un(1,1),new Pe({transparent:!0,map:Cl(),depthWrite:!1,blending:Rs,opacity:.35,fog:!1}),m.length);it.frustumCulled=!1,i.add(it);let q=-100,ut=-100,dt=0,Tt=0,zt=0;return(H,U,P,X,J)=>{if(Math.hypot(H-q,U-ut)<.22&&Math.abs(P-dt)<.015&&X===Tt&&J===zt)return;q=H,ut=U,dt=P,Tt=X,zt=J;let nt=Sn(P),at=ln(P);a.setFromEuler(l.set(-.543,P,0,"YXZ"));let Q=0;for(let vt of m){let{x:ft,y:Ct,z:F,r:pt,color:lt,cluster:et}=vt,ot=(ft-H)*at-(F-U)*nt,Ut=(F-U)*at+(ft-H)*nt;if(Math.abs(ot)>X+pt||Math.abs((Ct-1.127)*.856-Ut*.517)>J+pt)continue;let gt=(et.z-U)*at+(et.x-H)*nt;gt>.24&&Math.abs((et.x-H)*at-(et.z-U)*nt)<1.77*et.s+.42&&gt<6.8*et.s||(o.compose(f.set(ft+nt*pt*.23,Ct+pt*.14,F+at*pt*.23),a,c.set(pt,pt,1)),it.setMatrixAt(Q,o),it.setColorAt(Q++,lt))}it.count=Q,Q&&(it.instanceMatrix.needsUpdate=!0,it.instanceColor.needsUpdate=!0);for(let{mesh:vt,cells:ft,cast:Ct}of s.values()){let F=0;for(let pt of ft){let lt=pt.x-H,et=pt.z-U;if(!(Math.abs(lt*at-et*nt)>X+pt.r+2||Math.abs(lt*nt+et*at)>J*1.94+pt.r*2+2))for(let ot of pt.items){let Ut=ot.x-H,gt=ot.z-U,R=ot.r+(Ct?1.07:.45);if(Math.abs(Ut*at-gt*nt)>X+R||Math.abs((ot.y-1.127)*.856-(Ut*nt+gt*at)*.517)>J+R)continue;let T=ot.cluster;if(T){let G=(T.x-H)*at-(T.z-U)*nt,B=(T.z-U)*at+(T.x-H)*nt;if(T.lab){if(B>.24&&B<5.85&&Math.abs(G)<2.77&&ot.y>.41)continue}else if(B>.24&&Math.abs(G)<1.77*T.s+.42&&B<6.8*T.s)continue}vt.setMatrixAt(F,ot.matrix),vt.setColorAt(F,ot.color),F++}}if(vt.count=F,vt.visible=F>0,!!F)for(let pt of[vt.instanceMatrix,vt.instanceColor])pt.clearUpdateRanges(),pt.addUpdateRange(0,pt.itemSize*F),pt.needsUpdate=!0}}}var nf=["Drift","Comet","Halo bob","Twin orbit","Cinder","Tide","Meteor","Lunar","Breeze","Nova"],sf=["Dawn","Iris","Ember","Fern","Sky","Onyx","Sol","Frost","Dusk","Rose"];function rf(i,t,e,n,s,r){let o="head",a=r?.84:1,c=(p,u,m,x,_,d,h,v=0)=>i.ball(o,p,u*a,m*a,x*a,_*a,d*a,h*a,[0,0,v],14,10),f=(p,u,m,x=1)=>i.tuft(o,p,u.map(_=>_.map(d=>d*a)),m.map(_=>_*a),x,10,10),l=[-1,1];for(let p of l)f(e,[[.31*p,.48,.1],[.49*p,.29,.218],[.515*p,.046,.146],[.481*p,-.094,.139]],[.143,.128,.083,.012]);if([2,3,7].includes(t))for(let p=-4;p<=4;p++){let u=p*.357,m=Math.sin(u),x=-Math.cos(u),_=t===7?.84:t===2?.415:.207;f(p%2?n:e,[[m*.36,.434,x*.33-.078],[m*.514,.187,x*.512-.097],[m*.543,-_*.74,x*.554-.125],[m*.478,-_,x*.485-.163]],[.105,.166,.156,.03],1.21)}if(t===1||t===6){for(let p=-2;p<=2;p++){let u=p*.213,m=1.056-Math.abs(p)*.14;f(p===0?s:n,[[u*.92,.297,.275],[u,.51,.373],[u*1.21,m*.844,.161],[u*1.57+(t===1?.25:0),m,-.187]],[.084,.154,.124,.005],1.5)}if(t===6)for(let p of l)for(let u=0;u<3;u++)f(e,[[p*.254,.39,-.14],[p*.568,.47-u*.139,-.218],[p*.871,.597-u*.207,-.345]],[.13,.176,.006])}else if(t===4){for(let p=0;p<12;p++){let u=p*.5236;c(p%3?n:e,.491*Math.sin(u),.367+.071*Math.cos(u*3),.392*Math.cos(u)-.023,.208,.224,.219)}for(let p=-1;p<=1;p++)c(n,p*.292,.615-p*p*.087,.052,.252,.243,.319);c(s,.318,.574,.367,.118,.11,.105)}else if(t===2||t===3){for(let p=-3;p<=3;p++){let u=p*.15;f(p===-2?s:n,[[u*.7,.57,.127],[u,.429,.459-u*u],[u,.187,.514-u*u],[u-.026,.116-Math.abs(p)*.018,.47-u*u]],[.096,.14,.106,.022])}if(t===3)for(let p of l)c(e,p*.567,.526,-.165,.302,.295,.274),c(n,p*.563,.576,-.135,.279,.27,.277),c(s,p*.671,.659,.083,.093,.056,.044,.39*p)}else{let p=t===8?-1:1;for(let u of l){let m=t===7?.06:t===9?.167:.128;f(n,[[.061*u,.608,.123],[.236*u,.491,.448],[.462*u,.207,.338],[.536*u,m,.286]],[.082,.207,.139,.013],1.2)}if((t===5||t===8)&&(f(n,[[-p*.421,.343,.27],[-p*.169,.594,.378],[p*.199,.357,.506],[p*.562,.062,.292],[p*.715,.164,.201]],[.068,.172,.218,.108,.004]),f(s,[[-p*.314,.487,.379],[0,.559,.558],[p*.318,.296,.599],[p*.507,.164,.435]],[.021,.08,.067,.003])),t===5)for(let u of l)f(e,[[u*.37,.324,.027],[u*.517,.052,-.16],[u*.625,-.223,-.268],[u*.791,-.123,-.321]],[.108,.162,.119,.008]),f(n,[[u*.32,.263,-.089],[u*.489,-.085,-.25],[u*.499,-.431,-.297],[u*.673,-.378,-.392]],[.169,.172,.104,.029]);if(t===8&&(f(n,[[-.263,.519,.088],[.103,.718,.125],[.423,.689,.063],[.547,.831,-.052]],[.106,.147,.079,.003]),f(s,[[.012,.53,.407],[.193,.694,.367],[.387,.695,.309],[.542,.788,.213]],[.101,.079,.044,.004])),t===7&&(c(n,0,.678,-.219,.27,.241,.26),c(s,0,.586,-.26,.293,.071,.265)),t===9){for(let u=-1;u<=1;u++)f(u?n:s,[[0,.496,-.226],[.056,.743,-.345],[u*.167,.782,-.626],[u*.281,.259,-.934],[u*.29,-.299,-.867]],[.139,.193,.228,.17,.011]);c(s,0,.703,-.212,.252,.083,.202)}}}var Dl="#f5ae51",Jo="#413754",Px="#ffecca",of="#81faff";function af(i,t){let{patch:e,ball:n,put:s}=i;if(t(14)||t(15)){let r="hand-1",o=t(15),a=o?1.42:.716;i.module(o?"saber":"shard"),e(r,Jo,0,-.164,.023,.101,.461,.107,.032),n(r,Dl,0,.066,.023,.092,.087,.092),e(r,Dl,0,-.361,.023,.521,.091,.139,.042),e(r,Jo,0,-.412,.023,.268,.161,.174,.029);let c=Me([[-a,.001,.002],[-a*.74,.114,.054],[-a*.17,.157,.072],[0,.104,.056]],4);s(r,c,o?"#8cdfee":"#cfacff",0,-.442,.023),s(r,new Fe(1).scale(.044,a*.409,.024),Px,0,-.442-a*.383,.079),n(r,of,0,-.412,.113,.058,.053,.029)}if(t(16)){i.module("orbitGuard");let r="hand1";for(let[o,a,c]of[[.114,.469,Jo],[.164,.448,Dl],[.183,.391,"#7160ae"],[.223,.286,Jo]])s(r,new vn(a,a,.104,10),c,o,-.091,.105,[0,-.52,1.57]);s(r,new Fe(1).scale(.105,.229,.146),of,.307,-.086,.162,[0,-.52,0])}}function cf(i,t,e,n,s){let r=(m,x)=>oe.smoothstep(t,m,x),o=r(0,.23)-r(.23,.47),a=r(.19,.45)-r(.57,.98),c=r(.21,.63)-r(.66,1),f=r(0,.15)-r(.69,1),l=i==="slash",p=i==="thrust",u=l?-1.08*o+.98*c:-.43*o+.51*a;n.hip.position.z=oe.lerp(n.hip.position.z,(p?.49:.297)*a-.126*o,s),e("chest",.04+.27*a-.1*o,u,l?-.264*o+.168*a:0),e("head",-.183,-u*.76,.05*f),e("arm1",-.39*f,0,.19+.24*f),e("elbow1",-.34-f*1.316,-.24*f,-.12),e("hand1",0,.61*f,-.49*f),l?(e("arm-1",-.18-2.012*o-1.269*a-.489*c,.47*c,-.21-.698*o+.265*c),e("elbow-1",-.33-.477*o+.246*a,.312*c,0),e("hand-1",-.503*o+.36*c,.1,0)):(e("arm-1",.311*o-1.493*a,-.208*a,-.222-.246*o),e("elbow-1",-.36-1.171*o+.258*a,.153,0),e("hand-1",p?-.17*a:i==="scan"?1.22*a:0,.04,0)),e("thigh-1",-.056-.584*a,0,-.14),e("shin-1",.094+.49*a),e("thigh1",.22*a,0,.168),e("shin1",.075+.18*o)}var Ul={slash:new wi(2.762,2.962,36,1,.527,2.087),thrust:new Fe(1),scan:new wi(.447,.522,28),punch:new wi(.387,.479,16)},lf=[];for(let i=0;i<Ul.slash.attributes.position.count;i++){let t=i%37/36;lf.push(.38,.9,1,.04+.96*(1-t)**1.56)}Ul.slash.setAttribute("color",new Yt(lf,4));function hf(i,t,e){let n=i.mode;if(!(t==="attack"&&e>.15&&e<.855)){i.trace&&(i.trace.visible=!1);return}if(!i.trace){let c=new Pe({color:n==="punch"?"#ffeac0":n==="thrust"?"#ebc1ff":"#9fffff",vertexColors:n==="slash",transparent:!0,depthWrite:!1,side:je,blending:Rs});i.trace=new ne(Ul[n],c),(n==="slash"?i.group:i.bones["hand-1"]).add(i.trace)}let r=i.trace,o=(e-.15)/.705,a=Math.sin(o*Math.PI);if(r.visible=!0,r.material.opacity=.65*a,n==="slash")r.position.set(0,3.26-.641*o,.03),r.rotation.set(1.571,.42,1.15-2.36*o),r.scale.setScalar(.727+.363*a);else if(n==="thrust")r.position.set(0,-.95-o*.878,.034),r.rotation.x=1.57,r.scale.set(.116*a,.099*a,1.26*a);else{let c=n==="scan";r.position.set(0,c?0:-.283-o*.721,c?.46+o*.591:.03),r.rotation.x=c?.12:1.57,r.scale.setScalar(.27+o*1.798)}}var Ai=["Headgear","Overhead-Gear","Facegear","Neckgear","Bodygear","Mainhand-Gear","Offhand-Gear","Leggear","Footgear","Handgear","Wristgear","Auragear"],Ws=["Beginner","Vanguard"],Ci=(i,t)=>i===5||i===6?!t:i>=14?!!t:!0,Ko=i=>i.gear.includes(14)?"thrust":i.gear.includes(15)?"slash":i.gear.includes(5)?"scan":"punch",jo=[3,4,5,6,7,8,9,10],Lx=[["Orbit Shell","\u0E2B\u0E21\u0E27\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E0A\u0E31\u0E49\u0E19\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E01\u0E32\u0E28","def",2],["Halo Relay","\u0E40\u0E2A\u0E32\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E27\u0E07\u0E42\u0E04\u0E08\u0E23","pulse",4],["Echo Visor","\u0E41\u0E27\u0E48\u0E19\u0E27\u0E34\u0E40\u0E04\u0E23\u0E32\u0E30\u0E2B\u0E4C\u0E41\u0E23\u0E48","atk",2],["Thermal Collar","\u0E1B\u0E01\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E1B\u0E23\u0E31\u0E1A\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34","def",1],["Pioneer Vest","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E41\u0E23\u0E48","def",2],["Pulse Reader","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E2A\u0E41\u0E01\u0E19\u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E23\u0E48","pulse",3],["Prism Cell","\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E01\u0E1C\u0E25\u0E36\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19","heal",3],["Drift Cargo","\u0E01\u0E32\u0E07\u0E40\u0E01\u0E07\u0E40\u0E2A\u0E23\u0E34\u0E21\u0E40\u0E01\u0E23\u0E32\u0E30\u0E40\u0E02\u0E48\u0E32","def",1],["Trek Boots","\u0E23\u0E2D\u0E07\u0E40\u0E17\u0E49\u0E32\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1C\u0E34\u0E27\u0E14\u0E32\u0E27","speed",5],["Link Gloves","\u0E16\u0E38\u0E07\u0E21\u0E37\u0E2D\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C","atk",2],["Field Band","\u0E2A\u0E32\u0E22\u0E23\u0E31\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E37\u0E2D\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","heal",2],["Aether Ring","\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E08\u0E32\u0E01 Elite","atk",6],["Rare Earth Stone","\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E27\u0E34\u0E08\u0E31\u0E22","",0],["Elite Core","\u0E41\u0E01\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15 Elite","",0],["Shard Knife","\u0E21\u0E35\u0E14\u0E1C\u0E25\u0E36\u0E01\u0E02\u0E19\u0E32\u0E14\u0E2A\u0E31\u0E49\u0E19\u0E08\u0E32\u0E01 Luma Fields \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E41\u0E17\u0E07","atk",5],["Dusk Saber","\u0E14\u0E32\u0E1A\u0E41\u0E2A\u0E07\u0E08\u0E32\u0E01\u0E41\u0E23\u0E48\u0E21\u0E48\u0E27\u0E07\u0E02\u0E2D\u0E07 Violet Reach \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1F\u0E31\u0E19\u0E42\u0E04\u0E49\u0E07","atk",7],["Orbit Guard","\u0E42\u0E25\u0E48\u0E2A\u0E19\u0E32\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E02\u0E2D\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E41\u0E19\u0E27\u0E2B\u0E19\u0E49\u0E32 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19","def",3]].map(([i,t,e,n],s)=>({id:s,name:i,description:t,stat:e,value:n,slot:Ai[s>=14?s===16?6:5:s]??null})),Qo={atk:"ATK",def:"DEF",speed:"SPD %",pulse:"Pulse",heal:"Regen"},Dx=[{id:0,name:"Star Punch",base:8,growth:5,scaling:3,cooldown:.64,stat:"atk",max_rank:10},{id:1,name:"Nova Pulse",base:25,growth:12,scaling:3,cooldown:5,stat:"pulse",max_rank:10},{id:2,name:"Regen",base:20,growth:10,scaling:0,cooldown:12,stat:"heal",max_rank:10}],Ux=[{id:0,name:"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E2A\u0E33\u0E23\u0E27\u0E08",objective:"\u0E40\u0E01\u0E47\u0E1A Rare Earth Stone",goal:3,xp:80,field:"stone"},{id:1,name:"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E0A\u0E35\u0E27\u0E20\u0E32\u0E1E",objective:"\u0E01\u0E33\u0E08\u0E31\u0E14\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E15\u0E48\u0E32\u0E07\u0E14\u0E32\u0E27",goal:5,xp:65,field:"kills"},{id:2,name:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34",objective:"\u0E40\u0E01\u0E47\u0E1A Elite Core",goal:1,xp:120,field:"cores"}],Nx=[{id:0,name:"Aurora Basin",terrain:"\u0E17\u0E35\u0E48\u0E23\u0E32\u0E1A\u0E2A\u0E1B\u0E2D\u0E23\u0E4C",level:1},{id:1,name:"Luma Fields",terrain:"\u0E17\u0E38\u0E48\u0E07\u0E1C\u0E25\u0E36\u0E01",level:3},{id:2,name:"Violet Reach",terrain:"\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E2A\u0E35\u0E21\u0E48\u0E27\u0E07",level:6}],Fx=[["Velora",0,1,44,7,23],["Nimbi",0,1,50,8,25],["Fenn",0,2,62,9,30],["Clove",0,2,70,10,32],["Myla",1,1,48,9,30],["Aster",1,3,80,12,38],["Rook",1,4,104,14,50],["Orbis",1,4,93,13,47],["Tauri",2,6,158,18,66],["Vesper",2,6,145,19,70],["Mirra",2,7,172,20,80],["Koru",2,8,210,22,96]],Ox=Fx.flatMap(([i,t,e,n,s,r],o)=>[0,1].map(a=>({id:o*2+a,name:i,zone:t,species:o,elite:a,level:e+a*3,hp:Math.round(n*(a?2.35:1)),attack:Math.round(s*(a?1.55:1)),xp:r*(a?3:1),respawn:a?29:11,drop_id:a?13:null}))),Ot={items:Lx,skills:Dx,monsters:Ox,quests:Ux,zones:Nx};function uf(i){if(i)for(let t of Object.keys(Ot))Ot[t].splice(0,Ot[t].length,...i[t])}function Ei(i,t,e=Ot){return i.gear.reduce((n,s)=>n+(e.items[s]?.stat===t?e.items[s].value:0),0)}function ii(i,t,e=Ot){let n=e.skills[t];return n.base+n.growth*i.ranks[t]+n.scaling*i.lv+Ei(i,n.stat,e)}function ff(i,t=Ot){return{atk:ii(i,0,t),def:Ei(i,"def",t),speed:100+Ei(i,"speed",t)}}var es=new Map;function Nl(i,t="smile",e=0){let n=i+t+e;if(es.has(n))return es.get(n);let s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.scale(.5,.5);let[o,a,c,f,l,p]=[[1,1,0,"#9f5438",36,0],[1.1,1.12,-.09,"#7367bb",23,1],[1.07,.73,-.16,"#de6636",44,2],[.87,1.07,.18,"#379581",27,3],[1.06,.94,.12,"#448bd7",30,4],[.88,.81,0,"#514162",41,5],[.96,1.11,-.03,"#daa443",22,3],[1.09,.85,-.19,"#67bdca",27,2],[.89,.95,.12,"#82479c",33,1],[1.03,1.09,.05,"#cc527a",23,4]][e],u=(v,y,g,M,w,C=0)=>{r.fillStyle=w,r.beginPath(),r.ellipse(v,y,g,M,C,0,Math.PI*2),r.fill()},m=(v,y,g)=>{r.lineCap=r.lineJoin="round",r.lineWidth=g,r.strokeStyle=y,r.stroke(new Path2D(v))},x=(v,y,g,M)=>{let w=r.createRadialGradient(v,y,1,v,y,g);w.addColorStop(0,M),w.addColorStop(1,"#fd785400"),u(v,y,g,g,w)};r.fillStyle=i,r.fillRect(0,0,1024,1024),r.fillStyle="white",r.fillRect(0,0,60,40);let _=t==="blink"||t==="down",d=t==="focus";for(let v of[-1,1]){r.save(),r.translate(512,596),r.scale(v*1.055,1.118),x(176,102,106,"#fc7169a1"),x(126,-25,118,"#b85d4e60");let y="#3b232d";if(r.save(),r.translate(123,0),r.rotate(c),r.scale(o,a),r.translate(-123,0),_)m("M 60 11 Q 125 49 189 3",y,14);else{u(129,4,77,88,"#d17e604d"),u(129,-3,76,86,y,.06),u(127,4,77,82,"#fff8e9",.06),u(121,1,57,77,"#2a2232");let g=r.createLinearGradient(0,-34,0,76);g.addColorStop(0,"#392637"),g.addColorStop(.68,f),g.addColorStop(1,"#ffc66e"),u(121,3,50,70,g),u(119,-10,39,62,"#271d2c"),u(119-v*19,-41,17,19,"white"),u(119+v*19,20,7,8,"#fff7ef"),u(123,60,12,5,"#ffd898"),m("M 61 -43 Q 108 -120 186 -67 Q 197 -59 207 -66",y,11)}if(r.restore(),(e===1||e===7||e===9)&&m("M180 -50l28 -26 M190 -26l28 -11",y,10),(e===4||e===9)&&u(163,118,42,16,"#f77a77a1"),(e===5||e===8)&&u(183,98,9,9,y),r.save(),r.translate(127,-143),r.rotate(c*1.8),r.translate(-127,143),m(d?"M 55 -115 Q 136 -148 190 -161":"M 60 -159 Q 125 -191 186 -163","#472938",l),r.restore(),[0,3,6].includes(e))for(let[g,M,w]of[[152,112,6],[186,103,7],[207,125,5]])u(g,M,w,w,"#b45e45");r.restore()}x(512,701,51,"#f3745880"),t==="down"?m("M 463 808 Q 512 780 561 808","#803d3b",12):(p===3?(u(512,799,53,34,"#73363d"),u(512,812,34,14,"#fa8d80")):m(["M440 779 Q510 836 582 772","M475 782 Q512 816 549 782","M454 792 Q535 810 579 762","","M464 777 Q492 812 512 785 Q534 810 560 777","M469 789 L555 789"][p],"#713736",13),m("M 490 824 Q 510 832 531 824","#ffad89",6));let h=new Si(s);if(h.colorSpace=Ie,h.anisotropy=4,es.size>=28){let v=es.keys().next().value;es.get(v).dispose(),es.delete(v)}return es.set(n,h),h}var qs=[["#f3deca","#8c749d","#e87850","#ffbf48"],["#58c5db","#33749b","#abedea","#ff916c"],["#9c83e7","#635290","#d8c0ff","#ffd97e"],["#f6bc4e","#cc7138","#ffe199","#6cdbdf"]],is=["#ffb384","#b97453","#754337","#ffd2ac"],Ol=[["#35243f","#543465","#ac71ce"],["#222741","#353958","#534c77"],["#b16836","#f69649","#ffd073"]],ta="#bbb0bc",fe="#443553",si="#745885",Fl="#352946",qe="#fff1d8";var be="#70ecfa",df=Math.PI/180,ze=[-1,1];function Bx(){let i=[],t={};function e(o,a,c=0,f=0,l=0){let p=new gr;return p.name=o,p.position.set(c,f,l),p.userData.index=i.length,i.push(p),t[o]=p,a&&a.add(p),p}let n=e("root"),s=e("hip",n,0,2.5),r=e("chest",s,0,.16);e("head",r,0,1.97,.015);for(let o of ze){let a=e("arm"+o,r,.484*o,1.115);a.rotation.z=o*28*df;let c=e("elbow"+o,a,0,-.735),f=e("hand"+o,c,0,-.63);e("grip"+o,f,0,-.169,0),e("socket"+o,f,0,-.17,.09);let l=e("thigh"+o,s,o*.257,0),p=e("shin"+o,l,0,-1.138);e("foot"+o,p,0,-1.06)}return n.updateMatrixWorld(!0),{bones:i,byName:t,root:n}}function zx(i,t){let e=[],n=[],s=[],r=[],o=[],a=[],c=[],f={},l="base",p=v=>l=v;function u(v,y,g,M=0,w=0,C=0,I=null,S=null,b=1){let A=i.byName[v],L=e.length/3,D=f[l]??(f[l]={start:o.length,count:0});g&&Oe(y,g,b),I&&y.applyMatrix4(new qt().makeRotationFromEuler(new Xe(...I,"YXZ"))),y.translate(M,w,C),l==="sleeves"&&y.scale(.802,1,.825),l==="gloves"&&y.scale(.923,.966,.923);let O=y.attributes.position.array.slice();y.applyMatrix4(A.matrixWorld);let Z=y.attributes;for(let W=0;W<Z.position.count;W++){let it=S?S[1](O[W*3+1]):0;a.push(A.userData.index,it?i.byName[S[0]].userData.index:0,0,0),c.push(1-it,it,0,0),g?s.push(.028,.98):s.push(Z.uv.getX(W),Z.uv.getY(W)),y.index||o.push(L+W)}if(y.index)for(let W of y.index.array)o.push(L+W);if(D.count=o.length-D.start,e.push(...Z.position.array),n.push(...Z.normal.array),g)r.push(...Z.color.array);else for(let W of y.userData.ao)r.push(W,W,W);y.dispose()}let m=(v,y,g,M,w,C,I,S,b,A=12,L=8)=>u(v,en(C,I,S,t?Math.max(5,Math.round(A*.46)):A,t?Math.max(3,Math.round(L*.44)):L),y,g,M,w,b),x=(v,y,g,M=1,w=16,C=null)=>u(v,Me(g,t?Math.max(6,Math.round(w*.5)):w,M),y,0,0,0,null,C),_=(v,y,g,M,w,C,I,S,b,A)=>u(v,Le(C,I,S,t?0:b),y,g,M,w,A),d=(v,y,g,M,w=1,C=9,I=8,S)=>u(v,Ki(g,M,t?Math.max(4,C>>1):C,w,t?0:I,S),y);function h(){let v=[[0,4.64,0,.514],[0,3.882,0,.358],[0,3.23,0,.343],[0,3.335,-.467,.379],[0,2.66,0,.333],[0,2.304,0,.289]];for(let g of ze)v.push([.257*g,4.996,.494,.224],[.532*g,4.51,0,.116],[.406*g,2.571,.218,.143],[.493*g,3.762,0,.204],[.257*g,2.108,.014,.232],[.257*g,1.786,0,.209],[.257*g,.604,0,.2],[.257*g,.21,.16,.225]);for(let g=0;g<e.length;g+=3){let M=1;for(let[w,C,I,S]of v){let b=C-e[g+1];if(Math.abs(b)>S+.46)continue;let A=w-e[g],L=I-e[g+2],D=A*n[g]+b*n[g+1]+L*n[g+2];if(D<=0)continue;let O=Math.sqrt(A*A+b*b+L*L),Z=Math.max(0,1-(O-S)/.46);M*=1-.39*Math.min(1,S*S/(O*O))*D/O*Z}M=Math.max(.54,M),r[g]*=M,r[g+1]*=M,r[g+2]*=Math.sqrt(M)*.36+M*.64}let y=new pe;for(let[g,M,w]of[["position",e,3],["normal",n,3],["color",r,3],["uv",s,2],["skinWeight",c,4]])y.setAttribute(g,new Yt(M,w));return y.setAttribute("skinIndex",new Fs(a,4)),y.setIndex(o),y.userData.modules=f,y}return{lite:t,module:p,put:u,ball:m,band:x,patch:_,tuft:d,finish:h}}function kx(i,t){let{module:e,ball:n,put:s,lite:r}=i,o="head";e("head"),s(o,Me([[-.522,0,0,.093,.66],[-.51,.117,.158,.095,.8],[-.474,.254,.294,.068,.97],[-.402,.379,.392,.034,1],[-.288,.493,.463,.012],[-.19,.525,.495,.001],[-.036,.539,.505],[.107,.534,.5,0,.97],[.21,.516,.48,0,.78],[.338,.45,.42,0,.65],[.47,.28,.27],[.51,0,0]],r?18:44,.96,!0),null),n(o,t,0,-.181,.486,.065,.055,.058,null,14,9);for(let a of ze)n(o,t,.532*a,-.145,-.022,.128,.16,.098,[0,.42*a,.1*a],14,10),n(o,"#dd8467",.558*a,-.147,.057,.068,.087,.018,[0,.55*a,0]),r||n(o,t,.537*a,-.174,.069,.036,.053,.02)}function Vx(i,[t,e,n],s,r,o){let{module:a,ball:c,band:f,tuft:l,lite:p,patch:u,put:m}=i,x="head";if(a("hair"),c(x,t,0,.041,-.2,.601,.525,.462,null,22,12),c(x,e,0,.33,-.112,.6,.375,.559,null,20,12),o)rf(i,o,t,e,n,r(0));else{let _=(d,h,v,y=1)=>l(x,d,h,v,y,11,11);for(let d=-3;d<=3;d++){let h=d*.414,v=Math.sin(h),y=-Math.cos(h);_(d%2?e:t,[[v*.31,.531,y*.33-.127],[v*.513,.366,y*.473-.107],[v*.582,.107,y*.571-.101],[v*.497-.03,-.266,y*.496-.14]],[.068,.177,.162,.031],1.06),p||_(e,[[v*.19,.56,y*.28-.1],[v*.456,.515,y*.43-.146],[v*.564,.265,y*.568-.129],[v*.583,.067,y*.605-.125]],[.084,.161,.16,.034],1.06)}for(let d of ze)_(t,[[d*.33,.38,.187],[d*.495,.242,.224],[d*.512,.033,.164],[d*.474,-.101,.157]],[.05,.106,.082,.009],1.3),_(e,[[d*.243,.527,.162],[d*.491,.418,.17],[d*.613,.176,.093],[d*.773,.102,-.015]],[.134,.164,.101,.024],1.32),_(e,[[d*.393,.51,.102],[d*.551,.36,-.107],[d*.648,.183,-.204],[d*.732,.023,-.281]],[.111,.182,.141,.03]);_(e,[[.422,.262,.232],[.371,.583,.132],[.054,.711,.016],[-.226,.779,-.075],[-.271,.927,-.202]],[.051,.189,.185,.094,.007],1.93),_(e,[[.363,.39,.167],[.082,.578,.271],[-.308,.501,.274],[-.624,.588,.132],[-.687,.72,.045]],[.14,.202,.199,.093,.004],1.16),_(t,[[.362,.44,.314],[.014,.346,.376],[-.291,.274,.352],[-.557,.15,.214]],[.054,.124,.12,.019],1.1),_(e,[[.351,.31,.255],[.292,.519,.347],[-.031,.464,.45],[-.374,.342,.382],[-.592,.505,.224]],[.069,.144,.182,.133,.007],1.01),_(n,[[.314,.43,.301],[.229,.492,.451],[-.024,.371,.577],[-.29,.279,.535],[-.478,.36,.467]],[.04,.078,.116,.077,.003],1.023),p||(_(e,[[.338,.487,.196],[.128,.62,.297],[-.165,.565,.414],[-.412,.529,.376],[-.566,.674,.206]],[.084,.131,.123,.104,.005],1.04),_(t,[[.362,.409,.37],[.195,.572,.421],[-.015,.561,.525],[-.294,.456,.54]],[.002,.023,.027,.002]),_(n,[[.286,.499,.433],[.13,.453,.581],[-.095,.35,.625],[-.294,.299,.542]],[.001,.016,.017,.001]))}a("receiver");for(let _ of ze)u(x,be,_*.545,.028,.16,.084,.047,.205,.023,[.283,.2*_,0]),c(x,fe,_*.602,-.129,.078,.08,.098,.122),u(x,qe,_*.627,-.122,.135,.133,.127,.218,.049,[0,-.29*_,0]),u(x,be,_*.679,-.118,.151,.055,.044,.16,.019,[0,-.29*_,0]);if(r(0)){a("helmet"),f(x,qe,[[-.562,.44,.514],[-.526,.67,.72],[-.4,.721,.756],[-.381,.61,.62]],1,24),u(x,fe,0,-.464,.729,.39,.159,.081,.03),u(x,be,0,-.446,.771,.27,.052,.022,.009);for(let _ of ze)c(x,s,.741*_,.024,0,.144,.302,.284),c(x,fe,.82*_,.027,0,.114,.243,.245),c(x,qe,.87*_,.028,0,.098,.184,.183)}if(r(1)&&(a("overhead"),m(x,new yn(.436,.03,5,22),s,0,1.144,0,[1.57,0,.16]),u(x,be,0,1.144,.443,.119,.119,.048,.019,[0,0,.785])),r(2)){a("visor"),l(x,be,[[-.526,.096,.187],[-.389,.099,.473],[0,.106,.574],[.389,.099,.473],[.526,.096,.187]],[.026,.016,.019,.016,.026]);for(let _ of ze)u(x,ta,_*.512,.047,.219,.091,.153,.223,.041,[.08,.184*_,0])}}function Hx(i,t,[e,n,s,r],o){let{module:a,band:c,ball:f,patch:l,tuft:p,lite:u}=i,m="chest";a("body"),c(m,t,[[1.03,.18],[1.191,.148,.15,0,.67],[1.456,.144,.145,0,.6],[1.59,.159]]),c(m,fe,[[0,.4,.235],[.355,.367,.24],[.92,.436,.249],[1.123,.445,.22],[1.226,.178,.185]],.83),a("jacket");let x=o(4);if(c(m,x?e:si,[[.098,.42,.276,0,.63],[.166,.489,.31,0,.85],[.29,.492,.316],[.58,.463,.32],[.938,.493,.324],[1.095,.52,.297],[1.177,.459,.27,0,.84],[1.24,.275,.235,0,.65],[1.25,.143,.139]],.77,20),c(m,x?n:fe,[[.068,.414,.261],[.099,.478,.31],[.196,.509,.331],[.234,.495,.326]],.76),l(m,fe,0,.688,.271,.384,1.099,.159,.061),l(m,be,0,.724,.355,.051,.189,.02,.008),c(m,fe,[[1.114,.278,.257],[1.181,.241,.225],[1.357,.239,.216],[1.391,.168,.155]],1,16),o(3)){a("collar"),c(m,s,[[1.117,.38,.268,-.058],[1.258,.404,.281,-.071],[1.382,.459,.265,-.117],[1.409,.377,.174,-.133]],1,18);for(let _ of ze)l(m,s,_*.321,1.238,.151,.126,.408,.365,.059,[-.485,_*.33,-_*.408]),l(m,s,_*.221,1.072,.251,.097,.313,.21,.045,[-.264,_*.403,-_*.53])}if(x){a("harness");for(let _ of ze)p(m,fe,[[_*.327,.151,.282],[_*.332,.518,.307],[_*.383,.894,.276],[_*.379,1.127,.216],[_*.364,1.233,-.053],[_*.418,1.11,-.27]],[.061,.081,.084,.082,.085,.073],.524,8,12,[0,0,1]),l(m,ta,_*.37,.929,.327,.173,.168,.084,.028,[0,_*.331,0]),l(m,Fl,_*.389,.931,.369,.103,.086,.034,.01,[0,_*.331,0]),l(m,n,_*.298,.462,.333,.195,.231,.093,.032,[0,_*.259,0]),l(m,r,_*.302,.511,.383,.082,.109,.042,.016,[0,_*.259,.36*_]),u||l(m,ta,_*.309,.306,.354,.16,.042,.052,.015,[0,_*.24,0]);l(m,si,0,.928,.343,.521,.302,.133,.047),l(m,qe,0,.949,.406,.467,.233,.103,.042),l(m,be,0,.96,.461,.339,.079,.028,.013)}a("belt"),c("hip",fe,[[.08,.416,.231],[.227,.422,.266],[.413,.408,.26],[.583,.368,.237]],.81,16,["chest",_=>oe.smoothstep(_,.1,.5)]),c("hip",Fl,[[.009,.443,.267],[.04,.497,.321],[.214,.484,.313],[.248,.469,.288]],.68),l("hip",ta,0,.127,.336,.29,.179,.085,.032),l("hip",be,0,.125,.384,.171,.058,.028,.012),l("hip",si,-.465,-.024,.211,.267,.369,.223,.059,[0,-.543,-.132]),l("hip",qe,-.493,.064,.293,.264,.157,.122,.043,[0,-.543,-.132]),l("hip",r,-.515,-.017,.341,.101,.168,.081,.022,[0,-.543,-.132]);for(let _ of[.342,.474]){l("hip",be,_,-.029,.43-_*.42,.099,.417,.121,.044);for(let d of[-.19,.064,.16])l("hip",d===.16?qe:fe,_,d,.43-_*.42,.12,.073,.139,.026)}if(x){a("fieldPack"),l(m,fe,0,.707,-.366,.919,1.109,.437,.138),l(m,si,0,.714,-.461,.877,1.049,.414,.138),l(m,qe,0,.832,-.572,.822,.779,.304,.111),l(m,r,0,.467,-.716,.216,.195,.082,.031),l(m,fe,0,.445,-.757,.119,.041,.016,.007),l(m,si,0,1.028,-.705,.747,.255,.089,.032),p(m,be,[[-.209,.997,-.758],[0,1.067,-.758],[.209,.997,-.758]],[.022,.026,.022],1,6,7),u||p(m,r,[[-.164,1.2,-.47],[-.164,1.348,-.48],[.165,1.348,-.48],[.165,1.2,-.47]],[.04,.051,.051,.04]);for(let _ of ze)l(m,fe,_*.463,.54,-.441,.251,.543,.336,.108),l(m,qe,_*.463,.463,-.442,.262,.311,.348,.102),l(m,be,_*.463,.683,-.447,.263,.052,.342,.019),l(m,r,_*.429,1.026,-.482,.124,.201,.219,.039)}}function Gx(i,t,[e,n,s,r],o,a){let{module:c,band:f,ball:l,patch:p,lite:u}=i;c("sleeves");for(let m of ze){let x="arm"+m,_="elbow"+m;f(x,e,[[-.817,.123,.124,0,.72],[-.742,.168,.185],[-.601,.194,.214],[-.285,.217,.23],[-.09,.232,.235],[.024,.214,.216],[.13,.146,.168],[.176,.02,.022]],1,14,[_,d=>oe.smoothstep(-d,.606,.856)]),f(x,n,[[-.392,.224,.242],[-.102,.252,.251],[.022,.229,.232],[.155,.14,.148],[.19,.001,.001]],1,14),l(x,s,.243*m,-.192,.01,.029,.096,.096),p(x,r,.266*m,-.188,.01,.024,.024,.276,.01,[.27,0,0]),f(_,e,[[-.487,.128,.131,0,.68],[-.431,.171,.169],[-.268,.193,.19],[-.111,.18,.185],[.004,.168,.172],[.112,.134,.143,0,.7]],1,14,[x,d=>oe.smoothstep(d,-.11,.125)]),f(_,r,[[-.585,.141],[-.567,.171],[-.418,.187],[-.389,.169]],1,14),f(_,fe,[[-.678,.112],[-.632,.142],[-.556,.156]],1,12),m===-1&&o(10)&&(p(_,fe,-.115,-.51,.089,.115,.17,.209,.043,[0,.48,0]),p(_,be,-.17,-.51,.12,.036,.104,.144,.017,[0,.48,0]))}c("gloves");for(let m of ze){let x="hand"+m,_=o(9)?fe:t;l(x,_,0,-.108,0,.122,.194,.141),l(x,_,.077*m,-.107,0,.068,.131,.119),o(9)&&p(x,r,m*.133,-.098,0,.033,.111,.141,.014),l(x,_,-.074*m,-.128,.119,.064,.109,.057,[-.37,.09,-.32*m]);let d="grip"+m;if(u)l(d,_,-.012*m,-.085,-.008,.097,.114,.123);else for(let h=0;h<4;h++)l(d,_,-.02*m,-.07-(h===0?0:.019),-.097+h*.061,.068,.095+(h===1?.026:0),.037,[.049,.04,-.38*m],8,6)}c("trousers"),f("hip",a,[[-.194,.399,.16],[-.144,.487,.24],[-.082,.496,.26],[.041,.49,.274],[.158,.444,.267]],.72),u||p("hip",a,.04,-.064,.26,.022,.143,.019,.009);for(let m of ze){let x="thigh"+m,_="shin"+m;f(x,a,[[-1.233,.124,.114,0,.75],[-1.141,.14,.132],[-1.053,.176,.179],[-.658,.204,.21],[-.478,.193,.205],[-.167,.224,.249],[.052,.207,.232]],1,14,[_,d=>oe.smoothstep(-d,.994,1.265)]),f(_,a,[[-.829,.134],[-.627,.168],[-.486,.216],[-.25,.185],[-.088,.165],[.004,.15],[.088,.113]],1,14,[x,d=>oe.smoothstep(d,-.133,.135)]),o(7)&&(f(_,fe,[[-.099,.184,.173],[.042,.174,.179]],1,12),p(_,r,0,-.046,.17,.289,.333,.112,.053),p(_,qe,0,-.04,.211,.272,.321,.127,.062),p(_,be,0,-.034,.276,.036,.142,.022,.01)),l(_,a,0,0,-.012,.144,.146,.14,null,10,6),f(x,a,[[-.886,.179,.19,0,.78],[-.708,.218,.224],[-.267,.248,.27],[-.099,.249,.27],[.049,.213,.24]],.82,16),o(7)&&(p(x,fe,m*.21,-.427,.043,.137,.34,.32,.047,[0,-.24*m,0]),p(x,n,m*.243,-.334,.05,.117,.131,.327,.026,[0,-.24*m,0]),p(x,r,m*.291,-.397,.094,.047,.086,.058,.015,[0,-.24*m,0]))}c("boots");for(let m of ze){let x="foot"+m,_="shin"+m;f(_,fe,[[-1.105,.136],[-.631,.163],[-.567,.168]],1,12,[x,h=>oe.smoothstep(-h,.702,1.08)]),f(_,r,[[-.667,.189],[-.597,.21],[-.563,.217]],1,16);let d=[_,h=>oe.smoothstep(h,.073,.378)];if(f(x,qe,[[-.134,.159,.237,.039],[.071,.169,.19],[.233,.194,.199],[.391,.178,.184],[.398,.126,.127]],.9,16,d),f(x,o(8)?"#d45e40":fe,[[-.302,0,0,.137,.66],[-.302,.17,.348,.137,.7],[-.268,.223,.403,.137],[-.182,.225,.407,.139]],.74),f(x,o(8)?"#ee8056":si,[[-.228,.222,.409,.14],[-.182,.235,.423,.14],[-.103,.228,.411,.139]],.74),f(x,o(8)?qe:si,[[-.134,.222,.361,.1],[-.031,.214,.354,.1],[.035,.202,.334,.092],[.086,.193,.276,.075],[.184,.18,.197,.012]],.78),l(x,o(8)?qe:si,0,-.044,.346,.229,.138,.204),!!o(8)){p(x,be,m*.219,-.019,.127,.042,.058,.196,.02),f(x,n,[[.222,.191,.201],[.303,.209,.217],[.355,.205,.207]],.85,16,d),i.put(x,Le(.075,.112,.177,u?0:.024),r,m*.191,.277,.036,null,d),i.put(x,Le(.104,.374,.054,u?0:.022),fe,0,.198,-.185,null,d);for(let h=0;h<(u?1:2);h++)p(x,r,0,.132-h*.064,.243+h*.072,.304,.079,.126,.022,[.48,0,0])}}}function Wx(i,t,e){let{patch:n,ball:s,put:r,module:o,lite:a}=i;if(t(5)){o("reader");let c="hand-1";n(c,fe,0,-.136,.139,.129,.34,.184,.036,[.3,0,0]),n(c,e,0,.008,.262,.342,.247,.201,.087),n(c,qe,0,.006,.345,.428,.289,.189,.075),n(c,Fl,0,.01,.434,.336,.207,.04,.02),s(c,be,0,.011,.456,.076,.078,.011,null,12,6),s(c,"#29788a",0,.011,.463,.051,.052,.01,null,10,6),a||s(c,be,0,.011,.47,.017,.017,.008),n(c,e,0,-.263,.1,.14,.09,.16,.032)}if(t(6)){o("sample");let c="hand1",f=(l,p,u,m)=>r(c,new vn(p,p,u,a?7:14),m,.032,l,.246,[-.21,0,0]);f(-.051,.146,.413,"#7fb8e2");for(let l of[-.243,.137])f(l,.172,.094,fe),f(l+.019,.175,.048,qe);for(let l of[-1,0,1])r(c,new Fe(1).scale(.053,l?.095:.141,.038),l?"#b699ff":be,.032+l*.072,-.046+l*l*-.033,.383,[0,0,-l*.27]);n(c,e,.114,.141,.383,.062,.108,.07,.026)}}function Xx(i,t){let e=i.bones,n=[],s=(r,o,a,c,f,l,p)=>{let u=new ne(o,new tn({color:a,transparent:!0,opacity:p,roughness:.29,depthWrite:!1}));return u.position.set(c,f,l),r.add(u),n.push(u),u};if(t(0)&&s(e.head,en(.937,1.014,.911,22,16),"#b4eefe",0,.111,-.014,.235),t(2)&&s(e.head,en(.561,.167,.254,18,8),"#45e0ff",0,-.039,.331,.345),t(11)){let r=s(e.root,new yn(1.32,.022,5,46),"#ffe5a7",0,.155,0,.94);r.rotation.x=1.57;for(let o=0;o<5;o++)s(r,new Fe(.101),be,1.32*Math.sin(o*1.2566),1.32*Math.cos(o*1.2566),0,.98);i.aura=r}return()=>n.forEach(r=>{r.geometry.dispose(),r.material.dispose()})}function qx(i){i.module("tablet");let t=(e,n,s,r,o,a,c)=>i.patch("chest",e,0,.523+o*Math.cos(.65)-a*Math.sin(.65),1.019+o*Math.sin(.65)+a*Math.cos(.65),n,s,r,c,[.65,0,0]);t("#6c567b",1.215,.797,.129,0,0,.057),t("#efdfce",1.189,.763,.082,0,.039,.039),t("#615077",1.14,.713,.02,0,-.064,.009),t("#83cbda",1.048,.612,.014,0,-.077,.005),t("#ae8bb1",.264,.23,.019,0,.084,.009),t(be,.17,.055,.021,0,.098,.005)}var Xs=new Map;function Bl({suit:i=0,skin:t=0,hairId:e=0,haircut:n=0,faceId:s=0,lite:r=!1,gear:o=jo,holding:a=!1}={}){let c=v=>o.includes(v)&&!(a&&(v===5||v===6)),f=Bx(),l=[i,t,e,n,r,a,...o].join(".");if(!Xs.has(l)){let v=zx(f,r);kx(v,is[t]),Vx(v,Ol[e],qs[i][3],c,n);let y=c(4)?qs[i]:[si,fe,qs[i][2],qs[i][3]];if(Hx(v,is[t],y,c),Gx(v,is[t],y,c,["#715782","#316784","#695494","#a8583d"][i]),a||af(v,c),Wx(v,c,y[3]),a&&qx(v),Xs.set(l,v.finish()),Xs.size>12){for(let[g,M]of Xs)if(!M.userData.users&&g!==l){M.dispose(),Xs.delete(g);break}}}let p=Xs.get(l);p.userData.users=(p.userData.users||0)+1;let u=new tn({vertexColors:!0,roughness:.83,map:Nl(is[t],"smile",s)}),m=new To(p,u);m.add(f.root);let x=new Ao(f.bones);m.bind(x),m.frustumCulled=!1,m.castShadow=!0;let _=new on;_.add(m);let d={mode:Ko({gear:o}),group:_,mesh:m,bones:f.byName,triangles:p.index.count/3,expression(v){u.map=Nl(is[t],v,s)},dispose(){d.trace?.material.dispose(),d.camp?.removeFromParent(),_.removeFromParent(),p.userData.users--,h(),x.dispose(),u.dispose()}},h=Xx(d,c);return ea(d,"idle",0,1),d}var ns=oe.lerp,wr=Math.sin;function ea(i,t,e,n,s=0){i.aura&&(i.aura.rotation.z=e);let r=i.bones,o=1-Math.exp(-n*17);function a(O,Z=0,W=0,it=0){let q=r[O].rotation;q.set(ns(q.x,Z,o),ns(q.y,W,o),ns(q.z,it,o))}let c=t==="sit",f=t==="death",l=t==="hit",p=t==="cast",u=t==="attack",m=t==="run",x=t==="walk",_=m||x,d=t==="a",h=t==="tablet",v=e*(m?11.3:7.6),y=Math.sin(v),g=wr(e*2.55),M=Math.sin(Math.PI*Math.min(s*1.29,1))**2,w=u?M:0,C=p?Math.sin(Math.PI*s):0,I=f?oe.smoothstep(s,0,.87):0,S=v/(2*Math.PI)%1,b=m?.34:.5,A=(m?4.72:2.54)*2*Math.PI/(m?11.3:7.6)/.515,L=(m?.177:.191)*Math.cos((S-b*.5)*2*Math.PI)**2,D=c?.396:f?ns(2.5,.38,I):_?2.195+L:2.49;r.hip.position.y=ns(r.hip.position.y,D,o),a("hip",-I*1.52,_?y*.108:0,0),a("chest",c?.115:l?-.39:_?m?.245:.114:.022+g*.016+w*.228,_?-y*.24:l?.145:w*.95-C*.36,l?.14:0),a("head",h?.441:c?-.135:l?-.218:_?-.117:-.041-(i.tilt??0)+g*.025+I*.28,w*-.66+(_?.095*y:wr(e*.89)*.083),_?0:wr(e*1.1)*.041),r.head.position.y=ns(r.head.position.y,1.968+g*.015,o);for(let O of ze){let Z=(S+(O<0?.5:0))%1,W=Math.max(0,(Z-b)/(1-b)),it=wr(Math.PI*W)**2,q=A*b*(W?-.5*Math.cos(Math.PI*W):.5-Z/b),ut=D-.302-it*(m?.625:.285),dt=Math.acos(oe.clamp((ut*ut+q*q-1.138**2-1.06**2)/(2*1.138*1.06),-1,1)),Tt=-Math.atan2(q,ut)-Math.atan2(1.06*wr(dt),1.138+1.06*Math.cos(dt)),zt=q/(A*b*.5),H=O<0?w:0;if(a("thigh"+O,c?-1.91:_?Tt:-.039-w*.29*O,0,O*(c?.2:.03)),a("shin"+O,c?.62:_?dt:.074+w*.225),a("foot"+O,c?.34:_?-Tt-dt+it*(m?.42:.21):-.035,O*(c?.239:.115)),h){a("arm"+O,-.351,0,O*.201),a("elbow"+O,-1.29,-O*.173,-O*.044),a("hand"+O,-.143,O*.37,0),a("grip"+O);continue}let U=_?zt*(m?.84:.529):-.033+g*.02;a("arm"+O,d?0:c?-.75:l?.39:U-H*1.72-C*1.95,H*-.38,O*(d?28*df:c?.12:.236+g*.019+C*.68+I*.74+w*.167)),a("elbow"+O,d?0:c?-.78:_?m?-.82:-.32:-.335-w*.29-C*.28,O*(c?.48:.053),-O*.066),a("hand"+O,0,O*(_?.12:.14),0),a("grip"+O,0,0,-O*(u?1.02:m?.61:p?-.19:.09))}u?cf(i.mode,s,a,r,o):r.hip.position.z=ns(r.hip.position.z,0,o),i.expression(f?"down":u||p||l?"focus":e%4.31>4.16?"blink":"smile")}function na(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new pe,f=0;for(let l=0;l<i.length;++l){let p=i[l],u=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in p.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(p.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in p.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(p.morphAttributes[m])}if(t){let m;if(e)m=p.index.count;else if(p.attributes.position!==void 0)m=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,m,l),f+=m}}if(e){let l=0,p=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let x=0;x<m.count;++x)p.push(m.getX(x)+l);l+=i[u].attributes.position.count}c.setIndex(p)}for(let l in r){let p=pf(r[l]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,p)}for(let l in o){let p=o[l][0].length;if(p===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let u=0;u<p;++u){let m=[];for(let _=0;_<o[l].length;++_)m.push(o[l][_][u]);let x=pf(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(x)}}return c}function pf(i){let t,e,n,s=-1,r=0;for(let f=0;f<i.length;++f){let l=i[f];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new Ne(o,e,n),c=0;for(let f=0;f<i.length;++f){let l=i[f];if(l.isInterleavedBufferAttribute){let p=c/e;for(let u=0,m=l.count;u<m;u++)for(let x=0;x<e;x++){let _=l.getComponent(u,x);a.setComponent(u+p,x,_)}}else o.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}var zl=new Map;function Hl(i,t){if(!zl.has(i)){let n=function(o,a,c,f,l,p=0,u=0,m=0){o.rotateZ(p).rotateX(m).rotateY(u).translate(c,f,l),Oe(o,a),e.push(o.index?o.toNonIndexed():o)},e=[];t((o,a,c,f,l,p,u,...m)=>n(en(l,p,u,10,7),o,a,c,f,...m),n);let r=na(e);zl.set(i,r),e.forEach(o=>o.dispose())}return new ne(zl.get(i),new tn({roughness:.83,vertexColors:!0}))}var kl="#313457",ia="#fffaeb",mf="#63f6ff",Vl="#ffbe39";function gf(){return Hl("bot",(i,t)=>{i(ia,0,0,0,.335,.292,.282),i(kl,0,-.011,.123,.296,.231,.218),i("#2e4660",0,0,.161,.276,.197,.199),i(Vl,0,-.258,0,.145,.068,.154),i(mf,0,-.301,.006,.096,.056,.113);for(let e of[-1,1])i(mf,e*.102,.014,.351,.031,.073,.014,0,.18*e),i(Vl,e*.301,.023,.024,.086,.15,.128),i(kl,e*.34,.041,.046,.063,.089,.071),i(ia,e*.399,.163,-.004,.068,.176,.078,-.59*e);i(kl,0,.289,0,.029,.113,.029),i(Vl,0,.418,0,.065,.066,.066)})}var Yx=[["#aa8bc6","#f3dac4","#e98873"],["#d48b9e","#ead4be","#ffbc81"],["#cd695e","#ffe1c5","#ef985d"],["#69a289","#ecdfbb","#e7c76b"],["#9781c0","#e4cfbf","#a7dfdb"],["#d97977","#f3d5ab","#fff0a7"],["#666988","#a1a2ba","#ffc379"],["#597eb3","#d2e2ea","#ffd589"],["#856baf","#edcfbf","#b49adc"],["#6655a1","#aa93d8","#f6c18a"],["#478d96","#95ceb8","#e3c074"],["#954e91","#b781b3","#efb477"]],$x=[4,7,9,11];function xf(i,t=0){let[e,n,s]=Yx[i],r=t?new Ft(e).multiplyScalar(.46):e,o=t?new Ft(n).lerp(new Ft("#947cba"),.44):n,a=t?"#ffbd56":s,c=Hl("mob"+i+"-"+t,(l,p)=>{let u="#37283e",m=(g,M,w,C,I,S,b=0)=>p(new Fe(1).scale(C,I,C),S,g,M,w,b,.58),x=(g,M,w)=>p(Ki(M,w,7,1,7),g,0,0,0);function _(g,M,w,C,I,S,b=0){p(new yn(C,I,7,28),S,g,M,w,b,0,1.39)}function d(g,M,w=.176){for(let C of[-1,1])l(u,C*w,g,M,.044,.086,.042,C*.031),l(t?a:ia,C*w-.009,g+.036,M+.036,.015,.021,.009);l(u,0,g-.044,M+.034,.044,.014,.018)}function h(g,M,w,C,I,S=a){let b=g+C,A=M+I;x(r,[[g,M,w],[g+C*.254,A-.111,w],[b,A,w]],[.072,.058,.053]),l(S,b,A,w,.114,.128,.118)}function v(g,M,w){let C=Me([[-.128,.01],[-.128,.6],[-.071,.91],[.01,1],[.123,.94],[.28,.75],[.462,.49],[.54,.21],[.556,.001]],30),I=C.attributes.position;for(let S=0;S<I.count;S++){let b=I.getX(S),A=I.getZ(S);I.setY(S,I.getY(S)+Math.cos(5*Math.atan2(b,A))*.109*(b*b+A*A))}C.computeVertexNormals(),p(C.scale(M,M,M),w,0,g,0);for(let S=0;S<7;S++){let b=S*Math.PI*2/7+.32;l(o,M*.624*Math.sin(b),g+M*(.369+.031*Math.cos(5*b)),M*.624*Math.cos(b),.094,.051,.109,0,b,-.42)}}function y(g=.247){for(let M of[-1,1])for(let w of[-1,1])l(o,M*.286,g,w*.283,.17,g+.02,.18),l(r,M*.286,.094,w*.283+.048,.163,.11,.162)}if(i===0||i===1){l(o,0,.61,0,.561,.541,.46),l(o,0,1.055,.024,.525,.44,.438);for(let g of[-1,1]){if(l(r,g*.269,.188,0,.203,.213,.224),l(r,g*.557,.568,0,.159,.28,.17,g*.479),i===0)x(r,[[g*.242,1.329,0],[g*.589,1.137,0],[g*.802,1.114,0],[g*1.03,1.243,0]],[.142,.225,.186,.004]),l(o,g*.608,1.266,.143,.079,.057,.041,g*.18);else for(let M=0;M<2;M++)l(r,g*.552,.827+.25*M,-.141,.311,.147,.238,-g*.59);h(g*.11,1.37,-.013,g*.176,i===1?.502:.42)}if(i===0){l(r,0,1.307,-.042,.53,.252,.412),h(0,1.412,-.038,0,.517);for(let g of[-1,1])l(ia,g*.079,.965,.475,.027,.039,.024);l(a,0,.824,0,.604,.113,.519)}else v(1.31,.756,r);d(1.09,.434),x("#926856",[[-.435,.802,.291],[-.092,.636,.478],[.378,.424,.388]],[.043,.054,.057]),p(Le(.352,.295,.146,.063),"#c9926c",.341,.432,.408,-.32,.332),l(a,.348,.473,.493,.094,.066,.036)}else if(i===2||i===3)if(y(.247),l(o,0,.522,-.05,.463,.389,.671),i===2){l(o,0,.984,.323,.531,.419,.449);for(let g of[-1,1]){x(o,[[g*.25,1.127,.297],[g*.55,1.277,.274],[g*.787,1.597,.197]],[.143,.182,.004]),l(r,.54*g,1.326,.392,.093,.211,.083,-g*.707);for(let M=0;M<2;M++)l(M?r:a,g*(.16+M*.165),.602+.134*M,-.66,.178,.206,.506,0,-.544*g,.547);l(r,g*.271,.608,.368,.117,.196,.092,-.45*g)}m(0,1.192,.722,.087,.121,r),m(0,1.367,.348,.14,.29,r),d(.981,.739,.237)}else{x(o,[[0,.543,.276],[0,.877,.357],[0,1.244,.491]],[.281,.216,.183]),l(o,0,1.241,.489,.338,.27,.349),d(1.269,.796,.124);for(let g=0;g<6;g++){let M=g*.95;l(g%2?r:a,.271*Math.cos(M),.898,-.173+.301*Math.sin(M),.157,.397,.187,-.864*Math.cos(M),0,-.56)}for(let g=-1;g<2;g++)l(r,g*.146,1.465,.383,.111,.126,.219,0,0,.29)}else if(i===4){l(o,0,.752,0,.475,.559,.433);for(let g=0;g<7;g++){let M=Math.sin(g*.898),w=Math.cos(g*.898);x(r,[[M*.292,.542,w*.295],[M*.506,.388,w*.438],[M*.557,.158,w*.469],[M*.525,.083,w*.428]],[.104,.114,.092,.012])}v(1.032,.831,r),d(.741,.411,.171),l(a,0,1.456,0,.154,.079,.161)}else if(i===5){l(o,0,.588,0,.423,.535,.369);for(let g=0;g<5;g++){let M=g*1.25664;l(r,.42*Math.sin(M),.813+.42*Math.cos(M),.186,.234,.464,.239,-M),l(o,.572*Math.sin(M),.813+.572*Math.cos(M),.378,.048,.084,.031,-M),l(o,.333*Math.sin(M),.181,.326*Math.cos(M),.138,.231,.143)}l(r,0,.813,.174,.54,.538,.304),l("#753d62",0,.813,.423,.273,.273,.098);for(let g=0;g<2;g++)l(a,0,.813,.532,.057,.181,.038,g*1.571)}else if(i===6){y(),p(new Yi(1).scale(.772,.542,.708),r,0,.603,0);for(let g of[-1,0,1])m(g*.397,1.081-Math.abs(g)*.179,-.044,.251,.518,a,-g*.623),p(new Yi(.315),o,g*.567,.71,-.295);d(.589,.608,.201)}else if(i===7){l(r,0,.852,0,.556,.554,.556),l(o,0,.944,.124,.512,.451,.476),_(0,.598,0,.823,.069,a,.26),h(0,1.294,0,.06,.336),l(r,0,.199,0,.105,.196,.105);for(let g=-1;g<=1;g+=2)l(a,g*.763,.99+g*.493,.259,.086,.086,.086);d(.998,.576,.155)}else if(i===8){l(o,0,.691,0,.767,.66,.606);for(let g of[-1,1])l(r,g*.357,.208,.012,.323,.215,.327),l(r,g*.67,.593,0,.206,.473,.293,g*.448),l(o,g*.78,.329,.072,.206,.2,.262),x(r,[[g*.351,1.091,.036],[g*.623,1.248,.039],[g*.603,1.533,.021]],[.231,.181,.006]),l(a,g*.608,1.396,.038,.093,.099,.093),l(r,g*.428,.715,.45,.132,.141,.101);d(.885,.561,.177),l(r,0,1.281,-.016,.348,.19,.336)}else if(i===9){l(r,0,.682,0,.479,.425,.625),l(o,0,.786,.451,.364,.303,.208),l(r,0,.799,.632,.141,.146,.072),l(a,.028,.856,.704,.046,.046,.027);for(let g of[-1,1]){h(g*.11,1,.194,.188*g,.427);for(let M of[-1,1])l(r,g*.471,.818,.309*M,.221,.091,.481,g*.42,g*M*.891),l(a,g*.468,.87,.312*M,.149,.081,.386,g*.42,g*M*.891),l(o,g*.301,.296,.237*M,.097,.241,.116,.264*g)}}else if(i===10){l(o,0,.56,0,.621,.492,.544);for(let g=0;g<6;g++){let M=g*1.0472;l(r,Math.sin(M)*.465,.167,.367*Math.cos(M),.227,.161,.237)}for(let g of[-1,1])h(.21*g,.904,0,.232*g,.456),l(r,.497*g,.753,.177,.16,.213,.105,-g*.57),l(a,.386*g,.577,.418,.085,.091,.049);d(.637,.519)}else{l(r,0,.894,0,.55,.575,.48),l(o,0,.843,.361,.388,.275,.201);for(let g=0;g<5;g++){let M=1.2566*g,w=Math.sin(M),C=Math.cos(M);x(o,[[.281*w,.547,.299*C],[.364*w,.215,.343*C],[.588*w,.091,.521*C],[.626*w,.216,.605*C]],[.138,.127,.078,.007]),l(r,w*.43,.594,C*.363,.181,.214,.186),l(a,w*.488,.582,C*.5,.05,.059,.053)}for(let g of[-1,1])x(r,[[g*.349,1.174,0],[g*.658,1.285,-.01],[g*.812,1.525,.065],[g*.834,1.733,.09]],[.219,.168,.092,.018]),l(a,g*.791,1.547,.059,.097,.114,.108);m(0,1.358,.284,.128,.279,a),d(.87,.534,.139)}if(t){_(0,.172,0,.794,.027,a);for(let g of[-1,1]){for(let M=0;M<3;M++)m((.452+M*.17)*g,.977-M*.143,-.348,.12,.48,a,-g*(.427+M*.302));m(g*.934,1.341,.196,.072,.154,"#fff3b9")}}});c.userData.float=$x.includes(i),c.castShadow=!0;let f=new on;return f.add(c,Qn(2.01,1.517)),f.scale.setScalar(t?1.32:.956),{group:f,body:c}}function _f(){let i=Hl("ore",(t,e)=>{for(let n=-1;n<=1;n++){let s=n?1:1.52,r=Me([[0,.145],[s*.179,.242],[s*.694,.215],[s,0]],5).toNonIndexed();r.computeVertexNormals(),e(r,["#47cacb","#54c7ff","#9c90ff"][n+1],n*.194,0,.09*n,-n*.355,.26),t("#8586ad",n*.318,.145,.069,.284,.221,.266)}});return i.castShadow=!0,i.add(Qn(1.83,1.36)),i}var Gl;function Zx(){let i=[];function t(l,p,u=0,m=0,x=0,_=0){l.rotateZ(_).translate(u,m,x),Oe(l,p),i.push(l.index?l.toNonIndexed():l)}let e="#473c62",n="#e97a4e",s="#ffc363",r="#ffe3be",o=Me([[0,1.48],[.17,1.51],[.71,1.392],[1.12,1.216],[1.53,.991],[1.947,.668],[2.12,.324],[2.14,.002]],16);t(o,r),t(Me([[.02,1.51],[.13,1.544],[.42,1.497],[.51,1.452]],16),e),t(Me([[.43,1.5],[.527,1.47]],16),n),t(Me([[1.67,.92],[1.993,.68],[2.165,.328],[2.178,0]],16),"#e58159");for(let l=0;l<8;l++){let p=(l+.5)*Math.PI/4,u=new jn([[0,1.546],[.61,1.45],[1.19,1.21],[1.83,.78],[2.082,.282]].map(([m,x])=>new N(Math.sin(p)*x,m,Math.cos(p)*x)));t(new Uo(u,11,.034,6,!1),e),t(Le(.189,.165,.18),s,Math.sin(p)*1.54,.109,Math.cos(p)*1.54)}for(let[l,p,u]of[[.679,1.226,n],[.58,1.353,e],[.491,1.475,"#655171"]])t(Le(l*2,1.095,.32,.11),u,0,.644,p),t(new vn(l,l,.32,28).rotateX(1.571),u,0,1.052,p);t(Le(.067,1.324,.054),s,0,.792,1.654),t(Le(1.045,.128,.563),e,0,.096,1.73);for(let l of[-1,1])t(en(.17,.322,.326),e,l*1.246,1.084,.03),t(en(.12,.241,.244),"#83f3e2",l*1.329,1.084,.03),t(Le(.129,.237,.095),s,.342*l,1.096,1.652);t(Le(.741,.099,.151),e,0,2.177,0),t(en(.131,.131,.131),s,0,2.315,0);let a=new ne(na(i),new tn({vertexColors:!0,roughness:.86}));a.castShadow=!0;let c=new on,f=new ne(Le(.926,1.472,.052,.026),new Pe({color:"#ffcd8a"}));return f.position.set(0,.896,1.699),c.add(a,Qn(4.58,4.58,.51),f),c}function vf(i,t,e,n,s){if(!i.camp&&!t.sit)return!1;i.camp||(Gl??(Gl=Zx()),i.camp=Gl.clone(),e.add(i.camp),i.fold=0);let r=i.camp,o=i.mesh,a=i.fold=oe.clamp(i.fold+n*(t.sit?.765:-1.42),0,1),c=oe.smoothstep(a,.435,1),f=oe.smoothstep(a,0,.552);r.position.copy(i.group.position),r.position.x-=Math.sin(s)*1.41*(1-c),r.position.z-=Math.cos(s)*1.41*(1-c),r.rotation.y=s+.185,r.scale.setScalar(Math.max(.001,Math.sqrt(f))),r.scale.y=Math.max(.001,f);let l=oe.smoothstep(a,.28,.51)-oe.smoothstep(a,.81,1);return r.children[2].visible=l>.001,r.children[2].scale.x=l,o.position.set(Math.sin(s-t.yaw)*1.3,0,Math.cos(s-t.yaw)*1.3).multiplyScalar(Math.sin(c*Math.PI)),o.rotation.y=(s-t.yaw+Math.PI)%(Math.PI*2)*oe.smoothstep(a,.27,.53),o.scale.setScalar(1-.61*c),o.visible=c<.83,i.group.children[1].visible=c<.8,a||(r.removeFromParent(),i.camp=null),a>0}function yf(i){let t=new qi(new Fe(1),new Pe({toneMapped:!1}),208);t.instanceMatrix.setUsage(Mr),t.frustumCulled=!1,i.add(t);let e=new _e,n=new Ft,s=ts(376),r=Array.from({length:121},()=>({x:-37+s()*74,t:s()*7,z:(s()-.5)*2.13})),o=[];function a(p,u){let m={level:16768097,heal:8912820,pulse:8844799,damage:16763755,hurt:16744804,loot:9694463}[p.kind];m&&(o.push({...p,color:m,time:u}),o.length>5&&o.shift())}let c=0;function f(p,u,m,x,_,d,h,v){c>=208||(e.position.set(p,u,m),e.scale.set(x,_,d),e.rotation.set(0,0,h),e.updateMatrix(),t.setMatrixAt(c,e.matrix),t.setColorAt(c++,n.setHex(v)))}function l(p,u,m){c=0;for(let x of r){let _=(x.x+37+p*.257)%74-37,d=ge(_)+x.z;if(cn.some(v=>Math.abs(_-v)<1.63)||Math.abs(u.x-_)>15||Math.abs(u.z-d)>14)continue;let h=Math.sin(p*1.91+x.t)**6;f(_,.024,d,.209*h,.013,.039,0,13631481)}for(let x of m)if(!(x.time||Math.abs(u.x-x.x)>12||Math.abs(u.z-x.z)>13))for(let _=0;_<5;_++){let d=p+_*2.72,h=(p*.44+_*.21)%1,v=.607+.121*Math.cos(d),y=.038*Math.sin(h*Math.PI);f(x.x+Math.cos(d)*v,.282+1.57*h,x.z+Math.sin(d)*v,y,y*1.91,y,.22,14941695)}for(let x=o.length-1;x>=0;x--){let _=o[x],d=_.kind==="damage"||_.kind==="hurt",h=(p-_.time)/(d?.348:.85);if(h>=1){o.splice(x,1);continue}let v=d?.75*Math.sqrt(h):_.kind==="pulse"?h*4.1:.856;for(let y=0;y<16;y++){let g=y*Math.PI/8+h*(d?.13:1.8),M=d?.97+Math.sin(g)*v:y%5*.141+h*2.5,w=(1-h)*(d?.088:.06);f(_.x+Math.cos(g)*v,M,_.z+(d?(y%5-2)*.206:Math.sin(g)*v),w,w*(d?2.45:1.85),w,d?g+Math.PI/2:.29,y%3?_.color:16774600)}}t.count=c,c&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}return{emit:a,update:l}}var Tr=oe.lerp,Mf=new N,bf=()=>{let i=new Bs(-1,1,1,-1,.1,88);return i.position.set(0,0,26),i.lookAt(0,0,0),i};function Wl(i,t,e,n,s,r){let o=27*Math.cos(r);i.position.set(t+o*Math.sin(s),e+27*Math.sin(r),n+o*Math.cos(s)),i.lookAt(t,e,n),i.updateMatrixWorld()}function Xl(i,t,e,n){i.left=-(i.right=n*t/e*.5),i.bottom=-(i.top=n*.5),i.updateProjectionMatrix()}function ql(i,t,e,n=.84,s=Math.PI*2){let r=new ne(new wi(i-t,i,64,1,0,s),new Pe({color:e,side:je,transparent:!0,opacity:n,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r}function Sf(i){let t=matchMedia("(pointer: coarse)").matches||innerWidth<720,e=new So({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"}),n=new mr,s=bf();n.background=new Ft("#747da3"),n.fog=new wo(8618153,28.7,49);let r=Al(n,!0);e.shadowMap.type=dl,e.shadowMap.enabled=!t;let o=ef(n,t),a=new Map,c=[],f=[],l=ql(.48,.072,16777215),p=ql(.87,.027,16776693),u=gf(),m=Qn(.947,.619),x=ql(1,.063,5760767),_=[],d=ts(73);for(let Q=0;Q<668;Q++)_.push(d()*76-38,.23+d()*2.12,d()*86-56);let h=new pe;h.setAttribute("position",new Yt(_,3));let v=new Co(h,new _r({color:10420213,size:.049,transparent:!0,opacity:.83,depthWrite:!1}));n.add(v,p,u,m,l,x),x.visible=l.visible=!1;let y=new Bo,g=new gn(new N(0,1,0),0),M=new mr,w=bf(),C=Qn(3.74,1.74,.34),I=yf(n);M.add(C),Al(M);let S={quality:t?"low":"high",zoom:1,yaw:0,studio:!1,angle:0,pose:"idle",elevation:0},b=0,A=0,L=0,D=-20,O=-20,Z,W,it,q=1.27,ut=.06,dt=0;function Tt(){A=innerWidth,L=innerHeight;let Q=S.quality==="low"?Math.min(1.34,devicePixelRatio):Math.min(1.85,devicePixelRatio);e.setPixelRatio(Math.min(Q,Math.sqrt(32e5/(A*L)))),e.setSize(A,L,!1),e.shadowMap.enabled=S.quality==="high"}Tt(),window.addEventListener("resize",Tt);function zt(Q,vt,ft=0){let Ct=Mf.set(Q,ft,vt).project(s);return{x:A*(1+Ct.x)/2,y:L*(1-Ct.y)/2}}function H(Q,vt){return y.setFromCamera({x:2*Q/A-1,y:1-2*vt/L},s),y.ray.intersectPlane(g,new N)}function U(Q){l.position.set(Q.x,.143,Q.z),D=b}function P(Q){I.emit(Q,b),(Q.kind==="pulse"||Q.kind==="heal"||Q.kind==="level")&&(x.position.set(Q.x,.137,Q.z),x.material.color.set(Q.kind==="pulse"?7003903:Q.kind==="heal"?8519596:16768597),O=b)}let X=Q=>[Q.suit,Q.skin,Q.hairId,Q.haircut,Q.faceId,...Q.gear].join(":");function J(Q,vt){if(W===X(Q))return;W=X(Q),Z?.dispose(),Z=Bl(Q),M.add(Z.group),C.visible=!1,Z.group.rotation.y=.257;let ft=Math.min(220,Math.floor(Math.min(A,L)*e.getPixelRatio()));e.setViewport(0,0,ft/e.getPixelRatio(),ft/e.getPixelRatio()),Xl(w,1,1,2.13),Wl(w,0,4.641,0,0,.048),e.render(M,w),vt.getContext("2d").drawImage(i,0,i.height-ft,ft,ft,0,0,vt.width,vt.height),e.setViewport(0,0,A,L),C.visible=!0}function nt(Q,vt){let ft=vt.width,Ct=vt.height,F=Math.min(1,i.width/ft,i.height/Ct),pt=e.getPixelRatio();e.setViewport(0,0,ft*F/pt,Ct*F/pt),Xl(w,ft,Ct,Math.max(6.41,3.86*Ct/ft)),Wl(w,0,2.65,0,0,S.elevation||.065),Z.group.rotation.y=S.angle,ea(Z,S.pose,b,Q,b*.98%1),e.render(M,w);let lt=vt.getContext("2d");lt.clearRect(0,0,ft,Ct),lt.drawImage(i,0,i.height-Ct*F,ft*F,Ct*F,0,0,ft,Ct),e.setViewport(0,0,A,L)}function at(Q,vt,ft,Ct,F){let pt=Q.players.find(B=>B.id===vt);if(!pt)return;b+=ft,J(pt,Ct),S.studio&&F&&nt(ft,F),(!a.has(vt)||it!==vt)&&(it=vt,q=pt.x+1.28,ut=pt.z-.11);for(let[B,tt]of a)Q.players.some(j=>j.id===B)||(tt.dispose(),a.delete(B));let lt=1-Math.exp(-ft*20);for(let B of Q.players){let tt=S.quality==="low"||vt!==B.id,j=!!B.tablet&&B.pose==="idle"&&!B.dead,Et=X(B)+tt+j,rt=a.get(B.id);(!rt||rt.style!==Et)&&(rt?.dispose(),rt=Bl({...B,lite:tt,holding:j}),rt.style=Et,rt.tilt=.24,rt.group.scale.setScalar(.515),rt.group.rotation.y=B.yaw,rt.group.position.set(B.x,0,B.z),rt.group.add(Qn(3.36,1.85,.44)),a.set(B.id,rt),n.add(rt.group));let xt=rt.group;if(xt.visible=B.id===vt||Jt(pt,B)<Math.max(18,24/S.zoom),!xt.visible)continue;let $t=B.yaw-xt.rotation.y;xt.rotation.y+=Math.atan2(Math.sin($t),Math.cos($t))*lt;let ct=Jt(B,xt.position)>2.6;xt.position.x=Tr(xt.position.x,B.x,ct?1:lt),xt.position.z=Tr(xt.position.z,B.z,ct?1:lt),xt.position.y=Math.abs(B.z-ge(B.x))<2.37&&cn.some(Bt=>Math.abs(B.x-Bt)<1.55)?.11:0;let wt=vf(rt,B,n,ft,dt),Nt=B.dead?"death":B.hit>0&&B.pose!=="attack"?"hit":wt?rt.fold>.32?"walk":"cast":j?"tablet":B.pose;ea(rt,Nt,b,ft,wt?rt.fold*2:B.dead?Math.min(1,(3-B.dead)*1.34):B.time?1-B.action/B.time:0),hf(rt,Nt,B.time?1-B.action/B.time:0),rt.mesh.material.emissive.setHex(B.hit>0?8921618:0)}let et=a.get(vt).group,{x:ot,y:Ut,z:gt}=et.position,R=Math.max(8.68,Math.min(10.58,16.4*L/A),A/L<.74?11.6:10.18)/S.zoom;Xl(s,A,L,R),n.fog.far=49+Math.max(0,R-11);let T=Math.max(19,Math.hypot(s.right,s.top*1.94)+4);dt=Tr(dt,S.yaw,1-Math.exp(-ft*9)),Wl(s,ot,1.127,gt,dt,.543),o(ot,gt,dt,s.right,s.top),r.position.set(ot-8,14,gt+7),r.target.position.set(ot,0,gt),p.position.set(ot,Ut+.015,gt),p.visible=!pt.dead,p.scale.setScalar(1+.042*Math.sin(b*2.53));let G=1-Math.exp(-ft*4);q=Tr(q,ot+1.339*Math.cos(dt),G),ut=Tr(ut,gt-.089-1.339*Math.sin(dt),G),u.position.set(q,1.474+.097*Math.sin(b*2.43),ut),u.rotation.set(.02,dt-.349+.17*Math.sin(b*1.51),.095*Math.cos(b*2.43)),m.position.set(q,Ut+.017,ut),x.visible=b-O<.68,x.scale.setScalar(.83+(b-O)*5.77),x.material.opacity=Sr(1-(b-O)*1.5,0,1),l.visible=b-D<1,l.material.opacity=Sr(1-(b-D),0,1),l.scale.setScalar(1+Math.sin((b-D)*9)*.218),v.position.set(Math.sin(b*.65)*.38,Math.cos(b*.83)*.33,0);for(let B of Q.enemies){if(Jt(pt,B)>T+2&&!c[B.id])continue;c[B.id]||(c[B.id]=xf(B.species,B.elite),n.add(c[B.id].group),c[B.id].group.position.set(B.x,0,B.z));let{group:tt,body:j}=c[B.id];if(tt.visible=(B.hp>0||B.dead>B.respawn-.32)&&Jt(pt,B)<T,!tt.visible)continue;tt.position.lerp(Mf.set(B.x,0,B.z),lt),tt.rotation.y=B.yaw,j.material.emissive.setHex(B.hit>0?11879989:0);let Et=Math.sin(b*4+B.id);j.position.y=j.userData.float?.27+Et*.136:.026+.104*Math.max(0,Et);let rt=B.hp>0?1:Math.max(0,(B.dead-B.respawn+.32)/.32);j.scale.set(rt,rt*(1+Et*.065-(B.hit>0?.179:0)),rt),j.position.y+=(1-rt)*.49,j.rotation.x=B.cool>1.37?.39:0}for(let B of Q.nodes){if(!f[B.id]){let tt=f[B.id]=_f();n.add(tt),tt.position.set(B.x,0,B.z)}f[B.id].visible=B.time<=0&&Jt(pt,B)<T,f[B.id].material.emissive.setScalar(.056+.039*Math.sin(b*3+B.id))}I.update(b,pt,Q.nodes),e.render(n,s)}return{draw:at,options:S,resize:Tt,place:zt,unproject:H,markerAt:U,effect:P,actors:a,renderer:e}}var Jx={back:'<path d="m20 7-9 9 9 9"/>',rotate:'<path d="M5 15a11 11 0 1 1 3 9M4 6v10h10"/>',heart:'<path fill="white" stroke="none" d="M16 28 4 17C-5 6 10-2 16 8 22-2 37 6 28 17Z"/>',next:'<path d="m12 7 9 9-9 9"/>',close:'<path d="m8 8 16 16M8 24 24 8"/>',bag:'<path d="M12 7V5q0-3 4-3t4 3v2M5 17H3v8q0 2 4 2m20-10h2v8q0 2-4 2"/><rect fill="#f5b76a" x="6" y="7" width="20" height="22" rx="6"/><path fill="#ffe8ad" d="M10 26v-6q0-2 3-2h6q3 0 3 2v6z"/><path d="M13 13h6"/>',skills:'<path fill="#9c93ee" d="m14 3 3.4 9.6L27 16l-9.6 3.4L14 29l-3.4-9.6L1 16l9.6-3.4Z"/><path d="M25 2v7m-3.5-3.5h7M25 23v6m-3-3h6"/>',sit:'<path fill="#efac6e" d="M2 26 13 6l8 20Z"/><path fill="#fff0cd" d="M13 6h8l9 20h-9z"/><path fill="#66496a" d="M8 26l5-12 3 12Z"/>',blade:'<path fill="#b9f7fa" d="M9 20 23 4l6-1-1 7-15 14Z"/><path d="M6 17l10 10M4 28l7-7"/>',stand:'<circle cx="16" cy="5" r="3"/><path d="M16 9v10L11 29M16 19l5 10M8 17l8-6 8 6"/>',chat:'<path d="M28 16c0 7-6 11-12 11q-3 0-5-1l-7 2 2-6q-3-3-3-7C3 0 28 0 28 16Z" fill="#a6dbed"/><path d="M10 16h.2m5.6 0h.2m5.6 0h.2" stroke-width="3.5"/>',audio:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="M21 11q5 5 0 10m4-14q9 9 0 18"/>',mute:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="m22 13 7 7m0-7-7 7"/>',settings:'<path d="m13 3 6 0 1 3 3 2 3-.5 3 5-2.5 3v2l2.5 3-3 5-3-.5-3 1.5-1 3h-6l-1-3L9 25l-3 .5-3-5 2.5-3v-3L3 12l3-5 3 .5L12 6Z"/><circle cx="16" cy="16" r="4.5"/>',crystal:'<g stroke="#264c72" stroke-width="1.4"><path fill="#a495f2" d="m3 14 2-4 6 3 5 15-10-4Z"/><path fill="#55bde6" d="M8 10 18 2l6 7-6 20-7-2Z"/><path stroke="none" fill="#c9fcff" d="m10 10 7-6-2 9-3 11Z"/><path stroke="none" fill="#89f5fc" d="m17 13 5-4-4-5Z"/><path fill="#81e9e4" d="m19 19 9-5 1 8-11 7Z"/></g><path stroke="white" stroke-width="1.5" d="M5 3v5M2.5 5.5h5M27 6v4m-2-2h4"/>',heal:'<path d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8Z" stroke="white" fill="white"/><path stroke="#c2ffe0" d="M25 3v4m-2-2h4M5 25v3m-1.5-1.5h3"/>',pulse:'<path d="m16 3 3 9 9 4-9 3-3 10-3-10-9-3 9-4Z" stroke="white" fill="white"/><path stroke="#c4faff" stroke-width="2" d="M4 11a13 13 0 0 1 7-7m10 0a13 13 0 0 1 7 7m0 10a13 13 0 0 1-7 7m-10 0a13 13 0 0 1-7-7"/>',fist:'<g transform="rotate(28 16 16)" stroke="#b74738" stroke-width="1.26" fill="#fff7e8"><path d="M7 19V9q0-3 4-2 1-4 5-2 4-3 6 1 4-1 4 3v9l-4 5v4H10v-4Z"/><path d="M11.2 7v5m5-7v7m5.3-6v7M10 23q-5-3-5-9 0-2 2-2h8q2 0 2 2 0 3-6 3 3 2 3 4"/><path fill="#ffe798" d="M9 23h14v5H9z"/></g><path d="m6 6 2 3M3 12l3 1M11 3v2" stroke="#ffe196" stroke-width="2"/>'};function Ye(i){return'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+Jx[i]+"</svg>"}function wf(){document.querySelectorAll("[data-icon]").forEach(i=>i.insertAdjacentHTML("afterbegin",Ye(i.dataset.icon)))}var ss=i=>60+(i-1)*36,wn=i=>100+(i-1)*12,vv=Ot.skills.map(i=>i.cooldown),yv=Ot.monsters.map(i=>i.name),Mv=Ot.skills.map(i=>i.name);var Tf=(i,t,e=1/0)=>t.reduce((n,s)=>s.hp>0&&Jt(i,s)<(n?Jt(i,n):e)?s:n,null),Er=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),Kx=(i,t)=>i+Math.random()*(t-i),jx=["suit","skin","hairId","haircut","faceId"],Ef={scandium:0,yttrium:0,name:"REO",job:0,haircut:0,faceId:0,issued:!1,lv:1,xp:0,sp:0,stone:0,research:0,ranks:[1,1,1],suit:0,skin:0,hairId:0,gear:jo,owned:Array.from({length:11},(i,t)=>t),kills:0,cores:0,cleared:[0,0,0]};function Qx(i){let{scandium:t,yttrium:e,path:n,dir:s,task:r,auto:o,contrib:a,moveTTL:c,...f}=i;return f}function Af(i){let t={};for(let e of Object.keys(Ef))t[e]=i[e];return t}function Cf(i=Ot){let t=new Map,e=(i.nests??Rl).map(([d,h,v,y],g)=>{let M=v*2+y,w=i.monsters[M],C=w.hp;return{id:g,x:d,z:h,max:C,hp:C,type:M,species:v,elite:y,level:w.level,respawn:w.respawn,homeX:d,homeZ:h,yaw:Kx(-1,1),cool:1,dead:0,hit:0,contributors:new Set,target:null}}),n=(i.deposits??Wo).map(([d,h],v)=>({x:d,z:h,id:v,time:0})),s=[];function r(d,h={}){let v={...Ef,ranks:[1,1,1],...h,id:d,x:0,z:0,yaw:.22,cd:[0,0,0],pose:"idle",sit:!1,action:0,hit:0,dead:0,path:[],dir:null,task:null,auto:null,moveTTL:0,walk:0,time:0};return v.name==="PHOENIX"&&(v.name="REO"),v.owned=[...new Set(v.owned.filter(y=>Number.isInteger(y)&&i.items[y]?.slot))],v.gear=[...new Set(v.gear.filter(y=>v.owned.includes(y)&&Ci(y,v.job)))],v.cleared=[...v.cleared],v.ranks=[...v.ranks],v.hp=wn(v.lv),t.set(d,v),v}function o(d,h,v="info",y=d.x,g=d.z){s.push({id:d.id,text:h,kind:v,x:y,z:g})}function a(d,h){for(d.xp+=h,o(d,"+"+h+" XP","xp");d.xp>=ss(d.lv);)d.xp-=ss(d.lv),d.lv++,d.sp++,d.hp=wn(d.lv),o(d,"\u0E40\u0E25\u0E40\u0E27\u0E25 "+d.lv+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25","level")}function c(d){d.dir=null,d.path=[],d.task=d.auto=null,d.sit=!1}function f(d,h,v){d.pose=h,d.action=d.time=v,d.sit=!1}function l(d,h,v){if(h.hp&&(h.contributors.add(d.id),h.hp=Math.max(0,h.hp-v),h.hit=.24,h.target=d.id,o(d,"\u2212"+v,"damage",h.x,h.z),h.hp===0)){let y=i.monsters[h.type];h.dead=y.respawn;for(let g of h.contributors){let M=t.get(g);M&&!M.dead&&Jt(M,h)<12&&(a(M,y.xp),M.kills++,y.drop_id===13&&(M.cores++,o(M,"Elite Core +1","loot")))}h.contributors.clear()}}function p(d,h,v){d.task=h,d.path=Xo(d,v),d.dir=null,d.sit=!1}function u(d,h){if(!h||d.dead)return;let{cmd:v,id:y}=h;if(v==="collect"){let g=n[y];if(!g||g.time){d.task=null;return}if(Jt(d,g)>1.8)return p(d,h,g);c(d),g.time=18,d.yaw=Er(d,g),f(d,"cast",.61),d.stone++,o(d,"Rare Earth Stone +1","loot"),a(d,12)}else if(v==="lab"){if(Jt(d,ae)>2.12)return p(d,h,ae);c(d);let g=i.quests[0];if(d.stone<g.goal)return o(d,"\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A "+g.goal+" \u0E01\u0E49\u0E2D\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22");d.stone-=g.goal,d.cleared[0]++,d.research++,f(d,"cast",.8),a(d,g.xp),o(d,"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08  \u2022  +"+g.xp+" XP","loot")}else if(v==="attack"){let g=h.skill===1?1:0,M=e[y]??Tf(d,e);if(!M?.hp){d.task=d.auto=null;return}if(Jt(d,M)>(g?4.2:2.05)||ei(d)||ni(d)!==ni(M))return p(d,h,M);if(d.cd[g]>.01||d.action>0)return;if(c(d),d.yaw=Er(d,M),d.cd[g]=i.skills[g].cooldown,g){f(d,"cast",.62),o(d,"","pulse");for(let w of e)Jt(d,w)<4.4&&ni(d)===ni(w)&&l(d,w,ii(d,1,i))}else f(d,"attack",.495),l(d,M,ii(d,0,i)),M.hp&&(d.auto=M.id)}}function m(d,h){if(!d||!h)return;if(h.cmd==="tablet"){d.tablet=h.open===!0;return}if(d.dead)return;let{cmd:v,id:y}=h;if(v==="job"&&(y===0||y===1)&&y!==d.job){c(d),d.job=y,y&&!d.issued&&(d.owned.push(14,15,16),d.issued=!0),d.gear=d.gear.filter(g=>Ci(g,y));for(let g of y?[d.owned.includes(15)?15:14,16]:[5,6])d.owned.includes(g)&&d.gear.push(g);d.gear.sort((g,M)=>g-M)}if(v==="discard"&&h.confirm===!0&&Number.isInteger(y)&&(y===12&&d.stone?d.stone--:y===13&&d.cores?d.cores--:d.owned.includes(y)&&Ci(y,d.job)&&(d.gear=d.gear.filter(g=>g!==y),d.owned=d.owned.filter(g=>g!==y))),v==="gear"&&Ci(y,d.job)&&Number.isInteger(y)&&d.owned.includes(y)&&typeof h.equip=="boolean"){let g=i.items[y].slot;d.gear=d.gear.filter(M=>i.items[M].slot!==g),h.equip&&d.gear.push(y),d.gear.sort((M,w)=>M-w)}if(v==="claim"&&(y===1||y===2)){let g=i.quests[y];if(d[g.field]<g.goal)return;d[g.field]-=g.goal,d.cleared[y]++,a(d,g.xp),y===2&&!d.owned.includes(11)&&(d.owned.push(11),o(d,"\u0E1B\u0E25\u0E14\u0E25\u0E47\u0E2D\u0E01 Aether Ring","loot"))}if(v==="look"){for(let[g,M]of jx.entries())Number.isInteger(h[M])&&h[M]>=0&&h[M]<[4,4,3,10,10][g]&&(d[M]=h[M]);typeof h.name=="string"&&/^[\p{L}\p{M}0-9_]{2,14}$/u.test(h.name)&&(d.name=h.name)}if(v==="up"&&Number.isInteger(y)&&y>=0&&y<=2&&d.sp>0&&d.ranks[y]<i.skills[y].max_rank&&(d.ranks[y]++,d.sp--,o(d,i.skills[y].name+" Lv. "+d.ranks[y],"loot")),v==="sit"){let g=!d.sit;c(d),d.sit=g,g&&(d.action=0)}if(v==="move"&&Number.isFinite(h.x)&&Number.isFinite(h.z)){c(d);let g=Math.hypot(h.x,h.z);g>.02&&(d.dir={x:h.x/g,z:h.z/g,run:!!h.run}),d.moveTTL=.55}if(v==="go"&&Number.isFinite(h.x)&&Number.isFinite(h.z)&&(c(d),d.path=Xo(d,h)),v==="home"&&(c(d),d.path=Xo(d,{x:0,z:0})),v==="heal"&&d.cd[2]<=.01&&d.action<=0){if(d.hp>=wn(d.lv)-.01)return o(d,"\u0E1E\u0E25\u0E31\u0E07\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E40\u0E15\u0E47\u0E21\u0E41\u0E25\u0E49\u0E27");let g=d.hp;d.hp=Math.min(d.hp+ii(d,2,i),wn(d.lv)),d.cd[2]=i.skills[2].cooldown,f(d,"cast",.57),o(d,"+"+Math.round(d.hp-g),"heal")}if(v==="attack"||v==="lab"||v==="collect"){if(y!=null&&(!Number.isInteger(y)||y<0||y>=(v==="collect"?n.length:e.length))||v==="attack"&&d.cd[h.skill===1?1:0]>.01)return;if(v==="attack"&&!Tf(d,e))return o(d,"\u0E23\u0E2D\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07");d.auto=null,u(d,{cmd:v,id:y,skill:h.skill})}}function x(d){for(let h of t.values()){if(h.dead){h.dead=Math.max(0,h.dead-d),h.dead||Object.assign(h,{x:0,z:0,yaw:.22,hp:wn(h.lv),pose:"idle",hit:0,action:0});continue}if(h.cd=h.cd.map(M=>Math.max(0,M-d)),h.hit=Math.max(0,h.hit-d),h.action=Math.max(0,h.action-d),h.moveTTL-=d,h.moveTTL<=0&&(h.dir=null),(h.sit||ei(h))&&(h.hp=Math.min(wn(h.lv),h.hp+d*(h.sit?8:2))),h.action>0||(h.task&&(!h.path.length||Jt(h,h.path.at(-1))<1.31)?u(h,h.task):h.auto!=null&&u(h,{cmd:"attack",id:h.auto}),h.action>0))continue;let v=h.path[0],y=h.dir,g=!!v||y?.run;if(h.pose=h.sit?"sit":"idle",v||y){let M=v?Er(h,v):Math.atan2(y.x,y.z),w=d*(g?4.72:2.54)*(100+Ei(h,"speed",i))/105;v&&Jt(h,v)<w+.06&&(w=Math.min(w,Jt(h,v)),h.path.shift()),h.yaw=M,Il(h,Math.sin(M)*w,Math.cos(M)*w),h.walk+=d,h.pose=g?"run":"walk"}}for(let h of n)h.time=Math.max(0,h.time-d);for(let h of e){if(h.dead){h.dead=Math.max(0,h.dead-d),h.dead||Object.assign(h,{x:h.homeX,z:h.homeZ,hp:h.max,hit:0,target:null});continue}h.cool=Math.max(0,h.cool-d),h.hit=Math.max(0,h.hit-d);let v=t.get(h.target),y={x:h.homeX,z:h.homeZ},g=i.monsters[h.type],M=I=>!I.dead&&!ei(I)&&ni(I)===g.zone&&Jt(I,y)<8.5;if(!v||!M(v)){v=null,h.target=null;for(let I of t.values())if(M(I)&&Jt(I,h)<2.48+h.elite*.92+g.zone*.17){v=I,h.target=I.id;break}}let w=v??y;if(Jt(h,w)>(v?1.41:.14)){h.yaw=Er(h,w);let I=d*(1.09+g.zone*.19+h.elite*.31);Il(h,Math.sin(h.yaw)*I,Math.cos(h.yaw)*I),(ei(h)||ni(h)!==g.zone)&&Object.assign(h,y)}else if(v&&h.cool<=0){h.cool=1.61,h.yaw=Er(h,v);let I=Math.max(1,g.attack+4-Ei(v,"def",i));v.hp=Math.max(0,v.hp-I),v.hit=.245,o(v,"\u2212"+I,"hurt"),v.hp<=0&&(c(v),v.dead=3,v.pose="death")}}}function _(){return{players:[...t.values()].map(Qx),enemies:e.map(({contributors:d,homeX:h,homeZ:v,...y})=>y),nodes:n,events:s.splice(0)}}return{add:r,players:t,enemies:e,nodes:n,events:s,step:x,input:m,snapshot:_}}var Tn=(i,t)=>{try{return JSON.parse(localStorage.getItem("reo."+i))??t}catch{return t}},rs=(i,t)=>{try{localStorage.setItem("reo."+i,JSON.stringify(t))}catch{}};function Rf(i){let t,e,n,s=Tn("guest",null),r=0,o=0,a=0,c="";try{s=sessionStorage.getItem("reo.tab")||s}catch{}let f=location.protocol==="file:"||location.search.includes("solo"),l={state:null,id:null,mode:"connecting",wallet:null,send:p,tick:d};function p(h){t?h.cmd==="say"?i({id:n.id,kind:"chat",name:n.name,text:h.text}):t.input(n,h):e?.readyState===1&&e.send(JSON.stringify(h))}function u(h){if(h.patch){let v=l.state;for(let y of["players","enemies","nodes"])for(let g of h[y]){let M=v[y].findIndex(w=>w.id===g.id);M<0?v[y].push(g):v[y][M]=g}v.players=v.players.filter(y=>h.online.includes(y.id))}else l.state=h;for(let v of h.events)i(v)}function m(){if(!t)return;let h=Af(n),v=JSON.stringify(h);c!==v&&rs("solo",h),c=v}function x(){t=Cf(),l.wallet=n,l.id="solo",n=t.add(l.id,Tn("solo",{})),l.mode="solo",u(t.snapshot()),addEventListener("pagehide",m)}function _(){e=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/world"),e.onopen=()=>p({cmd:"join",token:s}),e.onmessage=({data:h})=>{let v=JSON.parse(h);if(v.id){uf(v.catalog),l.wallet=v.wallet,l.id=v.id,l.mode="online",(!s||!Tn("guest",null)||s===v.token&&Tn("guest",null)===s)&&rs("guest",v.token);try{sessionStorage.setItem("reo.tab",v.token)}catch{}s=v.token,r=0}else u(v)},e.onclose=()=>{if(!l.state&&++r>=2){x();return}l.mode="reconnecting",o=performance.now()+1500}}function d(h){if(t){for(a+=h;a>=1/60;)t.step(1/60),a-=1/60;u(t.snapshot()),m()}else o&&performance.now()>o&&(o=0,_())}return f?x():_(),l}function If(i){let t='<svg xmlns="http://www.w3.org/2000/svg" width="38" height="40" viewBox="0 0 38 40"><g stroke-linecap="round" stroke-linejoin="round" stroke="#392f52" stroke-width="1.85" fill="#fffdf2">'+i+"</g></svg>";return'url("data:image/svg+xml,'+encodeURIComponent(t)+'") 7 3, pointer'}var t_=["M13 32C9 28 1 19 4 16Q6 13 12 20L4 6C2 1 8 0 10 4L17 15Q17 10 22 12L24 15Q26 11 30 15L32 18Q36 17 36 23Q35 30 29 34Z","M11 31 3 22Q0 16 5 16L10 20 5 7Q4 2 9 3Q11 3 15 14L14 6Q15 1 19 4L21 15 23 8Q26 4 29 9L28 17Q32 11 35 15L33 25 28 33Z","M12 32 5 24Q0 17 6 15L8 11Q11 6 16 10Q19 5 24 10Q31 8 32 15Q37 17 34 24L28 33Z"],Yl=t_.map(i=>If('<path d="'+i+'"/><path fill="none" stroke="#9289af" d="m16 21 3 5m2-7 3 5m2-7 3 5"/><rect x="11" y="30" width="20" height="7" rx="3.5" fill="#ffc376"/>')),e_=If('<path d="M5 2 15 6 30 24 23 29 7 12Z" fill="#9bedff"/><path d="m10 8 14 15" stroke="white"/><path fill="#9369be" d="m24 27 4-3 8 10-4 3Z"/><path fill="#ffca6d" d="m17 28 13-12 4 4-14 12Z"/><circle cx="26" cy="24" r="3" fill="#f07e6b"/>');function Pf(i){document.documentElement.style.setProperty("--hand",Yl[0]);let t="";return(e,n)=>{let s=e==="loot"?Yl[[0,1,2,1][Math.floor(n/155)%4]]:e==="enemy"?e_:e==="rotate"?"grabbing":Yl[0];t!==s&&(i.style.cursor=t=s)}}var Lf=new Path2D("M0 -1.14 L.34 -.38 1.1 -.33 .55 .19 .69 .94 0 .59 -.69 .94 -.55 .19 -1.1 -.33 -.34 -.38Z"),Df=new Path2D("M0 1.36 L-.96 -.96 0 -.58 .96 -.96Z"),n_=Pl.map(i=>{let t=new Path2D;for(let[e,n]of i)t.lineTo(e,n);return t}),$l=new Path2D;for(let i=-37;i<=37;i+=.25)$l.lineTo(i,ge(i));var sa=new Path2D($l);sa.lineTo(37,29);sa.lineTo(-37,29);sa.closePath();function ra(i,t,e,n=0,s=!1){let r=i.width,o=i.height,a=i.getContext("2d"),c=s?Math.min(r/76,o/88):r/27,f=s?0:e.x,l=s?-13:e.z,p=(u,m,x,_)=>{a.fillStyle=_,a.beginPath(),a.arc(u,m,x,0,Math.PI*2),a.fill()};a.setTransform(1,0,0,1,0,0),a.fillStyle="#383150",a.fillRect(0,0,r,o),a.save(),a.translate(r/2,o/2),a.scale(c,c),a.rotate(n),a.translate(-f,-l),a.save(),a.beginPath(),a.rect(Be.left,Be.top,Be.right-Be.left,Be.bottom-Be.top),a.clip(),a.fillStyle="#778294",a.fillRect(-36,-55,72,84),a.fillStyle="#76658c",a.fillRect(-36,-55,72,27),a.fillStyle="#689595",a.fill(sa),a.fillStyle="#bdfbd331",a.fillRect(-10.4,-6,20.8,14),a.lineJoin="round",a.lineCap="round",a.strokeStyle="#d6c3b7",a.lineWidth=1.18;for(let u of n_)a.stroke(u);a.strokeStyle="#326481",a.lineWidth=2.85,a.stroke($l);for(let u of cn)a.fillStyle="#edd6ac",a.fillRect(u-1.38,ge(u)-2.03,2.76,4.06);for(let[u,m,x]of ti)p(u,m,x*1.19,"#353d626e"),p(u-.18,m-.29,x*.86,"#acc6cc5e");if(p(ae.x,ae.z,1.71,"#fff8e7"),p(ae.x,ae.z,1.41,"#db7658"),a.fillStyle="white",a.fillRect(ae.x-.94,ae.z-.26,1.88,.52),a.fillRect(ae.x-.26,ae.z-.94,.52,1.88),a.restore(),s){a.font="600 2.48px Fredoka",a.textAlign="center",a.lineWidth=.69,a.strokeStyle="#4b435c",a.fillStyle="#fff5df";for(let[u,m]of[11,-8.2,-30].entries()){let x=Ot.zones[u].name;a.strokeText(x,-7,m),a.fillText(x,-7,m)}}for(let u of t.nodes)u.time||(a.save(),a.translate(u.x,u.z),a.rotate(.785),a.fillStyle="#314364",a.fillRect(-.62,-.62,1.24,1.24),a.fillStyle="#8bfaff",a.fillRect(-.44,-.44,.88,.88),a.restore());for(let u of t.enemies)u.hp&&(u.elite?(a.save(),a.translate(u.x,u.z),a.fillStyle="#ffc554",a.strokeStyle="#553451",a.lineWidth=.32,a.stroke(Lf),a.fill(Lf),a.restore()):(p(u.x,u.z,.538,"#fff3d9"),p(u.x,u.z,.414,"#d94354")));for(let u of t.players)e.id!==u.id&&p(u.x,u.z,.58,"white");a.translate(e.x,e.z),a.rotate(-e.yaw),a.strokeStyle="white",a.lineWidth=.35,a.fillStyle="#272644",a.stroke(Df),a.fill(Df),a.restore()}var i_=["orbit-shell","halo-relay","echo-visor","thermal-collar","pioneer-vest","pulse-reader","prism-cell","drift-cargo","trek-boots","link-gloves","field-band","aether-ring","rare-earth-stone","elite-core","shard-knife","dusk-saber","orbit-guard"];function Uf(i){return`<img class="gear-art" src="./public/item-${i_[i]}.png" alt="" draggable="false">`}function Zl(i){let t=i?"r":"l";return`<svg viewBox="0 0 250 480" style="overflow:visible" class="grip ${i?"east":"west"}" aria-hidden="true">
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
  </svg>`}var ke=i=>document.getElementById(i),ri=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),s_=["\u0E42\u0E14\u0E21\u0E43\u0E2A\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2D\u0E2D\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E40\u0E02\u0E15\u0E2A\u0E1B\u0E2D\u0E23\u0E4C","\u0E2A\u0E48\u0E07\u0E15\u0E48\u0E2D\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07 Nova Pulse","\u0E40\u0E25\u0E19\u0E2A\u0E4C\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E17\u0E35\u0E48\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E23\u0E31\u0E01\u0E29\u0E32\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E02\u0E49\u0E32\u0E21\u0E40\u0E02\u0E15\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1A\u0E38\u0E41\u0E1C\u0E48\u0E19\u0E23\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E15\u0E31\u0E27\u0E25\u0E39\u0E01\u0E40\u0E23\u0E37\u0E2D \u0E0A\u0E48\u0E27\u0E22\u0E02\u0E22\u0E32\u0E22\u0E1E\u0E25\u0E31\u0E07 Nova Pulse","\u0E1A\u0E23\u0E23\u0E08\u0E38\u0E1C\u0E25\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E23\u0E30\u0E1A\u0E1A\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 Regen","\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32\u0E14\u0E49\u0E32\u0E19\u0E02\u0E49\u0E32\u0E07\u0E41\u0E25\u0E30\u0E2A\u0E19\u0E31\u0E1A\u0E40\u0E02\u0E48\u0E32\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E44\u0E01\u0E25","\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27\u0E43\u0E19\u0E01\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E41\u0E25\u0E30\u0E27\u0E34\u0E48\u0E07","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19","\u0E1B\u0E23\u0E31\u0E1A\u0E2A\u0E21\u0E14\u0E38\u0E25\u0E01\u0E32\u0E23\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39\u0E14\u0E49\u0E27\u0E22 Regen","\u0E2A\u0E48\u0E07 Elite Core \u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32 Quests \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19","\u0E40\u0E01\u0E47\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E25\u0E38\u0E48\u0E21\u0E1C\u0E25\u0E36\u0E01\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E19\u0E33\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E32\u0E23\u0E01\u0E33\u0E08\u0E31\u0E14 Elite \u0E43\u0E0A\u0E49\u0E2A\u0E48\u0E07\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Dusk Saber \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Shard Knife \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E27\u0E21\u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E21\u0E35\u0E14\u0E2B\u0E23\u0E37\u0E2D\u0E14\u0E32\u0E1A\u0E44\u0E14\u0E49\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E2D\u0E07\u0E41\u0E1A\u0E1A"],r_=["\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14","\u0E02\u0E2D\u0E07\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","Gears","\u0E02\u0E22\u0E30","\u0E02\u0E2D\u0E07\u0E40\u0E04\u0E27\u0E2A"],Nf=["\u0E0A\u0E37\u0E48\u0E2D","\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17","\u0E23\u0E32\u0E04\u0E32","\u0E04\u0E27\u0E32\u0E21\u0E41\u0E23\u0E23\u0E4C"],o_=[120,230,170,80,140,180,135,75,125,115,190,950,20,450,340,550,290],a_=[1,2,2,1,1,2,2,1,2,1,2,4,1,3,2,3,2],Jl=i=>Ot.items[i].price??o_[i]??0,Kl=i=>Ot.items[i].rarity??a_[i]??1,Ff=i=>i.slot?2:{usable:1,junk:3,quest:4}[i.category]??4;function Of(i,t,e){let n=null,s=!1,r,o=0,a=0,c="",f=0,l=h=>h===12?i().stone:h===13?i().cores:Number(i().owned.includes(h)),p=h=>Uf(h);function u(){let h=i();ke("mounts").innerHTML=Ai.map((v,y)=>{let g=h.gear.find(I=>Ot.items[I].slot===v),M=g!==void 0,w=v+" \xB7 "+(M?Ot.items[g].name:"\u0E27\u0E48\u0E32\u0E07"),C=g??(h.job&&y===5?15:h.job&&y===6?16:y);return`<button class="mount ${M?"on":""}" data-slot="${y}" ${M?'data-item="'+g+'"':""} title="${ri(w)}" aria-label="${ri(w)}">${p(C)}</button>`}).join(""),document.querySelectorAll(".mount").forEach(v=>v.onclick=()=>{let y=+v.dataset.slot,g=v.dataset.item??h.owned.find(M=>Ci(M,h.job)&&Ot.items[M].slot===Ai[y])??(h.job&&y===5?15:h.job&&y===6?16:y);m(Number(g))})}function m(h){Date.now()<o||(n=h,s=!1,_())}function x(){n=null,s=!1}function _(){let h=i(),v=ke("pageContent"),y=n;if(y!==null){let g=Ot.items[y],M=h.gear.includes(y),w=l(y),C=h.gear.find(A=>Ot.items[A].slot===g.slot&&A!==y),I=!w&&g.slot&&y!==11,S=g.slot?Qo[g.stat]+" +"+g.value:"\xD7 "+w,b=y>=14?"Vanguard":y===5||y===6?"Beginner":"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E";v.innerHTML=`<button class="return" id="inventoryBack">${Ye("back")} \u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32</button>
      <article class="item-info"><div class="item-figure" ${w?'data-item="'+y+'"':""}>${p(y)}</div>
      <div><small>${g.slot||"Quest item"} \xB7 ${b}</small><h3>${ri(g.name)}</h3>
      <b>${S}</b><p>${ri(g.description)}</p><small>${Jl(y)} Scandium \xB7 ${["","Common","Uncommon","Rare","Epic"][Kl(y)]}</small></div></article>
      <p class="description">${ri(s_[y]||g.description)}${C!==void 0?" \xB7 \u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E08\u0E30\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48 "+ri(Ot.items[C].name):""}</p>
      ${s?`<div role="alertdialog" aria-label="\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E17\u0E34\u0E49\u0E07" class="discard-box"><b>\u0E17\u0E34\u0E49\u0E07 ${ri(g.name)} 1 \u0E0A\u0E34\u0E49\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48</b>
      <p>\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E08\u0E30\u0E16\u0E39\u0E01\u0E25\u0E1A\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E41\u0E25\u0E30\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32 \u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49</p><div class="row"><button class="sub" id="keep">\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</button><button class="main hot" id="discard">\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E17\u0E34\u0E49\u0E07</button></div></div>`:`<div class="row info-actions">${w?'<button id="askDrop" class="sub">\u0E17\u0E34\u0E49\u0E07\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21</button>':""}
      <button class="main" id="equip" ${I?"disabled":""}>${I?"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E43\u0E19\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32":!w||!g.slot?"\u0E14\u0E39\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08":M?"\u0E16\u0E2D\u0E14\u0E2D\u0E2D\u0E01":"\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"}</button></div>`}`,ke("inventoryBack").onclick=()=>{x(),_()},s?(ke("keep").onclick=()=>{s=!1,_()},ke("discard").onclick=()=>{t({cmd:"discard",id:y,confirm:!0}),x(),_()},ke("keep").focus()):(ke("askDrop")&&(ke("askDrop").onclick=()=>{s=!0,_()}),ke("equip").onclick=()=>w&&g.slot?t({cmd:"gear",id:y,equip:!M}):e(2))}else{let g=(S,b)=>Ot.items[S].name.localeCompare(Ot.items[b].name),M=S=>Ff(Ot.items[S])*100+Ai.indexOf(Ot.items[S].slot),w=[g,(S,b)=>M(S)-M(b),(S,b)=>Jl(b)-Jl(S),(S,b)=>Kl(b)-Kl(S)],C=[...h.owned.filter(S=>Ci(S,h.job)),12,13].filter(S=>{let b=Ot.items[S];return l(S)&&(!a||Ff(b)===a)&&(a!==2||!c||b.slot===c)}).sort((S,b)=>w[f](S,b)||g(S,b)),I=S=>{let b=Ot.items[S],A=h.gear.includes(S);return`<button class="stored ${A?"equipped":""}" data-item="${S}" data-gear="${S}" title="${ri(b.name)}" aria-label="${ri(b.name)}${A?" \u0E2A\u0E27\u0E21\u0E2D\u0E22\u0E39\u0E48":""}">${p(S)}${b.slot?"":"<b>\xD7 "+l(S)+"</b>"}</button>`};v.innerHTML=`<div class="filters">${r_.map((S,b)=>`<button data-filter="${b}" aria-pressed="${a===b}">${S}</button>`).join("")}</div>
        <div class="sortRow">${a===2?`<select id="gearSlot" aria-label="\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"><option value="">\u0E17\u0E38\u0E01\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07</option>${Ai.map(S=>`<option ${c===S?"selected":""}>${S}</option>`).join("")}</select>`:`<small>${C.length} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23</small>`}
        <button id="sortBag">\u0E40\u0E23\u0E35\u0E22\u0E07\u0E15\u0E32\u0E21${Nf[f]}</button></div>
        ${C.length?`<div class="pack">${C.map(I).join("")}</div>`:'<p class="emptyBag">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E43\u0E19\u0E2B\u0E21\u0E27\u0E14\u0E19\u0E35\u0E49</p>'}
        <p>\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 \xB7 \u0E25\u0E32\u0E01\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48</p>`,v.querySelectorAll("[data-item]").forEach(S=>S.onclick=()=>m(+S.dataset.item)),v.querySelectorAll("[data-filter]").forEach(S=>S.onclick=()=>{a=+S.dataset.filter,c="",_()}),ke("gearSlot")&&(ke("gearSlot").onchange=S=>{c=S.target.value,_()}),ke("sortBag").onclick=()=>{f=(f+1)%Nf.length,_()}}ke("readout").scrollTop=0}function d(){let h=ke("body");r=null,a=0,c="";let v=ke("readout");v.addEventListener("click",g=>{Date.now()<o&&g.stopImmediatePropagation()},!0),h.onpointerdown=g=>{if(r||g.button!==0||g.target.closest("select"))return;o=0;let M=g.target.closest("[data-item]"),w=v.contains(g.target);if(!w&&!M)return;let C=M&&!s&&l(+M.dataset.item)?+M.dataset.item:null;g.target.setPointerCapture(g.pointerId),r={x:g.clientX,y:g.clientY,id:C,from:!!M?.hasAttribute("data-slot"),pid:g.pointerId,scroll:w,top:v.scrollTop,el:M}};let y=g=>{if(!r||g.pointerId!==r.pid)return;let M=r;if(r=null,!M.ghost&&!M.panning||(o=Date.now()+210,M.panning)||(M.ghost.remove(),h.classList.remove("dragging"),h.querySelectorAll(".valid,.over").forEach(C=>C.classList.remove("valid","over")),g.type!=="pointerup"))return;let w=document.elementFromPoint(g.clientX,g.clientY);if(w?.closest(".bio")){let C=w.closest("[data-slot]")?.dataset.slot;Ot.items[M.id].slot&&(C===void 0||Ai[C]===Ot.items[M.id].slot)&&t({cmd:"gear",id:M.id,equip:!0})}else M.from&&w?.closest("#readout")&&t({cmd:"gear",id:M.id,equip:!1})};h.onpointermove=g=>{if(!r||g.pointerId!==r.pid)return;if(!r.ghost){if(!r.panning&&Math.hypot(g.clientX-r.x,g.clientY-r.y)<8)return;if(r.scroll&&(r.panning||r.id===null||v.scrollHeight>v.clientHeight&&Math.abs(g.clientY-r.y)>Math.abs(g.clientX-r.x))){r.panning=!0,v.setPointerCapture(g.pointerId),v.scrollTop=r.top+r.y-g.clientY;return}if(r.id===null)return;r.el.setPointerCapture(g.pointerId);let w=r.ghost=document.createElement("div");w.className="held-item",w.innerHTML=p(r.id),h.append(w),h.classList.add("dragging"),h.querySelector('[data-slot="'+Ai.indexOf(Ot.items[r.id].slot)+'"]')?.classList.add("valid")}let M=h.getBoundingClientRect();r.ghost.style.transform="translate("+(g.clientX-M.left-31)+"px,"+(g.clientY-M.top-31)+"px)"},h.onpointercancel=h.onpointerup=y,h.onlostpointercapture=g=>{g.buttons||y(g)}}return{render:_,reset:x,ring:u,bind:d}}var we=i=>document.getElementById(i),c_=["Inventory","Stats","Quests","Skills"],l_=["Inventory","Stats","Research log","Skills"],h_=["star-punch","nova-pulse","regen"],jl=i=>`<img class="tablet-icon" src="public/tablet-${i}.png" alt="" draggable="false">`,oa=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Bf({view:i,client:t,self:e,close:n,navigate:s}){let r=i.options,o=t.send,a=0,c,f=Of(e,o,_),l=()=>{let g=e();we("career").textContent=Ws[g.job],we("owner").textContent=g.name,we("level").textContent="Lv. "+g.lv;for(let M of["scandium","yttrium"])we(M).textContent=(t.wallet?.[M]??0).toLocaleString("en-US");we("life")&&(we("life").textContent=Math.ceil(g.hp)+" / "+wn(g.lv))};function p(g){let M=e(),w=t.state.enemies.filter(S=>S.hp&&!!S.elite==(g===2)),C=M.lv+(g===2?3:0),I=S=>Math.max(0,S.level-C)*120+Math.hypot(S.x-M.x,S.z-M.z);return w.sort((S,b)=>I(S)-I(b))[0]}function u(){let g=e();we("pageContent").innerHTML=`<div class="taskList">${Ot.quests.map(M=>{let w=g[M.field],C=w>=M.goal,I=M.id&&!C?p(M.id):null,S=I?" \xB7 "+oa(Ot.monsters[I.type].name)+" Lv. "+I.level:"";return`<div class="record"><div class="row"><b>${oa(M.name)}</b><strong>+${M.xp} XP</strong></div>
       <p>${oa(M.objective)} \xB7 ${Math.min(w,M.goal)} / ${M.goal}${S}</p>
       <div class="row"><div class="meter"><i style="width:${Math.min(w/M.goal,1)*100}%"></i></div>
       <button class="main ${C?"hot":""}" ${M.id===0?'id="navigate"':""} data-job="${M.id}">${M.id===0?C?"\u0E44\u0E1B\u0E2A\u0E48\u0E07\u0E17\u0E35\u0E48\u0E10\u0E32\u0E19":"\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19":C?"\u0E23\u0E31\u0E1A\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25":I?M.id===2?"\u0E04\u0E49\u0E19\u0E2B\u0E32 Elite":"\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22":"\u0E23\u0E2D\u0E40\u0E01\u0E34\u0E14\u0E43\u0E2B\u0E21\u0E48"}</button></div></div>`}).join("")}</div><p>\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22\u0E41\u0E25\u0E49\u0E27 ${g.research} \u0E04\u0E23\u0E31\u0E49\u0E07 \xB7 \u0E2A\u0E48\u0E07 Elite Core \u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A Aether Ring</p>`,we("navigate").onclick=s;for(let M of[1,2])document.querySelector('[data-job="'+M+'"]').onclick=()=>{let w=e(),C=Ot.quests[M];if(w[C.field]>=C.goal)o({cmd:"claim",id:M});else{let I=p(M);if(!I){h();return}o({cmd:"attack",id:I.id}),n()}}}function m(){let g=e();we("pageContent").innerHTML=`<div class="row"><b>\u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D</b><strong>${g.sp} \u0E41\u0E15\u0E49\u0E21</strong></div>
      <div class="taskList">${Ot.skills.map(M=>`<div class="line">
       <div class="ability ability${M.id}">${jl(h_[M.id])}</div><div><b>${oa(M.name)} \xB7 Lv. ${g.ranks[M.id]} / ${M.max_rank}</b>
        <p>${["\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E1E\u0E25\u0E31\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27","\u0E1F\u0E37\u0E49\u0E19 HP"][M.id]} ${ii(g,M.id)} \xB7 ${M.cooldown} \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35</p></div>
       <button class="main upgrade" ${g.sp<1||g.ranks[M.id]>=M.max_rank?"disabled":""}>${g.ranks[M.id]>=M.max_rank?"MAX":"+1"}</button></div>`).join("")}</div>
      <p>\u0E17\u0E38\u0E01\u0E40\u0E25\u0E40\u0E27\u0E25\u0E17\u0E35\u0E48\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E30\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21 \u0E2D\u0E31\u0E1B\u0E2A\u0E01\u0E34\u0E25\u0E44\u0E14\u0E49\u0E08\u0E19\u0E16\u0E36\u0E07\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14</p>`,document.querySelectorAll(".upgrade").forEach((M,w)=>M.onclick=()=>{o({cmd:"up",id:w}),M.disabled=!0})}function x(){let g=e(),M=ff(g),w=(C,I)=>`<div class="line"><span>${C}</span><b>${I}</b></div>`;we("pageContent").innerHTML=`<h3>Basic Stats</h3>
      <div class="statGrid">${w("HP",'<span id="life"></span>')}${w("XP",g.xp+" / "+ss(g.lv))}
      ${w("ATK",M.atk)}${w("DEF",M.def)}${w("SPD",M.speed+"%")}${w("Skill Points",g.sp)}</div>
      <h3>Stats Info</h3><p>\u0E04\u0E48\u0E32\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19\u0E23\u0E27\u0E21\u0E40\u0E25\u0E40\u0E27\u0E25\u0E41\u0E25\u0E30\u0E2A\u0E01\u0E34\u0E25 + \u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E08\u0E32\u0E01\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C</p>
      ${Object.entries(Qo).map(([C,I])=>{let S={atk:M.atk,def:M.def,speed:M.speed,pulse:ii(g,1),heal:ii(g,2)}[C],b=Ei(g,C);return w(I,S-b+" + "+b+" = "+S)}).join("")}`,l()}function _(g){f.reset(),a=g,r.pose="idle",r.elevation=0,we("sectionTitle").textContent=l_[g],document.querySelectorAll("[data-tab]").forEach(M=>M.setAttribute("aria-pressed",Number(M.dataset.tab)===g)),we("mounts").hidden=g!==0,we("pageContent").className="tab"+g,we("readout").scrollTop=0,h()}let d=g=>[...g.gear,"/",g.sp,...g.ranks,g.lv,g.xp,g.stone,g.cores,g.kills,g.research,g.owned.length,g.job,a===2?t.state.enemies.filter(M=>M.hp).length:0].join(":");function h(){c=d(e()),f.ring(),[f.render,x,u,m][a]()}function v(){we("owner")&&(l(),d(e())!==c&&h())}function y(g=0){we("panel").dataset.theme=Tn("tabletTheme",0),we("body").innerHTML=`
    ${Zl(!1)}${Zl(!0)}
    <div class="case"><div class="screen">
      <header><h2><img src="public/reo.svg" alt="">My Tablet</h2>
      <nav>${c_.map((M,w)=>`<button data-tab="${w}">${jl(M.toLowerCase())}${M}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${Ye("close")}</button></header>
      <div class="readings">
        <section class="bio">
          <div class="pilot"><div class="row"><strong id="owner"></strong><b id="level"></b></div><span id="career"></span></div>
          <div class="studio"><canvas id="studio" width="530" height="780"></canvas>
          <div id="mounts"></div></div>
        </section>
        <section id="readout"><div class="readout-title row"><h3 id="sectionTitle"></h3><div id="wallet">${["Scandium","Yttrium"].map(M=>`<div title="${M}">${jl(M.toLowerCase())}<span>${M}</span><b id="${M.toLowerCase()}"></b></div>`).join("")}</div></div>
        <div id="pageContent"></div></section>
      </div>
    </div></div>`,f.bind(),r.angle=0,r.studio=!0,o({cmd:"tablet",open:!0}),we("sleep").onclick=n,document.querySelectorAll("[data-tab]").forEach(M=>M.onclick=()=>_(Number(M.dataset.tab))),l(),_(g)}return{open:y,update:v}}var mt=i=>document.getElementById(i),Ql=["attack","pulse","heal"];function zf(i,t,e,n,s){let r=mt("panel"),o=mt("body"),a=i.options,c=[],f=t.send,l="";function p(){if(l!=="tablet"||matchMedia("(prefers-reduced-motion: reduce)").matches)return r.close();r.classList.contains("lowering")||(r.classList.add("lowering"),Promise.allSettled(r.getAnimations().map(A=>A.finished)).then(()=>r.close()))}r.oncancel=A=>{A.preventDefault(),p()};function u(A,L,D){o.onpointerdown=o.onpointermove=o.onpointerup=o.onpointercancel=o.onlostpointercapture=null,l=A,r.className=A,r.querySelector("h2").textContent=L,o.innerHTML=D,r.open||r.showModal(),window.dispatchEvent(new Event("stopmovement"))}mt("close").onclick=p,r.onclose=()=>{l==="tablet"&&f({cmd:"tablet",open:!1}),a.studio=!1,l="",o.innerHTML=""},r.onclick=A=>{let L=r.getBoundingClientRect();(A.clientX<L.left||A.clientX>L.right||A.clientY<L.top||A.clientY>L.bottom)&&p()};function m(){let A=e();if(A.stone>=Ot.quests[0].goal)f({cmd:"lab"});else{let L=t.state.nodes.filter(D=>D.time<=0).sort((D,O)=>Jt(D,A)-Jt(O,A))[0];L?f({cmd:"collect",id:L.id}):n("\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E15\u0E31\u0E27\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}p()}let x=Bf({view:i,client:t,self:e,close:p,navigate:m});function _(A){u("tablet","My Tablet",""),x.open(A)}let d=()=>_(0),h=d,v=()=>_(2),y=()=>_(3);function g(){u("mapPanel","\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E14\u0E32\u0E27 Rara",`
      <canvas id="largeMap" width="760" height="880"></canvas>
      <p>\u0E41\u0E15\u0E30\u0E1A\u0E19\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19 \u0E08\u0E38\u0E14\u0E2A\u0E35\u0E41\u0E14\u0E07\u0E04\u0E37\u0E2D\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15 \u0E14\u0E32\u0E27\u0E2A\u0E35\u0E17\u0E2D\u0E07\u0E04\u0E37\u0E2D Elite \u0E1C\u0E25\u0E36\u0E01\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E04\u0E37\u0E2D\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2B\u0E34\u0E19</p>
      <button class="main" id="home">\u0E40\u0E14\u0E34\u0E19\u0E01\u0E25\u0E31\u0E1A Aurora Base</button>`),mt("home").onclick=()=>{f({cmd:"home"}),p()},mt("largeMap").onclick=A=>{let L=A.target.getBoundingClientRect(),D=Math.min(L.width/760,L.height/880)*10,O=(A.clientX-L.left-L.width/2)/D,Z=(A.clientY-L.top-L.height/2)/D-13;f({cmd:"go",x:O,z:Z}),i.markerAt({x:O,z:Z}),p()}}function M(){let A=e(),L=(D,O)=>O.map((Z,W)=>`<button class="swatch ${A[D]===W?"current":""}" data-field="${D}" data-choice="${W}" style="background:${Z}" aria-label="${D} ${W+1}"></button>`).join("");mt("appearance").innerHTML=`<div class="col">
      <div class="row"><input id="name" maxlength="14" aria-label="\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19"><button id="rename" class="main">\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D</button></div>
      <div class="line">\u0E0A\u0E38\u0E14\u0E2A\u0E33\u0E23\u0E27\u0E08<div class="row">${L("suit",qs.map(D=>D[0]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E21<div class="row">${L("hairId",Ol.map(D=>D[1]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E34\u0E27<div class="row">${L("skin",is)}</div></div>
      ${[["haircut","\u0E17\u0E23\u0E07\u0E1C\u0E21",nf],["faceId","\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32",sf],["job","\u0E2D\u0E32\u0E0A\u0E35\u0E1E",Ws]].map(([D,O,Z])=>`<div class="line picker"><label for="${D}">${O}</label><div>
        <button aria-label="${O}\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32" data-step="-1">${Ye("back")}</button>
        <select id="${D}">${Z.map((W,it)=>'<option value="'+it+'" '+(it===A[D]?"selected":"")+">"+(D==="job"?"":String(it+1).padStart(2,"0")+" \xB7 ")+W+"</option>").join("")}</select>
        <button aria-label="${O}\u0E16\u0E31\u0E14\u0E44\u0E1B" data-step="1">${Ye("next")}</button></div></div>`).join("")}
      <button class="main hot" id="done">\u0E01\u0E25\u0E31\u0E1A\u0E2A\u0E39\u0E48\u0E40\u0E01\u0E21</button></div>`;for(let D of["haircut","faceId","job"]){let O=mt(D);O.onchange=()=>f(D==="job"?{cmd:D,id:+O.value}:{cmd:"look",[D]:+O.value});for(let Z of O.parentNode.querySelectorAll("button"))Z.onclick=()=>{O.selectedIndex=(O.selectedIndex+ +Z.dataset.step+O.length)%O.length,O.onchange()}}mt("name").value=A.name,mt("rename").onclick=()=>{let D=mt("name").value.trim();/^[\p{L}\p{M}0-9_]{2,14}$/u.test(D)?(f({cmd:"look",name:D}),mt("rename").textContent="\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27"):(mt("name").setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),mt("name").reportValidity())},mt("name").oninput=()=>{mt("name").setCustomValidity(""),mt("rename").textContent="\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D"},mt("done").onclick=p,document.querySelectorAll(".swatch").forEach(D=>D.onclick=()=>{let{field:O,choice:Z}=D.dataset;f({cmd:"look",[O]:Number(Z)}),D.parentElement.querySelector(".current")?.classList.remove("current"),D.classList.add("current")})}function w(){let A=["\u0E21\u0E48\u0E27\u0E07\u0E25\u0E32\u0E40\u0E27\u0E19\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E1F\u0E49\u0E32\u0E17\u0E30\u0E40\u0E25","\u0E40\u0E02\u0E35\u0E22\u0E27\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C","\u0E0A\u0E21\u0E1E\u0E39\u0E01\u0E38\u0E2B\u0E25\u0E32\u0E1A","\u0E2A\u0E49\u0E21\u0E2D\u0E33\u0E1E\u0E31\u0E19","\u0E01\u0E23\u0E21\u0E17\u0E48\u0E32","\u0E21\u0E48\u0E27\u0E07\u0E25\u0E32\u0E22\u0E08\u0E38\u0E14","\u0E40\u0E02\u0E35\u0E22\u0E27\u0E25\u0E32\u0E22\u0E17\u0E32\u0E07"];u("prefs","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E41\u0E25\u0E30\u0E27\u0E34\u0E18\u0E35\u0E40\u0E25\u0E48\u0E19",`
      <div class="line"><b>\u0E04\u0E38\u0E13\u0E20\u0E32\u0E1E\u0E20\u0E32\u0E1E</b><select id="quality"><option value="high">\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14</option><option value="low">\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19</option></select></div>
      <div class="line"><b>\u0E23\u0E30\u0E22\u0E30\u0E01\u0E25\u0E49\u0E2D\u0E07</b><button class="sub" id="minus" aria-label="\u0E0B\u0E39\u0E21\u0E2D\u0E2D\u0E01"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16"/></svg></button><b id="zoom"></b><button class="sub" id="plus" aria-label="\u0E0B\u0E39\u0E21\u0E40\u0E02\u0E49\u0E32"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16M12 4v16"/></svg></button></div>
      <div class="line"><b>\u0E21\u0E38\u0E21\u0E01\u0E25\u0E49\u0E2D\u0E07</b><button class="sub" id="leftTurn" aria-label="\u0E2B\u0E21\u0E38\u0E19\u0E0B\u0E49\u0E32\u0E22">${Ye("rotate")}</button><button class="sub" id="reset">\u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15</button><button class="sub" id="rightTurn" aria-label="\u0E2B\u0E21\u0E38\u0E19\u0E02\u0E27\u0E32">${Ye("rotate")}</button></div>
      <details><summary>Styles \xB7 \u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23</summary><div id="appearance"></div></details>
      <details><summary>\u0E2A\u0E35 My Tablet</summary><div class="themes">${A.map((D,O)=>`<button data-theme="${O}" aria-pressed="${Tn("tabletTheme",0)===O}">${D}</button>`).join("")}</div></details>
      <p>\u0E01\u0E14 WASD \u0E2B\u0E23\u0E37\u0E2D\u0E1B\u0E38\u0E48\u0E21\u0E25\u0E39\u0E01\u0E28\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E01\u0E14 Shift \u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E34\u0E48\u0E07 \u0E1A\u0E19\u0E21\u0E37\u0E2D\u0E16\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E08\u0E2D\u0E22\u0E17\u0E32\u0E07\u0E0B\u0E49\u0E32\u0E22 \u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E34\u0E48\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</p>
      <p>\u0E41\u0E15\u0E30\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E14 Space \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E42\u0E08\u0E21\u0E15\u0E35\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07 \u0E40\u0E14\u0E34\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 \u0E01\u0E14 1 \u0E43\u0E0A\u0E49 Nova Pulse \u0E41\u0E25\u0E30 2 \u0E1F\u0E37\u0E49\u0E19\u0E1E\u0E25\u0E31\u0E07 \u0E01\u0E14 X \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E01\u0E32\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E01\u0E47\u0E1A\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E04\u0E49\u0E32\u0E07\u0E41\u0E25\u0E49\u0E27\u0E25\u0E32\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E38\u0E19\u0E01\u0E25\u0E49\u0E2D\u0E07 \u0E0B\u0E39\u0E21\u0E14\u0E49\u0E27\u0E22\u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C\u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E2A\u0E2D\u0E07\u0E19\u0E34\u0E49\u0E27\u0E1A\u0E19\u0E08\u0E2D\u0E2A\u0E31\u0E21\u0E1C\u0E31\u0E2A</p>
      <p>\u0E41\u0E15\u0E30\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22 \u0E41\u0E15\u0E30\u0E23\u0E39\u0E1B\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E14 C \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15\u0E41\u0E25\u0E30\u0E08\u0E31\u0E14\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C</p>
      <div class="row"><b>Rara Earth Online</b><small id="online"></small></div>`),M();let L;o.onpointerdown=D=>{D.pointerType!=="mouse"||D.button||D.target.closest("input,select")||(L={y:D.clientY,top:r.scrollTop},D.target.setPointerCapture(D.pointerId))},o.onpointermove=D=>{!L||Math.abs(D.clientY-L.y)<6||(o.setPointerCapture(D.pointerId),r.scrollTop=L.top+L.y-D.clientY)},o.onpointercancel=o.onpointerup=()=>{L=null};for(let D of o.querySelectorAll("[data-theme]"))D.onclick=()=>{rs("tabletTheme",+D.dataset.theme);for(let O of D.parentElement.children)O.setAttribute("aria-pressed",O===D)};mt("quality").value=a.quality,mt("quality").onchange=D=>{a.quality=D.target.value,i.resize(),rs("quality",a.quality)},mt("leftTurn").onclick=()=>a.yaw-=Math.PI/4,mt("rightTurn").onclick=()=>a.yaw+=Math.PI/4,mt("reset").onclick=()=>{a.zoom=1,a.yaw=0},mt("minus").onclick=()=>a.zoom=Math.max(.44,a.zoom-.125),mt("plus").onclick=()=>a.zoom=Math.min(1.75,a.zoom+.125)}function C(){u("chatPanel","\u0E41\u0E0A\u0E15\u0E43\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48",'<div id="messages"></div><form id="sendChat" class="row"><input id="message" maxlength="100" autocomplete="off" placeholder="\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u2026" aria-label="\u0E41\u0E0A\u0E15"><button class="main">\u0E2A\u0E48\u0E07</button></form>');function A(){let L=mt("messages");L.replaceChildren(),c.length||(L.textContent=t.mode==="online"?"\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19\u0E43\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48 "+t.state.players.length+" \u0E04\u0E19":"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27");for(let D of c){let O=document.createElement("div");O.textContent=D,L.appendChild(O)}L.scrollTop=L.scrollHeight}A(),mt("message").focus(),mt("sendChat").onsubmit=L=>{L.preventDefault();let D=mt("message").value.trim();D&&f({cmd:"say",text:D}),mt("message").value=""}}let I={bag:h,skills:y,profile:d,quest:v,settings:w,radar:g,chat:C};for(let[A,L]of Object.entries(I))mt(A).onclick=L;function S(A){let L=A.name+"  \xB7  "+A.text;if(c.push(L),c.length>45&&c.shift(),l==="chatPanel"){let D=document.createElement("div");D.textContent=L,mt("messages").appendChild(D),mt("messages").scrollTop=mt("messages").scrollHeight}else A.id!==t.id&&n(L.slice(0,35))}function b(){if(!r.open)return;let A=e();l==="tablet"&&x.update(),l==="mapPanel"&&ra(mt("largeMap"),t.state,A,0,!0),l==="prefs"&&(mt("zoom").textContent=Math.round(a.zoom*100)+"%",mt("online").textContent=t.mode==="online"?t.state.players.length+" \u0E04\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C":"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27")}return{update:b,line:S}}wf();var hn;try{hn=Sf(mt("game"))}catch(i){throw mt("load").textContent="\u0E40\u0E1B\u0E34\u0E14\u0E09\u0E32\u0E01 3D \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E42\u0E1B\u0E23\u0E14\u0E43\u0E0A\u0E49\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E17\u0E35\u0E48\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A WebGL 2",i}var Ve=hn.options;Ve.quality=Tn("quality",Ve.quality);hn.resize();var qf=matchMedia("(pointer:coarse)").matches||innerWidth<740,oi,Ar=Tn("sound",!0);function Fn(i,t=i,e=.137,n=.063){if(!Ar||!oi)return;let s=oi.createOscillator(),r=oi.createGain(),o=oi.currentTime;s.type="sine",s.frequency.setValueAtTime(i,o),s.frequency.exponentialRampToValueAtTime(t,o+e),r.gain.setValueAtTime(.001,o),r.gain.exponentialRampToValueAtTime(n,o+.011),r.gain.exponentialRampToValueAtTime(.001,o+e),s.connect(r).connect(oi.destination),s.start(),s.stop(o+e)}function Yf(){!oi&&window.AudioContext&&(oi=new AudioContext),oi?.state==="suspended"&&oi.resume()}addEventListener("pointerdown",i=>{Yf(),i.target.closest("button")&&Fn(480,760,.096,.036)});function $f(){mt("audio").innerHTML=Ye(Ar?"audio":"mute")}$f();mt("audio").onclick=()=>{Ar=!Ar,rs("sound",Ar),$f(),Fn(580,822)};var xe=Rf(u_),os=xe.send,Ii=()=>xe.state?.players.find(i=>i.id===xe.id),Zf=zf(hn,xe,Ii,Rr,Fn),Ri=null,eh=!1,kf="",Vf=0,Cr=new Map;function Rr(i){let t=document.createElement("div");t.className="notice",t.textContent=i,mt("notices").appendChild(t),mt("notices").childElementCount>3&&mt("notices").firstChild.remove(),setTimeout(()=>t.remove(),2500)}function ca(i,t,e,n,s,r){let o=Cr.get(i);o||(o=document.createElement("div"),o.className="label "+t,mt("labels").appendChild(o),Cr.set(i,o)),o.dataset.text!==e&&(o.textContent=e,o.dataset.text=e);let a=hn.place(n,r,s);return o.style.transform="translate("+Math.round(a.x)+"px,"+Math.round(a.y)+"px) translate(-50%,-100%)",o.hidden=!1,o}function u_(i){if(i.kind==="chat"){Zf.line(i);return}if(!(i.id!==xe.id&&i.kind!=="damage"&&i.kind!=="pulse"))if(hn.effect(i),["xp","damage","hurt","heal"].includes(i.kind)){let t=Symbol(),e=ca(t,"gain "+i.kind,i.text,i.x,i.kind==="damage"?1.82:i.kind==="xp"?3.63:3,i.z);setTimeout(()=>{Cr.delete(t),e.remove()},950),i.kind==="damage"&&Fn(234,57,.158,.114),i.kind==="hurt"&&Fn(166,85),i.kind==="heal"&&Fn(315,977,.39)}else i.kind==="pulse"?Fn(877,155,.393):(Rr(i.text),(i.kind==="level"||i.kind==="loot")&&(Fn(661,674),setTimeout(()=>Fn(891,948,.2),127),i.kind==="level"&&setTimeout(()=>Fn(1347,1350,.4),266)))}function f_(i){let t=xe.state.nodes.find(e=>!e.time&&Jt(e,i)<2.07);return t?{cmd:"collect",id:t.id,text:"\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:Jt(i,ae)<2.37&&i.stone>=Ot.quests[0].goal?{cmd:"lab",text:"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:null}mt("action").onclick=()=>{Ri&&os(Ri)};function Jf(i,t){!Ii()||Ii().dead||(os(i===2?{cmd:"heal"}:{cmd:"attack",id:t,skill:i}),i!==2&&ei(Ii())&&Rr("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22"))}Ql.forEach((i,t)=>mt(i).onclick=()=>Jf(t));mt("sit").onclick=()=>os({cmd:"sit"});var ci=mt("game"),Hf=Pf(ci),On=null,ai=null,Ys=null;function Kf(i,t){let e=null,n=1/0,s=(r,o,a)=>{if(r.hp===0||r.time>0)return;let c=hn.place(r.x,r.z,o),f=hn.place(r.x,r.z,0),l=Math.max(qf?30:16,Math.abs(f.y-c.y)*a),p=Math.hypot((c.x-i)*1.19,c.y-t)/l;p<=1&&p<n&&(n=p,e=r)};for(let r of xe.state.enemies)s(r,r.elite?1.12:.828,1.22);for(let r of xe.state.nodes)s(r,.71,1.17);return s(ae,1,1),e}var Bn=new Map,Zs,jf=()=>{let[i,t]=Bn.values();return Math.hypot(i.x-t.x,i.y-t.y)};ci.oncontextmenu=i=>i.preventDefault();ci.onpointerdown=i=>{if(i.pointerType==="touch"&&(Bn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Bn.size>=2)){On=null,Zs={size:Math.max(jf(),8),zoom:Ve.zoom};return}i.button===2?(On=null,ai={x:i.clientX,yaw:Ve.yaw},ci.setPointerCapture(i.pointerId)):i.button===0&&(On=[i.clientX,i.clientY])};ci.onpointermove=i=>{Bn.has(i.pointerId)&&Bn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Zs&&Bn.size>=2&&(Ve.zoom=Math.max(.44,Math.min(1.75,Zs.zoom*jf()/Zs.size))),ai&&(Ve.yaw=ai.yaw-(i.clientX-ai.x)*.008),i.pointerType==="mouse"&&(Ys={x:i.clientX,y:i.clientY})};ci.onpointerleave=()=>{Ys=null};ci.onlostpointercapture=ci.onpointercancel=i=>{Bn.delete(i.pointerId),Bn.size<2&&(Zs=null),ai=null,On=null};ci.onpointerup=i=>{if(Bn.delete(i.pointerId),Bn.size<2&&(Zs=null),ai||i.button!==0){ai=null,On=null;return}if(!On||!Ii())return;let t=i.clientX,e=i.clientY;if(Math.hypot(On[0]-t,On[1]-e)>20){On=null;return}On=null;let n=hn.unproject(t,e),s=Kf(t,e);s?s===ae?Ii().stone<Ot.quests[0].goal?mt("quest").click():os({cmd:"lab"}):s.hp?Jf(0,s.id):os({cmd:"collect",id:s.id}):(os({cmd:"go",x:n.x,z:n.z}),hn.markerAt(n))};mt("game").onwheel=i=>{Ve.zoom=Math.max(.44,Math.min(1.75,Ve.zoom-Math.sign(i.deltaY)*Math.min(.11,Math.abs(i.deltaY)*.002)))};var Ir=new Set,d_=["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"],Pi=mt("pad"),$s=null,Gf="",th=0;function Pr(i=!1){let t=(f,l)=>Ir.has(f)||Ir.has(l)?1:0,e=$s?.x??t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),n=$s?.z??t("KeyS","ArrowDown")-t("KeyW","ArrowUp"),s=$s?.run??!!t("ShiftLeft","ShiftRight"),r=e*Math.cos(Ve.yaw)+n*Math.sin(Ve.yaw),o=n*Math.cos(Ve.yaw)-e*Math.sin(Ve.yaw),a={cmd:"move",x:r,z:o,run:s},c=r||o?JSON.stringify(a):"";c===Gf&&(!c||performance.now()-th<186)||!i&&$s&&performance.now()-th<47||(Gf=c,th=performance.now(),os(a))}function nh(){Ir.clear(),$s=null,Pi.firstElementChild.style.transform="",Pr(!0)}function Qf(i){let t=Pi.getBoundingClientRect(),e=t.width*.364,n=(i.clientX-t.left-t.width/2)/e,s=(i.clientY-t.top-t.height/2)/e,r=Math.hypot(n,s),o=Math.max(1,r);$s={x:n/o,z:s/o,run:r>.76},Pi.firstElementChild.style.transform="translate("+n/o*e+"px,"+s/o*e+"px)",Pr()}Pi.onpointerdown=i=>{Pi.setPointerCapture(i.pointerId),Qf(i)};Pi.onpointermove=i=>{Pi.hasPointerCapture(i.pointerId)&&Qf(i)};Pi.onlostpointercapture=nh;addEventListener("blur",nh);addEventListener("stopmovement",nh);addEventListener("keydown",i=>{if(!Ii()||mt("panel").open||i.ctrlKey||i.altKey||i.metaKey)return;if(Yf(),d_.includes(i.code)){i.preventDefault(),Ir.add(i.code),Pr();return}if(i.repeat)return;let t={KeyX:"sit",KeyB:"bag",KeyK:"skills",KeyM:"radar",KeyC:"profile",Enter:"chat",Escape:"settings",Space:"attack",Digit1:"pulse",Digit2:"heal",KeyF:"action"}[i.code];t&&(i.preventDefault(),mt(t).click())});addEventListener("keyup",i=>{Ir.delete(i.code)&&Pr()});var En=(i,t)=>{mt(i).textContent!==t&&(mt(i).textContent=t)},aa=!1;function p_(i){eh||(mt("load").hidden=!0,mt("hud").hidden=!1,mt("tip").innerHTML=qf?"\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E08\u0E2D\u0E22\u0E0B\u0E49\u0E32\u0E22":"<kbd>W A S D</kbd> \u0E40\u0E14\u0E34\u0E19 &nbsp; <kbd>Shift</kbd> \u0E27\u0E34\u0E48\u0E07 &nbsp; \xB7 &nbsp; \u0E04\u0E25\u0E34\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19",eh=!0,Vf=performance.now()),kf!==xe.mode&&(xe.mode==="reconnecting"&&Rr("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48\u2026"),xe.mode==="solo"&&location.protocol!=="file:"&&Rr("\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27"),kf=xe.mode),mt("tip").style.opacity=i.walk>.25||i.sit||performance.now()-Vf>17e3?0:1,En("playerName",i.name),En("jobName",Ws[i.job]);let t=["slash","thrust"].includes(Ko(i))?"blade":"fist";if(mt("attack").dataset.icon!==t&&(mt("attack").querySelector("svg").outerHTML=Ye(t),mt("attack").dataset.icon=t),(Ys||ai)&&!mt("panel").open){let n=Ys&&Kf(Ys.x,Ys.y);Hf(ai?"rotate":n?.hp?"enemy":n&&n!==ae?"loot":"hand",performance.now())}else Hf("hand",0);En("lv","Lv. "+i.lv),En("hp",Math.ceil(i.hp)+" / "+wn(i.lv)),En("xp",i.xp+" / "+ss(i.lv)),document.querySelector(".health i").style.width=100*i.hp/wn(i.lv)+"%",document.querySelector(".exp i").style.width=100*i.xp/ss(i.lv)+"%",En("qtitle",Ot.quests[0].name),En("qcount",Math.min(i.stone,Ot.quests[0].goal)+"/"+Ot.quests[0].goal),En("qdesc",i.stone<Ot.quests[0].goal?Ot.quests[0].objective:"\u0E2A\u0E48\u0E07\u0E2B\u0E34\u0E19\u0E17\u0E35\u0E48\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E27\u0E34\u0E08\u0E31\u0E22"),En("location",ei(i)?"Aurora Base":Ot.zones[ni(i)].name),mt("location").dataset.zone=ei(i)?"base":"wild",mt("sp").hidden=i.sp===0,En("sp",String(i.sp)),i.sit!==aa&&(aa=i.sit,mt("sit").setAttribute("aria-label",aa?"\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C":"\u0E01\u0E32\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C\u0E1E\u0E31\u0E01\u0E1F\u0E37\u0E49\u0E19"),mt("sit").innerHTML=Ye(aa?"stand":"sit")+"<kbd>X</kbd>"),Ri=f_(i),mt("action").hidden=!Ri,Ri&&mt("action").dataset.cmd!==Ri.cmd&&(mt("action").dataset.cmd=Ri.cmd,mt("action").innerHTML="<kbd>F</kbd>"+Ri.text),Ql.forEach((n,s)=>{let r=mt(n).querySelector("span"),o=i.cd[s];r.style.background=o>.02?"conic-gradient(#26385b96 "+o/Ot.skills[s].cooldown*100+"%,transparent 0%)":"none",r.textContent=o>.02&&s?Math.ceil(o):""}),mt("respawn").hidden=!i.dead,i.dead&&En("respawn","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E43\u0E19 "+Math.ceil(i.dead)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35"),ra(mt("minimap"),xe.state,i,Ve.yaw);let e=mt("minimap").offsetWidth*.48;mt("north").style.transform="translate("+Math.sin(Ve.yaw)*e+"px,"+(1-Math.cos(Ve.yaw))*e+"px)",Zf.update()}function m_(i){let t=new Set;for(let[e,n]of hn.actors){let s=xe.state.players.find(c=>c.id===e);if(!s||s.dead||!n.group.visible)continue;let{x:r,y:o,z:a}=n.group.position;ca("p"+e,e===xe.id?"mine":"other",s.name,r,o+(s.sit?3.03:2.89),a),t.add("p"+e)}for(let e of xe.state.enemies){if(!e.hp||Jt(i,e)>(e.elite?8:5.4))continue;let n=ca("e"+e.id,e.elite?"enemy elite":"enemy",(e.elite?"\u2605 Elite ":"")+Ot.monsters[e.type].name+"  Lv. "+e.level,e.x,2.07+e.elite*.69,e.z);n.firstElementChild||n.appendChild(document.createElement("i")),n.style.setProperty("--pc",e.hp/e.max*100+"%"),t.add("e"+e.id)}for(let e of xe.state.nodes){if(e.time||Jt(i,e)>11)continue;let n=ca("n"+e.id,"stone","",e.x,1.48,e.z);n.firstElementChild||(n.innerHTML="<em>\u2726</em>"),t.add("n"+e.id)}for(let[e,n]of Cr)typeof e=="string"&&!t.has(e)&&(n.remove(),Cr.delete(e))}var Wf=performance.now(),Xf=0;function td(i){let t=Math.min(.16,(i-Wf)/1e3);Wf=i,xe.tick(t);let e=Ii();e&&(Pr(),hn.draw(xe.state,xe.id,t,mt("avatar"),mt("studio")),(i-Xf>=62||!eh)&&(p_(e),Xf=i),m_(e)),requestAnimationFrame(td)}requestAnimationFrame(td);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
