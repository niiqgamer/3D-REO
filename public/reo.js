(()=>{var g0=0,hf=1,x0=2;var Nd=1,au=2,mi=3,Yi=0,un=1,Ve=2,Xi=0,ar=1,Cn=2,uf=3,ff=4,_0=5,gs=100,v0=101,y0=102,M0=103,b0=104,S0=200,w0=201,T0=202,A0=203,Nl=204,Fl=205,E0=206,C0=207,R0=208,I0=209,P0=210,L0=211,D0=212,U0=213,N0=214,Ol=0,Bl=1,kl=2,ur=3,zl=4,Vl=5,Hl=6,Gl=7,Fd=0,F0=1,O0=2,qi=0,B0=1,k0=2,z0=3,V0=4,H0=5,G0=6,W0=7,df="attached",X0="detached",Od=300,fr=301,dr=302,Wl=303,Xl=304,uc=306,ql=1e3,_s=1001,Yl=1002,bn=1003,q0=1004;var jo=1005;var ni=1006,Qc=1007;var vs=1008;var vi=1009,Bd=1010,kd=1011,mo=1012,cu=1013,ys=1014,Gn=1015,Co=1016,lu=1017,hu=1018,pr=1020,zd=35902,Vd=1021,Hd=1022,En=1023,Gd=1024,Wd=1025,cr=1026,mr=1027,uu=1028,fu=1029,Xd=1030,du=1031;var pu=1033,Ia=33776,Pa=33777,La=33778,Da=33779,$l=35840,Zl=35841,Jl=35842,Kl=35843,jl=36196,Ql=37492,th=37496,eh=37808,nh=37809,ih=37810,sh=37811,rh=37812,oh=37813,ah=37814,ch=37815,lh=37816,hh=37817,uh=37818,fh=37819,dh=37820,ph=37821,Ua=36492,mh=36494,gh=36495,qd=36283,xh=36284,_h=36285,vh=36286;var Na=2300,yh=2301,tl=2302,pf=2400,mf=2401,gf=2402;var Y0=3200,$0=3201;var Yd=0,Z0=1,Wi="",ln="srgb",Sr="srgb-linear",fc="linear",le="srgb";var Gs=7680;var xf=519,J0=512,K0=513,j0=514,$d=515,Q0=516,tg=517,eg=518,ng=519,_f=35044,Is=35048;var vf="300 es",xi=2e3,Fa=2001,$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=1234567,lo=Math.PI/180,go=180/Math.PI;function Ps(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function mu(n,t){return(n%t+t)%t}function ig(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function sg(n,t,e){return n!==t?(e-n)/(t-n):0}function ho(n,t,e){return(1-e)*n+e*t}function rg(n,t,e,i){return ho(n,t,1-Math.exp(-e*i))}function og(n,t=1){return t-Math.abs(mu(n,t*2)-t)}function ag(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function cg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function lg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function hg(n,t){return n+Math.random()*(t-n)}function ug(n){return n*(.5-Math.random())}function fg(n){n!==void 0&&(yf=n);let t=yf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dg(n){return n*lo}function pg(n){return n*go}function mg(n){return(n&n-1)===0&&n!==0}function gg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function xg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _g(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),f=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),l=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*l,a*f);break;case"YZY":n.set(c*l,a*h,c*u,a*f);break;case"ZXZ":n.set(c*u,c*l,a*h,a*f);break;case"XZX":n.set(a*h,c*p,c*d,a*f);break;case"YXY":n.set(c*d,a*h,c*p,a*f);break;case"ZYZ":n.set(c*p,c*d,a*h,a*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qt={DEG2RAD:lo,RAD2DEG:go,generateUUID:Ps,clamp:Ne,euclideanModulo:mu,mapLinear:ig,inverseLerp:sg,lerp:ho,damp:rg,pingpong:og,smoothstep:ag,smootherstep:cg,randInt:lg,randFloat:hg,randFloatSpread:ug,seededRandom:fg,degToRad:dg,radToDeg:pg,isPowerOfTwo:mg,ceilPowerOfTwo:gg,floorPowerOfTwo:xg,setQuaternionFromProperEuler:_g,normalize:nn,denormalize:sr},kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class n{constructor(t,e,i,s,r,o,a,c,f){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,f)}set(t,e,i,s,r,o,a,c,f){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],f=i[1],h=i[4],u=i[7],l=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],A=s[1],S=s[4],M=s[7],T=s[2],v=s[5],E=s[8];return r[0]=o*x+a*A+c*T,r[3]=o*m+a*S+c*v,r[6]=o*g+a*M+c*E,r[1]=f*x+h*A+u*T,r[4]=f*m+h*S+u*v,r[7]=f*g+h*M+u*E,r[2]=l*x+d*A+p*T,r[5]=l*m+d*S+p*v,r[8]=l*g+d*M+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],h=t[8];return e*o*h-e*a*f-i*r*h+i*a*c+s*r*f-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],h=t[8],u=h*o-a*f,l=a*c-h*r,d=f*r-o*c,p=e*u+i*l+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*f-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=l*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-f*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),f=Math.sin(r);return this.set(i*c,i*f,-i*(c*o+f*a)+o+t,-s*f,s*c,-s*(-f*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(el.makeScale(t,e)),this}rotate(t){return this.premultiply(el.makeRotation(-t)),this}translate(t,e){return this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},el=new Kt;function Zd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vg(){let n=Oa("canvas");return n.style.display="block",n}var Mf={};function ao(n){n in Mf||(Mf[n]=!0,console.warn(n))}function yg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Mg(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bg(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Qt={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(n.r=_i(n.r),n.g=_i(n.g),n.b=_i(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(n.r=lr(n.r),n.g=lr(n.g),n.b=lr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wi?fc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bf=[.64,.33,.3,.6,.15,.06],Sf=[.2126,.7152,.0722],wf=[.3127,.329],Tf=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[Sr]:{primaries:bf,whitePoint:wf,transfer:fc,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:Sf,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:bf,whitePoint:wf,transfer:le,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:Sf,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});var Ws,Mh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ws===void 0&&(Ws=Oa("canvas")),Ws.width=t.width,Ws.height=t.height;let i=Ws.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ws}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_i(e[i]/255)*255):e[i]=_i(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sg=0,Ba=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wg=0,fn=class n extends $i{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=_s,s=_s,r=ni,o=vs,a=En,c=vi,f=n.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Ps(),this.name="",this.source=new Ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ql:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case Yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ql:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case Yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Od;fn.DEFAULT_ANISOTROPY=1;var ne=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,f=c[0],h=c[4],u=c[8],l=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-l)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+l)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(f+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(f+1)/2,M=(d+1)/2,T=(g+1)/2,v=(h+l)/4,E=(u+x)/4,C=(p+m)/4;return S>M&&S>T?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=v/i,r=E/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=v/s,r=C/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=E/r,s=C/r),this.set(i,s,r,e),this}let A=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(l-h)*(l-h));return Math.abs(A)<.001&&(A=1),this.x=(m-p)/A,this.y=(u-x)/A,this.z=(l-h)/A,this.w=Math.acos((f+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bh=class extends $i{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ba(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends bh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ka=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sh=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],f=i[s+1],h=i[s+2],u=i[s+3],l=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=f,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=l,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==l||f!==d||h!==p){let m=1-a,g=c*l+f*d+h*p+u*x,A=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let T=Math.sqrt(S),v=Math.atan2(T,g*A);m=Math.sin(m*v)/T,a=Math.sin(a*v)/T}let M=a*A;if(c=c*m+l*M,f=f*m+d*M,h=h*m+p*M,u=u*m+x*M,m===1-a){let T=1/Math.sqrt(c*c+f*f+h*h+u*u);c*=T,f*=T,h*=T,u*=T}}t[e]=c,t[e+1]=f,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],f=i[s+2],h=i[s+3],u=r[o],l=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-f*l,t[e+1]=c*p+h*l+f*u-a*d,t[e+2]=f*p+h*d+a*l-c*u,t[e+3]=h*p-a*u-c*l-f*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,f=a(i/2),h=a(s/2),u=a(r/2),l=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=l*h*u+f*d*p,this._y=f*d*u-l*h*p,this._z=f*h*p+l*d*u,this._w=f*h*u-l*d*p;break;case"YXZ":this._x=l*h*u+f*d*p,this._y=f*d*u-l*h*p,this._z=f*h*p-l*d*u,this._w=f*h*u+l*d*p;break;case"ZXY":this._x=l*h*u-f*d*p,this._y=f*d*u+l*h*p,this._z=f*h*p+l*d*u,this._w=f*h*u-l*d*p;break;case"ZYX":this._x=l*h*u-f*d*p,this._y=f*d*u+l*h*p,this._z=f*h*p-l*d*u,this._w=f*h*u+l*d*p;break;case"YZX":this._x=l*h*u+f*d*p,this._y=f*d*u+l*h*p,this._z=f*h*p-l*d*u,this._w=f*h*u-l*d*p;break;case"XZY":this._x=l*h*u-f*d*p,this._y=f*d*u-l*h*p,this._z=f*h*p+l*d*u,this._w=f*h*u+l*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],f=e[2],h=e[6],u=e[10],l=i+a+u;if(l>0){let d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-f)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+f)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-f)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+f)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,f=e._z,h=e._w;return this._x=i*h+o*a+s*f-r*c,this._y=s*h+o*c+r*a-i*f,this._z=r*h+o*f+i*c-s*a,this._w=o*h-i*a-s*c-r*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let f=Math.sqrt(c),h=Math.atan2(f,a),u=Math.sin((1-e)*h)/f,l=Math.sin(e*h)/f;return this._w=o*u+this._w*l,this._x=i*u+this._x*l,this._y=s*u+this._y*l,this._z=r*u+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,f=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*f+o*u-a*h,this.y=i+c*h+a*f-r*u,this.z=s+c*u+r*h-o*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new B,Ef=new dn,ii=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qr),ta.subVectors(this.max,Qr),Xs.subVectors(t.a,Qr),qs.subVectors(t.b,Qr),Ys.subVectors(t.c,Qr),Bi.subVectors(qs,Xs),ki.subVectors(Ys,qs),ls.subVectors(Xs,Ys);let e=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-ls.z,ls.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,ls.z,0,-ls.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-ls.y,ls.x,0];return!sl(e,Xs,qs,Ys,ta)||(e=[1,0,0,0,1,0,0,0,1],!sl(e,Xs,qs,Ys,ta))?!1:(ea.crossVectors(Bi,ki),e=[ea.x,ea.y,ea.z],sl(e,Xs,qs,Ys,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hi=[new B,new B,new B,new B,new B,new B,new B,new B],kn=new B,Qo=new ii,Xs=new B,qs=new B,Ys=new B,Bi=new B,ki=new B,ls=new B,Qr=new B,ta=new B,ea=new B,hs=new B;function sl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){hs.fromArray(n,r);let a=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=t.dot(hs),f=e.dot(hs),h=i.dot(hs);if(Math.max(-Math.max(c,f,h),Math.min(c,f,h))>a)return!1}return!0}var Tg=new ii,to=new B,rl=new B,Wn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);let e=to.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(to,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(rl)),this.expandByPoint(to.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new B,ol=new B,na=new B,zi=new B,al=new B,ia=new B,cl=new B,Ms=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ol.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=zi.dot(this.direction),c=-zi.dot(na),f=zi.lengthSq(),h=Math.abs(1-o*o),u,l,d,p;if(h>0)if(u=o*c-a,l=o*a-c,p=r*h,u>=0)if(l>=-p)if(l<=p){let x=1/h;u*=x,l*=x,d=u*(u+o*l+2*a)+l*(o*u+l+2*c)+f}else l=r,u=Math.max(0,-(o*l+a)),d=-u*u+l*(l+2*c)+f;else l=-r,u=Math.max(0,-(o*l+a)),d=-u*u+l*(l+2*c)+f;else l<=-p?(u=Math.max(0,-(-o*r+a)),l=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+l*(l+2*c)+f):l<=p?(u=0,l=Math.min(Math.max(-r,-c),r),d=l*(l+2*c)+f):(u=Math.max(0,-(o*r+a)),l=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+l*(l+2*c)+f);else l=o>0?-r:r,u=Math.max(0,-(o*l+a)),d=-u*u+l*(l+2*c)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ol).addScaledVector(na,l),d}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let i=ui.dot(this.direction),s=ui.dot(ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,f=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,l=this.origin;return f>=0?(i=(t.min.x-l.x)*f,s=(t.max.x-l.x)*f):(i=(t.max.x-l.x)*f,s=(t.min.x-l.x)*f),h>=0?(r=(t.min.y-l.y)*h,o=(t.max.y-l.y)*h):(r=(t.max.y-l.y)*h,o=(t.min.y-l.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-l.z)*u,c=(t.max.z-l.z)*u):(a=(t.max.z-l.z)*u,c=(t.min.z-l.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,i,s,r){al.subVectors(e,t),ia.subVectors(i,t),cl.crossVectors(al,ia);let o=this.direction.dot(cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);let c=a*this.direction.dot(ia.crossVectors(zi,ia));if(c<0)return null;let f=a*this.direction.dot(al.cross(zi));if(f<0||c+f>o)return null;let h=-a*zi.dot(cl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class n{constructor(t,e,i,s,r,o,a,c,f,h,u,l,d,p,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,f,h,u,l,d,p,x,m)}set(t,e,i,s,r,o,a,c,f,h,u,l,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=f,g[6]=h,g[10]=u,g[14]=l,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),f=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let l=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=f,e[1]=d+p*f,e[5]=l-x*f,e[9]=-a*c,e[2]=x-l*f,e[6]=p+d*f,e[10]=o*c}else if(t.order==="YXZ"){let l=c*h,d=c*u,p=f*h,x=f*u;e[0]=l+x*a,e[4]=p*a-d,e[8]=o*f,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+l*a,e[10]=o*c}else if(t.order==="ZXY"){let l=c*h,d=c*u,p=f*h,x=f*u;e[0]=l-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-l*a,e[2]=-o*f,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let l=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=p*f-d,e[8]=l*f+x,e[1]=c*u,e[5]=x*f+l,e[9]=d*f-p,e[2]=-f,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let l=o*c,d=o*f,p=a*c,x=a*f;e[0]=c*h,e[4]=x-l*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-f*h,e[6]=d*u+p,e[10]=l-x*u}else if(t.order==="XZY"){let l=o*c,d=o*f,p=a*c,x=a*f;e[0]=c*h,e[4]=-u,e[8]=f*h,e[1]=l*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ag,t,Eg)}lookAt(t,e,i){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Vi.crossVectors(i,yn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Vi.crossVectors(i,yn)),Vi.normalize(),sa.crossVectors(yn,Vi),s[0]=Vi.x,s[4]=sa.x,s[8]=yn.x,s[1]=Vi.y,s[5]=sa.y,s[9]=yn.y,s[2]=Vi.z,s[6]=sa.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],f=i[12],h=i[1],u=i[5],l=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],A=i[3],S=i[7],M=i[11],T=i[15],v=s[0],E=s[4],C=s[8],y=s[12],w=s[1],R=s[5],D=s[9],_=s[13],b=s[2],P=s[6],N=s[10],O=s[14],k=s[3],Z=s[7],ct=s[11],W=s[15];return r[0]=o*v+a*w+c*b+f*k,r[4]=o*E+a*R+c*P+f*Z,r[8]=o*C+a*D+c*N+f*ct,r[12]=o*y+a*_+c*O+f*W,r[1]=h*v+u*w+l*b+d*k,r[5]=h*E+u*R+l*P+d*Z,r[9]=h*C+u*D+l*N+d*ct,r[13]=h*y+u*_+l*O+d*W,r[2]=p*v+x*w+m*b+g*k,r[6]=p*E+x*R+m*P+g*Z,r[10]=p*C+x*D+m*N+g*ct,r[14]=p*y+x*_+m*O+g*W,r[3]=A*v+S*w+M*b+T*k,r[7]=A*E+S*R+M*P+T*Z,r[11]=A*C+S*D+M*N+T*ct,r[15]=A*y+S*_+M*O+T*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],f=t[13],h=t[2],u=t[6],l=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*c*u-s*f*u-r*a*l+i*f*l+s*a*d-i*c*d)+x*(+e*c*d-e*f*l+r*o*l-s*o*d+s*f*h-r*c*h)+m*(+e*f*u-e*a*d-r*o*u+i*o*d+r*a*h-i*f*h)+g*(-s*a*h-e*c*u+e*a*l+s*o*u-i*o*l+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],h=t[8],u=t[9],l=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],A=u*m*f-x*l*f+x*c*d-a*m*d-u*c*g+a*l*g,S=p*l*f-h*m*f-p*c*d+o*m*d+h*c*g-o*l*g,M=h*x*f-p*u*f+p*a*d-o*x*d-h*a*g+o*u*g,T=p*u*c-h*x*c-p*a*l+o*x*l+h*a*m-o*u*m,v=e*A+i*S+s*M+r*T;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/v;return t[0]=A*E,t[1]=(x*l*r-u*m*r-x*s*d+i*m*d+u*s*g-i*l*g)*E,t[2]=(a*m*r-x*c*r+x*s*f-i*m*f-a*s*g+i*c*g)*E,t[3]=(u*c*r-a*l*r-u*s*f+i*l*f+a*s*d-i*c*d)*E,t[4]=S*E,t[5]=(h*m*r-p*l*r+p*s*d-e*m*d-h*s*g+e*l*g)*E,t[6]=(p*c*r-o*m*r-p*s*f+e*m*f+o*s*g-e*c*g)*E,t[7]=(o*l*r-h*c*r+h*s*f-e*l*f-o*s*d+e*c*d)*E,t[8]=M*E,t[9]=(p*u*r-h*x*r-p*i*d+e*x*d+h*i*g-e*u*g)*E,t[10]=(o*x*r-p*a*r+p*i*f-e*x*f-o*i*g+e*a*g)*E,t[11]=(h*a*r-o*u*r-h*i*f+e*u*f+o*i*d-e*a*d)*E,t[12]=T*E,t[13]=(h*x*s-p*u*s+p*i*l-e*x*l-h*i*m+e*u*m)*E,t[14]=(p*a*s-o*x*s-p*i*c+e*x*c+o*i*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*l+e*a*l)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,f=r*o,h=r*a;return this.set(f*o+i,f*a-s*c,f*c+s*a,0,f*a+s*c,h*a+i,h*c-s*o,0,f*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,f=r+r,h=o+o,u=a+a,l=r*f,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,A=c*f,S=c*h,M=c*u,T=i.x,v=i.y,E=i.z;return s[0]=(1-(x+g))*T,s[1]=(d+M)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(d-M)*v,s[5]=(1-(l+g))*v,s[6]=(m+A)*v,s[7]=0,s[8]=(p+S)*E,s[9]=(m-A)*E,s[10]=(1-(l+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let f=1/r,h=1/o,u=1/a;return zn.elements[0]*=f,zn.elements[1]*=f,zn.elements[2]*=f,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=xi){let c=this.elements,f=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),l=(i+s)/(i-s),d,p;if(a===xi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Fa)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=xi){let c=this.elements,f=1/(e-t),h=1/(i-s),u=1/(o-r),l=(e+t)*f,d=(i+s)*h,p,x;if(a===xi)p=(o+r)*u,x=-2*u;else if(a===Fa)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*f,c[4]=0,c[8]=0,c[12]=-l,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},$s=new B,zn=new Xt,Ag=new B(0,0,0),Eg=new B(1,1,1),Vi=new B,sa=new B,yn=new B,Cf=new Xt,Rf=new dn,pn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],f=s[5],h=s[9],u=s[2],l=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,f),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,f),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cg=0,If=new B,Zs=new dn,fi=new Xt,ra=new B,eo=new B,Rg=new B,Ig=new dn,Pf=new B(1,0,0),Lf=new B(0,1,0),Df=new B(0,0,1),Uf={type:"added"},Pg={type:"removed"},Js={type:"childadded",child:null},ll={type:"childremoved",child:null},Me=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new pn,i=new dn,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Kt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(Lf,t)}rotateZ(t){return this.rotateOnAxis(Df,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(Lf,t)}translateZ(t){return this.translateOnAxis(Df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ra.copy(t):ra.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(eo,ra,this.up):fi.lookAt(ra,eo,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(fi),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),Js.child=t,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pg),ll.child=t,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),Js.child=t,this.dispatchEvent(Js),Js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,Rg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,Ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let f=0,h=c.length;f<h;f++){let u=c[f];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,f=this.material.length;c<f;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),f=o(t.textures),h=o(t.images),u=o(t.shapes),l=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),f.length>0&&(i.textures=f),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),l.length>0&&(i.skeletons=l),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let f in a){let h=a[f];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Me.DEFAULT_UP=new B(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new B,di=new B,hl=new B,pi=new B,Ks=new B,js=new B,Nf=new B,ul=new B,fl=new B,dl=new B,pl=new ne,ml=new ne,gl=new ne,gi=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),di.subVectors(i,e),hl.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(di),c=Vn.dot(hl),f=di.dot(di),h=di.dot(hl),u=o*f-a*a;if(u===0)return r.set(0,0,0),null;let l=1/u,d=(f*c-a*h)*l,p=(o*h-a*c)*l;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,i),gl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pl,r.x),o.addScaledVector(ml,r.y),o.addScaledVector(gl,r.z),o}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),di.subVectors(t,e),Vn.cross(di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Vn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ks.subVectors(s,i),js.subVectors(r,i),ul.subVectors(t,i);let c=Ks.dot(ul),f=js.dot(ul);if(c<=0&&f<=0)return e.copy(i);fl.subVectors(t,s);let h=Ks.dot(fl),u=js.dot(fl);if(h>=0&&u<=h)return e.copy(s);let l=c*u-h*f;if(l<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Ks,o);dl.subVectors(t,r);let d=Ks.dot(dl),p=js.dot(dl);if(p>=0&&d<=p)return e.copy(r);let x=d*f-c*p;if(x<=0&&f>=0&&p<=0)return a=f/(f-p),e.copy(i).addScaledVector(js,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Nf.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Nf,a);let g=1/(m+x+l);return o=x*g,a=l*g,e.copy(i).addScaledVector(Ks,o).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function xl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Qt.workingColorSpace){if(t=mu(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=xl(o,r,t+1/3),this.g=xl(o,r,t),this.b=xl(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let i=Jd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Qt.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Ne(Ke.r*255,0,255))*65536+Math.round(Ne(Ke.g*255,0,255))*256+Math.round(Ne(Ke.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Ke.copy(this),e);let i=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,f,h=(a+o)/2;if(a===o)c=0,f=0;else{let u=o-a;switch(f=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=f,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=ln){Qt.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,i=Ke.g,s=Ke.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(oa);let i=ho(Hi.h,oa.h,e),s=ho(Hi.s,oa.s,e),r=ho(Hi.l,oa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Tt;Tt.NAMES=Jd;var Lg=0,Mi=class extends $i{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Ps(),this.name="",this.blending=ar,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Fl,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nl&&(i.blendSrc=this.blendSrc),this.blendDst!==Fl&&(i.blendDst=this.blendDst),this.blendEquation!==gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},be=class extends Mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new B,aa=new kt,He=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_f,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=sr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_f&&(t.usage=this.usage),t}};var gr=class extends He{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var za=class extends He{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends He{constructor(t,e,i){super(new Float32Array(t),e,i)}},Dg=0,An=new Xt,_l=new Me,Qs=new B,Mn=new ii,no=new ii,Ue=new B,re=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zd(t)?za:gr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,i){return An.makeTranslation(t,e,i),this.applyMatrix4(An),this}scale(t,e,i){return An.makeScale(t,e,i),this.applyMatrix4(An),this}lookAt(t){return _l.lookAt(t),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(Mn.min,no.min),Mn.expandByPoint(Ue),Ue.addVectors(Mn.max,no.max),Mn.expandByPoint(Ue)):(Mn.expandByPoint(no.min),Mn.expandByPoint(no.max))}Mn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let f=0,h=a.count;f<h;f++)Ue.fromBufferAttribute(a,f),c&&(Qs.fromBufferAttribute(t,f),Ue.add(Qs)),s=Math.max(s,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new B,c[C]=new B;let f=new B,h=new B,u=new B,l=new kt,d=new kt,p=new kt,x=new B,m=new B;function g(C,y,w){f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,w),l.fromBufferAttribute(r,C),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,w),h.sub(f),u.sub(f),d.sub(l),p.sub(l);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[C].add(x),a[y].add(x),a[w].add(x),c[C].add(m),c[y].add(m),c[w].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let C=0,y=A.length;C<y;++C){let w=A[C],R=w.start,D=w.count;for(let _=R,b=R+D;_<b;_+=3)g(t.getX(_+0),t.getX(_+1),t.getX(_+2))}let S=new B,M=new B,T=new B,v=new B;function E(C){T.fromBufferAttribute(s,C),v.copy(T);let y=a[C];S.copy(y),S.sub(T.multiplyScalar(T.dot(y))).normalize(),M.crossVectors(v,y);let R=M.dot(c[C])<0?-1:1;o.setXYZW(C,S.x,S.y,S.z,R)}for(let C=0,y=A.length;C<y;++C){let w=A[C],R=w.start,D=w.count;for(let _=R,b=R+D;_<b;_+=3)E(t.getX(_+0)),E(t.getX(_+1)),E(t.getX(_+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let l=0,d=i.count;l<d;l++)i.setXYZ(l,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,f=new B,h=new B,u=new B;if(t)for(let l=0,d=t.count;l<d;l+=3){let p=t.getX(l+0),x=t.getX(l+1),m=t.getX(l+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),f.fromBufferAttribute(i,m),a.add(h),c.add(h),f.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,f.x,f.y,f.z)}else for(let l=0,d=e.count;l<d;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),o.fromBufferAttribute(e,l+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(l+0,h.x,h.y,h.z),i.setXYZ(l+1,h.x,h.y,h.z),i.setXYZ(l+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){let f=a.array,h=a.itemSize,u=a.normalized,l=new f.constructor(c.length*h),d=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let g=0;g<h;g++)l[p++]=f[d++]}return new He(l,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],f=t(c,i);e.setAttribute(a,f)}let r=this.morphAttributes;for(let a in r){let c=[],f=r[a];for(let h=0,u=f.length;h<u;h++){let l=f[h],d=t(l,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let f=o[a];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let f in c)c[f]!==void 0&&(t[f]=c[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let f=i[c];t.data.attributes[c]=f.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let f=this.morphAttributes[c],h=[];for(let u=0,l=f.length;u<l;u++){let d=f[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let f in s){let h=s[f];this.setAttribute(f,h.clone(e))}let r=t.morphAttributes;for(let f in r){let h=[],u=r[f];for(let l=0,d=u.length;l<d;l++)h.push(u[l].clone(e));this.morphAttributes[f]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let f=0,h=o.length;f<h;f++){let u=o[f];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ff=new Xt,us=new Ms,ca=new Wn,Of=new B,la=new B,ha=new B,ua=new B,vl=new B,fa=new B,Bf=new B,da=new B,$t=class extends Me{constructor(t=new re,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fa.set(0,0,0);for(let c=0,f=r.length;c<f;c++){let h=a[c],u=r[c];h!==0&&(vl.fromBufferAttribute(u,t),o?fa.addScaledVector(vl,h):fa.addScaledVector(vl.sub(e),h))}e.add(fa)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(ca.containsPoint(us.origin)===!1&&(us.intersectSphere(ca,Of)===null||us.origin.distanceToSquared(Of)>(t.far-t.near)**2))&&(Ff.copy(r).invert(),us.copy(t.ray).applyMatrix4(Ff),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,f=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,l=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=l.length;p<x;p++){let m=l[p],g=o[m.materialIndex],A=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=A,T=S;M<T;M+=3){let v=a.getX(M),E=a.getX(M+1),C=a.getX(M+2);s=pa(this,g,t,i,f,h,u,v,E,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let A=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=pa(this,o,t,i,f,h,u,A,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=l.length;p<x;p++){let m=l[p],g=o[m.materialIndex],A=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=A,T=S;M<T;M+=3){let v=M,E=M+1,C=M+2;s=pa(this,g,t,i,f,h,u,v,E,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let A=m,S=m+1,M=m+2;s=pa(this,o,t,i,f,h,u,A,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ug(n,t,e,i,s,r,o,a){let c;if(t.side===un?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Yi,a),c===null)return null;da.copy(a),da.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(da);return f<e.near||f>e.far?null:{distance:f,point:da.clone(),object:n}}function pa(n,t,e,i,s,r,o,a,c,f){n.getVertexPosition(a,la),n.getVertexPosition(c,ha),n.getVertexPosition(f,ua);let h=Ug(n,t,e,i,la,ha,ua,Bf);if(h){let u=new B;gi.getBarycoord(Bf,la,ha,ua,u),s&&(h.uv=gi.getInterpolatedAttribute(s,a,c,f,u,new kt)),r&&(h.uv1=gi.getInterpolatedAttribute(r,a,c,f,u,new kt)),o&&(h.normal=gi.getInterpolatedAttribute(o,a,c,f,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let l={a,b:c,c:f,normal:new B,materialIndex:0};gi.getNormal(la,ha,ua,l.normal),h.face=l,h.barycoord=u}return h}var ge=class n extends re{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],f=[],h=[],u=[],l=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function p(x,m,g,A,S,M,T,v,E,C,y){let w=M/E,R=T/C,D=M/2,_=T/2,b=v/2,P=E+1,N=C+1,O=0,k=0,Z=new B;for(let ct=0;ct<N;ct++){let W=ct*R-_;for(let at=0;at<P;at++){let V=at*w-D;Z[x]=V*A,Z[m]=W*S,Z[g]=b,f.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[g]=v>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(at/E),u.push(1-ct/C),O+=1}}for(let ct=0;ct<C;ct++)for(let W=0;W<E;W++){let at=l+W+P*ct,V=l+W+P*(ct+1),z=l+(W+1)+P*(ct+1),F=l+(W+1)+P*ct;c.push(at,V,F),c.push(V,z,F),k+=6}a.addGroup(d,k,y),d+=k,l+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function sn(n){let t={};for(let e=0;e<n.length;e++){let i=xr(n[e]);for(let s in i)t[s]=i[s]}return t}function Ng(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Kd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Fg={clone:xr,merge:sn},Og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Og,this.fragmentShader=Bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=Ng(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Va=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new B,kf=new kt,zf=new kt,hn=class extends Va{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,kf,zf),e.subVectors(zf,kf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,f=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/f,s*=o.width/c,i*=o.height/f}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},tr=-90,er=1,wh=class extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(tr,er,t,e);s.layers=this.layers,this.add(s);let r=new hn(tr,er,t,e);r.layers=this.layers,this.add(r);let o=new hn(tr,er,t,e);o.layers=this.layers,this.add(o);let a=new hn(tr,er,t,e);a.layers=this.layers,this.add(a);let c=new hn(tr,er,t,e);c.layers=this.layers,this.add(c);let f=new hn(tr,er,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let f of e)this.remove(f);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,f,h]=this.children,u=t.getRenderTarget(),l=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,f),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,l,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ha=class extends fn{constructor(t,e,i,s,r,o,a,c,f,h){t=t!==void 0?t:[],e=e!==void 0?e:fr,super(t,e,i,s,r,o,a,c,f,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Th=class extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ha(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ge(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Xi});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=ni),new wh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},yl=new B,kg=new B,zg=new Kt,Hn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yl.subVectors(i,e).cross(kg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(yl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||zg.getNormalMatrix(t),s=this.coplanarPoint(yl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Wn,ma=new B,_o=class{constructor(t=new Hn,e=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],f=s[4],h=s[5],u=s[6],l=s[7],d=s[8],p=s[9],x=s[10],m=s[11],g=s[12],A=s[13],S=s[14],M=s[15];if(i[0].setComponents(c-r,l-f,m-d,M-g).normalize(),i[1].setComponents(c+r,l+f,m+d,M+g).normalize(),i[2].setComponents(c+o,l+h,m+p,M+A).normalize(),i[3].setComponents(c-o,l-h,m-p,M-A).normalize(),i[4].setComponents(c-a,l-u,m-x,M-S).normalize(),e===xi)i[5].setComponents(c+a,l+u,m+x,M+S).normalize();else if(e===Fa)i[5].setComponents(a,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Vg(n){let t=new WeakMap;function e(a,c){let f=a.array,h=a.usage,u=f.byteLength,l=n.createBuffer();n.bindBuffer(c,l),n.bufferData(c,f,h),a.onUploadCallback();let d;if(f instanceof Float32Array)d=n.FLOAT;else if(f instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=n.SHORT;else if(f instanceof Uint32Array)d=n.UNSIGNED_INT;else if(f instanceof Int32Array)d=n.INT;else if(f instanceof Int8Array)d=n.BYTE;else if(f instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:l,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,f){let h=c.array,u=c.updateRanges;if(n.bindBuffer(f,a),u.length===0)n.bufferSubData(f,0,h);else{u.sort((d,p)=>d.start-p.start);let l=0;for(let d=1;d<u.length;d++){let p=u[l],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++l,u[l]=x)}u.length=l+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(f,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let f=t.get(a);if(f===void 0)t.set(a,e(a,c));else if(f.version<a.version){if(f.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,a,c),f.version=a.version}}return{get:s,remove:r,update:o}}var Ge=class n extends re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),f=a+1,h=c+1,u=t/a,l=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let A=g*l-o;for(let S=0;S<f;S++){let M=S*u-r;p.push(M,-A,0),x.push(0,0,1),m.push(S/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let A=0;A<a;A++){let S=A+f*g,M=A+f*(g+1),T=A+1+f*(g+1),v=A+1+f*g;d.push(S,M,v),d.push(M,T,v)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e1=`#ifdef USE_IRIDESCENCE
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
#endif`,n1=`#ifdef USE_BUMPMAP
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u1=`#define PI 3.141592653589793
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
} // validated`,f1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d1=`vec3 transformedNormal = objectNormal;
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
#endif`,p1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_1="gl_FragColor = linearToOutputTexel( gl_FragColor );",v1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R1=`#ifdef USE_GRADIENTMAP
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
}`,I1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D1=`uniform bool receiveShadow;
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
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,N1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k1=`PhysicalMaterial material;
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
#endif`,z1=`struct PhysicalMaterial {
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
}`,V1=`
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
#endif`,H1=`#if defined( RE_IndirectDiffuse )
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
#endif`,G1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K1=`#if defined( USE_POINTS_UV )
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
#endif`,j1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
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
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hx=`#ifdef USE_NORMALMAP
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
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ix=`#ifdef USE_SKINNING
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
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`#include <common>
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
}`,$x=`#if DEPTH_PACKING == 3200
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
}`,Zx=`#define DISTANCE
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
}`,Jx=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,t_=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define MATCAP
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
}`,o_=`#define MATCAP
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
}`,a_=`#define NORMAL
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
}`,c_=`#define NORMAL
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
}`,l_=`#define PHONG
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
}`,h_=`#define PHONG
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
}`,u_=`#define STANDARD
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
}`,f_=`#define STANDARD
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
}`,d_=`#define TOON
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
}`,p_=`#define TOON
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
}`,m_=`uniform float size;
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,__=`uniform vec3 color;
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
}`,v_=`uniform float rotation;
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
}`,y_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Hg,alphahash_pars_fragment:Gg,alphamap_fragment:Wg,alphamap_pars_fragment:Xg,alphatest_fragment:qg,alphatest_pars_fragment:Yg,aomap_fragment:$g,aomap_pars_fragment:Zg,batching_pars_vertex:Jg,batching_vertex:Kg,begin_vertex:jg,beginnormal_vertex:Qg,bsdfs:t1,iridescence_fragment:e1,bumpmap_pars_fragment:n1,clipping_planes_fragment:i1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:r1,clipping_planes_vertex:o1,color_fragment:a1,color_pars_fragment:c1,color_pars_vertex:l1,color_vertex:h1,common:u1,cube_uv_reflection_fragment:f1,defaultnormal_vertex:d1,displacementmap_pars_vertex:p1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:x1,colorspace_fragment:_1,colorspace_pars_fragment:v1,envmap_fragment:y1,envmap_common_pars_fragment:M1,envmap_pars_fragment:b1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:U1,envmap_vertex:w1,fog_vertex:T1,fog_pars_vertex:A1,fog_fragment:E1,fog_pars_fragment:C1,gradientmap_pars_fragment:R1,lightmap_pars_fragment:I1,lights_lambert_fragment:P1,lights_lambert_pars_fragment:L1,lights_pars_begin:D1,lights_toon_fragment:N1,lights_toon_pars_fragment:F1,lights_phong_fragment:O1,lights_phong_pars_fragment:B1,lights_physical_fragment:k1,lights_physical_pars_fragment:z1,lights_fragment_begin:V1,lights_fragment_maps:H1,lights_fragment_end:G1,logdepthbuf_fragment:W1,logdepthbuf_pars_fragment:X1,logdepthbuf_pars_vertex:q1,logdepthbuf_vertex:Y1,map_fragment:$1,map_pars_fragment:Z1,map_particle_fragment:J1,map_particle_pars_fragment:K1,metalnessmap_fragment:j1,metalnessmap_pars_fragment:Q1,morphinstance_vertex:tx,morphcolor_vertex:ex,morphnormal_vertex:nx,morphtarget_pars_vertex:ix,morphtarget_vertex:sx,normal_fragment_begin:rx,normal_fragment_maps:ox,normal_pars_fragment:ax,normal_pars_vertex:cx,normal_vertex:lx,normalmap_pars_fragment:hx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:dx,iridescence_pars_fragment:px,opaque_fragment:mx,packing:gx,premultiplied_alpha_fragment:xx,project_vertex:_x,dithering_fragment:vx,dithering_pars_fragment:yx,roughnessmap_fragment:Mx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:wx,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ax,skinbase_vertex:Ex,skinning_pars_vertex:Cx,skinning_vertex:Rx,skinnormal_vertex:Ix,specularmap_fragment:Px,specularmap_pars_fragment:Lx,tonemapping_fragment:Dx,tonemapping_pars_fragment:Ux,transmission_fragment:Nx,transmission_pars_fragment:Fx,uv_pars_fragment:Ox,uv_pars_vertex:Bx,uv_vertex:kx,worldpos_vertex:zx,background_vert:Vx,background_frag:Hx,backgroundCube_vert:Gx,backgroundCube_frag:Wx,cube_vert:Xx,cube_frag:qx,depth_vert:Yx,depth_frag:$x,distanceRGBA_vert:Zx,distanceRGBA_frag:Jx,equirect_vert:Kx,equirect_frag:jx,linedashed_vert:Qx,linedashed_frag:t_,meshbasic_vert:e_,meshbasic_frag:n_,meshlambert_vert:i_,meshlambert_frag:s_,meshmatcap_vert:r_,meshmatcap_frag:o_,meshnormal_vert:a_,meshnormal_frag:c_,meshphong_vert:l_,meshphong_frag:h_,meshphysical_vert:u_,meshphysical_frag:f_,meshtoon_vert:d_,meshtoon_frag:p_,points_vert:m_,points_frag:g_,shadow_vert:x_,shadow_frag:__,sprite_vert:v_,sprite_frag:y_},wt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ei={basic:{uniforms:sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:sn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:sn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:sn([wt.points,wt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:sn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:sn([wt.common,wt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:sn([wt.sprite,wt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:sn([wt.common,wt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:sn([wt.lights,wt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ei.physical={uniforms:sn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var ga={r:0,b:0,g:0},ds=new pn,M_=new Xt;function b_(n,t,e,i,s,r,o){let a=new Tt(0),c=r===!0?0:1,f,h,u=null,l=0,d=null;function p(A){let S=A.isScene===!0?A.background:null;return S&&S.isTexture&&(S=(A.backgroundBlurriness>0?e:t).get(S)),S}function x(A){let S=!1,M=p(A);M===null?g(a,c):M&&M.isColor&&(g(M,1),S=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(A,S){let M=p(S);M&&(M.isCubeTexture||M.mapping===uc)?(h===void 0&&(h=new $t(new ge(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:xr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,v,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ds.copy(S.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(ds)),h.material.toneMapped=Qt.getTransfer(M.colorSpace)!==le,(u!==M||l!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,l=M.version,d=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(f===void 0&&(f=new $t(new Ge(2,2),new je({name:"BackgroundMaterial",uniforms:xr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=M,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.toneMapped=Qt.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),f.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||l!==M.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=M,l=M.version,d=n.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null))}function g(A,S){A.getRGB(ga,Kd(n)),i.buffers.color.setClear(ga.r,ga.g,ga.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),c=S,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,g(a,c)},render:x,addToRenderList:m}}function S_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=l(null),r=s,o=!1;function a(w,R,D,_,b){let P=!1,N=u(_,D,R);r!==N&&(r=N,f(r.object)),P=d(w,_,D,b),P&&p(w,_,D,b),b!==null&&t.update(b,n.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,M(w,R,D,_),b!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))}function c(){return n.createVertexArray()}function f(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,R,D){let _=D.wireframe===!0,b=i[w.id];b===void 0&&(b={},i[w.id]=b);let P=b[R.id];P===void 0&&(P={},b[R.id]=P);let N=P[_];return N===void 0&&(N=l(c()),P[_]=N),N}function l(w){let R=[],D=[],_=[];for(let b=0;b<e;b++)R[b]=0,D[b]=0,_[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:_,object:w,attributes:{},index:null}}function d(w,R,D,_){let b=r.attributes,P=R.attributes,N=0,O=D.getAttributes();for(let k in O)if(O[k].location>=0){let ct=b[k],W=P[k];if(W===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(W=w.instanceColor)),ct===void 0||ct.attribute!==W||W&&ct.data!==W.data)return!0;N++}return r.attributesNum!==N||r.index!==_}function p(w,R,D,_){let b={},P=R.attributes,N=0,O=D.getAttributes();for(let k in O)if(O[k].location>=0){let ct=P[k];ct===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(ct=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(ct=w.instanceColor));let W={};W.attribute=ct,ct&&ct.data&&(W.data=ct.data),b[k]=W,N++}r.attributes=b,r.attributesNum=N,r.index=_}function x(){let w=r.newAttributes;for(let R=0,D=w.length;R<D;R++)w[R]=0}function m(w){g(w,0)}function g(w,R){let D=r.newAttributes,_=r.enabledAttributes,b=r.attributeDivisors;D[w]=1,_[w]===0&&(n.enableVertexAttribArray(w),_[w]=1),b[w]!==R&&(n.vertexAttribDivisor(w,R),b[w]=R)}function A(){let w=r.newAttributes,R=r.enabledAttributes;for(let D=0,_=R.length;D<_;D++)R[D]!==w[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function S(w,R,D,_,b,P,N){N===!0?n.vertexAttribIPointer(w,R,D,b,P):n.vertexAttribPointer(w,R,D,_,b,P)}function M(w,R,D,_){x();let b=_.attributes,P=D.getAttributes(),N=R.defaultAttributeValues;for(let O in P){let k=P[O];if(k.location>=0){let Z=b[O];if(Z===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),Z!==void 0){let ct=Z.normalized,W=Z.itemSize,at=t.get(Z);if(at===void 0)continue;let V=at.buffer,z=at.type,F=at.bytesPerElement,$=z===n.INT||z===n.UNSIGNED_INT||Z.gpuType===cu;if(Z.isInterleavedBufferAttribute){let K=Z.data,st=K.stride,lt=Z.offset;if(K.isInstancedInterleavedBuffer){for(let gt=0;gt<k.locationSize;gt++)g(k.location+gt,K.meshPerAttribute);w.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let gt=0;gt<k.locationSize;gt++)m(k.location+gt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let gt=0;gt<k.locationSize;gt++)S(k.location+gt,W/k.locationSize,z,ct,st*F,(lt+W/k.locationSize*gt)*F,$)}else{if(Z.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)g(k.location+K,Z.meshPerAttribute);w.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let K=0;K<k.locationSize;K++)m(k.location+K);n.bindBuffer(n.ARRAY_BUFFER,V);for(let K=0;K<k.locationSize;K++)S(k.location+K,W/k.locationSize,z,ct,W*F,W/k.locationSize*K*F,$)}}else if(N!==void 0){let ct=N[O];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(k.location,ct);break;case 3:n.vertexAttrib3fv(k.location,ct);break;case 4:n.vertexAttrib4fv(k.location,ct);break;default:n.vertexAttrib1fv(k.location,ct)}}}}A()}function T(){C();for(let w in i){let R=i[w];for(let D in R){let _=R[D];for(let b in _)h(_[b].object),delete _[b];delete R[D]}delete i[w]}}function v(w){if(i[w.id]===void 0)return;let R=i[w.id];for(let D in R){let _=R[D];for(let b in _)h(_[b].object),delete _[b];delete R[D]}delete i[w.id]}function E(w){for(let R in i){let D=i[R];if(D[w.id]===void 0)continue;let _=D[w.id];for(let b in _)h(_[b].object),delete _[b];delete D[w.id]}}function C(){y(),o=!0,r!==s&&(r=s,f(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function w_(n,t,e){let i;function s(f){i=f}function r(f,h){n.drawArrays(i,f,h),e.update(h,i,1)}function o(f,h,u){u!==0&&(n.drawArraysInstanced(i,f,h,u),e.update(h,i,u))}function a(f,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}function c(f,h,u,l){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f.length;p++)o(f[p],h[p],l[p]);else{d.multiDrawArraysInstancedWEBGL(i,f,0,h,0,l,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*l[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function T_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==En&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Co&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==vi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Gn&&!C)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",h=c(f);h!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",h,"instead."),f=h);let u=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,v=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:u,reverseDepthBuffer:l,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:T,maxSamples:v}}function A_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Hn,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){let d=u.length!==0||l||i!==0||s;return s=l,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){e=h(u,l,0)},this.setState=function(u,l,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):f();else{let A=r?0:i,S=A*4,M=g.clippingState||null;c.value=M,M=h(p,l,S,d);for(let T=0;T!==S;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function f(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,l,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,A=l.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=d;S!==x;++S,M+=4)o.copy(u[S]).applyMatrix4(A,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function E_(n){let t=new WeakMap;function e(o,a){return a===Wl?o.mapping=fr:a===Xl&&(o.mapping=dr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wl||a===Xl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let f=new Th(c.height);return f.fromEquirectangularTexture(n,o),t.set(o,f),o.addEventListener("dispose",s),e(f.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var _r=class extends Va{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,o=r+f*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rr=4,Vf=[.125,.215,.35,.446,.526,.582],xs=20,Ml=new _r,Hf=new Tt,bl=null,Sl=0,wl=0,Tl=!1,ms=(1+Math.sqrt(5))/2,nr=1/ms,Gf=[new B(-ms,nr,0),new B(ms,nr,0),new B(-nr,0,ms),new B(nr,0,ms),new B(0,ms,-nr),new B(0,ms,nr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Ga=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bl,Sl,wl),this._renderer.xr.enabled=Tl,t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fr||t.mapping===dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Co,format:En,colorSpace:Sr,depthBuffer:!1},s=Wf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C_(r)),this._blurMaterial=R_(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Ml)}_sceneToCubeUV(t,e,i,s){let a=new hn(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,l=h.toneMapping;h.getClearColor(Hf),h.toneMapping=qi,h.autoClear=!1;let d=new be({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),p=new $t(new ge,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Hf),x=!0);for(let g=0;g<6;g++){let A=g%3;A===0?(a.up.set(0,c[g],0),a.lookAt(f[g],0,0)):A===1?(a.up.set(0,0,c[g]),a.lookAt(0,f[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,f[g]));let S=this._cubeSize;xa(s,A*S,g>2?S:0,S,S),h.setRenderTarget(s),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=l,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===fr||t.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;xa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ml)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gf[(s-r-1)%Gf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[s],f),l=f.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xs-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):xs;m>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xs}`);let g=[],A=0;for(let E=0;E<xs;++E){let C=E/x,y=Math.exp(-C*C/2);g.push(y),E===0?A+=y:E<m&&(A+=2*y)}for(let E=0;E<g.length;E++)g[E]=g[E]/A;l.envMap.value=t.texture,l.samples.value=m,l.weights.value=g,l.latitudinal.value=o==="latitudinal",a&&(l.poleAxis.value=a);let{_lodMax:S}=this;l.dTheta.value=p,l.mipInt.value=S-i;let M=this._sizeLods[s],T=3*M*(s>S-rr?s-S+rr:0),v=4*(this._cubeSize-M);xa(e,T,v,3*M,2*M),c.setRenderTarget(e),c.render(u,Ml)}};function C_(n){let t=[],e=[],i=[],s=n,r=n-rr+1+Vf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-rr?c=Vf[o-n+rr-1]:o===0&&(c=0),i.push(c);let f=1/(a-2),h=-f,u=1+f,l=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,m=2,g=1,A=new Float32Array(x*p*d),S=new Float32Array(m*p*d),M=new Float32Array(g*p*d);for(let v=0;v<d;v++){let E=v%3*2/3-1,C=v>2?0:-1,y=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];A.set(y,x*p*v),S.set(l,m*p*v);let w=[v,v,v,v,v,v];M.set(w,g*p*v)}let T=new re;T.setAttribute("position",new He(A,x)),T.setAttribute("uv",new He(S,m)),T.setAttribute("faceIndex",new He(M,g)),t.push(T),s>rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Wf(n,t,e){let i=new yi(n,t,e);return i.texture.mapping=uc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function R_(n,t,e){let i=new Float32Array(xs),s=new B(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gu(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Xf(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function qf(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function I_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,f=c===Wl||c===Xl,h=c===fr||c===dr;if(f||h){let u=t.get(a),l=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return e===null&&(e=new Ga(n)),u=f?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return f&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ga(n)),u=f?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,f=6;for(let h=0;h<f;h++)a[h]!==void 0&&c++;return c===f}function r(a){let c=a.target;c.removeEventListener("dispose",r);let f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function P_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ao("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function L_(n,t,e,i){let s={},r=new WeakMap;function o(u){let l=u.target;l.index!==null&&t.remove(l.index);for(let p in l.attributes)t.remove(l.attributes[p]);for(let p in l.morphAttributes){let x=l.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}l.removeEventListener("dispose",o),delete s[l.id];let d=r.get(l);d&&(t.remove(d),r.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function a(u,l){return s[l.id]===!0||(l.addEventListener("dispose",o),s[l.id]=!0,e.memory.geometries++),l}function c(u){let l=u.attributes;for(let p in l)t.update(l[p],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let m=0,g=x.length;m<g;m++)t.update(x[m],n.ARRAY_BUFFER)}}function f(u){let l=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let A=d.array;x=d.version;for(let S=0,M=A.length;S<M;S+=3){let T=A[S+0],v=A[S+1],E=A[S+2];l.push(T,v,v,E,E,T)}}else if(p!==void 0){let A=p.array;x=p.version;for(let S=0,M=A.length/3-1;S<M;S+=3){let T=S+0,v=S+1,E=S+2;l.push(T,v,v,E,E,T)}}else return;let m=new(Zd(l)?za:gr)(l,1);m.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let l=r.get(u);if(l){let d=u.index;d!==null&&l.version<d.version&&f(u)}else f(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function D_(n,t,e){let i;function s(l){i=l}let r,o;function a(l){r=l.type,o=l.bytesPerElement}function c(l,d){n.drawElements(i,d,r,l*o),e.update(d,i,1)}function f(l,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,l*o,p),e.update(d,i,p))}function h(l,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,l,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,i,1)}function u(l,d,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)f(l[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,l,0,x,0,p);let g=0;for(let A=0;A<p;A++)g+=d[A]*x[A];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function U_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function N_(n,t,e){let i=new WeakMap,s=new ne;function r(o,a,c){let f=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,l=i.get(a);if(l===void 0||l.count!==u){let y=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",y)};l!==void 0&&l.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*T*4*u),E=new ka(v,M,T,u);E.type=Gn,E.needsUpdate=!0;let C=S*4;for(let w=0;w<u;w++){let R=m[w],D=g[w],_=A[w],b=M*T*4*w;for(let P=0;P<R.count;P++){let N=P*C;d===!0&&(s.fromBufferAttribute(R,P),v[b+N+0]=s.x,v[b+N+1]=s.y,v[b+N+2]=s.z,v[b+N+3]=0),p===!0&&(s.fromBufferAttribute(D,P),v[b+N+4]=s.x,v[b+N+5]=s.y,v[b+N+6]=s.z,v[b+N+7]=0),x===!0&&(s.fromBufferAttribute(_,P),v[b+N+8]=s.x,v[b+N+9]=s.y,v[b+N+10]=s.z,v[b+N+11]=_.itemSize===4?s.w:1)}}l={count:u,texture:E,size:new kt(M,T)},i.set(a,l),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<f.length;x++)d+=f[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",f)}c.getUniforms().setValue(n,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",l.size)}return{update:r}}function F_(n,t,e,i){let s=new WeakMap;function r(c){let f=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==f&&(t.update(u),s.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let l=c.skeleton;s.get(l)!==f&&(l.update(),s.set(l,f))}return u}function o(){s=new WeakMap}function a(c){let f=c.target;f.removeEventListener("dispose",a),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:o}}var Wa=class extends fn{constructor(t,e,i,s,r,o,a,c,f,h=cr){if(h!==cr&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===cr&&(i=ys),i===void 0&&h===mr&&(i=pr),super(null,s,r,o,a,c,h,i,f),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bn,this.minFilter=c!==void 0?c:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qd=new fn,Yf=new Wa(1,1),tp=new ka,ep=new Sh,np=new Ha,$f=[],Zf=[],Jf=new Float32Array(16),Kf=new Float32Array(9),jf=new Float32Array(4);function wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Pe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function dc(n,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function O_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function B_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Pe(e,t)}}function k_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Pe(e,t)}}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Pe(e,t)}}function V_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,i))return;jf.set(i),n.uniformMatrix2fv(this.addr,!1,jf),Pe(e,i)}}function H_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,i))return;Kf.set(i),n.uniformMatrix3fv(this.addr,!1,Kf),Pe(e,i)}}function G_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,i))return;Jf.set(i),n.uniformMatrix4fv(this.addr,!1,Jf),Pe(e,i)}}function W_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function X_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Pe(e,t)}}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Pe(e,t)}}function Y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Pe(e,t)}}function $_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Pe(e,t)}}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Pe(e,t)}}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Pe(e,t)}}function j_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Yf.compareFunction=$d,r=Yf):r=Qd,e.setTexture2D(t||r,s)}function Q_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ep,s)}function tv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||np,s)}function ev(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||tp,s)}function nv(n){switch(n){case 5126:return O_;case 35664:return B_;case 35665:return k_;case 35666:return z_;case 35674:return V_;case 35675:return H_;case 35676:return G_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return $_;case 36294:return Z_;case 36295:return J_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return ev}}function iv(n,t){n.uniform1fv(this.addr,t)}function sv(n,t){let e=wr(t,this.size,2);n.uniform2fv(this.addr,e)}function rv(n,t){let e=wr(t,this.size,3);n.uniform3fv(this.addr,e)}function ov(n,t){let e=wr(t,this.size,4);n.uniform4fv(this.addr,e)}function av(n,t){let e=wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cv(n,t){let e=wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function lv(n,t){let e=wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hv(n,t){n.uniform1iv(this.addr,t)}function uv(n,t){n.uniform2iv(this.addr,t)}function fv(n,t){n.uniform3iv(this.addr,t)}function dv(n,t){n.uniform4iv(this.addr,t)}function pv(n,t){n.uniform1uiv(this.addr,t)}function mv(n,t){n.uniform2uiv(this.addr,t)}function gv(n,t){n.uniform3uiv(this.addr,t)}function xv(n,t){n.uniform4uiv(this.addr,t)}function _v(n,t,e){let i=this.cache,s=t.length,r=dc(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qd,r[o])}function vv(n,t,e){let i=this.cache,s=t.length,r=dc(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ep,r[o])}function yv(n,t,e){let i=this.cache,s=t.length,r=dc(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||np,r[o])}function Mv(n,t,e){let i=this.cache,s=t.length,r=dc(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tp,r[o])}function bv(n){switch(n){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return fv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return Mv}}var Ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=nv(e.type)}},Eh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bv(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Al=/(\w+)(\])?(\[|\.)?/g;function Qf(n,t){n.seq.push(t),n.map[t.id]=t}function Sv(n,t,e){let i=n.name,s=i.length;for(Al.lastIndex=0;;){let r=Al.exec(i),o=Al.lastIndex,a=r[1],c=r[2]==="]",f=r[3];if(c&&(a=a|0),f===void 0||f==="["&&o+2===s){Qf(e,f===void 0?new Ah(a,n,t):new Eh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ch(a),Qf(e,u)),e=u}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Sv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function td(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wv=37297,Tv=0;function Av(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ed=new Kt;function Ev(n){Qt._getMatrix(ed,Qt.workingColorSpace,n);let t=`mat3( ${ed.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case fc:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Av(n.getShaderSource(t),o)}else return s}function Cv(n,t){let e=Ev(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rv(n,t){let e;switch(t){case B0:e="Linear";break;case k0:e="Reinhard";break;case z0:e="Cineon";break;case V0:e="ACESFilmic";break;case G0:e="AgX";break;case W0:e="Neutral";break;case H0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _a=new B;function Iv(){Qt.getLuminanceCoefficients(_a);let n=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function Lv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Dv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function co(n){return n!==""}function id(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(n){return n.replace(Uv,Fv)}var Nv=new Map;function Fv(n,t){let e=jt[t];if(e===void 0){let i=Nv.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Rh(e)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(n){return n.replace(Ov,Bv)}function Bv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function kv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===au?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function zv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fr:case dr:t="ENVMAP_TYPE_CUBE";break;case uc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===dr&&(t="ENVMAP_MODE_REFRACTION"),t}function Hv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fd:t="ENVMAP_BLENDING_MULTIPLY";break;case F0:t="ENVMAP_BLENDING_MIX";break;case O0:t="ENVMAP_BLENDING_ADD";break}return t}function Gv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Wv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=kv(e),f=zv(e),h=Vv(e),u=Hv(e),l=Gv(e),d=Pv(e),p=Lv(r),x=s.createProgram(),m,g,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(co).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(co).join(`
`),g.length>0&&(g+=`
`)):(m=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),g=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?jt.tonemapping_pars_fragment:"",e.toneMapping!==qi?Rv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Cv("linearToOutputTexel",e.outputColorSpace),Iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),o=Rh(o),o=id(o,e),o=sd(o,e),a=Rh(a),a=id(a,e),a=sd(a,e),o=rd(o),a=rd(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=A+m+o,M=A+g+a,T=td(s,s.VERTEX_SHADER,S),v=td(s,s.FRAGMENT_SHADER,M);s.attachShader(x,T),s.attachShader(x,v),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),_=s.getShaderInfoLog(T).trim(),b=s.getShaderInfoLog(v).trim(),P=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,v);else{let O=nd(s,T,"vertex"),k=nd(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+O+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(_===""||b==="")&&(N=!1);N&&(R.diagnostics={runnable:P,programLog:D,vertexShader:{log:_,prefix:m},fragmentShader:{log:b,prefix:g}})}s.deleteShader(T),s.deleteShader(v),C=new hr(s,x),y=Dv(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,wv)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=v,this}var Xv=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ph(t),e.set(t,i)),i}},Ph=class{constructor(t){this.id=Xv++,this.code=t,this.usedTimes=0}};function qv(n,t,e,i,s,r,o){let a=new xo,c=new Ih,f=new Set,h=[],u=s.logarithmicDepthBuffer,l=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return f.add(y),y===0?"uv":`uv${y}`}function m(y,w,R,D,_){let b=D.fog,P=_.geometry,N=y.isMeshStandardMaterial?D.environment:null,O=(y.isMeshStandardMaterial?e:t).get(y.envMap||N),k=O&&O.mapping===uc?O.image.height:null,Z=p[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let ct=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,W=ct!==void 0?ct.length:0,at=0;P.morphAttributes.position!==void 0&&(at=1),P.morphAttributes.normal!==void 0&&(at=2),P.morphAttributes.color!==void 0&&(at=3);let V,z,F,$;if(Z){let oe=ei[Z];V=oe.vertexShader,z=oe.fragmentShader}else V=y.vertexShader,z=y.fragmentShader,c.update(y),F=c.getVertexShaderID(y),$=c.getFragmentShaderID(y);let K=n.getRenderTarget(),st=n.state.buffers.depth.getReversed(),lt=_.isInstancedMesh===!0,gt=_.isBatchedMesh===!0,Pt=!!y.map,Ct=!!y.matcap,Dt=!!O,H=!!y.aoMap,_t=!!y.lightMap,tt=!!y.bumpMap,j=!!y.normalMap,ot=!!y.displacementMap,At=!!y.emissiveMap,pt=!!y.metalnessMap,U=!!y.roughnessMap,I=y.anisotropy>0,Y=y.clearcoat>0,nt=y.dispersion>0,ut=y.iridescence>0,rt=y.sheen>0,It=y.transmission>0,yt=I&&!!y.anisotropyMap,Et=Y&&!!y.clearcoatMap,Zt=Y&&!!y.clearcoatNormalMap,dt=Y&&!!y.clearcoatRoughnessMap,J=ut&&!!y.iridescenceMap,ft=ut&&!!y.iridescenceThicknessMap,Ut=rt&&!!y.sheenColorMap,bt=rt&&!!y.sheenRoughnessMap,Gt=!!y.specularMap,Wt=!!y.specularColorMap,ee=!!y.specularIntensityMap,G=It&&!!y.transmissionMap,St=It&&!!y.thicknessMap,it=!!y.gradientMap,ht=!!y.alphaMap,vt=y.alphaTest>0,Mt=!!y.alphaHash,Ht=!!y.extensions,ye=qi;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ye=n.toneMapping);let Ze={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:V,fragmentShader:z,defines:y.defines,customVertexShaderID:F,customFragmentShaderID:$,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:gt,batchingColor:gt&&_._colorsTexture!==null,instancing:lt,instancingColor:lt&&_.instanceColor!==null,instancingMorph:lt&&_.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Sr,alphaToCoverage:!!y.alphaToCoverage,map:Pt,matcap:Ct,envMap:Dt,envMapMode:Dt&&O.mapping,envMapCubeUVHeight:k,aoMap:H,lightMap:_t,bumpMap:tt,normalMap:j,displacementMap:l&&ot,emissiveMap:At,normalMapObjectSpace:j&&y.normalMapType===Z0,normalMapTangentSpace:j&&y.normalMapType===Yd,metalnessMap:pt,roughnessMap:U,anisotropy:I,anisotropyMap:yt,clearcoat:Y,clearcoatMap:Et,clearcoatNormalMap:Zt,clearcoatRoughnessMap:dt,dispersion:nt,iridescence:ut,iridescenceMap:J,iridescenceThicknessMap:ft,sheen:rt,sheenColorMap:Ut,sheenRoughnessMap:bt,specularMap:Gt,specularColorMap:Wt,specularIntensityMap:ee,transmission:It,transmissionMap:G,thicknessMap:St,gradientMap:it,opaque:y.transparent===!1&&y.blending===ar&&y.alphaToCoverage===!1,alphaMap:ht,alphaTest:vt,alphaHash:Mt,combine:y.combine,mapUv:Pt&&x(y.map.channel),aoMapUv:H&&x(y.aoMap.channel),lightMapUv:_t&&x(y.lightMap.channel),bumpMapUv:tt&&x(y.bumpMap.channel),normalMapUv:j&&x(y.normalMap.channel),displacementMapUv:ot&&x(y.displacementMap.channel),emissiveMapUv:At&&x(y.emissiveMap.channel),metalnessMapUv:pt&&x(y.metalnessMap.channel),roughnessMapUv:U&&x(y.roughnessMap.channel),anisotropyMapUv:yt&&x(y.anisotropyMap.channel),clearcoatMapUv:Et&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:bt&&x(y.sheenRoughnessMap.channel),specularMapUv:Gt&&x(y.specularMap.channel),specularColorMapUv:Wt&&x(y.specularColorMap.channel),specularIntensityMapUv:ee&&x(y.specularIntensityMap.channel),transmissionMapUv:G&&x(y.transmissionMap.channel),thicknessMapUv:St&&x(y.thicknessMap.channel),alphaMapUv:ht&&x(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(j||I),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!P.attributes.uv&&(Pt||ht),fog:!!b,useFog:y.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:st,skinning:_.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:at,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ye,decodeVideoTexture:Pt&&y.map.isVideoTexture===!0&&Qt.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:At&&y.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ve,flipSided:y.side===un,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ht&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&y.extensions.multiDraw===!0||gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ze.vertexUv1s=f.has(1),Ze.vertexUv2s=f.has(2),Ze.vertexUv3s=f.has(3),f.clear(),Ze}function g(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)w.push(R),w.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(A(w,y),S(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function A(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function S(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let w=p[y.type],R;if(w){let D=ei[w];R=Fg.clone(D.uniforms)}else R=y.uniforms;return R}function T(y,w){let R;for(let D=0,_=h.length;D<_;D++){let b=h[D];if(b.cacheKey===w){R=b,++R.usedTimes;break}}return R===void 0&&(R=new Wv(n,w,y,r),h.push(R)),R}function v(y){if(--y.usedTimes===0){let w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function E(y){c.remove(y)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:M,acquireProgram:T,releaseProgram:v,releaseShaderCache:E,programs:h,dispose:C}}function Yv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function $v(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ad(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,l,d,p,x,m){let g=n[t];return g===void 0?(g={id:u.id,object:u,geometry:l,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},n[t]=g):(g.id=u.id,g.object=u,g.geometry=l,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),t++,g}function a(u,l,d,p,x,m){let g=o(u,l,d,p,x,m);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):e.push(g)}function c(u,l,d,p,x,m){let g=o(u,l,d,p,x,m);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function f(u,l){e.length>1&&e.sort(u||$v),i.length>1&&i.sort(l||ad),s.length>1&&s.sort(l||ad)}function h(){for(let u=t,l=n.length;u<l;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:f}}function Zv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new cd,n.set(i,[o])):s>=r.length?(o=new cd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Jv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Tt};break;case"SpotLight":e={position:new B,direction:new B,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Kv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var jv=0;function Qv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ty(n){let t=new Jv,e=Kv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new B);let s=new B,r=new Xt,o=new Xt;function a(f){let h=0,u=0,l=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,A=0,S=0,M=0,T=0,v=0,E=0;f.sort(Qv);for(let y=0,w=f.length;y<w;y++){let R=f[y],D=R.color,_=R.intensity,b=R.distance,P=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*_,u+=D.g*_,l+=D.b*_;else if(R.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(R.sh.coefficients[N],_);E++}else if(R.isDirectionalLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,k=e.get(R);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=P,i.directionalShadowMatrix[d]=R.shadow.matrix,A++}i.directional[d]=N,d++}else if(R.isSpotLight){let N=t.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(D).multiplyScalar(_),N.distance=b,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,i.spot[x]=N;let O=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,O.updateMatrices(R),R.castShadow&&v++),i.spotLightMatrix[x]=O.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=P,M++}x++}else if(R.isRectAreaLight){let N=t.get(R);N.color.copy(D).multiplyScalar(_),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=N,m++}else if(R.isPointLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let O=R.shadow,k=e.get(R);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,i.pointShadow[p]=k,i.pointShadowMap[p]=P,i.pointShadowMatrix[p]=R.shadow.matrix,S++}i.point[p]=N,p++}else if(R.isHemisphereLight){let N=t.get(R);N.skyColor.copy(R.color).multiplyScalar(_),N.groundColor.copy(R.groundColor).multiplyScalar(_),i.hemi[g]=N,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=l;let C=i.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==g||C.numDirectionalShadows!==A||C.numPointShadows!==S||C.numSpotShadows!==M||C.numSpotMaps!==T||C.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+T-v,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=E,C.directionalLength=d,C.pointLength=p,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=g,C.numDirectionalShadows=A,C.numPointShadows=S,C.numSpotShadows=M,C.numSpotMaps=T,C.numLightProbes=E,i.version=jv++)}function c(f,h){let u=0,l=0,d=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,A=f.length;g<A;g++){let S=f[g];if(S.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(S.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let M=i.rectArea[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){let M=i.point[l];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),l++}else if(S.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function ld(n){let t=new ty(n),e=[],i=[];function s(h){f.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ey(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ld(n),t.set(s,[a])):r>=o.length?(a=new ld(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lh=class extends Mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dh=class extends Mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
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
}`;function sy(n,t,e){let i=new _o,s=new kt,r=new kt,o=new ne,a=new Lh({depthPacking:$0}),c=new Dh,f={},h=e.maxTextureSize,u={[Yi]:un,[un]:Yi,[Ve]:Ve},l=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),d=l.clone();d.defines.HORIZONTAL_PASS=1;let p=new re;p.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(p,l),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nd;let g=this.type;this.render=function(v,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;let y=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Xi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let _=g!==mi&&this.type===mi,b=g===mi&&this.type!==mi;for(let P=0,N=v.length;P<N;P++){let O=v[P],k=O.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();if(s.multiply(Z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y)),k.map===null||_===!0||b===!0){let W=this.type!==mi?{minFilter:bn,magFilter:bn}:{};k.map!==null&&k.map.dispose(),k.map=new yi(s.x,s.y,W),k.map.texture.name=O.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let ct=k.getViewportCount();for(let W=0;W<ct;W++){let at=k.getViewport(W);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),D.viewport(o),k.updateMatrices(O,W),i=k.getFrustum(),M(E,C,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===mi&&A(k,C),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(y,w,R)};function A(v,E){let C=t.update(x);l.defines.VSM_SAMPLES!==v.blurSamples&&(l.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new yi(s.x,s.y)),l.uniforms.shadow_pass.value=v.map.texture,l.uniforms.resolution.value=v.mapSize,l.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(E,null,C,l,x,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(E,null,C,d,x,null)}function S(v,E,C,y){let w=null,R=C.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(R!==void 0)w=R;else if(w=C.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=w.uuid,_=E.uuid,b=f[D];b===void 0&&(b={},f[D]=b);let P=b[_];P===void 0&&(P=w.clone(),b[_]=P,E.addEventListener("dispose",T)),w=P}if(w.visible=E.visible,w.wireframe=E.wireframe,y===mi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=n.properties.get(w);D.light=C}return w}function M(v,E,C,y,w){if(v.visible===!1)return;if(v.layers.test(E.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&w===mi)&&(!v.frustumCulled||i.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,v.matrixWorld);let _=t.update(v),b=v.material;if(Array.isArray(b)){let P=_.groups;for(let N=0,O=P.length;N<O;N++){let k=P[N],Z=b[k.materialIndex];if(Z&&Z.visible){let ct=S(v,Z,y,w);v.onBeforeShadow(n,v,E,C,_,ct,k),n.renderBufferDirect(C,null,_,ct,v,k),v.onAfterShadow(n,v,E,C,_,ct,k)}}}else if(b.visible){let P=S(v,b,y,w);v.onBeforeShadow(n,v,E,C,_,P,null),n.renderBufferDirect(C,null,_,P,v,null),v.onAfterShadow(n,v,E,C,_,P,null)}}let D=v.children;for(let _=0,b=D.length;_<b;_++)M(D[_],E,C,y,w)}function T(v){v.target.removeEventListener("dispose",T);for(let C in f){let y=f[C],w=v.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}var ry={[Ol]:Bl,[kl]:Hl,[zl]:Gl,[ur]:Vl,[Bl]:Ol,[Hl]:kl,[Gl]:zl,[Vl]:ur};function oy(n,t){function e(){let G=!1,St=new ne,it=null,ht=new ne(0,0,0,0);return{setMask:function(vt){it!==vt&&!G&&(n.colorMask(vt,vt,vt,vt),it=vt)},setLocked:function(vt){G=vt},setClear:function(vt,Mt,Ht,ye,Ze){Ze===!0&&(vt*=ye,Mt*=ye,Ht*=ye),St.set(vt,Mt,Ht,ye),ht.equals(St)===!1&&(n.clearColor(vt,Mt,Ht,ye),ht.copy(St))},reset:function(){G=!1,it=null,ht.set(-1,0,0,0)}}}function i(){let G=!1,St=!1,it=null,ht=null,vt=null;return{setReversed:function(Mt){if(St!==Mt){let Ht=t.get("EXT_clip_control");St?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let ye=vt;vt=null,this.setClear(ye)}St=Mt},getReversed:function(){return St},setTest:function(Mt){Mt?K(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(Mt){it!==Mt&&!G&&(n.depthMask(Mt),it=Mt)},setFunc:function(Mt){if(St&&(Mt=ry[Mt]),ht!==Mt){switch(Mt){case Ol:n.depthFunc(n.NEVER);break;case Bl:n.depthFunc(n.ALWAYS);break;case kl:n.depthFunc(n.LESS);break;case ur:n.depthFunc(n.LEQUAL);break;case zl:n.depthFunc(n.EQUAL);break;case Vl:n.depthFunc(n.GEQUAL);break;case Hl:n.depthFunc(n.GREATER);break;case Gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Mt}},setLocked:function(Mt){G=Mt},setClear:function(Mt){vt!==Mt&&(St&&(Mt=1-Mt),n.clearDepth(Mt),vt=Mt)},reset:function(){G=!1,it=null,ht=null,vt=null,St=!1}}}function s(){let G=!1,St=null,it=null,ht=null,vt=null,Mt=null,Ht=null,ye=null,Ze=null;return{setTest:function(oe){G||(oe?K(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(oe){St!==oe&&!G&&(n.stencilMask(oe),St=oe)},setFunc:function(oe,On,ci){(it!==oe||ht!==On||vt!==ci)&&(n.stencilFunc(oe,On,ci),it=oe,ht=On,vt=ci)},setOp:function(oe,On,ci){(Mt!==oe||Ht!==On||ye!==ci)&&(n.stencilOp(oe,On,ci),Mt=oe,Ht=On,ye=ci)},setLocked:function(oe){G=oe},setClear:function(oe){Ze!==oe&&(n.clearStencil(oe),Ze=oe)},reset:function(){G=!1,St=null,it=null,ht=null,vt=null,Mt=null,Ht=null,ye=null,Ze=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,f=new WeakMap,h={},u={},l=new WeakMap,d=[],p=null,x=!1,m=null,g=null,A=null,S=null,M=null,T=null,v=null,E=new Tt(0,0,0),C=0,y=!1,w=null,R=null,D=null,_=null,b=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=O>=2);let Z=null,ct={},W=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),V=new ne().fromArray(W),z=new ne().fromArray(at);function F(G,St,it,ht){let vt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(G,Mt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<it;Ht++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(St,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(St+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return Mt}let $={};$[n.TEXTURE_2D]=F(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=F(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=F(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=F(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(ur),tt(!1),j(hf),K(n.CULL_FACE),H(Xi);function K(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function st(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function lt(G,St){return u[G]!==St?(n.bindFramebuffer(G,St),u[G]=St,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=St),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=St),!0):!1}function gt(G,St){let it=d,ht=!1;if(G){it=l.get(St),it===void 0&&(it=[],l.set(St,it));let vt=G.textures;if(it.length!==vt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Ht=vt.length;Mt<Ht;Mt++)it[Mt]=n.COLOR_ATTACHMENT0+Mt;it.length=vt.length,ht=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,ht=!0);ht&&n.drawBuffers(it)}function Pt(G){return p!==G?(n.useProgram(G),p=G,!0):!1}let Ct={[gs]:n.FUNC_ADD,[v0]:n.FUNC_SUBTRACT,[y0]:n.FUNC_REVERSE_SUBTRACT};Ct[M0]=n.MIN,Ct[b0]=n.MAX;let Dt={[S0]:n.ZERO,[w0]:n.ONE,[T0]:n.SRC_COLOR,[Nl]:n.SRC_ALPHA,[P0]:n.SRC_ALPHA_SATURATE,[R0]:n.DST_COLOR,[E0]:n.DST_ALPHA,[A0]:n.ONE_MINUS_SRC_COLOR,[Fl]:n.ONE_MINUS_SRC_ALPHA,[I0]:n.ONE_MINUS_DST_COLOR,[C0]:n.ONE_MINUS_DST_ALPHA,[L0]:n.CONSTANT_COLOR,[D0]:n.ONE_MINUS_CONSTANT_COLOR,[U0]:n.CONSTANT_ALPHA,[N0]:n.ONE_MINUS_CONSTANT_ALPHA};function H(G,St,it,ht,vt,Mt,Ht,ye,Ze,oe){if(G===Xi){x===!0&&(st(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),G!==_0){if(G!==m||oe!==y){if((g!==gs||M!==gs)&&(n.blendEquation(n.FUNC_ADD),g=gs,M=gs),oe)switch(G){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cn:n.blendFunc(n.ONE,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ff:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ff:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}A=null,S=null,T=null,v=null,E.set(0,0,0),C=0,m=G,y=oe}return}vt=vt||St,Mt=Mt||it,Ht=Ht||ht,(St!==g||vt!==M)&&(n.blendEquationSeparate(Ct[St],Ct[vt]),g=St,M=vt),(it!==A||ht!==S||Mt!==T||Ht!==v)&&(n.blendFuncSeparate(Dt[it],Dt[ht],Dt[Mt],Dt[Ht]),A=it,S=ht,T=Mt,v=Ht),(ye.equals(E)===!1||Ze!==C)&&(n.blendColor(ye.r,ye.g,ye.b,Ze),E.copy(ye),C=Ze),m=G,y=!1}function _t(G,St){G.side===Ve?st(n.CULL_FACE):K(n.CULL_FACE);let it=G.side===un;St&&(it=!it),tt(it),G.blending===ar&&G.transparent===!1?H(Xi):H(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ht=G.stencilWrite;a.setTest(ht),ht&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),At(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(G){w!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),w=G)}function j(G){G!==g0?(K(n.CULL_FACE),G!==R&&(G===hf?n.cullFace(n.BACK):G===x0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),R=G}function ot(G){G!==D&&(N&&n.lineWidth(G),D=G)}function At(G,St,it){G?(K(n.POLYGON_OFFSET_FILL),(_!==St||b!==it)&&(n.polygonOffset(St,it),_=St,b=it)):st(n.POLYGON_OFFSET_FILL)}function pt(G){G?K(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function U(G){G===void 0&&(G=n.TEXTURE0+P-1),Z!==G&&(n.activeTexture(G),Z=G)}function I(G,St,it){it===void 0&&(Z===null?it=n.TEXTURE0+P-1:it=Z);let ht=ct[it];ht===void 0&&(ht={type:void 0,texture:void 0},ct[it]=ht),(ht.type!==G||ht.texture!==St)&&(Z!==it&&(n.activeTexture(it),Z=it),n.bindTexture(G,St||$[G]),ht.type=G,ht.texture=St)}function Y(){let G=ct[Z];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function nt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Zt(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ut(G){V.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),V.copy(G))}function bt(G){z.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),z.copy(G))}function Gt(G,St){let it=f.get(St);it===void 0&&(it=new WeakMap,f.set(St,it));let ht=it.get(G);ht===void 0&&(ht=n.getUniformBlockIndex(St,G.name),it.set(G,ht))}function Wt(G,St){let ht=f.get(St).get(G);c.get(St)!==ht&&(n.uniformBlockBinding(St,ht,G.__bindingPointIndex),c.set(St,ht))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,ct={},u={},l=new WeakMap,d=[],p=null,x=!1,m=null,g=null,A=null,S=null,M=null,T=null,v=null,E=new Tt(0,0,0),C=0,y=!1,w=null,R=null,D=null,_=null,b=null,V.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:st,bindFramebuffer:lt,drawBuffers:gt,useProgram:Pt,setBlending:H,setMaterial:_t,setFlipSided:tt,setCullFace:j,setLineWidth:ot,setPolygonOffset:At,setScissorTest:pt,activeTexture:U,bindTexture:I,unbindTexture:Y,compressedTexImage2D:nt,compressedTexImage3D:ut,texImage2D:J,texImage3D:ft,updateUBOMapping:Gt,uniformBlockBinding:Wt,texStorage2D:Zt,texStorage3D:dt,texSubImage2D:rt,texSubImage3D:It,compressedTexSubImage2D:yt,compressedTexSubImage3D:Et,scissor:Ut,viewport:bt,reset:ee}}function hd(n,t,e,i){let s=ay(i);switch(e){case Vd:return n*t;case Gd:return n*t;case Wd:return n*t*2;case uu:return n*t/s.components*s.byteLength;case fu:return n*t/s.components*s.byteLength;case Xd:return n*t*2/s.components*s.byteLength;case du:return n*t*2/s.components*s.byteLength;case Hd:return n*t*3/s.components*s.byteLength;case En:return n*t*4/s.components*s.byteLength;case pu:return n*t*4/s.components*s.byteLength;case Ia:case Pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Kl:return Math.max(n,16)*Math.max(t,8)/4;case $l:case Jl:return Math.max(n,8)*Math.max(t,8)/2;case jl:case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ua:case mh:case gh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qd:case xh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case _h:case vh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ay(n){switch(n){case vi:case Bd:return{byteLength:1,components:1};case mo:case kd:case Co:return{byteLength:2,components:1};case lu:case hu:return{byteLength:2,components:4};case ys:case cu:case Gn:return{byteLength:4,components:1};case zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function cy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new kt,h=new WeakMap,u,l=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,I){return d?new OffscreenCanvas(U,I):Oa("canvas")}function x(U,I,Y){let nt=1,ut=pt(U);if((ut.width>Y||ut.height>Y)&&(nt=Y/Math.max(ut.width,ut.height)),nt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let rt=Math.floor(nt*ut.width),It=Math.floor(nt*ut.height);u===void 0&&(u=p(rt,It));let yt=I?p(rt,It):u;return yt.width=rt,yt.height=It,yt.getContext("2d").drawImage(U,0,0,rt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+rt+"x"+It+")."),yt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),U;return U}function m(U){return U.generateMipmaps}function g(U){n.generateMipmap(U)}function A(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(U,I,Y,nt,ut=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let rt=I;if(I===n.RED&&(Y===n.FLOAT&&(rt=n.R32F),Y===n.HALF_FLOAT&&(rt=n.R16F),Y===n.UNSIGNED_BYTE&&(rt=n.R8)),I===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.R8UI),Y===n.UNSIGNED_SHORT&&(rt=n.R16UI),Y===n.UNSIGNED_INT&&(rt=n.R32UI),Y===n.BYTE&&(rt=n.R8I),Y===n.SHORT&&(rt=n.R16I),Y===n.INT&&(rt=n.R32I)),I===n.RG&&(Y===n.FLOAT&&(rt=n.RG32F),Y===n.HALF_FLOAT&&(rt=n.RG16F),Y===n.UNSIGNED_BYTE&&(rt=n.RG8)),I===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RG16UI),Y===n.UNSIGNED_INT&&(rt=n.RG32UI),Y===n.BYTE&&(rt=n.RG8I),Y===n.SHORT&&(rt=n.RG16I),Y===n.INT&&(rt=n.RG32I)),I===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),Y===n.UNSIGNED_INT&&(rt=n.RGB32UI),Y===n.BYTE&&(rt=n.RGB8I),Y===n.SHORT&&(rt=n.RGB16I),Y===n.INT&&(rt=n.RGB32I)),I===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(rt=n.RGBA32UI),Y===n.BYTE&&(rt=n.RGBA8I),Y===n.SHORT&&(rt=n.RGBA16I),Y===n.INT&&(rt=n.RGBA32I)),I===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),I===n.RGBA){let It=ut?fc:Qt.getTransfer(nt);Y===n.FLOAT&&(rt=n.RGBA32F),Y===n.HALF_FLOAT&&(rt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(rt=It===le?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function M(U,I){let Y;return U?I===null||I===ys||I===pr?Y=n.DEPTH24_STENCIL8:I===Gn?Y=n.DEPTH32F_STENCIL8:I===mo&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ys||I===pr?Y=n.DEPTH_COMPONENT24:I===Gn?Y=n.DEPTH_COMPONENT32F:I===mo&&(Y=n.DEPTH_COMPONENT16),Y}function T(U,I){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==bn&&U.minFilter!==ni?Math.log2(Math.max(I.width,I.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?I.mipmaps.length:1}function v(U){let I=U.target;I.removeEventListener("dispose",v),C(I),I.isVideoTexture&&h.delete(I)}function E(U){let I=U.target;I.removeEventListener("dispose",E),w(I)}function C(U){let I=i.get(U);if(I.__webglInit===void 0)return;let Y=U.source,nt=l.get(Y);if(nt){let ut=nt[I.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&y(U),Object.keys(nt).length===0&&l.delete(Y)}i.remove(U)}function y(U){let I=i.get(U);n.deleteTexture(I.__webglTexture);let Y=U.source,nt=l.get(Y);delete nt[I.__cacheKey],o.memory.textures--}function w(U){let I=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(I.__webglFramebuffer[nt]))for(let ut=0;ut<I.__webglFramebuffer[nt].length;ut++)n.deleteFramebuffer(I.__webglFramebuffer[nt][ut]);else n.deleteFramebuffer(I.__webglFramebuffer[nt]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[nt])}else{if(Array.isArray(I.__webglFramebuffer))for(let nt=0;nt<I.__webglFramebuffer.length;nt++)n.deleteFramebuffer(I.__webglFramebuffer[nt]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let nt=0;nt<I.__webglColorRenderbuffer.length;nt++)I.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[nt]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Y=U.textures;for(let nt=0,ut=Y.length;nt<ut;nt++){let rt=i.get(Y[nt]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),i.remove(Y[nt])}i.remove(U)}let R=0;function D(){R=0}function _(){let U=R;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),R+=1,U}function b(U){let I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()}function P(U,I){let Y=i.get(U);if(U.isVideoTexture&&ot(U),U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){let nt=U.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(Y,U,I);return}}e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+I)}function N(U,I){let Y=i.get(U);if(U.version>0&&Y.__version!==U.version){z(Y,U,I);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+I)}function O(U,I){let Y=i.get(U);if(U.version>0&&Y.__version!==U.version){z(Y,U,I);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+I)}function k(U,I){let Y=i.get(U);if(U.version>0&&Y.__version!==U.version){F(Y,U,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+I)}let Z={[ql]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},ct={[bn]:n.NEAREST,[q0]:n.NEAREST_MIPMAP_NEAREST,[jo]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[Qc]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},W={[J0]:n.NEVER,[ng]:n.ALWAYS,[K0]:n.LESS,[$d]:n.LEQUAL,[j0]:n.EQUAL,[eg]:n.GEQUAL,[Q0]:n.GREATER,[tg]:n.NOTEQUAL};function at(U,I){if(I.type===Gn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===ni||I.magFilter===Qc||I.magFilter===jo||I.magFilter===vs||I.minFilter===ni||I.minFilter===Qc||I.minFilter===jo||I.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,Z[I.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Z[I.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Z[I.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,ct[I.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,ct[I.minFilter]),I.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,W[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===bn||I.minFilter!==jo&&I.minFilter!==vs||I.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function V(U,I){let Y=!1;U.__webglInit===void 0&&(U.__webglInit=!0,I.addEventListener("dispose",v));let nt=I.source,ut=l.get(nt);ut===void 0&&(ut={},l.set(nt,ut));let rt=b(I);if(rt!==U.__cacheKey){ut[rt]===void 0&&(ut[rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ut[rt].usedTimes++;let It=ut[U.__cacheKey];It!==void 0&&(ut[U.__cacheKey].usedTimes--,It.usedTimes===0&&y(I)),U.__cacheKey=rt,U.__webglTexture=ut[rt].texture}return Y}function z(U,I,Y){let nt=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(nt=n.TEXTURE_3D);let ut=V(U,I),rt=I.source;e.bindTexture(nt,U.__webglTexture,n.TEXTURE0+Y);let It=i.get(rt);if(rt.version!==It.__version||ut===!0){e.activeTexture(n.TEXTURE0+Y);let yt=Qt.getPrimaries(Qt.workingColorSpace),Et=I.colorSpace===Wi?null:Qt.getPrimaries(I.colorSpace),Zt=I.colorSpace===Wi||yt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let dt=x(I.image,!1,s.maxTextureSize);dt=At(I,dt);let J=r.convert(I.format,I.colorSpace),ft=r.convert(I.type),Ut=S(I.internalFormat,J,ft,I.colorSpace,I.isVideoTexture);at(nt,I);let bt,Gt=I.mipmaps,Wt=I.isVideoTexture!==!0,ee=It.__version===void 0||ut===!0,G=rt.dataReady,St=T(I,dt);if(I.isDepthTexture)Ut=M(I.format===mr,I.type),ee&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Ut,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,dt.width,dt.height,0,J,ft,null));else if(I.isDataTexture)if(Gt.length>0){Wt&&ee&&e.texStorage2D(n.TEXTURE_2D,St,Ut,Gt[0].width,Gt[0].height);for(let it=0,ht=Gt.length;it<ht;it++)bt=Gt[it],Wt?G&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,bt.width,bt.height,J,ft,bt.data):e.texImage2D(n.TEXTURE_2D,it,Ut,bt.width,bt.height,0,J,ft,bt.data);I.generateMipmaps=!1}else Wt?(ee&&e.texStorage2D(n.TEXTURE_2D,St,Ut,dt.width,dt.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt.width,dt.height,J,ft,dt.data)):e.texImage2D(n.TEXTURE_2D,0,Ut,dt.width,dt.height,0,J,ft,dt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Wt&&ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Ut,Gt[0].width,Gt[0].height,dt.depth);for(let it=0,ht=Gt.length;it<ht;it++)if(bt=Gt[it],I.format!==En)if(J!==null)if(Wt){if(G)if(I.layerUpdates.size>0){let vt=hd(bt.width,bt.height,I.format,I.type);for(let Mt of I.layerUpdates){let Ht=bt.data.subarray(Mt*vt/bt.data.BYTES_PER_ELEMENT,(Mt+1)*vt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,Mt,bt.width,bt.height,1,J,Ht)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,bt.width,bt.height,dt.depth,J,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,Ut,bt.width,bt.height,dt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,bt.width,bt.height,dt.depth,J,ft,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,Ut,bt.width,bt.height,dt.depth,0,J,ft,bt.data)}else{Wt&&ee&&e.texStorage2D(n.TEXTURE_2D,St,Ut,Gt[0].width,Gt[0].height);for(let it=0,ht=Gt.length;it<ht;it++)bt=Gt[it],I.format!==En?J!==null?Wt?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,bt.width,bt.height,J,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,it,Ut,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?G&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,bt.width,bt.height,J,ft,bt.data):e.texImage2D(n.TEXTURE_2D,it,Ut,bt.width,bt.height,0,J,ft,bt.data)}else if(I.isDataArrayTexture)if(Wt){if(ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Ut,dt.width,dt.height,dt.depth),G)if(I.layerUpdates.size>0){let it=hd(dt.width,dt.height,I.format,I.type);for(let ht of I.layerUpdates){let vt=dt.data.subarray(ht*it/dt.data.BYTES_PER_ELEMENT,(ht+1)*it/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,dt.width,dt.height,1,J,ft,vt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,J,ft,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,dt.width,dt.height,dt.depth,0,J,ft,dt.data);else if(I.isData3DTexture)Wt?(ee&&e.texStorage3D(n.TEXTURE_3D,St,Ut,dt.width,dt.height,dt.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,J,ft,dt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,dt.width,dt.height,dt.depth,0,J,ft,dt.data);else if(I.isFramebufferTexture){if(ee)if(Wt)e.texStorage2D(n.TEXTURE_2D,St,Ut,dt.width,dt.height);else{let it=dt.width,ht=dt.height;for(let vt=0;vt<St;vt++)e.texImage2D(n.TEXTURE_2D,vt,Ut,it,ht,0,J,ft,null),it>>=1,ht>>=1}}else if(Gt.length>0){if(Wt&&ee){let it=pt(Gt[0]);e.texStorage2D(n.TEXTURE_2D,St,Ut,it.width,it.height)}for(let it=0,ht=Gt.length;it<ht;it++)bt=Gt[it],Wt?G&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,J,ft,bt):e.texImage2D(n.TEXTURE_2D,it,Ut,J,ft,bt);I.generateMipmaps=!1}else if(Wt){if(ee){let it=pt(dt);e.texStorage2D(n.TEXTURE_2D,St,Ut,it.width,it.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,J,ft,dt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,J,ft,dt);m(I)&&g(nt),It.__version=rt.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function F(U,I,Y){if(I.image.length!==6)return;let nt=V(U,I),ut=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Y);let rt=i.get(ut);if(ut.version!==rt.__version||nt===!0){e.activeTexture(n.TEXTURE0+Y);let It=Qt.getPrimaries(Qt.workingColorSpace),yt=I.colorSpace===Wi?null:Qt.getPrimaries(I.colorSpace),Et=I.colorSpace===Wi||It===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Zt=I.isCompressedTexture||I.image[0].isCompressedTexture,dt=I.image[0]&&I.image[0].isDataTexture,J=[];for(let ht=0;ht<6;ht++)!Zt&&!dt?J[ht]=x(I.image[ht],!0,s.maxCubemapSize):J[ht]=dt?I.image[ht].image:I.image[ht],J[ht]=At(I,J[ht]);let ft=J[0],Ut=r.convert(I.format,I.colorSpace),bt=r.convert(I.type),Gt=S(I.internalFormat,Ut,bt,I.colorSpace),Wt=I.isVideoTexture!==!0,ee=rt.__version===void 0||nt===!0,G=ut.dataReady,St=T(I,ft);at(n.TEXTURE_CUBE_MAP,I);let it;if(Zt){Wt&&ee&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Gt,ft.width,ft.height);for(let ht=0;ht<6;ht++){it=J[ht].mipmaps;for(let vt=0;vt<it.length;vt++){let Mt=it[vt];I.format!==En?Ut!==null?Wt?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt,0,0,Mt.width,Mt.height,Ut,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt,Gt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt,0,0,Mt.width,Mt.height,Ut,bt,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt,Gt,Mt.width,Mt.height,0,Ut,bt,Mt.data)}}}else{if(it=I.mipmaps,Wt&&ee){it.length>0&&St++;let ht=pt(J[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Gt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(dt){Wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,J[ht].width,J[ht].height,Ut,bt,J[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Gt,J[ht].width,J[ht].height,0,Ut,bt,J[ht].data);for(let vt=0;vt<it.length;vt++){let Ht=it[vt].image[ht].image;Wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt+1,0,0,Ht.width,Ht.height,Ut,bt,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt+1,Gt,Ht.width,Ht.height,0,Ut,bt,Ht.data)}}else{Wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ut,bt,J[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Gt,Ut,bt,J[ht]);for(let vt=0;vt<it.length;vt++){let Mt=it[vt];Wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt+1,0,0,Ut,bt,Mt.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt+1,Gt,Ut,bt,Mt.image[ht])}}}m(I)&&g(n.TEXTURE_CUBE_MAP),rt.__version=ut.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function $(U,I,Y,nt,ut,rt){let It=r.convert(Y.format,Y.colorSpace),yt=r.convert(Y.type),Et=S(Y.internalFormat,It,yt,Y.colorSpace),Zt=i.get(I),dt=i.get(Y);if(dt.__renderTarget=I,!Zt.__hasExternalTextures){let J=Math.max(1,I.width>>rt),ft=Math.max(1,I.height>>rt);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,rt,Et,J,ft,I.depth,0,It,yt,null):e.texImage2D(ut,rt,Et,J,ft,0,It,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),j(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,ut,dt.__webglTexture,0,tt(I)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,ut,dt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function K(U,I,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,U),I.depthBuffer){let nt=I.depthTexture,ut=nt&&nt.isDepthTexture?nt.type:null,rt=M(I.stencilBuffer,ut),It=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=tt(I);j(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,rt,I.width,I.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,rt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,rt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,U)}else{let nt=I.textures;for(let ut=0;ut<nt.length;ut++){let rt=nt[ut],It=r.convert(rt.format,rt.colorSpace),yt=r.convert(rt.type),Et=S(rt.internalFormat,It,yt,rt.colorSpace),Zt=tt(I);Y&&j(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,Et,I.width,I.height):j(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt,Et,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Et,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function st(U,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(I.depthTexture);nt.__renderTarget=I,(!nt.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),P(I.depthTexture,0);let ut=nt.__webglTexture,rt=tt(I);if(I.depthTexture.format===cr)j(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(I.depthTexture.format===mr)j(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function lt(U){let I=i.get(U),Y=U.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==U.depthTexture){let nt=U.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),nt){let ut=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,nt.removeEventListener("dispose",ut)};nt.addEventListener("dispose",ut),I.__depthDisposeCallback=ut}I.__boundDepthTexture=nt}if(U.depthTexture&&!I.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");st(I.__webglFramebuffer,U)}else if(Y){I.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[nt]),I.__webglDepthbuffer[nt]===void 0)I.__webglDepthbuffer[nt]=n.createRenderbuffer(),K(I.__webglDepthbuffer[nt],U,!1);else{let ut=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=I.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),K(I.__webglDepthbuffer,U,!1);else{let nt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(U,I,Y){let nt=i.get(U);I!==void 0&&$(nt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&lt(U)}function Pt(U){let I=U.texture,Y=i.get(U),nt=i.get(I);U.addEventListener("dispose",E);let ut=U.textures,rt=U.isWebGLCubeRenderTarget===!0,It=ut.length>1;if(It||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=I.version,o.memory.textures++),rt){Y.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(I.mipmaps&&I.mipmaps.length>0){Y.__webglFramebuffer[yt]=[];for(let Et=0;Et<I.mipmaps.length;Et++)Y.__webglFramebuffer[yt][Et]=n.createFramebuffer()}else Y.__webglFramebuffer[yt]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){Y.__webglFramebuffer=[];for(let yt=0;yt<I.mipmaps.length;yt++)Y.__webglFramebuffer[yt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(It)for(let yt=0,Et=ut.length;yt<Et;yt++){let Zt=i.get(ut[yt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&j(U)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let yt=0;yt<ut.length;yt++){let Et=ut[yt];Y.__webglColorRenderbuffer[yt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[yt]);let Zt=r.convert(Et.format,Et.colorSpace),dt=r.convert(Et.type),J=S(Et.internalFormat,Zt,dt,Et.colorSpace,U.isXRRenderTarget===!0),ft=tt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,J,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[yt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),K(Y.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),at(n.TEXTURE_CUBE_MAP,I);for(let yt=0;yt<6;yt++)if(I.mipmaps&&I.mipmaps.length>0)for(let Et=0;Et<I.mipmaps.length;Et++)$(Y.__webglFramebuffer[yt][Et],U,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Et);else $(Y.__webglFramebuffer[yt],U,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(I)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let yt=0,Et=ut.length;yt<Et;yt++){let Zt=ut[yt],dt=i.get(Zt);e.bindTexture(n.TEXTURE_2D,dt.__webglTexture),at(n.TEXTURE_2D,Zt),$(Y.__webglFramebuffer,U,Zt,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,0),m(Zt)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let yt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(yt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,nt.__webglTexture),at(yt,I),I.mipmaps&&I.mipmaps.length>0)for(let Et=0;Et<I.mipmaps.length;Et++)$(Y.__webglFramebuffer[Et],U,I,n.COLOR_ATTACHMENT0,yt,Et);else $(Y.__webglFramebuffer,U,I,n.COLOR_ATTACHMENT0,yt,0);m(I)&&g(yt),e.unbindTexture()}U.depthBuffer&&lt(U)}function Ct(U){let I=U.textures;for(let Y=0,nt=I.length;Y<nt;Y++){let ut=I[Y];if(m(ut)){let rt=A(U),It=i.get(ut).__webglTexture;e.bindTexture(rt,It),g(rt),e.unbindTexture()}}}let Dt=[],H=[];function _t(U){if(U.samples>0){if(j(U)===!1){let I=U.textures,Y=U.width,nt=U.height,ut=n.COLOR_BUFFER_BIT,rt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(U),yt=I.length>1;if(yt)for(let Et=0;Et<I.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Et=0;Et<I.length;Et++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),yt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let Zt=i.get(I[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,Y,nt,0,0,Y,nt,ut,n.NEAREST),c===!0&&(Dt.length=0,H.length=0,Dt.push(n.COLOR_ATTACHMENT0+Et),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Dt.push(rt),H.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),yt)for(let Et=0;Et<I.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let Zt=i.get(I[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let I=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function tt(U){return Math.min(s.maxSamples,U.samples)}function j(U){let I=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ot(U){let I=o.render.frame;h.get(U)!==I&&(h.set(U,I),U.update())}function At(U,I){let Y=U.colorSpace,nt=U.format,ut=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Y!==Sr&&Y!==Wi&&(Qt.getTransfer(Y)===le?(nt!==En||ut!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),I}function pt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(f.width=U.naturalWidth||U.width,f.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(f.width=U.displayWidth,f.height=U.displayHeight):(f.width=U.width,f.height=U.height),f}this.allocateTextureUnit=_,this.resetTextureUnits=D,this.setTexture2D=P,this.setTexture2DArray=N,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=gt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=j}function ly(n,t){function e(i,s=Wi){let r,o=Qt.getTransfer(s);if(i===vi)return n.UNSIGNED_BYTE;if(i===lu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bd)return n.BYTE;if(i===kd)return n.SHORT;if(i===mo)return n.UNSIGNED_SHORT;if(i===cu)return n.INT;if(i===ys)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===Co)return n.HALF_FLOAT;if(i===Vd)return n.ALPHA;if(i===Hd)return n.RGB;if(i===En)return n.RGBA;if(i===Gd)return n.LUMINANCE;if(i===Wd)return n.LUMINANCE_ALPHA;if(i===cr)return n.DEPTH_COMPONENT;if(i===mr)return n.DEPTH_STENCIL;if(i===uu)return n.RED;if(i===fu)return n.RED_INTEGER;if(i===Xd)return n.RG;if(i===du)return n.RG_INTEGER;if(i===pu)return n.RGBA_INTEGER;if(i===Ia||i===Pa||i===La||i===Da)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Zl||i===Jl||i===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===Ql||i===th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===Ql)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===th)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===eh||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===hh||i===uh||i===fh||i===dh||i===ph)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ih)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ah)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ch)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ph)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ua||i===mh||i===gh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ua)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qd||i===xh||i===_h||i===vh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ua)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_h)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Uh=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},hy={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(f,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=f.joints["index-finger-tip"],u=f.joints["thumb-tip"],l=h.position.distanceTo(u.position),d=.02,p=.005;f.inputState.pinching&&l>d+p?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&l<=d-p&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new je({vertexShader:uy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Ge(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends $i{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,f=null,h=null,u=null,l=null,d=null,p=null,x=new Nh,m=e.getContextAttributes(),g=null,A=null,S=[],M=[],T=new kt,v=null,E=new hn;E.viewport=new ne;let C=new hn;C.viewport=new ne;let y=[E,C],w=new Uh,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let F=S[z];return F===void 0&&(F=new uo,S[z]=F),F.getTargetRaySpace()},this.getControllerGrip=function(z){let F=S[z];return F===void 0&&(F=new uo,S[z]=F),F.getGripSpace()},this.getHand=function(z){let F=S[z];return F===void 0&&(F=new uo,S[z]=F),F.getHandSpace()};function _(z){let F=M.indexOf(z.inputSource);if(F===-1)return;let $=S[F];$!==void 0&&($.update(z.inputSource,z.frame,f||o),$.dispatchEvent({type:z.type,data:z.inputSource}))}function b(){s.removeEventListener("select",_),s.removeEventListener("selectstart",_),s.removeEventListener("selectend",_),s.removeEventListener("squeeze",_),s.removeEventListener("squeezestart",_),s.removeEventListener("squeezeend",_),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",P);for(let z=0;z<S.length;z++){let F=M[z];F!==null&&(M[z]=null,S[z].disconnect(F))}R=null,D=null,x.reset(),t.setRenderTarget(g),d=null,l=null,u=null,s=null,A=null,V.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(z){f=z},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",_),s.addEventListener("selectstart",_),s.addEventListener("selectend",_),s.addEventListener("squeeze",_),s.addEventListener("squeezestart",_),s.addEventListener("squeezeend",_),s.addEventListener("end",b),s.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let F={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new yi(d.framebufferWidth,d.framebufferHeight,{format:En,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let F=null,$=null,K=null;m.depth&&(K=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=m.stencil?mr:cr,$=m.stencil?pr:ys);let st={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=new XRWebGLBinding(s,e),l=u.createProjectionLayer(st),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),A=new yi(l.textureWidth,l.textureHeight,{format:En,type:vi,depthTexture:new Wa(l.textureWidth,l.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),f=null,o=await s.requestReferenceSpace(a),V.setContext(s),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function P(z){for(let F=0;F<z.removed.length;F++){let $=z.removed[F],K=M.indexOf($);K>=0&&(M[K]=null,S[K].disconnect($))}for(let F=0;F<z.added.length;F++){let $=z.added[F],K=M.indexOf($);if(K===-1){for(let lt=0;lt<S.length;lt++)if(lt>=M.length){M.push($),K=lt;break}else if(M[lt]===null){M[lt]=$,K=lt;break}if(K===-1)break}let st=S[K];st&&st.connect($)}}let N=new B,O=new B;function k(z,F,$){N.setFromMatrixPosition(F.matrixWorld),O.setFromMatrixPosition($.matrixWorld);let K=N.distanceTo(O),st=F.projectionMatrix.elements,lt=$.projectionMatrix.elements,gt=st[14]/(st[10]-1),Pt=st[14]/(st[10]+1),Ct=(st[9]+1)/st[5],Dt=(st[9]-1)/st[5],H=(st[8]-1)/st[0],_t=(lt[8]+1)/lt[0],tt=gt*H,j=gt*_t,ot=K/(-H+_t),At=ot*-H;if(F.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(At),z.translateZ(ot),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),st[10]===-1)z.projectionMatrix.copy(F.projectionMatrix),z.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let pt=gt+ot,U=Pt+ot,I=tt-At,Y=j+(K-At),nt=Ct*Pt/U*pt,ut=Dt*Pt/U*pt;z.projectionMatrix.makePerspective(I,Y,nt,ut,pt,U),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function Z(z,F){F===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(F.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let F=z.near,$=z.far;x.texture!==null&&(x.depthNear>0&&(F=x.depthNear),x.depthFar>0&&($=x.depthFar)),w.near=C.near=E.near=F,w.far=C.far=E.far=$,(R!==w.near||D!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,D=w.far),E.layers.mask=z.layers.mask|2,C.layers.mask=z.layers.mask|4,w.layers.mask=E.layers.mask|C.layers.mask;let K=z.parent,st=w.cameras;Z(w,K);for(let lt=0;lt<st.length;lt++)Z(st[lt],K);st.length===2?k(w,E,C):w.projectionMatrix.copy(E.projectionMatrix),ct(z,w,K)};function ct(z,F,$){$===null?z.matrix.copy(F.matrixWorld):(z.matrix.copy($.matrixWorld),z.matrix.invert(),z.matrix.multiply(F.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(F.projectionMatrix),z.projectionMatrixInverse.copy(F.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=go*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(l===null&&d===null))return c},this.setFoveation=function(z){c=z,l!==null&&(l.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let W=null;function at(z,F){if(h=F.getViewerPose(f||o),p=F,h!==null){let $=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let K=!1;$.length!==w.cameras.length&&(w.cameras.length=0,K=!0);for(let lt=0;lt<$.length;lt++){let gt=$[lt],Pt=null;if(d!==null)Pt=d.getViewport(gt);else{let Dt=u.getViewSubImage(l,gt);Pt=Dt.viewport,lt===0&&(t.setRenderTargetTextures(A,Dt.colorTexture,l.ignoreDepthValues?void 0:Dt.depthStencilTexture),t.setRenderTarget(A))}let Ct=y[lt];Ct===void 0&&(Ct=new hn,Ct.layers.enable(lt),Ct.viewport=new ne,y[lt]=Ct),Ct.matrix.fromArray(gt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(gt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),lt===0&&(w.matrix.copy(Ct.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),K===!0&&w.cameras.push(Ct)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")){let lt=u.getDepthInformation($[0]);lt&&lt.isValid&&lt.texture&&x.init(t,lt,s.renderState)}}for(let $=0;$<S.length;$++){let K=M[$],st=S[$];K!==null&&st!==void 0&&st.update(K,F,f||o)}W&&W(z,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),p=null}let V=new jd;V.setAnimationLoop(at),this.setAnimationLoop=function(z){W=z},this.dispose=function(){}}},ps=new pn,dy=new Xt;function py(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Kd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,A,S,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),l(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,A,S):g.isSpriteMaterial?f(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let A=t.get(g),S=A.envMap,M=A.envMapRotation;S&&(m.envMap.value=S,ps.copy(M),ps.x*=-1,ps.y*=-1,ps.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4(dy.makeRotationFromEuler(ps)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,A,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*A,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function l(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,A){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let A=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function my(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,S){let M=S.program;i.uniformBlockBinding(A,M)}function f(A,S){let M=s[A.id];M===void 0&&(p(A),M=h(A),s[A.id]=M,A.addEventListener("dispose",m));let T=S.program;i.updateUBOMapping(A,T);let v=t.render.frame;r[A.id]!==v&&(l(A),r[A.id]=v)}function h(A){let S=u();A.__bindingPointIndex=S;let M=n.createBuffer(),T=A.__size,v=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(A){let S=s[A.id],M=A.uniforms,T=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let v=0,E=M.length;v<E;v++){let C=Array.isArray(M[v])?M[v]:[M[v]];for(let y=0,w=C.length;y<w;y++){let R=C[y];if(d(R,v,y,T)===!0){let D=R.__offset,_=Array.isArray(R.value)?R.value:[R.value],b=0;for(let P=0;P<_.length;P++){let N=_[P],O=x(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,D+b,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(A,S,M,T){let v=A.value,E=S+"_"+M;if(T[E]===void 0)return typeof v=="number"||typeof v=="boolean"?T[E]=v:T[E]=v.clone(),!0;{let C=T[E];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return T[E]=v,!0}else if(C.equals(v)===!1)return C.copy(v),!0}return!1}function p(A){let S=A.uniforms,M=0,T=16;for(let E=0,C=S.length;E<C;E++){let y=Array.isArray(S[E])?S[E]:[S[E]];for(let w=0,R=y.length;w<R;w++){let D=y[w],_=Array.isArray(D.value)?D.value:[D.value];for(let b=0,P=_.length;b<P;b++){let N=_[b],O=x(N),k=M%T,Z=k%O.boundary,ct=k+Z;M+=Z,ct!==0&&T-ct<O.storage&&(M+=T-ct),D.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=O.storage}}}let v=M%T;return v>0&&(M+=T-v),A.__size=M,A.__cache={},this}function x(A){let S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),S}function m(A){let S=A.target;S.removeEventListener("dispose",m);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:f,dispose:g}}var Xa=class{constructor(t={}){let{canvas:e=vg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,A=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=qi,this.toneMappingExposure=1;let M=this,T=!1,v=0,E=0,C=null,y=-1,w=null,R=new ne,D=new ne,_=null,b=new Tt(0),P=0,N=e.width,O=e.height,k=1,Z=null,ct=null,W=new ne(0,0,N,O),at=new ne(0,0,N,O),V=!1,z=new _o,F=!1,$=!1,K=new Xt,st=new Xt,lt=new B,gt=new ne,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Dt(){return C===null?k:1}let H=i;function _t(L,X){return e.getContext(L,X)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),H===null){let X="webgl2";if(H=_t(X,L),H===null)throw _t(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let tt,j,ot,At,pt,U,I,Y,nt,ut,rt,It,yt,Et,Zt,dt,J,ft,Ut,bt,Gt,Wt,ee,G;function St(){tt=new P_(H),tt.init(),Wt=new ly(H,tt),j=new T_(H,tt,t,Wt),ot=new oy(H,tt),j.reverseDepthBuffer&&l&&ot.buffers.depth.setReversed(!0),At=new U_(H),pt=new Yv,U=new cy(H,tt,ot,pt,j,Wt,At),I=new E_(M),Y=new I_(M),nt=new Vg(H),ee=new S_(H,nt),ut=new L_(H,nt,At,ee),rt=new F_(H,ut,nt,At),Ut=new N_(H,j,U),dt=new A_(pt),It=new qv(M,I,Y,tt,j,ee,dt),yt=new py(M,pt),Et=new Zv,Zt=new ey(tt),ft=new b_(M,I,Y,ot,rt,d,c),J=new sy(M,rt,j),G=new my(H,At,j,ot),bt=new w_(H,tt,At),Gt=new D_(H,tt,At),At.programs=It.programs,M.capabilities=j,M.extensions=tt,M.properties=pt,M.renderLists=Et,M.shadowMap=J,M.state=ot,M.info=At}St();let it=new Fh(M,H);this.xr=it,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let L=tt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=tt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(N,O,!1))},this.getSize=function(L){return L.set(N,O)},this.setSize=function(L,X,Q=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=L,O=X,e.width=Math.floor(L*k),e.height=Math.floor(X*k),Q===!0&&(e.style.width=L+"px",e.style.height=X+"px"),this.setViewport(0,0,L,X)},this.getDrawingBufferSize=function(L){return L.set(N*k,O*k).floor()},this.setDrawingBufferSize=function(L,X,Q){N=L,O=X,k=Q,e.width=Math.floor(L*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,L,X)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(W)},this.setViewport=function(L,X,Q,et){L.isVector4?W.set(L.x,L.y,L.z,L.w):W.set(L,X,Q,et),ot.viewport(R.copy(W).multiplyScalar(k).round())},this.getScissor=function(L){return L.copy(at)},this.setScissor=function(L,X,Q,et){L.isVector4?at.set(L.x,L.y,L.z,L.w):at.set(L,X,Q,et),ot.scissor(D.copy(at).multiplyScalar(k).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(L){ot.setScissorTest(V=L)},this.setOpaqueSort=function(L){Z=L},this.setTransparentSort=function(L){ct=L},this.getClearColor=function(L){return L.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(L=!0,X=!0,Q=!0){let et=0;if(L){let q=!1;if(C!==null){let xt=C.texture.format;q=xt===pu||xt===du||xt===fu}if(q){let xt=C.texture.type,Rt=xt===vi||xt===ys||xt===mo||xt===pr||xt===lu||xt===hu,Nt=ft.getClearColor(),Ft=ft.getClearAlpha(),Yt=Nt.r,Jt=Nt.g,Ot=Nt.b;Rt?(p[0]=Yt,p[1]=Jt,p[2]=Ot,p[3]=Ft,H.clearBufferuiv(H.COLOR,0,p)):(x[0]=Yt,x[1]=Jt,x[2]=Ot,x[3]=Ft,H.clearBufferiv(H.COLOR,0,x))}else et|=H.COLOR_BUFFER_BIT}X&&(et|=H.DEPTH_BUFFER_BIT),Q&&(et|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Et.dispose(),Zt.dispose(),pt.dispose(),I.dispose(),Y.dispose(),rt.dispose(),ee.dispose(),G.dispose(),It.dispose(),it.dispose(),it.removeEventListener("sessionstart",ef),it.removeEventListener("sessionend",nf),cs.stop()};function ht(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let L=At.autoReset,X=J.enabled,Q=J.autoUpdate,et=J.needsUpdate,q=J.type;St(),At.autoReset=L,J.enabled=X,J.autoUpdate=Q,J.needsUpdate=et,J.type=q}function Mt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ht(L){let X=L.target;X.removeEventListener("dispose",Ht),ye(X)}function ye(L){Ze(L),pt.remove(L)}function Ze(L){let X=pt.get(L).programs;X!==void 0&&(X.forEach(function(Q){It.releaseProgram(Q)}),L.isShaderMaterial&&It.releaseShaderCache(L))}this.renderBufferDirect=function(L,X,Q,et,q,xt){X===null&&(X=Pt);let Rt=q.isMesh&&q.matrixWorld.determinant()<0,Nt=d0(L,X,Q,et,q);ot.setMaterial(et,Rt);let Ft=Q.index,Yt=1;if(et.wireframe===!0){if(Ft=ut.getWireframeAttribute(Q),Ft===void 0)return;Yt=2}let Jt=Q.drawRange,Ot=Q.attributes.position,te=Jt.start*Yt,he=(Jt.start+Jt.count)*Yt;xt!==null&&(te=Math.max(te,xt.start*Yt),he=Math.min(he,(xt.start+xt.count)*Yt)),Ft!==null?(te=Math.max(te,0),he=Math.min(he,Ft.count)):Ot!=null&&(te=Math.max(te,0),he=Math.min(he,Ot.count));let de=he-te;if(de<0||de===1/0)return;ee.setup(q,et,Nt,Q,Ft);let cn,ie=bt;if(Ft!==null&&(cn=nt.get(Ft),ie=Gt,ie.setIndex(cn)),q.isMesh)et.wireframe===!0?(ot.setLineWidth(et.wireframeLinewidth*Dt()),ie.setMode(H.LINES)):ie.setMode(H.TRIANGLES);else if(q.isLine){let Bt=et.linewidth;Bt===void 0&&(Bt=1),ot.setLineWidth(Bt*Dt()),q.isLineSegments?ie.setMode(H.LINES):q.isLineLoop?ie.setMode(H.LINE_LOOP):ie.setMode(H.LINE_STRIP)}else q.isPoints?ie.setMode(H.POINTS):q.isSprite&&ie.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ie.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Bt=q._multiDrawStarts,li=q._multiDrawCounts,se=q._multiDrawCount,Bn=Ft?nt.get(Ft).bytesPerElement:1,Hs=pt.get(et).currentProgram.getUniforms();for(let vn=0;vn<se;vn++)Hs.setValue(H,"_gl_DrawID",vn),ie.render(Bt[vn]/Bn,li[vn])}else if(q.isInstancedMesh)ie.renderInstances(te,de,q.count);else if(Q.isInstancedBufferGeometry){let Bt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,li=Math.min(Q.instanceCount,Bt);ie.renderInstances(te,de,li)}else ie.render(te,de)};function oe(L,X,Q){L.transparent===!0&&L.side===Ve&&L.forceSinglePass===!1?(L.side=un,L.needsUpdate=!0,Ko(L,X,Q),L.side=Yi,L.needsUpdate=!0,Ko(L,X,Q),L.side=Ve):Ko(L,X,Q)}this.compile=function(L,X,Q=null){Q===null&&(Q=L),g=Zt.get(Q),g.init(X),S.push(g),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),L!==Q&&L.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights();let et=new Set;return L.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){let Nt=xt[Rt];oe(Nt,Q,q),et.add(Nt)}else oe(xt,Q,q),et.add(xt)}),S.pop(),g=null,et},this.compileAsync=function(L,X,Q=null){let et=this.compile(L,X,Q);return new Promise(q=>{function xt(){if(et.forEach(function(Rt){pt.get(Rt).currentProgram.isReady()&&et.delete(Rt)}),et.size===0){q(L);return}setTimeout(xt,10)}tt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let On=null;function ci(L){On&&On(L)}function ef(){cs.stop()}function nf(){cs.start()}let cs=new jd;cs.setAnimationLoop(ci),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(L){On=L,it.setAnimationLoop(L),L===null?cs.stop():cs.start()},it.addEventListener("sessionstart",ef),it.addEventListener("sessionend",nf),this.render=function(L,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(X),X=it.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,X,C),g=Zt.get(L,S.length),g.init(X),S.push(g),st.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),z.setFromProjectionMatrix(st),$=this.localClippingEnabled,F=dt.init(this.clippingPlanes,$),m=Et.get(L,A.length),m.init(),A.push(m),it.enabled===!0&&it.isPresenting===!0){let xt=M.xr.getDepthSensingMesh();xt!==null&&jc(xt,X,-1/0,M.sortObjects)}jc(L,X,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Z,ct),Ct=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ct&&ft.addToRenderList(m,L),this.info.render.frame++,F===!0&&dt.beginShadows();let Q=g.state.shadowsArray;J.render(Q,L,X),F===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,q=m.transmissive;if(g.setupLights(),X.isArrayCamera){let xt=X.cameras;if(q.length>0)for(let Rt=0,Nt=xt.length;Rt<Nt;Rt++){let Ft=xt[Rt];rf(et,q,L,Ft)}Ct&&ft.render(L);for(let Rt=0,Nt=xt.length;Rt<Nt;Rt++){let Ft=xt[Rt];sf(m,L,Ft,Ft.viewport)}}else q.length>0&&rf(et,q,L,X),Ct&&ft.render(L),sf(m,L,X);C!==null&&(U.updateMultisampleRenderTarget(C),U.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(M,L,X),ee.resetDefaultState(),y=-1,w=null,S.pop(),S.length>0?(g=S[S.length-1],F===!0&&dt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function jc(L,X,Q,et){if(L.visible===!1)return;if(L.layers.test(X.layers)){if(L.isGroup)Q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(X);else if(L.isLight)g.pushLight(L),L.castShadow&&g.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||z.intersectsSprite(L)){et&&gt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(st);let Rt=rt.update(L),Nt=L.material;Nt.visible&&m.push(L,Rt,Nt,Q,gt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||z.intersectsObject(L))){let Rt=rt.update(L),Nt=L.material;if(et&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),gt.copy(L.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),gt.copy(Rt.boundingSphere.center)),gt.applyMatrix4(L.matrixWorld).applyMatrix4(st)),Array.isArray(Nt)){let Ft=Rt.groups;for(let Yt=0,Jt=Ft.length;Yt<Jt;Yt++){let Ot=Ft[Yt],te=Nt[Ot.materialIndex];te&&te.visible&&m.push(L,Rt,te,Q,gt.z,Ot)}}else Nt.visible&&m.push(L,Rt,Nt,Q,gt.z,null)}}let xt=L.children;for(let Rt=0,Nt=xt.length;Rt<Nt;Rt++)jc(xt[Rt],X,Q,et)}function sf(L,X,Q,et){let q=L.opaque,xt=L.transmissive,Rt=L.transparent;g.setupLightsView(Q),F===!0&&dt.setGlobalState(M.clippingPlanes,Q),et&&ot.viewport(R.copy(et)),q.length>0&&Jo(q,X,Q),xt.length>0&&Jo(xt,X,Q),Rt.length>0&&Jo(Rt,X,Q),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function rf(L,X,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[et.id]===void 0&&(g.state.transmissionRenderTarget[et.id]=new yi(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Co:vi,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let xt=g.state.transmissionRenderTarget[et.id],Rt=et.viewport||R;xt.setSize(Rt.z,Rt.w);let Nt=M.getRenderTarget();M.setRenderTarget(xt),M.getClearColor(b),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear(),Ct&&ft.render(Q);let Ft=M.toneMapping;M.toneMapping=qi;let Yt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),g.setupLightsView(et),F===!0&&dt.setGlobalState(M.clippingPlanes,et),Jo(L,Q,et),U.updateMultisampleRenderTarget(xt),U.updateRenderTargetMipmap(xt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ot=0,te=X.length;Ot<te;Ot++){let he=X[Ot],de=he.object,cn=he.geometry,ie=he.material,Bt=he.group;if(ie.side===Ve&&de.layers.test(et.layers)){let li=ie.side;ie.side=un,ie.needsUpdate=!0,of(de,Q,et,cn,ie,Bt),ie.side=li,ie.needsUpdate=!0,Jt=!0}}Jt===!0&&(U.updateMultisampleRenderTarget(xt),U.updateRenderTargetMipmap(xt))}M.setRenderTarget(Nt),M.setClearColor(b,P),Yt!==void 0&&(et.viewport=Yt),M.toneMapping=Ft}function Jo(L,X,Q){let et=X.isScene===!0?X.overrideMaterial:null;for(let q=0,xt=L.length;q<xt;q++){let Rt=L[q],Nt=Rt.object,Ft=Rt.geometry,Yt=et===null?Rt.material:et,Jt=Rt.group;Nt.layers.test(Q.layers)&&of(Nt,X,Q,Ft,Yt,Jt)}}function of(L,X,Q,et,q,xt){L.onBeforeRender(M,X,Q,et,q,xt),L.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),q.onBeforeRender(M,X,Q,et,L,xt),q.transparent===!0&&q.side===Ve&&q.forceSinglePass===!1?(q.side=un,q.needsUpdate=!0,M.renderBufferDirect(Q,X,et,q,L,xt),q.side=Yi,q.needsUpdate=!0,M.renderBufferDirect(Q,X,et,q,L,xt),q.side=Ve):M.renderBufferDirect(Q,X,et,q,L,xt),L.onAfterRender(M,X,Q,et,q,xt)}function Ko(L,X,Q){X.isScene!==!0&&(X=Pt);let et=pt.get(L),q=g.state.lights,xt=g.state.shadowsArray,Rt=q.state.version,Nt=It.getParameters(L,q.state,xt,X,Q),Ft=It.getProgramCacheKey(Nt),Yt=et.programs;et.environment=L.isMeshStandardMaterial?X.environment:null,et.fog=X.fog,et.envMap=(L.isMeshStandardMaterial?Y:I).get(L.envMap||et.environment),et.envMapRotation=et.environment!==null&&L.envMap===null?X.environmentRotation:L.envMapRotation,Yt===void 0&&(L.addEventListener("dispose",Ht),Yt=new Map,et.programs=Yt);let Jt=Yt.get(Ft);if(Jt!==void 0){if(et.currentProgram===Jt&&et.lightsStateVersion===Rt)return cf(L,Nt),Jt}else Nt.uniforms=It.getUniforms(L),L.onBeforeCompile(Nt,M),Jt=It.acquireProgram(Nt,Ft),Yt.set(Ft,Jt),et.uniforms=Nt.uniforms;let Ot=et.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ot.clippingPlanes=dt.uniform),cf(L,Nt),et.needsLights=m0(L),et.lightsStateVersion=Rt,et.needsLights&&(Ot.ambientLightColor.value=q.state.ambient,Ot.lightProbe.value=q.state.probe,Ot.directionalLights.value=q.state.directional,Ot.directionalLightShadows.value=q.state.directionalShadow,Ot.spotLights.value=q.state.spot,Ot.spotLightShadows.value=q.state.spotShadow,Ot.rectAreaLights.value=q.state.rectArea,Ot.ltc_1.value=q.state.rectAreaLTC1,Ot.ltc_2.value=q.state.rectAreaLTC2,Ot.pointLights.value=q.state.point,Ot.pointLightShadows.value=q.state.pointShadow,Ot.hemisphereLights.value=q.state.hemi,Ot.directionalShadowMap.value=q.state.directionalShadowMap,Ot.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ot.spotShadowMap.value=q.state.spotShadowMap,Ot.spotLightMatrix.value=q.state.spotLightMatrix,Ot.spotLightMap.value=q.state.spotLightMap,Ot.pointShadowMap.value=q.state.pointShadowMap,Ot.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=Jt,et.uniformsList=null,Jt}function af(L){if(L.uniformsList===null){let X=L.currentProgram.getUniforms();L.uniformsList=hr.seqWithValue(X.seq,L.uniforms)}return L.uniformsList}function cf(L,X){let Q=pt.get(L);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function d0(L,X,Q,et,q){X.isScene!==!0&&(X=Pt),U.resetTextureUnits();let xt=X.fog,Rt=et.isMeshStandardMaterial?X.environment:null,Nt=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Sr,Ft=(et.isMeshStandardMaterial?Y:I).get(et.envMap||Rt),Yt=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Jt=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ot=!!Q.morphAttributes.position,te=!!Q.morphAttributes.normal,he=!!Q.morphAttributes.color,de=qi;et.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(de=M.toneMapping);let cn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ie=cn!==void 0?cn.length:0,Bt=pt.get(et),li=g.state.lights;if(F===!0&&($===!0||L!==w)){let Tn=L===w&&et.id===y;dt.setState(et,L,Tn)}let se=!1;et.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==li.state.version||Bt.outputColorSpace!==Nt||q.isBatchedMesh&&Bt.batching===!1||!q.isBatchedMesh&&Bt.batching===!0||q.isBatchedMesh&&Bt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Bt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Bt.instancing===!1||!q.isInstancedMesh&&Bt.instancing===!0||q.isSkinnedMesh&&Bt.skinning===!1||!q.isSkinnedMesh&&Bt.skinning===!0||q.isInstancedMesh&&Bt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Bt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Bt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Bt.instancingMorph===!1&&q.morphTexture!==null||Bt.envMap!==Ft||et.fog===!0&&Bt.fog!==xt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==dt.numPlanes||Bt.numIntersection!==dt.numIntersection)||Bt.vertexAlphas!==Yt||Bt.vertexTangents!==Jt||Bt.morphTargets!==Ot||Bt.morphNormals!==te||Bt.morphColors!==he||Bt.toneMapping!==de||Bt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Bt.__version=et.version);let Bn=Bt.currentProgram;se===!0&&(Bn=Ko(et,X,q));let Hs=!1,vn=!1,Kr=!1,pe=Bn.getUniforms(),ti=Bt.uniforms;if(ot.useProgram(Bn.program)&&(Hs=!0,vn=!0,Kr=!0),et.id!==y&&(y=et.id,vn=!0),Hs||w!==L){ot.buffers.depth.getReversed()?(K.copy(L.projectionMatrix),Mg(K),bg(K),pe.setValue(H,"projectionMatrix",K)):pe.setValue(H,"projectionMatrix",L.projectionMatrix),pe.setValue(H,"viewMatrix",L.matrixWorldInverse);let Fi=pe.map.cameraPosition;Fi!==void 0&&Fi.setValue(H,lt.setFromMatrixPosition(L.matrixWorld)),j.logarithmicDepthBuffer&&pe.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&pe.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,vn=!0,Kr=!0)}if(q.isSkinnedMesh){pe.setOptional(H,q,"bindMatrix"),pe.setOptional(H,q,"bindMatrixInverse");let Tn=q.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),pe.setValue(H,"boneTexture",Tn.boneTexture,U))}q.isBatchedMesh&&(pe.setOptional(H,q,"batchingTexture"),pe.setValue(H,"batchingTexture",q._matricesTexture,U),pe.setOptional(H,q,"batchingIdTexture"),pe.setValue(H,"batchingIdTexture",q._indirectTexture,U),pe.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&pe.setValue(H,"batchingColorTexture",q._colorsTexture,U));let jr=Q.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0)&&Ut.update(q,Q,Bn),(vn||Bt.receiveShadow!==q.receiveShadow)&&(Bt.receiveShadow=q.receiveShadow,pe.setValue(H,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(ti.envMap.value=Ft,ti.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&X.environment!==null&&(ti.envMapIntensity.value=X.environmentIntensity),vn&&(pe.setValue(H,"toneMappingExposure",M.toneMappingExposure),Bt.needsLights&&p0(ti,Kr),xt&&et.fog===!0&&yt.refreshFogUniforms(ti,xt),yt.refreshMaterialUniforms(ti,et,k,O,g.state.transmissionRenderTarget[L.id]),hr.upload(H,af(Bt),ti,U)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(hr.upload(H,af(Bt),ti,U),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&pe.setValue(H,"center",q.center),pe.setValue(H,"modelViewMatrix",q.modelViewMatrix),pe.setValue(H,"normalMatrix",q.normalMatrix),pe.setValue(H,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Tn=et.uniformsGroups;for(let Fi=0,Oi=Tn.length;Fi<Oi;Fi++){let lf=Tn[Fi];G.update(lf,Bn),G.bind(lf,Bn)}}return Bn}function p0(L,X){L.ambientLightColor.needsUpdate=X,L.lightProbe.needsUpdate=X,L.directionalLights.needsUpdate=X,L.directionalLightShadows.needsUpdate=X,L.pointLights.needsUpdate=X,L.pointLightShadows.needsUpdate=X,L.spotLights.needsUpdate=X,L.spotLightShadows.needsUpdate=X,L.rectAreaLights.needsUpdate=X,L.hemisphereLights.needsUpdate=X}function m0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,X,Q){pt.get(L.texture).__webglTexture=X,pt.get(L.depthTexture).__webglTexture=Q;let et=pt.get(L);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=Q===void 0,et.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,X){let Q=pt.get(L);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(L,X=0,Q=0){C=L,v=X,E=Q;let et=!0,q=null,xt=!1,Rt=!1;if(L){let Ft=pt.get(L);if(Ft.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(H.FRAMEBUFFER,null),et=!1;else if(Ft.__webglFramebuffer===void 0)U.setupRenderTarget(L);else if(Ft.__hasExternalTextures)U.rebindTextures(L,pt.get(L.texture).__webglTexture,pt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ot=L.depthTexture;if(Ft.__boundDepthTexture!==Ot){if(Ot!==null&&pt.has(Ot)&&(L.width!==Ot.image.width||L.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(L)}}let Yt=L.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Rt=!0);let Jt=pt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Jt[X])?q=Jt[X][Q]:q=Jt[X],xt=!0):L.samples>0&&U.useMultisampledRTT(L)===!1?q=pt.get(L).__webglMultisampledFramebuffer:Array.isArray(Jt)?q=Jt[Q]:q=Jt,R.copy(L.viewport),D.copy(L.scissor),_=L.scissorTest}else R.copy(W).multiplyScalar(k).floor(),D.copy(at).multiplyScalar(k).floor(),_=V;if(ot.bindFramebuffer(H.FRAMEBUFFER,q)&&et&&ot.drawBuffers(L,q),ot.viewport(R),ot.scissor(D),ot.setScissorTest(_),xt){let Ft=pt.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ft.__webglTexture,Q)}else if(Rt){let Ft=pt.get(L.texture),Yt=X||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ft.__webglTexture,Q||0,Yt)}y=-1},this.readRenderTargetPixels=function(L,X,Q,et,q,xt,Rt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=pt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(Nt=Nt[Rt]),Nt){ot.bindFramebuffer(H.FRAMEBUFFER,Nt);try{let Ft=L.texture,Yt=Ft.format,Jt=Ft.type;if(!j.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=L.width-et&&Q>=0&&Q<=L.height-q&&H.readPixels(X,Q,et,q,Wt.convert(Yt),Wt.convert(Jt),xt)}finally{let Ft=C!==null?pt.get(C).__webglFramebuffer:null;ot.bindFramebuffer(H.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(L,X,Q,et,q,xt,Rt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=pt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(Nt=Nt[Rt]),Nt){let Ft=L.texture,Yt=Ft.format,Jt=Ft.type;if(!j.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=L.width-et&&Q>=0&&Q<=L.height-q){ot.bindFramebuffer(H.FRAMEBUFFER,Nt);let Ot=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ot),H.bufferData(H.PIXEL_PACK_BUFFER,xt.byteLength,H.STREAM_READ),H.readPixels(X,Q,et,q,Wt.convert(Yt),Wt.convert(Jt),0);let te=C!==null?pt.get(C).__webglFramebuffer:null;ot.bindFramebuffer(H.FRAMEBUFFER,te);let he=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await yg(H,he,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ot),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,xt),H.deleteBuffer(Ot),H.deleteSync(he),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,X=null,Q=0){L.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,L=arguments[1]);let et=Math.pow(2,-Q),q=Math.floor(L.image.width*et),xt=Math.floor(L.image.height*et),Rt=X!==null?X.x:0,Nt=X!==null?X.y:0;U.setTexture2D(L,0),H.copyTexSubImage2D(H.TEXTURE_2D,Q,0,0,Rt,Nt,q,xt),ot.unbindTexture()},this.copyTextureToTexture=function(L,X,Q=null,et=null,q=0){L.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,L=arguments[1],X=arguments[2],q=arguments[3]||0,Q=null);let xt,Rt,Nt,Ft,Yt,Jt,Ot,te,he,de=L.isCompressedTexture?L.mipmaps[q]:L.image;Q!==null?(xt=Q.max.x-Q.min.x,Rt=Q.max.y-Q.min.y,Nt=Q.isBox3?Q.max.z-Q.min.z:1,Ft=Q.min.x,Yt=Q.min.y,Jt=Q.isBox3?Q.min.z:0):(xt=de.width,Rt=de.height,Nt=de.depth||1,Ft=0,Yt=0,Jt=0),et!==null?(Ot=et.x,te=et.y,he=et.z):(Ot=0,te=0,he=0);let cn=Wt.convert(X.format),ie=Wt.convert(X.type),Bt;X.isData3DTexture?(U.setTexture3D(X,0),Bt=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(U.setTexture2DArray(X,0),Bt=H.TEXTURE_2D_ARRAY):(U.setTexture2D(X,0),Bt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);let li=H.getParameter(H.UNPACK_ROW_LENGTH),se=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Bn=H.getParameter(H.UNPACK_SKIP_PIXELS),Hs=H.getParameter(H.UNPACK_SKIP_ROWS),vn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,de.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,de.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ft),H.pixelStorei(H.UNPACK_SKIP_ROWS,Yt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Jt);let Kr=L.isDataArrayTexture||L.isData3DTexture,pe=X.isDataArrayTexture||X.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let ti=pt.get(L),jr=pt.get(X),Tn=pt.get(ti.__renderTarget),Fi=pt.get(jr.__renderTarget);ot.bindFramebuffer(H.READ_FRAMEBUFFER,Tn.__webglFramebuffer),ot.bindFramebuffer(H.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Oi=0;Oi<Nt;Oi++)Kr&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pt.get(L).__webglTexture,q,Jt+Oi),L.isDepthTexture?(pe&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pt.get(X).__webglTexture,q,he+Oi),H.blitFramebuffer(Ft,Yt,xt,Rt,Ot,te,xt,Rt,H.DEPTH_BUFFER_BIT,H.NEAREST)):pe?H.copyTexSubImage3D(Bt,q,Ot,te,he+Oi,Ft,Yt,xt,Rt):H.copyTexSubImage2D(Bt,q,Ot,te,he+Oi,Ft,Yt,xt,Rt);ot.bindFramebuffer(H.READ_FRAMEBUFFER,null),ot.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else pe?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(Bt,q,Ot,te,he,xt,Rt,Nt,cn,ie,de.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D(Bt,q,Ot,te,he,xt,Rt,Nt,cn,de.data):H.texSubImage3D(Bt,q,Ot,te,he,xt,Rt,Nt,cn,ie,de):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,q,Ot,te,xt,Rt,cn,ie,de.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,q,Ot,te,de.width,de.height,cn,de.data):H.texSubImage2D(H.TEXTURE_2D,q,Ot,te,xt,Rt,cn,ie,de);H.pixelStorei(H.UNPACK_ROW_LENGTH,li),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,se),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Bn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Hs),H.pixelStorei(H.UNPACK_SKIP_IMAGES,vn),q===0&&X.generateMipmaps&&H.generateMipmap(Bt),ot.unbindTexture()},this.copyTextureToTexture3D=function(L,X,Q=null,et=null,q=0){return L.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,et=arguments[1]||null,L=arguments[2],X=arguments[3],q=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,X,Q,et,q)},this.initRenderTarget=function(L){pt.get(L).__webglFramebuffer===void 0&&U.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?U.setTextureCube(L,0):L.isData3DTexture?U.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?U.setTexture2DArray(L,0):U.setTexture2D(L,0),ot.unbindTexture()},this.resetState=function(){v=0,E=0,C=null,ot.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var qa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vo=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ud=new B,fd=new ne,dd=new ne,gy=new B,pd=new Xt,va=new B,El=new Wn,md=new Xt,Cl=new Ms,Ya=class extends $t{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=df,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,va),this.boundingBox.expandByPoint(va)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,va),this.boundingSphere.expandByPoint(va)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(s),t.ray.intersectsSphere(El)!==!1&&(md.copy(s).invert(),Cl.copy(t.ray).applyMatrix4(md),!(this.boundingBox!==null&&Cl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Cl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ne,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===df?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===X0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;fd.fromBufferAttribute(s.attributes.skinIndex,t),dd.fromBufferAttribute(s.attributes.skinWeight,t),ud.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=dd.getComponent(r);if(o!==0){let a=fd.getComponent(r);pd.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(gy.copy(ud).applyMatrix4(pd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},yo=class extends Me{constructor(){super(),this.isBone=!0,this.type="Bone"}},vr=class extends fn{constructor(t=null,e=1,i=1,s,r,o,a,c,f=bn,h=bn,u,l){super(null,o,a,c,f,h,s,r,u,l),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gd=new Xt,xy=new Xt,$a=class n{constructor(t=[],e=[]){this.uuid=Ps(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Xt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:xy;gd.multiplyMatrices(a,e[r]),gd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new vr(e,t,t,En,Gn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new yo),this.bones.push(o),this.boneInverses.push(new Xt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},bs=class extends He{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new Xt,xd=new Xt,ya=[],_d=new ii,_y=new Xt,io=new $t,so=new Wn,Ss=class extends $t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_y)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ir),_d.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(_d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ir),so.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(so)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(i),t.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),xd.multiplyMatrices(i,ir),io.matrixWorld=xd,io.raycast(t,ya);for(let o=0,a=ya.length;o<a;o++){let c=ya[o];c.instanceId=r,c.object=this,e.push(c)}ya.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(s*this.count),s,this.count,uu,Gn));let r=this.morphTexture.source.data.data,o=0;for(let f=0;f<i.length;f++)o+=i[f];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Mo=class extends Mi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Za=new B,Ja=new B,vd=new Xt,ro=new Ms,Ma=new Wn,Rl=new B,yd=new B,Oh=class extends Me{constructor(t=new re,e=new Mo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Za.fromBufferAttribute(e,s-1),Ja.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Za.distanceTo(Ja);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,t.ray.intersectsSphere(Ma)===!1)return;vd.copy(s).invert(),ro.copy(t.ray).applyMatrix4(vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=this.isLineSegments?2:1,h=i.index,l=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=f){let g=h.getX(x),A=h.getX(x+1),S=ba(this,t,ro,c,g,A);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=ba(this,t,ro,c,x,m);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=f){let g=ba(this,t,ro,c,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=ba(this,t,ro,c,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ba(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Za.fromBufferAttribute(o,s),Ja.fromBufferAttribute(o,r),e.distanceSqToSegment(Za,Ja,Rl,yd)>i)return;Rl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rl);if(!(c<t.near||c>t.far))return{distance:c,point:yd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Md=new B,bd=new B,Ka=class extends Oh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Md.fromBufferAttribute(e,s),bd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Md.distanceTo(bd);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ws=class extends Mi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sd=new Xt,Bh=new Ms,Sa=new Wn,wa=new B,yr=class extends Me{constructor(t=new re,e=new ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Sd.copy(s).invert(),Bh.copy(t.ray).applyMatrix4(Sd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=i.index,u=i.attributes.position;if(f!==null){let l=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=l,x=d;p<x;p++){let m=f.getX(p);wa.fromBufferAttribute(u,m),wd(wa,m,c,s,t,e,this)}}else{let l=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=l,x=d;p<x;p++)wa.fromBufferAttribute(u,p),wd(wa,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wd(n,t,e,i,s,r,o){let a=Bh.distanceSqToPoint(n);if(a<e){let c=new B;Bh.closestPointToPoint(n,c),c.applyMatrix4(i);let f=s.ray.origin.distanceTo(c);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Mr=class extends fn{constructor(t,e,i,s,r,o,a,c,f){super(t,e,i,s,r,o,a,c,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,f;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),f=i[s]-o,f<0)a=s+1;else if(f>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],l=i[s+1]-h,d=(o-h)/l;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new kt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new B,s=[],r=[],o=[],a=new B,c=new Xt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let f=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),l=Math.abs(s[0].z);h<=f&&(f=h,i.set(1,0,0)),u<=f&&(f=u,i.set(0,1,0)),l<=f&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ja=class extends Xn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new kt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),f=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),l=c-this.aX,d=f-this.aY;c=l*h-d*u+this.aX,f=l*u+d*h+this.aY}return i.set(c,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kh=class extends ja{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,f){s(o,a,f*(a-r),f*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,f,h,u){let l=(o-r)/f-(a-r)/(f+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;l*=h,d*=h,s(o,a,l,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ta=new B,Il=new xu,Pl=new xu,Ll=new xu,qn=class extends Xn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let f,h;this.closed||a>0?f=s[(a-1)%r]:(Ta.subVectors(s[0],s[1]).add(s[0]),f=Ta);let u=s[a%r],l=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(f.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(l),d),m=Math.pow(l.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Il.initNonuniformCatmullRom(f.x,u.x,l.x,h.x,p,x,m),Pl.initNonuniformCatmullRom(f.y,u.y,l.y,h.y,p,x,m),Ll.initNonuniformCatmullRom(f.z,u.z,l.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(f.x,u.x,l.x,h.x,this.tension),Pl.initCatmullRom(f.y,u.y,l.y,h.y,this.tension),Ll.initCatmullRom(f.z,u.z,l.z,h.z,this.tension));return i.set(Il.calc(c),Pl.calc(c),Ll.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Td(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function vy(n,t){let e=1-n;return e*e*t}function yy(n,t){return 2*(1-n)*n*t}function My(n,t){return n*n*t}function fo(n,t,e,i){return vy(n,t)+yy(n,e)+My(n,i)}function by(n,t){let e=1-n;return e*e*e*t}function Sy(n,t){let e=1-n;return 3*e*e*n*t}function wy(n,t){return 3*(1-n)*n*n*t}function Ty(n,t){return n*n*n*t}function po(n,t,e,i,s){return by(n,t)+Sy(n,e)+wy(n,i)+Ty(n,s)}var zh=class extends Xn{constructor(t=new kt,e=new kt,i=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new kt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vh=class extends Xn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y),po(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hh=class extends Xn{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gh=class extends Xn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wh=class extends Xn{constructor(t=new kt,e=new kt,i=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new kt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends Xn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y),fo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xh=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],f=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Td(a,c.x,f.x,h.x,u.x),Td(a,c.y,f.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},Ay=Object.freeze({__proto__:null,ArcCurve:kh,CatmullRomCurve3:qn,CubicBezierCurve:zh,CubicBezierCurve3:Vh,EllipseCurve:ja,LineCurve:Hh,LineCurve3:Gh,QuadraticBezierCurve:Wh,QuadraticBezierCurve3:Qa,SplineCurve:Xh});var rn=class n extends re{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let f=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],l=[],d=[],p=0,x=[],m=i/2,g=0;A(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(d,2));function A(){let M=new B,T=new B,v=0,E=(e-t)/i;for(let C=0;C<=r;C++){let y=[],w=C/r,R=w*(e-t)+t;for(let D=0;D<=s;D++){let _=D/s,b=_*c+a,P=Math.sin(b),N=Math.cos(b);T.x=R*P,T.y=-w*i+m,T.z=R*N,u.push(T.x,T.y,T.z),M.set(P,E,N).normalize(),l.push(M.x,M.y,M.z),d.push(_,1-w),y.push(p++)}x.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){let w=x[y][C],R=x[y+1][C],D=x[y+1][C+1],_=x[y][C+1];(t>0||y!==0)&&(h.push(w,R,_),v+=3),(e>0||y!==r-1)&&(h.push(R,D,_),v+=3)}f.addGroup(g,v,0),g+=v}function S(M){let T=p,v=new kt,E=new B,C=0,y=M===!0?t:e,w=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*w,0),l.push(0,w,0),d.push(.5,.5),p++;let R=p;for(let D=0;D<=s;D++){let b=D/s*c+a,P=Math.cos(b),N=Math.sin(b);E.x=y*N,E.y=m*w,E.z=y*P,u.push(E.x,E.y,E.z),l.push(0,w,0),v.x=P*.5+.5,v.y=N*.5*w+.5,d.push(v.x,v.y),p++}for(let D=0;D<s;D++){let _=T+D,b=R+D;M===!0?h.push(b,b+1,_):h.push(b+1,b,_),C+=3}f.addGroup(g,C,M===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tc=class n extends rn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bo=class n extends re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),f(i),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let S=new B,M=new B,T=new B;for(let v=0;v<e.length;v+=3)d(e[v+0],S),d(e[v+1],M),d(e[v+2],T),c(S,M,T,A)}function c(A,S,M,T){let v=T+1,E=[];for(let C=0;C<=v;C++){E[C]=[];let y=A.clone().lerp(M,C/v),w=S.clone().lerp(M,C/v),R=v-C;for(let D=0;D<=R;D++)D===0&&C===v?E[C][D]=y:E[C][D]=y.clone().lerp(w,D/R)}for(let C=0;C<v;C++)for(let y=0;y<2*(v-C)-1;y++){let w=Math.floor(y/2);y%2===0?(l(E[C][w+1]),l(E[C+1][w]),l(E[C][w])):(l(E[C][w+1]),l(E[C+1][w+1]),l(E[C+1][w]))}}function f(A){let S=new B;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(A),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let A=new B;for(let S=0;S<r.length;S+=3){A.x=r[S+0],A.y=r[S+1],A.z=r[S+2];let M=m(A)/2/Math.PI+.5,T=g(A)/Math.PI+.5;o.push(M,1-T)}p(),u()}function u(){for(let A=0;A<o.length;A+=6){let S=o[A+0],M=o[A+2],T=o[A+4],v=Math.max(S,M,T),E=Math.min(S,M,T);v>.9&&E<.1&&(S<.2&&(o[A+0]+=1),M<.2&&(o[A+2]+=1),T<.2&&(o[A+4]+=1))}}function l(A){r.push(A.x,A.y,A.z)}function d(A,S){let M=A*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function p(){let A=new B,S=new B,M=new B,T=new B,v=new kt,E=new kt,C=new kt;for(let y=0,w=0;y<r.length;y+=9,w+=6){A.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),v.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),T.copy(A).add(S).add(M).divideScalar(3);let R=m(T);x(v,w+0,A,R),x(E,w+2,S,R),x(C,w+4,M,R)}}function x(A,S,M,T){T<0&&A.x===1&&(o[S]=A.x-1),M.x===0&&M.z===0&&(o[S]=T/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function g(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Ts=class n extends bo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ey={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ip(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,f,h,u,l,d;if(i&&(r=Ly(n,t,r,e)),n.length>80*e){a=f=n[0],c=h=n[1];for(let p=e;p<s;p+=e)u=n[p],l=n[p+1],u<a&&(a=u),l<c&&(c=l),u>f&&(f=u),l>h&&(h=l);d=Math.max(f-a,h-c),d=d!==0?32767/d:0}return So(r,o,e,a,c,d,0),o}};function ip(n,t,e,i,s){let r,o;if(s===Gy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Ad(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Ad(r,n[r],n[r+1],o);return o&&pc(o,o.next)&&(To(o),o=o.next),o}function As(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(pc(e,e.next)||_e(e.prev,e,e.next)===0)){if(To(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function So(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Oy(n,i,s,r);let a=n,c,f;for(;n.prev!==n.next;){if(c=n.prev,f=n.next,r?Ry(n,i,s,r):Cy(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(f.i/e|0),To(n),n=f.next,a=f.next;continue}if(n=f,n===a){o?o===1?(n=Iy(As(n),t,e),So(n,t,e,i,s,r,2)):o===2&&Py(n,t,e,i,s,r):So(As(n),t,e,i,s,r,1);break}}}function Cy(n){let t=n.prev,e=n,i=n.next;if(_e(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,f=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<f?a:f:c<f?c:f,l=s>r?s>o?s:o:r>o?r:o,d=a>c?a>f?a:f:c>f?c:f,p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=l&&p.y>=u&&p.y<=d&&or(s,a,r,c,o,f,p.x,p.y)&&_e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ry(n,t,e,i){let s=n.prev,r=n,o=n.next;if(_e(s,r,o)>=0)return!1;let a=s.x,c=r.x,f=o.x,h=s.y,u=r.y,l=o.y,d=a<c?a<f?a:f:c<f?c:f,p=h<u?h<l?h:l:u<l?u:l,x=a>c?a>f?a:f:c>f?c:f,m=h>u?h>l?h:l:u>l?u:l,g=qh(d,p,t,e,i),A=qh(x,m,t,e,i),S=n.prevZ,M=n.nextZ;for(;S&&S.z>=g&&M&&M.z<=A;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&or(a,h,c,u,f,l,S.x,S.y)&&_e(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&or(a,h,c,u,f,l,M.x,M.y)&&_e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&or(a,h,c,u,f,l,S.x,S.y)&&_e(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=A;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&or(a,h,c,u,f,l,M.x,M.y)&&_e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Iy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!pc(s,r)&&sp(s,i,i.next,r)&&wo(s,r)&&wo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),To(i),To(i.next),i=n=r),i=i.next}while(i!==n);return As(i)}function Py(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zy(o,a)){let c=rp(o,a);o=As(o,o.next),c=As(c,c.next),So(o,t,e,i,s,r,0),So(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ly(n,t,e,i){let s=[],r,o,a,c,f;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,f=ip(n,a,c,i,!1),f===f.next&&(f.steiner=!0),s.push(ky(f));for(s.sort(Dy),r=0;r<s.length;r++)e=Uy(s[r],e);return e}function Dy(n,t){return n.x-t.x}function Uy(n,t){let e=Ny(n,t);if(!e)return t;let i=rp(e,n);return As(i,i.next),As(e,e.next)}function Ny(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let l=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(l<=r&&l>i&&(i=l,s=e.x<e.next.x?e:e.next,l===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,f=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&or(o<f?r:i,o,c,f,o<f?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),wo(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Fy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Fy(n,t){return _e(n.prev,n,t.prev)<0&&_e(t.next,n,n.next)<0}function Oy(n,t,e,i){let s=n;do s.z===0&&(s.z=qh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,By(s)}function By(n){let t,e,i,s,r,o,a,c,f=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<f&&(a++,i=i.nextZ,!!i);t++);for(c=f;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,f*=2}while(o>1);return n}function qh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ky(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function or(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function zy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Vy(n,t)&&(wo(n,t)&&wo(t,n)&&Hy(n,t)&&(_e(n.prev,n,t.prev)||_e(n,t.prev,t))||pc(n,t)&&_e(n.prev,n,n.next)>0&&_e(t.prev,t,t.next)>0)}function _e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function pc(n,t){return n.x===t.x&&n.y===t.y}function sp(n,t,e,i){let s=Ea(_e(n,t,e)),r=Ea(_e(n,t,i)),o=Ea(_e(e,i,n)),a=Ea(_e(e,i,t));return!!(s!==r&&o!==a||s===0&&Aa(n,e,t)||r===0&&Aa(n,i,t)||o===0&&Aa(e,n,i)||a===0&&Aa(e,t,i))}function Aa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ea(n){return n>0?1:n<0?-1:0}function Vy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&sp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wo(n,t){return _e(n.prev,n,n.next)<0?_e(n,t,n.next)>=0&&_e(n,n.prev,t)>=0:_e(n,t,n.prev)<0||_e(n,n.next,t)<0}function Hy(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function rp(n,t){let e=new Yh(n.i,n.x,n.y),i=new Yh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ad(n,t,e,i){let s=new Yh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function To(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ec=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ed(t),Cd(i,t);let o=t.length;e.forEach(Ed);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Cd(i,e[c]);let a=Ey.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ed(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Cd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var nc=class n extends bo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},on=class n extends bo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},bi=class n extends re{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],f=[],h=[],u=t,l=(e-t)/s,d=new B,p=new kt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),f.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=l}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let A=g+m,S=A,M=A+i+1,T=A+i+2,v=A+1;a.push(S,M,v),a.push(M,T,v)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Es=class n extends re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),f=0,h=[],u=new B,l=new B,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let A=[],S=g/i,M=0;g===0&&o===0?M=.5/e:g===i&&c===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let v=T/e;u.x=-t*Math.cos(s+v*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+v*r)*Math.sin(o+S*a),p.push(u.x,u.y,u.z),l.copy(u).normalize(),x.push(l.x,l.y,l.z),m.push(v+M,1-S),A.push(f++)}h.push(A)}for(let g=0;g<i;g++)for(let A=0;A<e;A++){let S=h[g][A+1],M=h[g][A],T=h[g+1][A],v=h[g+1][A+1];(g!==0||o>0)&&d.push(S,M,v),(g!==i-1||c<Math.PI)&&d.push(M,T,v)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fe=class n extends re{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],f=[],h=new B,u=new B,l=new B;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let x=p/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),l.subVectors(u,h).normalize(),c.push(l.x,l.y,l.z),f.push(p/s),f.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,A=(s+1)*d+p;o.push(x,m,A),o.push(m,g,A)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ic=class n extends re{constructor(t=new Qa(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,f=new kt,h=new B,u=[],l=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(d,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),A(),g()}function m(S){h=t.getPointAt(S/e,h);let M=o.normals[S],T=o.binormals[S];for(let v=0;v<=s;v++){let E=v/s*Math.PI*2,C=Math.sin(E),y=-Math.cos(E);c.x=y*M.x+C*T.x,c.y=y*M.y+C*T.y,c.z=y*M.z+C*T.z,c.normalize(),l.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){let T=(s+1)*(S-1)+(M-1),v=(s+1)*S+(M-1),E=(s+1)*S+M,C=(s+1)*(S-1)+M;p.push(T,v,C),p.push(v,E,C)}}function A(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)f.x=S/e,f.y=M/s,d.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ay[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Le=class extends Mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yd,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ca(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var br=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$h=class extends br{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pf,endingEnd:pf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mf:r=t,a=2*e-i;break;case gf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case mf:o=t,c=2*i-e;break;case gf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let f=(i-e)*.5,h=this.valueSize;this._weightPrev=f/(e-a),this._weightNext=f/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,f=c-a,h=this._offsetPrev,u=this._offsetNext,l=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-l*m+2*l*x-l*p,A=(1+l)*m+(-1.5-2*l)*x+(-.5+l)*p+1,S=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+A*o[f+T]+S*o[c+T]+M*o[u+T];return r}},Zh=class extends br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,f=c-a,h=(i-e)/(s-e),u=1-h;for(let l=0;l!==a;++l)r[l]=o[f+l]*u+o[c+l]*h;return r}},Jh=class extends br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $h(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case yh:e=this.InterpolantFactoryMethodLinear;break;case tl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return yh;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Wy(s))for(let a=0,c=s.length;a!==c;++a){let f=s[a];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,f=t[a],h=t[a+1];if(f!==h&&(a!==1||f!==t[0]))if(s)c=!0;else{let u=a*i,l=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[l+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,l=o*i;for(let d=0;d!==i;++d)e[l+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,f=0;f!==i;++f)e[c+f]=e[a+f];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=yh;var Cs=class extends Yn{constructor(t,e,i){super(t,e,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Na;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Kh=class extends Yn{};Kh.prototype.ValueTypeName="color";var jh=class extends Yn{};jh.prototype.ValueTypeName="number";var Qh=class extends br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),f=t*a;for(let h=f+a;f!==h;f+=4)dn.slerpFlat(r,0,o,f-a,o,f,c);return r}},sc=class extends Yn{InterpolantFactoryMethodLinear(t){return new Qh(this.times,this.values,this.getValueSize(),t)}};sc.prototype.ValueTypeName="quaternion";sc.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Yn{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Na;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends Yn{};tu.prototype.ValueTypeName="vector";var eu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return f.push(h,u),this},this.removeHandler=function(h){let u=f.indexOf(h);return u!==-1&&f.splice(u,2),this},this.getHandler=function(h){for(let u=0,l=f.length;u<l;u+=2){let d=f[u],p=f[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Xy=new eu,nu=class{constructor(t){this.manager=t!==void 0?t:Xy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};nu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=class extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},rc=class extends Ao{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Dl=new Xt,Rd=new B,Id=new B,oc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rd),Id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Id),e.updateMatrixWorld(),Dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pd=new Xt,oo=new B,Ul=new B,iu=class extends oc{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),oo.setFromMatrixPosition(t.matrixWorld),i.position.copy(oo),Ul.copy(i.position),Ul.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ul),i.updateMatrixWorld(),s.makeTranslation(-oo.x,-oo.y,-oo.z),Pd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd)}},ac=class extends Ao{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},su=class extends oc{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends Ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new su}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var cc=class extends re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var _u="\\[\\]\\.:\\/",qy=new RegExp("["+_u+"]","g"),vu="[^"+_u+"]",Yy="[^"+_u.replace("\\.","")+"]",$y=/((?:WC+[\/:])*)/.source.replace("WC",vu),Zy=/(WCOD+)?/.source.replace("WCOD",Yy),Jy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),Ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),jy=new RegExp("^"+$y+Zy+Jy+Ky+"$"),Qy=["material","materials","bones","map"],ru=class{constructor(t,e,i){let s=i||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qy,"")}static parseTrackName(t){let e=jy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===f){f=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let o=t[s];if(o===void 0){let f=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=ru;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RM=new Float32Array(1);var Ld=new Xt,lc=class{constructor(t,e,i=0,s=1/0){this.ray=new Ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(t,e=!0,i=[]){return ou(t,this,i,e),i.sort(Dd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ou(t[s],this,i,e);return i.sort(Dd),i}};function Dd(n,t){return n.distance-t.distance}function ou(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)ou(r[o],t,e,!0)}}var Ud=new B,Ra=new B,hc=class{constructor(t=new B,e=new B){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ud.subVectors(t,this.start),Ra.subVectors(this.end,this.start);let i=Ra.dot(Ra),r=Ra.dot(Ud)/i;return e&&(r=Ne(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function mc(n){return Math.max(40,Math.min(160,Math.round(n/20)*20))}var op=n=>n/125;function Mu(n,t=!1){let e=new rc(t?13818367:16775935,t?13544653:16768745,t?1.47:1.54),i=new Eo(t?16768969:16773604,t?1.77:1.91);i.position.set(-6,10,5);let s=new Eo(t?11924735:14282239,t?1.37:1.18);return s.position.set(4,5,-6),n.add(i,e,s,i.target),t&&(i.castShadow=!0,Object.assign(i.shadow.camera,{left:-13,right:13,top:14,bottom:-14,near:.05,far:40}),i.shadow.normalBias=.019,i.shadow.bias=-38e-5,i.shadow.radius=3,i.shadow.mapSize.set(2048,2048)),i}var yu,ap=10;function Ls(){if(yu)return yu;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.24,.89],[.53,.54],[.84,.094],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),yu=new Mr(n)}function Si(n,t,e=.34){let i=new $t(new Ge(n,t),new be({map:Ls(),color:4141399,transparent:!0,opacity:e,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.018,i}var Ro=new B;function Rn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ro.copy(t),Ro[i]=0,Ro.normalize();let f=.5*o/(o+a),h=1-Ro.angleTo(n)/c;return Math.sign(Ro[e])===1?h*f:a/(o+a)+f+f*(1-h)}var gc=class extends ge{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new B,c=new B,f=new B(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,l=this.attributes.uv.array,d=h.length/6,p=new B,x=.5/s;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=f.x*Math.sign(a.x)+c.x*r,h[m+1]=f.y*Math.sign(a.y)+c.y*r,h[m+2]=f.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:p.set(1,0,0),l[g+0]=Rn(p,c,"z","y",r,i),l[g+1]=1-Rn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),l[g+0]=1-Rn(p,c,"z","y",r,i),l[g+1]=1-Rn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),l[g+0]=1-Rn(p,c,"x","z",r,t),l[g+1]=Rn(p,c,"z","x",r,i);break;case 3:p.set(0,-1,0),l[g+0]=1-Rn(p,c,"x","z",r,t),l[g+1]=1-Rn(p,c,"z","x",r,i);break;case 4:p.set(0,0,1),l[g+0]=1-Rn(p,c,"x","y",r,t),l[g+1]=1-Rn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),l[g+0]=Rn(p,c,"x","y",r,t),l[g+1]=1-Rn(p,c,"y","x",r,e);break}}};var lp=Math.PI*2,cp=(n,t)=>Math.sign(n)*Math.abs(n)**t;function hp(n,t,e,i=!0){let s=[],r=[],o=[],a=[],c=i?n:n+1;for(let h=0;h<t;h++)for(let u=0;u<c;u++){let[l,d,p,x=1,m=0,g=0]=e(u/n,h,u);if(s.push(l,d,p),a.push(x),o.push(m,g),h){if(u===n)continue;let A=(h-1)*c+u,S=(h-1)*c+(u+1)%c;r.push(A,S,A+c,A+c,S,S+c)}}let f=new re;return f.setAttribute("position",new zt(s,3)),f.setAttribute("uv",new zt(o,2)),f.setIndex(r),f.computeVertexNormals(),f.userData.ao=a,f}function ve(n,t=16,e=1,i=!1){let s=hp(t,n.length,(r,o)=>{let[a,c,f=c,h=0,u=1,l=0]=n[o],d=(r-.5)*lp,p=qt.clamp(.5+d/3.36,0,1);return[l+c*cp(Math.sin(d),e),a,h+f*cp(Math.cos(d),e),u,p,(a+.54)/1.08]},!i);if(i){let r=s.attributes.normal;for(let o=0;o<n.length;o++){let a=o*(t+1);r.setXYZ(a,0,r.getY(a),r.getZ(a)),r.setXYZ(a+t,0,r.getY(a),r.getZ(a))}}return s}function mn(n,t,e,i=12,s=8){return new Es(1,i,s).scale(n,t,e)}function Se(n,t,e,i=.06,s=1){return i?new gc(n,t,e,s,i):new ge(n,t,e)}function wi(n,t,e=8,i=1,s=0,r=[0,0,1]){let o=n.map(f=>new B(...f));if(s){let f=new qn(o);o=Array.from({length:s+1},(u,l)=>f.getPoint(l/s));let h=t;t=o.map((u,l)=>{let d=l/s*(h.length-1),p=Math.floor(d);return qt.lerp(h[p],h[p+1]??h[p],d-p)})}let a=new B(...r),c=o.map((f,h)=>{let u=o[Math.min(h+1,o.length-1)].clone().sub(o[Math.max(h-1,0)]).normalize();Math.abs(u.dot(a))>.995&&(a=new B(1,0,0));let l=a.clone().cross(u).normalize();return a=u.clone().cross(l).normalize(),[l,a]});return hp(e,o.length,(f,h)=>{let[u,l]=c[h],d=f*lp,p=o[h].clone().addScaledVector(u,t[h]*Math.cos(d)).addScaledVector(l,t[h]*i*Math.sin(d));return[p.x,p.y,p.z,.8+.2*Math.sin(Math.PI*h/(o.length-1))]})}function We(n,t,e=1){let i=new Tt(t),s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=(n.userData.ao?.[o]??1)*(typeof e=="function"?e(s.getX(o),s.getY(o),s.getZ(o)):e);r.push(i.r*a,i.g*a,i.b*a)}return n.setAttribute("color",new zt(r,3)),n}var ue={x:-3.42,z:-1.74},t2=3.25,Ar=(n,t,e)=>Math.min(e,Math.max(t,n)),xc=(n,t)=>Math.hypot(n,t),Vt=(n,t)=>xc(n.x-t.x,n.z-t.z),we=n=>-6.22-.6*Math.sin(n*.52),up=n=>n.z<we(n.x),Ai={left:-36,right:36,top:-55,bottom:29},vc={left:-13,right:13,top:76,bottom:100},gn=[{x:0,z:26},{x:0,z:78}],Io=[[-8,81],[8,81],[-9,88],[9,88],[-8,96],[8,96],[0,97]],fp=n=>n.z>=vc.top?1:0,In=[t2,-22.5,22.5],dp=n=>In.some(t=>Math.abs(n-t)<=1.28),$n=n=>fp(n)===1||!up(n)&&Math.abs(n.x)<10.4&&n.z<8,Zn=n=>up(n)?n.z<-28?2:1:0,Ti=[[-8.45,-.62,.94],[-8.6,-4.7,.83],[-1.11,-4.19,.67],[7.42,-3.29,1.15],[8.42,1.659,.78],[-7.92,7.2,.99],[-4.93,11.38,.82],[7.71,9.59,.99],[10.7,6.7,1.13],[-12,1.33,1.18],[-14,6.44,1.3],[-12,-3,.9],[14,-2.32,1.17],[-7.64,-10.81,1.32],[-4.32,-9.63,.95],[.59,-12.54,1.09],[9.43,-11.1,.94],[11.2,-12.3,1.26],[-12.63,-14.66,1.16],[-8.93,-17.42,.91],[-6.45,-23.45,1.22],[.13,-19.51,1.12],[7.38,-18.37,1.26],[11.37,-16.61,.95],[12.5,-23.17,1.26],[4.3,-26.42,1.21],[-10.55,-28.33,1.04],[-14.57,-21.21,.86],[-3.38,-29.71,.96],[14.59,-29.24,1.1]],Ds=[[-5.17,3.96,1],[5.32,4.26,.91],[8.2,-.06,.6],[1.16,-4.6,.58],[-9.45,5.38,.83],[-10.23,-10.8,.92],[-1.06,-10.43,.69],[7.62,-9.66,.61],[7.44,-21.5,1.1],[-6.53,-15.1,.72],[-13.6,-25.5,1.1],[1.43,-24.31,.81],[12.5,3.66,.69]],yc=[[1.77,-9.84],[6.29,-11.32],[-2.42,-14.43],[3.16,-16.08],[12.46,-14.67],[-10.74,-13.69],[-5.3,-19.4],[10.54,-22.29],[.3,-22.46],[-11.8,-22.36],[-4.91,-26.33],[5.77,-28.72],[13.67,-26.48],[-13.19,-9.16]];yc.push([-29,-14],[30,-10],[-23,-24],[20,-22],[32,-28],[27,-45],[8,-49],[-9,-51],[-17,-38],[-32,-49],[-30,-34],[3,-36],[14,-31],[-21,-46]);var bu=[[4.65,-10.23,4,0],[-2.26,-12.2,4,0],[19,-19,4,1],[9.11,-16.4,5,0],[-8.65,-12.6,5,0],[-16.4,-18.2,5,1],[-4.03,-17.15,6,0],[24.43,-12.11,6,0],[30.45,-23.52,6,1],[13.21,-21.82,7,0],[-29,-11.1,7,0],[-22,-25.16,7,1],[-12.18,4.03,0,0],[4.12,11.82,0,0],[-25,8,0,1],[12.73,2.03,1,0],[21.71,13.1,1,0],[29,19.5,1,1],[-5.5,14.88,2,0],[16.6,16.3,2,0],[7,24.85,2,1],[-15.36,21.08,3,0],[-28.82,18.1,3,0],[-11.52,26,3,1],[-12,-32,8,0],[6.35,-33.5,8,0],[17,-42,8,1],[10,-39.3,9,0],[-27,-37.4,9,0],[-30,-45.55,9,1],[-21,-34,10,0],[28,-35,10,0],[-14,-49,10,1],[-4.8,-40.51,11,0],[26.51,-47.4,11,0],[1.5,-51.6,11,1]],e2=[...yc,...bu];for(let n=0;n<258;n++){let t=Math.sin(n*78.59)*35,e=Math.cos(n*33.15)*41-13;Math.abs(t)<2.8&&e>22||Math.abs(t)<17&&e>=-31&&e<=11||Math.abs(e-we(t))<3||e2.some(([i,s])=>xc(t-i,e-s)<2.45)||Ti.some(([i,s])=>xc(t-i,e-s)<3.3)||Ds.some(([i,s])=>xc(t-i,e-s)<2.5)||(n%3===1?Ds:Ti).push([t,e,.74+n%11*.057])}var pp=[[-4.62,-3.98,2.47],[-2.17,-3.33,.72],[5.41,-2.42,.45],[-3.62,-1.91,.47],...[-4.32,4.32].flatMap(n=>[78,84,92,98].map(t=>[n,t,.87])),...Io.map(([n,t])=>[n,t,2.28]),...Ti.map(([n,t,e])=>[n,t,e*.582]),...Ds.map(([n,t,e])=>[n,t,e*.83])],_c=new Map,n2=(n,t)=>Math.floor(n/4)*256+Math.floor(t/4);for(let n of pp){let[t,e,i]=n;for(let s=Math.floor((t-i)/4);s<=Math.floor((t+i)/4);s++)for(let r=Math.floor((e-i)/4);r<=Math.floor((e+i)/4);r++){let o=s*256+r;_c.has(o)||_c.set(o,[]),_c.get(o).push(n)}}var i2=[];function Qe(n,t){let e=t>=vc.top?vc:Ai;if(n<e.left||n>e.right||t<e.top||t>e.bottom||Math.abs(t-we(n))<1.57&&!dp(n))return!1;for(let[i,s,r]of _c.get(n2(n,t))??i2)if((i-n)**2+(s-t)**2<r*r)return!1;return!0}function Su(n,t,e,i,s){let[r,o]=n,a=Math.floor(Math.random()*121);for(let c=0;c<121;c++){let f=(a+37*c)%121,h={x:r+f%11-5,z:o+Math.floor(f/11)-5};if(!(s&&h.x===s.homeX&&h.z===s.homeZ)&&!($n(h)||Zn(h)!==t||Math.abs(h.z-we(h.x))<1.9||Vt(h,gn[0])<2.2)&&!(!Qe(h.x,h.z)||!Qe(h.x+.35,h.z)||!Qe(h.x-.35,h.z)||!Qe(h.x,h.z+.35)||!Qe(h.x,h.z-.35))&&!(e.some(u=>u.hp&&Vt(u,h)<1.65)||i.some(u=>Vt(u,h)<1.1)))return h}return{x:r,z:o}}function wu(n,t,e){Qe(n.x+t,n.z+e)?(n.x+=t,n.z+=e):Qe(n.x+t,n.z)?n.x+=t:Qe(n.x,n.z+e)&&(n.z+=e)}function Tr(n,t){let e=t.x-n.x,i=t.z-n.z,s=e*e+i*i;if(!s)return!0;for(let[r,o,a]of pp){if(r+a<Math.min(n.x,t.x)||r-a>Math.max(n.x,t.x)||o+a<Math.min(n.z,t.z)||o-a>Math.max(n.z,t.z))continue;let c=Ar(((r-n.x)*e+(o-n.z)*i)/s,0,1);if((n.x+c*e-r)**2+(n.z+c*i-o)**2<a*a)return!1}if(Math.min(n.z,t.z)<-4&&Math.max(n.z,t.z)>-8.5){let r=Math.ceil(Math.sqrt(s)*24);for(let o=1;o<=r;o++){let a=n.x+e*o/r;if(Math.abs(n.z+i*o/r-we(a))<1.57&&!dp(a))return!1}}return!0}function Po(n,t){let e=fp(n)?vc:Ai,i={x:Ar(t.x,e.left,e.right),z:Ar(t.z,e.top,e.bottom)};if(!Qe(i.x,i.z))t:for(let h=.24;h<4;h+=.24)for(let u=0;u<24;u++){let l=Math.atan2(n.z-i.z,n.x-i.x)+Math.PI/12*u,d=i.x+h*Math.cos(l),p=i.z+h*Math.sin(l);if(Qe(d,p)){i.x=d,i.z=p;break t}}if(Tr(n,i))return[i];let s=[{...n,g:0,f:0}],r=new Map,o=s[0],a=h=>{let u=s.length;for(;u>0;){let l=u-1>>1;if(s[l].f<=h.f)break;s[u]=s[l],u=l}s[u]=h},c=()=>{let h=s[0],u=s.pop();if(s.length){let l=0;for(;2*l+1<s.length;){let d=2*l+1;if(d+1<s.length&&s[d+1].f<s[d].f&&d++,s[d].f>=u.f)break;s[l]=s[d],l=d}s[l]=u}return h};for(let h=0;s.length&&h<34500;h++){let u=c();if(!(u.g>(r.get(u.x*256+u.z)??1/0))){if(Vt(u,i)<Vt(o,i)&&(o=u),Vt(u,i)<.76&&Tr(u,i)){o={...i,prev:u};break}for(let l=-1;l<=1;l++)for(let d=-1;d<=1;d++){let p={x:Math.round(2*u.x+l)/2,z:Math.round(2*u.z+d)/2,prev:u},x=p.x*256+p.z,m=u.g+Vt(u,p);(r.get(x)??1/0)<=m||!Qe(p.x,p.z)||!Qe((u.x+p.x)/2,(u.z+p.z)/2)||(r.set(x,m),a({...p,g:m,f:m+Vt(p,i)*1.12}))}}}let f=[];for(;o.prev;){f.unshift({x:o.x,z:o.z});let h=o.prev;for(;h.prev&&Tr(o,h.prev);)h=h.prev;o=h}return f}function Pn(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var Mc=136,s2=-13,Tu=[[[0,27],[-2,22],[-2,13],[1.1,8],[-.7,3.5],[0,.72],[1.1,-.9],[3.25,-3.12],[3.25,-7],[3.25,-9.4],[2.3,-12.31],[3.32,-15.7],[.43,-18.5],[-2.1,-22.6],[-2.8,-27]],[[.23,.33],[-1.9,-.16],[-3.48,-1.09],[-4.15,-2.3]],[[-2.7,-.62],[-7,1.74],[-12,.16],[-17,2.4]],[[.38,1.01],[3.1,1.1],[6,.03],[11.27,1.1],[17,-.1]],[[2.85,-11.32],[6.9,-13.52],[11,-14.24],[14.76,-18.33],[12.04,-22.64],[7.33,-24.36],[3,-28.94]],[[2.5,-15.5],[-2.3,-15.4],[-5.88,-13.1],[-10.33,-12.2],[-14.8,-16.8],[-14.3,-22.8],[-19,-30],[-22,-42],[-13,-50]],[[-17,2.4],[-22.5,-3],[-22.5,-11],[-16,-16],[-14,-21]],[[17,-.1],[22.5,-3],[22.5,-10],[17,-17],[20,-26],[26,-36],[20,-48],[3,-52]],[[-2.8,-27],[3,-32],[6,-39],[-4,-45],[1,-52]],[[-30,15],[-16,19],[-2,22],[10,20],[23,14],[22.5,-3]],[[-22.5,-3],[-28,6],[-30,15]]],bc=Tu.map(n=>new qn(n.map(([t,e])=>new B(t,0,e))).getSpacedPoints(n.length*6));function Er(n,t,e=0){if(n*n+t*t<(2.05+e)**2)return!0;for(let[i,s]of bc.entries()){let r=(i===0?1.41:i===1?1.11:.838)+e;for(let o of s)if((o.x-n)**2+(o.z-t)**2<r*r)return!0}return!1}function mp(n){let t=Pn(307),e=n?3072:4096,i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d");s.scale(e/Mc,e/Mc),s.translate(68,81);let r=(l,d,p,x,m,g=0)=>{s.fillStyle=m,s.beginPath(),s.ellipse(l,d,p,x,g,0,Math.PI*2),s.fill()};function o(l,d,p,x,m){s.save(),s.translate(l,d),s.scale(p,x);let g=s.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,m),g.addColorStop(.43,m+"ac"),g.addColorStop(1,m+"00"),r(0,0,1,1,g),s.restore()}let a=s.createLinearGradient(0,24,1,-52);[[0,"#566675"],[.295,"#728b93"],[.42,"#617783"],[.59,"#688e89"],[.65,"#827a91"],[.78,"#695881"],[1,"#544c72"]].forEach(([l,d])=>a.addColorStop(l,d)),s.fillStyle=a,s.fillRect(-68,-81,136,136);for(let l=0;l<1130;l++){let d=t()*98-49,p=t()*110-70;s.globalAlpha=t()*.31,o(d,p,1+t()*5,.6+t()*4,t()>.5?"#c697a9":"#203853")}s.globalAlpha=1;for(let l=0;l<32e3;l++){let d=t()*90-45,p=t()*100-64;r(d,p,.043+t()*.23,.033+t()*.077,t()>.5?"#c5e9e125":"#162f572a",t()*2)}s.lineCap=s.lineJoin="round";let c=(l,d,p)=>{s.beginPath();for(let x of l)s.lineTo(x.x,x.z);s.strokeStyle=d,s.lineWidth=p,s.stroke()};for(let[l,d]of[["#73838b",.58],["#b1a099",.168],["#bdaea4",0]]){for(let[p,x]of bc.entries())c(x,l,(p===0?2.97:p===1?2.3:1.61)+d);r(.02,0,2.36+d,2.03+d,l,-.57)}for(let l=0;l<2900;l++){let d=bc[Math.floor(t()*bc.length)],p=d[Math.floor(t()*d.length)],x=p.x+t()*3.6-1.8,m=p.z+t()*3.6-1.8;Er(x,m,.1)&&r(x,m,.037+t()*.122,.019+t()*.064,t()<.45?"#7b637545":"#f9dfbf45",t()-.5)}for(let l=0;l<290;l++){let d=t()*72-36,p=t()*84-55;if(!Er(d,p,-.15))continue;let x=.094+t()*.284,m=x*.72;r(d,p+.038,x,m,"#837788"),r(d,p,x,m,"#c2b8b4")}let f=Array.from({length:690},(l,d)=>{let p=-65+d*.19;return{x:p,z:we(p)}});for(let[l,d]of[[3.58,"#48435f"],[3.21,"#635574"],[2.96,"#384266"],[2.765,"#85e4dc"],[2.64,"#3d97ab"],[2.26,"#236083"],[1.84,"#223e69"]])c(f,d,l);for(let l=0;l<478;l++){let d=t()*84-42,p=we(d)+(t()-.5)*2.31;r(d,p,t()*.22+.03,.014+t()*.046,t()<.3?"#e1fff99d":"#2cb8ce66",-.17*Math.cos(d*.52))}for(let[l,d,p]of Ti)o(l+.52*p,d-.53*p,2.77*p,2.4*p,"#373851"),o(l,d,.93*p,.78*p,"#1a293b");for(let[l,d,p]of Ds)o(l,d,1.6*p,1.29*p,"#414058");o(-4.53,-3.35,4.88,3.37,"#386976"),o(-2.11,-3.44,1.33,.83,"#6a6860");for(let l of In)o(l,we(l),2.3,3.42,"#192742");for(let l=0;l<225;l++){let d=t()*82-41,p=t()*94-59;if(Er(d,p,.82)||Math.abs(p-we(d))<2.5)continue;let x=.5+t()*1.4;for(let m=0;m<3;m++)s.strokeStyle=m?"#c9b4d54f":"#4259706b",s.lineWidth=.042,s.beginPath(),s.ellipse(d,p,x+m*.127,x*.72+m*.11,.53,.2+m*.27,4.98),s.stroke()}for(let l=0;l<12;l++){s.beginPath(),s.arc(0,0,2.035,l*.524,l*.524+.388),s.strokeStyle="#ede2cead",s.lineWidth=.049,s.stroke();let d=l*.524;r(2.033*Math.cos(d),2.033*Math.sin(d),.064,.064,"#685873")}let h=new Mr(i);h.colorSpace=ln,h.anisotropy=4;let u=new $t(new Ge(Mc,Mc),new Le({map:h,roughness:1}));return u.rotation.x=-Math.PI/2,u.position.z=s2,u.receiveShadow=!0,u}var si="#394766",r2="#29445c",Xe="#d6ccca",Cr="#dfa46a",Au="#8a6582",Sc="#84edde",Zi="#fffdf0",wc=Math.PI,{cos:Ln,sin:Jn}=Math;function gp(n,t){let e=Pn(147),i=V=>V[Math.floor(e()*V.length)],s=new Map,r={},o=new Xt,a=new dn,c=new B,f=new B,h=new pn;function u(V,z){return r[V]||(r[V]=z()),r[V]}function l(V,z,F,$,K,st,lt,gt,Pt=0,Ct=0,Dt=0,H=!0){let _t=V.id+"-"+H;s.has(_t)||s.set(_t,{g:V,cast:H,items:[]}),o.compose(f.set(F,$,K),a.setFromEuler(h.set(Pt,Ct,Dt,"YXZ")),c.set(st,lt,gt)),s.get(_t).items.push({matrix:o.clone(),color:new Tt(z),x:F,y:$,z:K,r:Math.max(st,lt,gt),cluster:x})}let d=[];function p(V,z,F,$,K){d.push({x:V,y:z,z:F,r:$,color:new Tt(K),cluster:x})}let x=null,m=(V,z,F,$,K,st,lt,gt=0,Pt=0,Ct=0,Dt=!0)=>l(u("orb",()=>We(mn(1,1,1,12,8),Zi,(H,_t)=>.84+_t*.17)),V,z,F,$,K,st,lt,gt,Pt,Ct,Dt),g=(V,z,F,$,K,st,lt,gt=0,Pt=0,Ct=0,Dt=.09)=>l(u("box"+Dt,()=>Se(1,1,1,Dt)),V,z,F,$,K,st,lt,gt,Pt,Ct),A=(V,z,F,$,K,st,lt,gt=0,Pt=0,Ct=0)=>l(u("cyl",()=>new rn(1,1,1,30)),V,z,F,$,K,st,lt,gt,Pt,Ct),S=(V,z,F,$,K,st,lt,gt=0,Pt=0,Ct=0,Dt=!1)=>l(u("small",()=>mn(1,1,1,6,4)),V,z,F,$,K,st,lt,gt,Pt,Ct,Dt),M=(V,z,F,$,K,st,lt,gt=0,Pt=!1)=>l(u("rock",()=>We(new Ts(1,0),Zi,(Ct,Dt)=>.8+.22*Dt)),V,z,F,$,K,st,lt,.11,gt,.14,Pt);function T(V,z,F,$,K=5){let st=e()*6.28;for(let lt=0;lt<K;lt++){let gt=st+lt*2.4,Pt=F*(.65+.55*e()),Ct=u("petal",()=>We(ve([[0,.047,.03],[.34,.18,.086],[.63,.165,.077],[.911,.095,.048,.048],[1,.002,.002,.09]],5),Zi,(Dt,H)=>.54+.55*H));l(Ct,i($),V,.008,z,Pt,Pt,Pt,e()*.9+.28,gt,0,F>.45)}}let v=["#8ca4ae","#8595b5","#ad9aba","#8fbfb6"],E=["#384964","#5a6791","#709aab","#64baae"];n.add(mp(t));function C(V,z,F,$){if(Er(V,z,.28))return;let K=u("stalk",()=>wi([[0,0,0],[.16,.57,0],[.12,.87,0],[0,1,0]],[.072,.049,.071,.045],5));l(K,"#675580",V,0,z,F,F,F),S($,V,F,z,.172*F,.256*F,.169*F),S(Xe,V-.04*F,F*1.112,z+.085*F,.109*F,.116*F,.102*F)}function y(V,z,F,$){let K=z<-28,st=$%4===1,lt=K?"#695580":"#485471",gt=K?"#f59b94":st?"#9fe6d6":"#ffbd90",Pt=K?"#8a657f":st?"#417f8c":"#906884",Ct=u("spire",()=>We(ve([[0,.528],[.294,.34],[.645,.21,.219,0,1,-.091],[1.31,.135,.135,0,1,-.241],[1.86,.172,.17,0,1,-.143],[2.22,.31],[2.48,.523]],10),Zi,(_t,tt)=>.72+tt*.09)),Dt=u("saucer",()=>{let _t=ve([[-.31,.035],[-.255,.59],[-.157,1.24],[-.062,1.445],[.051,1.478],[.194,1.15],[.28,.596],[.473,.281],[.508,.002]],28),tt=_t.attributes.position;for(let j=0;j<tt.count;j++){let ot=Math.atan2(tt.getX(j),tt.getZ(j));tt.setY(j,tt.getY(j)+.091*Math.sin(ot*4)*Math.hypot(tt.getX(j),tt.getZ(j)))}return _t.computeVertexNormals(),We(_t,Zi,(j,ot)=>.87+ot*.58)});function H(_t,tt,j,ot){l(Ct,lt,_t,0,tt,j,j,j);for(let At=0;At<3;At++){let pt=2.132+At*.109;A(At===1?gt:Pt,_t,pt*j,tt,(.319+At*.071)*j,.074*j,(.319+At*.071)*j)}l(Dt,gt,_t,2.491*j,tt,1.018*j,j,1.018*j,ot,.11,ot),l(Dt,Pt,_t,2.597*j,tt,j,j,j,ot,.11,ot),m(gt,_t,3.094*j,tt,.186*j,.151*j,.186*j);for(let At=0;At<9;At++){let pt=At*2.399,U=.962*Jn(pt),I=.962*Ln(pt),Y=ot*(U-I)+.09*Math.sin(4*(pt-.11));if(S(gt,_t+U*j,(2.831+Y)*j,tt+I*j,.098*j,.047*j,.11*j),At%2===0){let nt=.31+.232*Math.cos(At*6.9);S(lt,_t+U*j,(2.31-nt*.5+Y)*j,tt+I*j,.024*j,(nt*.6+.026)*j,.024*j),S(gt,_t+U*j,(2.29-nt+Y)*j,tt+I*j,.069*j,.135*j,.069*j),p(_t+U*j,(2.29-nt+Y)*j,tt+I*j,.704*j,gt)}}}if(x={x:V,z,s:F},$%5===2){let _t=u("ancient",()=>new Fe(1,.17,7,36,5.59));l(_t,"#484268",V,1.48*F,z,F,F,F,.03,-.4,.962),l(_t,"#88ccd4",V,1.48*F,z,.975*F,.975*F,.975*F,.03,-.4,.81),l(_t,lt,V,1.48*F,z,1.12*F,1.12*F,1.12*F,.03,-.4,1.53);let tt=u("seed",()=>new on(1));l(tt,gt,V,1.58*F,z,.297*F,.557*F,.297*F,0,.62),p(V,1.58*F,z,2.08*F,gt),M(lt,V,.293*F,z,.885*F,.598*F,.68*F,.62)}else if(K){let _t=u("curl",()=>We(wi([[.13,0,0],[.47,.46,.05],[.88,1.07,-.07],[.75,1.714,-.267],[.37,2.16,-.228],[.38,2.538,-.144]],[.295,.301,.209,.174,.109,.018],t?6:9,.77,t?5:12),Zi,(j,ot)=>.57+.175*ot));for(let j=0;j<4;j++){let ot=j*wc*.5+$*.53,At=.84+.23*Ln(j*1.8+$);l(_t,j%2?"#997aab":"#627e99",V,0,z,F,F*At,F,0,ot);for(let pt=0;pt<3;pt++){let U=.737+.154*pt,I=.04-pt*.07,Y=.68+.19*pt,nt=(.093-pt*.012)*F;S(j%2?"#ffc887":"#aadcca",V+(Ln(ot)*U+Jn(ot)*I)*F,F*At*Y,z+(Ln(ot)*I-Jn(ot)*U)*F,nt,nt,nt)}S("#eeb09f",V+(.38*Ln(ot)-.15*Jn(ot))*F,2.62*F*At,z+(-.15*Ln(ot)-.38*Jn(ot))*F,.055*F,.13*F,.055*F)}let tt=u("violet-seed",()=>We(ve([[0,.012],[.16,.211],[.59,.363],[.81,.299],[1,.012]],7),Zi,(j,ot)=>.76+.4*ot));p(V,1.951*F,z,2.436*F,"#ee85ab"),l(tt,"#eda3a7",V,1.275*F,z,F,1.135*F,F,0,$),l(tt,"#ffd695",V,1.616*F,z,1.075*F,.521*F,1.075*F,0,$),l(tt,"#ffd695",V,2.597*F,z,.304*F,.328*F,.304*F,0,$)}else if(z<we(V)&&$%3===0){let _t=u("lens",()=>new Fe(1,.077,6,29));for(let tt of[-1,1]){let j=u("fin",()=>We(ve([[0,.36,.329],[.577,.435,.341],[1.252,.184,.258],[2,.115,.181],[2.18,0,0]],6),Zi,(ot,At)=>.74+.12*At));l(j,"#484361",V+.526*tt*F,0,z,F,F,F,0,.07,-tt*.202),l(_t,"#9adaa9",V+.83*tt*F,1.47*F,z,.218*F,.248*F,.195*F,1.57,0,.14)}p(V,1.87*F,z,2.88*F,"#8ffff2"),m("#447486",V,1.87*F,z,.392*F,.39*F,.392*F),m("#a5f2d5",V,1.878*F,z,.281*F,.281*F,.48*F),l(_t,"#d5b48b",V,1.87*F,z,.571*F,.571*F,.571*F,.11,-.21),l(_t,"#95ccc1",V,1.87*F,z,.751*F,.751*F,.751*F,.81,1.34);for(let tt=0;tt<3;tt++)S("#c4e7e4",V,(.57+.286*tt)*F,z,.074*F,.11*F,.074*F)}else H(V,z,F,.14*Math.sin($+1)),H(V-.839*F,z+.4*F,.48*F,-.172);x=null;for(let _t=0;_t<6;_t++){let tt=_t*2.39;T(V+.553*F*Ln(tt),z+.553*F*Jn(tt),(.64+.447*e())*F,K?v:E,5),_t<3&&C(V+.918*F*Ln(tt),z+.918*F*Jn(tt),F*.644,gt)}}Ti.forEach(([V,z,F],$)=>y(V,z,F,$));for(let V=0;V<20;V++)for(let z of[-1,1]){let F=z*40,$=V*4.65-57;M("#57627f",F,0,$,3.36,3+e()*4,4.71,V,!0),M("#514967",V*4.45-40,0,z>0?33:-60,4.29,3+e()*3,4.2,V,!0)}function w(V,z,F){for(let $=0;$<5;$++){let K=$*2.4,st=$?.718:0,lt=F*($?.25+e()*.35:1);M(i(["#414966","#555472","#6e627d"]),V+F*st*Ln(K),.24*lt,z+F*st*Jn(K),lt,.834*lt,lt*.86,K,!0),T(V+F*Ln(K),z+F*Jn(K),F*(.47+e()*.64),E)}for(let $=0;$<3;$++){let K=($-1)*F*.376,st=F*($===1?1.59:1.15),lt=u("spike",()=>new tc(1,1,5));l(lt,["#987dab","#9eb6c8","#a38991"][$],V+K,.54*st,z,st*.245,st,st*.25,0,.39,-K*.7)}}for(let V of Ds)w(...V);for(let V=0;V<(t?3160:5530);V++){let z=e()*76-38,F=e()*88-57;if(Math.abs(F-we(z))<1.78||Er(z,F,.02))continue;let $=e();if($<.11){let K=i(["#ce9e91","#80c0d4","#ffb791","#a786ce"]);for(let st=0;st<3;st++)C(z+e()*.53,F+e()*.37,.39+e()*.41,K)}else if($<.25)T(z,F,.36+e()*.41,e()<.6?E:v,5);else if($<.35)for(let K=0;K<3;K++){let st=e()*.186+.047;M("#6e6383",z+e()*.44,.007,F+e()*.4,st,.6*st,st,e()*6)}else T(z,F,.11+e()*.201,v,3)}for(let V=0;V<204;V++){let z=e()*76-38;if(In.some(st=>Math.abs(z-st)<1.86))continue;let F=V%2?1:-1,$=we(z)+F*(1.39+e()*.179),K=e()*.363+.088;M("#595677",z,.008,$,K,.762*K,K*.968,e()*4,!0),V%3===0&&T(z,$+F*.3,.85,E),V%6===0&&m("#58909f",z,.014,$-F*.65,.231,.029,.167)}let R=-4.65,D=-4.02;x={x:R,z:D,s:1.4,lab:!0},A(si,R,.18,D,2.49,.34,2.21),A(Xe,R,.373,D,2.45,.12,2.188),A("#c1ced4",R,1.27,D,2.21,1.71,2.03),A(Xe,R,1.44,D,2.23,1.511,2.059),A(si,R,1.665,D,2.264,.956,2.088),A("#30637e",R,1.698,D,2.282,.707,2.095),A("#6caabb",R,1.913,D,2.287,.19,2.102);for(let V=0;V<12;V++){let z=V*wc/6;g(Xe,R+2.22*Jn(z),1.69,D+2.055*Ln(z),.135,1.15,.107,0,z)}m(Xe,R,2.23,D,2.342,1.317,2.186),A(Au,R,2.364,D,2.365,.241,2.193),A(Xe,R,2.167,D,2.4,.217,2.239),A(si,R,3.437,D,.99,.188,.893),A(Cr,R,3.594,D,.852,.136,.765),m("#5d91ab",R,3.65,D,.674,.319,.61),A(si,R-1.031,3.762,D-.13,.048,1.786,.048),m(Cr,R-1.031,4.639,D-.13,.131,.131,.131),g(Xe,R,.82,D+1.973,1.67,2.56,.648,0,0,0,.173),g(si,R,.91,D+2.081,1.426,2.055,.636,0,0,0,.158),g("#5d849b",R,.906,D+2.225,1.17,1.81,.389,0,0,0,.128),g(si,R,.853,D+2.431,.052,1.674,.04);for(let V of[-1,1])g(Sc,R+.306*V,1.252,D+2.43,.355,.356,.057,0,0,0,.282);g(Au,R,2.115,D+2.149,1.893,.311,.947),g(Xe,R,2.1,D+2.645,.928,.092,.045);for(let V=0;V<3;V++)g(V===2?"#8ba2b0":Xe,R,.345-V*.127,D+2.408+V*.245,1.723+.079*V,.194,.411);let _=R+.027;A(Xe,_,2.822,D+1.948,.525,.124,.525,wc/2),A(Au,_,2.822,D+2.023,.425,.062,.425,wc/2),m(Cr,_,2.822,D+2.105,.209,.209,.093),l(u("logo",()=>new Fe(.299,.032,6,26)),Xe,_,2.822,D+2.179,1,.44,1,0,0,.388);for(let V of[-1,1])g(si,R+1.25*V,1.049,D+1.698,.253,1.98,.213,0,.644*V),g(Sc,R+1.289*V,1.042,D+1.783,.069,.603,.117,0,.644*V);x=null,g(si,ue.x,.614,ue.z,.396,1.226,.375),g(Xe,ue.x,1.098,ue.z,.865,.694,.323,-.29),g(r2,ue.x,1.132,ue.z+.117,.742,.548,.161,-.29),g(Sc,ue.x,1.176,ue.z+.218,.231,.24,.044,-.29,0,.785);for(let[V,z,F]of[[-2.09,.426,-3.056],[-1.386,.365,-3.69],[-2.041,1.101,-3.181],[-7.181,.404,-2.224]]){let $=z>1?.72:1;g("#535671",V,z,F,.899*$,.822*$,.825*$,0,-.258),g(Cr,V,z+.254*$,F,.934*$,.186*$,.848*$,0,-.258),g(Xe,V-.091,z-.052,F+.394*$,.416*$,.229*$,.052*$,0,-.258)}for(let V of In){let z=we(V);for(let F=0;F<11;F++){let $=z-2.167+.433*F;g(F%2?"#686b81":"#777c90",V,.045,$,3.17,.115,.418,0,0,0,.049);for(let K of[-1,1])if(g(Sc,V+K*1.276,.108,$,.056,.021,.357),F%4===1&&g("#e6dacc",V+K*.16,.108,$,.362,.021,.069,0,-.539*K),F%5===0){let st=V+K*1.549;A(si,st,.447,$,.132,.878,.132),A(Xe,st,.717,$,.168,.49,.168),A(Cr,st,.94,$,.182,.13,.182)}}for(let F of[-1,1])g("#444061",V+F*1.54,.164,z,.153,.249,4.707),g("#89d2da",V+F*1.54,.678,z,.121,.109,4.473)}let b=5.41,P=-2.42;A("#353c5a",b,.868,P,.105,1.736,.105),A(Xe,b,1.727,P,.15,.182,.15),g("#6d7591",b,1.277,P,1.5,.55,.17,0,-.25,.09),g("#374661",b-.024,1.307,P+.053,1.417,.433,.124,0,-.25,.09);for(let V of[-1,1])g(Xe,b-.22,1.342+.075*V,P+.126,.305,.105,.058,0,-.25,V*.668);g(Xe,b+.032,1.34,P+.157,.535,.097,.06,0,-.25,.09);for(let V=0;V<=12;V++)for(let z of[-1,1])for(let[F,$]of[[36.36*z,-55+7*V],[-36+V*6,z>0?29.33:-55.33]])A(si,F,.293,$,.148,.58,.148),A(Cr,F,.629,$,.129,.107,.129);let N=new Le({roughness:.92});for(let V of s.values()){let{g:z,cast:F,items:$}=V,K=new Map;for(let lt of $){let gt=Math.floor(lt.x/8)*8+4,Pt=Math.floor(lt.z/8)*8+4,Ct=gt*256+Pt;K.has(Ct)||K.set(Ct,{x:gt,z:Pt,r:0,items:[]});let Dt=K.get(Ct);Dt.r=Math.max(Dt.r,lt.r+6+Math.abs(lt.y-1.127)*1.68),Dt.items.push(lt)}V.cells=[...K.values()],V.items=null;let st=V.mesh=new Ss(z,N,$.length);st.instanceMatrix.setUsage(Is),st.setColorAt(0,$[0].color),st.instanceColor.setUsage(Is),st.frustumCulled=!1,st.castShadow=F,st.receiveShadow=!0,n.add(st)}let O=new Ss(new Ge(1,1),new be({transparent:!0,map:Ls(),depthWrite:!1,blending:Cn,opacity:.35,fog:!1}),d.length);O.frustumCulled=!1,n.add(O);let k=-100,Z=-100,ct=0,W=0,at=0;return(V,z,F,$,K)=>{if(Math.hypot(V-k,z-Z)<.22&&Math.abs(F-ct)<.015&&$===W&&K===at)return;k=V,Z=z,ct=F,W=$,at=K;let st=Jn(F),lt=Ln(F);a.setFromEuler(h.set(-.543,F,0,"YXZ"));let gt=0;for(let Pt of d){let{x:Ct,y:Dt,z:H,r:_t,color:tt,cluster:j}=Pt,ot=(Ct-V)*lt-(H-z)*st,At=(H-z)*lt+(Ct-V)*st;if(Math.abs(ot)>$+_t||Math.abs((Dt-1.127)*.856-At*.517)>K+_t)continue;let pt=(j.z-z)*lt+(j.x-V)*st;pt>.24&&Math.abs((j.x-V)*lt-(j.z-z)*st)<1.77*j.s+.42&&pt<6.8*j.s||(o.compose(f.set(Ct+st*_t*.23,Dt+_t*.14,H+lt*_t*.23),a,c.set(_t,_t,1)),O.setMatrixAt(gt,o),O.setColorAt(gt++,tt))}O.count=gt,gt&&(O.instanceMatrix.needsUpdate=!0,O.instanceColor.needsUpdate=!0);for(let{mesh:Pt,cells:Ct,cast:Dt}of s.values()){let H=0;for(let _t of Ct){let tt=_t.x-V,j=_t.z-z;if(!(Math.abs(tt*lt-j*st)>$+_t.r+2||Math.abs(tt*st+j*lt)>K*1.94+_t.r*2+2))for(let ot of _t.items){let At=ot.x-V,pt=ot.z-z;if(ot.r>=4.2&&(Math.abs(ot.x)>=40||ot.z>=33||ot.z<=-60)&&At*st+pt*lt>0)continue;let U=ot.r+(Dt?1.07:.45);if(Math.abs(At*lt-pt*st)>$+U||Math.abs((ot.y-1.127)*.856-(At*st+pt*lt)*.517)>K+U)continue;let I=ot.cluster;if(I){let Y=(I.x-V)*lt-(I.z-z)*st,nt=(I.z-z)*lt+(I.x-V)*st;if(I.lab){if(nt>.24&&nt<5.85&&Math.abs(Y)<2.77&&ot.y>.41)continue}else if(nt>.24&&Math.abs(Y)<1.77*I.s+.42&&nt<6.8*I.s)continue}Pt.setMatrixAt(H,ot.matrix),Pt.setColorAt(H,ot.color),H++}}if(Pt.count=H,Pt.visible=H>0,!!H)for(let _t of[Pt.instanceMatrix,Pt.instanceColor])_t.clearUpdateRanges(),_t.addUpdateRange(0,_t.itemSize*H),_t.needsUpdate=!0}}}var Ki=["Headgear","Overhead-Gear","Facegear","Neckgear","Bodygear","Mainhand-Gear","Offhand-Gear","Leggear","Footgear","Handgear","Wristgear","Auragear"],Rr=["Beginner","Vanguard"],ji=(n,t)=>n===5||n===6?!t:n>=14?!!t:!0,Ir=n=>n.gear.includes(14)?"thrust":n.gear.includes(15)?"slash":n.gear.includes(5)?"scan":"punch",Dn={thrust:.4,slash:.5,scan:.4},Lo=[[.27,.72],[.31,.56]],Eu=n=>n==="scan"?4.2:2.05,Tc=[3,4,5,6,7,8,9,10],o2=[["Orbit Shell","\u0E2B\u0E21\u0E27\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E0A\u0E31\u0E49\u0E19\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E01\u0E32\u0E28","def",2],["Halo Relay","\u0E40\u0E2A\u0E32\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E27\u0E07\u0E42\u0E04\u0E08\u0E23","pulse",4],["Echo Visor","\u0E41\u0E27\u0E48\u0E19\u0E27\u0E34\u0E40\u0E04\u0E23\u0E32\u0E30\u0E2B\u0E4C\u0E41\u0E23\u0E48","atk",2],["Thermal Collar","\u0E1B\u0E01\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E1B\u0E23\u0E31\u0E1A\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34","def",1],["Pioneer Vest","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E41\u0E23\u0E48","def",2],["Pulse Reader","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E2A\u0E41\u0E01\u0E19\u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E23\u0E48","pulse",3,"neutral"],["Prism Cell","\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E01\u0E1C\u0E25\u0E36\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19","heal",3],["Drift Cargo","\u0E01\u0E32\u0E07\u0E40\u0E01\u0E07\u0E40\u0E2A\u0E23\u0E34\u0E21\u0E40\u0E01\u0E23\u0E32\u0E30\u0E40\u0E02\u0E48\u0E32","def",1],["Trek Boots","\u0E23\u0E2D\u0E07\u0E40\u0E17\u0E49\u0E32\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1C\u0E34\u0E27\u0E14\u0E32\u0E27","speed",5],["Link Gloves","\u0E16\u0E38\u0E07\u0E21\u0E37\u0E2D\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C","atk",2],["Field Band","\u0E2A\u0E32\u0E22\u0E23\u0E31\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E37\u0E2D\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","heal",2],["Aether Ring","\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E08\u0E32\u0E01 Elite","atk",6],["Rare Earth Stone","\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E27\u0E34\u0E08\u0E31\u0E22","",0],["Elite Core","\u0E41\u0E01\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15 Elite","",0],["Shard Knife","\u0E21\u0E35\u0E14\u0E1C\u0E25\u0E36\u0E01\u0E02\u0E19\u0E32\u0E14\u0E2A\u0E31\u0E49\u0E19\u0E08\u0E32\u0E01 Luma Fields \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E41\u0E17\u0E07","atk",5,"dark"],["Dusk Saber","\u0E14\u0E32\u0E1A\u0E41\u0E2A\u0E07\u0E08\u0E32\u0E01\u0E41\u0E23\u0E48\u0E21\u0E48\u0E27\u0E07\u0E02\u0E2D\u0E07 Violet Reach \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1F\u0E31\u0E19\u0E42\u0E04\u0E49\u0E07","atk",7,"water"],["Orbit Guard","\u0E42\u0E25\u0E48\u0E2A\u0E19\u0E32\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E02\u0E2D\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E41\u0E19\u0E27\u0E2B\u0E19\u0E49\u0E32 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19","def",3],["Life Tonic","\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 HP \u0E17\u0E31\u0E19\u0E17\u0E35","hp",45],["Azure Tonic","\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 SP \u0E17\u0E31\u0E19\u0E17\u0E35","energy",35],["Solar Tonic","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35 60 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","boost",6]].map(([n,t,e,i,s=null],r)=>({id:r,name:n,description:t,stat:e,value:i,element:s,category:r>=17?"usable":r===12||r===13?"quest":"gear",cooldown:r>=17?r===19?60:8:0,slot:r>=17?null:Ki[r>=14?r===16?6:5:r]??null})),xp={12:2},Ac={atk:"ATK",def:"DEF",speed:"SPD %",pulse:"Pulse",heal:"Regen"},a2=[{id:0,name:"Star Punch",base:8,growth:5,scaling:3,cooldown:.64,stat:"atk",max_rank:10},{id:1,name:"Nova Pulse",element:"spirit",base:25,growth:12,scaling:3,cooldown:5,stat:"pulse",max_rank:10},{id:2,name:"Regen",base:20,growth:10,scaling:0,cooldown:12,stat:"heal",max_rank:10},{id:3,name:"Flux",base:22,growth:4,scaling:0,cooldown:16,stat:"energy",max_rank:10},{id:4,name:"Prism Ward",base:2,growth:1,scaling:0,cooldown:18,stat:"ward",max_rank:10},{id:5,name:"Comet",element:"fire",base:17,growth:7,scaling:3,cooldown:2.5,stat:"atk",max_rank:10}].map((n,t)=>({element:null,...n,cost:[0,12,10,0,8,6][t],role:["normal","active","hp","sp","buff","active"][t]})),c2=[{id:0,name:"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E2A\u0E33\u0E23\u0E27\u0E08",objective:"\u0E40\u0E01\u0E47\u0E1A Rare Earth Stone",goal:3,xp:80,field:"stone"},{id:1,name:"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E0A\u0E35\u0E27\u0E20\u0E32\u0E1E",objective:"\u0E01\u0E33\u0E08\u0E31\u0E14\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E15\u0E48\u0E32\u0E07\u0E14\u0E32\u0E27",goal:5,xp:65,field:"kills"},{id:2,name:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34",objective:"\u0E40\u0E01\u0E47\u0E1A Elite Core",goal:1,xp:120,field:"cores"}],l2=[{id:0,name:"Gadolinium Base"},{id:1,name:"Gadolinium Settlement"}],h2=[{id:0,name:"Aurora Basin",terrain:"\u0E17\u0E35\u0E48\u0E23\u0E32\u0E1A\u0E2A\u0E1B\u0E2D\u0E23\u0E4C",level:1},{id:1,name:"Luma Fields",terrain:"\u0E17\u0E38\u0E48\u0E07\u0E1C\u0E25\u0E36\u0E01",level:3},{id:2,name:"Violet Reach",terrain:"\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E2A\u0E35\u0E21\u0E48\u0E27\u0E07",level:6}],u2=[["Velora","earth",0,1,44,7,23],["Nimbi","water",0,1,50,8,25],["Fenn","fire",0,2,62,9,30],["Clove","wind",0,2,70,10,32],["Myla","earth",1,1,48,9,30],["Aster","fire",1,3,80,12,38],["Rook","neutral",1,4,104,14,50],["Orbis","wind",1,4,93,13,47],["Tauri","spirit",2,6,158,18,66],["Vesper","dark",2,6,145,19,70],["Mirra","holy",2,7,172,20,80],["Koru","dark",2,8,210,22,96]],_p=u2.flatMap(([n,t,e,i,s,r,o],a)=>[0,1].map(c=>({id:a*2+c,name:n,element:t,zone:e,species:a,elite:c,nocturnal:a%2,level:i+c*3,hp:Math.round(s*(c?2.35:1)),attack:Math.round(r*(c?1.55:1)),xp:o*(c?3:1),respawn:c?29:11,drop_id:c?13:null}))),f2=_p.flatMap(n=>[{monster:n.id,item:17+n.species%3,chance:40},...n.elite?[{monster:n.id,item:13,chance:100}]:[]]).map((n,t)=>({id:t,...n})),Lt={items:o2,skills:a2,monsters:_p,quests:c2,zones:h2,maps:l2,drops:f2};function vp(n){if(n)for(let t of Object.keys(Lt))Lt[t].splice(0,Lt[t].length,...n[t])}function Ei(n,t=0,e=Lt){if(e.skills[t]?.element)return e.skills[t].element;let i=n.gear.find(s=>e.items[s]?.slot==="Mainhand-Gear");return e.items[i]?.element??"neutral"}function Ji(n,t,e=Lt){return n.gear.reduce((i,s)=>i+(e.items[s]?.stat===t?e.items[s].value:0),0)}function Qi(n,t,e=Lt){let i=e.skills[t];return i.base+i.growth*(n.ranks[t]??1)+i.scaling*n.lv+Ji(n,i.stat,e)+([0,1,5].includes(t)?n.boost??0:0)}function yp(n,t=Lt){return{atk:Qi(n,0,t),def:Ji(n,"def",t)+(n.ward||0),speed:100+Ji(n,"speed",t)}}var Ci=2.71,Pr=1.05,Us=1.358,Ec=.302,Cu=.53,qe=.77,d2=28*Math.PI/180,ae=[-1,1],Ye=n=>n<0?"R":"L",Ns=["Little","Ring","Middle","Index"],Ru=n=>(n-1.5)*.071,Iu=n=>[.155,.197,.219,.198][n];function Mp(){let n=[],t={};function e(u,l,d=0,p=0,x=0){let m=new yo;return m.name=u,m.position.set(d,p,x),m.userData.index=n.length,n.push(m),t[u]=m,l&&l.add(m),m}function i(u,l,d=0,p=0,x=0){let m=new Me;m.name="Socket_"+u,m.position.set(d,p,x),l.add(m)}let s=e("root"),r=e("hip",s,0,Ci),o=e("Spine_Lower",r,0,.045),a=e("Spine_Mid",o,0,.055),c=e("chest",a,0,.06),f=e("Neck",c,0,1.23),h=e("head",f,0,Cu,.015);i("Waist",r,0,.145),i("Back",c,0,.57,-.29),i("Chest",c,0,.68,.31),i("Neck",f),i("Head",h,0,.38),i("AboveHead",h,0,.81),i("Face",h,0,-.04,.39),e("Smile",h,0,-.313*qe,.44*qe);for(let u of ae){let l=Ye(u);i("Ear_"+l,h,u*.435,-.104,.032),e("Gaze_"+l,h,u*.158*qe,-.064*qe,.314*qe),e("Brow_"+l,h,u*.207*qe,.135*qe,.452*qe);let d=e("Clavicle_"+l,c,u*.185,.958),p=e("arm"+u,d,.338*u);p.rotation.z=u*d2;let x=e("elbow"+u,p,0,-.622),m=e("hand"+u,x,0,-.552);i("Shoulder_"+l,p),i("Wrist_"+l,m),i("Hand_"+l,m,0,-.166,.012);let g=e("grip"+u,m,0,-.178);for(let v=0;v<4;v++){let E=Ns[v]+"_"+l,C=e(E,g,0,0,Ru(v));e(E+"_Tip",C,0,-Iu(v)*.52)}let A=e("Thumb_"+l,m,-u*.045,-.08,.093);e("Thumb_"+l+"_Tip",A,-u*.035,-.083,.05),e("BeltMount_"+l,r);let S=e("thigh"+u,r,u*.284);i("Hip_"+l,r,u*.446,.12);let M=e("shin"+u,S,0,-Pr),T=e("foot"+u,M,0,-Us);e("Toe_"+l,T,0,-.12,.245),i("Foot_"+l,T)}return s.updateMatrixWorld(!0),{bones:n,byName:t,root:s}}var Pu="#f5ae51",Cc="#413754",p2="#ffecca",bp="#81faff";function Sp(n,t){let{patch:e,ball:i,put:s}=n;if(t(14)||t(15)){let r="hand-1",o=t(15),a=o?1.42:.716;n.module(o?"saber":"shard"),e(r,Cc,0,-.164,.023,.101,.461,.107,.032),i(r,Pu,0,.066,.023,.092,.087,.092),e(r,Pu,0,-.361,.023,.521,.091,.139,.042),e(r,Cc,0,-.412,.023,.268,.161,.174,.029);let c=ve([[-a,.001,.002],[-a*.74,.114,.054],[-a*.17,.157,.072],[0,.104,.056]],4);s(r,c,o?"#8cdfee":"#cfacff",0,-.442,.023),s(r,new on(1).scale(.044,a*.409,.024),p2,0,-.442-a*.383,.079),i(r,bp,0,-.412,.113,.058,.053,.029)}if(t(16)){n.module("orbitGuard");let r="hand1";for(let[o,a,c]of[[.114,.469,Cc],[.164,.448,Pu],[.183,.391,"#7160ae"],[.223,.286,Cc]])s(r,new rn(a,a,.104,10),c,o,-.091,.105,[0,-.52,1.57]);s(r,new on(1).scale(.105,.229,.146),bp,.307,-.086,.162,[0,-.52,0])}}function wp(n,t,e,i,s){let r=n==="slash",o=Dn[n],a=(S,M)=>qt.smoothstep(t,S,M),c=r?.3:.21,f=a(0,c)-a(c,o),h=a(c,o)-(r?a(o,.65):a(.51,.86)),u=r?a(o,.65)-a(.68,1):0,l=a(0,.2)-a(.7,1),d=h+u,p=(r?-.45:-.24)*f+.31*h+.52*u,x=-.1*f+.38*h+.53*u,m=-.14*f+(r?.38:.58)*h+.44*u,g=a(.14,o)-a(.64,1),A=Ci-.01-.09*f-.24*d-.1*u-.1*g;if(i.hip.position.z=qt.lerp(i.hip.position.z,m,s),i.hip.position.y=qt.lerp(i.hip.position.y,A,s),e("hip"),e("chest",.02+x,p,-.11*f+.08*d),e("head",-.18-x*.79,-p*.85,.05*f),e("arm1",-.24*l+.43*d,0,.24+.24*l),e("elbow1",-.34-1.14*l,-.24*l,-.08),e("hand1",0,.14+.49*l,-.45*l),r)e("arm-1",-.04-2.41*f-1.15*h-.88*u,0,-.23-.43*f+.06*h+.29*u),e("elbow-1",-.34-.45*f+.15*h+.1*u,0,.08*d),e("hand-1",-.38*f-.2*h+.16*u,-.13,0);else{let S=f+.65*(a(.51,.8)-a(.8,1));e("arm-1",-.04+.66*S-1.39*h,0,-.23-.2*S+.12*h),e("elbow-1",-.34-1.53*S+.23*h,0,.12*S),e("hand-1",-.24*S-.11*h,-.13,.22*S)}return e("grip-1",0,0,.09+.72*l),e("grip1",0,0,-.09-.72*l),g}function Tp(n,t,e,i){let s=(u,l)=>qt.smoothstep(n,u,l),r=Dn.scan,o=s(0,.23)-s(.66,1),a=s(.14,r)-s(.68,.98),c=s(r,.49)-s(.49,.64),f=s(.02,r)-s(.68,1),h=.32*a-.13*o;return e.hip.position.z=qt.lerp(e.hip.position.z,.12*a-.04*c,i),e.hip.position.y=qt.lerp(e.hip.position.y,Ci-.002-.064*o,i),t("hip"),t("chest",.03+.075*a-.065*c,h,-.035*o),t("head",-.08+.18*a,-h,.035*o),t("arm-1",-.02-.35*o-.88*a+.12*c,0,-.25+.2*a),t("elbow-1",-.18-1.26*o+1.2*a-.23*c,0,.06+.09*a),t("hand-1",-.07*o+.24*a,-.13+.11*a),t("grip-1",0,0,.83),t("arm1",.03+.26*a,0,.25+.18*o),t("elbow1",-.18-.98*o,0,-.07),t("hand1",0,.14,-.23*o),t("grip1",0,0,-.09-.5*o),f}function Ap(n,t,e,i,s){let[r,o]=Lo[n],a=(x,m)=>qt.smoothstep(t,x,m),c=a(0,.14)-a(.8,1),f=n?.19:.27,h=x=>a(x-f,x)-a(x,x+f),u=h(r),l=h(o),d=(u-l)*(n?.35:.52),p=(u+l)*(n?.15:.24);i.hip.position.y=qt.lerp(i.hip.position.y,Ci-.14*c-.16*p,s),i.hip.position.z=qt.lerp(i.hip.position.z,.08*c+p,s),e("hip"),e("chest",.03+p,d,.07*(u-l)),e("head",-.11-p*.78,-d*.84);for(let x of[-1,1]){let m=x<0?u:l;e("arm"+x,-.28*c-1.16*m,0,x*(.24+.21*c-.46*m)),e("elbow"+x,-.19-1.54*c+1.58*m,-x*.23*(c-m),-x*.19*(c-m)),e("hand"+x,0,x*(.14+.3*c-.48*m),-x*.29*(c-m)),e("grip"+x,0,0,-x*(.09+.98*c))}return c}function Ep(n,t,e,i){let s=(f,h)=>qt.smoothstep(n,f,h),r=s(0,.23)-s(.23,.47),o=s(.19,.45)-s(.57,.98),a=s(0,.15)-s(.69,1),c=-.43*r+.51*o;e.hip.position.z=qt.lerp(e.hip.position.z,.297*o-.126*r,i),t("chest",.04+.27*o-.1*r,c,0),t("head",-.183,-c*.76,.05*a),t("arm1",-.39*a,0,.19+.24*a),t("elbow1",-.34-a*1.316,-.24*a,-.12),t("hand1",0,.61*a,-.49*a),t("arm-1",.311*r-1.493*o,-.208*o,-.222-.246*r),t("elbow-1",-.36-1.171*r+.258*o,.153,0),t("hand-1",0,.04,0),t("thigh-1",-.056-.584*o,0,-.14),t("shin-1",.094+.49*o),t("thigh1",.22*o,0,.168),t("shin1",.075+.18*r)}var Du={slash:new bi(2.66,3.21,24,1,-Math.PI/2,1.22),punch:new bi(.387,.479,16)},Cp=[],Do=Du.slash.attributes.position,Lu=Do.count/2;for(let n=0;n<Do.count;n++){let t=n%Lu/(Lu-1);n<Lu&&Do.setXYZ(n,Do.getX(n)*(1+.2*t),Do.getY(n)*(1+.2*t),0),Cp.push(.38,.9,1,(1-t)**1.56)}Du.slash.setAttribute("color",new zt(Cp,4));function Rp(n,t,e){let i=n.mode;if(i==="thrust"||i==="scan")return;let s=i==="slash",r=s?(e-.32)/.34:(e-.15)/.705,o=n.bones["hand-1"];if(i==="punch"&&n.punchStep!=null){let[c,f]=Lo[n.punchStep],h=e>(c+f)/2;h&&(o=n.bones.hand1),r=.45+(e-(h?f:c))/(n.punchStep?.24:.36)}if(t!=="attack"||r<=0||r>=1){n.trace&&(n.trace.visible=!1);return}if(!n.trace){let c=new be({color:i==="punch"?"#ffeac0":"#9fffff",vertexColors:s,transparent:!0,depthWrite:!1,side:Ve,blending:Cn});n.trace=new $t(Du[i],c)}let a=n.trace;a.parent!==o&&o.add(a),a.visible=!0,a.material.opacity=.65*Math.sin(r*Math.PI),s?(a.position.set(0,1.37,.023),a.rotation.y=-Math.PI/2):(a.position.set(0,-.283-r*.721,.03),a.rotation.x=1.57,a.scale.setScalar(.27+r*1.798))}var m2=[["#663934",1,0,1],["#7367bb",1.06,-.08,.63],["#de6636",.91,-.19,1.1],["#379581",.98,.18,.72],["#448bd7",1,.12,.83],["#514162",.91,0,1.06],["#daa443",1.04,-.03,.66],["#67bdca",.97,-.17,.76],["#82479c",.94,.15,.84],["#cc527a",1.065,.075,.68]],Rc="#402739";function g2(n,t,e,i){let s=n.detail(18,12,7),r=.161,o=[[3.14,"#ffeadd"],[2.3,"#ffefdf"],[1.58,"#fff6ec"],[1.03,"#fff7ee"],[.78,"#fff7ee"],[.533*i,"#fff7ee"],[.51*i,"#341f2b"],[.455*i,e],[.357*i,e],[.337*i,"#241929"],[.14,"#23192a"],[.001,"#23192a"]];n.lod&&o.splice(1,2),n.lite&&(o.splice(1,1),o.splice(-2,1));let a=ve(o.map(([l])=>[r*Math.cos(l),r*Math.sin(l)]),s),c=[],f=Array.from(a.index.array),h=(o.length-1)*s;for(let l=1;l<s-1;l++)f.push(0,l+1,l,h,h+l,h+l+1);for(let[,l]of o){let d=new Tt(l);for(let p=0;p<s;p++)c.push(d.r,d.g,d.b)}a.setIndex(f),a.setAttribute("color",new zt(c,3)),a.rotateX(Math.PI/2);let u="Gaze_"+Ye(t);n.put(u,a,null,0,0,0,[0,t*.192,0]),n.ball(u,"#fffefa",t*.031-.031,.036,.155,.018,.018,.009,null,8,5),n.lod||n.ball(u,"#fff3d7",t*.031+.034,-.018,.148,.007,.007,.005,null,7,4)}function Ip(n,t,e){let{module:i,ball:s,tuft:r,lite:o}=n,a="head",[c,f,h,u]=m2[e];i("Head_Base",1);let l=new Tt(t).multiply(new Tt("#ffb597")),d=[[-.54,.042,.061,.187],[-.525,.126,.17,.153],[-.483,.245,.267,.109],[-.416,.351,.362,.061],[-.327,.437,.426,.031],[-.23,.491,.455,.013],[-.155,.503,.467,.006],[-.07,.507,.474],[.005,.509,.474],[.094,.512,.479],[.216,.488,.465],[.34,.423,.412],[.477,.243,.27],[.515,.034,.049]];if(o)for(let v of[12,8,6,4,2,1])d.splice(v,1);let p=ve(d,n.detail(38,25,12),.97),x=p.attributes.position,m=[],g=x.count/d.length,A=x.count-g,S=Array.from(p.index.array);for(let v=1;v<g-1;v++)S.push(0,v+1,v,A,A+v,A+v+1);p.setIndex(S);for(let v=0;v<x.count;v++){let E=Math.abs(x.getX(v)),C=x.getY(v),y=x.getZ(v),w=y>0?Math.exp(-(((E-.285)/.149)**2+((C+.218)/.103)**2)):0,R=y>0?Math.exp(-((E/.085)**2+((C+.181)/.11)**2)):0;x.setZ(v,y+w*.021+R*.041),m.push(...new Tt(t).lerp(l,.57*w+.32*R).toArray())}p.computeVertexNormals(),p.setAttribute("color",new zt(m,3)),n.put(a,p);let M="#ce7f6a";s(a,t,0,-.194,.5,.071,.048,.061,null,16,9);for(let v of ae)o||s(a,M,v*.033,-.221,.538,.011,.006,.007,null,7,4),s(a,t,v*.503,-.145,-.023,.123,.158,.103,[0,.34*v,-.12*v],14,10),o||s(a,M,v*.548,-.144,.051,.062,.092,.028,[0,.63*v,0]),o||s(a,t,v*.522,-.165,.076,.036,.051,.022);for(let v of ae){let E=Ye(v),C="Gaze_"+E;i("Eye_"+E,3),g2(n,v,c,f),i("Lid_"+E,1),r(C,Rc,[[-.079*v,.016,.146],[-.036*v,.069,.14],[.031*v,.091,.128],[.107*v,.076,.096],[.148*v,.028,.051]],[.004,.012,.015,.014,.004],1,7,9),o||r(C,t,[[-.048*v,-.052,.146],[.031*v,-.088,.128],[.097*v,-.074,.099],[.145*v,-.023,.056]],[.005,.015,.016,.005],1,6,6),i("Eyebrow_"+E,1),r("Brow_"+E,Rc,[[-.123*v,-.003-h*.09,.023],[-.104*v,.014-h*.09,.023],[-.026*v,.03,.007],[.062*v,.027+h*.04,-.035],[.136*v,-.01+h*.1,-.09]],[.012,.036*u,.036*u,.027*u,.006],.75,9,9),[1,7,9].includes(e)&&r(C,Rc,[[.1*v,.078,.085],[.154*v,.098,.048]],[.013,.002],1,6,3),[5,8].includes(e)&&s(a,Rc,.296*v,-.225,.397,.012,.011,.009)}i("Mouth",1);let T=[.022,.047,.023,.03,.042,.003,.036,.019,.013,.038][e];r("Smile","#974f4c",[[-.134,T,.006],[-.082,.001,.013],[.012,-.008,.018],[.086,.002,.013],[.137,T+.006,.007]],[.004,.009,.01,.009,.004],1,7,9),o||r("Smile",t,[[-.078,-.019,.01],[.008,-.027,.014],[.079,-.018,.01]],[.003,.013,.003],1,6,6)}var Pp=["Drift","Comet","Halo bob","Twin orbit","Cinder","Tide","Meteor","Lunar","Breeze","Nova"],Uo=Pp.length,x2=["Buzz","Wave fade","Swoop","Curtains","Ripple","Short locs","Bangs bob","Silk bob","Feather","Cascade","High pony","Siren","Cloud","Gold locs"],Lr=[...Pp,...x2],Dr=["Dawn","Iris","Ember","Fern","Sky","Onyx","Sol","Frost","Dusk","Rose"];function Lp(n,t,e,i,s,r){let o="head",a=r?.84:1,c=(u,l,d,p,x,m,g,A=0)=>n.ball(o,u,l*a,d*a,p*a,x*a,m*a,g*a,[0,0,A],14,10),f=(u,l,d,p=1)=>n.tuft(o,u,l.map(x=>x.map(m=>m*a)),d.map(x=>x*a),p,10,10),h=[-1,1];for(let u of h)f(e,[[.31*u,.48,.1],[.49*u,.29,.218],[.515*u,.046,.146],[.481*u,-.094,.139]],[.143,.128,.083,.012]);if([2,3,7].includes(t))for(let u=-4;u<=4;u++){let l=u*.357,d=Math.sin(l),p=-Math.cos(l),x=t===7?.84:t===2?.415:.207;f(u%2?i:e,[[d*.36,.434,p*.33-.078],[d*.514,.187,p*.512-.097],[d*.543,-x*.74,p*.554-.125],[d*.478,-x,p*.485-.163]],[.105,.166,.156,.03],1.21)}if(t===1||t===6){for(let u=-2;u<=2;u++){let l=u*.213,d=1.056-Math.abs(u)*.14;f(u===0?s:i,[[l*.92,.297,.275],[l,.51,.373],[l*1.21,d*.844,.161],[l*1.57+(t===1?.25:0),d,-.187]],[.084,.154,.124,.005],1.5)}if(t===6)for(let u of h)for(let l=0;l<3;l++)f(e,[[u*.254,.39,-.14],[u*.568,.47-l*.139,-.218],[u*.871,.597-l*.207,-.345]],[.13,.176,.006])}else if(t===4){for(let u=0;u<12;u++){let l=u*.5236;c(u%3?i:e,.491*Math.sin(l),.367+.071*Math.cos(l*3),.392*Math.cos(l)-.023,.208,.224,.219)}for(let u=-1;u<=1;u++)c(i,u*.292,.615-u*u*.087,.052,.252,.243,.319);c(s,.318,.574,.367,.118,.11,.105)}else if(t===2||t===3){for(let u=-3;u<=3;u++){let l=u*.15;f(u===-2?s:i,[[l*.7,.57,.127],[l,.429,.459-l*l],[l,.187,.514-l*l],[l-.026,.116-Math.abs(u)*.018,.47-l*l]],[.096,.14,.106,.022])}if(t===3)for(let u of h)c(e,u*.567,.526,-.165,.302,.295,.274),c(i,u*.563,.576,-.135,.279,.27,.277),c(s,u*.671,.659,.083,.093,.056,.044,.39*u)}else{let u=t===8?-1:1;for(let l of h){let d=t===7?.06:t===9?.167:.128;f(i,[[.061*l,.608,.123],[.236*l,.491,.448],[.462*l,.207,.338],[.536*l,d,.286]],[.082,.207,.139,.013],1.2)}if((t===5||t===8)&&(f(i,[[-u*.421,.343,.27],[-u*.169,.594,.378],[u*.199,.357,.506],[u*.562,.062,.292],[u*.715,.164,.201]],[.068,.172,.218,.108,.004]),f(s,[[-u*.314,.487,.379],[0,.559,.558],[u*.318,.296,.599],[u*.507,.164,.435]],[.021,.08,.067,.003])),t===5)for(let l of h)f(e,[[l*.37,.324,.027],[l*.517,.052,-.16],[l*.625,-.223,-.268],[l*.791,-.123,-.321]],[.108,.162,.119,.008]),f(i,[[l*.32,.263,-.089],[l*.489,-.085,-.25],[l*.499,-.431,-.297],[l*.673,-.378,-.392]],[.169,.172,.104,.029]);if(t===8&&(f(i,[[-.263,.519,.088],[.103,.718,.125],[.423,.689,.063],[.547,.831,-.052]],[.106,.147,.079,.003]),f(s,[[.012,.53,.407],[.193,.694,.367],[.387,.695,.309],[.542,.788,.213]],[.101,.079,.044,.004])),t===7&&(c(i,0,.678,-.219,.27,.241,.26),c(s,0,.586,-.26,.293,.071,.265)),t===9){for(let l=-1;l<=1;l++)f(l?i:s,[[0,.496,-.226],[.056,.743,-.345],[l*.167,.782,-.626],[l*.281,.259,-.934],[l*.29,-.299,-.867]],[.139,.193,.228,.17,.011]);c(s,0,.703,-.212,.252,.083,.202)}}}var Oe="#8ce5eb",_2=["Textile","Vinyl","Polymer","Cornea","Indicator"],Dp=[.86,.64,.58,.19,.48];function Up(n){let t=new vr(Uint8Array.from(n.flat()),n.length,1);return t.needsUpdate=!0,t}var v2=Up(Dp.map(n=>[0,Math.round(n*255),0,255])),y2=Up(Dp.map((n,t)=>t===4?[32,82,87,255]:[0,0,0,255]));function Np(){return new Le({vertexColors:!0,roughness:1,roughnessMap:v2,emissive:16777215,emissiveMap:y2})}function No(n,t){let e=n.attributes.position,i=Array.from(n.index.array),s=Array.from(e.array),r=Array.from(n.attributes.normal.array),o=n.userData.ao;for(let a of[0,e.count-t]){let c=new gi().setFromAttributeAndIndices(e,a,a+1,a+2).getNormal(new B);a||c.negate();let f=s.length/3;for(let h=0;h<t;h++){let u=a+h;s.push(e.getX(u),e.getY(u),e.getZ(u)),r.push(c.x,c.y,c.z),o.push(o[u])}for(let h=1;h<t-1;h++)a?i.push(f,f+h,f+h+1):i.push(f,f+h+1,f+h)}return n.deleteAttribute("uv"),n.setAttribute("position",new zt(s,3)),n.setAttribute("normal",new zt(r,3)),n.setIndex(i),n}function M2(n,t,e,i){let s=[],r=[],o=[],a=[n/2,t/2,e/2],c=(u,l)=>u*3+l;for(let u=0;u<8;u++){for(let d=0;d<3;d++)for(let p=0;p<3;p++){let x=u&1<<p?1:-1;s.push(x*(a[p]-(p===d?0:i))),r.push(p===d?x:0)}let l=[c(u,0),c(u,1),c(u,2)];o.push(...[0,3,5,6].includes(u)?l.reverse():l)}function f(u,l,d,p,x){o.push(...x?[u,d,l,u,p,d]:[u,l,d,u,d,p])}for(let u=0;u<3;u++){let l=(u+1)%3,d=(u+2)%3,p=1<<l,x=1<<d;for(let m of[0,1<<u])f(c(m,u),c(m+p,u),c(m+p+x,u),c(m+x,u),m===0);for(let m of[0,p,x,p+x]){let g=m+(1<<u);f(c(m,l),c(g,l),c(g,d),c(m,d),m===0||m===p+x)}}let h=new re;return h.setAttribute("position",new zt(s,3)),h.setAttribute("normal",new zt(r,3)),h.setIndex(o),h}function b2(n,t){let e=n.slice(),i=([s,r,o=r,a=0])=>new B(r,s,o+a);for(;e.length>t;){let s=1,r=1/0;for(let o=1;o<e.length-1;o++){let a=new hc(i(e[o-1]),i(e[o+1])),c=i(e[o]),f=a.closestPointToPoint(c,!0,new B).distanceToSquared(c);f<r&&(r=f,s=o)}e.splice(s,1)}return e}function Fp(n,t){let e=[],i=[],s=[],r=[],o=[],a=[],c=[],f={},h,u,l=(v,E=0)=>{h=v,u=E},d=(v,E,C)=>[v,E,C][t],p=v=>Math.max(4,Math.round(v*d(.93,.58,.35))),x=t===2;function m(v,E,C,y=0,w=0,R=0,D=null,_=null,b=1){let P=n.byName[v],N=e.length/3,O=C===Oe?4:u;C&&We(E,C,b),D&&E.applyMatrix4(new Xt().makeRotationFromEuler(new pn(...D,"YXZ"))),E.translate(y,w,R),(v==="head"||v.startsWith("Gaze_")||v.startsWith("Brow_")||v==="Smile")&&E.scale(qe,qe,qe);let k=E.attributes;for(let at=0;at<k.position.count;at++){let V=k.position.getY(at),[z,F,$]=typeof _=="function"?_(k.position.getX(at),V):[v,_?.[0],_?_[1](V,k.position.getZ(at)):0];a.push(n.byName[z].userData.index,$?n.byName[F].userData.index:0,0,0),c.push(1-$,$,0,0),s.push((O+.5)/_2.length,.5)}E.applyMatrix4(P.matrixWorld);let Z=o.length;if(E.index)for(let at of E.index.array)o.push(N+at);else for(let at=0;at<k.position.count;at++)o.push(N+at);let ct=f[h]??(f[h]=[]),W=ct.at(-1);W&&W.finish===O&&W.start+W.count===Z?W.count+=o.length-Z:ct.push({start:Z,count:o.length-Z,finish:O}),e.push(...k.position.array),i.push(...k.normal.array),r.push(...k.color.array),E.dispose()}let g=(v,E,C,y,w,R,D,_,b,P=12,N=8)=>m(v,mn(R,D,_,p(P),Math.max(3,Math.round(N*d(.94,.62,.39)))),E,C,y,w,b),A=(v,E,C,y=1,w=16,R=null)=>{let D=p(w),_=x?Math.max(2,Math.round(C.length*.65)):t?Math.max(3,Math.round(C.length*.9)):C.length;C.length>_&&(C=b2(C,_)),m(v,No(ve(C,D,y),D),E,0,0,0,null,R)},S=(v,E,C,y,w,R,D,_,b,P,N)=>{let O=Math.min(b,Math.min(R,D,_)*.47),k=t===0&&O>.04?Se(R,D,_,O):x||!O||t===1&&O<.03?Se(R,D,_,0):M2(R,D,_,O);m(v,k,E,C,y,w,P,N)},M=(v,E,C,y,w=1,R=9,D=8,_,b)=>{let P=p(R),N=x?0:Math.max(C.length-1,Math.round(D*(t?.55:.94)));if(x&&C.length>3&&h!=="Backpack_Handle"){let O=C.map((k,Z)=>Z).filter(k=>k===0||k===C.length-1||k%2===C.length%2);C=O.map(k=>C[k]),y=O.map(k=>y[k])}m(v,No(wi(C,y,P,w,N,_),P),E,0,0,0,null,b)};function T(){let v=[[0,4.61,0,.39],[0,3.96,0,.325],[0,3.39,0,.325],[0,3.41,-.487,.38],[0,2.87,0,.35],[0,2.6,0,.31]];for(let C of[-1,1])v.push([C*.18,4.936,.369,.145],[C*.405,4.57,0,.091],[C*.405,2.72,.218,.14],[C*.51,3.81,0,.21],[C*.284,2.35,.014,.25],[C*.284,1.92,0,.215],[C*.284,.8,0,.2],[C*.284,.22,.16,.24]);for(let C=0;C<e.length;C+=3){let y=1;for(let[w,R,D,_]of v){let b=R-e[C+1];if(Math.abs(b)>_+.37)continue;let P=w-e[C],N=D-e[C+2],O=P*i[C]+b*i[C+1]+N*i[C+2];if(O<=0)continue;let k=Math.sqrt(P*P+b*b+N*N);y*=1-.36*Math.min(1,_*_/(k*k))*O/k*Math.max(0,1-(k-_)/.37)}y=Math.max(.6,y);for(let w=0;w<3;w++)r[C+w]*=y}let E=new re;for(let[C,y,w]of[["position",e,3],["normal",i,3],["color",r,3],["uv",s,2],["skinWeight",c,4]])E.setAttribute(C,new zt(y,w));return E.setAttribute("skinIndex",new gr(a,4)),E.setIndex(o),E.userData.modules=f,E}return{lite:x,lod:t,count:p,detail:d,module:l,put:m,ball:g,band:A,patch:S,tuft:M,finish:T}}var{sin:Te,cos:tn,PI:Nr}=Math,{lerp:S2,smoothstep:ts}=qt,Fo="head",Un=(n,t)=>t.map(([e,i,s])=>[n*e,i,s]),Ur=["chest",n=>.84*ts(-n/qe,.44,1.09)];function w2(n,t,e,i,s){let r=n.detail(56,32,18),o=n.detail(18,12,8),a=ve(Array.from({length:o},(h,u)=>[u,1]),r),c=a.attributes.position,f=[];for(let h=0;h<c.count;h++){let u=(h%r/r-.5)*2*Nr,l=Math.abs(u),d=Math.floor(h/r),p=.37-.024*ts(l,0,.74)-.363*ts(l,.76,1.223)-.45*ts(l,1.62,2.52),x=Math.max(0,(d-1)/(o-2)),m=S2(Math.asin((p-.044)/.56),1.555,x),g=d===0?.58:tn(m),A=.044+.56*Te(m);c.setXYZ(h,.538*g*Te(u),d===0?.015:A,.545*g*tn(u)-.029);let S=s?ts(A,p-.03,.274+.15*tn(u)):.83,M=new Tt(i).lerp(new Tt(s?e:t),S);f.push(...M.multiplyScalar(.97+.035*Te(73*h)+.034*tn(h*47)).toArray())}a.computeVertexNormals(),No(a,r),f.push(...f.slice(0,r*3),...f.slice(-r*3)),a.setAttribute("color",new zt(f,3)),n.put(Fo,a)}function Op(n,t,e,i,s,r,o,a){let c=new Tt(e),f=new Tt(s),h=new Tt(i).lerp(f,.14),u=h.clone().lerp(c,.55),l=h.clone().lerp(f,.52),{detail:d,lod:p}=n,x=a&&!p,m=[],g=[];function A(S,M,T,v=1,E=[0,0,1],C=9,y=9,w=null){x&&M.forEach(([R,D,_],b)=>g.push({x:R,y:D,z:_,r:T[b],path:M})),m.push({color:S,path:M,widths:T,depth:v,axis:E,steps:C,segments:y,blend:w})}T2(n,t,r,o,x,A,{root:c,mid:h,deep:u,bright:l,light:f,base:i,shade:e});for(let{color:S,path:M,widths:T,depth:v,axis:E,steps:C,segments:y,blend:w}of m){let R=x?y*2:d(y-1,5,4),D=x?C*2:d(Math.round(C*.88),Math.round(C*.52),C===1?1:Math.max(2,Math.round(C*.28))),_=No(wi(M,T,R,v,D,E),R),{position:b,normal:P}=_.attributes,N=[],O=new Tt;for(let k=0;k<b.count;k++){let Z=k%R/R,ct=Math.floor(k/R),W=ct<=D?ct/D:ct===D+1?0:1,at=b.getY(k),V=b.getX(k),z=b.getZ(k),F=P.getX(k)*V+P.getZ(k)*(z+.06)+P.getY(k)*Math.max(0,at),$=ts(F,.14,.61)*Te(Nr*W)**2,K=p||C===1?1:1+.09*Te(Z*6*Nr+W)+.063*tn(Z*10*Nr-W),st=1;if(x)for(let gt of g){let Pt=gt.y-at;if(Math.abs(Pt)>.32||gt.path===M)continue;let Ct=gt.x-V,Dt=gt.z-z,H=gt.r*gt.r,_t=Ct*Ct+Pt*Pt+Dt*Dt;if(_t>5*H)continue;let tt=Ct*P.getX(k)+Pt*P.getY(k)+Dt*P.getZ(k);st*=1-.42*ts(tt,-.034,.095)*(1-_t/(5*H))}let lt=.51+.74*ts(F,-.12,.57);O.copy(S).lerp(f,C===1?0:.41*$).multiplyScalar(K*lt*(.72+.28*Te(Nr*W))*Math.max(.41,st)),N.push(...O.toArray())}_.setAttribute("color",new zt(N,3)),o&&_.scale(.94,.94,.9),n.put(Fo,_,null,0,0,0,null,w)}}function T2(n,t,e,i,s,r,o){let{root:a,mid:c,deep:f,bright:h,light:u,base:l,shade:d}=o,{lite:p}=n;if(t<=2){if(w2(n,l,d,e,t===2),t===1)return;for(let v=-4;v<=4;v++){let E=v*.49,C=Te(E),y=-tn(E);r(v%2?c:f,[[C*.1,.49,y*.13],[C*.29-.07,.545,y*.33],[C*.411+.048,.435,y*.487],[C*.391+.134,.302,y*.497]],[.075,.124,.105,.012],.85,[C,0,y],7,8)}for(let v=0;v<4;v++){let E=.4-v*.174,C=.477+v*.033;r(v===0?h:c,[[.36,C-.115,E-.09],[.236,C+.118,E-.065],[.025,C+.066,E+.048],[-.219,C-.033,E+.049],[-.387,C+.005,E-.03],[-.452,C+.084,E-.112]],[.044,.114,.113,.088,.053,.006],.91,[0,0,1],12,11)}r(c,[[.43,.283,.212],[.367,.507,.259],[.245,.654,.22],[.093,.743,.144]],[.058,.114,.082,.007]);return}let x=t===5||t===13;n.ball(Fo,a,0,.006,-.185,.51,.462,.44,null,s?28:12,s?16:8),n.ball(Fo,f,0,.312,-.103,.533,.334,.481,null,s?28:12,s?16:8);function m(v){for(let E of ae)r(f,Un(E,[[.302,.416,.285],[.452,.266,.299],[.504,.061,.197],[v<-.3?.398:.48,v,v<-.3?.336:.174]]),[.108,.14,.077,.009],.85,[E,0,.44],8,8)}function g(v=0,E=!0){for(let C of ae){let y=v*C<0,w=v*C>0?.78:1,R=C*v;r(y?h:c,Un(C,[[R,.538,.06],[R+.052,.624,.225],[R+.119*w,.566,.374],[R+.236*w,.456,.441],[.373,.31,.405],[.495,.225,.308],[.589,.182,.135]]),[.058,.091,.121,.141,.132,.09,.009],.88,[0,0,1],12,11),E&&r(y?u:h,Un(C,[[R+.008,.597,.188],[R+.07,.628,.326],[R+.166*w,.527,.466],[.321,.309,.521],[.498,.217,.394],[.646,.305,.223]]),[.022,.046,.075,.096,.064,.008],.68,[0,0,1],12,10)}}if(t===3||t===4||t===11){m(t===11?-.456:-.092);for(let v=-4;v<=4;v++){let E=v<0?-1:1,C=v*.367,y=Te(C),w=-tn(C),R=Math.abs(v)/4,D=t===3?.123:0;r(v%2?c:f,[[D,.52,.26-R*.1],[y*.254+D*.45,.579,-.066+w*.142],[.535*y,.31,w*.481-.133],[.498*y,-.025+.18*R,w*.533-.127],[.253*y,-.469+.429*R*R,w*.341-.103]],[.064,.144,.16,.151,.015],.86,[y,0,w],11,9),v&&(!p||v%2===0)&&t!==11&&r(v%2?f:c,[[y*.24,.556,-.184],[y*.421+E*.084,.369,w*.488-.228],[y*.443+E*.137,.107,w*.504-.261],[y*.356,-.144+.116*R,w*.477-.169],[y*.294,-.443+.244*R,w*.348-.155]],[.054,.124,.139,.118,.012],.72,[y,0,w],9,8)}if(!p)for(let v of ae)r(c,Un(v,[[.137,.501,.243],[.338,.411,.326],[.489,.352,.225],[.545,.282,.075],[.557,.21,-.063],[.487,.119,-.261]]),[.078,.136,.13,.137,.108,.009],.85,[v,0,.2],10,8);if(t===4?g():(r(c,[[.14,.406,.198],[.053,.611,.307],[-.131,.604,.368],[-.336,.442,.373],[-.57,.351,.206],[-.625,.416,.094]],[.071,.152,.151,.139,.077,.008],.97,[0,0,1],13,11),r(h,[[.113,.527,.024],[.093,.636,.235],[.044,.567,.424],[-.068,.53,.534],[-.244,.31,.49],[-.467,.284,.391],[-.571,.366,.254]],[.036,.076,.089,.116,.124,.087,.007],.86,[0,0,1],13,12),r(u,[[.03,.568,.481],[-.135,.347,.619],[-.32,.24,.553],[-.492,.309,.443]],[.009,.059,.057,.006],.62,[0,0,1],10,8),r(c,[[.078,.561,.156],[.22,.553,.317],[.313,.471,.381],[.444,.366,.322],[.534,.185,.223],[.553,.095,.142]],[.058,.092,.115,.125,.084,.009],.83,[0,0,1],11,10)),t===11){let v=i?.72:1;n.ball(Fo,"#ffbb52",0,.661*v,-.425*v,.254,.143,.184,[.7,0,0],16,10);for(let E=-2;E<=2;E++){if(p&&Math.abs(E)===2)continue;let C=E*.11,y=.91-.022*E*E,w=[[0,.572,-.371],[C*.46,y-.079,-.574],[C*.94,y,-.79],[C+.034,.589,-1.008],[C*.91-.038,.228+.058*E,-1.109+.027*E*E],[C*1.1,-.121+.041*E*E+.04*E,-1.054+.039*E*E],[C*1.32+.064,-.409+.049*E*E+.031*E,-.847+.02*E*E]];r(E===-1?h:E%2?f:c,w.map(([R,D,_])=>[R,v*D,v*_]),[.084,.119,.133,.139,.137,.088,.011],.89,[0,0,-1],15,9)}}return}if(x){let v=t===13,E=v?1.18:1;for(let C=0;C<3;C++){let y=(p?[4,6,6]:[7,9,8])[C];for(let w=0;w<y;w++){let R=(w-(y-1)*.5)*(p?[.75,.725,.83]:[.42,.485,.605])[C],D=w%3===0?-1:1,_=[-.244,.028,.281][C]+.086*Te(4*w+C)+.057*Math.abs(R),b=[.483,.557,.515][C]*E+.037*tn(w*5+C),P=(k,Z,ct)=>[ct*Te(R+k*D),Z+_,-.109-ct*tn(R+k*D)],N=[P(-.335,.165,b*.695),P(-.183,.108,b*.942),P(-.078,-.023,b*1.086),P(.166,-.084,b*1.122),P(.339,v?.016:.043,b*1.117),P(.345,.146,b*1.079)],O=(v?.18:.138)*(C===0?.84:1);r(w%3?c:f,N,[.074,O*.94,O,O*.84,O*.48,v?.026:.009],1,[Te(R),0,-tn(R)],9,8)}}for(let C=0;C<3;C++){let y=.181-C*.234,w=(v?.692:.62)-.038*C;r(C%2?f:c,Un(C%2?-1:1,[[.337,w-.175,y],[.148,w+.028,y+.052],[-.065,w+.018,y],[-.253,w-.036,y],[-.371,w+.085,y-.026]]),[.069,.174,.181,.132,.009],1,[0,0,1],9,8)}for(let C of ae)r(c,Un(C,[[.21,.459,.184],[.372,.474,.316],[.543,.278,.302],[.612,.228,.234],[.699,.317,.143]]),[.075,.145,.127,.081,.007],.85,[0,0,1],9,8);r(h,[[.328,.397,.219],[.231,.579,.339],[.051,.585,.436],[-.128,.357,.516],[-.352,.335,.449],[-.51,.482,.342]],[.061,.127,.133,.147,.109,.009],.91,[0,0,1],12,10),p||r(u,[[.09,.545,.494],[-.089,.339,.623],[-.26,.263,.562],[-.397,.391,.484]],[.026,.096,.072,.005],.81,[0,0,1],9,8);return}if(t===6||t===14){let v=t===14,E=(y,w,R=0)=>{let D=v?.071:.065,_=y.map((k,Z)=>Z===0?.049:Z===y.length-1?.019:D);if(r(w,y,_,1,[0,0,1],v?11:9,8,v?Ur:null),!R)return;let b=new qn(y.map(k=>new B(...k))),P=b.getPoint(R),N=b.getTangent(R),O=[-.052,.052].map(k=>P.clone().addScaledVector(N,k).toArray());r(new Tt(R>.8?"#ffe5bd":"#ffbf5e"),O,[.083,.083],1,[0,0,1],1,10,Ur)},C=p?5:v?10:14;for(let y=0;y<C;y++){let w=(y/(C-1)-.5)*3.29,R=Te(w),D=-tn(w),_=.08*Te(7.1*y),b=.543+.034*tn(4.3*y),P=[[R*.272,.412,D*.27],[R*.46,.249,D*.48-.106],[R*b,.014,D*b-.131],[R*(b-.024),-.245+_,D*.527-.156],[R*.483,-.48+_+.194*R*R,D*.523-.147]];v&&P.splice(4,1,[R*.617,-.569,D*.564-.158],[R*.723,-.945+_,D*.558-.249]),E(P,y%2?f:c,v&&y%4===2?.763:0)}for(let y=-5;y<=5;y++){let w=y*(v?.335:.406),R=Te(w),D=-tn(w),_=Math.abs(y)/5;if(p&&v&&Math.abs(y)===4)continue;let b=.047*Te(y*1.95),P=[[R*.043,.574,.046],[R*.25-.05,.645+b,D*.297],[R*.478,.473+b,D*.49-.097],[R*.61,.238+b,D*.604-.126],[R*.627,-.09+b+.256*_,D*.625-.156]];v&&P.push([R*.601,-.19,D*.622-.167],[R*.68,-.54,D*.604-.195],[R*.757,-.939+b,D*.58-.282]),E(P,y%3?c:h,v&&y%3===0?.714+.046*y:v&&y===-4?.21:0)}for(let y of ae)if(v)E(Un(y,[[.005,.526,.272],[.125,.588,.314],[.324,.453,.36],[.464,.212,.317],[.457,-.094,.274],[.44,-.531,.297],[.482,-.976,.487]]),y<0?h:c,y<0?.816:.763),E(Un(y,[[.031,.56,.231],[.217,.566,.284],[.418,.41,.278],[.511,.24,.154],[.564,.147,-.082],[.607,-.157,-.335],[.644,-.586,-.295],[.767,-.982,-.219]]),c,y<0?.305:.84);else for(let w=0;w<3;w++)E(Un(y,[[.025,.539,.116],[.054+w*.067,.642,.283-w*.092],[.156+w*.119,.543,.464-w*.071],[.246+w*.119,.377,.539-w*.119],[.217+w*.136,.224-w*.113+.036*y,.539-w*.122]]),w===0&&y<0?u:w===1?f:c);return}let A=t===7||t===8,S=t===10,M=t===12,T=p?4:M?5:6;for(let v=-T;v<=T;v++){let E=v/T*1.526,C=Te(E),y=-tn(E),w=Math.abs(v/T),R=.026*tn(v*2.21),D=p?.216:M?.18:.16,_=[[C*.022,.567,.132],[C*.269,.563+R*.56,y*.336+.03*w],[C*.485,.324,y*.503+.105*w-.056*(1-w)],[C*.545,.014,y*.53-.124]],b=[.074,D*.86,D,D];if(A)_.push([C*.609,-.24,y*.543-.18],[C*.57,-.422+R,y*.47-.154],[C*.357,-.483+.152*w*w,y*.309-.14]),b.push(D,.117,.018);else if(M)for(let P=0;P<=8;P++){let N=P*Nr/2+v*.57,O=.59+.036*tn(N)+.08*P/8,k=.129*Te(N);_.push([O*C+k*y,-.134-P*.117+R,y*O-k*C-.169-.087*P/8]),b.push(P===8?.012:P===7?.076:D*.84)}else{let P=S?1.13:.865;_.push([C*.537+.043*Te(v),-.296,y*.529-.157],[C*.581-.055*Te(v),-.576,y*.562-.167],[C*.599,-P+.102,y*.546-.246],[C*(S?.569:.526)+.052*Te(v*4),-P+R,y*.517-.207]),b.push(D,D*.96,.115,S?.068:.009)}r(v%3?c:f,_,b,.77,[C,0,y],M?16:13,M?8:9,A?null:Ur)}if(t===7||S){for(let v=-3;v<=3;v++){let E=v*.112,C=S?.052+.047*Math.abs(v)+.049*Te(v*2):.235-.018*Math.abs(v);r(v%3===-1?h:c,[[E*.17,.543,.127],[E*.59,.576,.354],[E*.91,.411,.496-E*E],[E,.26,.528-E*E],[E+(S?.068:.003),C,.521-E*E]],[.037,.092,.094,.084,S?.009:.069],.72,[0,0,1],10,9)}for(let v of ae)r(c,Un(v,[[.044,.572,.128],[.263,.558,.235],[.396,.416,.284],[.46,.188,.259],[.455,-.182,.237],[.452,S?-.497:-.362,.255],[S?.391:.368,S?-.797:-.476,.392]]),[.059,.12,.138,.085,.062,.056,.007],.82,[v,0,.47],12,9,Ur)}else{g(t===8?.087:t===12?.06:0,t!==8);for(let v of ae)if(M)for(let E=0;E<(p?1:2);E++)r(E?c:h,Un(v,[[.112,.51,.229],[.391,.392,.292],[.526,.114,.224],[.612,.069,-.026],[.608,-.168,-.114],[.772,-.318,.078],[.716,-.482,.195],[.532,-.611,.273],[.523,-.73,.392],[.674,-.848,.442],[.671,-.976,.434],[.565,-1.016,.398],[.539,-.963,.388]].map(([y,w,R],D)=>[y+E*.123,w+.06*E+.029*v*Te(D),R-E*.276])),[.062,.129,.094,.09,.084,.104,.106,.104,.091,.073,.055,.029,.006],.94,[v,0,.62],21,8,Ur);else{let E=[[.082,.566,.151],[.333,.421,.281],[.511,.164,.211],[.602,.018,-.077],[.662,-.193,-.106],[.588,-.415,-.052],[.427,-.449,.053]];A||E.splice(4,3,[.574,-.207,-.019],[.532,-.495,.039],[.507,-.74,.238],[.304,-.819,.354]),r(h,Un(v,E),A?[.06,.114,.099,.092,.084,.069,.006]:[.068,.11,.101,.087,.122,.132,.101,.007],.84,[v,0,.59],14,10,Ur)}}}var Bp="#f1e5d7",kp="#51465d",zp="#bbb0bc";function Vp(n,[t,e,i],s,r,o,a,c){let{module:f,ball:h,band:u,tuft:l,patch:d,put:p}=n,x="head";if(f(o?"Hair_"+o:"Hair_Explorer_Purple_01",1),o>=Uo?Op(n,o-Uo+1,t,e,i,a,r(0),c):(h(x,t,0,.042,-.204,.581,.532,.486,null,22,14),h(x,e,0,.312,-.112,.598,.384,.565,null,20,12),o&&Lp(n,o,t,e,i,r(0))),!o){let m=(S,M,T,v=1)=>l(x,S,M,T,v,11,10),g="#795391",A=e==="#6e4a85"?g:e;for(let S=-2;S<=2;S++){let M=S*.55,T=Math.sin(M),v=-Math.cos(M),E=.042*S*S;m(S%2?e:t,[[T*.33,.412,v*.36-.16],[T*.5,.228,v*.5-.138],[T*.536-.054,.002+E*.45,v*.553-.104],[T*.48-.035,-.26+E,v*.489-.119],[T*.44,-.315+E,v*.425-.139]],[.078,.182,.183,.112,.027],1.06)}for(let S=-2;S<=2;S++){let M=S*.595,T=Math.sin(M),v=-Math.cos(M);m(S===-1||S===2?A:e,[[-.16+T*.221,.582,v*.208-.119],[T*.344-.099,.499,v*.403-.16],[T*.544+.018,.331,v*.548-.136],[T*.6+.069,.216,v*.57-.131],[T*.637+.108,.144+S*.058,v*.53-.12]],[.076,.181,.202,.141,.035],1.07)}for(let S of ae)m(t,[[S*.315,.381,.192],[S*.467,.221,.237],[S*.497,.04,.192],[S*.462,-.088,.164]],[.063,.118,.087,.019],1.18),m(e,[[.297*S,.482,.146],[.48*S,.394,.185],[.585*S,.197,.102],[.701*S,.126,.004],[.765*S,.18,-.071]],[.091,.175,.147,.085,.023],1.14);m(e,[[.435,.255,.225],[.409,.561,.206],[.19,.675,.19],[-.047,.786,.205],[-.103,.899,.176]],[.079,.137,.142,.1,.048],1.47),m(A,[[-.432,.383,-.21],[-.228,.551,-.389],[.095,.61,-.326],[.308,.642,-.276],[.388,.701,-.221]],[.09,.18,.17,.129,.032],1.26),m(e,[[.247,.452,.273],[.001,.569,.264],[-.32,.496,.246],[-.541,.563,.173],[-.578,.689,.095]],[.063,.211,.202,.112,.027],1.24),m(t,[[.327,.465,.282],[.003,.363,.38],[-.259,.287,.361],[-.474,.119,.22],[-.652,.079,.153]],[.073,.158,.145,.1,.024]),m(e,[[.398,.238,.332],[.306,.528,.424],[.037,.51,.473],[-.301,.432,.448],[-.502,.49,.321],[-.539,.628,.249]],[.04,.156,.177,.159,.109,.024],1.07),m(i,[[.348,.39,.375],[.246,.549,.506],[.012,.423,.592],[-.197,.298,.559],[-.361,.302,.467],[-.451,.38,.408]],[.034,.088,.114,.096,.063,.018])}if(f("Ear_Communicator",2),d(x,zp,-.599,-.126,.065,.111,.121,.274,.052,[0,.32,0]),d(x,Oe,-.648,-.122,.082,.034,.048,.172,.016,[0,.32,0]),d(x,Oe,-.534,.042,.112,.061,.052,.184,.023,[.236,-.26,0]),r(0)){f("helmet"),u(x,Bp,[[-.562,.44,.514],[-.526,.67,.72],[-.4,.721,.756],[-.381,.61,.62]],1,24),d(x,kp,0,-.464,.729,.39,.159,.081,.03),d(x,Oe,0,-.446,.771,.27,.052,.022,.009);for(let m of ae)h(x,s,.741*m,.024,0,.144,.302,.284),h(x,kp,.82*m,.027,0,.114,.243,.245),h(x,Bp,.87*m,.028,0,.098,.184,.183)}if(r(1)&&(f("overhead"),p(x,new Fe(.436,.03,5,22),s,0,1.144,0,[1.57,0,.16]),d(x,Oe,0,1.144,.443,.119,.119,.048,.019,[0,0,.785])),r(2)){f("visor"),l(x,Oe,[[-.526,.096,.187],[-.389,.099,.473],[0,.106,.574],[.389,.099,.473],[.526,.096,.187]],[.026,.016,.019,.016,.026]);for(let m of ae)d(x,zp,m*.512,.047,.219,.091,.153,.223,.041,[.08,.184*m,0])}}var ko="#f1e5d7",xn="#51465d",Gp="#41364c",Bo="#b9aabb",Oo="#9a8d9d",Sn=qt.smoothstep;function Hp(n,t,e){let i=n.detail(22,14,8),s=e.length,r=[],o=[];for(let h=0;h<=i;h++)for(let u=0;u<s;u++){let[l,d,p,x,m=0]=e[u],g=x+h/i*(Math.PI*2-2*x);if(r.push(d*Math.sin(g),l,p*Math.cos(g)+m),h<i){let A=h*s+u,S=h*s+(u+1)%s;o.push(A,A+s,S,S,A+s,S+s)}}let a=i*s,c=e.map(([h,u,l,d,p=0])=>new kt(l*Math.cos(d)+p+.33*u*Math.sin(d),h));for(let[h,u,l]of ec.triangulateShape(c,[]))for(let d of[h,u,l,a+h,a+l,a+u])o.push(r.length/3),r.push(...r.slice(d*3,d*3+3));let f=new re;f.setAttribute("position",new zt(r,3)),f.setIndex(o),f.computeVertexNormals(),n.put("chest",f,t)}function Wp(n,t,[e,i,s,r],o,a){let{module:c,band:f,patch:h,tuft:u,lite:l}=n,d="chest";if(c("Body_Base",1),f("Neck",t,[[-.18,.165],[-.042,.135],[.18,.13],[.268,.151]],1,14,["head",p=>Sn(p,.12,.268)]),c("InnerSuit"),f(d,Gp,[[-.091,.413,.252],[.193,.417,.263],[.582,.423,.278],[.898,.449,.267],[1.057,.33,.219],[1.138,.186,.175]],.86,18),f(d,xn,[[1,.22,.19],[1.16,.213,.197],[1.224,.208,.193],[1.243,.178,.162]],.9),h(d,Oe,0,.826,.276,.052,.157,.029,.014),o(4)){c("OuterJacket"),Hp(n,e,[[.122,.439,.308,.37],[.15,.504,.355,.335],[.255,.506,.355,.34],[.519,.474,.342,.33],[.85,.519,.358,.366],[.991,.556,.321,.521],[1.073,.478,.279,.661],[1.114,.339,.258,.783],[1.06,.291,.21,.688],[.861,.406,.272,.43],[.212,.403,.258,.395]]);for(let p of ae)u(d,ko,[[.175*p,.147,.31],[.17*p,.268,.332],[.155*p,.593,.322],[.207*p,.87,.333],[.297*p,1.041,.213]],[.026,.036,.032,.031,.022],.88,7,9),l||h(d,ko,.267*p,.184,.296,.216,.058,.049,.022,[0,.41*p,0])}o(3)&&(c("Jacket_Collar"),Hp(n,s,[[.81,.273,.354,.598],[.957,.355,.385,.572],[1.102,.399,.388,.589,-.014],[1.237,.441,.386,.678,-.033],[1.277,.414,.354,.696,-.035],[1.272,.359,.285,.71,-.032],[1.205,.341,.242,.68,-.032],[.844,.214,.289,.641]])),o(4)&&a&&A2(n,r)}function A2(n,t){let{module:e,patch:i,tuft:s,band:r,lite:o}=n,a="chest";e("Backpack_Straps");for(let c of ae)s(a,xn,[[.424*c,.23,-.329],[.463*c,.293,.013],[.368*c,.374,.264],[.361*c,.693,.281],[.413*c,.982,.212],[.411*c,1.081,.092],[.421*c,1.09,-.118],[.409*c,.969,-.341]],[.068,.067,.067,.071,.077,.077,.08,.074],.52,9,17,[0,0,1]),i(a,Bo,.395*c,.852,.285,.169,.166,.076,.028,[.17,c*.568,0]),i(a,Gp,.414*c,.847,.318,.111,.088,.025,.011,[.17,c*.568,0]),o||i(a,Oo,.423*c,.85,.33,.098,.02,.012,.005,[.17,c*.568,0]);e("Backpack_Body",2),i(a,xn,0,.545,-.433,.93,1.103,.444,.129),i(a,"#74627e",0,.557,-.57,.806,1.048,.343,.115),i(a,Oo,0,.34,-.725,.376,.403,.086,.039),i(a,ko,0,.907,-.593,.772,.364,.305,.091),i(a,"#776986",0,.873,-.709,.664,.239,.143,.068),s(a,Oe,[[-.2,.849,-.784],[-.158,.889,-.784],[-.063,.92,-.784],[.064,.92,-.784],[.158,.889,-.784],[.2,.849,-.784]],[.01,.02,.022,.022,.02,.01],1,7,10),e("Backpack_Handle",2),s(a,t,[[-.2,1.02,-.496],[-.19,1.153,-.496],[-.119,1.177,-.496],[.121,1.177,-.496],[.19,1.153,-.496],[.2,1.02,-.496]],[.035,.036,.039,.039,.036,.035],1,8,12),o||i(a,xn,0,1.177,-.496,.24,.085,.091,.034),e("Backpack_Flap",2),r(a,"#e5d5c7",[[.386,.23,.052,-.736],[.422,.297,.067,-.737],[.5,.362,.077,-.737],[.742,.37,.073,-.737],[.777,.333,.051,-.737]],.42,16),i(a,t,0,.411,-.832,.223,.194,.08,.03),i(a,"#a56d38",0,.402,-.876,.128,.045,.017,.008);for(let c of ae){let f=c*.497;e("Backpack_Side_"+Ye(c),2),i(a,Bo,f,.829,-.477,.229,.467,.327,.086),i(a,ko,c*.563,.92,-.477,.136,.261,.324,.061),i(a,Oo,c*.609,.761,-.478,.039,.249,.099,.019),i(a,Oe,c*.631,.7,-.478,.024,.103,.062,.011),i(a,t,c*.636,.885,-.478,.083,.178,.148,.036),e("Backpack_Canister_"+Ye(c),2);let h=(u,l)=>r(a,u,l.map(([d,p])=>[d,p,p,-.514,1,f]),1,14);h(xn,[[.009,.091],[.038,.141],[.097,.157],[.408,.155],[.47,.147],[.495,.118]]),h(Bo,[[.11,.153],[.139,.167],[.291,.168],[.312,.16]]),h(Oe,[[.314,.163],[.346,.163]]),h(Oo,[[.449,.16],[.481,.156],[.529,.134],[.55,.088]]),o||i(a,xn,f,.246,-.675,.064,.126,.028,.013)}}function Xp(n,t){let{module:e,band:i,tuft:s,patch:r}=n,o="hip";e("Utility_Belt"),i(o,xn,[[.196,.442,.269],[.423,.41,.26],[.509,.384,.253]],.8,16,["chest",c=>Sn(c,.194,.503)]),i(o,"#493d50",[[.061,.457,.283],[.08,.495,.31],[.217,.482,.306],[.239,.444,.287]],.72),e("Belt_Buckle",2),r(o,Bo,0,.148,.326,.292,.184,.085,.039),r(o,Oe,0,.15,.372,.173,.057,.026,.012),e("Hip_Satchel",2),s("BeltMount_R",t,[[-.206,.144,.287],[-.235,-.044,.318],[-.314,-.187,.309],[-.452,-.276,.283]],[.046,.058,.052,.036],.4,8,9);let a=[-.118,-.574,-.137];for(let c of[-.474,-.323])r(o,xn,c,.023,.26,.084,.365,.116,.032,a);r("BeltMount_R",xn,-.453,-.221,.298,.428,.526,.218,.09,a),r("BeltMount_R","#806990",-.498,-.222,.373,.403,.451,.151,.062,a),r("BeltMount_R",Bo,-.514,-.083,.425,.414,.214,.1,.049,a),r("BeltMount_R",t,-.562,-.26,.485,.106,.362,.064,.029,a),r("BeltMount_R",t,-.572,-.186,.517,.151,.143,.06,.023,a),r("BeltMount_R","#ac7039",-.591,-.19,.544,.083,.039,.016,.007,a),e("Sample_Cartridge_Holder",2),r("BeltMount_L",xn,.447,-.016,.21,.268,.394,.173,.049,[0,.673,0]);for(let c=0;c<2;c++){e("Sample_Cartridge_0"+(c+1),2);let f=(h,u)=>i("BeltMount_L",h,u.map(([l,d])=>[l,d,d,.365-c*.095,1,.433+c*.121]),1,12);f("#78cedf",[[-.307,.049],[-.265,.062],[.119,.061]]),f(Oo,[[.026,.071],[.134,.071],[.155,.055]]),f(xn,[[-.341,.052],[-.334,.07],[-.247,.071]]),f(xn,[[-.083,.073],[.016,.073]]),n.lite||r("BeltMount_L",Oe,.456+c*.121,-.163,.42-c*.095,.019,.143,.014,.006,[0,.51,0])}}function qp(n,t,[e,i,,s],r){let{module:o,band:a,ball:c,patch:f,tuft:h,lite:u}=n;for(let l of ae){let d="arm"+l,p="elbow"+l,x="hand"+l,m=Ye(l);o("Jacket_Sleeve_"+m),a(d,e,[[-1.023,.135,.138],[-.986,.204,.19],[-.927,.246,.248],[-.805,.238,.242],[-.681,.216,.221],[-.597,.208,.216],[-.468,.212,.22],[-.25,.202,.214],[-.113,.18,.187],[.064,.123,.148]],1,16,[p,M=>Sn(-M,.447,.818)]),a(d,i,[[-.381,.208,.222],[-.343,.218,.229],[-.113,.226,.235],[.016,.211,.221],[.112,.167,.184],[.157,.113,.127],[.175,.041,.06]],1,16),c(d,"#ea9973",.214*l,-.189,.008,.026,.091,.091);let g=new Fe(.134,.012,n.detail(4,3,3),n.detail(12,8,6));g.rotateX(Math.PI/2).scale(.36,1,1),n.put(d,g,s,.21*l,-.19,.008,[.23,0,0]),a(p,s,[[-.493,.155],[-.475,.172],[-.359,.179],[-.329,.15]],1,16),a(p,xn,[[-.609,.112],[-.569,.138],[-.484,.143]],1,12,[x,M=>Sn(-M,.48,.606)]),l<0&&r(10)&&f(p,i,-.131,-.53,0,.028,.071,.148,.014);let A=r(9)?"#503c5b":t;o((r(9)?"Glove_":"Hand_")+m,1),a(x,A,[[-.213,.062,.117],[-.176,.091,.146],[-.114,.101,.143],[-.023,.096,.123],[.024,.076,.106]],.83,12),r(9)&&f(x,i,l*.094,-.094,0,.034,.113,.161,.016);let S="Thumb_"+m;h(S,A,[[.02*l,.02,-.016],[0,-.026,.02],[-.04*l,-.078,.052],[-.061*l,-.147,.06],[-.068*l,-.177,.05]],[.025,.054,.05,.043,.015],.95,9,8,[1,0,0],[S+"_Tip",M=>Sn(-M,.049,.118)]);for(let M=0;M<4;M++){let T=Ns[M]+"_"+m,v=Iu(M),E=(.046-M*.007)*l;h(T,A,[[0,.021,0],[0,-.024,0],[-.006*l,-.5*v,0],[-E*.69,-v*.88,-Ru(M)*.03],[-E,-v,0]],[.032,.039,.037,.032,.014],1.22,u?10:8,6,[1,0,0],[T+"_Tip",C=>Sn(-C,.28*v,.76*v)])}}}function E2(n,t){let e=n.detail(16,12,8),i=e*3/4,s=[],r=[],o=new Map;function a(h,u,l){let d=Math.abs(h)<1e-6,p=u+":"+l.toFixed(5);if(d&&o.has(p))return o.get(p);let x=s.length/3;return s.push(d?0:h,u,l),d&&o.set(p,x),x}let c=a(0,.153,0);for(let h of ae){let u=function(p,x,m){h>0?r.push(p,x,m):r.push(p,m,x)},l=function(p,x,m){for(let g=0;g<m;g++){let A=(g+1)%e;u(p[g],p[A],x[g]),u(x[g],p[A],x[A])}},d;for(let[p,x,m]of[[-1.109,.166,.161],[-.991,.206,.216],[-.842,.219,.227],[-.553,.249,.25],[-.318,.268,.267]]){let g=Array.from({length:e},(A,S)=>{let M=S/e*Math.PI*2-Math.PI/4;return a(h*(.284+x*Math.sin(M)),p,m*Math.cos(M))});if(d)l(d,g,e);else for(let A=1;A<e-1;A++)u(g[0],g[A+1],g[A]);d=g}for(let[p,x,m]of[[-.178,.542,.265],[-.078,.543,.272],[.065,.516,.284],[.153,.458,.267]]){let g=p===-.178,A=[];for(let S=0;S<=i;S++){let M=S/i*Math.PI,T=Math.sign(Math.cos(M))*Math.abs(Math.cos(M))**.69;A.push(a(h*x*Math.sin(M),p,T*m*(g?1-.23*Math.abs(T)**14:1)))}if(g)for(let S=1;S<e-i;S++){let M=S/(e-i);A.push(a(0,p-.086*Math.sin(M*Math.PI),m*.77*(2*M-1)))}l(d,A,g?e:i),d=A}for(let p=0;p<i;p++)u(c,d[p],d[p+1])}let f=new re;f.setAttribute("position",new zt(s,3)),f.setIndex(r),f.computeVertexNormals(),n.put("hip",f,t,0,0,0,null,(h,u)=>{let l=Math.sign(h)||1;return u<-.8?["thigh"+l,"shin"+l,Sn(-u,.894,1.186)]:["hip","thigh"+l,Sn(-u,.018,.311)*Math.max(Sn(-u,.264,.318),Sn(Math.abs(h),0,.149))]})}function Yp(n,[,t,,e],i,s){let{module:r,band:o,patch:a,ball:c}=n;r("Cargo_Pants"),E2(n,s);for(let f of ae){let h="thigh"+f,u="shin"+f,l=Ye(f);r("Cargo_Pants"),o(u,s,[[-.71,.143],[-.665,.158],[-.63,.186],[-.578,.238],[-.485,.277],[-.402,.273],[-.181,.229],[-.078,.213],[.014,.184],[.086,.14]],.87,16,[h,d=>Sn(d,-.12,.113)]),o(u,"#625071",[[-.89,.152],[-.684,.177],[-.607,.17]],.94,12),i(7)&&(r("Cargo_Pocket_"+l),a(h,s,f*.226,-.666,.008,.157,.349,.32,.063,[0,.184*f,0]),a(h,t,f*.274,-.563,.018,.091,.142,.329,.044,[0,.184*f,0]),r("KneePad_"+l,2),o(u,"#493d50",[[-.102,.23,.235],[-.084,.239,.246],[.048,.242,.247],[.065,.231,.237]],.89,n.lite?22:14),c(u,e,0,-.004,.209,.169,.239,.074,null,14,10),c(u,"#e5d5c7",0,-.003,.246,.162,.231,.096,null,16,12)),C2(n,f,i(8),t,e)}}function C2(n,t,e,i,s){let{module:r,band:o,patch:a,lite:c}=n,f=Ye(t),h="foot"+t,u="shin"+t,l=e?ko:i,d=e?"#e97d5a":xn,p=[u,m=>Sn(m,.009,.267)],x=["Toe_"+f,(m,g)=>Sn(g,.211,.407)];r("Boot_"+f,2),o(h,i,[[-.103,.173,.203],[.033,.188,.19],[.194,.207,.214],[.448,.208,.209],[.52,.176,.183]],.86,16,p),o(h,l,[[.322,.211,.212],[.372,.226,.229],[.486,.238,.241],[.531,.224,.227],[.547,.173,.176]],.86,16,p),o(h,l,[[-.188,.241,.461,.166],[-.128,.261,.474,.169],[-.049,.254,.461,.168],[.018,.239,.432,.162],[.062,.219,.381,.141],[.094,.196,.282,.079],[.111,.181,.231,.039]],.79,20,x),e&&(a(h,i,0,.298,.188,.208,.443,.114,.052,[.103,0,0],p),o(h,i,[[.204,.213,.222],[.218,.232,.239],[.322,.235,.245],[.34,.222,.23]],.8,16,p),a(h,s,0,.275,.203,.394,.146,.126,.043,null,p),a(h,s,t*.222,.273,.093,.071,.163,.194,.032,null,p),a(h,s,0,.091,.337,.36,.105,.144,.035,[.416,0,0],x),a(h,Oe,t*(c?.213:.249),-.043,-.008,.03,.044,.18,.014,[.028,.212*t,0]),c||a(h,i,0,-.071,-.289,.194,.152,.072,.031)),r("Outsole_"+f),o(h,d,[[-.257,.261,.472,.165],[-.221,.272,.485,.165],[-.163,.267,.484,.165],[-.137,.257,.473,.165]],.72,20,x);for(let[m,g,A]of[[-.184,.409,.203],[.044,.502,.19],[.274,.514,.194],[.501,.426,.189]])a(h,d,0,-.26,m,g,.084,A,.021,null,x)}var ns=[["#e9d9ca","#9376ac","#e47c5a","#f2b744"],["#58c5db","#33749b","#abedea","#ff916c"],["#9c83e7","#635290","#d8c0ff","#ffd97e"],["#f6bc4e","#cc7138","#ffe199","#6cdbdf"]],is=["#edaf90","#b97453","#754337","#ffd2ac"],zo=[["#523461","#6e4a85","#9f70c1"],["#222741","#353958","#534c77"],["#b16836","#f69649","#ffd073"]],R2="#51465d",$p="#78618d";function I2(n,t){let e=n.bones,i=[],s=(r,o,a,c,f,h,u)=>{let l=new $t(o,new Le({color:a,transparent:!0,opacity:u,roughness:.29,depthWrite:!1}));return l.position.set(c,f,h),r===e.head&&(l.scale.setScalar(qe),l.position.multiplyScalar(qe)),r.add(l),i.push(l),l};if(t(0)&&s(e.head,mn(.937,1.014,.911,22,16),"#b4eefe",0,.111,-.014,.235),t(2)&&s(e.head,mn(.561,.167,.254,18,8),"#45e0ff",0,-.039,.331,.345),t(11)){let r=s(e.root,new Fe(1.32,.022,5,46),"#ffe5a7",0,.155,0,.94);r.rotation.x=1.57;for(let o=0;o<5;o++)s(r,new on(.101),Oe,1.32*Math.sin(o*1.2566),1.32*Math.cos(o*1.2566),0,.98);n.aura=r}return()=>i.forEach(r=>{r.geometry.dispose(),r.material.dispose()})}function P2(n){n.module("tablet");let t=(e,i,s,r,o,a,c)=>n.patch("chest",e,0,.405+o*Math.cos(.65)-a*Math.sin(.65),.921+o*Math.sin(.65)+a*Math.cos(.65),i,s,r,c,[.65,0,0]);t("#6c567b",1.215,.797,.129,0,0,.057),t("#efdfce",1.189,.763,.082,0,.039,.039),t("#615077",1.14,.713,.02,0,-.064,.009),t("#83cbda",1.048,.612,.014,0,-.077,.005),t("#ae8bb1",.264,.23,.019,0,.084,.009),t(Oe,.17,.055,.021,0,.098,.005)}var Fr=new Map;function Uu({suit:n=0,skin:t=0,hairId:e=0,haircut:i=0,faceId:s=0,lite:r=!1,lod:o=r?2:0,gear:a=Tc,holding:c=!1,backpack:f=!0,studio:h=!1}={}){let u=v=>a.includes(v),l=h&&o===0&&i>=Uo,d=Mp(),p=[n,t,e,i,s,o,c,f,l,...a].join(".");if(!Fr.has(p)){let v=Fp(d,o);Ip(v,is[t],s),Vp(v,zo[e],ns[n][3],u,i,is[t],l);let E=u(4)?ns[n]:[$p,R2,ns[n][2],ns[n][3]];if(Wp(v,is[t],E,u,f),Xp(v,E[3]),qp(v,is[t],E,u),Yp(v,E,u,[$p,"#316784","#695494","#a8583d"][n]),c?P2(v):Sp(v,u),Fr.set(p,v.finish()),Fr.size>12){for(let[C,y]of Fr)if(!y.userData.users&&C!==p){y.dispose(),Fr.delete(C);break}}}let x=Fr.get(p);x.userData.users=(x.userData.users||0)+1;let m=Np(),g=new Ya(x,m);g.add(d.root);let A=new $a(d.bones);g.bind(A),g.frustumCulled=!1,g.castShadow=!0;let S=new Ae;S.add(g);let M={mode:Ir({gear:a}),group:S,mesh:g,bones:d.byName,triangles:x.index.count/3,expression(v){let E=v==="blink"||v==="down";for(let C of ae){let y=Ye(C),w=d.byName["Gaze_"+y];w.scale.y=E?.05:1;let R=d.byName["Brow_"+y];R.rotation.z=C*(v==="focus"?.32:v==="down"?-.22:0)}d.byName.Smile.rotation.z=v==="down"?Math.PI:0},dispose(){M.trace?.material.dispose(),M.reader?.dispose(),M.camp?.removeFromParent(),S.removeFromParent(),x.userData.users--,T(),A.dispose(),m.dispose()}},T=I2(M,u);return Ic(M,"idle",0,1),M}var Ri=qt.lerp,es=Math.sin;function L2(n,t,e,i){let s=(f,h)=>qt.smoothstep(n,f,h),r=s(0,.39)-s(.68,1),o=s(.14,.52)-s(.57,.87),a=s(.46,.58)-s(.84,1),c=.91*r+.3*o;return e.hip.position.y=Ri(e.hip.position.y,Ci-.002-1.36*r-.28*o,i),e.hip.position.z=Ri(e.hip.position.z,-.31*r+.13*o,i),t("hip"),t("chest",c,.19*r,.16*o),t("head",-.44*r,-.23*r,-.1*o),t("arm-1",-.98*r-.48*o,0,-.25+.14*o),t("elbow-1",-.18-.69*r+.69*o-.46*a*(1-o),.11,.08),t("hand-1",-.08*o,-.16,.22*o),t("grip-1",0,0,.09+.91*a),t("arm1",-.29*r,0,.25+.51*r),t("elbow1",-.18-.8*r,-.32*r,-.38*r),t("hand1",.21*r,.14,-.21*r),t("grip1",0,0,-.09-.26*r),r}function Ic(n,t,e,i,s=0){if(n.aura&&(n.aura.rotation.z=e),t==="a"){n.mesh.skeleton.pose(),n.expression("smile");return}let r=t==="gather",o=t==="attack"&&n.mode==="punch"&&n.punchStep!=null,a=r||o||t==="attack"&&!!Dn[n.mode],c=n.bones,f=a?qt.smoothstep(s,0,.12):1-Math.exp(-i*17);function h(W,at=0,V=0,z=0){let F=c[W].rotation;F.set(Ri(F.x,at,f),Ri(F.y,V,f),Ri(F.z,z,f))}let u=t==="sit",l=t==="death",d=t==="hit",p=t==="cast",x=t==="attack",m=t==="run",g=t==="walk",A=m||g,S=t==="tablet",M=e*(m?11.3:7.6),T=Math.sin(M),v=es(e*2.55),E=Math.sin(Math.PI*Math.min(s*1.29,1))**2,C=x?E:0,y=p?Math.sin(Math.PI*s):0,w=l?qt.smoothstep(s,0,.87):0,R=M/(2*Math.PI)%1,D=m?.34:.5,_=(m?4.72:2.54)*2*Math.PI/(m?11.3:7.6)/.515,b=(m?.177:.191)*Math.cos((R-D*.5)*2*Math.PI)**2,P=1.52*w,N=P-.27*w,O=Pr*Math.cos(P)+(Us+Ec)*Math.cos(N)+.318*es(N),k=u?.304:l?O:A?Ci-.31+b:Ci-.002,Z=a?r?L2(s,h,c,f):o?Ap(n.punchStep,s,h,c,f):n.mode==="scan"?Tp(s,h,c,f):wp(n.mode,s,h,c,f):0,ct=Z*(r?.35:o?n.punchStep?.36:.57:n.mode==="scan"?.32:1);a||(c.hip.position.y=Ri(c.hip.position.y,k,f),h("hip",-P,A?T*.108:0,0),h("chest",u?.115:d?-.39:A?m?.245:.114:.022+v*.016+C*.228,A?-T*.24:d?.145:C*.95-y*.36,d?.14:0),h("head",S?.441:u?-.135:d?-.218:A?-.117:-.041-(n.tilt??0)+v*.025+w*.28,C*-.66+(A?.095*T:es(e*.89)*.083),A?0:es(e*1.1)*.041)),c.head.position.y=Ri(c.head.position.y,Cu+v*.01,f);for(let W of ae){let at=(R+(W<0?.5:0))%1,V=Math.max(0,(at-D)/(1-D)),z=es(Math.PI*V)**2,F=a?(W<0?ct:0)-c.hip.position.z:_*D*(V?-.5*Math.cos(Math.PI*V):.5-at/D),$=a&&W<0?.16*es(Math.PI*Z):0,K=a?c.hip.position.y-Ec-$:k-Ec-z*(m?.625:.285),st=Math.acos(qt.clamp((K*K+F*F-Pr**2-Us**2)/(2*Pr*Us),-1,1)),lt=-Math.atan2(F,K)-Math.atan2(Us*es(st),Pr+Us*Math.cos(st));if(a){h("thigh"+W,lt,0,W*(.03+.08*ct)),h("shin"+W,st),h("foot"+W,-lt-st,W*.115);continue}let gt=F/(_*D*.5),Pt=W<0?C:0;if(h("thigh"+W,u?-1.91:l?0:A?lt:-.039-C*.29*W,0,W*(u?.2:.03)),h("shin"+W,u?.49:l?.27*w:A?st:.074+C*.225),h("foot"+W,u?.47:l?0:A?-lt-st+z*(m?.42:.21):-.035,W*(u?.239:.115),u?0:-W*.03),S){h("arm"+W,-.351,0,W*.201),h("elbow"+W,-1.29,-W*.173,-W*.044),h("hand"+W,-.143,W*.37,0),h("grip"+W);continue}let Ct=A?gt*(m?.84:.529):.018+v*.014;h("arm"+W,u?-.75:d?.39:Ct-Pt*1.72-y*1.95,Pt*-.38,W*(u?.12:.252+v*.015+y*.68+w*.74+C*.167)),h("elbow"+W,u?-.78:A?m?-.82:-.32:-.173-C*.29-y*.28,W*(u?.48:.053),-W*.066),h("hand"+W,0,W*(A?.12:.14),0),h("grip"+W,0,0,-W*(n.reader&&W<0?.83:x?1.02:m?.61:p?-.19:.09))}!x&&!r?c.hip.position.z=Ri(c.hip.position.z,0,f):a||Ep(s,h,c,f);for(let W of ae){h("BeltMount_"+Ye(W),Math.min(0,c["thigh"+W].rotation.x+.05)*.84);let at=c["Gaze_"+Ye(W)];at.rotation.y=Ri(at.rotation.y,A?0:.043*es(e*1.63),f);let V=r?W<0?c["grip-1"].rotation.z*.29:.05:x||m||n.reader&&W<0?.23:.046;for(let z of Ns)h(z+"_"+Ye(W)+"_Tip",0,0,-W*V)}n.expression(l?"down":x||p||d||r?"focus":e%4.31>4.16?"blink":"smile")}function ss(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new re,f=0;for(let h=0;h<n.length;++h){let u=n[h],l=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),l++}if(l!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,d,h),f+=d}}if(e){let h=0,u=[];for(let l=0;l<n.length;++l){let d=n[l].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[l].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Zp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let l=0;l<u;++l){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][l]);let p=Zp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Zp(n){let t,e,i,s=-1,r=0;for(let f=0;f<n.length;++f){let h=n[f];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new He(o,e,i),c=0;for(let f=0;f<n.length;++f){let h=n[f];if(h.isInterleavedBufferAttribute){let u=c/e;for(let l=0,d=h.count;l<d;l++)for(let p=0;p<e;p++){let x=h.getComponent(l,p);a.setComponent(l+u,p,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function D2(){let n=new Ae,t=new Map,e=[],i=n,s=Pn(452),r="#544b6b",o="#f1b26e",a="#98f4ed",c=(l,d,p,x,m)=>f(new nc(x,1),m,l,d,p);function f(l,d,p,x,m,g=!1){t.has(d)||t.set(d,g?new be({color:d}):new Le({color:d}));let A=new $t(l,t.get(d));return A.position.set(p,x,m),A.castShadow=A.receiveShadow=!0,i.add(A),A}let h=(l,d,p,x,m,g,A=x)=>f(new rn(A,x,m,24),g,l,d,p);f(new ge(100,.4,90),"#639598",0,-.3,88),f(new ge(30,.2,27),"#887f8d",0,-.1,88);for(let l=-7;l<=7;l++)for(let d=-6;d<=6;d++){let p=l*2,x=88+d*2,g=Math.abs(p)<3||Math.abs(x-88)<3?["#d9bda1","#d6b7a9","#ceb3a2"]:["#af99a2","#ae9ca2","#b9a3a4"];f(new ge(1.97,.024,1.97),g[Math.floor(s()*3)],p,0,x),l%2===0&&d%2===0&&h(p,.018,x,.15,.01,o)}for(let l of[-1,1]){let d=88+l*12.83;f(new ge(28,.46,.65),r,0,.2,d),f(new ge(28,.11,.68),o,0,.44,d);for(let p=-5;p<=5;p++){let x=p*2.56;p&&(h(x,1.1,d,.14,1.5,r),u(x,1.97,d,.26));for(let m=0;m<3;m++){let g=s()*3+1.5;c(x+s()*2,g*.23,d+l*(2+m),g*.75,["#5c637e","#747098","#4c6e82"][m])}}}function u(l,d,p,x){f(new Es(x,12,8),"#ffdb88",l,d,p,!0),h(l,d-x,p,x*.82,.14,o),h(l,d+x,p,x*.56,.1,r)}for(let l of[-1,1])for(let d of[-10,-4,4,10]){let p=l*4.32,x=88+d;h(p,.15,x,.84,.29,r),h(p,.33,x,.76,.16,o),h(p,.5,x,.68,.25,"#c38773",.78);for(let m=0;m<7;m++){let g=p+Math.cos(m*2.2)*.54,A=x+Math.sin(m*2.2)*.54;c(g,.69,A,.39,m%2?"#629389":"#54928f"),c(g,.92,A,.15,m%2?"#ffa386":"#efc68b")}h(p,1.39,x,.095,2.45,r),u(p,2.72,x,.36)}for(let l=0;l<16;l++){let d=l*Math.PI/8;for(let p of[2.4,4.7])f(new ge(.29,.018,.29),l%2?o:r,Math.sin(d)*p,.023,88+Math.cos(d)*p).rotation.y=d+Math.PI/4}for(let l of[-1,1]){f(new ge(.096,.02,25),"#f1d3a5",l*2,.013,88),f(new ge(28,.02,.096),"#f1d3a5",0,.013,88+l*2);for(let d=-2;d<=2;d++){let p=l*13.8,x=88+d*5.4;h(p,.95,x,.23,2,"#534b6b"),f(new Es(.46,12,8),"#ffdb88",p,2,x,!0)}}for(let l of[3.6,4,5.4])f(new bi(l-.12,l,48),"#f1d3a5",0,.02,88).rotation.x=-Math.PI/2;for(let[l,[d,p]]of Io.entries()){i=new Ae,n.add(i),e.push({x:d,z:p,batch:i});let x=["#eb8265","#50849d","#876ca9"][l%3];h(d,.2,p,2.38,.4,"#514465"),h(d,1.44,p,2,2.68,"#f4d6ae"),h(d,1.86,p,2.04,.8,"#414461"),h(d,2.35,p,2.1,.14,"#ffac56"),h(d,3.2,p,2.49,1.45,x,.98),h(d,4.05,p,.82,.35,"#63516c"),h(d,4.24,p,.65,.09,o),c(d,4.29,p,.44,a);for(let g of[.41,1.44,2.28,2.54])h(d,g,p,g>2?2.46:2.12,.075,g===2.54?o:r);for(let g=0;g<12;g++){let A=g*Math.PI/6;f(new ge(.11,2.1,.12),"#f8d7b1",d+2.07*Math.sin(A),1.37,p+2.07*Math.cos(A)).rotation.y=A,c(d+2.49*Math.sin(A),2.52,p+2.49*Math.cos(A),.09,o)}for(let g=0;g<8;g++){let A=Math.PI*g/4;f(new ge(.84,.51,.11),"#91e4fa",d+2.02*Math.sin(A),1.84,p+2.02*Math.cos(A),!0).rotation.y=A}let m=Math.atan2(-d,88-p);for(let g of[-1,1]){let A=d+2.29*Math.sin(m)+g*.31*Math.cos(m),S=p+2.29*Math.cos(m)-g*.31*Math.sin(m);f(new ge(.37,.43,.1),a,A,1.37,S,!0).rotation.y=m,f(new ge(.07,.33,.14),o,A,.86,S).rotation.y=m}f(new ge(1.94,.21,.96),o,d+2.22*Math.sin(m),2.17,p+2.22*Math.cos(m)).rotation.y=m;for(let[g,A,S,M]of[[2,1.35,2,"#55445e"],[2.09,1.07,1.83,x],[2.2,1.8,.23,"#e7cdac"]])f(new ge(A,S,.28),M,d+g*Math.sin(m),S/2,p+g*Math.cos(m)).rotation.y=m}for(let l of[n,...e.map(d=>d.batch)]){let d=new Map;for(let p of[...l.children]){if(!p.isMesh)continue;p.updateMatrix();let x=p.geometry.applyMatrix4(p.matrix);d.has(p.material)||d.set(p.material,[]),d.get(p.material).push(x.index?x.toNonIndexed():x),p.removeFromParent()}for(let[p,x]of d){let m=new $t(ss(x),p);m.receiveShadow=m.castShadow=!0,l.add(m);for(let g of x)g.dispose()}}return n.userData.districts=e,n}function Jp(n,t){let e=n.children.find(E=>E.isHemisphereLight),i=D2(),s=new Ae,r=[];n.add(i,s);for(let[E,C,y]of[[1.5,.15,4801383],[1.34,.053,15715986],[1.16,.06,8519671]]){let w=new $t(new Fe(E,C,8,60),new be({color:y}));w.position.y=1.35,s.add(w),r.push(w)}for(let E of[-1,1]){let C=new $t(new rn(.18,.27,1.45,8),new Le({color:5982828}));C.position.set(1.61*E,.74,0);let y=new $t(new on(.32),new be({color:16764800}));y.scale.y=1.77,y.position.set(E*1.61,1.91,0),s.add(C,y)}let o=new $t(new Ge(4,4),new be({color:6881279,map:Ls(),transparent:!0,depthWrite:!1,side:Ve,blending:Cn}));o.position.y=1.35,s.add(o);for(let E of s.children)E.material.transparent=!0;let a=Pn(213),c=Array.from({length:520},()=>[a(),a(),a(),a()]);function f(E,C,y,w=!1){let R=new re,D=new He(new Float32Array(E*(w?6:3)),3);R.setAttribute("position",D);let _={color:C,transparent:!0,depthWrite:!1,fog:!1},b=w?new Ka(R,new Mo(_)):new yr(R,new ws({..._,size:y,map:Ls(),blending:Cn}));return b.frustumCulled=!1,n.add(b),{obj:b,pos:D,n:E}}let h=f(280,16770711,ap),u=f(520,15661823,7),l=f(48,12450303,1,!0),d=f(450,10346495,1,!0),p=new Tt(8618153),x=new Tt(4344191),m=new Tt(16768969),g=new Tt(9218047),A=new ac(16769453,0,5.9,2),S=new $t(new Ge(7.6,7.6),new be({map:Ls(),color:16766113,transparent:!0,depthWrite:!1,blending:Cn}));S.rotation.x=-Math.PI/2,n.add(A,S);let M,T=new B;function v(E,C,y){let w=C.dead?0:E;T.set(C.x+.56*Math.sin(C.yaw),4.08,C.z+.56*Math.cos(C.yaw)),A.position.lerp(T,A.position.distanceToSquared(T)>9?1:1-Math.exp(-y*14)),A.intensity=w*5.1,S.position.set(A.position.x,.045,A.position.z),S.visible=w>.001,S.material.opacity=.22*w}return(E,C,y,w,R)=>{let{night:D,weather:_}=C,b=D?1:0;if(M=qt.lerp(M??b,b,1-Math.exp(-w*.8)),t.color.lerpColors(m,g,M),t.intensity=(_==="rain"?1.37:1.77)-M*.68,e.intensity=1.47-M*.7,v(M,E,w),n.fog.color.lerpColors(p,x,M),i.visible=!!E.area,E.area)for(let{x:at,z:V,batch:z}of i.userData.districts){let F=at-E.x,$=V-E.z,K=Math.sin(R.yaw),st=Math.cos(R.yaw);z.visible=!(F*K+$*st>.25&&F*K+$*st<8&&Math.abs(F*st-$*K)<2.82)}let P=gn[E.area];s.position.set(P.x,.06,P.z),s.rotation.y=R.yaw,r[2].scale.setScalar(.95+.048*Math.sin(y*3));let N=P.x-E.x,O=P.z-E.z,k=N*Math.sin(R.yaw)+O*Math.cos(R.yaw),Z=N*Math.cos(R.yaw)-O*Math.sin(R.yaw),ct=k>0&&k<5&&Math.abs(Z)<1.9?.34:1;for(let at of s.children)at.material.opacity=ct;o.material.opacity*=.72+.2*Math.cos(y*2);let W=Math.max(0,Math.sin(y*.64))**3*(_==="wind"?1:.38);for(let[at,V]of[[h,D],[u,_==="snow"],[d,_==="rain"],[l,W>.02]]){let{obj:z,pos:F,n:$}=at;if(z.visible=R.weather&&V,!z.visible)continue;z.material.opacity=at===l?.49*W:at===d?.54:at===u?.83:.91,z.position.set(E.x,0,E.z);let K=32/R.zoom,st=R.quality==="low"?Math.ceil($*.55):$;z.geometry.setDrawRange(0,st*(z.isLineSegments?2:1));for(let lt=0;lt<st;lt++){let[gt,Pt,Ct,Dt]=c[lt],H=(gt-.5)*K,_t=(Pt-.5)*K;if(at===l){let tt=((gt+y*.32)%1-.5)*K,j=.5+3*Ct+.22*Math.sin(y*4+Dt*7);F.setXYZ(2*lt,tt,j,_t),F.setXYZ(2*lt+1,tt+.5+Dt*1.5,j+.08*Math.sin(y*4+Dt*7),_t-.15)}else if(at===d){let tt=10-(Ct+y*(.89+Dt*.18))%1*10;F.setXYZ(2*lt,H-.18*tt,tt,_t),F.setXYZ(2*lt+1,H-.18*tt-.062,tt+.35,_t)}else at===u?F.setXYZ(lt,H+Math.sin(y+Dt*12)*.62+W,9-(Ct+y*(.14+Dt*.055))%1*9,_t):F.setXYZ(lt,H+Math.cos(y*.68+Dt*13),.42+4*((Ct+y*.072)%1),_t+Math.sin(y*.35+Dt*12))}F.needsUpdate=!0}}}var Nu=new Map;function Lc(n,t){if(!Nu.has(n)){let i=function(o,a,c,f,h,u=0,l=0,d=0){o.rotateZ(u).rotateX(d).rotateY(l).translate(c,f,h),We(o,a),e.push(o.index?o.toNonIndexed():o)},e=[];t((o,a,c,f,h,u,l,...d)=>i(mn(h,u,l,10,7),o,a,c,f,...d),i);let r=ss(e);Nu.set(n,r),e.forEach(o=>o.dispose())}return new $t(Nu.get(n),new Le({roughness:.83,vertexColors:!0}))}var Fu="#313457",Pc="#fffaeb",Kp="#63f6ff",Ou="#ffbe39";function jp(){return Lc("bot",(n,t)=>{n(Pc,0,0,0,.335,.292,.282),n(Fu,0,-.011,.123,.296,.231,.218),n("#2e4660",0,0,.161,.276,.197,.199),n(Ou,0,-.258,0,.145,.068,.154),n(Kp,0,-.301,.006,.096,.056,.113);for(let e of[-1,1])n(Kp,e*.102,.014,.351,.031,.073,.014,0,.18*e),n(Ou,e*.301,.023,.024,.086,.15,.128),n(Fu,e*.34,.041,.046,.063,.089,.071),n(Pc,e*.399,.163,-.004,.068,.176,.078,-.59*e);n(Fu,0,.289,0,.029,.113,.029),n(Ou,0,.418,0,.065,.066,.066)})}var U2=[["#aa8bc6","#f3dac4","#e98873"],["#d48b9e","#ead4be","#ffbc81"],["#cd695e","#ffe1c5","#ef985d"],["#69a289","#ecdfbb","#e7c76b"],["#9781c0","#e4cfbf","#a7dfdb"],["#d97977","#f3d5ab","#fff0a7"],["#666988","#a1a2ba","#ffc379"],["#597eb3","#d2e2ea","#ffd589"],["#856baf","#edcfbf","#b49adc"],["#6655a1","#aa93d8","#f6c18a"],["#478d96","#95ceb8","#e3c074"],["#954e91","#b781b3","#efb477"]];function N2(n,t,e,i){let s=[],r=[2,2,4,4,7,5,4,2,2,4,6,5][n],o=r>4;for(let a=0;a<r;a++){let c=a%2?1:-1,f=a>1?1:-1,h=2*Math.PI*a/r,u=n===8?.48:o?.43:.39,l=o?.37*Math.sin(h):c*(n===8?.35:.258),d=o?.34*Math.cos(h):r===4?.286*f:0,p=n===8?.266:r===2?.18:n===9?.103:o?.115:.141,x=Lc("leg"+n+"-"+t,(m,g)=>{m(i,0,-u*.38,0,p*.87,u*.66,p*.88),m(e,0,-u+p*.68,.045,p,p*.68,p*1.26),m(i,0,-u+p*.56,p*1.02,p*.77,p*.44,p*.56)});x.position.set(l,u,d),x.userData={hip:u,z:d,phase:o?a*2.51:c*f>0?0:Math.PI},x.castShadow=!0,s.push(x)}return s}function Qp(n,t,e,i,s){let{body:r,legs:o,group:a}=n,c=t.yaw-a.rotation.y;a.rotation.y+=Math.atan2(Math.sin(c),Math.cos(c))*(1-Math.exp(-e*11)),n.phase+=Math.min(.3,s)*8/a.scale.x,n.motion=qt.lerp(n.motion,t.walking?1:0,1-Math.exp(-e*13));let f=n.motion*Math.sin(n.phase),h=Math.sin(i*2.6+t.id),u=t.hp?0:qt.clamp((t.respawn-t.dead)/.45,0,1),l=(t.elite?1.32:.956)*(1-.3*u);for(let p of a.children)p===n.shadow?p.material.opacity=n.shadowOpacity*(1-u*u):(p.material.transparent=u>0,p.material.opacity=1-u*u);a.scale.setScalar(l);let d=t.hit>0?11879989:0;r.material.emissive.setHex(d),r.position.y=.043+.016*h+.038*Math.abs(f),r.rotation.z=f*.081,r.rotation.x=t.cool>1.37?.27:.022*h+.042*Math.abs(f),r.scale.y=1+h*.016-(t.hit>0?.11:0);for(let p of o){let{hip:x,z:m,phase:g}=p.userData,A=n.phase+g,S=Math.max(0,Math.cos(A))*n.motion;p.position.y=x+S*.112,p.position.z=m+Math.sin(A)*.099*n.motion,p.rotation.x=-Math.sin(A)*.31*n.motion,p.material.emissive.setHex(d)}}function tm(n,t=0){let[e,i,s]=U2[n],r=t?new Tt(e).multiplyScalar(.46):e,o=t?new Tt(i).lerp(new Tt("#947cba"),.44):i,a=t?"#ffbd56":s,c=Lc("mob"+n+"-"+t,(l,d)=>{let p="#37283e",x=(T,v,E,C,y,w,R=0)=>d(new on(1).scale(C,y,C),w,T,v,E,R,.58),m=(T,v,E)=>d(wi(v,E,7,1,7),T,0,0,0);function g(T,v,E,C,y,w,R=0){d(new Fe(C,y,7,28),w,T,v,E,R,0,1.39)}function A(T,v,E=.176){for(let C of[-1,1])l(p,C*E,T,v,.044,.086,.042,C*.031),l(t?a:Pc,C*E-.009,T+.036,v+.036,.015,.021,.009);l(p,0,T-.044,v+.034,.044,.014,.018)}function S(T,v,E,C,y,w=a){let R=T+C,D=v+y;m(r,[[T,v,E],[T+C*.254,D-.111,E],[R,D,E]],[.072,.058,.053]),l(w,R,D,E,.114,.128,.118)}function M(T,v,E){let C=ve([[-.128,.01],[-.128,.6],[-.071,.91],[.01,1],[.123,.94],[.28,.75],[.462,.49],[.54,.21],[.556,.001]],30),y=C.attributes.position;for(let w=0;w<y.count;w++){let R=y.getX(w),D=y.getZ(w);y.setY(w,y.getY(w)+Math.cos(5*Math.atan2(R,D))*.109*(R*R+D*D))}C.computeVertexNormals(),d(C.scale(v,v,v),E,0,T,0);for(let w=0;w<7;w++){let R=w*Math.PI*2/7+.32;l(o,v*.624*Math.sin(R),T+v*(.369+.031*Math.cos(5*R)),v*.624*Math.cos(R),.094,.051,.109,0,R,-.42)}}if(n===0||n===1){l(o,0,.61,0,.561,.541,.46),l(o,0,1.055,.024,.525,.44,.438);for(let T of[-1,1]){if(l(r,T*.557,.568,0,.159,.28,.17,T*.479),n===0)m(r,[[T*.242,1.329,0],[T*.589,1.137,0],[T*.802,1.114,0],[T*1.03,1.243,0]],[.142,.225,.186,.004]),l(o,T*.608,1.266,.143,.079,.057,.041,T*.18);else for(let v=0;v<2;v++)l(r,T*.552,.827+.25*v,-.141,.311,.147,.238,-T*.59);S(T*.11,1.37,-.013,T*.176,n===1?.502:.42)}if(n===0){l(r,0,1.307,-.042,.53,.252,.412),S(0,1.412,-.038,0,.517);for(let T of[-1,1])l(Pc,T*.079,.965,.475,.027,.039,.024);l(a,0,.824,0,.604,.113,.519)}else M(1.31,.756,r);A(1.09,.434),m("#926856",[[-.435,.802,.291],[-.092,.636,.478],[.378,.424,.388]],[.043,.054,.057]),d(Se(.352,.295,.146,.063),"#c9926c",.341,.432,.408,-.32,.332),l(a,.348,.473,.493,.094,.066,.036)}else if(n===2||n===3)if(l(o,0,.522,-.05,.463,.389,.671),n===2){l(o,0,.984,.323,.531,.419,.449);for(let T of[-1,1]){m(o,[[T*.25,1.127,.297],[T*.55,1.277,.274],[T*.787,1.597,.197]],[.143,.182,.004]),l(r,.54*T,1.326,.392,.093,.211,.083,-T*.707);for(let v=0;v<2;v++)l(v?r:a,T*(.16+v*.165),.602+.134*v,-.66,.178,.206,.506,0,-.544*T,.547);l(r,T*.271,.608,.368,.117,.196,.092,-.45*T)}x(0,1.192,.722,.087,.121,r),x(0,1.367,.348,.14,.29,r),A(.981,.739,.237)}else{m(o,[[0,.543,.276],[0,.877,.357],[0,1.244,.491]],[.281,.216,.183]),l(o,0,1.241,.489,.338,.27,.349),A(1.269,.796,.124);for(let T=0;T<6;T++){let v=T*.95;l(T%2?r:a,.271*Math.cos(v),.898,-.173+.301*Math.sin(v),.157,.397,.187,-.864*Math.cos(v),0,-.56)}for(let T=-1;T<2;T++)l(r,T*.146,1.465,.383,.111,.126,.219,0,0,.29)}else if(n===4)l(o,0,.752,0,.475,.559,.433),M(1.032,.831,r),A(.741,.411,.171),l(a,0,1.456,0,.154,.079,.161);else if(n===5){l(o,0,.588,0,.423,.535,.369);for(let T=0;T<5;T++){let v=T*1.25664;l(r,.42*Math.sin(v),.813+.42*Math.cos(v),.186,.234,.464,.239,-v),l(o,.572*Math.sin(v),.813+.572*Math.cos(v),.378,.048,.084,.031,-v)}l(r,0,.813,.174,.54,.538,.304),l("#753d62",0,.813,.423,.273,.273,.098);for(let T=0;T<2;T++)l(a,0,.813,.532,.057,.181,.038,T*1.571)}else if(n===6){d(new Ts(1).scale(.772,.542,.708),r,0,.603,0);for(let T of[-1,0,1])x(T*.397,1.081-Math.abs(T)*.179,-.044,.251,.518,a,-T*.623),d(new Ts(.315),o,T*.567,.71,-.295);A(.589,.608,.201)}else if(n===7){l(r,0,.852,0,.556,.554,.556),l(o,0,.944,.124,.512,.451,.476),g(0,.598,0,.823,.069,a,.26),S(0,1.294,0,.06,.336);for(let T=-1;T<=1;T+=2)l(a,T*.763,.99+T*.493,.259,.086,.086,.086);A(.998,.576,.155)}else if(n===8){l(o,0,.691,0,.767,.66,.606);for(let T of[-1,1])l(r,T*.67,.593,0,.206,.473,.293,T*.448),l(o,T*.78,.329,.072,.206,.2,.262),m(r,[[T*.351,1.091,.036],[T*.623,1.248,.039],[T*.603,1.533,.021]],[.231,.181,.006]),l(a,T*.608,1.396,.038,.093,.099,.093),l(r,T*.428,.715,.45,.132,.141,.101);A(.885,.561,.177),l(r,0,1.281,-.016,.348,.19,.336)}else if(n===9){l(r,0,.682,0,.479,.425,.625),l(o,0,.786,.451,.364,.303,.208),l(r,0,.799,.632,.141,.146,.072),l(a,.028,.856,.704,.046,.046,.027);for(let T of[-1,1]){S(T*.11,1,.194,.188*T,.427);for(let v of[-1,1])l(r,T*.471,.818,.309*v,.221,.091,.481,T*.42,T*v*.891),l(a,T*.468,.87,.312*v,.149,.081,.386,T*.42,T*v*.891)}}else if(n===10){l(o,0,.56,0,.621,.492,.544);for(let T of[-1,1])S(.21*T,.904,0,.232*T,.456),l(r,.497*T,.753,.177,.16,.213,.105,-T*.57),l(a,.386*T,.577,.418,.085,.091,.049);A(.637,.519)}else{l(r,0,.894,0,.55,.575,.48),l(o,0,.843,.361,.388,.275,.201);for(let T=0;T<5;T++){let v=1.2566*T,E=Math.sin(v),C=Math.cos(v);l(r,E*.43,.594,C*.363,.181,.214,.186),l(a,E*.488,.582,C*.5,.05,.059,.053)}for(let T of[-1,1])m(r,[[T*.349,1.174,0],[T*.658,1.285,-.01],[T*.812,1.525,.065],[T*.834,1.733,.09]],[.219,.168,.092,.018]),l(a,T*.791,1.547,.059,.097,.114,.108);x(0,1.358,.284,.128,.279,a),A(.87,.534,.139)}if(t){g(0,.172,0,.794,.027,a);for(let T of[-1,1]){for(let v=0;v<3;v++)x((.452+v*.17)*T,.977-v*.143,-.348,.12,.48,a,-T*(.427+v*.302));x(T*.934,1.341,.196,.072,.154,"#fff3b9")}}}),f=N2(n,t,r,o);c.castShadow=!0;let h=new Ae,u=Si(2.01,1.517);return h.add(c,...f,u),h.scale.setScalar(t?1.32:.956),{group:h,body:c,legs:f,shadow:u,shadowOpacity:u.material.opacity,phase:0,motion:0}}function em(){let n=Lc("ore",(t,e)=>{for(let i=-1;i<=1;i++){let s=i?1:1.52,r=ve([[0,.145],[s*.179,.242],[s*.694,.215],[s,0]],5).toNonIndexed();r.computeVertexNormals(),e(r,["#47cacb","#54c7ff","#9c90ff"][i+1],i*.194,0,.09*i,-i*.355,.26),t("#8586ad",i*.318,.145,.069,.284,.221,.266)}});return n.castShadow=!0,n.add(Si(1.83,1.36)),n}var Kn=.35,om=.246;function F2(){let n=[];function t(a,c,f,h,u){n.push(We(a.index?a.toNonIndexed():a,c).translate(f,h,u))}let e="#806394",i="#43365e",s="#ffc152",r="#67faff",o=(a,c,f,h,u,l)=>t(new rn(a,a,c,16).rotateX(Math.PI/2),f,h,u,l);t(Se(.18,.58,.18,.05),e,0,-.025,0),t(Se(.2,.074,.196,.03),s,0,-.28,0),t(Se(.736,.45,.34,.09),"#ffebce",0,Kn,0),t(Se(.425,.034,.151,.016),e,0,.573,0),t(Se(.414,.316,.045,.022),i,.068,Kn,-.164),t(new Fe(.105,.012,5,20),r,.068,Kn,-.19),o(.029,.012,r,.068,Kn,-.191),o(.05,.026,s,-.222,.268,-.176);for(let a of[.392,.458])t(Se(.111,.034,.04,.014),e,-.222,a,-.161);o(.197,.079,e,0,Kn,.166),o(.153,.036,i,0,Kn,.212),o(.113,.028,r,0,Kn,.232),o(.059,.009,"#f4ffff",0,Kn,om);for(let a of[-.363,.363])t(new rn(.104,.104,.051,12).rotateZ(Math.PI/2),e,a,Kn,0);return ss(n)}var O2=F2(),B2=new Le({vertexColors:!0,roughness:.62}),am=new Ge(2,2),cm={transparent:!0,depthWrite:!1,toneMapped:!1,blending:Cn};function k2(){return new $t(am,new je({...cm,side:Ve,vertexShader:`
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
      }`}))}function nm(){let n=new je({...cm,uniforms:{phase:{value:0}},vertexShader:`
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
      }`}),t=new $t(am,n);return t.renderOrder=4,t}var Bu=new B,z2=new B,V2=new B(0,1,0),im=new Xt,H2=new Xt,sm=new dn,rm=new dn,G2=new dn().setFromAxisAngle(new B(1,0,0),-Math.PI/2);function W2(n,t,e,i){n.getWorldPosition(Bu);let s=t.distanceTo(Bu),r=Math.asin(Math.min(.95,(Kn+.012)*i/s));im.lookAt(t,Bu,V2).multiply(H2.makeRotationX(r)),n.parent.getWorldQuaternion(sm),rm.setFromRotationMatrix(im).multiply(G2).premultiply(sm.invert()),n.quaternion.slerp(rm,e)}function lm(n,t){let e=n.bones["hand-1"],i=new $t(O2,B2);i.rotation.x=Math.PI/2,e.getObjectByName("Socket_Hand_R").add(i);let s=new Ae,r=nm(),o=nm(),a=k2(),c=new B;s.add(r,a,o),s.visible=!1,t.add(s);function f(u,l,d,p){if(s.visible=n.group.visible&&!!l?.group.visible&&u>.08&&u<.98,!s.visible)return;let x=Dn.scan,m=!p,g=Math.max(0,u-x),A=1-qt.smoothstep(g,.135,.29),S=qt.smoothstep(u,.17,x)-qt.smoothstep(g,.27,.53);l.body.localToWorld(c.set(0,.84,0));let M=n.group.position.distanceTo(l.group.position);n.bones["arm-1"].rotation.x+=.44*S*(1-qt.smoothstep(M,1,2.6)),W2(e,c,S,n.group.scale.x),r.visible=m||A>0,i.localToWorld(r.position.set(0,Kn,om)),r.quaternion.copy(d.quaternion),r.scale.setScalar(m?.24*qt.smoothstep(u,.08,x):.38*A),r.material.uniforms.phase.value=m?.24:1-A,a.visible=p&&A>0,o.visible=p,!m&&(a.position.copy(r.position),a.lookAt(c),a.scale.set(A,A,r.position.distanceTo(c)),o.position.copy(c).addScaledVector(z2.set(0,0,1).applyQuaternion(d.quaternion),1.02*l.group.scale.x),o.quaternion.copy(d.quaternion),o.scale.setScalar((.81+.43*Math.sqrt(g))*l.group.scale.x),o.material.uniforms.phase.value=g/(.98-x))}function h(){s.removeFromParent(),i.removeFromParent(),s.traverse(u=>u.material?.dispose())}return{device:i,source:r,shaft:a,burst:o,update:f,dispose:h}}var Nn=n=>60+4*(n-1),Fs=n=>60+24*(n-1),Os=[17,18,19],Bs=["#ffffff","#92dcd7","#c8acf2","#faa9b5","#ffda88","#8aa5ce"],Vo=["hpSkill","hpItem","spSkill","spItem"],hm=["\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E43\u0E0A\u0E49\u0E2A\u0E01\u0E34\u0E25\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E41\u0E25\u0E30\u0E43\u0E0A\u0E49\u0E2A\u0E01\u0E34\u0E25"];function ku(n){let t=Math.floor(n/1e3)%3600,e=t>=1800,i=["wind","clear","rain","wind","clear","snow"][Math.floor(t/300)%6];return{night:e,weather:i,remaining:1800-t%1800}}var Uc=(n,t)=>!!n.nocturnal===t.night,um=(n,t)=>Uc(n,t)?1.1:.9,fm=(n,t)=>Uc(n,t)?1.05:.95;function Dc(n,t=Lt){if(n==="item")return[19];if(n==="hpItem")return[17];if(n==="spItem")return[18];let e=n==="hpSkill"?"hp":n==="spSkill"?"sp":n;return t.skills.filter(i=>i.role===e).map(i=>i.id)}function Ho(n={},t=Lt){let e={mode:[0,1,2].includes(n.mode)?n.mode:2,all:n.all!==!1,counter:n.counter!==!1,pickup:n.pickup===!0,idle:n.idle===!0,storage:n.storage===!0,targets:[],recovery:{}};Array.isArray(n.targets)&&(e.targets=[...new Set(n.targets.filter(i=>Number.isInteger(i)&&t.monsters[i]))]);for(let i of["active","buff","item"]){let s=Dc(i,t),r=n[i]??(i==="active"?[1,5]:[]);e[i]=Array.from({length:10},(o,a)=>s.includes(r[a])?r[a]:null)}for(let i of Vo){let s=n.recovery?.[i],r=Dc(i,t),o=Number.isInteger(s?.at)?Math.max(1,Math.min(100,s.at)):i.endsWith("Skill")?50:25;e.recovery[i]={id:s===void 0&&i.endsWith("Skill")?r[0]:r.includes(s?.id)?s.id:null,at:o}}return e}function zu(n,t,e){let i=n.config[t];for(let s=0;s<10;s++){let r=(n.cursor[t]+s)%10,o=i[r];if(o!==null&&e(o))return{index:r,id:o}}}var Or=[];function dm(n){let t=[];function e(u,l,d=0,p=0,x=0,m=0){u.rotateZ(m).translate(d,p,x),We(u,l),t.push(u.index?u.toNonIndexed():u)}let i="#473c62",s="#e97a4e",r="#ffc363",o=n?Bs[n]:"#ffe3be",a=ve([[0,1.48],[.17,1.51],[.71,1.392],[1.12,1.216],[1.53,.991],[1.947,.668],[2.12,.324],[2.14,.002]],16);e(a,o),e(ve([[.02,1.51],[.13,1.544],[.42,1.497],[.51,1.452]],16),i),e(ve([[.43,1.5],[.527,1.47]],16),s),e(ve([[1.67,.92],[1.993,.68],[2.165,.328],[2.178,0]],16),"#e58159");for(let u=0;u<8;u++){let l=(u+.5)*Math.PI/4,d=new qn([[0,1.546],[.61,1.45],[1.19,1.21],[1.83,.78],[2.082,.282]].map(([p,x])=>new B(Math.sin(l)*x,p,Math.cos(l)*x)));e(new ic(d,11,.034,6,!1),i),e(Se(.189,.165,.18),r,Math.sin(l)*1.54,.109,Math.cos(l)*1.54)}for(let[u,l,d]of[[.679,1.226,s],[.58,1.353,i],[.491,1.475,"#655171"]])e(Se(u*2,1.095,.32,.11),d,0,.644,l),e(new rn(u,u,.32,28).rotateX(1.571),d,0,1.052,l);e(Se(.067,1.324,.054),r,0,.792,1.654),e(Se(1.045,.128,.563),i,0,.096,1.73);for(let u of[-1,1])e(mn(.17,.322,.326),i,u*1.246,1.084,.03),e(mn(.12,.241,.244),"#83f3e2",u*1.329,1.084,.03),e(Se(.129,.237,.095),r,.342*u,1.096,1.652);e(Se(.741,.099,.151),i,0,2.177,0),e(mn(.131,.131,.131),r,0,2.315,0);let c=new $t(ss(t),new Le({vertexColors:!0,roughness:.86}));c.castShadow=!0;let f=new Ae,h=new $t(Se(.926,1.472,.052,.026),new be({color:"#ffcd8a"}));return h.position.set(0,.896,1.699),f.add(c,Si(4.58,4.58,.51),h),f}function pm(n,t,e,i,s){var u,l;if(!n.camp&&!t.sit)return!1;n.camp||(n.camp=(Or[u=t.tent]??(Or[u]=dm(t.tent))).clone(),n.color=t.tent,e.add(n.camp),n.fold=0),n.color!==t.tent&&(n.color=t.tent,n.camp.children[0].geometry=(Or[l=t.tent]??(Or[l]=dm(t.tent))).children[0].geometry);let r=n.camp,o=n.mesh,a=n.fold=qt.clamp(n.fold+i*(t.sit?.765:-1.42),0,1),c=qt.smoothstep(a,.435,1),f=qt.smoothstep(a,0,.552);r.position.copy(n.group.position),r.position.x-=Math.sin(s)*1.41*(1-c),r.position.z-=Math.cos(s)*1.41*(1-c),r.rotation.y=s+.185,r.scale.setScalar(Math.max(.001,Math.sqrt(f))),r.scale.y=Math.max(.001,f);let h=qt.smoothstep(a,.28,.51)-qt.smoothstep(a,.81,1);return r.children[2].visible=h>.001,r.children[2].scale.x=h,o.position.set(Math.sin(s-t.yaw)*1.3,0,Math.cos(s-t.yaw)*1.3).multiplyScalar(Math.sin(c*Math.PI)),o.rotation.y=(s-t.yaw+Math.PI)%(Math.PI*2)*qt.smoothstep(a,.27,.53),o.scale.setScalar(1-.61*c),o.visible=c<.83,n.group.children[1].visible=c<.8,a||(r.removeFromParent(),n.camp=null),a>0}var jn={neutral:{name:"\u0E44\u0E23\u0E49\u0E18\u0E32\u0E15\u0E38",color:"#e0e6ff"},fire:{name:"\u0E44\u0E1F",color:"#ff5738"},water:{name:"\u0E19\u0E49\u0E33",color:"#25c4ff"},wind:{name:"\u0E25\u0E21",color:"#38e8a5"},earth:{name:"\u0E14\u0E34\u0E19",color:"#ffb338"},spirit:{name:"\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13",color:"#f082f5"},dark:{name:"\u0E21\u0E37\u0E14",color:"#8355ed"},holy:{name:"\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C",color:"#fff275"}},X2={wind:{water:2,earth:.5},water:{fire:2,wind:.5},fire:{earth:2,water:.5},earth:{wind:2,fire:.5},spirit:{holy:2,neutral:2,dark:0},holy:{spirit:2,dark:2,neutral:0},dark:{holy:2,neutral:2,spirit:0},neutral:{dark:2,spirit:2,holy:0}},Ii=(n,t)=>X2[n]?.[t]??1;function Vu(n,t,e){let i=Ii(t,e);return i===0?0:Math.max(1,Math.round(n*i))}var Hu=8,mm=38,q2=.55,Pi=.022,Y2=new Tt("#ffffff"),gm=new Tt("#ffd76a"),xm=Object.fromEntries(Object.entries(jn).map(([n,t])=>[n,new Tt(t.color)])),$2=`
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
`,Z2=`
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
`;function _m(n){let t=new cc;t.setIndex([0,1,2,0,2,3]),t.setAttribute("position",new zt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));function e(S,M){let T=new bs(new Float32Array(Hu*mm*M),M);return t.setAttribute(S,T.setUsage(Is)),T}let i=e("head",4),s=e("tail",3),r=e("spin",2),o=e("tint",3),a=new $t(t,new je({vertexShader:$2,fragmentShader:Z2,transparent:!0,depthWrite:!1,toneMapped:!1}));a.visible=a.frustumCulled=!1,a.renderOrder=2,n.add(a);let c=new Ge(2,2),f=Array.from({length:Hu},()=>{let S=new $t(c,new je({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{tint:{value:new Tt},progress:{value:0},radius:{value:1}},vertexShader:`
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
        }`}));return S.rotation.x=-Math.PI/2,S.visible=!1,n.add(S),S}),h=Pn(928),u=[],l=new B,d=new B,p=new B,x=new B(1,0,0);function m(S,M){let T=xm[S.element]??xm.neutral,v=S.elite?1.25:1,E=[T,T,Y2,S.elite?gm:T],C=[];for(let y=0;y<(S.elite?mm:22);y++){let w=h()*Math.PI*2,R=(18+h()*42)*v*Pi;C.push({dx:Math.cos(w)*R,dz:Math.sin(w)*R,up:(14+h()*34)*Pi,y:64*v*(.15+h()*.7)*Pi,x:(h()-.5)*16*v*Pi,size:(2.6+h()*3*v)*Pi,rotation:h()*Math.PI*2,speed:(h()-.5)*14,color:E[y%4],launch:.45+h()*.3,phase:h()*Math.PI*2,bend:(h()-.5)*90*Pi})}u.push({x:S.x,z:S.z,time:M,stars:C,flash:S.elite?gm:T,radius:(S.elite?70:44)*Pi}),u.length>Hu&&u.shift()}function g(S,M){let T=Math.sin(S*Math.PI);d.copy(p).lerp(l,S*S).addScaledVector(x,M*T),d.y+=T*28*Pi}function A(S,M,T,v,E){T&&(u.length=0);let C=0,y=0;u.length&&M.localToWorld(l.set(0,.62,0)),E&&x.setFromMatrixColumn(E.matrixWorld,0);for(let w=u.length-1;w>=0;w--){let R=u[w],D=S-R.time;if(D>=1.3){u.splice(w,1);continue}if(!(D<=0)){if(D>=.95){let _=f[y++],b=(D-.95)/.35;_.visible=!0;let P=_.material.uniforms;P.tint.value.copy(R.flash),P.progress.value=b,P.radius.value=R.radius/(R.radius+.07),_.position.set(v.x,(v.y??0)+.06,v.z),_.scale.setScalar(R.radius+.07)}for(let _ of R.stars){let b=(D-_.launch)/q2;if(b>=1)continue;let P=1-(1-Math.min(1,D/_.launch))**3;p.set(R.x+P*_.dx,_.y+P*_.up,R.z+P*_.dz).addScaledVector(x,_.x+Math.sin(D*7+_.phase)*5*Pi*P),b<0?(i.setXYZW(C,p.x,p.y,p.z,_.size),r.setXY(C,_.rotation+_.speed*D,Math.min(1,D*12))):(g(Math.max(0,b-.12),_.bend),s.setXYZ(C,d.x,d.y,d.z),g(b,_.bend),i.setXYZW(C,d.x,d.y,d.z,_.size*(1-b*.55)),r.setXY(C,0,-1)),o.setXYZ(C,_.color.r,_.color.g,_.color.b),C++}}}for(;y<f.length;y++)f[y].visible=!1;t.instanceCount=C,a.visible=C>0,C&&(i.needsUpdate=s.needsUpdate=r.needsUpdate=o.needsUpdate=!0)}return{emit:m,update:A}}var vm=208;function ym(n){let t=new Ss(new on(1),new be({toneMapped:!1}),vm);t.instanceMatrix.setUsage(Is),t.frustumCulled=!1,n.add(t);let e=_m(n),i=new Me,s=new Tt,r=Pn(376),o=Array.from({length:121},()=>({x:-37+r()*74,t:r()*7,z:(r()-.5)*2.13})),a=[];function c(l,d){if(l.kind==="defeat")return e.emit(l,d);let p={level:16768097,heal:8912820,pulse:8844799,damage:16763755,hurt:16744804,loot:9694463}[l.kind];p&&(a.push({...l,color:p,time:d}),a.length>5&&a.shift())}let f=0;function h(l,d,p,x,m,g,A,S){f>=vm||(i.position.set(l,d,p),i.scale.set(x,m,g),i.rotation.set(0,0,A),i.updateMatrix(),t.setMatrixAt(f,i.matrix),t.setColorAt(f++,s.setHex(S)))}function u(l,d,p,x,m=d,g){f=0,e.update(l,x,d.area,m,g);for(let A of o){let S=(A.x+37+l*.257)%74-37,M=we(S)+A.z;if(In.some(v=>Math.abs(S-v)<1.63)||Math.abs(d.x-S)>15||Math.abs(d.z-M)>14)continue;let T=Math.sin(l*1.91+A.t)**6;h(S,.024,M,.209*T,.013,.039,0,13631481)}for(let A of p)if(!(A.time||Math.abs(d.x-A.x)>12||Math.abs(d.z-A.z)>13))for(let S=0;S<5;S++){let M=l+S*2.72,T=(l*.44+S*.21)%1,v=.607+.121*Math.cos(M),E=.038*Math.sin(T*Math.PI);h(A.x+Math.cos(M)*v,.282+1.57*T,A.z+Math.sin(M)*v,E,E*1.91,E,.22,14941695)}for(let A=a.length-1;A>=0;A--){let S=a[A],M=S.kind==="damage"||S.kind==="hurt",T=(l-S.time)/(M?.348:.85);if(T>=1){a.splice(A,1);continue}let v=M?.75*Math.sqrt(T):S.kind==="pulse"?T*4.1:.856;for(let E=0;E<16;E++){let C=E*Math.PI/8+T*(M?.13:1.8),y=M?.97+Math.sin(C)*v:E%5*.141+T*2.5,w=(1-T)*(M?.088:.06);h(S.x+Math.cos(C)*v,y,S.z+(M?(E%5-2)*.206:Math.sin(C)*v),w,w*(M?2.45:1.85),w,M?C+Math.PI/2:.29,E%3?S.color:16774600)}}t.count=f,f&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}return{emit:c,update:u}}var Nc=qt.lerp,Gu=new B,Mm=()=>{let n=new _r(-1,1,1,-1,.1,88);return n.position.set(0,0,26),n.lookAt(0,0,0),n};function Fc(n,t,e,i,s,r,o=27){let a=o*Math.cos(r);n.position.set(t+a*Math.sin(s),e+o*Math.sin(r),i+a*Math.cos(s)),n.lookAt(t,e,i),n.updateMatrixWorld()}function Oc(n,t,e,i){n.left=-(n.right=i*t/e*.5),n.bottom=-(n.top=i*.5),n.updateProjectionMatrix()}function Br(n,t,e,i=.84,s=Math.PI*2){let r=new $t(new bi(n-t,n,64,1,0,s),new be({color:e,side:Ve,transparent:!0,opacity:i,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r}function bm(n){let t=matchMedia("(pointer: coarse)").matches||innerWidth<720,e=new Xa({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"}),i=new vo,s=Mm();i.background=new Tt("#747da3"),i.fog=new qa(8618153,28.7,49);let r=Mu(i,!0);e.shadowMap.type=au,e.shadowMap.enabled=!t;let o=new Ae;i.add(o);let a=gp(o,t),c=Jp(i,r),f=new Ae;f.add(Br(1,.064,16739412,1),Br(.91,.032,16773031,1));for(let tt=0;tt<4;tt++){let j=Br(1.12,.105,16768629,1,.44);j.rotation.z=tt*Math.PI/2-.22,f.add(j)}i.add(f);let h=new Map,u=[],l=[],d=Br(.48,.072,16777215),p=Br(.87,.027,16776693),x=jp(),m=Si(.947,.619),g=Br(1,.063,5760767),A=[],S=Pn(73);for(let tt=0;tt<668;tt++)A.push(S()*76-38,.23+S()*2.12,S()*86-56);let M=new re;M.setAttribute("position",new zt(A,3));let T=new yr(M,new ws({color:10420213,size:.049,transparent:!0,opacity:.83,depthWrite:!1}));i.add(T,p,x,m,d,g),g.visible=d.visible=!1;let v=new lc,E=new Hn(new B(0,1,0),0),C=new vo,y=Mm(),w=Si(3.74,1.74,.34),R=ym(i);C.add(w),Mu(C);let D={weather:!0,quality:t?"low":"high",zoomPercent:100,get zoom(){return op(this.zoomPercent)},yaw:0,studio:!1,angle:0,pose:"idle",elevation:0},_=0,b=0,P=0,N=-20,O=-20,k,Z,ct,W=1.27,at=.06,V=0;function z(){b=innerWidth,P=innerHeight;let tt=D.quality==="low"?Math.min(1.34,devicePixelRatio):Math.min(1.85,devicePixelRatio);e.setPixelRatio(Math.min(tt,Math.sqrt(32e5/(b*P)))),e.setSize(b,P,!1),e.shadowMap.enabled=D.quality==="high"}z(),window.addEventListener("resize",z);function F(tt,j,ot=0){let At=Gu.set(tt,ot,j).project(s);return{x:b*(1+At.x)/2,y:P*(1-At.y)/2}}function $(tt,j){return v.setFromCamera({x:2*tt/b-1,y:1-2*j/P},s),v.ray.intersectPlane(E,new B)}function K(tt){d.position.set(tt.x,.143,tt.z),N=_}function st(tt){R.emit(tt,_),(tt.kind==="pulse"||tt.kind==="heal"||tt.kind==="level")&&(g.position.set(tt.x,.137,tt.z),g.material.color.set(tt.kind==="pulse"?7003903:tt.kind==="heal"?8519596:16768597),O=_)}let lt=tt=>[tt.suit,tt.skin,tt.hairId,tt.haircut,tt.faceId,...tt.gear].join(":");function gt(tt,j){if(Z===lt(tt))return;Z=lt(tt),k?.dispose(),k=Uu({...tt,studio:!0}),C.add(k.group),w.visible=!1,k.group.rotation.y=.257;let ot=Math.min(220,Math.floor(Math.min(b,P)*e.getPixelRatio()));e.setViewport(0,0,ot/e.getPixelRatio(),ot/e.getPixelRatio()),Oc(y,1,1,1.73),Fc(y,0,4.641,0,0,.048),e.render(C,y),j.getContext("2d").drawImage(n,0,n.height-ot,ot,ot,0,0,j.width,j.height),e.setViewport(0,0,b,P),w.visible=!0}function Pt(tt,j,ot){let At=j.width,pt=j.height,U=Math.min(1,n.width/At,n.height/pt),I=e.getPixelRatio();e.setViewport(0,0,At*U/I,pt*U/I);let Y=ot?.close;Oc(y,At,pt,Y?2.48:ot?6.1:Math.max(6.41,3.86*pt/At)),Fc(y,0,Y?4.41:2.65,0,0,ot?.12:D.elevation||.065),k.group.rotation.y=ot?.angle??D.angle,Ic(k,D.pose,_,tt,_*.98%1),e.render(C,y);let nt=j.getContext("2d");nt.clearRect(0,0,At,pt),nt.drawImage(n,0,n.height-pt*U,At*U,pt*U,0,0,At,pt),e.setViewport(0,0,b,P)}function Ct(tt,j,ot,At,pt){_+=j,gt(tt,ot),Pt(j,At,pt)}function Dt(){let{mesh:tt,bones:j,group:ot}=k,At=tt.geometry,pt=At.userData.modules;for(let U of ae){let I=Ye(U),Y=document.querySelector('[data-hand="'+I+'"]');if(!Y||Y.dataset.outfit===Z)continue;let nt=pt["Jacket_Sleeve_"+I][0],ut=(pt["Glove_"+I]??pt["Hand_"+I]).at(-1),rt=new Map,It=(bt,Gt,Wt,ee)=>{let G=j[bt].rotation;rt.set(G,G.clone()),G.set(Gt,Wt,ee,"ZXY")},yt=ot.rotation.y;ot.rotation.y=0,It("hip",0,0,0),It("chest",0,0,0),It("arm"+U,.26,-U*.28,U*2.74),It("elbow"+U,0,0,0),It("hand"+U,.16,-U*.11,U*.12),It("grip"+U,0,0,-U*1.12);for(let bt of Ns)It(bt+"_"+I+"_Tip",0,0,-U*.61);It("Thumb_"+I,-.05,0,-U*.09);let Et=j["hand"+U].getWorldPosition(Gu),Zt=Y.width,dt=Y.height,J=e.getPixelRatio(),ft=Math.min(1,n.width/Zt,n.height/dt);e.setViewport(0,0,Zt*ft/J,dt*ft/J),Oc(y,Zt,dt,1.56),Fc(y,Et.x-U*.244,Et.y-.36,Et.z,0,0),At.setDrawRange(nt.start,ut.start+ut.count-nt.start),w.visible=!1,e.render(C,y);let Ut=Y.getContext("2d");Ut.clearRect(0,0,Zt,dt),Ut.drawImage(n,0,n.height-dt*ft,Zt*ft,dt*ft,0,0,Zt,dt),Y.dataset.outfit=Z,At.setDrawRange(0,1/0),w.visible=!0,ot.rotation.y=yt;for(let[bt,Gt]of rt)bt.copy(Gt);e.setViewport(0,0,b,P)}}function H(tt,j,ot,At,pt){let U=tt.players.find(J=>J.id===j);if(!U)return;_+=ot,c(U,tt.sky,_,ot,D),o.visible=T.visible=!U.area,gt(U,At),D.studio&&pt&&Pt(ot,pt),document.querySelector(".tablet[open]")&&Dt(),(!h.has(j)||ct!==j)&&(ct=j,W=U.x+1.28,at=U.z-.11);for(let[J,ft]of h)tt.players.some(Ut=>Ut.id===J)||(ft.dispose(),h.delete(J));let I=1-Math.exp(-ot*20);for(let J of tt.players){let ft=h.get(J.id),Ut=Vt(U,J),bt=D.quality==="low"?2:j===J.id?0:Ut<(ft?.lod===1?10:8)?1:2,Gt=!!J.tablet&&J.pose==="idle"&&!J.dead,Wt=J.pose==="gather"&&J.gear.some(Ht=>Ht===14||Ht===15),ee=lt(J)+":"+bt+":"+Gt+":"+Wt;(!ft||ft.style!==ee)&&(ft?.dispose(),ft=Uu({...J,gear:Wt?J.gear.filter(Ht=>Ht!==14&&Ht!==15):J.gear,lod:bt,holding:Gt}),ft.mode==="scan"&&!Gt&&(ft.reader=lm(ft,i)),ft.lod=bt,ft.style=ee,ft.tilt=.24,ft.group.scale.setScalar(.515),ft.group.rotation.y=J.yaw,ft.group.position.set(J.x,0,J.z),ft.group.add(Si(3.36,1.85,.44)),h.set(J.id,ft),i.add(ft.group));let G=ft.group;if(G.visible=J.id===j||Ut<Math.max(18,24/D.zoom),!G.visible)continue;let St=J.yaw-G.rotation.y;G.rotation.y+=Math.atan2(Math.sin(St),Math.cos(St))*I;let it=Vt(J,G.position)>2.6;G.position.x=Nc(G.position.x,J.x,it?1:I),G.position.z=Nc(G.position.z,J.z,it?1:I),G.position.y=Math.abs(J.z-we(J.x))<2.37&&In.some(Ht=>Math.abs(J.x-Ht)<1.55)?.11:0;let ht=pm(ft,J,i,ot,V),vt=J.dead?"death":J.hit>0&&J.pose!=="attack"&&J.pose!=="gather"?"hit":ht?ft.fold>.32?"walk":"cast":Gt?"tablet":J.pose;ft.punchStep=J.punchStep,ft.reader&&(ft.reader.device.visible=vt!=="gather");let Mt=J.time?1-J.action/J.time:0;(vt==="gather"||vt==="attack"&&(Dn[ft.mode]||ft.punchStep!=null))&&J.time?(ft.remaining!==J.action&&(ft.remaining=J.action,ft.sampleTime=_),Mt=Math.min(1,Mt+Math.min(.05,_-ft.sampleTime)/J.time)):ft.remaining=null,Ic(ft,vt,vt==="walk"||vt==="run"?_*1.3:_,ot,ht?ft.fold*2:J.dead?Math.min(1,(3-J.dead)*1.34):Mt),ft.reader?ft.readerProgress=vt==="attack"?Mt:0:Rp(ft,vt,Mt),ft.mesh.material.color.setRGB(1,J.hit>0?.48:1,J.hit>0?.41:1)}let Y=h.get(j).group,{x:nt,y:ut,z:rt}=Y.position,It=Math.max(8.68,Math.min(10.58,16.4*P/b),b/P<.74?11.6:10.18)/D.zoom;Oc(s,b,P,It);let yt=Math.max(0,It-24);i.fog.near=28.7+yt,i.fog.far=49+yt+Math.max(0,It-11);let Et=Math.max(19,Math.hypot(s.right,s.top*1.94)+4),Zt=D.yaw-V;V+=Math.atan2(Math.sin(Zt),Math.cos(Zt))*(1-Math.exp(-ot*9)),Fc(s,nt,1.127,rt,V,.543,27+yt),U.area||a(nt,rt,V,s.right,s.top),f.visible=!1,r.position.set(nt-8,14,rt+7),r.target.position.set(nt,0,rt),p.position.set(nt,ut+.015,rt),p.visible=!U.dead,p.scale.setScalar(1+.042*Math.sin(_*2.53));let dt=Math.hypot(W-nt,at-rt)>8?1:1-Math.exp(-ot*4);W=Nc(W,nt+1.339*Math.cos(V),dt),at=Nc(at,rt-.089-1.339*Math.sin(V),dt),x.position.set(W,1.474+.097*Math.sin(_*2.43),at),x.rotation.set(.02,V-.349+.17*Math.sin(_*1.51),.095*Math.cos(_*2.43)),m.position.set(W,ut+.017,at),g.visible=_-O<.68,g.scale.setScalar(.83+(_-O)*5.77),g.material.opacity=Ar(1-(_-O)*1.5,0,1),d.visible=_-N<1,d.material.opacity=Ar(1-(_-N),0,1),d.scale.setScalar(1+Math.sin((_-N)*9)*.218),T.position.set(Math.sin(_*.65)*.38,Math.cos(_*.83)*.33,0);for(let J of tt.enemies){if(Vt(U,J)>Et+2&&!u[J.id])continue;u[J.id]||(u[J.id]=tm(J.species,J.elite),i.add(u[J.id].group),u[J.id].group.position.set(J.x,0,J.z));let ft=u[J.id],{group:Ut}=ft,bt=Ut.visible;if(Ut.visible=!U.area&&(J.hp>0||J.dead>J.respawn-.45)&&Vt(U,J)<Et,!Ut.visible)continue;let Gt=Vt(Ut.position,J);Ut.position.lerp(Gu.set(J.x,0,J.z),!bt||Gt>3?1:I),Qp(ft,J,ot,_,Gt*I),J.hp&&J.id===U.selected&&(f.visible=!0,f.position.copy(Ut.position),f.position.y=.068,f.scale.setScalar((J.elite?1.3:1)*(1+.04*Math.sin(_*5))),f.rotation.y=_*.8)}for(let J of tt.players){let ft=h.get(J.id);ft.reader?.update(ft.readerProgress,u[J.beam??J.aim],s,J.beam!=null)}for(let J of tt.nodes){if(!l[J.id]){let ft=l[J.id]=em();i.add(ft),ft.position.set(J.x,0,J.z)}l[J.id].visible=!U.area&&J.time<=0&&Vt(U,J)<Et,l[J.id].material.emissive.setScalar(.056+.039*Math.sin(_*3+J.id))}R.update(_,U,tt.nodes,h.get(j).bones.chest,Y.position,s),e.render(i,s)}function _t(tt,j,ot){let At=h.get(tt)?.camp;return At?(v.setFromCamera({x:2*j/b-1,y:1-2*ot/P},s),!!v.intersectObject(At.children[0]).length):!1}return{onTent:_t,draw:H,dress:Ct,options:D,resize:z,place:F,unproject:$,markerAt:K,effect:st,actors:h,renderer:e}}var J2=["#ffe9d6","#ffc639","#ff686e","#ff953d","#c3ea36","#4ce1be","#66bcff","#b687fa","#de6df0","#ff8fcb"],K2=0;function Sm(n,t){let e=t.text.replace(/^[−-]/,"");if(!/^\d+$/.test(e))return;let i=t.overload?"overload":t.critical?"critical":"",s=t.kind==="hurt"||!!i;n.classList.add("clayHit"),n.setAttribute("aria-label",(i==="overload"?"\u0E42\u0E2D\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E42\u0E2B\u0E25\u0E14! ":i?"\u0E04\u0E23\u0E34\u0E15\u0E34\u0E04\u0E2D\u0E25! ":"")+t.text);let r=document.createElement("span");r.className="clayDigits",t.hand!=null&&(r.style.translate=t.hand?"calc(55% + .35em) .15em":"calc(-55% - .35em) -.15em"),r.setAttribute("aria-hidden","true");let o=new Map,a=e.length>1?++K2:0;for(let[c,f]of[...e].entries()){let h=document.createElement("span"),u=o.get(f)||0;if(o.set(f,u+1),h.style.setProperty("--x",-.75*Number(f)+"em"),a){let l=.052+.065*((a*.618034+c*.381966+c*c*.073)%1);h.style.top=((a+c)%2?-l:l).toFixed(4)+"em"}h.style.setProperty("--delay",c*Math.min(48,300/e.length)+"ms"),h.style.setProperty("--clay",s?"#ff972b":J2[f]),u&&!s&&(h.style.filter="hue-rotate("+u*137+"deg) saturate(1.15) brightness(1.34)"),r.append(h)}if(s&&r.classList.add("warm"),i){let c=document.createElement("span");c.className="clayBadge "+i,r.append(c),r.classList.add(i)}n.replaceChildren(r)}var j2={dice:'<g transform="rotate(-13 16 16)"><rect x="4" y="4" width="24" height="24" rx="6"/><path stroke-width="4" d="M10.5 10.5h.1m10.9 0h.1M16 16h.1m-5.6 5.5h.1m10.9 0h.1"/></g>',inspect:'<circle cx="13" cy="13" r="9"/><path d="m20 20 8 8M9 13h8m-4-4v8"/>',auto:`<path class="play" fill="currentColor" d="M10 6 26 16 10 26Z"/>
    <g class="pause">
      <circle cx="16" cy="16" r="14" opacity=".22"/>
      <circle class="spinner" cx="16" cy="16" r="14" stroke-dasharray="56 32"/>
      <path stroke-width="4.5" d="M12 10.5v11m8-11v11"/>
    </g>`,back:'<path d="m20 7-9 9 9 9"/>',rotate:'<path d="M5 15a11 11 0 1 1 3 9M4 6v10h10"/>',heart:'<path fill="white" stroke="none" d="M16 28 4 17C-5 6 10-2 16 8 22-2 37 6 28 17Z"/>',next:'<path d="m12 7 9 9-9 9"/>',close:'<path d="m8 8 16 16M8 24 24 8"/>',bag:'<path d="M12 7V5q0-3 4-3t4 3v2M5 17H3v8q0 2 4 2m20-10h2v8q0 2-4 2"/><rect fill="#f5b76a" x="6" y="7" width="20" height="22" rx="6"/><path fill="#ffe8ad" d="M10 26v-6q0-2 3-2h6q3 0 3 2v6z"/><path d="M13 13h6"/>',skills:'<path fill="#9c93ee" d="m14 3 3.4 9.6L27 16l-9.6 3.4L14 29l-3.4-9.6L1 16l9.6-3.4Z"/><path d="M25 2v7m-3.5-3.5h7M25 23v6m-3-3h6"/>',sit:'<path fill="#efac6e" d="M2 26 13 6l8 20Z"/><path fill="#fff0cd" d="M13 6h8l9 20h-9z"/><path fill="#66496a" d="M8 26l5-12 3 12Z"/>',blade:'<path fill="#b9f7fa" d="M9 20 23 4l6-1-1 7-15 14Z"/><path d="M6 17l10 10M4 28l7-7"/>',stand:'<circle cx="16" cy="5" r="3"/><path d="M16 9v10L11 29M16 19l5 10M8 17l8-6 8 6"/>',chat:'<path d="M28 16c0 7-6 11-12 11q-3 0-5-1l-7 2 2-6q-3-3-3-7C3 0 28 0 28 16Z" fill="#a6dbed"/><path d="M10 16h.2m5.6 0h.2m5.6 0h.2" stroke-width="3.5"/>',audio:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="M21 11q5 5 0 10m4-14q9 9 0 18"/>',mute:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="m22 13 7 7m0-7-7 7"/>',settings:'<path d="m13 3 6 0 1 3 3 2 3-.5 3 5-2.5 3v2l2.5 3-3 5-3-.5-3 1.5-1 3h-6l-1-3L9 25l-3 .5-3-5 2.5-3v-3L3 12l3-5 3 .5L12 6Z"/><circle cx="16" cy="16" r="4.5"/>',crystal:'<g stroke="#264c72" stroke-width="1.4"><path fill="#a495f2" d="m3 14 2-4 6 3 5 15-10-4Z"/><path fill="#55bde6" d="M8 10 18 2l6 7-6 20-7-2Z"/><path stroke="none" fill="#c9fcff" d="m10 10 7-6-2 9-3 11Z"/><path stroke="none" fill="#89f5fc" d="m17 13 5-4-4-5Z"/><path fill="#81e9e4" d="m19 19 9-5 1 8-11 7Z"/></g><path stroke="white" stroke-width="1.5" d="M5 3v5M2.5 5.5h5M27 6v4m-2-2h4"/>',heal:'<path d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8Z" stroke="white" fill="white"/><path stroke="#c2ffe0" d="M25 3v4m-2-2h4M5 25v3m-1.5-1.5h3"/>',pulse:'<path d="m16 3 3 9 9 4-9 3-3 10-3-10-9-3 9-4Z" stroke="white" fill="white"/><path stroke="#c4faff" stroke-width="2" d="M4 11a13 13 0 0 1 7-7m10 0a13 13 0 0 1 7 7m0 10a13 13 0 0 1-7 7m-10 0a13 13 0 0 1-7-7"/>',fist:'<g transform="rotate(28 16 16)" stroke="#b74738" stroke-width="1.26" fill="#fff7e8"><path d="M7 19V9q0-3 4-2 1-4 5-2 4-3 6 1 4-1 4 3v9l-4 5v4H10v-4Z"/><path d="M11.2 7v5m5-7v7m5.3-6v7M10 23q-5-3-5-9 0-2 2-2h8q2 0 2 2 0 3-6 3 3 2 3 4"/><path fill="#ffe798" d="M9 23h14v5H9z"/></g><path d="m6 6 2 3M3 12l3 1M11 3v2" stroke="#ffe196" stroke-width="2"/>'};function Ce(n){return'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+j2[n]+"</svg>"}function wm(){document.querySelectorAll("[data-icon]").forEach(n=>n.insertAdjacentHTML("afterbegin",Ce(n.dataset.icon)))}var Q2=["tent","menu","bag","settings","character","skills","quest","party","guild","sun","moon","wind","clear","rain","snow","palette"];function kr(n){let t=Q2.indexOf(n);return`<span aria-hidden="true" class="hudIcon" style="background-position:${t%4*100/3}% ${Math.floor(t/4)*100/3}%"></span>`}var Bc=30,zr=45,tM=1.05,Wu=(n,t)=>Vt(n,t)<=tM&&Tr(n,t);function eM(n,t,e){if(t===1)return{x:n.x,z:n.z};let i=e.length*Math.PI*2/t;for(let s of[.85,1.25,.44,.18])for(let r=0;r<24;r++){let o=i+Math.PI/12*r,a={x:n.x+Math.cos(o)*s,z:n.z+Math.sin(o)*s};if(Qe(a.x,a.z)&&Tr(n,a)&&e.every(c=>Vt(c,a)>s*.66))return a}return{x:n.x,z:n.z}}function Tm(n,t){let e=new Map,i=0,s=0,r=u=>Math.max(s-u.born,(t()-u.stamp)/1e3);function o(u,l){let d=[];for(let A of n.drops)if(A.monster===u.type){let S=A.chance*fm(n.monsters[u.type],l)/100,M=Math.floor(S)+ +(Math.random()<S%1);for(let T=0;T<M;T++)d.push(A.item)}if(!d.length)return;let p=null,x=0;for(let[A,S]of u.contributors)S>x&&(p=A,x=S);let m=t(),g=[];for(let A of d){let S=++i,M=eM(u,d.length,g);g.push(M),e.set(S,{id:S,...M,items:[{item:A,count:1}],owner:p,born:s,stamp:m})}}function a(u){s+=u;for(let l of e.values())r(l)>=zr-1e-8&&e.delete(l.id)}function c(u,l){if(!u||l.area||l.dead)return!1;let d=r(u);return d<zr-1e-8&&(u.owner===l.id||d>=Bc-1e-8)}function f(u,l=0){let d=8,p=null;for(let x of e.values()){let m=Vt(u,x);m<=d&&r(x)>=l&&c(x,u)&&(d=m,p=x)}return p}function h(){let u=[];for(let l of e.values()){let d=Math.ceil(zr-r(l)-1e-8);d>0&&u.push({id:l.id,x:l.x,z:l.z,items:l.items,seconds:d,owner:d>zr-Bc?l.owner:null})}return u}return{piles:e,drop:o,step:a,available:c,nearest:f,snapshot:h}}var Vr=n=>60+(n-1)*36,Fn=n=>100+(n-1)*12,LS=Lt.skills.map(n=>n.cooldown),DS=Lt.monsters.map(n=>n.name),US=Lt.skills.map(n=>n.name);var Am=(n,t,e=1/0)=>t.reduce((i,s)=>s.hp>0&&Vt(n,s)<(i?Vt(n,i):e)?s:i,null),ks=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z),Wo=(n,t)=>n+Math.random()*(t-n),Em={suit:4,skin:4,hairId:3,haircut:Lr.length,faceId:Dr.length},Cm=Object.keys(Em),Xo=n=>typeof n=="string"&&/^[\p{L}\p{M}0-9_]{2,14}$/u.test(n),Xu={skillLevel:1,skillExp:0,tent:0,worldUntil:0,party:"",guild:"",config:null,stock:null,vault:null,offlineSince:0,scandium:0,yttrium:0,name:"REO",job:0,haircut:0,faceId:0,issued:!1,lv:1,xp:0,sp:0,stone:0,research:0,ranks:[1,1,1],suit:0,skin:0,hairId:0,gear:Tc,owned:Array.from({length:11},(n,t)=>t),kills:0,cores:0,cleared:[0,0,0]};function Rm(n={}){let t={...Xu,...n},e={name:t.name==="PHOENIX"?"REO":t.name,gear:[...t.gear]};for(let i of Cm)e[i]=t[i];return e}function nM(n){let{scandium:t,yttrium:e,path:i,dir:s,task:r,auto:o,contrib:a,pendingHit:c,moveTTL:f,cursor:h,retaliate:u,offlineSince:l,chatAt:d,searchAt:p,planAt:x,picking:m,comboUntil:g,...A}=n;return c?.mode==="scan"&&(A.aim=c.id),A}function qu(n){let t={};for(let e of Object.keys(Xu))t[e]=n[e];return t}function Yu(n=Lt,t=Date.now,e=!1){let i=ku(t()),s=0,r=new Map,o=Tm(n,t),a=n.nests??bu,c=(n.deposits??yc).map(([_,b,P=12],N)=>({x:_,z:b,id:N,item:P,duration:xp[P]??2,time:0})),f=[];for(let[_,b]of a.entries()){let[,,P,N]=b,O=P*2+N,k=n.monsters[O],Z=k.hp,{x:ct,z:W}=Su(b,k.zone,f,c);f.push({id:_,x:ct,z:W,max:Z,hp:Z,type:O,species:P,elite:N,element:k.element,level:k.level,respawn:k.respawn,homeX:ct,homeZ:W,yaw:Wo(-1,1),cool:1,dead:0,hit:0,contributors:new Map,target:null,roam:null,pause:Wo(.3,3),walking:!1})}let h=[];function u(_,b={}){let P={...Xu,ranks:[1,1,1],...b,id:_,x:0,z:0,yaw:.22,cd:n.skills.map(()=>0),itemCD:{},area:0,ward:0,boost:0,wardTime:0,boostTime:0,running:!1,selected:null,cursor:{active:0,buff:0,item:0},retaliate:null,searchAt:0,planAt:0,pose:"idle",sit:!1,action:0,hit:0,dead:0,path:[],dir:null,task:null,mining:null,auto:null,moveTTL:0,walk:0,time:0};return P.name==="PHOENIX"&&(P.name="REO"),P.owned=[...new Set(P.owned.filter(N=>Number.isInteger(N)&&n.items[N]?.slot))],P.gear=[...new Set(P.gear.filter(N=>P.owned.includes(N)&&ji(N,P.job)))],P.cleared=[...P.cleared],P.ranks=n.skills.map(N=>P.ranks[N.id]??1),P.config=Ho(P.config??{},n),P.stock={17:5,18:5,19:2,...P.stock},P.vault={...P.vault},P.energy=Nn(P.lv),P.hp=Fn(P.lv),r.set(_,P),P}function l(_,b,P="info",N=_.x,O=_.z,k){h.push({id:_.id,text:b,kind:P,x:N,z:O,hand:k,...["damage","pulse"].includes(P)?{area:_.area}:{privateTo:_.id}})}function d(_,b){_.xp+=b,l(_,"+"+b+" XP","xp");let P=Math.ceil(b/2);for(_.skillExp+=P,l(_,"+"+P+" Skill EXP","skillxp");_.skillExp>=Fs(_.skillLevel);)_.skillExp-=Fs(_.skillLevel),_.skillLevel++,_.sp++,l(_,"Skill Lv. "+_.skillLevel+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25","level");for(;_.xp>=Vr(_.lv);)_.xp-=Vr(_.lv),_.lv++,_.energy=Nn(_.lv),_.sp++,_.hp=Fn(_.lv),l(_,"\u0E40\u0E25\u0E40\u0E27\u0E25 "+_.lv+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25","level")}function p(_){_.pose==="gather"&&(_.mining=null,_.picking=null,_.action=0,_.pose="idle"),_.dir=null,_.path=[],_.task=_.auto=null,_.sit=!1}function x(_,b,P){_.pose=b,_.action=_.time=P,_.sit=!1}function m(_,b,P,N=_.config.storage){N?_.vault[b]=(_.vault[b]??0)+P:b===13?_.cores+=P:b===12?_.stone+=P:_.stock[b]=(_.stock[b]??0)+P,l(_,n.items[b].name+" +"+P+(N?"  \u2192 \u0E04\u0E25\u0E31\u0E07":""),"loot")}function g(_,b,P,N,O){if(!b.hp)return;let k=Vu(P,N,b.element),Z=O===0?Math.ceil(k/2):O===1?Math.floor(k/2):k;if(!Z){l(_,"\u0E44\u0E23\u0E49\u0E1C\u0E25","immune",b.x,b.z);return}if(b.contributors.set(_.id,(b.contributors.get(_.id)??0)+Math.min(Z,b.hp)),b.hp=Math.max(0,b.hp-Z),b.hit=.24,b.target=_.id,l(_,"\u2212"+Z,"damage",b.x,b.z,O),b.hp===0){let ct=n.monsters[b.type];b.dead=ct.respawn,o.drop(b,i);for(let W of b.contributors.keys()){let at=r.get(W);at&&!at.dead&&Vt(at,b)<12&&(e||h.push({kind:"defeat",id:at.id,privateTo:at.id,x:b.x,z:b.z,element:b.element,elite:b.elite}),d(at,ct.xp),at.kills++)}b.contributors.clear()}}function A(_,b,P){_.task=b,_.path=Po(_,P),_.planAt=s+.35,_.dir=null,_.sit=!1}function S(_,b){if(!b||_.dead)return;let{cmd:P,id:N}=b;if(P==="pickup"){let O=o.piles.get(N);if(!o.available(O,_)){p(_),_.running||l(_,O?"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E22\u0E31\u0E07\u0E2A\u0E07\u0E27\u0E19\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E17\u0E33\u0E14\u0E32\u0E40\u0E21\u0E08\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14":"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E16\u0E39\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32\u0E41\u0E25\u0E49\u0E27");return}if(!Wu(_,O)){(_.task?.cmd!=="pickup"||_.task.id!==N||!_.path.length)&&A(_,b,O);return}p(_),_.yaw=ks(_,O),_.picking=N,x(_,"gather",.62)}else if(P==="collect"){let O=c[N];if(!O||O.time){_.task=null;return}if(Vt(_,O)>1.8)return A(_,b,O);p(_),_.mining=N,_.yaw=ks(_,O),x(_,"gather",O.duration)}else if(P==="lab"){if(Vt(_,ue)>2.12)return A(_,b,ue);p(_);let O=n.quests[0];if(_.stone<O.goal)return l(_,"\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A "+O.goal+" \u0E01\u0E49\u0E2D\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22");_.stone-=O.goal,_.cleared[0]++,_.research++,x(_,"cast",.8),d(_,O.xp),l(_,"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08  \u2022  +"+O.xp+" XP","loot")}else if(P==="attack"){let O=b.skill??0,k=f[N];if(!k?.hp||_.area){p(_),_.selected=null;return}_.selected=k.id;let Z=Ir(_),ct=O===1?4.2:O===5?5:Eu(Z);if(Vt(_,k)>ct||$n(_)||Zn(_)!==Zn(k)){!_.path.length||s>=_.planAt&&Vt(_.path.at(-1),k)>.85?A(_,b,k):_.task=b;return}if(_.path=[],_.dir=null,_.task=b,!M(_,O)||_.action>0)return;p(_),_.yaw=ks(_,k),T(_,O);let W=Ei(_,O,n),at=Qi(_,O,n);if(O)if(x(_,"cast",.62),l(_,"","pulse"),O===1)for(let V of f)_.running&&!E(_,V)||Vt(_,V)<4.4&&Zn(_)===Zn(V)&&g(_,V,at,W);else g(_,k,at,W);else{let V=Z==="punch"&&!_.job;x(_,"attack",V?.6:.495),V?(_.punchStep=s<_.comboUntil&&_.punchStep===0?1:0,_.comboUntil=s+1.25,_.pendingHit={id:k.id,mode:Z,damage:at,element:W,hand:0}):Dn[Z]?_.pendingHit={id:k.id,mode:Z,damage:at,element:W}:g(_,k,at,W),k.hp&&!_.running&&Ii(W,k.element)&&(_.auto=k.id)}}}function M(_,b){return _.cd[b]<=.01&&_.energy>=n.skills[b].cost}function T(_,b){_.cd[b]=n.skills[b].cooldown,_.energy-=n.skills[b].cost}function v(_,b,P=!1){if(_.action>0||(P?!Os.includes(b)||!_.stock[b]||_.itemCD[b]>0:![2,3,4].includes(b)||!M(_,b)))return!1;let N=P?n.items[b].value:Qi(_,b,n);if(b===2||b===17){if(_.hp>=Fn(_.lv))return!1;let O=Math.min(Fn(_.lv)-_.hp,N);_.hp+=O,l(_,"+"+Math.ceil(O),"heal")}else if(b===3||b===18){if(_.energy>=Nn(_.lv))return!1;let O=Math.min(Nn(_.lv)-_.energy,N);_.energy+=O,l(_,"+"+Math.ceil(O)+" SP","heal")}else if(b===4){if(_.wardTime>0)return!1;_.ward=N,_.wardTime=30}else{if(_.boostTime>0)return!1;_.boost=N,_.boostTime=60}return P?(_.stock[b]--,_.itemCD[b]=n.items[b].cooldown):(T(_,b),x(_,"cast",.57)),!0}function E(_,b){return _.config.all||_.config.targets.includes(b.type)||_.config.counter&&b.id===_.retaliate&&b.target===_.id}function C(_){let b=_.config;for(let W of Vo){let{id:at,at:V}=b.recovery[W],z=W.startsWith("hp")?_.hp/Fn(_.lv):_.energy/Nn(_.lv);if(at!==null&&z*100<=V&&v(_,at,W.endsWith("Item")))return}if(b.pickup){if(_.task?.cmd==="pickup"){if(o.available(o.piles.get(_.task.id),_))return S(_,_.task);p(_)}let W=o.nearest(_,.45);if(W)return S(_,{cmd:"pickup",id:W.id})}let P=Ei(_,0,n),N=(W,at)=>Ii(n.skills[at].element??P,W.element)>0,O=W=>W?.hp&&E(_,W)&&(b.mode!==1&&N(W,0)||b.mode!==0&&b.active.some(at=>at!==null&&N(W,at))),k=f[_.retaliate],Z=b.counter&&k?.target===_.id&&O(k)?k:f[_.selected];if(!O(Z)){if(s<_.searchAt)return;if(Z=Am(_,f.filter(O)),!Z){_.searchAt=s+.5,p(_),_.selected=null;return}}Z.id!==_.selected&&(p(_),_.selected=Z.id);for(let W of["buff","item"]){if(W==="buff"?_.wardTime>0:_.boostTime>0)continue;let at=zu(_,W,V=>v(_,V,W==="item"));if(at){_.cursor[W]=(at.index+1)%10;return}}let ct=b.mode!==0&&zu(_,"active",W=>M(_,W)&&N(Z,W));if(!ct&&(b.mode===1||!N(Z,0))){_.path=[];return}S(_,{cmd:"attack",id:Z.id,skill:ct?ct.id:0}),ct&&_.cd[ct.id]>0&&(_.cursor.active=(ct.index+1)%10)}function y(_,b){let P=t(),N=b.channel??"area";if(typeof b.text!="string"||!["world","area","party","guild"].includes(N))return;let O=["party","guild"].includes(N),k=O?_[N]:void 0;if(O&&!k)return;let Z=b.text.replace(/[\u0000-\u001f]/g," ").trim().slice(0,100);if(Z){if(N==="world"){if(P<_.worldUntil)return l(_,"\u0E41\u0E0A\u0E17\u0E42\u0E25\u0E01\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 "+Math.ceil((_.worldUntil-P)/1e3)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35");_.worldUntil=P+3e5}else if(P-(_.chatAt??-1/0)<850)return;_.chatAt=P,h.push({id:_.id,kind:"chat",channel:N,area:_.area,group:k,name:_.name,text:Z})}}function w(_,b){if(!_||!b)return;if(b.cmd==="tablet"){_.tablet=b.open===!0;return}let{cmd:P,id:N}=b;if(P==="say")return y(_,b);if(P==="config"&&b.config&&typeof b.config=="object"){_.config=Ho(b.config,n),_.running&&(p(_),_.selected=null,_.searchAt=0,_.config.mode===1&&!_.config.active.some(O=>O!==null)&&(_.running=!1,l(_,"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 Active Skills \u0E01\u0E48\u0E2D\u0E19")));return}if(P==="tent"&&Number.isInteger(N)&&Bs[N]&&(_.tent=N),P==="withdraw"&&[12,13,...Os].includes(N)&&_.vault[N]){let O=_.vault[N];N===12?_.stone+=O:N===13?_.cores+=O:_.stock[N]+=O,delete _.vault[N],l(_,"\u0E16\u0E2D\u0E19 "+n.items[N].name+" \xD7 "+O,"loot")}if(!_.dead){if(P==="auto"&&typeof b.on=="boolean"){if(_.area&&b.on)return l(_,"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E21\u0E2D\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07");if(b.on&&_.config.mode===1&&!_.config.active.some(O=>O!==null))return l(_,"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 Active Skills \u0E01\u0E48\u0E2D\u0E19");p(_),_.running=b.on,_.selected=null,_.searchAt=0;return}if(P==="pickup"&&!_.area&&(N===void 0||Number.isSafeInteger(N))){if(_.pose==="gather"&&_.mining===null)return;let O=N??o.nearest(_)?.id;return O===void 0?l(_,"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E14\u0E49\u0E43\u0E01\u0E25\u0E49 \u0E46"):(_.running=!1,_.selected=null,p(_),S(_,{cmd:P,id:O}))}if(["go","move","sit","home","attack","collect","lab","job"].includes(P)&&(_.running=!1,_.selected=null),_.area&&["attack","collect","lab"].includes(P))return l(_,"\u0E01\u0E25\u0E31\u0E1A\u0E1C\u0E48\u0E32\u0E19\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E17\u0E34\u0E28\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E01\u0E48\u0E2D\u0E19");if(P==="use"||P==="heal"){v(_,P==="heal"?2:N,b.item===!0)||l(_,"\u0E22\u0E31\u0E07\u0E43\u0E0A\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u2022 \u0E15\u0E23\u0E27\u0E08\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E25\u0E30\u0E04\u0E39\u0E25\u0E14\u0E32\u0E27\u0E19\u0E4C");return}if(P==="job"&&(N===0||N===1)&&N!==_.job){p(_),_.punchStep=void 0,_.job=N,N&&!_.issued&&(_.owned.push(14,15,16),_.issued=!0),_.gear=_.gear.filter(O=>ji(O,N));for(let O of N?[_.owned.includes(15)?15:14,16]:[5,6])_.owned.includes(O)&&_.gear.push(O);_.gear.sort((O,k)=>O-k)}if(P==="discard"&&b.confirm===!0&&Number.isInteger(N)&&(N===12&&_.stone?_.stone--:N===13&&_.cores?_.cores--:Os.includes(N)&&_.stock[N]?_.stock[N]--:_.owned.includes(N)&&ji(N,_.job)&&(_.gear=_.gear.filter(O=>O!==N),_.owned=_.owned.filter(O=>O!==N))),P==="gear"&&ji(N,_.job)&&Number.isInteger(N)&&_.owned.includes(N)&&typeof b.equip=="boolean"){let O=n.items[N].slot;O==="Mainhand-Gear"&&(_.punchStep=void 0),_.gear=_.gear.filter(k=>n.items[k].slot!==O),b.equip&&_.gear.push(N),_.gear.sort((k,Z)=>k-Z)}if(P==="claim"&&(N===1||N===2)){let O=n.quests[N];if(_[O.field]<O.goal)return;_[O.field]-=O.goal,_.cleared[N]++,d(_,O.xp),N===2&&!_.owned.includes(11)&&(_.owned.push(11),l(_,"\u0E1B\u0E25\u0E14\u0E25\u0E47\u0E2D\u0E01 Aether Ring","loot"))}if(P==="look"){for(let O of Cm)Number.isInteger(b[O])&&b[O]>=0&&b[O]<Em[O]&&(_[O]=b[O]);Xo(b.name)&&(_.name=b.name)}if(P==="up"&&Number.isInteger(N)&&N>=0&&N<n.skills.length&&_.sp>0&&_.ranks[N]<n.skills[N].max_rank&&(_.ranks[N]++,_.sp--,l(_,n.skills[N].name+" Lv. "+_.ranks[N],"loot")),P==="sit"){let O=!_.sit;p(_),_.sit=O,O&&(_.action=0)}if(P==="move"&&Number.isFinite(b.x)&&Number.isFinite(b.z)){p(_);let O=Math.hypot(b.x,b.z);O>.02&&(_.action=0),O>.02&&(_.dir={x:b.x/O,z:b.z/O,run:!!b.run}),_.moveTTL=.55}if(P==="go"&&Number.isFinite(b.x)&&Number.isFinite(b.z)&&(p(_),_.action=0,_.path=Po(_,b)),P==="home"&&(p(_),_.action=0,_.path=Po(_,_.area?gn[1]:{x:0,z:0})),P==="attack"||P==="lab"||P==="collect"){if(P==="collect"&&_.mining===N||N!=null&&(!Number.isInteger(N)||N<0||N>=(P==="collect"?c.length:f.length)))return;let O=[1,5].includes(b.skill)?b.skill:0;if(P==="attack"){if(_.energy<n.skills[O].cost)return l(_,"SP \u0E44\u0E21\u0E48\u0E1E\u0E2D");let k=f[N]??Am(_,f);if(!k?.hp)return l(_,"\u0E23\u0E2D\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07");p(_),S(_,{cmd:P,id:k.id,skill:O})}else p(_),S(_,{cmd:P,id:N})}}}function R(_){if(i=ku(t()),s+=_,o.step(_),!e)for(let b of c)b.time=Math.max(0,b.time-_);for(let b of r.values()){if(b.dead){b.dead=Math.max(0,b.dead-_),b.dead||Object.assign(b,{x:0,z:0,yaw:.22,hp:Fn(b.lv),pose:"idle",hit:0,action:0});continue}b.cd=b.cd.map(Z=>Math.max(0,Z-_));for(let Z of Os)b.itemCD[Z]&&(b.itemCD[Z]=Math.max(0,b.itemCD[Z]-_));b.wardTime=Math.max(0,b.wardTime-_),b.boostTime=Math.max(0,b.boostTime-_),b.wardTime||(b.ward=0),b.boostTime||(b.boost=0),b.energy=Math.min(Nn(b.lv),b.energy+_*(b.sit?6:$n(b)?3:1.2)),b.selected!==null&&!f[b.selected]?.hp&&(b.selected=null),b.hit=Math.max(0,b.hit-_);let P=b.pendingHit;if(P)if(!b.action||b.pose!=="attack"||Ir(b)!==P.mode||P.hand!=null&&b.punchStep==null)b.pendingHit=null;else{let Z=P.hand==null?[Dn[P.mode]]:Lo[b.punchStep],ct=f[P.id];for(;b.pendingHit&&b.time-b.action+_+1e-8>=b.time*Z[P.hand??0]&&(b.pendingHit=null,!(!ct.hp||Vt(b,ct)>Eu(P.mode)||Zn(b)!==Zn(ct)));)P.mode==="scan"&&(b.yaw=ks(b,ct),b.beam=ct.id),g(b,ct,P.damage,P.element,P.hand),P.hand===0&&ct.hp&&Ii(P.element,ct.element)&&(P.hand=1,b.pendingHit=P)}if(b.action=b.action<=_+1e-8?0:b.action-_,b.picking!=null&&b.action<=b.time*.46){let Z=o.piles.get(b.picking);b.picking=null,o.available(Z,b)&&Wu(b,Z)?(o.piles.delete(Z.id),m(b,Z.items[0].item,1)):b.running||l(b,"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E16\u0E39\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32\u0E41\u0E25\u0E49\u0E27")}if(b.beam!=null&&(!b.action||Ir(b)!=="scan")&&(b.beam=void 0),b.mining!==null){let Z=c[b.mining];Z.time||b.area||Vt(b,Z)>1.8?p(b):b.action||(b.mining=null,Z.time=18,m(b,Z.item,1,!1),d(b,12))}if(b.moveTTL-=_,b.moveTTL<=0&&(b.dir=null),(b.sit||$n(b))&&(b.hp=Math.min(Fn(b.lv),b.hp+_*(b.sit?8:2))),b.action>0||(b.running?C(b):b.task&&(b.task.cmd==="attack"||b.task.cmd==="pickup"||!b.path.length||Vt(b,b.path.at(-1))<1.31)?S(b,b.task):b.auto!=null&&S(b,{cmd:"attack",id:b.auto}),b.action>0))continue;let N=b.path[0],O=b.dir,k=!!N||O?.run;if(b.pose=b.sit?"sit":"idle",N||O){let Z=N?ks(b,N):Math.atan2(O.x,O.z),ct=_*1.3*(k?4.72:2.54)*(100+Ji(b,"speed",n))/105;if(b.yaw=Z,N&&Vt(b,N)<=ct)b.x=N.x,b.z=N.z,b.path.shift();else{let W=N&&Vt(b,N);wu(b,Math.sin(Z)*ct,Math.cos(Z)*ct),N&&Vt(b,N)>=W-1e-6&&(b.path=Po(b,b.path.at(-1)))}!b.running&&!b.task&&Vt(b,gn[b.area])<1.32&&(p(b),b.running=!1,b.selected=null,b.area=1-b.area,b.x=0,b.z=b.area?81:23,l(b,n.maps[b.area].name)),b.walk+=_,b.pose=k?"run":"walk"}}for(let b of f){if(b.dead){if(b.dead=Math.max(0,b.dead-_),!b.dead){let{x:W,z:at}=Su(a[b.id],n.monsters[b.type].zone,f,c,b);Object.assign(b,{x:W,z:at,homeX:W,homeZ:at,hp:b.max,hit:0,target:null,walking:!1,roam:null,pause:1})}continue}b.cool=Math.max(0,b.cool-_),b.hit=Math.max(0,b.hit-_);let P=r.get(b.target),N={x:b.homeX,z:b.homeZ},O=n.monsters[b.type];if((!P||!(W=>!W.area&&!W.dead&&!$n(W)&&Zn(W)===O.zone&&Vt(W,N)<8.5)(P))&&(P=null,b.target=null),b.walking=!1,P)b.roam=null;else{if(e)continue;if(b.pause-=_,!b.roam&&b.pause<=0){let W=Wo(0,Math.PI*2),at=Wo(1,3.3),V={x:N.x+Math.sin(W)*at,z:N.z+Math.cos(W)*at};!$n(V)&&Zn(V)===O.zone&&Qe(V.x,V.z)?b.roam=V:b.pause=.7}if(!b.roam)continue}let Z=P??b.roam,ct=Vt(b,Z);if(ct>(P?1.41:.14)){b.yaw=ks(b,Z);let W=Math.min(ct,_*(P?1.09+O.zone*.19+b.elite*.31:.72+.07*(b.species%4))),at=b.x,V=b.z;wu(b,Math.sin(b.yaw)*W,Math.cos(b.yaw)*W),($n(b)||Zn(b)!==O.zone)&&(b.x=at,b.z=V),b.walking=Vt(b,Z)<ct-1e-4,b.walking||(b.roam=null,b.pause=1)}else if(!P)b.roam=null,b.pause=Wo(1,4);else if(b.cool<=0){b.cool=1.61,b.yaw=ks(b,P);let W=Math.round(O.attack*um(O,i))+4-Ji(P,"def",n)-P.ward,at=Vu(Math.max(1,W),b.element,Ei(P,0,n));if(!at){l(P,"\u0E44\u0E23\u0E49\u0E1C\u0E25","immune");continue}P.hp=Math.max(0,P.hp-at),P.hit=.245,P.retaliate=b.id,l(P,"\u2212"+at,"hurt"),P.hp<=0&&(p(P),P.dead=3,P.selected=null,P.pendingHit=null,P.beam=void 0,P.pose="death")}}}function D(){return{sky:i,ground:o.snapshot(),players:[...r.values()].map(nM),enemies:f.map(({contributors:_,homeX:b,homeZ:P,pause:N,roam:O,...k})=>k),nodes:c,events:h.splice(0)}}return{add:u,players:r,enemies:f,nodes:c,events:h,step:R,input:w,snapshot:D}}function*iM(n,t=Lt,e=Date.now()){if(!n.offlineSince||!n.config?.idle)return;let i=Math.min(21600,Math.max(0,Math.floor((e-n.offlineSince)/1e3))),s=n.offlineSince;if(n.offlineSince=0,!i)return;let r=Yu(t,()=>s,!0),o=r.add("idle",n);r.input(o,{cmd:"auto",on:!0});let a=o.kills,c=0,f=0;for(let h=0;o.running&&h<i*4;h++){h%480===479&&(yield),s+=250,r.step(.25);for(let u of r.events)u.kind==="xp"&&(c+=parseInt(u.text)),u.kind==="skillxp"&&(f+=parseInt(u.text));r.events.length=0}return Object.assign(n,qu(o)),{seconds:i,kills:o.kills-a,xp:c,skill:f}}function Im(...n){let t=iM(...n),e;do e=t.next();while(!e.done);return e.value}var Pm=n=>"Offline Idle \u2022 "+Math.floor(n.seconds/60)+" \u0E19\u0E32\u0E17\u0E35 \u2022 "+n.kills+" \u0E15\u0E31\u0E27 \u2022 +"+n.xp+" EXP \u2022 +"+n.skill+" Skill EXP";var Be=(n,t)=>{try{return JSON.parse(localStorage.getItem("reo."+n))??t}catch{return t}},wn=(n,t)=>{try{localStorage.setItem("reo."+n,JSON.stringify(t))}catch{}};function Lm(n){let t,e,i,s=Be("guest",null),r=0,o=0,a=0,c="";try{s=sessionStorage.getItem("reo.tab")||s}catch{}let f=location.protocol==="file:"||location.search.includes("solo"),h,u={state:null,id:null,mode:"connecting",wallet:null,preview:null,send:d,tick:S,enter:l};function l(M){!u.preview||h||u.mode==="reconnecting"||(h=M,u.mode="entering",e?d({cmd:"join",look:h}):g())}function d(M){t?t.input(i,M):e?.readyState===1&&e.send(JSON.stringify(M))}function p(M){if(M.patch){let T=u.state;T.sky=M.sky,M.ground&&(T.ground=M.ground);for(let v of["players","enemies","nodes"])for(let E of M[v]){let C=T[v].findIndex(y=>y.id===E.id);C<0?T[v].push(E):T[v][C]=E}T.players=T.players.filter(v=>M.online.includes(v.id))}else u.state=M;for(let T of M.events)n(T)}function x(){if(!t)return;let M=qu(i),T=JSON.stringify(M);c!==T&&wn("solo",M),c=T}function m(){e=null,u.mode="solo",u.preview=Rm(Be("solo",{}))}function g(){t=Yu(),u.id="solo";let M=Be("solo",{}),T=Im(M);u.wallet=i=t.add(u.id,M),t.input(i,{...h,cmd:"look"}),x(),u.mode="solo",p(t.snapshot()),T&&t.events.push({id:i.id,kind:"loot",x:0,z:0,text:Pm(T)}),addEventListener("pagehide",()=>{i.config.idle&&(i.offlineSince=Date.now()),x()}),addEventListener("pageshow",()=>{i.offlineSince=0})}function A(){e=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/world"),e.onopen=()=>d(u.id||h?{cmd:"join",token:s,look:h}:{cmd:"fitting",token:s}),e.onmessage=({data:M})=>{let T=JSON.parse(M);if(T.preview)u.preview=T.preview,u.mode="online",r=0;else if(T.id){h=void 0,vp(T.catalog),u.wallet=T.wallet,u.id=T.id,u.mode="online",(!s||!Be("guest",null)||s===T.token&&Be("guest",null)===s)&&wn("guest",T.token);try{sessionStorage.setItem("reo.tab",T.token)}catch{}s=T.token,r=0}else p(T)},e.onclose=()=>{if(!u.preview&&!u.id&&++r>=2){m();return}u.mode="reconnecting",o=performance.now()+1500}}function S(M){if(t){for(a+=M;a>=1/60;)t.step(1/60),a-=1/60;p(t.snapshot()),x()}else o&&performance.now()>o&&(o=0,A())}return f?m():A(),u}function Dm(n){let t='<svg xmlns="http://www.w3.org/2000/svg" width="38" height="40" viewBox="0 0 38 40"><g stroke-linecap="round" stroke-linejoin="round" stroke="#392f52" stroke-width="1.85" fill="#fffdf2">'+n+"</g></svg>";return'url("data:image/svg+xml,'+encodeURIComponent(t)+'") 7 3, pointer'}var sM=["M13 32C9 28 1 19 4 16Q6 13 12 20L4 6C2 1 8 0 10 4L17 15Q17 10 22 12L24 15Q26 11 30 15L32 18Q36 17 36 23Q35 30 29 34Z","M11 31 3 22Q0 16 5 16L10 20 5 7Q4 2 9 3Q11 3 15 14L14 6Q15 1 19 4L21 15 23 8Q26 4 29 9L28 17Q32 11 35 15L33 25 28 33Z","M12 32 5 24Q0 17 6 15L8 11Q11 6 16 10Q19 5 24 10Q31 8 32 15Q37 17 34 24L28 33Z"],$u=sM.map(n=>Dm('<path d="'+n+'"/><path fill="none" stroke="#9289af" d="m16 21 3 5m2-7 3 5m2-7 3 5"/><rect x="11" y="30" width="20" height="7" rx="3.5" fill="#ffc376"/>')),rM=Dm('<path d="M5 2 15 6 30 24 23 29 7 12Z" fill="#9bedff"/><path d="m10 8 14 15" stroke="white"/><path fill="#9369be" d="m24 27 4-3 8 10-4 3Z"/><path fill="#ffca6d" d="m17 28 13-12 4 4-14 12Z"/><circle cx="26" cy="24" r="3" fill="#f07e6b"/>');function Um(n){document.documentElement.style.setProperty("--hand",$u[0]);let t="";return(e,i)=>{let s=e==="loot"?$u[[0,1,2,1][Math.floor(i/155)%4]]:e==="enemy"?rM:e==="rotate"?"grabbing":$u[0];t!==s&&(n.style.cursor=t=s)}}var Nm=new Path2D("M0 -1.14 L.34 -.38 1.1 -.33 .55 .19 .69 .94 0 .59 -.69 .94 -.55 .19 -1.1 -.33 -.34 -.38Z"),Fm=new Path2D("M0 1.36 L-.96 -.96 0 -.58 .96 -.96Z"),oM=Tu.map(n=>{let t=new Path2D;for(let[e,i]of n)t.lineTo(e,i);return t}),Zu=new Path2D;for(let n=-37;n<=37;n+=.25)Zu.lineTo(n,we(n));var kc=new Path2D(Zu);kc.lineTo(37,29);kc.lineTo(-37,29);kc.closePath();function zc(n,t,e,i=0,s=!1){let r=n.width,o=n.height,a=n.getContext("2d"),c=e.area?s?r/34:r/27:s?Math.min(r/76,o/88):r/27,f=s?0:e.x,h=s?e.area?88:-13:e.z,u=(d,p,x,m)=>{a.fillStyle=m,a.beginPath(),a.arc(d,p,x,0,Math.PI*2),a.fill()};if(a.setTransform(1,0,0,1,0,0),a.fillStyle="#383150",a.fillRect(0,0,r,o),a.save(),a.translate(r/2,o/2),a.scale(c,c),a.rotate(i),a.translate(-f,-h),e.area){a.fillStyle="#89afb1",a.fillRect(-14,75,28,26),a.fillStyle="#d4bdad",a.fillRect(-2,75,4,26),a.fillRect(-14,86,28,4);for(let[d,p]of Io)u(d,p,2.4,"#4a4266"),u(d,p,2,"#eb9a70")}else{a.save(),a.beginPath(),a.rect(Ai.left,Ai.top,Ai.right-Ai.left,Ai.bottom-Ai.top),a.clip(),a.fillStyle="#778294",a.fillRect(-36,-55,72,84),a.fillStyle="#76658c",a.fillRect(-36,-55,72,27),a.fillStyle="#689595",a.fill(kc),a.fillStyle="#bdfbd331",a.fillRect(-10.4,-6,20.8,14),a.lineJoin="round",a.lineCap="round",a.strokeStyle="#d6c3b7",a.lineWidth=1.18;for(let d of oM)a.stroke(d);a.strokeStyle="#326481",a.lineWidth=2.85,a.stroke(Zu);for(let d of In)a.fillStyle="#edd6ac",a.fillRect(d-1.38,we(d)-2.03,2.76,4.06);for(let[d,p,x]of Ti)u(d,p,x*1.19,"#353d626e"),u(d-.18,p-.29,x*.86,"#acc6cc5e");if(u(ue.x,ue.z,1.71,"#fff8e7"),u(ue.x,ue.z,1.41,"#db7658"),a.fillStyle="white",a.fillRect(ue.x-.94,ue.z-.26,1.88,.52),a.fillRect(ue.x-.26,ue.z-.94,.52,1.88),a.restore(),s){a.font="600 2.48px Fredoka",a.textAlign="center",a.lineWidth=.69,a.strokeStyle="#4b435c",a.fillStyle="#fff5df";for(let[d,p]of[11,-8.2,-30].entries()){let x=Lt.zones[d].name;a.strokeText(x,-7,p),a.fillText(x,-7,p)}}for(let d of t.nodes)d.time||(a.save(),a.translate(d.x,d.z),a.rotate(.785),a.fillStyle="#314364",a.fillRect(-.62,-.62,1.24,1.24),a.fillStyle="#8bfaff",a.fillRect(-.44,-.44,.88,.88),a.restore());for(let d of t.enemies)d.hp&&(d.elite?(a.save(),a.translate(d.x,d.z),a.fillStyle="#ffc554",a.strokeStyle="#553451",a.lineWidth=.32,a.stroke(Nm),a.fill(Nm),a.restore()):(u(d.x,d.z,.538,"#fff3d9"),u(d.x,d.z,.414,"#d94354")))}let l=gn[e.area];if(u(l.x,l.z,1.35,"#49326c"),u(l.x,l.z,.96,"#83fffd"),s){a.font="600 1.55px Fredoka",a.textAlign="center",a.lineWidth=.37,a.strokeStyle="#302847",a.fillStyle="#e4ffff";let d="\u2726 "+Lt.maps[1-e.area].name;a.strokeText(d,0,l.z-1.7),a.fillText(d,0,l.z-1.7)}for(let d of t.players)e.area===d.area&&e.id!==d.id&&u(d.x,d.z,.58,"white");a.translate(e.x,e.z),a.rotate(-e.yaw),a.strokeStyle="white",a.lineWidth=.35,a.fillStyle="#272644",a.stroke(Fm),a.fill(Fm),a.restore()}function rs(n){let t=jn[n];return t?`<span class="elementTag" style="--element:${t.color}">${t.name}</span>`:""}var aM=["orbit-shell","halo-relay","echo-visor","thermal-collar","pioneer-vest","pulse-reader","prism-cell","drift-cargo","trek-boots","link-gloves","field-band","aether-ring","rare-earth-stone","elite-core","shard-knife","dusk-saber","orbit-guard"],cM=["1.25% 2%","49.75% 2%","98.2% 2%",".75% 99.4%","49.25% 98.65%","99.65% 97.7%"];function Om(n){return`<span class="fieldIcon gear-art" style="background-position:${cM[n]}"></span>`}function Vc(n){return n>=3?Om(n):`<img class="tablet-icon" src="public/tablet-${["star-punch","nova-pulse","regen"][n]}.png" alt="" draggable="false">`}function Hr(n){return n>=17?Om(n-17):`<img class="gear-art" src="./public/item-${aM[n]}.png" alt="" draggable="false">`}var Hc=["L","R"].map(n=>'<canvas class="grip" data-hand="'+n+'" width="496" height="720" aria-hidden="true"></canvas>').join("");var fe=n=>document.getElementById(n),lM=["1234567890","QWERTYUIOP[","ASDFGHJKL;'"],hM=n=>({"[":"BracketLeft",";":"Semicolon","'":"Quote"})[n]??(/\d/.test(n)?"Digit":"Key")+n,Gr=n=>n>=17?Hr(n):Vc(n),zs=n=>(n>=17?Lt.items:Lt.skills)[n].name;function zm(n,t,e){let i=Be("bindings",{1:1,2:2,3:0,4:5,5:3,6:4,7:17,8:18,9:19}),s=Be("rows",1),r=fe("keys"),o=fe("assign"),a=new Map;function c(d){let p=i[d],x=n();return p==null||!x?!1:(p>=17||["hp","sp","buff"].includes(Lt.skills[p].role)?t({cmd:"use",id:p,item:p>=17}):t({cmd:"attack",id:x.selected??void 0,skill:p}),!0)}function f(d){o.hidden=!1,o.replaceChildren();let p=document.createElement("strong");p.textContent="\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07 \u2022 "+d,o.append(p);for(let x of[...Lt.skills.map(m=>m.id),...Os,null]){let m=document.createElement("button");x!==null&&(m.innerHTML=Gr(x)),m.append(x===null?"\u0E25\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07":zs(x)),m.onclick=()=>{i[d]=x,wn("bindings",i),o.hidden=!0,h()},o.append(m)}}function h(){r.replaceChildren(),a.clear();for(let p of lM.slice(0,s).reverse())for(let x of p){let m=i[x],g=document.createElement("button");g.className="slot",g.dataset.key=x,g.dataset.hint=m==null?"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 \u2022 "+x:zs(m),g.setAttribute("aria-label",g.dataset.hint+" \u2022 "+x+" \u2022 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19"),g.innerHTML="<kbd>"+x+"</kbd>"+(m==null?"\uFF0B":Gr(m))+'<span class="cool"></span><small></small>',g.onclick=()=>{c(x)||f(x)},g.oncontextmenu=A=>{A.preventDefault(),f(x)},a.set(hM(x),g),r.append(g)}let d=document.createElement("button");d.id="rows",d.innerHTML="TAB<br>"+(s===3?"ALL":s+"/3"),d.onclick=()=>{s=s%3+1,wn("rows",s),h()},r.append(d),document.documentElement.style.setProperty("--rows",s)}h(),addEventListener("pointerdown",d=>{o.contains(d.target)||(o.hidden=!0)}),fe("autoPrefs").onclick=e,fe("auto").onclick=()=>t({cmd:"auto",on:!n().running});function u(d){fe("auto").setAttribute("aria-pressed",d.running);for(let p of a.values()){let x=i[p.dataset.key];if(x==null)continue;let m=x>=17?d.itemCD[x]:d.cd[x],g=m>.02?String(Math.ceil(m)):"",A=p.querySelector(".cool");A.textContent!==g&&(A.textContent=g),p.classList.toggle("empty",x>=17?!d.stock[x]:d.energy<Lt.skills[x].cost),x>=17&&(p.lastElementChild.textContent=d.stock[x])}}function l(d){let p=a.get(d.code);return!p||i[p.dataset.key]==null?!1:(d.repeat||p.click(),!0)}return{update:u,press:l}}var Bm={world:"\u0E42\u0E25\u0E01",area:"\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48",party:"\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49",guild:"\u0E01\u0E34\u0E25",log:"\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19"},Gc={announcement:"\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28",system:"\u0E23\u0E30\u0E1A\u0E1A",gm:"GM"};function Vm(n,t,e){let i=[],s=fe("messages"),r=fe("chatBox"),o=fe("message"),a="area",c="";function f(){s.replaceChildren();for(let p of i){if(!Gc[p.channel]&&p.channel!==a||p.channel==="area"&&p.area!==t()?.area)continue;let x=document.createElement("div"),m=document.createElement("b");m.textContent=Gc[p.channel]??p.name??"",x.append(m,(m.textContent?"  ":"")+p.text),x.className=p.channel,s.append(x)}s.childElementCount||(s.textContent=a==="log"?"EXP \u0E41\u0E25\u0E30\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E17\u0E35\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E30\u0E41\u0E2A\u0E14\u0E07\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48":n.mode==="solo"?"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21"),s.scrollTop=s.scrollHeight}function h(){let p=t();if(!p)return;let x=Object.keys(Bm).filter(m=>!["party","guild"].includes(m)||p[m]);x.includes(a)||(a="area"),fe("channels").replaceChildren();for(let m of x){let g=document.createElement("button");g.textContent=Bm[m],g.dataset.channel=m,g.setAttribute("aria-pressed",m===a),g.onclick=()=>{a=m,h(),a!=="log"&&o.focus()},fe("channels").append(g)}fe("sendChat").hidden=a==="log",f(),u()}function u(){if(r.hidden||!t())return;let p=t(),x=[p.party,p.guild,p.area].join(":");if(c!==x){c=x,h();return}let m=a==="world"?Math.max(0,Math.ceil((p.worldUntil-Date.now())/1e3)):0;o.disabled=fe("sendChat").lastElementChild.disabled=!!m,o.placeholder=m?"\u0E15\u0E30\u0E42\u0E01\u0E19\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 "+Math.floor(m/60)+":"+String(m%60).padStart(2,"0"):a==="world"?"\u0E15\u0E30\u0E42\u0E01\u0E19\u0E17\u0E31\u0E48\u0E27\u0E42\u0E25\u0E01 \u2022 \u0E17\u0E38\u0E01 5 \u0E19\u0E32\u0E17\u0E35":"\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u2026"}fe("chat").onclick=()=>{r.hidden=!r.hidden,fe("chat").setAttribute("aria-expanded",!r.hidden),fe("chat").classList.remove("unread"),r.hidden?o.blur():(dispatchEvent(new Event("stopmovement")),h(),a!=="log"&&o.focus())},o.onkeydown=p=>{p.key==="Escape"&&fe("chat").click(),p.stopPropagation()},fe("sendChat").onsubmit=p=>{p.preventDefault();let x=o.value.trim();x&&n.send({cmd:"say",channel:a,text:x}),o.value=""};function l(p){p.kind!=="chat"&&(p={channel:p.kind==="info"?"system":"log",text:p.text}),i.push(p),i.length>240&&i.shift(),r.hidden&&p.channel!=="log"&&fe("chat").classList.add("unread"),Gc[p.channel]&&p.kind==="chat"&&e(Gc[p.channel]+" \u2022 "+p.text),r.hidden||f()}function d(p){if(!t()?.[p]){e(p==="party"?"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E40\u0E02\u0E49\u0E32\u0E23\u0E48\u0E27\u0E21\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E40\u0E02\u0E49\u0E32\u0E23\u0E48\u0E27\u0E21\u0E01\u0E34\u0E25\u0E14\u0E4C");return}a=p,r.hidden?fe("chat").click():(h(),o.focus())}return{line:l,update:u,openGroup:d}}var km={rain:"\u0E1D\u0E19\u0E40\u0E1A\u0E32",wind:"\u0E25\u0E21\u0E41\u0E23\u0E07",snow:"\u0E2B\u0E34\u0E21\u0E30",clear:"\u0E42\u0E1B\u0E23\u0E48\u0E07"},Wc=n=>(n??0).toLocaleString("en-US");function Hm(){let n=fe("more"),t=fe("extra");function e(f){n.setAttribute("aria-expanded",f),n.setAttribute("aria-label",f?"\u0E22\u0E48\u0E2D\u0E17\u0E32\u0E07\u0E25\u0E31\u0E14":"\u0E02\u0E22\u0E32\u0E22\u0E17\u0E32\u0E07\u0E25\u0E31\u0E14"),t.hidden=!f}n.onclick=()=>{e(t.hidden),wn("shortcutsOpen",!t.hidden)},e(Be("shortcutsOpen",!1)),document.querySelectorAll("[data-art]").forEach(f=>f.insertAdjacentHTML("afterbegin",kr(f.dataset.art)));let i=fe("orbitIcon"),s=fe("weatherIcon");function r(f,h,u){f.dataset.kind!==h&&(f.dataset.kind=h,f.innerHTML=kr(h),f.dataset.hint=u)}let o,a=0,c;return f=>{if(f.remaining===c?.remaining&&f.night===c.night&&f.weather===c.weather)return;c=f;let h=f.night?"\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19":"\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19";r(i,f.night?"moon":"sun",h),r(s,f.weather,km[f.weather]),o&&o!==h&&a++,o=h;let u=360*(a+1-f.remaining/1800)-90;i.style.transform="rotate("+u+"deg) translateY(calc(-1 * var(--radius))) rotate("+-u+"deg)",fe("radar").setAttribute("aria-label","\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48 \u2022 "+h+" \u2022 "+km[f.weather])}}function Gm(){let n=fe("hoverName"),t,e,i=()=>{e&&n.hidePopover(),e=t=null};return addEventListener("pointermove",s=>{s.pointerType==="mouse"&&!s.buttons?t={x:s.clientX,y:s.clientY}:i()}),addEventListener("pointerdown",i),addEventListener("blur",i),document.addEventListener("pointerleave",i),s=>{if(!t)return;let{x:r,y:o}=t,a=document.elementFromPoint(r,o),c=a?.closest("[data-hint],[data-art]"),f=c?.dataset.hint??c?.getAttribute("aria-label")??(a===fe("game")?s:null);if(!f){e&&n.hidePopover(),e=null;return}e!==f&&(n.textContent=f,e||n.showPopover(),e=f),n.style.left=Math.max(5,Math.min(innerWidth-n.offsetWidth-5,r+14))+"px",n.style.top=(o>n.offsetHeight+20?o-n.offsetHeight-12:o+19)+"px"}}var Xc=n=>document.getElementById(n),Vs=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),qc=(n,t,e)=>`<button class="toggle" data-toggle="${n}" aria-pressed="${e}">${t}<b>${e?"ON":"OFF"}</b></button>`,uM=(n,t)=>`<button class="pick" data-pick="${n}">${t==null?"\uFF0B \u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19":Gr(t)+Vs(zs(t))}</button>`;function Wm(n,t,e,i,s){let r=n?["\u0E2A\u0E35\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C","\u0E02\u0E2D\u0E07\u0E15\u0E01\u0E41\u0E15\u0E48\u0E07","\u0E2D\u0E31\u0E1B\u0E40\u0E01\u0E23\u0E14"]:["Basic Setup","Monster Target","Recovery","VIP"],o=n?"My Tent":"Auto Setting",a=Ho(e().config);i("tablet",o,`
    ${Hc}
    <div class="case"><div class="screen app">
      <header><h2>${Ce(n?"sit":"settings")}${o}</h2>
      <nav>${r.map((T,v)=>`<button data-page="${v}">${T}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${Ce("close")}</button></header>
      <section id="appPage"></section>
      <section id="register" hidden></section>
    </div></div>`),Xc("panel").dataset.theme=Be("tabletTheme",0),Xc("sleep").onclick=s,t.send({cmd:"tablet",open:!0});let c=0,f=e().tent,h=Xc("appPage"),u=Xc("register"),l=()=>{t.send({cmd:"config",config:a}),S()};function d(T){let[v,E]=T.split("-"),C=Dc(v);u.hidden=!1,u.innerHTML=`<div><div class="row"><h3>\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19</h3><button aria-label="\u0E1B\u0E34\u0E14">${Ce("close")}</button></div>
      ${C.map(y=>`<button class="pick" data-id="${y}">${Gr(y)}${Vs(zs(y))}${y>=17?" \xD7 "+e().stock[y]:""}</button>`).join("")}
      <button class="sub" data-id="">\u0E25\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07</button></div>`,u.onclick=y=>{let w=y.target.closest("button");if(!w&&y.target!==u||(u.hidden=!0,!w?.hasAttribute("data-id")))return;let R=w.dataset.id===""?null:+w.dataset.id;E===void 0?a.recovery[v].id=R:a[v][+E]=R,l()}}function p(){return c?`<div class="preview"><h3>${r[c]}</h3><p>\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07 \u2022 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</p>
      <div class="row">${(c===1?["\u0E42\u0E04\u0E21\u0E44\u0E1F","\u0E1E\u0E23\u0E21","\u0E18\u0E07\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E17\u0E35\u0E21"]:["\u0E40\u0E15\u0E35\u0E22\u0E07\u0E1E\u0E31\u0E01","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1C\u0E25\u0E34\u0E15 SP","\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07"]).map(T=>'<button disabled class="sub">'+T+"</button>").join("")}</div></div>`:`<div class="preview"><div class="tentView" style="--fabric:${f?Bs[f]:"#ffe3be"}">${Ce("sit")}</div>
      <h3>\u0E2A\u0E35\u0E1C\u0E49\u0E32\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C</h3><p>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2A\u0E35\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</p>
      <div class="colors">${Bs.map((T,v)=>`<button data-color="${v}" aria-label="\u0E2A\u0E35\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C ${v+1}" style="background:${v?T:"#ffe3be"}" aria-pressed="${f===v}"></button>`).join("")}</div></div>`}function x(){let T=(v,E)=>`<section><h3>${E}</h3><div class="registerRow">${a[v].map((C,y)=>`<button class="slot" data-pick="${v}-${y}" data-hint="${C===null?E+" "+(y+1):Vs(zs(C))}" aria-label="${C===null?E+" "+(y+1):Vs(zs(C))}"><kbd>${y+1}</kbd>${C===null?"\uFF0B":Gr(C)}</button>`).join("")}</div></section>`;return`<div class="row"><h3>\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E01\u0E32\u0E23\u0E15\u0E48\u0E2D\u0E2A\u0E39\u0E49</h3><button class="main" id="mode">${hm[a.mode]} \u21BB</button></div>
    ${qc("pickup","\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34",a.pickup)}
    ${T("active","Active Skills")}${T("buff","Buff Skills")}${T("item","Item Buff")}
    <p>\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 \u2022 \u0E27\u0E19\u0E08\u0E32\u0E01\u0E0B\u0E49\u0E32\u0E22\u0E44\u0E1B\u0E02\u0E27\u0E32 \u0E02\u0E49\u0E32\u0E21\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E22\u0E31\u0E07\u0E15\u0E34\u0E14\u0E04\u0E39\u0E25\u0E14\u0E32\u0E27\u0E19\u0E4C \u0E41\u0E25\u0E30\u0E15\u0E48\u0E2D\u0E1A\u0E31\u0E1F\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32</p>`}function m(){let T=new Set(t.state.enemies.map(E=>E.type)),v=e().area?[]:Lt.monsters.filter(E=>T.has(E.id));return`<div class="choices">${["\u0E2A\u0E39\u0E49\u0E21\u0E2D\u0E19\u0E17\u0E38\u0E01\u0E15\u0E31\u0E27\u0E43\u0E19\u0E41\u0E21\u0E1E","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E21\u0E2D\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E39\u0E49"].map((E,C)=>`<button data-all="${1-C}" aria-pressed="${a.all===!C}">${E}</button>`).join("")}</div>
      ${qc("counter","\u0E2A\u0E39\u0E49\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E42\u0E14\u0E19\u0E15\u0E35",a.counter)}
      <h3>${Vs(Lt.maps[e().area].name)}</h3>
      <div class="mobList">${v.map(E=>`<button data-type="${E.id}" aria-pressed="${a.all||a.targets.includes(E.id)}"><span>${E.elite?"\u2605 ":""}${Vs(E.name)} <small>Lv. ${E.level} ${E.nocturnal?"\u263E":"\u2600"}</small></span>${rs(E.element)}</button>`).join("")||"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E21\u0E2D\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07"}</div>`}function g(){return Vo.map((T,v)=>{let{id:E,at:C}=a.recovery[T];return`${v%2?"":"<h3>"+(v?"SP":"HP")+"</h3>"}<div class="recover"><b>${v%2?"\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21":"\u0E2A\u0E01\u0E34\u0E25"}</b>${uM(T,E)}
      <input type="range" data-at="${T}" min="1" max="100" value="${C}" aria-label="${T}"><output>\u2264 ${C}%</output></div>`}).join("")}function A(){let T=Object.entries(e().vault);return`${qc("idle","Offline Idle",a.idle)}
      <p>\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22 \u0E04\u0E33\u0E19\u0E27\u0E13\u0E1C\u0E25 Auto \u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 6 \u0E0A\u0E31\u0E48\u0E27\u0E42\u0E21\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21</p>
      ${qc("storage","Auto storage",a.storage)}
      <p>\u0E2A\u0E48\u0E07\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E02\u0E49\u0E32\u0E04\u0E25\u0E31\u0E07 \u0E2B\u0E32\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E43\u0E2B\u0E49 Auto \u0E40\u0E14\u0E34\u0E19\u0E40\u0E01\u0E47\u0E1A \u0E43\u0E2B\u0E49\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34\u0E43\u0E19 Basic Setup</p>
      <h3>\u0E04\u0E25\u0E31\u0E07\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25</h3><div class="mobList">${T.map(([v,E])=>`<button data-withdraw="${v}">\u0E16\u0E2D\u0E19 ${Vs(Lt.items[v].name)} \xD7 ${E}</button>`).join("")||"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21"}</div>`}function S(){document.querySelectorAll("[data-page]").forEach(T=>T.setAttribute("aria-pressed",+T.dataset.page===c)),h.innerHTML=n?p():[x,m,g,A][c]()}for(let T of document.querySelectorAll("[data-page]"))T.onclick=()=>{c=+T.dataset.page,h.scrollTop=0,S()};h.onclick=T=>{let v=T.target.closest("button");if(!v)return;let E=v.dataset;if(E.color!==void 0){f=+E.color,t.send({cmd:"tent",id:f}),S();return}if(E.withdraw!==void 0){t.send({cmd:"withdraw",id:+E.withdraw}),v.disabled=!0;return}if(E.pick)return d(E.pick);if(E.toggle)a[E.toggle]=!a[E.toggle];else if(E.all!==void 0)a.all=!!+E.all;else if(E.type!==void 0){let C=+E.type;a.all?(a.all=!1,a.targets=[C]):a.targets.includes(C)?a.targets=a.targets.filter(y=>y!==C):a.targets.push(C)}else if(v.id==="mode")a.mode=(a.mode+1)%3;else return;l()},h.oninput=T=>{if(!T.target.dataset.at)return;let v=+T.target.value;a.recovery[T.target.dataset.at].at=v,T.target.nextElementSibling.textContent="\u2264 "+v+"%"},h.onchange=()=>t.send({cmd:"config",config:a}),S();let M=JSON.stringify(e().vault);return()=>{if(c!==3)return;let T=JSON.stringify(e().vault);T!==M&&(M=T,S())}}var an=n=>document.getElementById(n),Li=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),fM=["\u0E42\u0E14\u0E21\u0E43\u0E2A\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2D\u0E2D\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E40\u0E02\u0E15\u0E2A\u0E1B\u0E2D\u0E23\u0E4C","\u0E2A\u0E48\u0E07\u0E15\u0E48\u0E2D\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07 Nova Pulse","\u0E40\u0E25\u0E19\u0E2A\u0E4C\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E17\u0E35\u0E48\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E23\u0E31\u0E01\u0E29\u0E32\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E02\u0E49\u0E32\u0E21\u0E40\u0E02\u0E15\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1A\u0E38\u0E41\u0E1C\u0E48\u0E19\u0E23\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E22\u0E34\u0E07\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34 \u0E41\u0E25\u0E30\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07 Nova Pulse","\u0E1A\u0E23\u0E23\u0E08\u0E38\u0E1C\u0E25\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E23\u0E30\u0E1A\u0E1A\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 Regen","\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32\u0E14\u0E49\u0E32\u0E19\u0E02\u0E49\u0E32\u0E07\u0E41\u0E25\u0E30\u0E2A\u0E19\u0E31\u0E1A\u0E40\u0E02\u0E48\u0E32\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E44\u0E01\u0E25","\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27\u0E43\u0E19\u0E01\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E41\u0E25\u0E30\u0E27\u0E34\u0E48\u0E07","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19","\u0E1B\u0E23\u0E31\u0E1A\u0E2A\u0E21\u0E14\u0E38\u0E25\u0E01\u0E32\u0E23\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39\u0E14\u0E49\u0E27\u0E22 Regen","\u0E2A\u0E48\u0E07 Elite Core \u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32 Quests \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19","\u0E40\u0E01\u0E47\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E25\u0E38\u0E48\u0E21\u0E1C\u0E25\u0E36\u0E01\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E19\u0E33\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E32\u0E23\u0E01\u0E33\u0E08\u0E31\u0E14 Elite \u0E43\u0E0A\u0E49\u0E2A\u0E48\u0E07\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Dusk Saber \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Shard Knife \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E27\u0E21\u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E21\u0E35\u0E14\u0E2B\u0E23\u0E37\u0E2D\u0E14\u0E32\u0E1A\u0E44\u0E14\u0E49\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E2D\u0E07\u0E41\u0E1A\u0E1A"],dM=["\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14","\u0E02\u0E2D\u0E07\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","Gears","\u0E02\u0E22\u0E30","\u0E02\u0E2D\u0E07\u0E40\u0E04\u0E27\u0E2A"],Xm=["\u0E0A\u0E37\u0E48\u0E2D","\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17","\u0E23\u0E32\u0E04\u0E32","\u0E04\u0E27\u0E32\u0E21\u0E41\u0E23\u0E23\u0E4C"],pM=[120,230,170,80,140,180,135,75,125,115,190,950,20,450,340,550,290],mM=[1,2,2,1,1,2,2,1,2,1,2,4,1,3,2,3,2],Ju=n=>Lt.items[n].price??pM[n]??0,Ku=n=>Lt.items[n].rarity??mM[n]??1,qm=n=>n.slot?2:{usable:1,junk:3,quest:4}[n.category]??4;function Ym(n,t,e){let i=null,s=!1,r,o=0,a=0,c="",f=0,h=g=>g>=17?n().stock[g]:g===12?n().stone:g===13?n().cores:Number(n().owned.includes(g)),u=g=>Hr(g);function l(){let g=n();an("mounts").innerHTML=Ki.map((A,S)=>{let M=g.gear.find(C=>Lt.items[C].slot===A),T=M!==void 0,v=A+" \xB7 "+(T?Lt.items[M].name:"\u0E27\u0E48\u0E32\u0E07"),E=M??(g.job&&S===5?15:g.job&&S===6?16:S);return`<button class="mount ${T?"on":""}" data-slot="${S}" ${T?'data-item="'+M+'"':""} data-hint="${Li(T?Lt.items[M].name:v)}" aria-label="${Li(v)}">${u(E)}</button>`}).join(""),document.querySelectorAll(".mount").forEach(A=>A.onclick=()=>{let S=+A.dataset.slot,M=A.dataset.item??g.owned.find(T=>ji(T,g.job)&&Lt.items[T].slot===Ki[S])??(g.job&&S===5?15:g.job&&S===6?16:S);d(Number(M))})}function d(g){Date.now()<o||(i=g,s=!1,x())}function p(){i=null,s=!1}function x(){let g=n(),A=an("pageContent"),S=i;if(S!==null){let M=Lt.items[S],T=g.gear.includes(S),v=h(S),E=g.gear.find(R=>Lt.items[R].slot===M.slot&&R!==S),C=!v&&M.slot&&S!==11,y=M.slot?Ac[M.stat]+" +"+M.value:"\xD7 "+v,w=S>=17?"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E":S>=14?"Vanguard":S===5||S===6?"Beginner":"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E";A.innerHTML=`<button class="return" id="inventoryBack">${Ce("back")} \u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32</button>
      <article class="item-info"><div class="item-figure" ${v?'data-item="'+S+'"':""}>${u(S)}</div>
      <div><small>${M.slot||(S>=17?"Consumable":"Quest item")} \xB7 ${w}</small><h3>${Li(M.name)}</h3>
      <b>${y}</b> ${rs(M.element)}<p>${Li(M.description)}</p><small>${Ju(S)} Scandium \xB7 ${["","Common","Uncommon","Rare","Epic"][Ku(S)]}</small></div></article>
      <p class="description">${Li(fM[S]||M.description)}${E!==void 0?" \xB7 \u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E08\u0E30\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48 "+Li(Lt.items[E].name):""}</p>
      ${s?`<div role="alertdialog" aria-label="\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E17\u0E34\u0E49\u0E07" class="discard-box"><b>\u0E17\u0E34\u0E49\u0E07 ${Li(M.name)} 1 \u0E0A\u0E34\u0E49\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48</b>
      <p>\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E08\u0E30\u0E16\u0E39\u0E01\u0E25\u0E1A\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E41\u0E25\u0E30\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32 \u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49</p><div class="row"><button class="sub" id="keep">\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</button><button class="main hot" id="discard">\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E17\u0E34\u0E49\u0E07</button></div></div>`:`<div class="row info-actions">${v?'<button id="askDrop" class="sub">\u0E17\u0E34\u0E49\u0E07\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21</button>':""}
      <button class="main" id="equip" ${C?"disabled":""}>${v&&S>=17?"\u0E43\u0E0A\u0E49\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21":C?"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E43\u0E19\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32":!v||!M.slot?"\u0E14\u0E39\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08":T?"\u0E16\u0E2D\u0E14\u0E2D\u0E2D\u0E01":"\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"}</button></div>`}`,an("inventoryBack").onclick=()=>{p(),x()},s?(an("keep").onclick=()=>{s=!1,x()},an("discard").onclick=()=>{t({cmd:"discard",id:S,confirm:!0}),p(),x()},an("keep").focus()):(an("askDrop")&&(an("askDrop").onclick=()=>{s=!0,x()}),an("equip").onclick=()=>v&&S>=17?t({cmd:"use",id:S,item:!0}):v&&M.slot?t({cmd:"gear",id:S,equip:!T}):e(2))}else{let M=(y,w)=>Lt.items[y].name.localeCompare(Lt.items[w].name),T=y=>qm(Lt.items[y])*100+Ki.indexOf(Lt.items[y].slot),v=[M,(y,w)=>T(y)-T(w),(y,w)=>Ju(w)-Ju(y),(y,w)=>Ku(w)-Ku(y)],E=[...g.owned.filter(y=>ji(y,g.job)),12,13,17,18,19].filter(y=>{let w=Lt.items[y];return h(y)&&(!a||qm(w)===a)&&(a!==2||!c||w.slot===c)}).sort((y,w)=>v[f](y,w)||M(y,w)),C=y=>{let w=Lt.items[y],R=g.gear.includes(y);return`<button class="stored ${R?"equipped":""}" data-item="${y}" data-gear="${y}" data-hint="${Li(w.name)}" aria-label="${Li(w.name)}${R?" \u0E2A\u0E27\u0E21\u0E2D\u0E22\u0E39\u0E48":""}">${u(y)}${w.slot?"":"<b>\xD7 "+h(y)+"</b>"}</button>`};A.innerHTML=`<div class="filters">${dM.map((y,w)=>`<button data-filter="${w}" aria-pressed="${a===w}">${y}</button>`).join("")}</div>
        <div class="sortRow">${a===2?`<select id="gearSlot" aria-label="\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"><option value="">\u0E17\u0E38\u0E01\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07</option>${Ki.map(y=>`<option ${c===y?"selected":""}>${y}</option>`).join("")}</select>`:`<small>${E.length} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23</small>`}
        <button id="sortBag">\u0E40\u0E23\u0E35\u0E22\u0E07\u0E15\u0E32\u0E21${Xm[f]}</button></div>
        ${E.length?`<div class="pack">${E.map(C).join("")}</div>`:'<p class="emptyBag">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E43\u0E19\u0E2B\u0E21\u0E27\u0E14\u0E19\u0E35\u0E49</p>'}
        <p>\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 \xB7 \u0E25\u0E32\u0E01\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48</p>`,A.querySelectorAll("[data-item]").forEach(y=>y.onclick=()=>d(+y.dataset.item)),A.querySelectorAll("[data-filter]").forEach(y=>y.onclick=()=>{a=+y.dataset.filter,c="",x()}),an("gearSlot")&&(an("gearSlot").onchange=y=>{c=y.target.value,x()}),an("sortBag").onclick=()=>{f=(f+1)%Xm.length,x()}}an("readout").scrollTop=0}function m(){let g=an("body");r=null,a=0,c="";let A=an("readout");A.addEventListener("click",M=>{Date.now()<o&&M.stopImmediatePropagation()},!0),g.onpointerdown=M=>{if(r||M.button!==0||M.target.closest("select"))return;o=0;let T=M.target.closest("[data-item]"),v=A.contains(M.target);if(!v&&!T)return;let E=T&&!s&&h(+T.dataset.item)?+T.dataset.item:null;M.target.setPointerCapture(M.pointerId),r={x:M.clientX,y:M.clientY,id:E,from:!!T?.hasAttribute("data-slot"),pid:M.pointerId,scroll:v,top:A.scrollTop,el:T}};let S=M=>{if(!r||M.pointerId!==r.pid)return;let T=r;if(r=null,!T.ghost&&!T.panning||(o=Date.now()+210,T.panning)||(T.ghost.remove(),g.classList.remove("dragging"),g.querySelectorAll(".valid,.over").forEach(E=>E.classList.remove("valid","over")),M.type!=="pointerup"))return;let v=document.elementFromPoint(M.clientX,M.clientY);if(v?.closest(".bio")){let E=v.closest("[data-slot]")?.dataset.slot;Lt.items[T.id].slot&&(E===void 0||Ki[E]===Lt.items[T.id].slot)&&t({cmd:"gear",id:T.id,equip:!0})}else T.from&&v?.closest("#readout")&&t({cmd:"gear",id:T.id,equip:!1})};g.onpointermove=M=>{if(!r||M.pointerId!==r.pid)return;if(!r.ghost){if(!r.panning&&Math.hypot(M.clientX-r.x,M.clientY-r.y)<8)return;if(r.scroll&&(r.panning||r.id===null||A.scrollHeight>A.clientHeight&&Math.abs(M.clientY-r.y)>Math.abs(M.clientX-r.x))){r.panning=!0,A.setPointerCapture(M.pointerId),A.scrollTop=r.top+r.y-M.clientY;return}if(r.id===null)return;r.el.setPointerCapture(M.pointerId);let v=r.ghost=document.createElement("div");v.className="held-item",v.innerHTML=u(r.id),g.append(v),g.classList.add("dragging"),g.querySelector('[data-slot="'+Ki.indexOf(Lt.items[r.id].slot)+'"]')?.classList.add("valid")}let T=g.getBoundingClientRect();r.ghost.style.transform="translate("+(M.clientX-T.left-31)+"px,"+(M.clientY-T.top-31)+"px)"},g.onpointercancel=g.onpointerup=S,g.onlostpointercapture=M=>{M.buttons||S(M)}}return{render:x,reset:p,ring:l,bind:m}}var xe=n=>document.getElementById(n),gM=["Inventory","Stats","Quests","Skills"],xM=["Inventory","Stats","Research log","Skills"],_M=n=>`<img class="tablet-icon" src="public/tablet-${n}.png" alt="" draggable="false">`,Yc=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function vM(){let n=["wind","water","fire","earth","spirit","holy","dark","neutral"],t=n.map(i=>`<th scope="col"><span>${jn[i].name}</span></th>`).join(""),e=n.map(i=>{let s=n.map(r=>{let o=Ii(i,r);return`<td data-factor="${o}">${o===1?"\u2013":o===.5?"\xBD":"\xD7"+o}</td>`});return`<tr><th scope="row">${rs(i)}</th>${s.join("")}</tr>`});return`<table><thead><tr><th>\u0E42\u0E08\u0E21\u0E15\u0E35 \u2193</th>${t}</tr></thead><tbody>${e.join("")}</tbody></table>`}function $m({view:n,client:t,self:e,close:i,navigate:s}){let r=n.options,o=t.send,a=0,c,f=!1,h=Ym(e,o,m),u=()=>{let T=e();xe("career").textContent=Rr[T.job],xe("owner").textContent=T.name,xe("level").textContent="Lv. "+T.lv;for(let v of["scandium","yttrium"])xe(v).textContent=Wc(t.wallet?.[v]);xe("mana")&&(xe("mana").textContent=Math.floor(T.energy)+" / "+Nn(T.lv)),xe("life")&&(xe("life").textContent=Math.ceil(T.hp)+" / "+Fn(T.lv))};function l(T){let v=e(),E=t.state.enemies.filter(w=>w.hp&&!!w.elite==(T===2)),C=v.lv+(T===2?3:0),y=w=>Math.max(0,w.level-C)*120+Math.hypot(w.x-v.x,w.z-v.z);return E.sort((w,R)=>y(w)-y(R))[0]}function d(){let T=e();xe("pageContent").innerHTML=`<div class="taskList">${Lt.quests.map(v=>{let E=T[v.field],C=E>=v.goal,y=v.id&&!C?l(v.id):null,w=y?" \xB7 "+Yc(Lt.monsters[y.type].name)+" Lv. "+y.level:"";return`<div class="record"><div class="row"><b>${Yc(v.name)}</b><strong>+${v.xp} XP</strong></div>
       <p>${Yc(v.objective)} \xB7 ${Math.min(E,v.goal)} / ${v.goal}${w}</p>
       <div class="row"><div class="meter"><i style="width:${Math.min(E/v.goal,1)*100}%"></i></div>
       <button class="main ${C?"hot":""}" ${v.id===0?'id="navigate"':""} data-job="${v.id}">${v.id===0?C?"\u0E44\u0E1B\u0E2A\u0E48\u0E07\u0E17\u0E35\u0E48\u0E10\u0E32\u0E19":"\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19":C?"\u0E23\u0E31\u0E1A\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25":y?v.id===2?"\u0E04\u0E49\u0E19\u0E2B\u0E32 Elite":"\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22":"\u0E23\u0E2D\u0E40\u0E01\u0E34\u0E14\u0E43\u0E2B\u0E21\u0E48"}</button></div></div>`}).join("")}</div><p>\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22\u0E41\u0E25\u0E49\u0E27 ${T.research} \u0E04\u0E23\u0E31\u0E49\u0E07 \xB7 \u0E2A\u0E48\u0E07 Elite Core \u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A Aether Ring</p>`,xe("navigate").onclick=s;for(let v of[1,2])document.querySelector('[data-job="'+v+'"]').onclick=()=>{let E=e(),C=Lt.quests[v];if(E[C.field]>=C.goal)o({cmd:"claim",id:v});else{let y=l(v);if(!y){A();return}o({cmd:"attack",id:y.id}),i()}}}function p(){let T=e();xe("pageContent").innerHTML=`<div class="row"><b>\u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D</b><strong>${T.sp} \u0E41\u0E15\u0E49\u0E21</strong></div>
      <div class="taskList">${Lt.skills.map(v=>`<div class="line">
       <div class="ability ability${v.id}">${Vc(v.id)}</div><div><b>${Yc(v.name)} \xB7 Lv. ${T.ranks[v.id]} / ${v.max_rank}</b> ${v.id===0||v.role==="active"?rs(Ei(T,v.id)):""}
        <p>${["\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E1E\u0E25\u0E31\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27","\u0E1F\u0E37\u0E49\u0E19 HP","\u0E1F\u0E37\u0E49\u0E19 SP","DEF 30 \u0E27\u0E34 +","\u0E42\u0E08\u0E21\u0E15\u0E35\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25"][v.id]} ${Qi(T,v.id)} \xB7 ${v.cost} SP \xB7 ${v.cooldown} \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35</p></div>
       <button class="main upgrade" ${T.sp<1||T.ranks[v.id]>=v.max_rank?"disabled":""}>${T.ranks[v.id]>=v.max_rank?"MAX":"+1"}</button></div>`).join("")}</div>
      <p>\u0E40\u0E21\u0E37\u0E48\u0E2D Base Level \u0E2B\u0E23\u0E37\u0E2D Skill Level \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E30\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21 \u0E2D\u0E31\u0E1B\u0E2A\u0E01\u0E34\u0E25\u0E44\u0E14\u0E49\u0E08\u0E19\u0E16\u0E36\u0E07\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14</p>`,document.querySelectorAll(".upgrade").forEach((v,E)=>v.onclick=()=>{o({cmd:"up",id:E}),v.disabled=!0})}function x(){let T=e(),v=yp(T),E=(C,y)=>`<div class="line"><span>${C}</span><b>${y}</b></div>`;xe("pageContent").innerHTML=`<details id="elementChart" ${f?"open":""}>
      <summary><span>\u0E18\u0E32\u0E15\u0E38\u0E2D\u0E32\u0E27\u0E38\u0E18 ${rs(Ei(T))}</span><span>\u0E15\u0E32\u0E23\u0E32\u0E07\u0E18\u0E32\u0E15\u0E38</span></summary>
      <p>\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E18\u0E32\u0E15\u0E38\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E41\u0E25\u0E30\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19 \u0E2A\u0E01\u0E34\u0E25\u0E42\u0E08\u0E21\u0E15\u0E35\u0E43\u0E0A\u0E49\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E2A\u0E01\u0E34\u0E25\u0E40\u0E2D\u0E07</p>
      ${vM()}
      <p>\u0E41\u0E16\u0E27\u0E04\u0E37\u0E2D\u0E1C\u0E39\u0E49\u0E42\u0E08\u0E21\u0E15\u0E35 \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C\u0E04\u0E37\u0E2D\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A \xB7 \xD72 \u0E2A\u0E2D\u0E07\u0E40\u0E17\u0E48\u0E32 \xB7 \xBD \u0E04\u0E23\u0E36\u0E48\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 \xB7 \xD70 \u0E44\u0E23\u0E49\u0E1C\u0E25 \xB7 \u2013 \u0E1B\u0E01\u0E15\u0E34</p>
    </details><h3>Basic Stats</h3>
      <div class="statGrid">${E("HP",'<span id="life"></span>')}${E("SP",'<span id="mana"></span>')}${E("Skill Lv. "+T.skillLevel,T.skillExp+" / "+Fs(T.skillLevel))}${E("XP",T.xp+" / "+Vr(T.lv))}
      ${E("ATK",v.atk)}${E("DEF",v.def)}${E("SPD",v.speed+"%")}${E("Skill Points",T.sp)}</div>
      <h3>Stats Info</h3><p>\u0E04\u0E48\u0E32\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19\u0E23\u0E27\u0E21\u0E40\u0E25\u0E40\u0E27\u0E25\u0E41\u0E25\u0E30\u0E2A\u0E01\u0E34\u0E25 + \u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E08\u0E32\u0E01\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C</p>
      ${Object.entries(Ac).map(([C,y])=>{let w={atk:v.atk,def:v.def,speed:v.speed,pulse:Qi(T,1),heal:Qi(T,2)}[C],R=Ji(T,C);return E(y,w-R+" + "+R+" = "+w)}).join("")}`,xe("elementChart").ontoggle=C=>{f=C.target.open},u()}function m(T){h.reset(),a=T,r.pose="idle",r.elevation=0,xe("sectionTitle").textContent=xM[T],document.querySelectorAll("[data-tab]").forEach(v=>v.setAttribute("aria-pressed",Number(v.dataset.tab)===T)),xe("mounts").hidden=T!==0,xe("pageContent").className="tab"+T,xe("readout").scrollTop=0,A()}let g=T=>[...T.gear,"/",T.sp,...T.ranks,T.lv,T.xp,T.stone,T.cores,T.kills,T.research,T.owned.length,T.job,T.ward,T.boost,...Object.values(T.stock),a===2?t.state.enemies.filter(v=>v.hp).length:0].join(":");function A(){c=g(e()),h.ring(),[h.render,x,d,p][a]()}function S(){xe("owner")&&(u(),g(e())!==c&&A())}function M(T=0){let v=["\u0E25\u0E32\u0E40\u0E27\u0E19\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E1F\u0E49\u0E32\u0E17\u0E30\u0E40\u0E25","\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C","\u0E01\u0E38\u0E2B\u0E25\u0E32\u0E1A","\u0E2D\u0E33\u0E1E\u0E31\u0E19","\u0E01\u0E23\u0E21\u0E17\u0E48\u0E32","\u0E1E\u0E25\u0E31\u0E21\u0E25\u0E32\u0E22\u0E08\u0E38\u0E14","\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C\u0E25\u0E32\u0E22\u0E17\u0E32\u0E07","\u0E14\u0E34\u0E19\u0E40\u0E1C\u0E32","\u0E2A\u0E19\u0E17\u0E30\u0E40\u0E25","\u0E44\u0E2D\u0E23\u0E34\u0E2A","\u0E2B\u0E21\u0E2D\u0E01\u0E04\u0E23\u0E32\u0E21","\u0E27\u0E07\u0E42\u0E04\u0E08\u0E23","\u0E15\u0E32\u0E23\u0E32\u0E07\u0E2B\u0E21\u0E32\u0E01\u0E23\u0E38\u0E01","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E17\u0E23\u0E32\u0E22","\u0E2B\u0E21\u0E39\u0E48\u0E14\u0E32\u0E27"],E=Be("tabletTheme",0);xe("panel").dataset.theme=E,xe("body").innerHTML=`
    ${Hc}
    <div class="case"><div class="screen">
      <header><h2><img src="public/reo.svg" alt="">My Tablet<button id="skinPicker" aria-label="\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15" data-hint="\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15" popovertarget="skins">${kr("palette")}</button></h2>
      <section id="skins" popover="auto" aria-label="\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">
        <strong>\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15</strong>
        <div class="themes">${v.map((y,w)=>`<button data-theme="${w}" aria-pressed="${w===E}">${y}</button>`).join("")}</div>
      </section>
      <nav>${gM.map((y,w)=>`<button data-tab="${w}">${kr(["bag","character","quest","skills"][w])}${y}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${Ce("close")}</button></header>
      <div class="readings">
        <section class="bio">
          <div class="pilot"><div class="row"><strong id="owner"></strong><b id="level"></b></div><span id="career"></span></div>
          <div class="studio"><canvas id="studio" width="530" height="780"></canvas>
          <div id="mounts"></div></div>
        </section>
        <section id="readout"><div class="readout-title row"><h3 id="sectionTitle"></h3><div id="wallet">${["Scandium","Yttrium"].map(y=>`<div>${_M(y.toLowerCase())}<b id="${y.toLowerCase()}"></b> <span>${y}</span></div>`).join('<i aria-hidden="true">|</i>')}</div></div>
        <div id="pageContent"></div></section>
      </div>
    </div></div>`;let C=xe("skins");C.onbeforetoggle=y=>{if(y.newState!=="open")return;let w=xe("skinPicker").getBoundingClientRect();C.style.left=Math.max(10,Math.min(innerWidth-356,w.left-16))+"px",C.style.top=w.bottom+7+"px"},C.onclick=y=>{let w=y.target.closest("button[data-theme]");if(w){wn("tabletTheme",Number(w.dataset.theme)),xe("panel").dataset.theme=w.dataset.theme;for(let R of C.querySelectorAll("button"))R.setAttribute("aria-pressed",R===w)}},h.bind(),r.angle=0,r.studio=!0,o({cmd:"tablet",open:!0}),xe("sleep").onclick=i,document.querySelectorAll("[data-tab]").forEach(y=>y.onclick=()=>m(Number(y.dataset.tab))),u(),m(T)}return{open:M,update:S}}var mt=n=>document.getElementById(n);function Zm(n,t,e,i,s,r){let o=mt("panel"),a=mt("body"),c=n.options,f=Vm(t,e,i),h=t.send,u="",l;function d(D=!1){l=Wm(D,t,e,x,p)}function p(){if(u!=="tablet"||matchMedia("(prefers-reduced-motion: reduce)").matches)return o.close();o.classList.contains("lowering")||(o.classList.add("lowering"),Promise.allSettled(o.getAnimations().map(D=>D.finished)).then(()=>o.close()))}o.oncancel=D=>{D.preventDefault(),p()};function x(D,_,b){a.onpointerdown=a.onpointermove=a.onpointerup=a.onpointercancel=a.onlostpointercapture=null,u=D,o.className=D,o.querySelector("h2").textContent=_,a.innerHTML=b,o.open||o.showModal(),window.dispatchEvent(new Event("stopmovement"))}mt("close").onclick=p,o.onclose=()=>{u==="tablet"&&h({cmd:"tablet",open:!1}),c.studio=!1,u="",l=null,a.innerHTML=""},o.onclick=D=>{if(D.target.closest("#skins"))return;let _=o.getBoundingClientRect();(D.clientX<_.left||D.clientX>_.right||D.clientY<_.top||D.clientY>_.bottom)&&p()};function m(){let D=e();if(D.stone>=Lt.quests[0].goal)h({cmd:"lab"});else{let _=t.state.nodes.filter(b=>b.time<=0).sort((b,P)=>Vt(b,D)-Vt(P,D))[0];_?h({cmd:"collect",id:_.id}):i("\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E15\u0E31\u0E27\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}p()}let g=$m({view:n,client:t,self:e,close:p,navigate:m});function A(D){x("tablet","My Tablet",""),g.open(D)}let S=()=>A(0),M=S,T=()=>A(2),v=()=>A(3);function E(){let D=e().area;x("mapPanel",Lt.maps[D].name,`
      <canvas id="largeMap" width="760" height="880"></canvas>
      <p>\u0E41\u0E15\u0E30\u0E1A\u0E19\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19 \u0E27\u0E07\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E04\u0E37\u0E2D\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E01\u0E31\u0E1A\u0E10\u0E32\u0E19</p>
      <button class="main" id="home">\u0E01\u0E25\u0E31\u0E1A Gadolinium Base</button>`),mt("home").onclick=()=>{h({cmd:"home"}),p()},mt("largeMap").onclick=_=>{let b=_.target.getBoundingClientRect(),P=Math.min(b.width/760,b.height/880)*(D?760/34:10),N=(_.clientX-b.left-b.width/2)/P,O=(_.clientY-b.top-b.height/2)/P+(D?88:-13),k=gn[D],Z=Vt({x:N,z:O},k)<2.6?k:{x:N,z:O};h({cmd:"go",...Z}),n.markerAt(Z),p()}}function C(){let D=e(),_=(b,P)=>P.map((N,O)=>`<button class="swatch ${D[b]===O?"current":""}" data-field="${b}" data-choice="${O}" style="background:${N}" aria-label="${b} ${O+1}"></button>`).join("");mt("appearance").innerHTML=`<div class="col">
      <div class="row"><input id="name" maxlength="14" aria-label="\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19"><button id="rename" class="main">\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D</button></div>
      <div class="line">\u0E0A\u0E38\u0E14\u0E2A\u0E33\u0E23\u0E27\u0E08<div class="row">${_("suit",ns.map(b=>b[0]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E21<div class="row">${_("hairId",zo.map(b=>b[1]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E34\u0E27<div class="row">${_("skin",is)}</div></div>
      ${[["haircut","\u0E17\u0E23\u0E07\u0E1C\u0E21",Lr],["faceId","\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32",Dr],["job","\u0E2D\u0E32\u0E0A\u0E35\u0E1E",Rr]].map(([b,P,N])=>`<div class="line picker"><label for="${b}">${P}</label><div>
        <button aria-label="${P}\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32" data-step="-1">${Ce("back")}</button>
        <select id="${b}">${N.map((O,k)=>'<option value="'+k+'" '+(k===D[b]?"selected":"")+">"+(b==="job"?"":String(k+1).padStart(2,"0")+" \xB7 ")+O+"</option>").join("")}</select>
        <button aria-label="${P}\u0E16\u0E31\u0E14\u0E44\u0E1B" data-step="1">${Ce("next")}</button></div></div>`).join("")}
      <button class="main hot" id="done">\u0E01\u0E25\u0E31\u0E1A\u0E2A\u0E39\u0E48\u0E40\u0E01\u0E21</button></div>`;for(let b of["haircut","faceId","job"]){let P=mt(b);P.onchange=()=>h(b==="job"?{cmd:b,id:+P.value}:{cmd:"look",[b]:+P.value});for(let N of P.parentNode.querySelectorAll("button"))N.onclick=()=>{P.selectedIndex=(P.selectedIndex+ +N.dataset.step+P.length)%P.length,P.onchange()}}mt("name").value=D.name,mt("rename").onclick=()=>{let b=mt("name").value.trim();Xo(b)?(h({cmd:"look",name:b}),mt("rename").textContent="\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27"):(mt("name").setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),mt("name").reportValidity())},mt("name").oninput=()=>{mt("name").setCustomValidity(""),mt("rename").textContent="\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D"},mt("done").onclick=p,document.querySelectorAll(".swatch").forEach(b=>b.onclick=()=>{let{field:P,choice:N}=b.dataset;h({cmd:"look",[P]:Number(N)}),b.parentElement.querySelector(".current")?.classList.remove("current"),b.classList.add("current")})}function y(){x("prefs","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32",`
      <nav class="choices">${["\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B","\u0E20\u0E32\u0E1E","\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E1A\u0E31\u0E0D\u0E0A\u0E35"].map((N,O)=>'<button data-pref="'+O+'">'+N+"</button>").join("")}</nav>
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
      <p>\u0E04\u0E25\u0E34\u0E01\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19\u0E04\u0E35\u0E22\u0E4C\u0E25\u0E31\u0E14 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E41\u0E01\u0E49\u0E44\u0E02 \u0E41\u0E16\u0E27\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E30\u0E21\u0E35\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E08\u0E30\u0E43\u0E0A\u0E49\u0E41\u0E17\u0E19\u0E1B\u0E38\u0E48\u0E21\u0E40\u0E14\u0E34\u0E21 \u0E01\u0E14\u0E25\u0E39\u0E01\u0E28\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E14\u0E49\u0E15\u0E25\u0E2D\u0E14</p></section>`),C();let D=["general","graphics","sound","account"];function _(N){D.forEach((O,k)=>mt(O).hidden=k!==N);for(let O of a.querySelectorAll("[data-pref]"))O.setAttribute("aria-pressed",+O.dataset.pref===N)}for(let N of a.querySelectorAll("[data-pref]"))N.onclick=()=>_(+N.dataset.pref);_(0),mt("weather").checked=c.weather,mt("weather").onchange=N=>{c.weather=N.target.checked,wn("weather",c.weather)};function b(){mt("audio").innerHTML=Ce(r.enabled?"audio":"mute")+" \u0E40\u0E2A\u0E35\u0E22\u0E07\u0E40\u0E01\u0E21 <b>"+(r.enabled?"ON":"OFF")+"</b>",mt("audio").setAttribute("aria-pressed",r.enabled)}b(),mt("audio").onclick=()=>{r.enabled=!r.enabled,wn("sound",r.enabled),b(),s(580,822)},mt("volume").value=r.volume*100,mt("volume").oninput=N=>{r.volume=+N.target.value/100,wn("volume",r.volume)},mt("quality").value=c.quality,mt("quality").onchange=N=>{c.quality=N.target.value,n.resize(),wn("quality",c.quality)},mt("leftTurn").onclick=()=>c.yaw-=Math.PI/4,mt("rightTurn").onclick=()=>c.yaw+=Math.PI/4;function P(N){c.zoomPercent=mc(N),mt("zoom").textContent=c.zoomPercent+"%"}P(c.zoomPercent),mt("reset").onclick=()=>{P(100),c.yaw=0},mt("minus").onclick=()=>P(c.zoomPercent-20),mt("plus").onclick=()=>P(c.zoomPercent+20)}let w={bag:M,skills:v,profile:S,character:()=>A(1),quest:T,settings:y,radar:E,party:()=>f.openGroup("party"),guild:()=>f.openGroup("guild")};for(let[D,_]of Object.entries(w))mt(D).onclick=_;function R(){if(f.update(),!o.open)return;if(l)return l();let D=e();u==="tablet"&&g.update(),u==="mapPanel"&&zc(mt("largeMap"),t.state,D,0,!0),u==="prefs"&&(mt("online").textContent=t.mode==="online"?t.state.players.length+" \u0E04\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C":"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27")}return{update:R,line:f.line,app:d}}var $e=n=>document.getElementById(n),ju=[["haircut","\u0E17\u0E23\u0E07\u0E1C\u0E21",Lr],["faceId","\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32",Dr],["hairId","\u0E2A\u0E35\u0E1C\u0E21",["\u0E21\u0E48\u0E27\u0E07","\u0E01\u0E23\u0E21\u0E17\u0E48\u0E32","\u0E2A\u0E49\u0E21"],zo.map(n=>n[1])],["skin","\u0E2A\u0E35\u0E1C\u0E34\u0E27",["\u0E1E\u0E35\u0E0A","\u0E19\u0E49\u0E33\u0E1C\u0E36\u0E49\u0E07","\u0E19\u0E49\u0E33\u0E15\u0E32\u0E25\u0E40\u0E02\u0E49\u0E21","\u0E04\u0E23\u0E35\u0E21"],is],["suit","\u0E0A\u0E38\u0E14\u0E2A\u0E33\u0E23\u0E27\u0E08",["\u0E04\u0E23\u0E35\u0E21","\u0E1F\u0E49\u0E32","\u0E21\u0E48\u0E27\u0E07","\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E07"],ns.map(([n,,t])=>"linear-gradient(135deg,"+n+" 65%,"+t+" 65%)")]],yM=n=>String(n).padStart(2,"0");function Jm(n,t){let e=$e("dressForm"),i=$e("model"),s=$e("dressName"),r=$e("enterGame"),o=t.preview,a={...o},c,f,h=!1,u={angle:.22,close:!1},l=[];for(let[m,g,A,S]of ju){let E=function(C,y){let w=document.createElement("button");return w.type="button",w.setAttribute("aria-label",C),w.title=C,w.onclick=y,v.append(w),w},M=document.createElement("div");M.setAttribute("role","group"),M.setAttribute("aria-label",g);let T=document.createElement("span");T.textContent=g;let v=document.createElement("div");if(M.append(T,v),$e("dressOptions").append(M),S){v.className="dyes";let C=A.map((y,w)=>{let R=E(g+" "+y,()=>{a[m]=w,d()});return R.style.background=S[w],R});l.push(()=>C.forEach((y,w)=>y.setAttribute("aria-pressed",a[m]===w)))}else{v.className="cycle";let C=w=>{a[m]=(a[m]+w+A.length)%A.length,d()};E(g+"\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",()=>C(-1)).innerHTML=Ce("back");let y=document.createElement("select");y.setAttribute("aria-label",g),A.forEach((w,R)=>y.add(new Option(yM(R+1)+"  \xB7  "+w,R))),y.onchange=()=>{a[m]=+y.value},v.append(y),E(g+"\u0E16\u0E31\u0E14\u0E44\u0E1B",()=>C(1)).innerHTML=Ce("next"),l.push(()=>y.value=a[m])}}function d(){for(let m of l)m()}s.oninput=()=>{s.setCustomValidity(""),$e("nameLength").textContent=s.value.length+"/14"};function p(m){u.close=m,u.angle=m?0:.22,i.parentElement.classList.toggle("closeup",m),$e("detail").setAttribute("aria-pressed",m),$e("detail").innerHTML=m?"\u0E14\u0E39\u0E40\u0E15\u0E47\u0E21\u0E15\u0E31\u0E27":Ce("inspect")+" \u0E14\u0E39\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32"}function x(){a={...o},s.value=o.name,s.oninput(),p(!1),d()}return $e("restore").onclick=x,$e("shuffle").onclick=()=>{for(let[m,,g]of ju)a[m]=Math.floor(Math.random()*g.length);d()},$e("turnLeft").onclick=()=>u.angle-=Math.PI/4,$e("turnRight").onclick=()=>u.angle+=Math.PI/4,$e("detail").onclick=()=>p(!u.close),i.onpointerdown=m=>{!m.isPrimary||m.button!==0||(i.setPointerCapture(m.pointerId),c={id:m.pointerId,x:m.clientX,angle:u.angle})},i.onpointermove=m=>{c?.id===m.pointerId&&(u.angle=c.angle+(m.clientX-c.x)*Math.PI*2/i.clientWidth)},i.onlostpointercapture=()=>{c=null},e.onsubmit=m=>{if(m.preventDefault(),h||t.mode==="reconnecting")return;let g=s.value.trim();if(!Xo(g)){s.setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),s.reportValidity();return}h=!0,e.inert=!0,r.textContent="\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u2026";let A={name:g};for(let[S]of ju)A[S]=a[S];t.enter(A)},x(),$e("load").hidden=!0,$e("wardrobe").hidden=!1,m=>{if(f!==t.mode){f=t.mode;let M=$e("dressMode");M.textContent={online:"\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C",solo:"\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27",reconnecting:"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48\u2026",entering:"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u2026"}[f],M.dataset.mode=f,r.disabled=f==="reconnecting"||h}if(o!==t.preview){let M=JSON.stringify(o)!==JSON.stringify(t.preview);o=t.preview,M&&x()}let g=Math.min(2,devicePixelRatio),A=Math.round(i.clientWidth*g),S=Math.round(i.clientHeight*g);!A||!S||((i.width!==A||i.height!==S)&&(i.width=A,i.height=S),n.dress(a,m,$e("avatar"),i,u))}}wm();var MM=Hm(),bM=Gm(),Re;try{Re=bm(mt("game"))}catch(n){throw mt("load").textContent="\u0E40\u0E1B\u0E34\u0E14\u0E09\u0E32\u0E01 3D \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E42\u0E1B\u0E23\u0E14\u0E43\u0E0A\u0E49\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E17\u0E35\u0E48\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A WebGL 2",n}var ze=Re.options;ze.weather=Be("weather",!0);ze.quality=Be("quality",ze.quality);Re.resize();var s0=matchMedia("(pointer:coarse)").matches||innerWidth<740,Ni,Zc={enabled:Be("sound",!0),volume:Be("volume",1)};function Di(n,t=n,e=.137,i=.063){if(!Zc.enabled||!Zc.volume||!Ni)return;i*=Zc.volume;let s=Ni.createOscillator(),r=Ni.createGain(),o=Ni.currentTime;s.type="sine",s.frequency.setValueAtTime(n,o),s.frequency.exponentialRampToValueAtTime(t,o+e),r.gain.setValueAtTime(.001,o),r.gain.exponentialRampToValueAtTime(i,o+.011),r.gain.exponentialRampToValueAtTime(.001,o+e),s.connect(r).connect(Ni.destination),s.start(),s.stop(o+e)}function r0(){!Ni&&window.AudioContext&&(Ni=new AudioContext),Ni?.state==="suspended"&&Ni.resume()}addEventListener("pointerdown",n=>{r0(),n.target.closest("button")&&Di(480,760,.096,.036)});var ce=Lm(SM),Yo,ri=ce.send,_n=()=>ce.state?.players.find(n=>n.id===ce.id),$r=Zm(Re,ce,_n,Zr,Di,Zc),o0=zm(_n,ri,()=>$r.app()),Ui=null,Jc=!1,Km="",jm=0,$o=new Map;function Zr(n){let t=document.createElement("div");t.className="notice",t.textContent=n,mt("notices").appendChild(t),mt("notices").childElementCount>3&&mt("notices").firstChild.remove(),setTimeout(()=>t.remove(),2500)}function Wr(n,t,e,i,s,r){let o=$o.get(n);o||(o=document.createElement("div"),o.className="label "+t,mt("labels").appendChild(o),$o.set(n,o)),o.dataset.text!==e&&(o.textContent=e,o.dataset.text=e);let a=Re.place(i,r,s);return o.style.transform="translate("+Math.round(a.x)+"px,"+Math.round(a.y)+"px) translate(-50%,-100%)",o.hidden=!1,o}function SM(n){if(n.kind==="chat"){$r.line(n);return}if(!(n.id!==ce.id&&n.kind!=="damage"&&n.kind!=="pulse")&&(["xp","skillxp","level","loot","info"].includes(n.kind)&&$r.line(n),n.kind!=="skillxp"&&(Re.effect(n),n.kind!=="defeat")))if(["xp","damage","hurt","heal","immune"].includes(n.kind)){let t=Symbol(),e=Wr(t,"gain "+n.kind,n.text,n.x,n.kind==="damage"?1.82:n.kind==="xp"?3.63:3,n.z);(n.kind==="damage"||n.kind==="hurt")&&Sm(e,n),setTimeout(()=>{$o.delete(t),e.remove()},950),n.kind==="damage"&&Di(234,57,.158,.114),n.kind==="hurt"&&Di(166,85),n.kind==="heal"&&Di(315,977,.39)}else n.kind==="pulse"?Di(877,155,.393):(Zr(n.text),(n.kind==="level"||n.kind==="loot")&&(Di(661,674),setTimeout(()=>Di(891,948,.2),127),n.kind==="level"&&setTimeout(()=>Di(1347,1350,.4),266)))}function wM(n){if(n.dead||n.mining!=null)return null;if(n.sit)return{cmd:"tentApp",text:"\u0E41\u0E15\u0E48\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C"};let t=gn[n.area];if(Vt(n,t)<5)return{cmd:"go",x:t.x,z:t.z,text:"\u0E44\u0E1B "+Lt.maps[1-n.area].name};let e=ce.state.nodes.find(i=>!i.time&&Vt(i,n)<2.07);return e?{cmd:"collect",id:e.id,text:"\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:Vt(n,ue)<2.37&&n.stone>=Lt.quests[0].goal?{cmd:"lab",text:"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:null}mt("action").onclick=()=>{Ui?.cmd==="tentApp"?$r.app(!0):Ui&&ri(Ui)};function a0(n,t){!_n()||_n().dead||(ri(n===2?{cmd:"heal"}:{cmd:"attack",id:t,skill:n}),n!==2&&$n(_n())&&Zr("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22"))}mt("sit").onclick=()=>ri({cmd:"sit"});var ai=mt("game"),Qm=Um(ai),Qn=null,en=null,Xr=null,os=null;function c0(n,t){if(_n()?.area)return null;let e=null,i=1/0,s=(r,o,a)=>{if(r.hp===0||r.time>0)return;let c=Re.place(r.x,r.z,o),f=Re.place(r.x,r.z,0),h=Math.max(s0?24:12,Math.abs(f.y-c.y)*a),u=Math.hypot((c.x-n)*1.19,c.y-t)/h;u<=1&&u<i&&(i=u,e=r)};for(let r of ce.state.enemies)s(r,r.elite?1.12:.828,1.22);for(let r of ce.state.nodes)s(r,.71,1.17);return s(ue,1,.78),e}var oi=new Map,t0;function tf(n){ze.zoomPercent=mc(n);let t=mt("zoomBadge");t.textContent="\u0E0B\u0E39\u0E21 "+ze.zoomPercent+"%",t.hidden=!1,clearTimeout(t0),t0=setTimeout(()=>t.hidden=!0,1200)}var Yr,l0=()=>{let[n,t]=oi.values();return Math.hypot(n.x-t.x,n.y-t.y)};ai.oncontextmenu=n=>n.preventDefault();ai.onpointerdown=n=>{if(n.pointerType==="touch"&&(oi.set(n.pointerId,{x:n.clientX,y:n.clientY}),oi.size>=2)){Qn=null,Yr={size:Math.max(l0(),8),zoom:ze.zoomPercent};return}n.button===2?(Qn=null,en={x:n.clientX,y:n.clientY,yaw:ze.yaw,moved:!1},ai.setPointerCapture(n.pointerId)):n.button===0&&_n()&&(n.pointerType==="mouse"?(Qn=null,h0(n.clientX,n.clientY)):Qn=[n.clientX,n.clientY])};ai.onpointermove=n=>{if(oi.has(n.pointerId)&&oi.set(n.pointerId,{x:n.clientX,y:n.clientY}),Yr&&oi.size>=2){let t=Yr.zoom*l0()/Yr.size;Math.abs(t-ze.zoomPercent)>=20/2+2&&tf(t)}en&&(Math.hypot(n.clientX-en.x,n.clientY-en.y)>5&&(en.moved=!0),en.moved&&(ze.yaw=en.yaw-(n.clientX-en.x)*.008)),n.pointerType==="mouse"&&(Xr={x:n.clientX,y:n.clientY})};ai.onpointerleave=()=>{Xr=null};ai.onlostpointercapture=ai.onpointercancel=n=>{oi.delete(n.pointerId),oi.size<2&&(Yr=null),en=null,Qn=null};ai.onpointerup=n=>{if(oi.delete(n.pointerId),oi.size<2&&(Yr=null),en||n.button!==0){let i=n.clientX,s=n.clientY;en&&!en.moved&&n.button===2?_n()?.sit&&Re.onTent(ce.id,i,s)?(os=null,$r.app(!0)):os&&n.timeStamp-os.at<420&&Math.hypot(i-os.x,s-os.y)<12?(ze.yaw=0,tf(100),os=null):os={x:i,y:s,at:n.timeStamp}:os=null,en=null,Qn=null;return}if(!Qn||!_n())return;let t=n.clientX,e=n.clientY;if(Math.hypot(Qn[0]-t,Qn[1]-e)>20){Qn=null;return}Qn=null,h0(t,e)};function h0(n,t){Jr.size&&Kc();let e=gn[_n().area],i=Re.place(e.x,e.z,1.35),s=Re.place(e.x,e.z),r=Math.hypot(i.x-n,i.y-t)<Math.abs(s.y-i.y)*1.2?e:Re.unproject(n,t),o=c0(n,t);o?o===ue?_n().stone<Lt.quests[0].goal?mt("quest").click():ri({cmd:"lab"}):o.hp?a0(0,o.id):ri({cmd:"collect",id:o.id}):(ri({cmd:"go",x:r.x,z:r.z}),Re.markerAt(r))}ai.onwheel=n=>{n.deltaY&&tf(ze.zoomPercent-Math.sign(n.deltaY)*20)};var Jr=new Set,TM=["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"],as=mt("pad"),qr=null,e0="",Qu=0;function Zo(n=!1){let t=(f,h)=>Jr.has(f)||Jr.has(h)?1:0,e=qr?.x??t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),i=qr?.z??t("KeyS","ArrowDown")-t("KeyW","ArrowUp"),s=qr?.run??!!t("ShiftLeft","ShiftRight"),r=e*Math.cos(ze.yaw)+i*Math.sin(ze.yaw),o=i*Math.cos(ze.yaw)-e*Math.sin(ze.yaw),a={cmd:"move",x:r,z:o,run:s},c=r||o?JSON.stringify(a):"";c===e0&&(!c||performance.now()-Qu<186)||!n&&qr&&performance.now()-Qu<47||(e0=c,Qu=performance.now(),ri(a))}function Kc(){Jr.clear(),qr=null,as.firstElementChild.style.transform="",Zo(!0)}function u0(n){let t=as.getBoundingClientRect(),e=t.width*.364,i=(n.clientX-t.left-t.width/2)/e,s=(n.clientY-t.top-t.height/2)/e,r=Math.hypot(i,s),o=Math.max(1,r);qr={x:i/o,z:s/o,run:r>.76},as.firstElementChild.style.transform="translate("+i/o*e+"px,"+s/o*e+"px)",Zo()}as.onpointerdown=n=>{as.setPointerCapture(n.pointerId),u0(n)};as.onpointermove=n=>{as.hasPointerCapture(n.pointerId)&&u0(n)};as.onlostpointercapture=Kc;addEventListener("blur",Kc);addEventListener("stopmovement",Kc);addEventListener("keydown",n=>{if(!_n()||mt("panel").open||n.target.closest("input,select,textarea")||n.ctrlKey||n.altKey||n.metaKey)return;if(r0(),o0.press(n)){n.preventDefault();return}if(TM.includes(n.code)){n.preventDefault(),Jr.add(n.code),Zo();return}if(n.repeat)return;if(n.code==="Space"){n.preventDefault(),a0(0,_n().selected??void 0);return}if(n.code==="Escape"&&!mt("chatBox").hidden){mt("chat").click();return}if(n.code==="KeyZ"){n.preventDefault(),ri({cmd:"pickup"});return}let t={KeyX:"sit",KeyB:"bag",KeyV:"skills",KeyN:"quest",KeyM:"party",Comma:"guild",KeyC:"character",Enter:"chat",Escape:"settings",KeyF:"action"}[n.code];t&&(n.preventDefault(),mt(t).click())});addEventListener("keyup",n=>{Jr.delete(n.code)&&Zo()});var ke=(n,t)=>{mt(n).textContent!==t&&(mt(n).textContent=t)},$c=!1;function AM(n){let t=s0||innerWidth<740;Jc||(mt("load").hidden=!0,mt("hud").hidden=!1,Jc=!0,jm=performance.now()),Km!==ce.mode&&(ce.mode==="reconnecting"&&Zr("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48\u2026"),ce.mode==="solo"&&location.protocol!=="file:"&&Zr("\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27"),Km=ce.mode),mt("tip").dataset.narrow!==String(t)&&(mt("tip").dataset.narrow=t,mt("tip").innerHTML=t?"\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E08\u0E2D\u0E22\u0E0B\u0E49\u0E32\u0E22":"<kbd>W A S D</kbd> \u0E40\u0E14\u0E34\u0E19 &nbsp; <kbd>Shift</kbd> \u0E27\u0E34\u0E48\u0E07 &nbsp; \xB7 &nbsp; \u0E04\u0E25\u0E34\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19"),mt("tip").style.opacity=n.walk>.25||n.sit||performance.now()-jm>17e3?0:1,ke("playerName",n.name),ke("jobName",Rr[n.job]),o0.update(n);let e=Xr&&!en&&!mt("panel").open&&c0(Xr.x,Xr.y);bM(e?.item!=null?Lt.items[e.item].name:null),(Xr||en)&&!mt("panel").open?Qm(en?"rotate":e?.hp?"enemy":e&&e!==ue?"loot":"hand",performance.now()):Qm("hand",0),ke("cash",Wc(ce.wallet?.scandium)),ke("lv","Base Lv. "+n.lv),ke("skillLevel","Skill Lv. "+n.skillLevel),ke("hp",Math.ceil(n.hp)+" / "+Fn(n.lv)),ke("energy",Math.floor(n.energy)+" / "+Nn(n.lv)),ke("buffs",[n.ward?"DEF +"+n.ward+" \u2022 "+Math.ceil(n.wardTime)+"s":"",n.boost?"ATK +"+n.boost+" \u2022 "+Math.ceil(n.boostTime)+"s":""].filter(Boolean).join("   ")),mt("buffs").hidden=!(n.ward||n.boost);for(let[o,a,c]of[["hp",n.hp,Fn(n.lv)],["energy",n.energy,Nn(n.lv)],["xp",n.xp,Vr(n.lv)],["skillExp",n.skillExp,Fs(n.skillLevel)]]){let f=100*a/c,h=mt(o);h.parentElement.querySelector("i").style.width=f+"%",o==="xp"||o==="skillExp"?ke(o,f.toFixed(2).padStart(5,"0")+"%"):h.parentElement.style.setProperty("--shade",Math.max(0,1-f/65))}let i=ce.state.sky,s=ce.state.enemies[n.selected];if(mt("target").hidden=!s?.hp,s?.hp){let o=Lt.monsters[s.type];ke("monsterName",(s.elite?"\u2605 ":"")+o.name+" \u2022 Lv. "+s.level);let a=jn[s.element]??jn.neutral,c=Ii(Ei(n),s.element);ke("monsterElement",a.name),mt("monsterElement").style.setProperty("--element",a.color),ke("matchup","\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34 "+c*100+"%"),mt("matchup").dataset.factor=c,ke("monsterHP",s.hp+" / "+s.max),ke("affinity",(o.nocturnal?"\u263E":"\u2600")+(Uc(o,i)?" ATK +10%":" ATK \u221210%")),mt("target").querySelector("i").style.width=s.hp/s.max*100+"%"}if(MM(i),mt("quest").classList.toggle("ready",Lt.quests.some(o=>n[o.field]>=o.goal)),ke("location",Lt.maps[n.area].name),mt("location").dataset.zone=$n(n)?"base":"wild",mt("sp").hidden=n.sp===0,ke("sp",String(n.sp)),n.sit!==$c&&($c=n.sit,mt("sit").setAttribute("aria-label",$c?"\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C":"\u0E01\u0E32\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C\u0E1E\u0E31\u0E01\u0E1F\u0E37\u0E49\u0E19"),mt("sit").setAttribute("aria-pressed",$c)),Ui=wM(n),mt("action").hidden=!Ui,Ui&&mt("action").dataset.label!==Ui.text){mt("action").dataset.label=Ui.text;let o=document.createElement("kbd");o.textContent="F",mt("action").replaceChildren(o,Ui.text)}mt("respawn").hidden=!n.dead,n.dead&&ke("respawn","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E43\u0E19 "+Math.ceil(n.dead)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35"),zc(mt("minimap"),ce.state,n,ze.yaw);let r=mt("minimap").offsetWidth*.36;mt("north").style.transform="translate("+Math.sin(ze.yaw)*r+"px,"+-Math.cos(ze.yaw)*r+"px)",$r.update()}function EM(n,t,e){let i="drop"+n.id,s=Wr(i,"pile","",n.x,.05,n.z),r=s.firstElementChild;if(!r){r=document.createElement("button");let h=n.items[0].item;r.innerHTML="<small></small><span>"+Hr(h)+"</span>",r.dataset.hint=Lt.items[h].name,r.onclick=()=>{r.dataset.state==="locked"?Zr("\u0E2A\u0E07\u0E27\u0E19\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E17\u0E33\u0E14\u0E32\u0E40\u0E21\u0E08\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 \u2022 "+r.firstChild.textContent):ri({cmd:"pickup",id:n.id})},s.appendChild(r)}let o=Re.place(n.x,n.z,.05),a=o.x,c=o.y;for(let h of[0,60,-60,120,-120]){let u=e.filter(x=>o.y+h>=x.top&&o.y+h<=x.bottom),l=x=>u.every(m=>Math.abs(x-m.x)>=m.gap);if(l(o.x)){c=o.y+h;break}let p=u.flatMap(x=>[x.x-x.gap-1,x.x+x.gap+1]).filter(x=>x>=42&&x<=innerWidth-42&&l(x)).sort((x,m)=>Math.abs(x-o.x)-Math.abs(m-o.x))[0];if(p!==void 0){a=p,c=o.y+h;break}}e.push({x:a,top:c-58,bottom:c+58,gap:82}),s.style.translate=Math.round(a-o.x)+"px "+Math.round(c-o.y)+"px";let f=n.owner==null?"public":n.owner===t.id?"mine":"locked";if(r.dataset.state!==f||r.dataset.seconds!==String(n.seconds)){r.dataset.state=f,r.dataset.seconds=n.seconds;let h=f==="public"?n.seconds:n.seconds-zr+Bc,u=f==="locked"?"\u0E23\u0E2D":f==="mine"?"\u0E02\u0E2D\u0E07\u0E40\u0E23\u0E32":"\u0E17\u0E38\u0E01\u0E04\u0E19";r.firstChild.textContent=u+" \xB7 "+h+" \u0E27\u0E34",r.setAttribute("aria-label",r.dataset.hint+" \u2022 "+u+" "+h+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35")}return i}function CM(n){let t=new Set;if(mt("gather").hidden=n.mining==null,n.mining!=null){let i=ce.state.nodes[n.mining];mt("gatherBar").value=1-n.action/i.duration,ke("gatherTime",(Math.ceil(n.action*10)/10).toFixed(1)+" \u0E27\u0E34")}if(!n.area&&ce.state.ground?.length){let{x:i,y:s,z:r}=Re.actors.get(n.id).group.position,o=Re.place(i,r,s),a=Re.place(i,r,s+2.65).y,c=[{x:o.x,top:a,bottom:o.y+52,gap:Math.min(79,38+(o.y-a)*.2)}];for(let f of ce.state.ground)Vt(n,f)<16&&t.add(EM(f,n,c))}let e=gn[n.area];Vt(n,e)<12&&Vt(n,e)>5&&(Wr("gate","portal","\u2726 "+Lt.maps[1-n.area].name,e.x,3.23,e.z),t.add("gate"));for(let[i,s]of Re.actors){let r=ce.state.players.find(f=>f.id===i);if(!r||r.dead||!s.group.visible)continue;let{x:o,y:a,z:c}=s.group.position;Wr("p"+i,i===ce.id?"mine":"other",r.name,o,a+(r.sit?3.03:2.89),c),t.add("p"+i)}for(let i of ce.state.enemies){if(!i.hp||Vt(n,i)>(i.elite?8:5.4))continue;let s=Wr("e"+i.id,i.elite?"enemy elite":"enemy",(i.elite?"\u2605 Elite ":"")+Lt.monsters[i.type].name+"  Lv. "+i.level,i.x,2.07+i.elite*.69,i.z);s.firstElementChild||(s.appendChild(document.createElement("i")),s.style.setProperty("--element",(jn[i.element]??jn.neutral).color)),s.style.setProperty("--pc",i.hp/i.max*100+"%"),t.add("e"+i.id)}for(let i of ce.state.nodes){if(i.time||Vt(n,i)>11)continue;let s=Wr("n"+i.id,"stone","",i.x,1.48,i.z);s.firstElementChild||(s.innerHTML="<em>\u2726</em>"),t.add("n"+i.id)}for(let[i,s]of $o)typeof i=="string"&&!t.has(i)&&(s.remove(),$o.delete(i))}var n0=performance.now(),i0=0;function f0(n){let t=Math.max(0,Math.min(.16,(n-n0)/1e3));n0=n,ce.tick(t);let e=_n();!Jc&&!e&&ce.preview&&(Yo??(Yo=Jm(Re,ce)),Yo(t)),e&&(Yo&&(mt("wardrobe").remove(),Yo=null),Zo(),Re.draw(ce.state,ce.id,t,mt("avatar"),mt("studio")),(n-i0>=62||!Jc)&&(AM(e),i0=n),CM(e)),requestAnimationFrame(f0)}requestAnimationFrame(f0);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
