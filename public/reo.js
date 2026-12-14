(()=>{var N0=0,Mf=1,F0=2;var qd=1,xu=2,gi=3,Yi=0,un=1,Ve=2,qi=0,dr=1,Pn=2,bf=3,Sf=4,k0=5,_s=100,B0=101,O0=102,z0=103,V0=104,H0=200,G0=201,W0=202,X0=203,Xl=204,ql=205,q0=206,$0=207,Y0=208,Z0=209,J0=210,K0=211,j0=212,Q0=213,tg=214,$l=0,Yl=1,Zl=2,xr=3,Jl=4,Kl=5,jl=6,Ql=7,$d=0,eg=1,ng=2,$i=0,ig=1,sg=2,rg=3,og=4,ag=5,cg=6,lg=7,wf="attached",hg="detached",Yd=300,_r=301,vr=302,th=303,eh=304,_c=306,nh=1e3,ys=1001,ih=1002,wn=1003,ug=1004;var ra=1005;var ii=1006,ll=1007;var Ms=1008;var yi=1009,Zd=1010,Jd=1011,yo=1012,_u=1013,bs=1014,Gn=1015,Do=1016,vu=1017,yu=1018,yr=1020,Kd=35902,jd=1021,Qd=1022,Rn=1023,tp=1024,ep=1025,pr=1026,Mr=1027,Mu=1028,bu=1029,np=1030,Su=1031;var wu=1033,ka=33776,Ba=33777,Oa=33778,za=33779,sh=35840,rh=35841,oh=35842,ah=35843,ch=36196,lh=37492,hh=37496,uh=37808,fh=37809,dh=37810,ph=37811,mh=37812,gh=37813,xh=37814,_h=37815,vh=37816,yh=37817,Mh=37818,bh=37819,Sh=37820,wh=37821,Va=36492,Th=36494,Ah=36495,ip=36283,Eh=36284,Ch=36285,Rh=36286;var Ha=2300,Ph=2301,hl=2302,Tf=2400,Af=2401,Ef=2402;var fg=3200,dg=3201;var sp=0,pg=1,Xi="",ln="srgb",Rr="srgb-linear",vc="linear",le="srgb";var Zs=7680;var Cf=519,mg=512,gg=513,xg=514,rp=515,_g=516,vg=517,yg=518,Mg=519,Rf=35044,Ls=35048;var Pf="300 es",_i=2e3,Ga=2001,Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],If=1234567,mo=Math.PI/180,Mo=180/Math.PI;function Ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function Fe(n,t,e){return Math.max(t,Math.min(e,n))}function Tu(n,t){return(n%t+t)%t}function bg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Sg(n,t,e){return n!==t?(e-n)/(t-n):0}function go(n,t,e){return(1-e)*n+e*t}function wg(n,t,e,i){return go(n,t,1-Math.exp(-e*i))}function Tg(n,t=1){return t-Math.abs(Tu(n,t*2)-t)}function Ag(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Eg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Cg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Rg(n,t){return n+Math.random()*(t-n)}function Pg(n){return n*(.5-Math.random())}function Ig(n){n!==void 0&&(If=n);let t=If+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lg(n){return n*mo}function Dg(n){return n*Mo}function Ug(n){return(n&n-1)===0&&n!==0}function Ng(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Fg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),f=r((t+i)/2),l=o((t+i)/2),u=r((t-i)/2),h=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*l,c*u,c*h,a*f);break;case"YZY":n.set(c*h,a*l,c*u,a*f);break;case"ZXZ":n.set(c*u,c*h,a*l,a*f);break;case"XZX":n.set(a*l,c*p,c*d,a*f);break;case"YXY":n.set(c*d,a*l,c*p,a*f);break;case"ZYZ":n.set(c*p,c*d,a*l,a*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qt={DEG2RAD:mo,RAD2DEG:Mo,generateUUID:Ds,clamp:Fe,euclideanModulo:Tu,mapLinear:bg,inverseLerp:Sg,lerp:go,damp:wg,pingpong:Tg,smoothstep:Ag,smootherstep:Eg,randInt:Cg,randFloat:Rg,randFloatSpread:Pg,seededRandom:Ig,degToRad:Lg,radToDeg:Dg,isPowerOfTwo:Ug,ceilPowerOfTwo:Ng,floorPowerOfTwo:Fg,setQuaternionFromProperEuler:kg,normalize:nn,denormalize:hr},Ot=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class n{constructor(t,e,i,s,r,o,a,c,f){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,f)}set(t,e,i,s,r,o,a,c,f){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],f=i[1],l=i[4],u=i[7],h=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],A=s[1],S=s[4],M=s[7],w=s[2],_=s[5],E=s[8];return r[0]=o*x+a*A+c*w,r[3]=o*m+a*S+c*_,r[6]=o*g+a*M+c*E,r[1]=f*x+l*A+u*w,r[4]=f*m+l*S+u*_,r[7]=f*g+l*M+u*E,r[2]=h*x+d*A+p*w,r[5]=h*m+d*S+p*_,r[8]=h*g+d*M+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],l=t[8];return e*o*l-e*a*f-i*r*l+i*a*c+s*r*f-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],l=t[8],u=l*o-a*f,h=a*c-l*r,d=f*r-o*c,p=e*u+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*f-l*i)*x,t[2]=(a*i-s*o)*x,t[3]=h*x,t[4]=(l*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-f*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),f=Math.sin(r);return this.set(i*c,i*f,-i*(c*o+f*a)+o+t,-s*f,s*c,-s*(-f*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ul.makeScale(t,e)),this}rotate(t){return this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ul=new Kt;function op(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bg(){let n=Wa("canvas");return n.style.display="block",n}var Lf={};function fo(n){n in Lf||(Lf[n]=!0,console.warn(n))}function Og(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function zg(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vg(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Qt={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(n.r=vi(n.r),n.g=vi(n.g),n.b=vi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(n.r=mr(n.r),n.g=mr(n.g),n.b=mr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xi?vc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Df=[.64,.33,.3,.6,.15,.06],Uf=[.2126,.7152,.0722],Nf=[.3127,.329],Ff=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[Rr]:{primaries:Df,whitePoint:Nf,transfer:vc,toXYZ:Ff,fromXYZ:kf,luminanceCoefficients:Uf,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:Df,whitePoint:Nf,transfer:le,toXYZ:Ff,fromXYZ:kf,luminanceCoefficients:Uf,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});var Js,Ih=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Js===void 0&&(Js=Wa("canvas")),Js.width=t.width,Js.height=t.height;let i=Js.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Js}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vi(e[i]/255)*255):e[i]=vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hg=0,Xa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fl(s[o].image)):r.push(fl(s[o]))}else r=fl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function fl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ih.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gg=0,fn=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ys,s=ys,r=ii,o=Ms,a=Rn,c=yi,f=n.DEFAULT_ANISOTROPY,l=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Ds(),this.name="",this.source=new Xa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nh:t.x=t.x-Math.floor(t.x);break;case ys:t.x=t.x<0?0:1;break;case ih:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nh:t.y=t.y-Math.floor(t.y);break;case ys:t.y=t.y<0?0:1;break;case ih:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Yd;fn.DEFAULT_ANISOTROPY=1;var ne=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,f=c[0],l=c[4],u=c[8],h=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(l-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(l+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(f+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(f+1)/2,M=(d+1)/2,w=(g+1)/2,_=(l+h)/4,E=(u+x)/4,C=(p+m)/4;return S>M&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=_/i,r=E/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=_/s,r=C/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=E/r,s=C/r),this.set(i,s,r,e),this}let A=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(h-l)*(h-l));return Math.abs(A)<.001&&(A=1),this.x=(m-p)/A,this.y=(u-x)/A,this.z=(h-l)/A,this.w=Math.acos((f+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lh=class extends Zi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Lh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qa=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dh=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],f=i[s+1],l=i[s+2],u=i[s+3],h=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=f,t[e+2]=l,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==h||f!==d||l!==p){let m=1-a,g=c*h+f*d+l*p+u*x,A=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let w=Math.sqrt(S),_=Math.atan2(w,g*A);m=Math.sin(m*_)/w,a=Math.sin(a*_)/w}let M=a*A;if(c=c*m+h*M,f=f*m+d*M,l=l*m+p*M,u=u*m+x*M,m===1-a){let w=1/Math.sqrt(c*c+f*f+l*l+u*u);c*=w,f*=w,l*=w,u*=w}}t[e]=c,t[e+1]=f,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],f=i[s+2],l=i[s+3],u=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+l*u+c*d-f*h,t[e+1]=c*p+l*h+f*u-a*d,t[e+2]=f*p+l*d+a*h-c*u,t[e+3]=l*p-a*u-c*h-f*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,f=a(i/2),l=a(s/2),u=a(r/2),h=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=h*l*u+f*d*p,this._y=f*d*u-h*l*p,this._z=f*l*p+h*d*u,this._w=f*l*u-h*d*p;break;case"YXZ":this._x=h*l*u+f*d*p,this._y=f*d*u-h*l*p,this._z=f*l*p-h*d*u,this._w=f*l*u+h*d*p;break;case"ZXY":this._x=h*l*u-f*d*p,this._y=f*d*u+h*l*p,this._z=f*l*p+h*d*u,this._w=f*l*u-h*d*p;break;case"ZYX":this._x=h*l*u-f*d*p,this._y=f*d*u+h*l*p,this._z=f*l*p-h*d*u,this._w=f*l*u+h*d*p;break;case"YZX":this._x=h*l*u+f*d*p,this._y=f*d*u+h*l*p,this._z=f*l*p-h*d*u,this._w=f*l*u-h*d*p;break;case"XZY":this._x=h*l*u-f*d*p,this._y=f*d*u-h*l*p,this._z=f*l*p+h*d*u,this._w=f*l*u+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],f=e[2],l=e[6],u=e[10],h=i+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(l-c)*d,this._y=(r-f)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(l-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+f)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-f)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+f)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,f=e._z,l=e._w;return this._x=i*l+o*a+s*f-r*c,this._y=s*l+o*c+r*a-i*f,this._z=r*l+o*f+i*c-s*a,this._w=o*l-i*a-s*c-r*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let f=Math.sqrt(c),l=Math.atan2(f,a),u=Math.sin((1-e)*l)/f,h=Math.sin(e*l)/f;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,f=2*(o*s-a*i),l=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*f+o*u-a*l,this.y=i+c*l+a*f-r*u,this.z=s+c*u+r*l-o*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new z,Bf=new dn,si=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(so),aa.subVectors(this.max,so),Ks.subVectors(t.a,so),js.subVectors(t.b,so),Qs.subVectors(t.c,so),Oi.subVectors(js,Ks),zi.subVectors(Qs,js),us.subVectors(Ks,Qs);let e=[0,-Oi.z,Oi.y,0,-zi.z,zi.y,0,-us.z,us.y,Oi.z,0,-Oi.x,zi.z,0,-zi.x,us.z,0,-us.x,-Oi.y,Oi.x,0,-zi.y,zi.x,0,-us.y,us.x,0];return!pl(e,Ks,js,Qs,aa)||(e=[1,0,0,0,1,0,0,0,1],!pl(e,Ks,js,Qs,aa))?!1:(ca.crossVectors(Oi,zi),e=[ca.x,ca.y,ca.z],pl(e,Ks,js,Qs,aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new z,new z,new z,new z,new z,new z,new z,new z],On=new z,oa=new si,Ks=new z,js=new z,Qs=new z,Oi=new z,zi=new z,us=new z,so=new z,aa=new z,ca=new z,fs=new z;function pl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){fs.fromArray(n,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=t.dot(fs),f=e.dot(fs),l=i.dot(fs);if(Math.max(-Math.max(c,f,l),Math.min(c,f,l))>a)return!1}return!0}var Wg=new si,ro=new z,ml=new z,Wn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Wg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ro,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(ml)),this.expandByPoint(ro.copy(t.center).sub(ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new z,gl=new z,la=new z,Vi=new z,xl=new z,ha=new z,_l=new z,Ss=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gl.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(gl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(la),a=Vi.dot(this.direction),c=-Vi.dot(la),f=Vi.lengthSq(),l=Math.abs(1-o*o),u,h,d,p;if(l>0)if(u=o*c-a,h=o*a-c,p=r*l,u>=0)if(h>=-p)if(h<=p){let x=1/l;u*=x,h*=x,d=u*(u+o*h+2*a)+h*(o*u+h+2*c)+f}else h=r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+f;else h=-r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+f;else h<=-p?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+f):h<=p?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+f):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+f);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gl).addScaledVector(la,h),d}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,f=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,h=this.origin;return f>=0?(i=(t.min.x-h.x)*f,s=(t.max.x-h.x)*f):(i=(t.max.x-h.x)*f,s=(t.min.x-h.x)*f),l>=0?(r=(t.min.y-h.y)*l,o=(t.max.y-h.y)*l):(r=(t.max.y-h.y)*l,o=(t.min.y-h.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,i,s,r){xl.subVectors(e,t),ha.subVectors(i,t),_l.crossVectors(xl,ha);let o=this.direction.dot(_l),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,t);let c=a*this.direction.dot(ha.crossVectors(Vi,ha));if(c<0)return null;let f=a*this.direction.dot(xl.cross(Vi));if(f<0||c+f>o)return null;let l=-a*Vi.dot(_l);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class n{constructor(t,e,i,s,r,o,a,c,f,l,u,h,d,p,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,f,l,u,h,d,p,x,m)}set(t,e,i,s,r,o,a,c,f,l,u,h,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=f,g[6]=l,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),f=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=o*l,d=o*u,p=a*l,x=a*u;e[0]=c*l,e[4]=-c*u,e[8]=f,e[1]=d+p*f,e[5]=h-x*f,e[9]=-a*c,e[2]=x-h*f,e[6]=p+d*f,e[10]=o*c}else if(t.order==="YXZ"){let h=c*l,d=c*u,p=f*l,x=f*u;e[0]=h+x*a,e[4]=p*a-d,e[8]=o*f,e[1]=o*u,e[5]=o*l,e[9]=-a,e[2]=d*a-p,e[6]=x+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*l,d=c*u,p=f*l,x=f*u;e[0]=h-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*l,e[9]=x-h*a,e[2]=-o*f,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*l,d=o*u,p=a*l,x=a*u;e[0]=c*l,e[4]=p*f-d,e[8]=h*f+x,e[1]=c*u,e[5]=x*f+h,e[9]=d*f-p,e[2]=-f,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,d=o*f,p=a*c,x=a*f;e[0]=c*l,e[4]=x-h*u,e[8]=p*u+d,e[1]=u,e[5]=o*l,e[9]=-a*l,e[2]=-f*l,e[6]=d*u+p,e[10]=h-x*u}else if(t.order==="XZY"){let h=o*c,d=o*f,p=a*c,x=a*f;e[0]=c*l,e[4]=-u,e[8]=f*l,e[1]=h*u+x,e[5]=o*l,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*l,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xg,t,qg)}lookAt(t,e,i){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Hi.crossVectors(i,bn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Hi.crossVectors(i,bn)),Hi.normalize(),ua.crossVectors(bn,Hi),s[0]=Hi.x,s[4]=ua.x,s[8]=bn.x,s[1]=Hi.y,s[5]=ua.y,s[9]=bn.y,s[2]=Hi.z,s[6]=ua.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],f=i[12],l=i[1],u=i[5],h=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],A=i[3],S=i[7],M=i[11],w=i[15],_=s[0],E=s[4],C=s[8],y=s[12],b=s[1],R=s[5],L=s[9],k=s[13],O=s[2],v=s[6],T=s[10],F=s[14],I=s[3],H=s[7],nt=s[11],X=s[15];return r[0]=o*_+a*b+c*O+f*I,r[4]=o*E+a*R+c*v+f*H,r[8]=o*C+a*L+c*T+f*nt,r[12]=o*y+a*k+c*F+f*X,r[1]=l*_+u*b+h*O+d*I,r[5]=l*E+u*R+h*v+d*H,r[9]=l*C+u*L+h*T+d*nt,r[13]=l*y+u*k+h*F+d*X,r[2]=p*_+x*b+m*O+g*I,r[6]=p*E+x*R+m*v+g*H,r[10]=p*C+x*L+m*T+g*nt,r[14]=p*y+x*k+m*F+g*X,r[3]=A*_+S*b+M*O+w*I,r[7]=A*E+S*R+M*v+w*H,r[11]=A*C+S*L+M*T+w*nt,r[15]=A*y+S*k+M*F+w*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],f=t[13],l=t[2],u=t[6],h=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*c*u-s*f*u-r*a*h+i*f*h+s*a*d-i*c*d)+x*(+e*c*d-e*f*h+r*o*h-s*o*d+s*f*l-r*c*l)+m*(+e*f*u-e*a*d-r*o*u+i*o*d+r*a*l-i*f*l)+g*(-s*a*l-e*c*u+e*a*h+s*o*u-i*o*h+i*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],l=t[8],u=t[9],h=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],A=u*m*f-x*h*f+x*c*d-a*m*d-u*c*g+a*h*g,S=p*h*f-l*m*f-p*c*d+o*m*d+l*c*g-o*h*g,M=l*x*f-p*u*f+p*a*d-o*x*d-l*a*g+o*u*g,w=p*u*c-l*x*c-p*a*h+o*x*h+l*a*m-o*u*m,_=e*A+i*S+s*M+r*w;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/_;return t[0]=A*E,t[1]=(x*h*r-u*m*r-x*s*d+i*m*d+u*s*g-i*h*g)*E,t[2]=(a*m*r-x*c*r+x*s*f-i*m*f-a*s*g+i*c*g)*E,t[3]=(u*c*r-a*h*r-u*s*f+i*h*f+a*s*d-i*c*d)*E,t[4]=S*E,t[5]=(l*m*r-p*h*r+p*s*d-e*m*d-l*s*g+e*h*g)*E,t[6]=(p*c*r-o*m*r-p*s*f+e*m*f+o*s*g-e*c*g)*E,t[7]=(o*h*r-l*c*r+l*s*f-e*h*f-o*s*d+e*c*d)*E,t[8]=M*E,t[9]=(p*u*r-l*x*r-p*i*d+e*x*d+l*i*g-e*u*g)*E,t[10]=(o*x*r-p*a*r+p*i*f-e*x*f-o*i*g+e*a*g)*E,t[11]=(l*a*r-o*u*r-l*i*f+e*u*f+o*i*d-e*a*d)*E,t[12]=w*E,t[13]=(l*x*s-p*u*s+p*i*h-e*x*h-l*i*m+e*u*m)*E,t[14]=(p*a*s-o*x*s-p*i*c+e*x*c+o*i*m-e*a*m)*E,t[15]=(o*u*s-l*a*s+l*i*c-e*u*c-o*i*h+e*a*h)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,f=r*o,l=r*a;return this.set(f*o+i,f*a-s*c,f*c+s*a,0,f*a+s*c,l*a+i,l*c-s*o,0,f*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,f=r+r,l=o+o,u=a+a,h=r*f,d=r*l,p=r*u,x=o*l,m=o*u,g=a*u,A=c*f,S=c*l,M=c*u,w=i.x,_=i.y,E=i.z;return s[0]=(1-(x+g))*w,s[1]=(d+M)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(d-M)*_,s[5]=(1-(h+g))*_,s[6]=(m+A)*_,s[7]=0,s[8]=(p+S)*E,s[9]=(m-A)*E,s[10]=(1-(h+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),a=tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let f=1/r,l=1/o,u=1/a;return zn.elements[0]*=f,zn.elements[1]*=f,zn.elements[2]*=f,zn.elements[4]*=l,zn.elements[5]*=l,zn.elements[6]*=l,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=_i){let c=this.elements,f=2*r/(e-t),l=2*r/(i-s),u=(e+t)/(e-t),h=(i+s)/(i-s),d,p;if(a===_i)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ga)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=_i){let c=this.elements,f=1/(e-t),l=1/(i-s),u=1/(o-r),h=(e+t)*f,d=(i+s)*l,p,x;if(a===_i)p=(o+r)*u,x=-2*u;else if(a===Ga)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*f,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},tr=new z,zn=new Xt,Xg=new z(0,0,0),qg=new z(1,1,1),Hi=new z,ua=new z,bn=new z,Of=new Xt,zf=new dn,pn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],f=s[5],l=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,f),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,f),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Of,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zf.setFromEuler(this),this.setFromQuaternion(zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$g=0,Vf=new z,er=new dn,di=new Xt,fa=new z,oo=new z,Yg=new z,Zg=new dn,Hf=new z(1,0,0),Gf=new z(0,1,0),Wf=new z(0,0,1),Xf={type:"added"},Jg={type:"removed"},nr={type:"childadded",child:null},vl={type:"childremoved",child:null},Me=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new pn,i=new dn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Kt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Hf,t)}rotateY(t){return this.rotateOnAxis(Gf,t)}rotateZ(t){return this.rotateOnAxis(Wf,t)}translateOnAxis(t,e){return Vf.copy(t).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hf,t)}translateY(t){return this.translateOnAxis(Gf,t)}translateZ(t){return this.translateOnAxis(Wf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fa.copy(t):fa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(oo,fa,this.up):di.lookAt(fa,oo,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),er.setFromRotationMatrix(di),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xf),nr.child=t,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jg),vl.child=t,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xf),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,Yg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let f=0,l=c.length;f<l;f++){let u=c[f];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,f=this.material.length;c<f;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),f=o(t.textures),l=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),f.length>0&&(i.textures=f),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let f in a){let l=a[f];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Me.DEFAULT_UP=new z(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new z,pi=new z,yl=new z,mi=new z,ir=new z,sr=new z,qf=new z,Ml=new z,bl=new z,Sl=new z,wl=new ne,Tl=new ne,Al=new ne,xi=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),pi.subVectors(i,e),yl.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(pi),c=Vn.dot(yl),f=pi.dot(pi),l=pi.dot(yl),u=o*f-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(f*c-a*l)*h,p=(o*l-a*c)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return wl.setScalar(0),Tl.setScalar(0),Al.setScalar(0),wl.fromBufferAttribute(t,e),Tl.fromBufferAttribute(t,i),Al.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wl,r.x),o.addScaledVector(Tl,r.y),o.addScaledVector(Al,r.z),o}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),pi.subVectors(t,e),Vn.cross(pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Vn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,i),sr.subVectors(r,i),Ml.subVectors(t,i);let c=ir.dot(Ml),f=sr.dot(Ml);if(c<=0&&f<=0)return e.copy(i);bl.subVectors(t,s);let l=ir.dot(bl),u=sr.dot(bl);if(l>=0&&u<=l)return e.copy(s);let h=c*u-l*f;if(h<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(i).addScaledVector(ir,o);Sl.subVectors(t,r);let d=ir.dot(Sl),p=sr.dot(Sl);if(p>=0&&d<=p)return e.copy(r);let x=d*f-c*p;if(x<=0&&f>=0&&p<=0)return a=f/(f-p),e.copy(i).addScaledVector(sr,a);let m=l*p-d*u;if(m<=0&&u-l>=0&&d-p>=0)return qf.subVectors(r,s),a=(u-l)/(u-l+(d-p)),e.copy(s).addScaledVector(qf,a);let g=1/(m+x+h);return o=x*g,a=h*g,e.copy(i).addScaledVector(ir,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},da={h:0,s:0,l:0};function El(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Qt.workingColorSpace){if(t=Tu(t,1),e=Fe(e,0,1),i=Fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=El(o,r,t+1/3),this.g=El(o,r,t),this.b=El(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let i=ap[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Qt.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Fe(Ke.r*255,0,255))*65536+Math.round(Fe(Ke.g*255,0,255))*256+Math.round(Fe(Ke.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Ke.copy(this),e);let i=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,f,l=(a+o)/2;if(a===o)c=0,f=0;else{let u=o-a;switch(f=l<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=f,t.l=l,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=ln){Qt.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,i=Ke.g,s=Ke.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(da);let i=go(Gi.h,da.h,e),s=go(Gi.s,da.s,e),r=go(Gi.l,da.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Tt;Tt.NAMES=ap;var Kg=0,bi=class extends Zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Ds(),this.name="",this.blending=dr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=ql,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xl&&(i.blendSrc=this.blendSrc),this.blendDst!==ql&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},be=class extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=$d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new z,pa=new Ot,He=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=hr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hr(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hr(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hr(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rf&&(t.usage=this.usage),t}};var br=class extends He{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $a=class extends He{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends He{constructor(t,e,i){super(new Float32Array(t),e,i)}},jg=0,Cn=new Xt,Cl=new Me,rr=new z,Sn=new si,ao=new si,Ne=new z,oe=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(op(t)?$a:br)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return Cl.lookAt(t),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(Sn.min,ao.min),Sn.expandByPoint(Ne),Ne.addVectors(Sn.max,ao.max),Sn.expandByPoint(Ne)):(Sn.expandByPoint(ao.min),Sn.expandByPoint(ao.max))}Sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let f=0,l=a.count;f<l;f++)Ne.fromBufferAttribute(a,f),c&&(rr.fromBufferAttribute(t,f),Ne.add(rr)),s=Math.max(s,i.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new z,c[C]=new z;let f=new z,l=new z,u=new z,h=new Ot,d=new Ot,p=new Ot,x=new z,m=new z;function g(C,y,b){f.fromBufferAttribute(i,C),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,b),h.fromBufferAttribute(r,C),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,b),l.sub(f),u.sub(f),d.sub(h),p.sub(h);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(x.copy(l).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(l,-p.x).multiplyScalar(R),a[C].add(x),a[y].add(x),a[b].add(x),c[C].add(m),c[y].add(m),c[b].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let C=0,y=A.length;C<y;++C){let b=A[C],R=b.start,L=b.count;for(let k=R,O=R+L;k<O;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new z,M=new z,w=new z,_=new z;function E(C){w.fromBufferAttribute(s,C),_.copy(w);let y=a[C];S.copy(y),S.sub(w.multiplyScalar(w.dot(y))).normalize(),M.crossVectors(_,y);let R=M.dot(c[C])<0?-1:1;o.setXYZW(C,S.x,S.y,S.z,R)}for(let C=0,y=A.length;C<y;++C){let b=A[C],R=b.start,L=b.count;for(let k=R,O=R+L;k<O;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,f=new z,l=new z,u=new z;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),f.fromBufferAttribute(i,m),a.add(l),c.add(l),f.add(l),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,f.x,f.y,f.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),i.setXYZ(h+0,l.x,l.y,l.z),i.setXYZ(h+1,l.x,l.y,l.z),i.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){let f=a.array,l=a.itemSize,u=a.normalized,h=new f.constructor(c.length*l),d=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*l;for(let g=0;g<l;g++)h[p++]=f[d++]}return new He(h,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],f=t(c,i);e.setAttribute(a,f)}let r=this.morphAttributes;for(let a in r){let c=[],f=r[a];for(let l=0,u=f.length;l<u;l++){let h=f[l],d=t(h,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let f=o[a];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let f in c)c[f]!==void 0&&(t[f]=c[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let f=i[c];t.data.attributes[c]=f.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let f=this.morphAttributes[c],l=[];for(let u=0,h=f.length;u<h;u++){let d=f[u];l.push(d.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let f in s){let l=s[f];this.setAttribute(f,l.clone(e))}let r=t.morphAttributes;for(let f in r){let l=[],u=r[f];for(let h=0,d=u.length;h<d;h++)l.push(u[h].clone(e));this.morphAttributes[f]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let f=0,l=o.length;f<l;f++){let u=o[f];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$f=new Xt,ds=new Ss,ma=new Wn,Yf=new z,ga=new z,xa=new z,_a=new z,Rl=new z,va=new z,Zf=new z,ya=new z,Yt=class extends Me{constructor(t=new oe,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){va.set(0,0,0);for(let c=0,f=r.length;c<f;c++){let l=a[c],u=r[c];l!==0&&(Rl.fromBufferAttribute(u,t),o?va.addScaledVector(Rl,l):va.addScaledVector(Rl.sub(e),l))}e.add(va)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(ma.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ma,Yf)===null||ds.origin.distanceToSquared(Yf)>(t.far-t.near)**2))&&($f.copy(r).invert(),ds.copy(t.ray).applyMatrix4($f),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,f=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],A=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=A,w=S;M<w;M+=3){let _=a.getX(M),E=a.getX(M+1),C=a.getX(M+2);s=Ma(this,g,t,i,f,l,u,_,E,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let A=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=Ma(this,o,t,i,f,l,u,A,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],A=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=A,w=S;M<w;M+=3){let _=M,E=M+1,C=M+2;s=Ma(this,g,t,i,f,l,u,_,E,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let A=m,S=m+1,M=m+2;s=Ma(this,o,t,i,f,l,u,A,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qg(n,t,e,i,s,r,o,a){let c;if(t.side===un?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Yi,a),c===null)return null;ya.copy(a),ya.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(ya);return f<e.near||f>e.far?null:{distance:f,point:ya.clone(),object:n}}function Ma(n,t,e,i,s,r,o,a,c,f){n.getVertexPosition(a,ga),n.getVertexPosition(c,xa),n.getVertexPosition(f,_a);let l=Qg(n,t,e,i,ga,xa,_a,Zf);if(l){let u=new z;xi.getBarycoord(Zf,ga,xa,_a,u),s&&(l.uv=xi.getInterpolatedAttribute(s,a,c,f,u,new Ot)),r&&(l.uv1=xi.getInterpolatedAttribute(r,a,c,f,u,new Ot)),o&&(l.normal=xi.getInterpolatedAttribute(o,a,c,f,u,new z),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let h={a,b:c,c:f,normal:new z,materialIndex:0};xi.getNormal(ga,xa,_a,h.normal),l.face=h,l.barycoord=u}return l}var xe=class n extends oe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],f=[],l=[],u=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(u,2));function p(x,m,g,A,S,M,w,_,E,C,y){let b=M/E,R=w/C,L=M/2,k=w/2,O=_/2,v=E+1,T=C+1,F=0,I=0,H=new z;for(let nt=0;nt<T;nt++){let X=nt*R-k;for(let ct=0;ct<v;ct++){let V=ct*b-L;H[x]=V*A,H[m]=X*S,H[g]=O,f.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[g]=_>0?1:-1,l.push(H.x,H.y,H.z),u.push(ct/E),u.push(1-nt/C),F+=1}}for(let nt=0;nt<C;nt++)for(let X=0;X<E;X++){let ct=h+X+v*nt,V=h+X+v*(nt+1),B=h+(X+1)+v*(nt+1),U=h+(X+1)+v*nt;c.push(ct,V,U),c.push(V,B,U),I+=6}a.addGroup(d,I,y),d+=I,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Sr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function sn(n){let t={};for(let e=0;e<n.length;e++){let i=Sr(n[e]);for(let s in i)t[s]=i[s]}return t}function t1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var e1={clone:Sr,merge:sn},n1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n1,this.fragmentShader=i1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=t1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ya=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new z,Jf=new Ot,Kf=new Ot,hn=class extends Ya{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Jf,Kf),e.subVectors(Kf,Jf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,f=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/f,s*=o.width/c,i*=o.height/f}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},or=-90,ar=1,Uh=class extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(or,ar,t,e);s.layers=this.layers,this.add(s);let r=new hn(or,ar,t,e);r.layers=this.layers,this.add(r);let o=new hn(or,ar,t,e);o.layers=this.layers,this.add(o);let a=new hn(or,ar,t,e);a.layers=this.layers,this.add(a);let c=new hn(or,ar,t,e);c.layers=this.layers,this.add(c);let f=new hn(or,ar,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let f of e)this.remove(f);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,f,l]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,f),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,l),t.setRenderTarget(u,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Za=class extends fn{constructor(t,e,i,s,r,o,a,c,f,l){t=t!==void 0?t:[],e=e!==void 0?e:_r,super(t,e,i,s,r,o,a,c,f,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nh=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Za(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xe(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:qi});r.uniforms.tEquirect.value=e;let o=new Yt(s,r),a=e.minFilter;return e.minFilter===Ms&&(e.minFilter=ii),new Uh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Pl=new z,s1=new z,r1=new Kt,Hn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Pl.subVectors(i,e).cross(s1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Pl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||r1.getNormalMatrix(t),s=this.coplanarPoint(Pl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new Wn,ba=new z,So=class{constructor(t=new Hn,e=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],f=s[4],l=s[5],u=s[6],h=s[7],d=s[8],p=s[9],x=s[10],m=s[11],g=s[12],A=s[13],S=s[14],M=s[15];if(i[0].setComponents(c-r,h-f,m-d,M-g).normalize(),i[1].setComponents(c+r,h+f,m+d,M+g).normalize(),i[2].setComponents(c+o,h+l,m+p,M+A).normalize(),i[3].setComponents(c-o,h-l,m-p,M-A).normalize(),i[4].setComponents(c-a,h-u,m-x,M-S).normalize(),e===_i)i[5].setComponents(c+a,h+u,m+x,M+S).normalize();else if(e===Ga)i[5].setComponents(a,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function o1(n){let t=new WeakMap;function e(a,c){let f=a.array,l=a.usage,u=f.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,f,l),a.onUploadCallback();let d;if(f instanceof Float32Array)d=n.FLOAT;else if(f instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=n.SHORT;else if(f instanceof Uint32Array)d=n.UNSIGNED_INT;else if(f instanceof Int32Array)d=n.INT;else if(f instanceof Int8Array)d=n.BYTE;else if(f instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:h,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,f){let l=c.array,u=c.updateRanges;if(n.bindBuffer(f,a),u.length===0)n.bufferSubData(f,0,l);else{u.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<u.length;d++){let p=u[h],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,u[h]=x)}u.length=h+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(f,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let f=t.get(a);if(f===void 0)t.set(a,e(a,c));else if(f.version<a.version){if(f.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,a,c),f.version=a.version}}return{get:s,remove:r,update:o}}var Ge=class n extends oe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),f=a+1,l=c+1,u=t/a,h=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<l;g++){let A=g*h-o;for(let S=0;S<f;S++){let M=S*u-r;p.push(M,-A,0),x.push(0,0,1),m.push(S/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let A=0;A<a;A++){let S=A+f*g,M=A+f*(g+1),w=A+1+f*(g+1),_=A+1+f*g;d.push(S,M,_),d.push(M,w,_)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},a1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c1=`#ifdef USE_ALPHAHASH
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
#endif`,l1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d1=`#ifdef USE_AOMAP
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
#endif`,p1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m1=`#ifdef USE_BATCHING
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
#endif`,g1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y1=`#ifdef USE_IRIDESCENCE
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
#endif`,M1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P1=`#define PI 3.141592653589793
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
} // validated`,I1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L1=`vec3 transformedNormal = objectNormal;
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
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y1=`#ifdef USE_GRADIENTMAP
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
}`,Z1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j1=`uniform bool receiveShadow;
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
#endif`,Q1=`#ifdef USE_ENVMAP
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
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sx=`PhysicalMaterial material;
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
#endif`,rx=`struct PhysicalMaterial {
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
}`,ox=`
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gx=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,Sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xx=`float getShadowMask() {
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
}`,qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`#include <common>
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
}`,d_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,m_=`#define DISTANCE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,v_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,M_=`uniform vec3 diffuse;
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
}`,b_=`#define LAMBERT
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
}`,S_=`#define LAMBERT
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
}`,w_=`#define MATCAP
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
}`,T_=`#define MATCAP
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
}`,A_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,C_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,D_=`#define TOON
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
}`,U_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,k_=`uniform vec3 color;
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
}`,B_=`uniform float rotation;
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
}`,O_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:a1,alphahash_pars_fragment:c1,alphamap_fragment:l1,alphamap_pars_fragment:h1,alphatest_fragment:u1,alphatest_pars_fragment:f1,aomap_fragment:d1,aomap_pars_fragment:p1,batching_pars_vertex:m1,batching_vertex:g1,begin_vertex:x1,beginnormal_vertex:_1,bsdfs:v1,iridescence_fragment:y1,bumpmap_pars_fragment:M1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:S1,clipping_planes_pars_vertex:w1,clipping_planes_vertex:T1,color_fragment:A1,color_pars_fragment:E1,color_pars_vertex:C1,color_vertex:R1,common:P1,cube_uv_reflection_fragment:I1,defaultnormal_vertex:L1,displacementmap_pars_vertex:D1,displacementmap_vertex:U1,emissivemap_fragment:N1,emissivemap_pars_fragment:F1,colorspace_fragment:k1,colorspace_pars_fragment:B1,envmap_fragment:O1,envmap_common_pars_fragment:z1,envmap_pars_fragment:V1,envmap_pars_vertex:H1,envmap_physical_pars_fragment:Q1,envmap_vertex:G1,fog_vertex:W1,fog_pars_vertex:X1,fog_fragment:q1,fog_pars_fragment:$1,gradientmap_pars_fragment:Y1,lightmap_pars_fragment:Z1,lights_lambert_fragment:J1,lights_lambert_pars_fragment:K1,lights_pars_begin:j1,lights_toon_fragment:tx,lights_toon_pars_fragment:ex,lights_phong_fragment:nx,lights_phong_pars_fragment:ix,lights_physical_fragment:sx,lights_physical_pars_fragment:rx,lights_fragment_begin:ox,lights_fragment_maps:ax,lights_fragment_end:cx,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:hx,logdepthbuf_pars_vertex:ux,logdepthbuf_vertex:fx,map_fragment:dx,map_pars_fragment:px,map_particle_fragment:mx,map_particle_pars_fragment:gx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:_x,morphinstance_vertex:vx,morphcolor_vertex:yx,morphnormal_vertex:Mx,morphtarget_pars_vertex:bx,morphtarget_vertex:Sx,normal_fragment_begin:wx,normal_fragment_maps:Tx,normal_pars_fragment:Ax,normal_pars_vertex:Ex,normal_vertex:Cx,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:Dx,opaque_fragment:Ux,packing:Nx,premultiplied_alpha_fragment:Fx,project_vertex:kx,dithering_fragment:Bx,dithering_pars_fragment:Ox,roughnessmap_fragment:zx,roughnessmap_pars_fragment:Vx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Wx,shadowmask_pars_fragment:Xx,skinbase_vertex:qx,skinning_pars_vertex:$x,skinning_vertex:Yx,skinnormal_vertex:Zx,specularmap_fragment:Jx,specularmap_pars_fragment:Kx,tonemapping_fragment:jx,tonemapping_pars_fragment:Qx,transmission_fragment:t_,transmission_pars_fragment:e_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:o_,background_frag:a_,backgroundCube_vert:c_,backgroundCube_frag:l_,cube_vert:h_,cube_frag:u_,depth_vert:f_,depth_frag:d_,distanceRGBA_vert:p_,distanceRGBA_frag:m_,equirect_vert:g_,equirect_frag:x_,linedashed_vert:__,linedashed_frag:v_,meshbasic_vert:y_,meshbasic_frag:M_,meshlambert_vert:b_,meshlambert_frag:S_,meshmatcap_vert:w_,meshmatcap_frag:T_,meshnormal_vert:A_,meshnormal_frag:E_,meshphong_vert:C_,meshphong_frag:R_,meshphysical_vert:P_,meshphysical_frag:I_,meshtoon_vert:L_,meshtoon_frag:D_,points_vert:U_,points_frag:N_,shadow_vert:F_,shadow_frag:k_,sprite_vert:B_,sprite_frag:O_},wt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ni={basic:{uniforms:sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:sn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:sn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:sn([wt.points,wt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:sn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:sn([wt.common,wt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:sn([wt.sprite,wt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:sn([wt.common,wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:sn([wt.lights,wt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ni.physical={uniforms:sn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Sa={r:0,b:0,g:0},ms=new pn,z_=new Xt;function V_(n,t,e,i,s,r,o){let a=new Tt(0),c=r===!0?0:1,f,l,u=null,h=0,d=null;function p(A){let S=A.isScene===!0?A.background:null;return S&&S.isTexture&&(S=(A.backgroundBlurriness>0?e:t).get(S)),S}function x(A){let S=!1,M=p(A);M===null?g(a,c):M&&M.isColor&&(g(M,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(A,S){let M=p(S);M&&(M.isCubeTexture||M.mapping===_c)?(l===void 0&&(l=new Yt(new xe(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Sr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,_,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),ms.copy(S.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),l.material.uniforms.envMap.value=M,l.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(ms)),l.material.toneMapped=Qt.getTransfer(M.colorSpace)!==le,(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(f===void 0&&(f=new Yt(new Ge(2,2),new je({name:"BackgroundMaterial",uniforms:Sr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=M,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.toneMapped=Qt.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),f.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null))}function g(A,S){A.getRGB(Sa,cp(n)),i.buffers.color.setClear(Sa.r,Sa.g,Sa.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),c=S,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,g(a,c)},render:x,addToRenderList:m}}function H_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(b,R,L,k,O){let v=!1,T=u(k,L,R);r!==T&&(r=T,f(r.object)),v=d(b,k,L,O),v&&p(b,k,L,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(v||o)&&(o=!1,M(b,R,L,k),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function f(b){return n.bindVertexArray(b)}function l(b){return n.deleteVertexArray(b)}function u(b,R,L){let k=L.wireframe===!0,O=i[b.id];O===void 0&&(O={},i[b.id]=O);let v=O[R.id];v===void 0&&(v={},O[R.id]=v);let T=v[k];return T===void 0&&(T=h(c()),v[k]=T),T}function h(b){let R=[],L=[],k=[];for(let O=0;O<e;O++)R[O]=0,L[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:k,object:b,attributes:{},index:null}}function d(b,R,L,k){let O=r.attributes,v=R.attributes,T=0,F=L.getAttributes();for(let I in F)if(F[I].location>=0){let nt=O[I],X=v[I];if(X===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),nt===void 0||nt.attribute!==X||X&&nt.data!==X.data)return!0;T++}return r.attributesNum!==T||r.index!==k}function p(b,R,L,k){let O={},v=R.attributes,T=0,F=L.getAttributes();for(let I in F)if(F[I].location>=0){let nt=v[I];nt===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor));let X={};X.attribute=nt,nt&&nt.data&&(X.data=nt.data),O[I]=X,T++}r.attributes=O,r.attributesNum=T,r.index=k}function x(){let b=r.newAttributes;for(let R=0,L=b.length;R<L;R++)b[R]=0}function m(b){g(b,0)}function g(b,R){let L=r.newAttributes,k=r.enabledAttributes,O=r.attributeDivisors;L[b]=1,k[b]===0&&(n.enableVertexAttribArray(b),k[b]=1),O[b]!==R&&(n.vertexAttribDivisor(b,R),O[b]=R)}function A(){let b=r.newAttributes,R=r.enabledAttributes;for(let L=0,k=R.length;L<k;L++)R[L]!==b[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function S(b,R,L,k,O,v,T){T===!0?n.vertexAttribIPointer(b,R,L,O,v):n.vertexAttribPointer(b,R,L,k,O,v)}function M(b,R,L,k){x();let O=k.attributes,v=L.getAttributes(),T=R.defaultAttributeValues;for(let F in v){let I=v[F];if(I.location>=0){let H=O[F];if(H===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),H!==void 0){let nt=H.normalized,X=H.itemSize,ct=t.get(H);if(ct===void 0)continue;let V=ct.buffer,B=ct.type,U=ct.bytesPerElement,Z=B===n.INT||B===n.UNSIGNED_INT||H.gpuType===_u;if(H.isInterleavedBufferAttribute){let K=H.data,rt=K.stride,lt=H.offset;if(K.isInstancedInterleavedBuffer){for(let gt=0;gt<I.locationSize;gt++)g(I.location+gt,K.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let gt=0;gt<I.locationSize;gt++)m(I.location+gt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let gt=0;gt<I.locationSize;gt++)S(I.location+gt,X/I.locationSize,B,nt,rt*U,(lt+X/I.locationSize*gt)*U,Z)}else{if(H.isInstancedBufferAttribute){for(let K=0;K<I.locationSize;K++)g(I.location+K,H.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let K=0;K<I.locationSize;K++)m(I.location+K);n.bindBuffer(n.ARRAY_BUFFER,V);for(let K=0;K<I.locationSize;K++)S(I.location+K,X/I.locationSize,B,nt,X*U,X/I.locationSize*K*U,Z)}}else if(T!==void 0){let nt=T[F];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(I.location,nt);break;case 3:n.vertexAttrib3fv(I.location,nt);break;case 4:n.vertexAttrib4fv(I.location,nt);break;default:n.vertexAttrib1fv(I.location,nt)}}}}A()}function w(){C();for(let b in i){let R=i[b];for(let L in R){let k=R[L];for(let O in k)l(k[O].object),delete k[O];delete R[L]}delete i[b]}}function _(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let L in R){let k=R[L];for(let O in k)l(k[O].object),delete k[O];delete R[L]}delete i[b.id]}function E(b){for(let R in i){let L=i[R];if(L[b.id]===void 0)continue;let k=L[b.id];for(let O in k)l(k[O].object),delete k[O];delete L[b.id]}}function C(){y(),o=!0,r!==s&&(r=s,f(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function G_(n,t,e){let i;function s(f){i=f}function r(f,l){n.drawArrays(i,f,l),e.update(l,i,1)}function o(f,l,u){u!==0&&(n.drawArraysInstanced(i,f,l,u),e.update(l,i,u))}function a(f,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];e.update(d,i,1)}function c(f,l,u,h){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f.length;p++)o(f[p],l[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(i,f,0,l,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=l[x]*h[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function W_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Rn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Do&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==yi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Gn&&!C)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",l=c(f);l!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",l,"instead."),f=l);let u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:w,maxSamples:_}}function X_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Hn,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=l(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?l(null):f();else{let A=r?0:i,S=A*4,M=g.clippingState||null;c.value=M,M=l(p,h,S,d);for(let w=0;w!==S;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function f(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(u,h,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=d;S!==x;++S,M+=4)o.copy(u[S]).applyMatrix4(A,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function q_(n){let t=new WeakMap;function e(o,a){return a===th?o.mapping=_r:a===eh&&(o.mapping=vr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===th||a===eh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let f=new Nh(c.height);return f.fromEquirectangularTexture(n,o),t.set(o,f),o.addEventListener("dispose",s),e(f.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var wr=class extends Ya{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,o=r+f*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ur=4,jf=[.125,.215,.35,.446,.526,.582],vs=20,Il=new wr,Qf=new Tt,Ll=null,Dl=0,Ul=0,Nl=!1,xs=(1+Math.sqrt(5))/2,cr=1/xs,td=[new z(-xs,cr,0),new z(xs,cr,0),new z(-cr,0,xs),new z(cr,0,xs),new z(0,xs,-cr),new z(0,xs,cr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Ja=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ll,Dl,Ul),this._renderer.xr.enabled=Nl,t.scissorTest=!1,wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_r||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:Do,format:Rn,colorSpace:Rr,depthBuffer:!1},s=ed(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ed(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$_(r)),this._blurMaterial=Y_(r,t,e)}return s}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,Il)}_sceneToCubeUV(t,e,i,s){let a=new hn(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,h=l.toneMapping;l.getClearColor(Qf),l.toneMapping=$i,l.autoClear=!1;let d=new be({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),p=new Yt(new xe,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Qf),x=!0);for(let g=0;g<6;g++){let A=g%3;A===0?(a.up.set(0,c[g],0),a.lookAt(f[g],0,0)):A===1?(a.up.set(0,0,c[g]),a.lookAt(0,f[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,f[g]));let S=this._cubeSize;wa(s,A*S,g>2?S:0,S,S),l.setRenderTarget(s),x&&l.render(p,a),l.render(t,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=h,l.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===_r||t.mapping===vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;wa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Il)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=td[(s-r-1)%td.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Yt(this._lodPlanes[s],f),h=f.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vs-1),x=r/p,m=isFinite(r)?1+Math.floor(l*x):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let g=[],A=0;for(let E=0;E<vs;++E){let C=E/x,y=Math.exp(-C*C/2);g.push(y),E===0?A+=y:E<m&&(A+=2*y)}for(let E=0;E<g.length;E++)g[E]=g[E]/A;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=g,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:S}=this;h.dTheta.value=p,h.mipInt.value=S-i;let M=this._sizeLods[s],w=3*M*(s>S-ur?s-S+ur:0),_=4*(this._cubeSize-M);wa(e,w,_,3*M,2*M),c.setRenderTarget(e),c.render(u,Il)}};function $_(n){let t=[],e=[],i=[],s=n,r=n-ur+1+jf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-ur?c=jf[o-n+ur-1]:o===0&&(c=0),i.push(c);let f=1/(a-2),l=-f,u=1+f,h=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,p=6,x=3,m=2,g=1,A=new Float32Array(x*p*d),S=new Float32Array(m*p*d),M=new Float32Array(g*p*d);for(let _=0;_<d;_++){let E=_%3*2/3-1,C=_>2?0:-1,y=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];A.set(y,x*p*_),S.set(h,m*p*_);let b=[_,_,_,_,_,_];M.set(b,g*p*_)}let w=new oe;w.setAttribute("position",new He(A,x)),w.setAttribute("uv",new He(S,m)),w.setAttribute("faceIndex",new He(M,g)),t.push(w),s>ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ed(n,t,e){let i=new Mi(n,t,e);return i.texture.mapping=_c,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Y_(n,t,e){let i=new Float32Array(vs),s=new z(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Au(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function nd(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Au(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function id(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Au(){return`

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
	`}function Z_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,f=c===th||c===eh,l=c===_r||c===vr;if(f||l){let u=t.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Ja(n)),u=f?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return f&&d&&d.height>0||l&&d&&s(d)?(e===null&&(e=new Ja(n)),u=f?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,f=6;for(let l=0;l<f;l++)a[l]!==void 0&&c++;return c===f}function r(a){let c=a.target;c.removeEventListener("dispose",r);let f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function J_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function K_(n,t,e,i){let s={},r=new WeakMap;function o(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);for(let p in h.morphAttributes){let x=h.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}h.removeEventListener("dispose",o),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(u){let h=u.attributes;for(let p in h)t.update(h[p],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let m=0,g=x.length;m<g;m++)t.update(x[m],n.ARRAY_BUFFER)}}function f(u){let h=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let A=d.array;x=d.version;for(let S=0,M=A.length;S<M;S+=3){let w=A[S+0],_=A[S+1],E=A[S+2];h.push(w,_,_,E,E,w)}}else if(p!==void 0){let A=p.array;x=p.version;for(let S=0,M=A.length/3-1;S<M;S+=3){let w=S+0,_=S+1,E=S+2;h.push(w,_,_,E,E,w)}}else return;let m=new(op(h)?$a:br)(h,1);m.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function l(u){let h=r.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&f(u)}else f(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function j_(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*o),e.update(d,i,1)}function f(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*o,p),e.update(d,i,p))}function l(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,i,1)}function u(h,d,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)f(h[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,x,0,p);let g=0;for(let A=0;A<p;A++)g+=d[A]*x[A];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=f,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function Q_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function tv(n,t,e){let i=new WeakMap,s=new ne;function r(o,a,c){let f=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,h=i.get(a);if(h===void 0||h.count!==u){let y=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*w*4*u),E=new qa(_,M,w,u);E.type=Gn,E.needsUpdate=!0;let C=S*4;for(let b=0;b<u;b++){let R=m[b],L=g[b],k=A[b],O=M*w*4*b;for(let v=0;v<R.count;v++){let T=v*C;d===!0&&(s.fromBufferAttribute(R,v),_[O+T+0]=s.x,_[O+T+1]=s.y,_[O+T+2]=s.z,_[O+T+3]=0),p===!0&&(s.fromBufferAttribute(L,v),_[O+T+4]=s.x,_[O+T+5]=s.y,_[O+T+6]=s.z,_[O+T+7]=0),x===!0&&(s.fromBufferAttribute(k,v),_[O+T+8]=s.x,_[O+T+9]=s.y,_[O+T+10]=s.z,_[O+T+11]=k.itemSize===4?s.w:1)}}h={count:u,texture:E,size:new Ot(M,w)},i.set(a,h),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<f.length;x++)d+=f[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",f)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function ev(n,t,e,i){let s=new WeakMap;function r(c){let f=i.render.frame,l=c.geometry,u=t.get(c,l);if(s.get(u)!==f&&(t.update(u),s.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==f&&(h.update(),s.set(h,f))}return u}function o(){s=new WeakMap}function a(c){let f=c.target;f.removeEventListener("dispose",a),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:o}}var Ka=class extends fn{constructor(t,e,i,s,r,o,a,c,f,l=pr){if(l!==pr&&l!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===pr&&(i=bs),i===void 0&&l===Mr&&(i=yr),super(null,s,r,o,a,c,l,i,f),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:wn,this.minFilter=c!==void 0?c:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hp=new fn,sd=new Ka(1,1),up=new qa,fp=new Dh,dp=new Za,rd=[],od=[],ad=new Float32Array(16),cd=new Float32Array(9),ld=new Float32Array(4);function Pr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Pe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yc(n,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function nv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function ov(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,i))return;ld.set(i),n.uniformMatrix2fv(this.addr,!1,ld),Ie(e,i)}}function av(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,i))return;cd.set(i),n.uniformMatrix3fv(this.addr,!1,cd),Ie(e,i)}}function cv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,i))return;ad.set(i),n.uniformMatrix4fv(this.addr,!1,ad),Ie(e,i)}}function lv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function dv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sd.compareFunction=rp,r=sd):r=hp,e.setTexture2D(t||r,s)}function _v(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fp,s)}function vv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||dp,s)}function yv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||up,s)}function Mv(n){switch(n){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return ov;case 35675:return av;case 35676:return cv;case 5124:case 35670:return lv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return fv;case 5125:return dv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}}function bv(n,t){n.uniform1fv(this.addr,t)}function Sv(n,t){let e=Pr(t,this.size,2);n.uniform2fv(this.addr,e)}function wv(n,t){let e=Pr(t,this.size,3);n.uniform3fv(this.addr,e)}function Tv(n,t){let e=Pr(t,this.size,4);n.uniform4fv(this.addr,e)}function Av(n,t){let e=Pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ev(n,t){let e=Pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Cv(n,t){let e=Pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Rv(n,t){n.uniform1iv(this.addr,t)}function Pv(n,t){n.uniform2iv(this.addr,t)}function Iv(n,t){n.uniform3iv(this.addr,t)}function Lv(n,t){n.uniform4iv(this.addr,t)}function Dv(n,t){n.uniform1uiv(this.addr,t)}function Uv(n,t){n.uniform2uiv(this.addr,t)}function Nv(n,t){n.uniform3uiv(this.addr,t)}function Fv(n,t){n.uniform4uiv(this.addr,t)}function kv(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hp,r[o])}function Bv(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fp,r[o])}function Ov(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||dp,r[o])}function zv(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||up,r[o])}function Vv(n){switch(n){case 5126:return bv;case 35664:return Sv;case 35665:return wv;case 35666:return Tv;case 35674:return Av;case 35675:return Ev;case 35676:return Cv;case 5124:case 35670:return Rv;case 35667:case 35671:return Pv;case 35668:case 35672:return Iv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Uv;case 36295:return Nv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return zv}}var Fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Mv(e.type)}},kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vv(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function hd(n,t){n.seq.push(t),n.map[t.id]=t}function Hv(n,t,e){let i=n.name,s=i.length;for(Fl.lastIndex=0;;){let r=Fl.exec(i),o=Fl.lastIndex,a=r[1],c=r[2]==="]",f=r[3];if(c&&(a=a|0),f===void 0||f==="["&&o+2===s){hd(e,f===void 0?new Fh(a,n,t):new kh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Bh(a),hd(e,u)),e=u}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Hv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ud(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Gv=37297,Wv=0;function Xv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var fd=new Kt;function qv(n){Qt._getMatrix(fd,Qt.workingColorSpace,n);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case vc:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function dd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Xv(n.getShaderSource(t),o)}else return s}function $v(n,t){let e=qv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yv(n,t){let e;switch(t){case ig:e="Linear";break;case sg:e="Reinhard";break;case rg:e="Cineon";break;case og:e="ACESFilmic";break;case cg:e="AgX";break;case lg:e="Neutral";break;case ag:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ta=new z;function Zv(){Qt.getLuminanceCoefficients(Ta);let n=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function Kv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function jv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function po(n){return n!==""}function pd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function md(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(n){return n.replace(Qv,ey)}var ty=new Map;function ey(n,t){let e=jt[t];if(e===void 0){let i=ty.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Oh(e)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(n){return n.replace(ny,iy)}function iy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function sy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function ry(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _r:case vr:t="ENVMAP_TYPE_CUBE";break;case _c:t="ENVMAP_TYPE_CUBE_UV";break}return t}function oy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===vr&&(t="ENVMAP_MODE_REFRACTION"),t}function ay(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $d:t="ENVMAP_BLENDING_MULTIPLY";break;case eg:t="ENVMAP_BLENDING_MIX";break;case ng:t="ENVMAP_BLENDING_ADD";break}return t}function cy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ly(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=sy(e),f=ry(e),l=oy(e),u=ay(e),h=cy(e),d=Jv(e),p=Kv(r),x=s.createProgram(),m,g,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(po).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(po).join(`
`),g.length>0&&(g+=`
`)):(m=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),g=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?jt.tonemapping_pars_fragment:"",e.toneMapping!==$i?Yv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,$v("linearToOutputTexel",e.outputColorSpace),Zv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),o=Oh(o),o=pd(o,e),o=md(o,e),a=Oh(a),a=pd(a,e),a=md(a,e),o=gd(o),a=gd(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=A+m+o,M=A+g+a,w=ud(s,s.VERTEX_SHADER,S),_=ud(s,s.FRAGMENT_SHADER,M);s.attachShader(x,w),s.attachShader(x,_),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(w).trim(),O=s.getShaderInfoLog(_).trim(),v=!0,T=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(v=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,_);else{let F=dd(s,w,"vertex"),I=dd(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+F+`
`+I)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(k===""||O==="")&&(T=!1);T&&(R.diagnostics={runnable:v,programLog:L,vertexShader:{log:k,prefix:m},fragmentShader:{log:O,prefix:g}})}s.deleteShader(w),s.deleteShader(_),C=new gr(s,x),y=jv(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Gv)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=_,this}var hy=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vh(t),e.set(t,i)),i}},Vh=class{constructor(t){this.id=hy++,this.code=t,this.usedTimes=0}};function uy(n,t,e,i,s,r,o){let a=new bo,c=new zh,f=new Set,l=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return f.add(y),y===0?"uv":`uv${y}`}function m(y,b,R,L,k){let O=L.fog,v=k.geometry,T=y.isMeshStandardMaterial?L.environment:null,F=(y.isMeshStandardMaterial?e:t).get(y.envMap||T),I=F&&F.mapping===_c?F.image.height:null,H=p[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let nt=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,X=nt!==void 0?nt.length:0,ct=0;v.morphAttributes.position!==void 0&&(ct=1),v.morphAttributes.normal!==void 0&&(ct=2),v.morphAttributes.color!==void 0&&(ct=3);let V,B,U,Z;if(H){let ae=ni[H];V=ae.vertexShader,B=ae.fragmentShader}else V=y.vertexShader,B=y.fragmentShader,c.update(y),U=c.getVertexShaderID(y),Z=c.getFragmentShaderID(y);let K=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),lt=k.isInstancedMesh===!0,gt=k.isBatchedMesh===!0,Lt=!!y.map,Ct=!!y.matcap,Dt=!!F,G=!!y.aoMap,_t=!!y.lightMap,tt=!!y.bumpMap,j=!!y.normalMap,at=!!y.displacementMap,At=!!y.emissiveMap,mt=!!y.metalnessMap,N=!!y.roughnessMap,P=y.anisotropy>0,Y=y.clearcoat>0,it=y.dispersion>0,ut=y.iridescence>0,ot=y.sheen>0,Pt=y.transmission>0,yt=P&&!!y.anisotropyMap,Et=Y&&!!y.clearcoatMap,Zt=Y&&!!y.clearcoatNormalMap,dt=Y&&!!y.clearcoatRoughnessMap,J=ut&&!!y.iridescenceMap,ft=ut&&!!y.iridescenceThicknessMap,Ut=ot&&!!y.sheenColorMap,bt=ot&&!!y.sheenRoughnessMap,Gt=!!y.specularMap,Wt=!!y.specularColorMap,ee=!!y.specularIntensityMap,W=Pt&&!!y.transmissionMap,St=Pt&&!!y.thicknessMap,st=!!y.gradientMap,ht=!!y.alphaMap,vt=y.alphaTest>0,Mt=!!y.alphaHash,Ht=!!y.extensions,ye=$i;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ye=n.toneMapping);let Ze={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:V,fragmentShader:B,defines:y.defines,customVertexShaderID:U,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:gt,batchingColor:gt&&k._colorsTexture!==null,instancing:lt,instancingColor:lt&&k.instanceColor!==null,instancingMorph:lt&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Rr,alphaToCoverage:!!y.alphaToCoverage,map:Lt,matcap:Ct,envMap:Dt,envMapMode:Dt&&F.mapping,envMapCubeUVHeight:I,aoMap:G,lightMap:_t,bumpMap:tt,normalMap:j,displacementMap:h&&at,emissiveMap:At,normalMapObjectSpace:j&&y.normalMapType===pg,normalMapTangentSpace:j&&y.normalMapType===sp,metalnessMap:mt,roughnessMap:N,anisotropy:P,anisotropyMap:yt,clearcoat:Y,clearcoatMap:Et,clearcoatNormalMap:Zt,clearcoatRoughnessMap:dt,dispersion:it,iridescence:ut,iridescenceMap:J,iridescenceThicknessMap:ft,sheen:ot,sheenColorMap:Ut,sheenRoughnessMap:bt,specularMap:Gt,specularColorMap:Wt,specularIntensityMap:ee,transmission:Pt,transmissionMap:W,thicknessMap:St,gradientMap:st,opaque:y.transparent===!1&&y.blending===dr&&y.alphaToCoverage===!1,alphaMap:ht,alphaTest:vt,alphaHash:Mt,combine:y.combine,mapUv:Lt&&x(y.map.channel),aoMapUv:G&&x(y.aoMap.channel),lightMapUv:_t&&x(y.lightMap.channel),bumpMapUv:tt&&x(y.bumpMap.channel),normalMapUv:j&&x(y.normalMap.channel),displacementMapUv:at&&x(y.displacementMap.channel),emissiveMapUv:At&&x(y.emissiveMap.channel),metalnessMapUv:mt&&x(y.metalnessMap.channel),roughnessMapUv:N&&x(y.roughnessMap.channel),anisotropyMapUv:yt&&x(y.anisotropyMap.channel),clearcoatMapUv:Et&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:bt&&x(y.sheenRoughnessMap.channel),specularMapUv:Gt&&x(y.specularMap.channel),specularColorMapUv:Wt&&x(y.specularColorMap.channel),specularIntensityMapUv:ee&&x(y.specularIntensityMap.channel),transmissionMapUv:W&&x(y.transmissionMap.channel),thicknessMapUv:St&&x(y.thicknessMap.channel),alphaMapUv:ht&&x(y.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(j||P),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!v.attributes.uv&&(Lt||ht),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:rt,skinning:k.isSkinnedMesh===!0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ye,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&Qt.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:At&&y.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ve,flipSided:y.side===un,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ht&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&y.extensions.multiDraw===!0||gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ze.vertexUv1s=f.has(1),Ze.vertexUv2s=f.has(2),Ze.vertexUv3s=f.has(3),f.clear(),Ze}function g(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)b.push(R),b.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(A(b,y),S(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function A(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function S(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let b=p[y.type],R;if(b){let L=ni[b];R=e1.clone(L.uniforms)}else R=y.uniforms;return R}function w(y,b){let R;for(let L=0,k=l.length;L<k;L++){let O=l[L];if(O.cacheKey===b){R=O,++R.usedTimes;break}}return R===void 0&&(R=new ly(n,b,y,r),l.push(R)),R}function _(y){if(--y.usedTimes===0){let b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),y.destroy()}}function E(y){c.remove(y)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:M,acquireProgram:w,releaseProgram:_,releaseShaderCache:E,programs:l,dispose:C}}function fy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function dy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function _d(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,h,d,p,x,m){let g=n[t];return g===void 0?(g={id:u.id,object:u,geometry:h,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},n[t]=g):(g.id=u.id,g.object=u,g.geometry=h,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),t++,g}function a(u,h,d,p,x,m){let g=o(u,h,d,p,x,m);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):e.push(g)}function c(u,h,d,p,x,m){let g=o(u,h,d,p,x,m);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function f(u,h){e.length>1&&e.sort(u||dy),i.length>1&&i.sort(h||_d),s.length>1&&s.sort(h||_d)}function l(){for(let u=t,h=n.length;u<h;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:l,sort:f}}function py(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new vd,n.set(i,[o])):s>=r.length?(o=new vd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function my(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Tt};break;case"SpotLight":e={position:new z,direction:new z,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function gy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var xy=0;function _y(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function vy(n){let t=new my,e=gy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new z);let s=new z,r=new Xt,o=new Xt;function a(f){let l=0,u=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,A=0,S=0,M=0,w=0,_=0,E=0;f.sort(_y);for(let y=0,b=f.length;y<b;y++){let R=f[y],L=R.color,k=R.intensity,O=R.distance,v=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=L.r*k,u+=L.g*k,h+=L.b*k;else if(R.isLightProbe){for(let T=0;T<9;T++)i.probe[T].addScaledVector(R.sh.coefficients[T],k);E++}else if(R.isDirectionalLight){let T=t.get(R);if(T.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let F=R.shadow,I=e.get(R);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize=F.mapSize,i.directionalShadow[d]=I,i.directionalShadowMap[d]=v,i.directionalShadowMatrix[d]=R.shadow.matrix,A++}i.directional[d]=T,d++}else if(R.isSpotLight){let T=t.get(R);T.position.setFromMatrixPosition(R.matrixWorld),T.color.copy(L).multiplyScalar(k),T.distance=O,T.coneCos=Math.cos(R.angle),T.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),T.decay=R.decay,i.spot[x]=T;let F=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,F.updateMatrices(R),R.castShadow&&_++),i.spotLightMatrix[x]=F.matrix,R.castShadow){let I=e.get(R);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize=F.mapSize,i.spotShadow[x]=I,i.spotShadowMap[x]=v,M++}x++}else if(R.isRectAreaLight){let T=t.get(R);T.color.copy(L).multiplyScalar(k),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=T,m++}else if(R.isPointLight){let T=t.get(R);if(T.color.copy(R.color).multiplyScalar(R.intensity),T.distance=R.distance,T.decay=R.decay,R.castShadow){let F=R.shadow,I=e.get(R);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize=F.mapSize,I.shadowCameraNear=F.camera.near,I.shadowCameraFar=F.camera.far,i.pointShadow[p]=I,i.pointShadowMap[p]=v,i.pointShadowMatrix[p]=R.shadow.matrix,S++}i.point[p]=T,p++}else if(R.isHemisphereLight){let T=t.get(R);T.skyColor.copy(R.color).multiplyScalar(k),T.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[g]=T,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=u,i.ambient[2]=h;let C=i.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==g||C.numDirectionalShadows!==A||C.numPointShadows!==S||C.numSpotShadows!==M||C.numSpotMaps!==w||C.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+w-_,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=E,C.directionalLength=d,C.pointLength=p,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=g,C.numDirectionalShadows=A,C.numPointShadows=S,C.numSpotShadows=M,C.numSpotMaps=w,C.numLightProbes=E,i.version=xy++)}function c(f,l){let u=0,h=0,d=0,p=0,x=0,m=l.matrixWorldInverse;for(let g=0,A=f.length;g<A;g++){let S=f[g];if(S.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(S.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let M=i.rectArea[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){let M=i.point[h];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),h++}else if(S.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function yd(n){let t=new vy(n),e=[],i=[];function s(l){f.camera=l,e.length=0,i.length=0}function r(l){e.push(l)}function o(l){i.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}let f={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function yy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yd(n),t.set(s,[a])):r>=o.length?(a=new yd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hh=class extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gh=class extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`;function Sy(n,t,e){let i=new So,s=new Ot,r=new Ot,o=new ne,a=new Hh({depthPacking:dg}),c=new Gh,f={},l=e.maxTextureSize,u={[Yi]:un,[un]:Yi,[Ve]:Ve},h=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:My,fragmentShader:by}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new oe;p.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Yt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qd;let g=this.type;this.render=function(_,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let y=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(qi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=g!==gi&&this.type===gi,O=g===gi&&this.type!==gi;for(let v=0,T=_.length;v<T;v++){let F=_[v],I=F.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let H=I.getFrameExtents();if(s.multiply(H),r.copy(I.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/H.x),s.x=r.x*H.x,I.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/H.y),s.y=r.y*H.y,I.mapSize.y=r.y)),I.map===null||k===!0||O===!0){let X=this.type!==gi?{minFilter:wn,magFilter:wn}:{};I.map!==null&&I.map.dispose(),I.map=new Mi(s.x,s.y,X),I.map.texture.name=F.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();let nt=I.getViewportCount();for(let X=0;X<nt;X++){let ct=I.getViewport(X);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),L.viewport(o),I.updateMatrices(F,X),i=I.getFrustum(),M(E,C,I.camera,F,this.type)}I.isPointLightShadow!==!0&&this.type===gi&&A(I,C),I.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(y,b,R)};function A(_,E){let C=t.update(x);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Mi(s.x,s.y)),h.uniforms.shadow_pass.value=_.map.texture,h.uniforms.resolution.value=_.mapSize,h.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(E,null,C,h,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(E,null,C,d,x,null)}function S(_,E,C,y){let b=null,R=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)b=R;else if(b=C.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let L=b.uuid,k=E.uuid,O=f[L];O===void 0&&(O={},f[L]=O);let v=O[k];v===void 0&&(v=b.clone(),O[k]=v,E.addEventListener("dispose",w)),b=v}if(b.visible=E.visible,b.wireframe=E.wireframe,y===gi?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=n.properties.get(b);L.light=C}return b}function M(_,E,C,y,b){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===gi)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);let k=t.update(_),O=_.material;if(Array.isArray(O)){let v=k.groups;for(let T=0,F=v.length;T<F;T++){let I=v[T],H=O[I.materialIndex];if(H&&H.visible){let nt=S(_,H,y,b);_.onBeforeShadow(n,_,E,C,k,nt,I),n.renderBufferDirect(C,null,k,nt,_,I),_.onAfterShadow(n,_,E,C,k,nt,I)}}}else if(O.visible){let v=S(_,O,y,b);_.onBeforeShadow(n,_,E,C,k,v,null),n.renderBufferDirect(C,null,k,v,_,null),_.onAfterShadow(n,_,E,C,k,v,null)}}let L=_.children;for(let k=0,O=L.length;k<O;k++)M(L[k],E,C,y,b)}function w(_){_.target.removeEventListener("dispose",w);for(let C in f){let y=f[C],b=_.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var wy={[$l]:Yl,[Zl]:jl,[Jl]:Ql,[xr]:Kl,[Yl]:$l,[jl]:Zl,[Ql]:Jl,[Kl]:xr};function Ty(n,t){function e(){let W=!1,St=new ne,st=null,ht=new ne(0,0,0,0);return{setMask:function(vt){st!==vt&&!W&&(n.colorMask(vt,vt,vt,vt),st=vt)},setLocked:function(vt){W=vt},setClear:function(vt,Mt,Ht,ye,Ze){Ze===!0&&(vt*=ye,Mt*=ye,Ht*=ye),St.set(vt,Mt,Ht,ye),ht.equals(St)===!1&&(n.clearColor(vt,Mt,Ht,ye),ht.copy(St))},reset:function(){W=!1,st=null,ht.set(-1,0,0,0)}}}function i(){let W=!1,St=!1,st=null,ht=null,vt=null;return{setReversed:function(Mt){if(St!==Mt){let Ht=t.get("EXT_clip_control");St?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let ye=vt;vt=null,this.setClear(ye)}St=Mt},getReversed:function(){return St},setTest:function(Mt){Mt?K(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(Mt){st!==Mt&&!W&&(n.depthMask(Mt),st=Mt)},setFunc:function(Mt){if(St&&(Mt=wy[Mt]),ht!==Mt){switch(Mt){case $l:n.depthFunc(n.NEVER);break;case Yl:n.depthFunc(n.ALWAYS);break;case Zl:n.depthFunc(n.LESS);break;case xr:n.depthFunc(n.LEQUAL);break;case Jl:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Mt}},setLocked:function(Mt){W=Mt},setClear:function(Mt){vt!==Mt&&(St&&(Mt=1-Mt),n.clearDepth(Mt),vt=Mt)},reset:function(){W=!1,st=null,ht=null,vt=null,St=!1}}}function s(){let W=!1,St=null,st=null,ht=null,vt=null,Mt=null,Ht=null,ye=null,Ze=null;return{setTest:function(ae){W||(ae?K(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(ae){St!==ae&&!W&&(n.stencilMask(ae),St=ae)},setFunc:function(ae,kn,li){(st!==ae||ht!==kn||vt!==li)&&(n.stencilFunc(ae,kn,li),st=ae,ht=kn,vt=li)},setOp:function(ae,kn,li){(Mt!==ae||Ht!==kn||ye!==li)&&(n.stencilOp(ae,kn,li),Mt=ae,Ht=kn,ye=li)},setLocked:function(ae){W=ae},setClear:function(ae){Ze!==ae&&(n.clearStencil(ae),Ze=ae)},reset:function(){W=!1,St=null,st=null,ht=null,vt=null,Mt=null,Ht=null,ye=null,Ze=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,f=new WeakMap,l={},u={},h=new WeakMap,d=[],p=null,x=!1,m=null,g=null,A=null,S=null,M=null,w=null,_=null,E=new Tt(0,0,0),C=0,y=!1,b=null,R=null,L=null,k=null,O=null,v=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,F=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(I)[1]),T=F>=1):I.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),T=F>=2);let H=null,nt={},X=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),V=new ne().fromArray(X),B=new ne().fromArray(ct);function U(W,St,st,ht){let vt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(W,Mt),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<st;Ht++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(St,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(St+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return Mt}let Z={};Z[n.TEXTURE_2D]=U(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=U(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=U(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=U(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(xr),tt(!1),j(Mf),K(n.CULL_FACE),G(qi);function K(W){l[W]!==!0&&(n.enable(W),l[W]=!0)}function rt(W){l[W]!==!1&&(n.disable(W),l[W]=!1)}function lt(W,St){return u[W]!==St?(n.bindFramebuffer(W,St),u[W]=St,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=St),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=St),!0):!1}function gt(W,St){let st=d,ht=!1;if(W){st=h.get(St),st===void 0&&(st=[],h.set(St,st));let vt=W.textures;if(st.length!==vt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Ht=vt.length;Mt<Ht;Mt++)st[Mt]=n.COLOR_ATTACHMENT0+Mt;st.length=vt.length,ht=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ht=!0);ht&&n.drawBuffers(st)}function Lt(W){return p!==W?(n.useProgram(W),p=W,!0):!1}let Ct={[_s]:n.FUNC_ADD,[B0]:n.FUNC_SUBTRACT,[O0]:n.FUNC_REVERSE_SUBTRACT};Ct[z0]=n.MIN,Ct[V0]=n.MAX;let Dt={[H0]:n.ZERO,[G0]:n.ONE,[W0]:n.SRC_COLOR,[Xl]:n.SRC_ALPHA,[J0]:n.SRC_ALPHA_SATURATE,[Y0]:n.DST_COLOR,[q0]:n.DST_ALPHA,[X0]:n.ONE_MINUS_SRC_COLOR,[ql]:n.ONE_MINUS_SRC_ALPHA,[Z0]:n.ONE_MINUS_DST_COLOR,[$0]:n.ONE_MINUS_DST_ALPHA,[K0]:n.CONSTANT_COLOR,[j0]:n.ONE_MINUS_CONSTANT_COLOR,[Q0]:n.CONSTANT_ALPHA,[tg]:n.ONE_MINUS_CONSTANT_ALPHA};function G(W,St,st,ht,vt,Mt,Ht,ye,Ze,ae){if(W===qi){x===!0&&(rt(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),W!==k0){if(W!==m||ae!==y){if((g!==_s||M!==_s)&&(n.blendEquation(n.FUNC_ADD),g=_s,M=_s),ae)switch(W){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pn:n.blendFunc(n.ONE,n.ONE);break;case bf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case bf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}A=null,S=null,w=null,_=null,E.set(0,0,0),C=0,m=W,y=ae}return}vt=vt||St,Mt=Mt||st,Ht=Ht||ht,(St!==g||vt!==M)&&(n.blendEquationSeparate(Ct[St],Ct[vt]),g=St,M=vt),(st!==A||ht!==S||Mt!==w||Ht!==_)&&(n.blendFuncSeparate(Dt[st],Dt[ht],Dt[Mt],Dt[Ht]),A=st,S=ht,w=Mt,_=Ht),(ye.equals(E)===!1||Ze!==C)&&(n.blendColor(ye.r,ye.g,ye.b,Ze),E.copy(ye),C=Ze),m=W,y=!1}function _t(W,St){W.side===Ve?rt(n.CULL_FACE):K(n.CULL_FACE);let st=W.side===un;St&&(st=!st),tt(st),W.blending===dr&&W.transparent===!1?G(qi):G(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let ht=W.stencilWrite;a.setTest(ht),ht&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),At(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(W){b!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),b=W)}function j(W){W!==N0?(K(n.CULL_FACE),W!==R&&(W===Mf?n.cullFace(n.BACK):W===F0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),R=W}function at(W){W!==L&&(T&&n.lineWidth(W),L=W)}function At(W,St,st){W?(K(n.POLYGON_OFFSET_FILL),(k!==St||O!==st)&&(n.polygonOffset(St,st),k=St,O=st)):rt(n.POLYGON_OFFSET_FILL)}function mt(W){W?K(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function N(W){W===void 0&&(W=n.TEXTURE0+v-1),H!==W&&(n.activeTexture(W),H=W)}function P(W,St,st){st===void 0&&(H===null?st=n.TEXTURE0+v-1:st=H);let ht=nt[st];ht===void 0&&(ht={type:void 0,texture:void 0},nt[st]=ht),(ht.type!==W||ht.texture!==St)&&(H!==st&&(n.activeTexture(st),H=st),n.bindTexture(W,St||Z[W]),ht.type=W,ht.texture=St)}function Y(){let W=nt[H];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ut(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Et(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Zt(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function dt(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function J(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ut(W){V.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),V.copy(W))}function bt(W){B.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),B.copy(W))}function Gt(W,St){let st=f.get(St);st===void 0&&(st=new WeakMap,f.set(St,st));let ht=st.get(W);ht===void 0&&(ht=n.getUniformBlockIndex(St,W.name),st.set(W,ht))}function Wt(W,St){let ht=f.get(St).get(W);c.get(St)!==ht&&(n.uniformBlockBinding(St,ht,W.__bindingPointIndex),c.set(St,ht))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},H=null,nt={},u={},h=new WeakMap,d=[],p=null,x=!1,m=null,g=null,A=null,S=null,M=null,w=null,_=null,E=new Tt(0,0,0),C=0,y=!1,b=null,R=null,L=null,k=null,O=null,V.set(0,0,n.canvas.width,n.canvas.height),B.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:rt,bindFramebuffer:lt,drawBuffers:gt,useProgram:Lt,setBlending:G,setMaterial:_t,setFlipSided:tt,setCullFace:j,setLineWidth:at,setPolygonOffset:At,setScissorTest:mt,activeTexture:N,bindTexture:P,unbindTexture:Y,compressedTexImage2D:it,compressedTexImage3D:ut,texImage2D:J,texImage3D:ft,updateUBOMapping:Gt,uniformBlockBinding:Wt,texStorage2D:Zt,texStorage3D:dt,texSubImage2D:ot,texSubImage3D:Pt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Et,scissor:Ut,viewport:bt,reset:ee}}function Md(n,t,e,i){let s=Ay(i);switch(e){case jd:return n*t;case tp:return n*t;case ep:return n*t*2;case Mu:return n*t/s.components*s.byteLength;case bu:return n*t/s.components*s.byteLength;case np:return n*t*2/s.components*s.byteLength;case Su:return n*t*2/s.components*s.byteLength;case Qd:return n*t*3/s.components*s.byteLength;case Rn:return n*t*4/s.components*s.byteLength;case wu:return n*t*4/s.components*s.byteLength;case ka:case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oa:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rh:case ah:return Math.max(n,16)*Math.max(t,8)/4;case sh:case oh:return Math.max(n,8)*Math.max(t,8)/2;case ch:case lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Va:case Th:case Ah:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ip:case Eh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ch:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ay(n){switch(n){case yi:case Zd:return{byteLength:1,components:1};case yo:case Jd:case Do:return{byteLength:2,components:1};case vu:case yu:return{byteLength:2,components:4};case bs:case _u:case Gn:return{byteLength:4,components:1};case Kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ey(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ot,l=new WeakMap,u,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,P){return d?new OffscreenCanvas(N,P):Wa("canvas")}function x(N,P,Y){let it=1,ut=mt(N);if((ut.width>Y||ut.height>Y)&&(it=Y/Math.max(ut.width,ut.height)),it<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ot=Math.floor(it*ut.width),Pt=Math.floor(it*ut.height);u===void 0&&(u=p(ot,Pt));let yt=P?p(ot,Pt):u;return yt.width=ot,yt.height=Pt,yt.getContext("2d").drawImage(N,0,0,ot,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+ot+"x"+Pt+")."),yt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),N;return N}function m(N){return N.generateMipmaps}function g(N){n.generateMipmap(N)}function A(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(N,P,Y,it,ut=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ot=P;if(P===n.RED&&(Y===n.FLOAT&&(ot=n.R32F),Y===n.HALF_FLOAT&&(ot=n.R16F),Y===n.UNSIGNED_BYTE&&(ot=n.R8)),P===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ot=n.R8UI),Y===n.UNSIGNED_SHORT&&(ot=n.R16UI),Y===n.UNSIGNED_INT&&(ot=n.R32UI),Y===n.BYTE&&(ot=n.R8I),Y===n.SHORT&&(ot=n.R16I),Y===n.INT&&(ot=n.R32I)),P===n.RG&&(Y===n.FLOAT&&(ot=n.RG32F),Y===n.HALF_FLOAT&&(ot=n.RG16F),Y===n.UNSIGNED_BYTE&&(ot=n.RG8)),P===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ot=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ot=n.RG16UI),Y===n.UNSIGNED_INT&&(ot=n.RG32UI),Y===n.BYTE&&(ot=n.RG8I),Y===n.SHORT&&(ot=n.RG16I),Y===n.INT&&(ot=n.RG32I)),P===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),Y===n.UNSIGNED_INT&&(ot=n.RGB32UI),Y===n.BYTE&&(ot=n.RGB8I),Y===n.SHORT&&(ot=n.RGB16I),Y===n.INT&&(ot=n.RGB32I)),P===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ot=n.RGBA32UI),Y===n.BYTE&&(ot=n.RGBA8I),Y===n.SHORT&&(ot=n.RGBA16I),Y===n.INT&&(ot=n.RGBA32I)),P===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),P===n.RGBA){let Pt=ut?vc:Qt.getTransfer(it);Y===n.FLOAT&&(ot=n.RGBA32F),Y===n.HALF_FLOAT&&(ot=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ot=Pt===le?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function M(N,P){let Y;return N?P===null||P===bs||P===yr?Y=n.DEPTH24_STENCIL8:P===Gn?Y=n.DEPTH32F_STENCIL8:P===yo&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===bs||P===yr?Y=n.DEPTH_COMPONENT24:P===Gn?Y=n.DEPTH_COMPONENT32F:P===yo&&(Y=n.DEPTH_COMPONENT16),Y}function w(N,P){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==wn&&N.minFilter!==ii?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function _(N){let P=N.target;P.removeEventListener("dispose",_),C(P),P.isVideoTexture&&l.delete(P)}function E(N){let P=N.target;P.removeEventListener("dispose",E),b(P)}function C(N){let P=i.get(N);if(P.__webglInit===void 0)return;let Y=N.source,it=h.get(Y);if(it){let ut=it[P.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&y(N),Object.keys(it).length===0&&h.delete(Y)}i.remove(N)}function y(N){let P=i.get(N);n.deleteTexture(P.__webglTexture);let Y=N.source,it=h.get(Y);delete it[P.__cacheKey],o.memory.textures--}function b(N){let P=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(P.__webglFramebuffer[it]))for(let ut=0;ut<P.__webglFramebuffer[it].length;ut++)n.deleteFramebuffer(P.__webglFramebuffer[it][ut]);else n.deleteFramebuffer(P.__webglFramebuffer[it]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[it])}else{if(Array.isArray(P.__webglFramebuffer))for(let it=0;it<P.__webglFramebuffer.length;it++)n.deleteFramebuffer(P.__webglFramebuffer[it]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let it=0;it<P.__webglColorRenderbuffer.length;it++)P.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[it]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Y=N.textures;for(let it=0,ut=Y.length;it<ut;it++){let ot=i.get(Y[it]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),i.remove(Y[it])}i.remove(N)}let R=0;function L(){R=0}function k(){let N=R;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),R+=1,N}function O(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function v(N,P){let Y=i.get(N);if(N.isVideoTexture&&at(N),N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){let it=N.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(Y,N,P);return}}e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+P)}function T(N,P){let Y=i.get(N);if(N.version>0&&Y.__version!==N.version){B(Y,N,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+P)}function F(N,P){let Y=i.get(N);if(N.version>0&&Y.__version!==N.version){B(Y,N,P);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+P)}function I(N,P){let Y=i.get(N);if(N.version>0&&Y.__version!==N.version){U(Y,N,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+P)}let H={[nh]:n.REPEAT,[ys]:n.CLAMP_TO_EDGE,[ih]:n.MIRRORED_REPEAT},nt={[wn]:n.NEAREST,[ug]:n.NEAREST_MIPMAP_NEAREST,[ra]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[ll]:n.LINEAR_MIPMAP_NEAREST,[Ms]:n.LINEAR_MIPMAP_LINEAR},X={[mg]:n.NEVER,[Mg]:n.ALWAYS,[gg]:n.LESS,[rp]:n.LEQUAL,[xg]:n.EQUAL,[yg]:n.GEQUAL,[_g]:n.GREATER,[vg]:n.NOTEQUAL};function ct(N,P){if(P.type===Gn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===ii||P.magFilter===ll||P.magFilter===ra||P.magFilter===Ms||P.minFilter===ii||P.minFilter===ll||P.minFilter===ra||P.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,H[P.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,H[P.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,H[P.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,nt[P.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,nt[P.minFilter]),P.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,X[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===wn||P.minFilter!==ra&&P.minFilter!==Ms||P.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function V(N,P){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",_));let it=P.source,ut=h.get(it);ut===void 0&&(ut={},h.set(it,ut));let ot=O(P);if(ot!==N.__cacheKey){ut[ot]===void 0&&(ut[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ut[ot].usedTimes++;let Pt=ut[N.__cacheKey];Pt!==void 0&&(ut[N.__cacheKey].usedTimes--,Pt.usedTimes===0&&y(P)),N.__cacheKey=ot,N.__webglTexture=ut[ot].texture}return Y}function B(N,P,Y){let it=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(it=n.TEXTURE_3D);let ut=V(N,P),ot=P.source;e.bindTexture(it,N.__webglTexture,n.TEXTURE0+Y);let Pt=i.get(ot);if(ot.version!==Pt.__version||ut===!0){e.activeTexture(n.TEXTURE0+Y);let yt=Qt.getPrimaries(Qt.workingColorSpace),Et=P.colorSpace===Xi?null:Qt.getPrimaries(P.colorSpace),Zt=P.colorSpace===Xi||yt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let dt=x(P.image,!1,s.maxTextureSize);dt=At(P,dt);let J=r.convert(P.format,P.colorSpace),ft=r.convert(P.type),Ut=S(P.internalFormat,J,ft,P.colorSpace,P.isVideoTexture);ct(it,P);let bt,Gt=P.mipmaps,Wt=P.isVideoTexture!==!0,ee=Pt.__version===void 0||ut===!0,W=ot.dataReady,St=w(P,dt);if(P.isDepthTexture)Ut=M(P.format===Mr,P.type),ee&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Ut,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,dt.width,dt.height,0,J,ft,null));else if(P.isDataTexture)if(Gt.length>0){Wt&&ee&&e.texStorage2D(n.TEXTURE_2D,St,Ut,Gt[0].width,Gt[0].height);for(let st=0,ht=Gt.length;st<ht;st++)bt=Gt[st],Wt?W&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,bt.width,bt.height,J,ft,bt.data):e.texImage2D(n.TEXTURE_2D,st,Ut,bt.width,bt.height,0,J,ft,bt.data);P.generateMipmaps=!1}else Wt?(ee&&e.texStorage2D(n.TEXTURE_2D,St,Ut,dt.width,dt.height),W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt.width,dt.height,J,ft,dt.data)):e.texImage2D(n.TEXTURE_2D,0,Ut,dt.width,dt.height,0,J,ft,dt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Wt&&ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Ut,Gt[0].width,Gt[0].height,dt.depth);for(let st=0,ht=Gt.length;st<ht;st++)if(bt=Gt[st],P.format!==Rn)if(J!==null)if(Wt){if(W)if(P.layerUpdates.size>0){let vt=Md(bt.width,bt.height,P.format,P.type);for(let Mt of P.layerUpdates){let Ht=bt.data.subarray(Mt*vt/bt.data.BYTES_PER_ELEMENT,(Mt+1)*vt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Mt,bt.width,bt.height,1,J,Ht)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,bt.width,bt.height,dt.depth,J,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,Ut,bt.width,bt.height,dt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,bt.width,bt.height,dt.depth,J,ft,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,Ut,bt.width,bt.height,dt.depth,0,J,ft,bt.data)}else{Wt&&ee&&e.texStorage2D(n.TEXTURE_2D,St,Ut,Gt[0].width,Gt[0].height);for(let st=0,ht=Gt.length;st<ht;st++)bt=Gt[st],P.format!==Rn?J!==null?Wt?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,bt.width,bt.height,J,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,Ut,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?W&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,bt.width,bt.height,J,ft,bt.data):e.texImage2D(n.TEXTURE_2D,st,Ut,bt.width,bt.height,0,J,ft,bt.data)}else if(P.isDataArrayTexture)if(Wt){if(ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Ut,dt.width,dt.height,dt.depth),W)if(P.layerUpdates.size>0){let st=Md(dt.width,dt.height,P.format,P.type);for(let ht of P.layerUpdates){let vt=dt.data.subarray(ht*st/dt.data.BYTES_PER_ELEMENT,(ht+1)*st/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,dt.width,dt.height,1,J,ft,vt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,J,ft,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,dt.width,dt.height,dt.depth,0,J,ft,dt.data);else if(P.isData3DTexture)Wt?(ee&&e.texStorage3D(n.TEXTURE_3D,St,Ut,dt.width,dt.height,dt.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,J,ft,dt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,dt.width,dt.height,dt.depth,0,J,ft,dt.data);else if(P.isFramebufferTexture){if(ee)if(Wt)e.texStorage2D(n.TEXTURE_2D,St,Ut,dt.width,dt.height);else{let st=dt.width,ht=dt.height;for(let vt=0;vt<St;vt++)e.texImage2D(n.TEXTURE_2D,vt,Ut,st,ht,0,J,ft,null),st>>=1,ht>>=1}}else if(Gt.length>0){if(Wt&&ee){let st=mt(Gt[0]);e.texStorage2D(n.TEXTURE_2D,St,Ut,st.width,st.height)}for(let st=0,ht=Gt.length;st<ht;st++)bt=Gt[st],Wt?W&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,J,ft,bt):e.texImage2D(n.TEXTURE_2D,st,Ut,J,ft,bt);P.generateMipmaps=!1}else if(Wt){if(ee){let st=mt(dt);e.texStorage2D(n.TEXTURE_2D,St,Ut,st.width,st.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,J,ft,dt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,J,ft,dt);m(P)&&g(it),Pt.__version=ot.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function U(N,P,Y){if(P.image.length!==6)return;let it=V(N,P),ut=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+Y);let ot=i.get(ut);if(ut.version!==ot.__version||it===!0){e.activeTexture(n.TEXTURE0+Y);let Pt=Qt.getPrimaries(Qt.workingColorSpace),yt=P.colorSpace===Xi?null:Qt.getPrimaries(P.colorSpace),Et=P.colorSpace===Xi||Pt===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Zt=P.isCompressedTexture||P.image[0].isCompressedTexture,dt=P.image[0]&&P.image[0].isDataTexture,J=[];for(let ht=0;ht<6;ht++)!Zt&&!dt?J[ht]=x(P.image[ht],!0,s.maxCubemapSize):J[ht]=dt?P.image[ht].image:P.image[ht],J[ht]=At(P,J[ht]);let ft=J[0],Ut=r.convert(P.format,P.colorSpace),bt=r.convert(P.type),Gt=S(P.internalFormat,Ut,bt,P.colorSpace),Wt=P.isVideoTexture!==!0,ee=ot.__version===void 0||it===!0,W=ut.dataReady,St=w(P,ft);ct(n.TEXTURE_CUBE_MAP,P);let st;if(Zt){Wt&&ee&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Gt,ft.width,ft.height);for(let ht=0;ht<6;ht++){st=J[ht].mipmaps;for(let vt=0;vt<st.length;vt++){let Mt=st[vt];P.format!==Rn?Ut!==null?Wt?W&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt,0,0,Mt.width,Mt.height,Ut,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt,Gt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt,0,0,Mt.width,Mt.height,Ut,bt,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt,Gt,Mt.width,Mt.height,0,Ut,bt,Mt.data)}}}else{if(st=P.mipmaps,Wt&&ee){st.length>0&&St++;let ht=mt(J[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Gt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(dt){Wt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,J[ht].width,J[ht].height,Ut,bt,J[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Gt,J[ht].width,J[ht].height,0,Ut,bt,J[ht].data);for(let vt=0;vt<st.length;vt++){let Ht=st[vt].image[ht].image;Wt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt+1,0,0,Ht.width,Ht.height,Ut,bt,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt+1,Gt,Ht.width,Ht.height,0,Ut,bt,Ht.data)}}else{Wt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ut,bt,J[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Gt,Ut,bt,J[ht]);for(let vt=0;vt<st.length;vt++){let Mt=st[vt];Wt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt+1,0,0,Ut,bt,Mt.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt+1,Gt,Ut,bt,Mt.image[ht])}}}m(P)&&g(n.TEXTURE_CUBE_MAP),ot.__version=ut.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function Z(N,P,Y,it,ut,ot){let Pt=r.convert(Y.format,Y.colorSpace),yt=r.convert(Y.type),Et=S(Y.internalFormat,Pt,yt,Y.colorSpace),Zt=i.get(P),dt=i.get(Y);if(dt.__renderTarget=P,!Zt.__hasExternalTextures){let J=Math.max(1,P.width>>ot),ft=Math.max(1,P.height>>ot);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,ot,Et,J,ft,P.depth,0,Pt,yt,null):e.texImage2D(ut,ot,Et,J,ft,0,Pt,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),j(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,ut,dt.__webglTexture,0,tt(P)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,ut,dt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function K(N,P,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,N),P.depthBuffer){let it=P.depthTexture,ut=it&&it.isDepthTexture?it.type:null,ot=M(P.stencilBuffer,ut),Pt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=tt(P);j(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,ot,P.width,P.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,ot,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ot,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,N)}else{let it=P.textures;for(let ut=0;ut<it.length;ut++){let ot=it[ut],Pt=r.convert(ot.format,ot.colorSpace),yt=r.convert(ot.type),Et=S(ot.internalFormat,Pt,yt,ot.colorSpace),Zt=tt(P);Y&&j(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,Et,P.width,P.height):j(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt,Et,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Et,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=i.get(P.depthTexture);it.__renderTarget=P,(!it.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),v(P.depthTexture,0);let ut=it.__webglTexture,ot=tt(P);if(P.depthTexture.format===pr)j(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(P.depthTexture.format===Mr)j(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function lt(N){let P=i.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let it=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),it){let ut=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,it.removeEventListener("dispose",ut)};it.addEventListener("dispose",ut),P.__depthDisposeCallback=ut}P.__boundDepthTexture=it}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");rt(P.__webglFramebuffer,N)}else if(Y){P.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[it]),P.__webglDepthbuffer[it]===void 0)P.__webglDepthbuffer[it]=n.createRenderbuffer(),K(P.__webglDepthbuffer[it],N,!1);else{let ut=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=P.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),K(P.__webglDepthbuffer,N,!1);else{let it=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(N,P,Y){let it=i.get(N);P!==void 0&&Z(it.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&lt(N)}function Lt(N){let P=N.texture,Y=i.get(N),it=i.get(P);N.addEventListener("dispose",E);let ut=N.textures,ot=N.isWebGLCubeRenderTarget===!0,Pt=ut.length>1;if(Pt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=P.version,o.memory.textures++),ot){Y.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(P.mipmaps&&P.mipmaps.length>0){Y.__webglFramebuffer[yt]=[];for(let Et=0;Et<P.mipmaps.length;Et++)Y.__webglFramebuffer[yt][Et]=n.createFramebuffer()}else Y.__webglFramebuffer[yt]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){Y.__webglFramebuffer=[];for(let yt=0;yt<P.mipmaps.length;yt++)Y.__webglFramebuffer[yt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let yt=0,Et=ut.length;yt<Et;yt++){let Zt=i.get(ut[yt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&j(N)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let yt=0;yt<ut.length;yt++){let Et=ut[yt];Y.__webglColorRenderbuffer[yt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[yt]);let Zt=r.convert(Et.format,Et.colorSpace),dt=r.convert(Et.type),J=S(Et.internalFormat,Zt,dt,Et.colorSpace,N.isXRRenderTarget===!0),ft=tt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,J,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[yt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),K(Y.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),ct(n.TEXTURE_CUBE_MAP,P);for(let yt=0;yt<6;yt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Et=0;Et<P.mipmaps.length;Et++)Z(Y.__webglFramebuffer[yt][Et],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Et);else Z(Y.__webglFramebuffer[yt],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(P)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let yt=0,Et=ut.length;yt<Et;yt++){let Zt=ut[yt],dt=i.get(Zt);e.bindTexture(n.TEXTURE_2D,dt.__webglTexture),ct(n.TEXTURE_2D,Zt),Z(Y.__webglFramebuffer,N,Zt,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,0),m(Zt)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let yt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(yt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,it.__webglTexture),ct(yt,P),P.mipmaps&&P.mipmaps.length>0)for(let Et=0;Et<P.mipmaps.length;Et++)Z(Y.__webglFramebuffer[Et],N,P,n.COLOR_ATTACHMENT0,yt,Et);else Z(Y.__webglFramebuffer,N,P,n.COLOR_ATTACHMENT0,yt,0);m(P)&&g(yt),e.unbindTexture()}N.depthBuffer&&lt(N)}function Ct(N){let P=N.textures;for(let Y=0,it=P.length;Y<it;Y++){let ut=P[Y];if(m(ut)){let ot=A(N),Pt=i.get(ut).__webglTexture;e.bindTexture(ot,Pt),g(ot),e.unbindTexture()}}}let Dt=[],G=[];function _t(N){if(N.samples>0){if(j(N)===!1){let P=N.textures,Y=N.width,it=N.height,ut=n.COLOR_BUFFER_BIT,ot=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(N),yt=P.length>1;if(yt)for(let Et=0;Et<P.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Et=0;Et<P.length;Et++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),yt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Et]);let Zt=i.get(P[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,Y,it,0,0,Y,it,ut,n.NEAREST),c===!0&&(Dt.length=0,G.length=0,Dt.push(n.COLOR_ATTACHMENT0+Et),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Dt.push(ot),G.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),yt)for(let Et=0;Et<P.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Et]);let Zt=i.get(P[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let P=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function tt(N){return Math.min(s.maxSamples,N.samples)}function j(N){let P=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function at(N){let P=o.render.frame;l.get(N)!==P&&(l.set(N,P),N.update())}function At(N,P){let Y=N.colorSpace,it=N.format,ut=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==Rr&&Y!==Xi&&(Qt.getTransfer(Y)===le?(it!==Rn||ut!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),P}function mt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=v,this.setTexture2DArray=T,this.setTexture3D=F,this.setTextureCube=I,this.rebindTextures=gt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=j}function Cy(n,t){function e(i,s=Xi){let r,o=Qt.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===vu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zd)return n.BYTE;if(i===Jd)return n.SHORT;if(i===yo)return n.UNSIGNED_SHORT;if(i===_u)return n.INT;if(i===bs)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===Do)return n.HALF_FLOAT;if(i===jd)return n.ALPHA;if(i===Qd)return n.RGB;if(i===Rn)return n.RGBA;if(i===tp)return n.LUMINANCE;if(i===ep)return n.LUMINANCE_ALPHA;if(i===pr)return n.DEPTH_COMPONENT;if(i===Mr)return n.DEPTH_STENCIL;if(i===Mu)return n.RED;if(i===bu)return n.RED_INTEGER;if(i===np)return n.RG;if(i===Su)return n.RG_INTEGER;if(i===wu)return n.RGBA_INTEGER;if(i===ka||i===Ba||i===Oa||i===za)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sh||i===rh||i===oh||i===ah)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===lh||i===hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ch||i===lh)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===_h||i===vh||i===yh||i===Mh||i===bh||i===Sh||i===wh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wh)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===Th||i===Ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Va)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ip||i===Eh||i===Ch||i===Rh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Wh=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ry={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(f,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let l=f.joints["index-finger-tip"],u=f.joints["thumb-tip"],h=l.position.distanceTo(u.position),d=.02,p=.005;f.inputState.pinching&&h>d+p?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&h<=d-p&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ry)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iy=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new je({vertexShader:Py,fragmentShader:Iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Ge(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends Zi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,f=null,l=null,u=null,h=null,d=null,p=null,x=new Xh,m=e.getContextAttributes(),g=null,A=null,S=[],M=[],w=new Ot,_=null,E=new hn;E.viewport=new ne;let C=new hn;C.viewport=new ne;let y=[E,C],b=new Wh,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let U=S[B];return U===void 0&&(U=new xo,S[B]=U),U.getTargetRaySpace()},this.getControllerGrip=function(B){let U=S[B];return U===void 0&&(U=new xo,S[B]=U),U.getGripSpace()},this.getHand=function(B){let U=S[B];return U===void 0&&(U=new xo,S[B]=U),U.getHandSpace()};function k(B){let U=M.indexOf(B.inputSource);if(U===-1)return;let Z=S[U];Z!==void 0&&(Z.update(B.inputSource,B.frame,f||o),Z.dispatchEvent({type:B.type,data:B.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",v);for(let B=0;B<S.length;B++){let U=M[B];U!==null&&(M[B]=null,S[B].disconnect(U))}R=null,L=null,x.reset(),t.setRenderTarget(g),d=null,h=null,u=null,s=null,A=null,V.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(B){f=B},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",v),m.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let U={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,U),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Mi(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let U=null,Z=null,K=null;m.depth&&(K=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,U=m.stencil?Mr:pr,Z=m.stencil?yr:bs);let rt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(rt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),A=new Mi(h.textureWidth,h.textureHeight,{format:Rn,type:yi,depthTexture:new Ka(h.textureWidth,h.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),f=null,o=await s.requestReferenceSpace(a),V.setContext(s),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function v(B){for(let U=0;U<B.removed.length;U++){let Z=B.removed[U],K=M.indexOf(Z);K>=0&&(M[K]=null,S[K].disconnect(Z))}for(let U=0;U<B.added.length;U++){let Z=B.added[U],K=M.indexOf(Z);if(K===-1){for(let lt=0;lt<S.length;lt++)if(lt>=M.length){M.push(Z),K=lt;break}else if(M[lt]===null){M[lt]=Z,K=lt;break}if(K===-1)break}let rt=S[K];rt&&rt.connect(Z)}}let T=new z,F=new z;function I(B,U,Z){T.setFromMatrixPosition(U.matrixWorld),F.setFromMatrixPosition(Z.matrixWorld);let K=T.distanceTo(F),rt=U.projectionMatrix.elements,lt=Z.projectionMatrix.elements,gt=rt[14]/(rt[10]-1),Lt=rt[14]/(rt[10]+1),Ct=(rt[9]+1)/rt[5],Dt=(rt[9]-1)/rt[5],G=(rt[8]-1)/rt[0],_t=(lt[8]+1)/lt[0],tt=gt*G,j=gt*_t,at=K/(-G+_t),At=at*-G;if(U.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(At),B.translateZ(at),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),rt[10]===-1)B.projectionMatrix.copy(U.projectionMatrix),B.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let mt=gt+at,N=Lt+at,P=tt-At,Y=j+(K-At),it=Ct*Lt/N*mt,ut=Dt*Lt/N*mt;B.projectionMatrix.makePerspective(P,Y,it,ut,mt,N),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function H(B,U){U===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(U.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let U=B.near,Z=B.far;x.texture!==null&&(x.depthNear>0&&(U=x.depthNear),x.depthFar>0&&(Z=x.depthFar)),b.near=C.near=E.near=U,b.far=C.far=E.far=Z,(R!==b.near||L!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,L=b.far),E.layers.mask=B.layers.mask|2,C.layers.mask=B.layers.mask|4,b.layers.mask=E.layers.mask|C.layers.mask;let K=B.parent,rt=b.cameras;H(b,K);for(let lt=0;lt<rt.length;lt++)H(rt[lt],K);rt.length===2?I(b,E,C):b.projectionMatrix.copy(E.projectionMatrix),nt(B,b,K)};function nt(B,U,Z){Z===null?B.matrix.copy(U.matrixWorld):(B.matrix.copy(Z.matrixWorld),B.matrix.invert(),B.matrix.multiply(U.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(U.projectionMatrix),B.projectionMatrixInverse.copy(U.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Mo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(B){c=B,h!==null&&(h.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let X=null;function ct(B,U){if(l=U.getViewerPose(f||o),p=U,l!==null){let Z=l.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let K=!1;Z.length!==b.cameras.length&&(b.cameras.length=0,K=!0);for(let lt=0;lt<Z.length;lt++){let gt=Z[lt],Lt=null;if(d!==null)Lt=d.getViewport(gt);else{let Dt=u.getViewSubImage(h,gt);Lt=Dt.viewport,lt===0&&(t.setRenderTargetTextures(A,Dt.colorTexture,h.ignoreDepthValues?void 0:Dt.depthStencilTexture),t.setRenderTarget(A))}let Ct=y[lt];Ct===void 0&&(Ct=new hn,Ct.layers.enable(lt),Ct.viewport=new ne,y[lt]=Ct),Ct.matrix.fromArray(gt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(gt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),lt===0&&(b.matrix.copy(Ct.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),K===!0&&b.cameras.push(Ct)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")){let lt=u.getDepthInformation(Z[0]);lt&&lt.isValid&&lt.texture&&x.init(t,lt,s.renderState)}}for(let Z=0;Z<S.length;Z++){let K=M[Z],rt=S[Z];K!==null&&rt!==void 0&&rt.update(K,U,f||o)}X&&X(B,U),U.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:U}),p=null}let V=new lp;V.setAnimationLoop(ct),this.setAnimationLoop=function(B){X=B},this.dispose=function(){}}},gs=new pn,Ly=new Xt;function Dy(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,cp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,A,S,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),l(m,g)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,A,S):g.isSpriteMaterial?f(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let A=t.get(g),S=A.envMap,M=A.envMapRotation;S&&(m.envMap.value=S,gs.copy(M),gs.x*=-1,gs.y*=-1,gs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),m.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(gs)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,A,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*A,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,A){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let A=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,S){let M=S.program;i.uniformBlockBinding(A,M)}function f(A,S){let M=s[A.id];M===void 0&&(p(A),M=l(A),s[A.id]=M,A.addEventListener("dispose",m));let w=S.program;i.updateUBOMapping(A,w);let _=t.render.frame;r[A.id]!==_&&(h(A),r[A.id]=_)}function l(A){let S=u();A.__bindingPointIndex=S;let M=n.createBuffer(),w=A.__size,_=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){let S=s[A.id],M=A.uniforms,w=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let _=0,E=M.length;_<E;_++){let C=Array.isArray(M[_])?M[_]:[M[_]];for(let y=0,b=C.length;y<b;y++){let R=C[y];if(d(R,_,y,w)===!0){let L=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],O=0;for(let v=0;v<k.length;v++){let T=k[v],F=x(T);typeof T=="number"||typeof T=="boolean"?(R.__data[0]=T,n.bufferSubData(n.UNIFORM_BUFFER,L+O,R.__data)):T.isMatrix3?(R.__data[0]=T.elements[0],R.__data[1]=T.elements[1],R.__data[2]=T.elements[2],R.__data[3]=0,R.__data[4]=T.elements[3],R.__data[5]=T.elements[4],R.__data[6]=T.elements[5],R.__data[7]=0,R.__data[8]=T.elements[6],R.__data[9]=T.elements[7],R.__data[10]=T.elements[8],R.__data[11]=0):(T.toArray(R.__data,O),O+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(A,S,M,w){let _=A.value,E=S+"_"+M;if(w[E]===void 0)return typeof _=="number"||typeof _=="boolean"?w[E]=_:w[E]=_.clone(),!0;{let C=w[E];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return w[E]=_,!0}else if(C.equals(_)===!1)return C.copy(_),!0}return!1}function p(A){let S=A.uniforms,M=0,w=16;for(let E=0,C=S.length;E<C;E++){let y=Array.isArray(S[E])?S[E]:[S[E]];for(let b=0,R=y.length;b<R;b++){let L=y[b],k=Array.isArray(L.value)?L.value:[L.value];for(let O=0,v=k.length;O<v;O++){let T=k[O],F=x(T),I=M%w,H=I%F.boundary,nt=I+H;M+=H,nt!==0&&w-nt<F.storage&&(M+=w-nt),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=F.storage}}}let _=M%w;return _>0&&(M+=w-_),A.__size=M,A.__cache={},this}function x(A){let S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),S}function m(A){let S=A.target;S.removeEventListener("dispose",m);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:f,dispose:g}}var ja=class{constructor(t={}){let{canvas:e=Bg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,A=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=$i,this.toneMappingExposure=1;let M=this,w=!1,_=0,E=0,C=null,y=-1,b=null,R=new ne,L=new ne,k=null,O=new Tt(0),v=0,T=e.width,F=e.height,I=1,H=null,nt=null,X=new ne(0,0,T,F),ct=new ne(0,0,T,F),V=!1,B=new So,U=!1,Z=!1,K=new Xt,rt=new Xt,lt=new z,gt=new ne,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Dt(){return C===null?I:1}let G=i;function _t(D,q){return e.getContext(D,q)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),G===null){let q="webgl2";if(G=_t(q,D),G===null)throw _t(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let tt,j,at,At,mt,N,P,Y,it,ut,ot,Pt,yt,Et,Zt,dt,J,ft,Ut,bt,Gt,Wt,ee,W;function St(){tt=new J_(G),tt.init(),Wt=new Cy(G,tt),j=new W_(G,tt,t,Wt),at=new Ty(G,tt),j.reverseDepthBuffer&&h&&at.buffers.depth.setReversed(!0),At=new Q_(G),mt=new fy,N=new Ey(G,tt,at,mt,j,Wt,At),P=new q_(M),Y=new Z_(M),it=new o1(G),ee=new H_(G,it),ut=new K_(G,it,At,ee),ot=new ev(G,ut,it,At),Ut=new tv(G,j,N),dt=new X_(mt),Pt=new uy(M,P,Y,tt,j,ee,dt),yt=new Dy(M,mt),Et=new py,Zt=new yy(tt),ft=new V_(M,P,Y,at,ot,d,c),J=new Sy(M,ot,j),W=new Uy(G,At,j,at),bt=new G_(G,tt,At),Gt=new j_(G,tt,At),At.programs=Pt.programs,M.capabilities=j,M.extensions=tt,M.properties=mt,M.renderLists=Et,M.shadowMap=J,M.state=at,M.info=At}St();let st=new qh(M,G);this.xr=st,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let D=tt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=tt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(D){D!==void 0&&(I=D,this.setSize(T,F,!1))},this.getSize=function(D){return D.set(T,F)},this.setSize=function(D,q,Q=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=D,F=q,e.width=Math.floor(D*I),e.height=Math.floor(q*I),Q===!0&&(e.style.width=D+"px",e.style.height=q+"px"),this.setViewport(0,0,D,q)},this.getDrawingBufferSize=function(D){return D.set(T*I,F*I).floor()},this.setDrawingBufferSize=function(D,q,Q){T=D,F=q,I=Q,e.width=Math.floor(D*Q),e.height=Math.floor(q*Q),this.setViewport(0,0,D,q)},this.getCurrentViewport=function(D){return D.copy(R)},this.getViewport=function(D){return D.copy(X)},this.setViewport=function(D,q,Q,et){D.isVector4?X.set(D.x,D.y,D.z,D.w):X.set(D,q,Q,et),at.viewport(R.copy(X).multiplyScalar(I).round())},this.getScissor=function(D){return D.copy(ct)},this.setScissor=function(D,q,Q,et){D.isVector4?ct.set(D.x,D.y,D.z,D.w):ct.set(D,q,Q,et),at.scissor(L.copy(ct).multiplyScalar(I).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(D){at.setScissorTest(V=D)},this.setOpaqueSort=function(D){H=D},this.setTransparentSort=function(D){nt=D},this.getClearColor=function(D){return D.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(D=!0,q=!0,Q=!0){let et=0;if(D){let $=!1;if(C!==null){let xt=C.texture.format;$=xt===wu||xt===Su||xt===bu}if($){let xt=C.texture.type,Rt=xt===yi||xt===bs||xt===yo||xt===yr||xt===vu||xt===yu,Nt=ft.getClearColor(),Ft=ft.getClearAlpha(),$t=Nt.r,Jt=Nt.g,kt=Nt.b;Rt?(p[0]=$t,p[1]=Jt,p[2]=kt,p[3]=Ft,G.clearBufferuiv(G.COLOR,0,p)):(x[0]=$t,x[1]=Jt,x[2]=kt,x[3]=Ft,G.clearBufferiv(G.COLOR,0,x))}else et|=G.COLOR_BUFFER_BIT}q&&(et|=G.DEPTH_BUFFER_BIT),Q&&(et|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Et.dispose(),Zt.dispose(),mt.dispose(),P.dispose(),Y.dispose(),ot.dispose(),ee.dispose(),W.dispose(),Pt.dispose(),st.dispose(),st.removeEventListener("sessionstart",df),st.removeEventListener("sessionend",pf),hs.stop()};function ht(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let D=At.autoReset,q=J.enabled,Q=J.autoUpdate,et=J.needsUpdate,$=J.type;St(),At.autoReset=D,J.enabled=q,J.autoUpdate=Q,J.needsUpdate=et,J.type=$}function Mt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ht(D){let q=D.target;q.removeEventListener("dispose",Ht),ye(q)}function ye(D){Ze(D),mt.remove(D)}function Ze(D){let q=mt.get(D).programs;q!==void 0&&(q.forEach(function(Q){Pt.releaseProgram(Q)}),D.isShaderMaterial&&Pt.releaseShaderCache(D))}this.renderBufferDirect=function(D,q,Q,et,$,xt){q===null&&(q=Lt);let Rt=$.isMesh&&$.matrixWorld.determinant()<0,Nt=L0(D,q,Q,et,$);at.setMaterial(et,Rt);let Ft=Q.index,$t=1;if(et.wireframe===!0){if(Ft=ut.getWireframeAttribute(Q),Ft===void 0)return;$t=2}let Jt=Q.drawRange,kt=Q.attributes.position,te=Jt.start*$t,he=(Jt.start+Jt.count)*$t;xt!==null&&(te=Math.max(te,xt.start*$t),he=Math.min(he,(xt.start+xt.count)*$t)),Ft!==null?(te=Math.max(te,0),he=Math.min(he,Ft.count)):kt!=null&&(te=Math.max(te,0),he=Math.min(he,kt.count));let de=he-te;if(de<0||de===1/0)return;ee.setup($,et,Nt,Q,Ft);let cn,se=bt;if(Ft!==null&&(cn=it.get(Ft),se=Gt,se.setIndex(cn)),$.isMesh)et.wireframe===!0?(at.setLineWidth(et.wireframeLinewidth*Dt()),se.setMode(G.LINES)):se.setMode(G.TRIANGLES);else if($.isLine){let Bt=et.linewidth;Bt===void 0&&(Bt=1),at.setLineWidth(Bt*Dt()),$.isLineSegments?se.setMode(G.LINES):$.isLineLoop?se.setMode(G.LINE_LOOP):se.setMode(G.LINE_STRIP)}else $.isPoints?se.setMode(G.POINTS):$.isSprite&&se.setMode(G.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)se.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))se.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Bt=$._multiDrawStarts,hi=$._multiDrawCounts,re=$._multiDrawCount,Bn=Ft?it.get(Ft).bytesPerElement:1,Ys=mt.get(et).currentProgram.getUniforms();for(let Mn=0;Mn<re;Mn++)Ys.setValue(G,"_gl_DrawID",Mn),se.render(Bt[Mn]/Bn,hi[Mn])}else if($.isInstancedMesh)se.renderInstances(te,de,$.count);else if(Q.isInstancedBufferGeometry){let Bt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,hi=Math.min(Q.instanceCount,Bt);se.renderInstances(te,de,hi)}else se.render(te,de)};function ae(D,q,Q){D.transparent===!0&&D.side===Ve&&D.forceSinglePass===!1?(D.side=un,D.needsUpdate=!0,sa(D,q,Q),D.side=Yi,D.needsUpdate=!0,sa(D,q,Q),D.side=Ve):sa(D,q,Q)}this.compile=function(D,q,Q=null){Q===null&&(Q=D),g=Zt.get(Q),g.init(q),S.push(g),Q.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),D!==Q&&D.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights();let et=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let xt=$.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){let Nt=xt[Rt];ae(Nt,Q,$),et.add(Nt)}else ae(xt,Q,$),et.add(xt)}),S.pop(),g=null,et},this.compileAsync=function(D,q,Q=null){let et=this.compile(D,q,Q);return new Promise($=>{function xt(){if(et.forEach(function(Rt){mt.get(Rt).currentProgram.isReady()&&et.delete(Rt)}),et.size===0){$(D);return}setTimeout(xt,10)}tt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let kn=null;function li(D){kn&&kn(D)}function df(){hs.stop()}function pf(){hs.start()}let hs=new lp;hs.setAnimationLoop(li),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(D){kn=D,st.setAnimationLoop(D),D===null?hs.stop():hs.start()},st.addEventListener("sessionstart",df),st.addEventListener("sessionend",pf),this.render=function(D,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(q),q=st.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,q,C),g=Zt.get(D,S.length),g.init(q),S.push(g),rt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B.setFromProjectionMatrix(rt),Z=this.localClippingEnabled,U=dt.init(this.clippingPlanes,Z),m=Et.get(D,A.length),m.init(),A.push(m),st.enabled===!0&&st.isPresenting===!0){let xt=M.xr.getDepthSensingMesh();xt!==null&&cl(xt,q,-1/0,M.sortObjects)}cl(D,q,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(H,nt),Ct=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ct&&ft.addToRenderList(m,D),this.info.render.frame++,U===!0&&dt.beginShadows();let Q=g.state.shadowsArray;J.render(Q,D,q),U===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,$=m.transmissive;if(g.setupLights(),q.isArrayCamera){let xt=q.cameras;if($.length>0)for(let Rt=0,Nt=xt.length;Rt<Nt;Rt++){let Ft=xt[Rt];gf(et,$,D,Ft)}Ct&&ft.render(D);for(let Rt=0,Nt=xt.length;Rt<Nt;Rt++){let Ft=xt[Rt];mf(m,D,Ft,Ft.viewport)}}else $.length>0&&gf(et,$,D,q),Ct&&ft.render(D),mf(m,D,q);C!==null&&(N.updateMultisampleRenderTarget(C),N.updateRenderTargetMipmap(C)),D.isScene===!0&&D.onAfterRender(M,D,q),ee.resetDefaultState(),y=-1,b=null,S.pop(),S.length>0?(g=S[S.length-1],U===!0&&dt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function cl(D,q,Q,et){if(D.visible===!1)return;if(D.layers.test(q.layers)){if(D.isGroup)Q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(q);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||B.intersectsSprite(D)){et&&gt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(rt);let Rt=ot.update(D),Nt=D.material;Nt.visible&&m.push(D,Rt,Nt,Q,gt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||B.intersectsObject(D))){let Rt=ot.update(D),Nt=D.material;if(et&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),gt.copy(D.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),gt.copy(Rt.boundingSphere.center)),gt.applyMatrix4(D.matrixWorld).applyMatrix4(rt)),Array.isArray(Nt)){let Ft=Rt.groups;for(let $t=0,Jt=Ft.length;$t<Jt;$t++){let kt=Ft[$t],te=Nt[kt.materialIndex];te&&te.visible&&m.push(D,Rt,te,Q,gt.z,kt)}}else Nt.visible&&m.push(D,Rt,Nt,Q,gt.z,null)}}let xt=D.children;for(let Rt=0,Nt=xt.length;Rt<Nt;Rt++)cl(xt[Rt],q,Q,et)}function mf(D,q,Q,et){let $=D.opaque,xt=D.transmissive,Rt=D.transparent;g.setupLightsView(Q),U===!0&&dt.setGlobalState(M.clippingPlanes,Q),et&&at.viewport(R.copy(et)),$.length>0&&ia($,q,Q),xt.length>0&&ia(xt,q,Q),Rt.length>0&&ia(Rt,q,Q),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function gf(D,q,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[et.id]===void 0&&(g.state.transmissionRenderTarget[et.id]=new Mi(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Do:yi,minFilter:Ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let xt=g.state.transmissionRenderTarget[et.id],Rt=et.viewport||R;xt.setSize(Rt.z,Rt.w);let Nt=M.getRenderTarget();M.setRenderTarget(xt),M.getClearColor(O),v=M.getClearAlpha(),v<1&&M.setClearColor(16777215,.5),M.clear(),Ct&&ft.render(Q);let Ft=M.toneMapping;M.toneMapping=$i;let $t=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),g.setupLightsView(et),U===!0&&dt.setGlobalState(M.clippingPlanes,et),ia(D,Q,et),N.updateMultisampleRenderTarget(xt),N.updateRenderTargetMipmap(xt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let kt=0,te=q.length;kt<te;kt++){let he=q[kt],de=he.object,cn=he.geometry,se=he.material,Bt=he.group;if(se.side===Ve&&de.layers.test(et.layers)){let hi=se.side;se.side=un,se.needsUpdate=!0,xf(de,Q,et,cn,se,Bt),se.side=hi,se.needsUpdate=!0,Jt=!0}}Jt===!0&&(N.updateMultisampleRenderTarget(xt),N.updateRenderTargetMipmap(xt))}M.setRenderTarget(Nt),M.setClearColor(O,v),$t!==void 0&&(et.viewport=$t),M.toneMapping=Ft}function ia(D,q,Q){let et=q.isScene===!0?q.overrideMaterial:null;for(let $=0,xt=D.length;$<xt;$++){let Rt=D[$],Nt=Rt.object,Ft=Rt.geometry,$t=et===null?Rt.material:et,Jt=Rt.group;Nt.layers.test(Q.layers)&&xf(Nt,q,Q,Ft,$t,Jt)}}function xf(D,q,Q,et,$,xt){D.onBeforeRender(M,q,Q,et,$,xt),D.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(M,q,Q,et,D,xt),$.transparent===!0&&$.side===Ve&&$.forceSinglePass===!1?($.side=un,$.needsUpdate=!0,M.renderBufferDirect(Q,q,et,$,D,xt),$.side=Yi,$.needsUpdate=!0,M.renderBufferDirect(Q,q,et,$,D,xt),$.side=Ve):M.renderBufferDirect(Q,q,et,$,D,xt),D.onAfterRender(M,q,Q,et,$,xt)}function sa(D,q,Q){q.isScene!==!0&&(q=Lt);let et=mt.get(D),$=g.state.lights,xt=g.state.shadowsArray,Rt=$.state.version,Nt=Pt.getParameters(D,$.state,xt,q,Q),Ft=Pt.getProgramCacheKey(Nt),$t=et.programs;et.environment=D.isMeshStandardMaterial?q.environment:null,et.fog=q.fog,et.envMap=(D.isMeshStandardMaterial?Y:P).get(D.envMap||et.environment),et.envMapRotation=et.environment!==null&&D.envMap===null?q.environmentRotation:D.envMapRotation,$t===void 0&&(D.addEventListener("dispose",Ht),$t=new Map,et.programs=$t);let Jt=$t.get(Ft);if(Jt!==void 0){if(et.currentProgram===Jt&&et.lightsStateVersion===Rt)return vf(D,Nt),Jt}else Nt.uniforms=Pt.getUniforms(D),D.onBeforeCompile(Nt,M),Jt=Pt.acquireProgram(Nt,Ft),$t.set(Ft,Jt),et.uniforms=Nt.uniforms;let kt=et.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(kt.clippingPlanes=dt.uniform),vf(D,Nt),et.needsLights=U0(D),et.lightsStateVersion=Rt,et.needsLights&&(kt.ambientLightColor.value=$.state.ambient,kt.lightProbe.value=$.state.probe,kt.directionalLights.value=$.state.directional,kt.directionalLightShadows.value=$.state.directionalShadow,kt.spotLights.value=$.state.spot,kt.spotLightShadows.value=$.state.spotShadow,kt.rectAreaLights.value=$.state.rectArea,kt.ltc_1.value=$.state.rectAreaLTC1,kt.ltc_2.value=$.state.rectAreaLTC2,kt.pointLights.value=$.state.point,kt.pointLightShadows.value=$.state.pointShadow,kt.hemisphereLights.value=$.state.hemi,kt.directionalShadowMap.value=$.state.directionalShadowMap,kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,kt.spotShadowMap.value=$.state.spotShadowMap,kt.spotLightMatrix.value=$.state.spotLightMatrix,kt.spotLightMap.value=$.state.spotLightMap,kt.pointShadowMap.value=$.state.pointShadowMap,kt.pointShadowMatrix.value=$.state.pointShadowMatrix),et.currentProgram=Jt,et.uniformsList=null,Jt}function _f(D){if(D.uniformsList===null){let q=D.currentProgram.getUniforms();D.uniformsList=gr.seqWithValue(q.seq,D.uniforms)}return D.uniformsList}function vf(D,q){let Q=mt.get(D);Q.outputColorSpace=q.outputColorSpace,Q.batching=q.batching,Q.batchingColor=q.batchingColor,Q.instancing=q.instancing,Q.instancingColor=q.instancingColor,Q.instancingMorph=q.instancingMorph,Q.skinning=q.skinning,Q.morphTargets=q.morphTargets,Q.morphNormals=q.morphNormals,Q.morphColors=q.morphColors,Q.morphTargetsCount=q.morphTargetsCount,Q.numClippingPlanes=q.numClippingPlanes,Q.numIntersection=q.numClipIntersection,Q.vertexAlphas=q.vertexAlphas,Q.vertexTangents=q.vertexTangents,Q.toneMapping=q.toneMapping}function L0(D,q,Q,et,$){q.isScene!==!0&&(q=Lt),N.resetTextureUnits();let xt=q.fog,Rt=et.isMeshStandardMaterial?q.environment:null,Nt=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Rr,Ft=(et.isMeshStandardMaterial?Y:P).get(et.envMap||Rt),$t=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Jt=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),kt=!!Q.morphAttributes.position,te=!!Q.morphAttributes.normal,he=!!Q.morphAttributes.color,de=$i;et.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(de=M.toneMapping);let cn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,se=cn!==void 0?cn.length:0,Bt=mt.get(et),hi=g.state.lights;if(U===!0&&(Z===!0||D!==b)){let En=D===b&&et.id===y;dt.setState(et,D,En)}let re=!1;et.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==hi.state.version||Bt.outputColorSpace!==Nt||$.isBatchedMesh&&Bt.batching===!1||!$.isBatchedMesh&&Bt.batching===!0||$.isBatchedMesh&&Bt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Bt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Bt.instancing===!1||!$.isInstancedMesh&&Bt.instancing===!0||$.isSkinnedMesh&&Bt.skinning===!1||!$.isSkinnedMesh&&Bt.skinning===!0||$.isInstancedMesh&&Bt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Bt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Bt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Bt.instancingMorph===!1&&$.morphTexture!==null||Bt.envMap!==Ft||et.fog===!0&&Bt.fog!==xt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==dt.numPlanes||Bt.numIntersection!==dt.numIntersection)||Bt.vertexAlphas!==$t||Bt.vertexTangents!==Jt||Bt.morphTargets!==kt||Bt.morphNormals!==te||Bt.morphColors!==he||Bt.toneMapping!==de||Bt.morphTargetsCount!==se)&&(re=!0):(re=!0,Bt.__version=et.version);let Bn=Bt.currentProgram;re===!0&&(Bn=sa(et,q,$));let Ys=!1,Mn=!1,no=!1,pe=Bn.getUniforms(),ei=Bt.uniforms;if(at.useProgram(Bn.program)&&(Ys=!0,Mn=!0,no=!0),et.id!==y&&(y=et.id,Mn=!0),Ys||b!==D){at.buffers.depth.getReversed()?(K.copy(D.projectionMatrix),zg(K),Vg(K),pe.setValue(G,"projectionMatrix",K)):pe.setValue(G,"projectionMatrix",D.projectionMatrix),pe.setValue(G,"viewMatrix",D.matrixWorldInverse);let ki=pe.map.cameraPosition;ki!==void 0&&ki.setValue(G,lt.setFromMatrixPosition(D.matrixWorld)),j.logarithmicDepthBuffer&&pe.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&pe.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),b!==D&&(b=D,Mn=!0,no=!0)}if($.isSkinnedMesh){pe.setOptional(G,$,"bindMatrix"),pe.setOptional(G,$,"bindMatrixInverse");let En=$.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),pe.setValue(G,"boneTexture",En.boneTexture,N))}$.isBatchedMesh&&(pe.setOptional(G,$,"batchingTexture"),pe.setValue(G,"batchingTexture",$._matricesTexture,N),pe.setOptional(G,$,"batchingIdTexture"),pe.setValue(G,"batchingIdTexture",$._indirectTexture,N),pe.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&pe.setValue(G,"batchingColorTexture",$._colorsTexture,N));let io=Q.morphAttributes;if((io.position!==void 0||io.normal!==void 0||io.color!==void 0)&&Ut.update($,Q,Bn),(Mn||Bt.receiveShadow!==$.receiveShadow)&&(Bt.receiveShadow=$.receiveShadow,pe.setValue(G,"receiveShadow",$.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(ei.envMap.value=Ft,ei.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&q.environment!==null&&(ei.envMapIntensity.value=q.environmentIntensity),Mn&&(pe.setValue(G,"toneMappingExposure",M.toneMappingExposure),Bt.needsLights&&D0(ei,no),xt&&et.fog===!0&&yt.refreshFogUniforms(ei,xt),yt.refreshMaterialUniforms(ei,et,I,F,g.state.transmissionRenderTarget[D.id]),gr.upload(G,_f(Bt),ei,N)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(gr.upload(G,_f(Bt),ei,N),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&pe.setValue(G,"center",$.center),pe.setValue(G,"modelViewMatrix",$.modelViewMatrix),pe.setValue(G,"normalMatrix",$.normalMatrix),pe.setValue(G,"modelMatrix",$.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let En=et.uniformsGroups;for(let ki=0,Bi=En.length;ki<Bi;ki++){let yf=En[ki];W.update(yf,Bn),W.bind(yf,Bn)}}return Bn}function D0(D,q){D.ambientLightColor.needsUpdate=q,D.lightProbe.needsUpdate=q,D.directionalLights.needsUpdate=q,D.directionalLightShadows.needsUpdate=q,D.pointLights.needsUpdate=q,D.pointLightShadows.needsUpdate=q,D.spotLights.needsUpdate=q,D.spotLightShadows.needsUpdate=q,D.rectAreaLights.needsUpdate=q,D.hemisphereLights.needsUpdate=q}function U0(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(D,q,Q){mt.get(D.texture).__webglTexture=q,mt.get(D.depthTexture).__webglTexture=Q;let et=mt.get(D);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=Q===void 0,et.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,q){let Q=mt.get(D);Q.__webglFramebuffer=q,Q.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(D,q=0,Q=0){C=D,_=q,E=Q;let et=!0,$=null,xt=!1,Rt=!1;if(D){let Ft=mt.get(D);if(Ft.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(G.FRAMEBUFFER,null),et=!1;else if(Ft.__webglFramebuffer===void 0)N.setupRenderTarget(D);else if(Ft.__hasExternalTextures)N.rebindTextures(D,mt.get(D.texture).__webglTexture,mt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let kt=D.depthTexture;if(Ft.__boundDepthTexture!==kt){if(kt!==null&&mt.has(kt)&&(D.width!==kt.image.width||D.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(D)}}let $t=D.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Rt=!0);let Jt=mt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Jt[q])?$=Jt[q][Q]:$=Jt[q],xt=!0):D.samples>0&&N.useMultisampledRTT(D)===!1?$=mt.get(D).__webglMultisampledFramebuffer:Array.isArray(Jt)?$=Jt[Q]:$=Jt,R.copy(D.viewport),L.copy(D.scissor),k=D.scissorTest}else R.copy(X).multiplyScalar(I).floor(),L.copy(ct).multiplyScalar(I).floor(),k=V;if(at.bindFramebuffer(G.FRAMEBUFFER,$)&&et&&at.drawBuffers(D,$),at.viewport(R),at.scissor(L),at.setScissorTest(k),xt){let Ft=mt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ft.__webglTexture,Q)}else if(Rt){let Ft=mt.get(D.texture),$t=q||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.__webglTexture,Q||0,$t)}y=-1},this.readRenderTargetPixels=function(D,q,Q,et,$,xt,Rt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=mt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Rt!==void 0&&(Nt=Nt[Rt]),Nt){at.bindFramebuffer(G.FRAMEBUFFER,Nt);try{let Ft=D.texture,$t=Ft.format,Jt=Ft.type;if(!j.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=D.width-et&&Q>=0&&Q<=D.height-$&&G.readPixels(q,Q,et,$,Wt.convert($t),Wt.convert(Jt),xt)}finally{let Ft=C!==null?mt.get(C).__webglFramebuffer:null;at.bindFramebuffer(G.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(D,q,Q,et,$,xt,Rt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=mt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Rt!==void 0&&(Nt=Nt[Rt]),Nt){let Ft=D.texture,$t=Ft.format,Jt=Ft.type;if(!j.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=D.width-et&&Q>=0&&Q<=D.height-$){at.bindFramebuffer(G.FRAMEBUFFER,Nt);let kt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,kt),G.bufferData(G.PIXEL_PACK_BUFFER,xt.byteLength,G.STREAM_READ),G.readPixels(q,Q,et,$,Wt.convert($t),Wt.convert(Jt),0);let te=C!==null?mt.get(C).__webglFramebuffer:null;at.bindFramebuffer(G.FRAMEBUFFER,te);let he=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Og(G,he,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,kt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xt),G.deleteBuffer(kt),G.deleteSync(he),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,q=null,Q=0){D.isTexture!==!0&&(fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,D=arguments[1]);let et=Math.pow(2,-Q),$=Math.floor(D.image.width*et),xt=Math.floor(D.image.height*et),Rt=q!==null?q.x:0,Nt=q!==null?q.y:0;N.setTexture2D(D,0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Rt,Nt,$,xt),at.unbindTexture()},this.copyTextureToTexture=function(D,q,Q=null,et=null,$=0){D.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,D=arguments[1],q=arguments[2],$=arguments[3]||0,Q=null);let xt,Rt,Nt,Ft,$t,Jt,kt,te,he,de=D.isCompressedTexture?D.mipmaps[$]:D.image;Q!==null?(xt=Q.max.x-Q.min.x,Rt=Q.max.y-Q.min.y,Nt=Q.isBox3?Q.max.z-Q.min.z:1,Ft=Q.min.x,$t=Q.min.y,Jt=Q.isBox3?Q.min.z:0):(xt=de.width,Rt=de.height,Nt=de.depth||1,Ft=0,$t=0,Jt=0),et!==null?(kt=et.x,te=et.y,he=et.z):(kt=0,te=0,he=0);let cn=Wt.convert(q.format),se=Wt.convert(q.type),Bt;q.isData3DTexture?(N.setTexture3D(q,0),Bt=G.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(N.setTexture2DArray(q,0),Bt=G.TEXTURE_2D_ARRAY):(N.setTexture2D(q,0),Bt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);let hi=G.getParameter(G.UNPACK_ROW_LENGTH),re=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Bn=G.getParameter(G.UNPACK_SKIP_PIXELS),Ys=G.getParameter(G.UNPACK_SKIP_ROWS),Mn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,de.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,de.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ft),G.pixelStorei(G.UNPACK_SKIP_ROWS,$t),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Jt);let no=D.isDataArrayTexture||D.isData3DTexture,pe=q.isDataArrayTexture||q.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let ei=mt.get(D),io=mt.get(q),En=mt.get(ei.__renderTarget),ki=mt.get(io.__renderTarget);at.bindFramebuffer(G.READ_FRAMEBUFFER,En.__webglFramebuffer),at.bindFramebuffer(G.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Bi=0;Bi<Nt;Bi++)no&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,mt.get(D).__webglTexture,$,Jt+Bi),D.isDepthTexture?(pe&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,mt.get(q).__webglTexture,$,he+Bi),G.blitFramebuffer(Ft,$t,xt,Rt,kt,te,xt,Rt,G.DEPTH_BUFFER_BIT,G.NEAREST)):pe?G.copyTexSubImage3D(Bt,$,kt,te,he+Bi,Ft,$t,xt,Rt):G.copyTexSubImage2D(Bt,$,kt,te,he+Bi,Ft,$t,xt,Rt);at.bindFramebuffer(G.READ_FRAMEBUFFER,null),at.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else pe?D.isDataTexture||D.isData3DTexture?G.texSubImage3D(Bt,$,kt,te,he,xt,Rt,Nt,cn,se,de.data):q.isCompressedArrayTexture?G.compressedTexSubImage3D(Bt,$,kt,te,he,xt,Rt,Nt,cn,de.data):G.texSubImage3D(Bt,$,kt,te,he,xt,Rt,Nt,cn,se,de):D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,$,kt,te,xt,Rt,cn,se,de.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,$,kt,te,de.width,de.height,cn,de.data):G.texSubImage2D(G.TEXTURE_2D,$,kt,te,xt,Rt,cn,se,de);G.pixelStorei(G.UNPACK_ROW_LENGTH,hi),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,re),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Bn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ys),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Mn),$===0&&q.generateMipmaps&&G.generateMipmap(Bt),at.unbindTexture()},this.copyTextureToTexture3D=function(D,q,Q=null,et=null,$=0){return D.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,et=arguments[1]||null,D=arguments[2],q=arguments[3],$=arguments[4]||0),fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,q,Q,et,$)},this.initRenderTarget=function(D){mt.get(D).__webglFramebuffer===void 0&&N.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?N.setTextureCube(D,0):D.isData3DTexture?N.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?N.setTexture2DArray(D,0):N.setTexture2D(D,0),at.unbindTexture()},this.resetState=function(){_=0,E=0,C=null,at.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Qa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wo=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var bd=new z,Sd=new ne,wd=new ne,Ny=new z,Td=new Xt,Aa=new z,kl=new Wn,Ad=new Xt,Bl=new Ss,tc=class extends Yt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wf,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Aa),this.boundingBox.expandByPoint(Aa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Aa),this.boundingSphere.expandByPoint(Aa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(s),t.ray.intersectsSphere(kl)!==!1&&(Ad.copy(s).invert(),Bl.copy(t.ray).applyMatrix4(Ad),!(this.boundingBox!==null&&Bl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ne,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Sd.fromBufferAttribute(s.attributes.skinIndex,t),wd.fromBufferAttribute(s.attributes.skinWeight,t),bd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=wd.getComponent(r);if(o!==0){let a=Sd.getComponent(r);Td.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Ny.copy(bd).applyMatrix4(Td),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},To=class extends Me{constructor(){super(),this.isBone=!0,this.type="Bone"}},Tr=class extends fn{constructor(t=null,e=1,i=1,s,r,o,a,c,f=wn,l=wn,u,h){super(null,o,a,c,f,l,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ed=new Xt,Fy=new Xt,ec=class n{constructor(t=[],e=[]){this.uuid=Ds(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Xt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Fy;Ed.multiplyMatrices(a,e[r]),Ed.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Tr(e,t,t,Rn,Gn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new To),this.bones.push(o),this.boneInverses.push(new Xt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},ws=class extends He{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new Xt,Cd=new Xt,Ea=[],Rd=new si,ky=new Xt,co=new Yt,lo=new Wn,Ts=class extends Yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ky)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,lr),Rd.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(Rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,lr),lo.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(i),t.ray.intersectsSphere(lo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Cd.multiplyMatrices(i,lr),co.matrixWorld=Cd,co.raycast(t,Ea);for(let o=0,a=Ea.length;o<a;o++){let c=Ea[o];c.instanceId=r,c.object=this,e.push(c)}Ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tr(new Float32Array(s*this.count),s,this.count,Mu,Gn));let r=this.morphTexture.source.data.data,o=0;for(let f=0;f<i.length;f++)o+=i[f];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ao=class extends bi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},nc=new z,ic=new z,Pd=new Xt,ho=new Ss,Ca=new Wn,Ol=new z,Id=new z,$h=class extends Me{constructor(t=new oe,e=new Ao){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)nc.fromBufferAttribute(e,s-1),ic.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=nc.distanceTo(ic);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;Pd.copy(s).invert(),ho.copy(t.ray).applyMatrix4(Pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=this.isLineSegments?2:1,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=f){let g=l.getX(x),A=l.getX(x+1),S=Ra(this,t,ho,c,g,A);S&&e.push(S)}if(this.isLineLoop){let x=l.getX(p-1),m=l.getX(d),g=Ra(this,t,ho,c,x,m);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=f){let g=Ra(this,t,ho,c,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=Ra(this,t,ho,c,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ra(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(nc.fromBufferAttribute(o,s),ic.fromBufferAttribute(o,r),e.distanceSqToSegment(nc,ic,Ol,Id)>i)return;Ol.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ol);if(!(c<t.near||c>t.far))return{distance:c,point:Id.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Ld=new z,Dd=new z,sc=class extends $h{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ld.fromBufferAttribute(e,s),Dd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ld.distanceTo(Dd);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var As=class extends bi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ud=new Xt,Yh=new Ss,Pa=new Wn,Ia=new z,Ar=class extends Me{constructor(t=new oe,e=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;Ud.copy(s).invert(),Yh.copy(t.ray).applyMatrix4(Ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=i.index,u=i.attributes.position;if(f!==null){let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,x=d;p<x;p++){let m=f.getX(p);Ia.fromBufferAttribute(u,m),Nd(Ia,m,c,s,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=h,x=d;p<x;p++)Ia.fromBufferAttribute(u,p),Nd(Ia,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nd(n,t,e,i,s,r,o){let a=Yh.distanceSqToPoint(n);if(a<e){let c=new z;Yh.closestPointToPoint(n,c),c.applyMatrix4(i);let f=s.ray.origin.distanceTo(c);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Er=class extends fn{constructor(t,e,i,s,r,o,a,c,f){super(t,e,i,s,r,o,a,c,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,f;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),f=i[s]-o,f<0)a=s+1;else if(f>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let l=i[s],h=i[s+1]-l,d=(o-l)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ot:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new z,s=[],r=[],o=[],a=new z,c=new Xt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let f=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);l<=f&&(f=l,i.set(1,0,0)),u<=f&&(f=u,i.set(0,1,0)),h<=f&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},rc=class extends Xn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),f=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=f-this.aY;c=h*l-d*u+this.aX,f=h*u+d*l+this.aY}return i.set(c,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zh=class extends rc{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,f){s(o,a,f*(a-r),f*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,f,l,u){let h=(o-r)/f-(a-r)/(f+l)+(a-o)/l,d=(a-o)/l-(c-o)/(l+u)+(c-a)/u;h*=l,d*=l,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var La=new z,zl=new Eu,Vl=new Eu,Hl=new Eu,qn=class extends Xn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let f,l;this.closed||a>0?f=s[(a-1)%r]:(La.subVectors(s[0],s[1]).add(s[0]),f=La);let u=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(La.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=La),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(f.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(l),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),zl.initNonuniformCatmullRom(f.x,u.x,h.x,l.x,p,x,m),Vl.initNonuniformCatmullRom(f.y,u.y,h.y,l.y,p,x,m),Hl.initNonuniformCatmullRom(f.z,u.z,h.z,l.z,p,x,m)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(f.x,u.x,h.x,l.x,this.tension),Vl.initCatmullRom(f.y,u.y,h.y,l.y,this.tension),Hl.initCatmullRom(f.z,u.z,h.z,l.z,this.tension));return i.set(zl.calc(c),Vl.calc(c),Hl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function By(n,t){let e=1-n;return e*e*t}function Oy(n,t){return 2*(1-n)*n*t}function zy(n,t){return n*n*t}function _o(n,t,e,i){return By(n,t)+Oy(n,e)+zy(n,i)}function Vy(n,t){let e=1-n;return e*e*e*t}function Hy(n,t){let e=1-n;return 3*e*e*n*t}function Gy(n,t){return 3*(1-n)*n*n*t}function Wy(n,t){return n*n*n*t}function vo(n,t,e,i,s){return Vy(n,t)+Hy(n,e)+Gy(n,i)+Wy(n,s)}var Jh=class extends Xn{constructor(t=new Ot,e=new Ot,i=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ot){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(vo(t,s.x,r.x,o.x,a.x),vo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kh=class extends Xn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(vo(t,s.x,r.x,o.x,a.x),vo(t,s.y,r.y,o.y,a.y),vo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jh=class extends Xn{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qh=class extends Xn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tu=class extends Xn{constructor(t=new Ot,e=new Ot,i=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ot){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(_o(t,s.x,r.x,o.x),_o(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends Xn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(_o(t,s.x,r.x,o.x),_o(t,s.y,r.y,o.y),_o(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eu=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],f=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Fd(a,c.x,f.x,l.x,u.x),Fd(a,c.y,f.y,l.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},Xy=Object.freeze({__proto__:null,ArcCurve:Zh,CatmullRomCurve3:qn,CubicBezierCurve:Jh,CubicBezierCurve3:Kh,EllipseCurve:rc,LineCurve:jh,LineCurve3:Qh,QuadraticBezierCurve:tu,QuadraticBezierCurve3:oc,SplineCurve:eu});var rn=class n extends oe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let f=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],h=[],d=[],p=0,x=[],m=i/2,g=0;A(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(l),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function A(){let M=new z,w=new z,_=0,E=(e-t)/i;for(let C=0;C<=r;C++){let y=[],b=C/r,R=b*(e-t)+t;for(let L=0;L<=s;L++){let k=L/s,O=k*c+a,v=Math.sin(O),T=Math.cos(O);w.x=R*v,w.y=-b*i+m,w.z=R*T,u.push(w.x,w.y,w.z),M.set(v,E,T).normalize(),h.push(M.x,M.y,M.z),d.push(k,1-b),y.push(p++)}x.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){let b=x[y][C],R=x[y+1][C],L=x[y+1][C+1],k=x[y][C+1];(t>0||y!==0)&&(l.push(b,R,k),_+=3),(e>0||y!==r-1)&&(l.push(R,L,k),_+=3)}f.addGroup(g,_,0),g+=_}function S(M){let w=p,_=new Ot,E=new z,C=0,y=M===!0?t:e,b=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*b,0),h.push(0,b,0),d.push(.5,.5),p++;let R=p;for(let L=0;L<=s;L++){let O=L/s*c+a,v=Math.cos(O),T=Math.sin(O);E.x=y*T,E.y=m*b,E.z=y*v,u.push(E.x,E.y,E.z),h.push(0,b,0),_.x=v*.5+.5,_.y=T*.5*b+.5,d.push(_.x,_.y),p++}for(let L=0;L<s;L++){let k=w+L,O=R+L;M===!0?l.push(O,O+1,k):l.push(O+1,O,k),C+=3}f.addGroup(g,C,M===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ac=class n extends rn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eo=class n extends oe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),f(i),l(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let S=new z,M=new z,w=new z;for(let _=0;_<e.length;_+=3)d(e[_+0],S),d(e[_+1],M),d(e[_+2],w),c(S,M,w,A)}function c(A,S,M,w){let _=w+1,E=[];for(let C=0;C<=_;C++){E[C]=[];let y=A.clone().lerp(M,C/_),b=S.clone().lerp(M,C/_),R=_-C;for(let L=0;L<=R;L++)L===0&&C===_?E[C][L]=y:E[C][L]=y.clone().lerp(b,L/R)}for(let C=0;C<_;C++)for(let y=0;y<2*(_-C)-1;y++){let b=Math.floor(y/2);y%2===0?(h(E[C][b+1]),h(E[C+1][b]),h(E[C][b])):(h(E[C][b+1]),h(E[C+1][b+1]),h(E[C+1][b]))}}function f(A){let S=new z;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(A),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function l(){let A=new z;for(let S=0;S<r.length;S+=3){A.x=r[S+0],A.y=r[S+1],A.z=r[S+2];let M=m(A)/2/Math.PI+.5,w=g(A)/Math.PI+.5;o.push(M,1-w)}p(),u()}function u(){for(let A=0;A<o.length;A+=6){let S=o[A+0],M=o[A+2],w=o[A+4],_=Math.max(S,M,w),E=Math.min(S,M,w);_>.9&&E<.1&&(S<.2&&(o[A+0]+=1),M<.2&&(o[A+2]+=1),w<.2&&(o[A+4]+=1))}}function h(A){r.push(A.x,A.y,A.z)}function d(A,S){let M=A*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function p(){let A=new z,S=new z,M=new z,w=new z,_=new Ot,E=new Ot,C=new Ot;for(let y=0,b=0;y<r.length;y+=9,b+=6){A.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),_.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),w.copy(A).add(S).add(M).divideScalar(3);let R=m(w);x(_,b+0,A,R),x(E,b+2,S,R),x(C,b+4,M,R)}}function x(A,S,M,w){w<0&&A.x===1&&(o[S]=A.x-1),M.x===0&&M.z===0&&(o[S]=w/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function g(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Es=class n extends Eo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var qy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=pp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,f,l,u,h,d;if(i&&(r=Ky(n,t,r,e)),n.length>80*e){a=f=n[0],c=l=n[1];for(let p=e;p<s;p+=e)u=n[p],h=n[p+1],u<a&&(a=u),h<c&&(c=h),u>f&&(f=u),h>l&&(l=h);d=Math.max(f-a,l-c),d=d!==0?32767/d:0}return Co(r,o,e,a,c,d,0),o}};function pp(n,t,e,i,s){let r,o;if(s===c2(n,t,e,i)>0)for(r=t;r<e;r+=i)o=kd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=kd(r,n[r],n[r+1],o);return o&&Mc(o,o.next)&&(Po(o),o=o.next),o}function Cs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Mc(e,e.next)||_e(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Co(n,t,e,i,s,r,o){if(!n)return;!o&&r&&n2(n,i,s,r);let a=n,c,f;for(;n.prev!==n.next;){if(c=n.prev,f=n.next,r?Yy(n,i,s,r):$y(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(f.i/e|0),Po(n),n=f.next,a=f.next;continue}if(n=f,n===a){o?o===1?(n=Zy(Cs(n),t,e),Co(n,t,e,i,s,r,2)):o===2&&Jy(n,t,e,i,s,r):Co(Cs(n),t,e,i,s,r,1);break}}}function $y(n){let t=n.prev,e=n,i=n.next;if(_e(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,f=i.y,l=s<r?s<o?s:o:r<o?r:o,u=a<c?a<f?a:f:c<f?c:f,h=s>r?s>o?s:o:r>o?r:o,d=a>c?a>f?a:f:c>f?c:f,p=i.next;for(;p!==t;){if(p.x>=l&&p.x<=h&&p.y>=u&&p.y<=d&&fr(s,a,r,c,o,f,p.x,p.y)&&_e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Yy(n,t,e,i){let s=n.prev,r=n,o=n.next;if(_e(s,r,o)>=0)return!1;let a=s.x,c=r.x,f=o.x,l=s.y,u=r.y,h=o.y,d=a<c?a<f?a:f:c<f?c:f,p=l<u?l<h?l:h:u<h?u:h,x=a>c?a>f?a:f:c>f?c:f,m=l>u?l>h?l:h:u>h?u:h,g=nu(d,p,t,e,i),A=nu(x,m,t,e,i),S=n.prevZ,M=n.nextZ;for(;S&&S.z>=g&&M&&M.z<=A;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&fr(a,l,c,u,f,h,S.x,S.y)&&_e(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&fr(a,l,c,u,f,h,M.x,M.y)&&_e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&fr(a,l,c,u,f,h,S.x,S.y)&&_e(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=A;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&fr(a,l,c,u,f,h,M.x,M.y)&&_e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Zy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Mc(s,r)&&mp(s,i,i.next,r)&&Ro(s,r)&&Ro(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Po(i),Po(i.next),i=n=r),i=i.next}while(i!==n);return Cs(i)}function Jy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&r2(o,a)){let c=gp(o,a);o=Cs(o,o.next),c=Cs(c,c.next),Co(o,t,e,i,s,r,0),Co(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ky(n,t,e,i){let s=[],r,o,a,c,f;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,f=pp(n,a,c,i,!1),f===f.next&&(f.steiner=!0),s.push(s2(f));for(s.sort(jy),r=0;r<s.length;r++)e=Qy(s[r],e);return e}function jy(n,t){return n.x-t.x}function Qy(n,t){let e=t2(n,t);if(!e)return t;let i=gp(e,n);return Cs(i,i.next),Cs(e,e.next)}function t2(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,f=s.y,l=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&fr(o<f?r:i,o,c,f,o<f?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ro(e,n)&&(u<l||u===l&&(e.x>s.x||e.x===s.x&&e2(s,e)))&&(s=e,l=u)),e=e.next;while(e!==a);return s}function e2(n,t){return _e(n.prev,n,t.prev)<0&&_e(t.next,n,n.next)<0}function n2(n,t,e,i){let s=n;do s.z===0&&(s.z=nu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,i2(s)}function i2(n){let t,e,i,s,r,o,a,c,f=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<f&&(a++,i=i.nextZ,!!i);t++);for(c=f;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,f*=2}while(o>1);return n}function nu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function s2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function fr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function r2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!o2(n,t)&&(Ro(n,t)&&Ro(t,n)&&a2(n,t)&&(_e(n.prev,n,t.prev)||_e(n,t.prev,t))||Mc(n,t)&&_e(n.prev,n,n.next)>0&&_e(t.prev,t,t.next)>0)}function _e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Mc(n,t){return n.x===t.x&&n.y===t.y}function mp(n,t,e,i){let s=Ua(_e(n,t,e)),r=Ua(_e(n,t,i)),o=Ua(_e(e,i,n)),a=Ua(_e(e,i,t));return!!(s!==r&&o!==a||s===0&&Da(n,e,t)||r===0&&Da(n,i,t)||o===0&&Da(e,n,i)||a===0&&Da(e,t,i))}function Da(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ua(n){return n>0?1:n<0?-1:0}function o2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&mp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ro(n,t){return _e(n.prev,n,n.next)<0?_e(n,t,n.next)>=0&&_e(n,n.prev,t)>=0:_e(n,t,n.prev)<0||_e(n,n.next,t)<0}function a2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function gp(n,t){let e=new iu(n.i,n.x,n.y),i=new iu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function kd(n,t,e,i){let s=new iu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Po(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function iu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function c2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var cc=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Bd(t),Od(i,t);let o=t.length;e.forEach(Bd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Od(i,e[c]);let a=qy.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Bd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Od(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var lc=class n extends Eo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},on=class n extends Eo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Si=class n extends oe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],f=[],l=[],u=t,h=(e-t)/s,d=new z,p=new Ot;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),f.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,l.push(p.x,p.y)}u+=h}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let A=g+m,S=A,M=A+i+1,w=A+i+2,_=A+1;a.push(S,M,_),a.push(M,w,_)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Rs=class n extends oe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),f=0,l=[],u=new z,h=new z,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let A=[],S=g/i,M=0;g===0&&o===0?M=.5/e:g===i&&c===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let _=w/e;u.x=-t*Math.cos(s+_*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+_*r)*Math.sin(o+S*a),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(_+M,1-S),A.push(f++)}l.push(A)}for(let g=0;g<i;g++)for(let A=0;A<e;A++){let S=l[g][A+1],M=l[g][A],w=l[g+1][A],_=l[g+1][A+1];(g!==0||o>0)&&d.push(S,M,_),(g!==i-1||c<Math.PI)&&d.push(M,w,_)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ke=class n extends oe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],f=[],l=new z,u=new z,h=new z;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let x=p/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),l.x=t*Math.cos(x),l.y=t*Math.sin(x),h.subVectors(u,l).normalize(),c.push(h.x,h.y,h.z),f.push(p/s),f.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,A=(s+1)*d+p;o.push(x,m,A),o.push(m,g,A)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var hc=class n extends oe{constructor(t=new oc(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,f=new Ot,l=new z,u=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),A(),g()}function m(S){l=t.getPointAt(S/e,l);let M=o.normals[S],w=o.binormals[S];for(let _=0;_<=s;_++){let E=_/s*Math.PI*2,C=Math.sin(E),y=-Math.cos(E);c.x=y*M.x+C*w.x,c.y=y*M.y+C*w.y,c.z=y*M.z+C*w.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=l.x+i*c.x,a.y=l.y+i*c.y,a.z=l.z+i*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){let w=(s+1)*(S-1)+(M-1),_=(s+1)*S+(M-1),E=(s+1)*S+M,C=(s+1)*(S-1)+M;p.push(w,_,C),p.push(_,E,C)}}function A(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)f.x=S/e,f.y=M/s,d.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Xy[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Le=class extends bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sp,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Na(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function l2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},su=class extends Cr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tf,endingEnd:Tf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Af:r=t,a=2*e-i;break;case Ef:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Af:o=t,c=2*i-e;break;case Ef:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let f=(i-e)*.5,l=this.valueSize;this._weightPrev=f/(e-a),this._weightNext=f/(c-i),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,f=c-a,l=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,A=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,S=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let w=0;w!==a;++w)r[w]=g*o[l+w]+A*o[f+w]+S*o[c+w]+M*o[u+w];return r}},ru=class extends Cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,f=c-a,l=(i-e)/(s-e),u=1-l;for(let h=0;h!==a;++h)r[h]=o[f+h]*u+o[c+h]*l;return r}},ou=class extends Cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Na(e,this.TimeBufferType),this.values=Na(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Na(t.times,Array),values:Na(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ou(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ru(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new su(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ha:e=this.InterpolantFactoryMethodDiscrete;break;case Ph:e=this.InterpolantFactoryMethodLinear;break;case hl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return Ph;case this.InterpolantFactoryMethodSmooth:return hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&l2(s))for(let a=0,c=s.length;a!==c;++a){let f=s[a];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===hl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,f=t[a],l=t[a+1];if(f!==l&&(a!==1||f!==t[0]))if(s)c=!0;else{let u=a*i,h=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[h+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,h=o*i;for(let d=0;d!==i;++d)e[h+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,f=0;f!==i;++f)e[c+f]=e[a+f];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Ph;var Ps=class extends $n{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ha;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends $n{};au.prototype.ValueTypeName="color";var cu=class extends $n{};cu.prototype.ValueTypeName="number";var lu=class extends Cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),f=t*a;for(let l=f+a;f!==l;f+=4)dn.slerpFlat(r,0,o,f-a,o,f,c);return r}},uc=class extends $n{InterpolantFactoryMethodLinear(t){return new lu(this.times,this.values,this.getValueSize(),t)}};uc.prototype.ValueTypeName="quaternion";uc.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends $n{constructor(t,e,i){super(t,e,i)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Ha;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var hu=class extends $n{};hu.prototype.ValueTypeName="vector";var uu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return f.push(l,u),this},this.removeHandler=function(l){let u=f.indexOf(l);return u!==-1&&f.splice(u,2),this},this.getHandler=function(l){for(let u=0,h=f.length;u<h;u+=2){let d=f[u],p=f[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return p}return null}}},h2=new uu,fu=class{constructor(t){this.manager=t!==void 0?t:h2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=class extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fc=class extends Io{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gl=new Xt,zd=new z,Vd=new z,dc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new So,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(zd),Vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vd),e.updateMatrixWorld(),Gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Hd=new Xt,uo=new z,Wl=new z,du=class extends dc{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),uo.setFromMatrixPosition(t.matrixWorld),i.position.copy(uo),Wl.copy(i.position),Wl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Wl),i.updateMatrixWorld(),s.makeTranslation(-uo.x,-uo.y,-uo.z),Hd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hd)}},pc=class extends Io{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new du}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},pu=class extends dc{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lo=class extends Io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new pu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mc=class extends oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Cu="\\[\\]\\.:\\/",u2=new RegExp("["+Cu+"]","g"),Ru="[^"+Cu+"]",f2="[^"+Cu.replace("\\.","")+"]",d2=/((?:WC+[\/:])*)/.source.replace("WC",Ru),p2=/(WCOD+)?/.source.replace("WCOD",f2),m2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),g2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),x2=new RegExp("^"+d2+p2+m2+g2+"$"),_2=["material","materials","bones","map"],mu=class{constructor(t,e,i){let s=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(u2,"")}static parseTrackName(t){let e=x2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===f){f=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let o=t[s];if(o===void 0){let f=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=mu;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QM=new Float32Array(1);var Gd=new Xt,gc=class{constructor(t,e,i=0,s=1/0){this.ray=new Ss(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new bo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gd),this}intersectObject(t,e=!0,i=[]){return gu(t,this,i,e),i.sort(Wd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)gu(t[s],this,i,e);return i.sort(Wd),i}};function Wd(n,t){return n.distance-t.distance}function gu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)gu(r[o],t,e,!0)}}var Xd=new z,Fa=new z,xc=class{constructor(t=new z,e=new z){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Xd.subVectors(t,this.start),Fa.subVectors(this.end,this.start);let i=Fa.dot(Fa),r=Fa.dot(Xd)/i;return e&&(r=Fe(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function bc(n){return Math.max(40,Math.min(160,Math.round(n/20)*20))}var xp=n=>n/125;function Iu(n,t=!1){let e=new fc(t?13818367:16775935,t?13544653:16768745,t?1.47:1.54),i=new Lo(t?16768969:16773604,t?1.77:1.91);i.position.set(-6,10,5);let s=new Lo(t?11924735:14282239,t?1.37:1.18);return s.position.set(4,5,-6),n.add(i,e,s,i.target),t&&(i.castShadow=!0,Object.assign(i.shadow.camera,{left:-13,right:13,top:14,bottom:-14,near:.05,far:40}),i.shadow.normalBias=.019,i.shadow.bias=-38e-5,i.shadow.radius=3,i.shadow.mapSize.set(2048,2048)),i}var Pu,_p=10;function Us(){if(Pu)return Pu;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.24,.89],[.53,.54],[.84,.094],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),Pu=new Er(n)}function wi(n,t,e=.34){let i=new Yt(new Ge(n,t),new be({map:Us(),color:4141399,transparent:!0,opacity:e,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.018,i}var Uo=new z;function In(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Uo.copy(t),Uo[i]=0,Uo.normalize();let f=.5*o/(o+a),l=1-Uo.angleTo(n)/c;return Math.sign(Uo[e])===1?l*f:a/(o+a)+f+f*(1-l)}var Sc=class extends xe{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,c=new z,f=new z(t,e,i).divideScalar(2).subScalar(r),l=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,d=l.length/6,p=new z,x=.5/s;for(let m=0,g=0;m<l.length;m+=3,g+=2)switch(a.fromArray(l,m),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),l[m+0]=f.x*Math.sign(a.x)+c.x*r,l[m+1]=f.y*Math.sign(a.y)+c.y*r,l[m+2]=f.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:p.set(1,0,0),h[g+0]=In(p,c,"z","y",r,i),h[g+1]=1-In(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),h[g+0]=1-In(p,c,"z","y",r,i),h[g+1]=1-In(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),h[g+0]=1-In(p,c,"x","z",r,t),h[g+1]=In(p,c,"z","x",r,i);break;case 3:p.set(0,-1,0),h[g+0]=1-In(p,c,"x","z",r,t),h[g+1]=1-In(p,c,"z","x",r,i);break;case 4:p.set(0,0,1),h[g+0]=1-In(p,c,"x","y",r,t),h[g+1]=1-In(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),h[g+0]=In(p,c,"x","y",r,t),h[g+1]=1-In(p,c,"y","x",r,e);break}}};var yp=Math.PI*2,vp=(n,t)=>Math.sign(n)*Math.abs(n)**t;function Mp(n,t,e,i=!0){let s=[],r=[],o=[],a=[],c=i?n:n+1;for(let l=0;l<t;l++)for(let u=0;u<c;u++){let[h,d,p,x=1,m=0,g=0]=e(u/n,l,u);if(s.push(h,d,p),a.push(x),o.push(m,g),l){if(u===n)continue;let A=(l-1)*c+u,S=(l-1)*c+(u+1)%c;r.push(A,S,A+c,A+c,S,S+c)}}let f=new oe;return f.setAttribute("position",new zt(s,3)),f.setAttribute("uv",new zt(o,2)),f.setIndex(r),f.computeVertexNormals(),f.userData.ao=a,f}function ve(n,t=16,e=1,i=!1){let s=Mp(t,n.length,(r,o)=>{let[a,c,f=c,l=0,u=1,h=0]=n[o],d=(r-.5)*yp,p=qt.clamp(.5+d/3.36,0,1);return[h+c*vp(Math.sin(d),e),a,l+f*vp(Math.cos(d),e),u,p,(a+.54)/1.08]},!i);if(i){let r=s.attributes.normal;for(let o=0;o<n.length;o++){let a=o*(t+1);r.setXYZ(a,0,r.getY(a),r.getZ(a)),r.setXYZ(a+t,0,r.getY(a),r.getZ(a))}}return s}function mn(n,t,e,i=12,s=8){return new Rs(1,i,s).scale(n,t,e)}function Se(n,t,e,i=.06,s=1){return i?new Sc(n,t,e,s,i):new xe(n,t,e)}function Ti(n,t,e=8,i=1,s=0,r=[0,0,1]){let o=n.map(f=>new z(...f));if(s){let f=new qn(o);o=Array.from({length:s+1},(u,h)=>f.getPoint(h/s));let l=t;t=o.map((u,h)=>{let d=h/s*(l.length-1),p=Math.floor(d);return qt.lerp(l[p],l[p+1]??l[p],d-p)})}let a=new z(...r),c=o.map((f,l)=>{let u=o[Math.min(l+1,o.length-1)].clone().sub(o[Math.max(l-1,0)]).normalize();Math.abs(u.dot(a))>.995&&(a=new z(1,0,0));let h=a.clone().cross(u).normalize();return a=u.clone().cross(h).normalize(),[h,a]});return Mp(e,o.length,(f,l)=>{let[u,h]=c[l],d=f*yp,p=o[l].clone().addScaledVector(u,t[l]*Math.cos(d)).addScaledVector(h,t[l]*i*Math.sin(d));return[p.x,p.y,p.z,.8+.2*Math.sin(Math.PI*l/(o.length-1))]})}function We(n,t,e=1){let i=new Tt(t),s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=(n.userData.ao?.[o]??1)*(typeof e=="function"?e(s.getX(o),s.getY(o),s.getZ(o)):e);r.push(i.r*a,i.g*a,i.b*a)}return n.setAttribute("color",new zt(r,3)),n}var ue={x:-3.42,z:-1.74},v2=3.25,Lr=(n,t,e)=>Math.min(e,Math.max(t,n)),wc=(n,t)=>Math.hypot(n,t),Vt=(n,t)=>wc(n.x-t.x,n.z-t.z),we=n=>-6.22-.6*Math.sin(n*.52),bp=n=>n.z<we(n.x),Ei={left:-36,right:36,top:-55,bottom:29},Ac={left:-13,right:13,top:76,bottom:100},gn=[{x:0,z:26},{x:0,z:78}],No=[[-8,81],[8,81],[-9,88],[9,88],[-8,96],[8,96],[0,97]],Sp=n=>n.z>=Ac.top?1:0,Ln=[v2,-22.5,22.5],wp=n=>Ln.some(t=>Math.abs(n-t)<=1.28),Yn=n=>Sp(n)===1||!bp(n)&&Math.abs(n.x)<10.4&&n.z<8,Zn=n=>bp(n)?n.z<-28?2:1:0,Ai=[[-8.45,-.62,.94],[-8.6,-4.7,.83],[-1.11,-4.19,.67],[7.42,-3.29,1.15],[8.42,1.659,.78],[-7.92,7.2,.99],[-4.93,11.38,.82],[7.71,9.59,.99],[10.7,6.7,1.13],[-12,1.33,1.18],[-14,6.44,1.3],[-12,-3,.9],[14,-2.32,1.17],[-7.64,-10.81,1.32],[-4.32,-9.63,.95],[.59,-12.54,1.09],[9.43,-11.1,.94],[11.2,-12.3,1.26],[-12.63,-14.66,1.16],[-8.93,-17.42,.91],[-6.45,-23.45,1.22],[.13,-19.51,1.12],[7.38,-18.37,1.26],[11.37,-16.61,.95],[12.5,-23.17,1.26],[4.3,-26.42,1.21],[-10.55,-28.33,1.04],[-14.57,-21.21,.86],[-3.38,-29.71,.96],[14.59,-29.24,1.1]],Ns=[[-5.17,3.96,1],[5.32,4.26,.91],[8.2,-.06,.6],[1.16,-4.6,.58],[-9.45,5.38,.83],[-10.23,-10.8,.92],[-1.06,-10.43,.69],[7.62,-9.66,.61],[7.44,-21.5,1.1],[-6.53,-15.1,.72],[-13.6,-25.5,1.1],[1.43,-24.31,.81],[12.5,3.66,.69]],Ec=[[1.77,-9.84],[6.29,-11.32],[-2.42,-14.43],[3.16,-16.08],[12.46,-14.67],[-10.74,-13.69],[-5.3,-19.4],[10.54,-22.29],[.3,-22.46],[-11.8,-22.36],[-4.91,-26.33],[5.77,-28.72],[13.67,-26.48],[-13.19,-9.16]];Ec.push([-29,-14],[30,-10],[-23,-24],[20,-22],[32,-28],[27,-45],[8,-49],[-9,-51],[-17,-38],[-32,-49],[-30,-34],[3,-36],[14,-31],[-21,-46]);var Lu=[[4.65,-10.23,4,0],[-2.26,-12.2,4,0],[19,-19,4,1],[9.11,-16.4,5,0],[-8.65,-12.6,5,0],[-16.4,-18.2,5,1],[-4.03,-17.15,6,0],[24.43,-12.11,6,0],[30.45,-23.52,6,1],[13.21,-21.82,7,0],[-29,-11.1,7,0],[-22,-25.16,7,1],[-12.18,4.03,0,0],[4.12,11.82,0,0],[-25,8,0,1],[12.73,2.03,1,0],[21.71,13.1,1,0],[29,19.5,1,1],[-5.5,14.88,2,0],[16.6,16.3,2,0],[7,24.85,2,1],[-15.36,21.08,3,0],[-28.82,18.1,3,0],[-11.52,26,3,1],[-12,-32,8,0],[6.35,-33.5,8,0],[17,-42,8,1],[10,-39.3,9,0],[-27,-37.4,9,0],[-30,-45.55,9,1],[-21,-34,10,0],[28,-35,10,0],[-14,-49,10,1],[-4.8,-40.51,11,0],[26.51,-47.4,11,0],[1.5,-51.6,11,1]],y2=[...Ec,...Lu];for(let n=0;n<258;n++){let t=Math.sin(n*78.59)*35,e=Math.cos(n*33.15)*41-13;Math.abs(t)<2.8&&e>22||Math.abs(t)<17&&e>=-31&&e<=11||Math.abs(e-we(t))<3||y2.some(([i,s])=>wc(t-i,e-s)<2.45)||Ai.some(([i,s])=>wc(t-i,e-s)<3.3)||Ns.some(([i,s])=>wc(t-i,e-s)<2.5)||(n%3===1?Ns:Ai).push([t,e,.74+n%11*.057])}var Tp=[[-4.62,-3.98,2.47],[-2.17,-3.33,.72],[5.41,-2.42,.45],[-3.62,-1.91,.47],...[-4.32,4.32].flatMap(n=>[78,84,92,98].map(t=>[n,t,.87])),...No.map(([n,t])=>[n,t,2.28]),...Ai.map(([n,t,e])=>[n,t,e*.582]),...Ns.map(([n,t,e])=>[n,t,e*.83])],Tc=new Map,M2=(n,t)=>Math.floor(n/4)*256+Math.floor(t/4);for(let n of Tp){let[t,e,i]=n;for(let s=Math.floor((t-i)/4);s<=Math.floor((t+i)/4);s++)for(let r=Math.floor((e-i)/4);r<=Math.floor((e+i)/4);r++){let o=s*256+r;Tc.has(o)||Tc.set(o,[]),Tc.get(o).push(n)}}var b2=[];function Qe(n,t){let e=t>=Ac.top?Ac:Ei;if(n<e.left||n>e.right||t<e.top||t>e.bottom||Math.abs(t-we(n))<1.57&&!wp(n))return!1;for(let[i,s,r]of Tc.get(M2(n,t))??b2)if((i-n)**2+(s-t)**2<r*r)return!1;return!0}function Du(n,t,e,i,s){let[r,o]=n,a=Math.floor(Math.random()*121);for(let c=0;c<121;c++){let f=(a+37*c)%121,l={x:r+f%11-5,z:o+Math.floor(f/11)-5};if(!(s&&l.x===s.homeX&&l.z===s.homeZ)&&!(Yn(l)||Zn(l)!==t||Math.abs(l.z-we(l.x))<1.9||Vt(l,gn[0])<2.2)&&!(!Qe(l.x,l.z)||!Qe(l.x+.35,l.z)||!Qe(l.x-.35,l.z)||!Qe(l.x,l.z+.35)||!Qe(l.x,l.z-.35))&&!(e.some(u=>u.hp&&Vt(u,l)<1.65)||i.some(u=>Vt(u,l)<1.1)))return l}return{x:r,z:o}}function Uu(n,t,e){Qe(n.x+t,n.z+e)?(n.x+=t,n.z+=e):Qe(n.x+t,n.z)?n.x+=t:Qe(n.x,n.z+e)&&(n.z+=e)}function Ir(n,t){let e=t.x-n.x,i=t.z-n.z,s=e*e+i*i;if(!s)return!0;for(let[r,o,a]of Tp){if(r+a<Math.min(n.x,t.x)||r-a>Math.max(n.x,t.x)||o+a<Math.min(n.z,t.z)||o-a>Math.max(n.z,t.z))continue;let c=Lr(((r-n.x)*e+(o-n.z)*i)/s,0,1);if((n.x+c*e-r)**2+(n.z+c*i-o)**2<a*a)return!1}if(Math.min(n.z,t.z)<-4&&Math.max(n.z,t.z)>-8.5){let r=Math.ceil(Math.sqrt(s)*24);for(let o=1;o<=r;o++){let a=n.x+e*o/r;if(Math.abs(n.z+i*o/r-we(a))<1.57&&!wp(a))return!1}}return!0}function Fo(n,t){let e=Sp(n)?Ac:Ei,i={x:Lr(t.x,e.left,e.right),z:Lr(t.z,e.top,e.bottom)};if(!Qe(i.x,i.z))t:for(let l=.24;l<4;l+=.24)for(let u=0;u<24;u++){let h=Math.atan2(n.z-i.z,n.x-i.x)+Math.PI/12*u,d=i.x+l*Math.cos(h),p=i.z+l*Math.sin(h);if(Qe(d,p)){i.x=d,i.z=p;break t}}if(Ir(n,i))return[i];let s=[{...n,g:0,f:0}],r=new Map,o=s[0],a=l=>{let u=s.length;for(;u>0;){let h=u-1>>1;if(s[h].f<=l.f)break;s[u]=s[h],u=h}s[u]=l},c=()=>{let l=s[0],u=s.pop();if(s.length){let h=0;for(;2*h+1<s.length;){let d=2*h+1;if(d+1<s.length&&s[d+1].f<s[d].f&&d++,s[d].f>=u.f)break;s[h]=s[d],h=d}s[h]=u}return l};for(let l=0;s.length&&l<34500;l++){let u=c();if(!(u.g>(r.get(u.x*256+u.z)??1/0))){if(Vt(u,i)<Vt(o,i)&&(o=u),Vt(u,i)<.76&&Ir(u,i)){o={...i,prev:u};break}for(let h=-1;h<=1;h++)for(let d=-1;d<=1;d++){let p={x:Math.round(2*u.x+h)/2,z:Math.round(2*u.z+d)/2,prev:u},x=p.x*256+p.z,m=u.g+Vt(u,p);(r.get(x)??1/0)<=m||!Qe(p.x,p.z)||!Qe((u.x+p.x)/2,(u.z+p.z)/2)||(r.set(x,m),a({...p,g:m,f:m+Vt(p,i)*1.12}))}}}let f=[];for(;o.prev;){f.unshift({x:o.x,z:o.z});let l=o.prev;for(;l.prev&&Ir(o,l.prev);)l=l.prev;o=l}return f}function Dn(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var Cc=136,S2=-13,Nu=[[[0,27],[-2,22],[-2,13],[1.1,8],[-.7,3.5],[0,.72],[1.1,-.9],[3.25,-3.12],[3.25,-7],[3.25,-9.4],[2.3,-12.31],[3.32,-15.7],[.43,-18.5],[-2.1,-22.6],[-2.8,-27]],[[.23,.33],[-1.9,-.16],[-3.48,-1.09],[-4.15,-2.3]],[[-2.7,-.62],[-7,1.74],[-12,.16],[-17,2.4]],[[.38,1.01],[3.1,1.1],[6,.03],[11.27,1.1],[17,-.1]],[[2.85,-11.32],[6.9,-13.52],[11,-14.24],[14.76,-18.33],[12.04,-22.64],[7.33,-24.36],[3,-28.94]],[[2.5,-15.5],[-2.3,-15.4],[-5.88,-13.1],[-10.33,-12.2],[-14.8,-16.8],[-14.3,-22.8],[-19,-30],[-22,-42],[-13,-50]],[[-17,2.4],[-22.5,-3],[-22.5,-11],[-16,-16],[-14,-21]],[[17,-.1],[22.5,-3],[22.5,-10],[17,-17],[20,-26],[26,-36],[20,-48],[3,-52]],[[-2.8,-27],[3,-32],[6,-39],[-4,-45],[1,-52]],[[-30,15],[-16,19],[-2,22],[10,20],[23,14],[22.5,-3]],[[-22.5,-3],[-28,6],[-30,15]]],Rc=Nu.map(n=>new qn(n.map(([t,e])=>new z(t,0,e))).getSpacedPoints(n.length*6));function Dr(n,t,e=0){if(n*n+t*t<(2.05+e)**2)return!0;for(let[i,s]of Rc.entries()){let r=(i===0?1.41:i===1?1.11:.838)+e;for(let o of s)if((o.x-n)**2+(o.z-t)**2<r*r)return!0}return!1}function Ap(n){let t=Dn(307),e=n?3072:4096,i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d");s.scale(e/Cc,e/Cc),s.translate(68,81);let r=(h,d,p,x,m,g=0)=>{s.fillStyle=m,s.beginPath(),s.ellipse(h,d,p,x,g,0,Math.PI*2),s.fill()};function o(h,d,p,x,m){s.save(),s.translate(h,d),s.scale(p,x);let g=s.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,m),g.addColorStop(.43,m+"ac"),g.addColorStop(1,m+"00"),r(0,0,1,1,g),s.restore()}let a=s.createLinearGradient(0,24,1,-52);[[0,"#566675"],[.295,"#728b93"],[.42,"#617783"],[.59,"#688e89"],[.65,"#827a91"],[.78,"#695881"],[1,"#544c72"]].forEach(([h,d])=>a.addColorStop(h,d)),s.fillStyle=a,s.fillRect(-68,-81,136,136);for(let h=0;h<1130;h++){let d=t()*98-49,p=t()*110-70;s.globalAlpha=t()*.31,o(d,p,1+t()*5,.6+t()*4,t()>.5?"#c697a9":"#203853")}s.globalAlpha=1;for(let h=0;h<32e3;h++){let d=t()*90-45,p=t()*100-64;r(d,p,.043+t()*.23,.033+t()*.077,t()>.5?"#c5e9e125":"#162f572a",t()*2)}s.lineCap=s.lineJoin="round";let c=(h,d,p)=>{s.beginPath();for(let x of h)s.lineTo(x.x,x.z);s.strokeStyle=d,s.lineWidth=p,s.stroke()};for(let[h,d]of[["#73838b",.58],["#b1a099",.168],["#bdaea4",0]]){for(let[p,x]of Rc.entries())c(x,h,(p===0?2.97:p===1?2.3:1.61)+d);r(.02,0,2.36+d,2.03+d,h,-.57)}for(let h=0;h<2900;h++){let d=Rc[Math.floor(t()*Rc.length)],p=d[Math.floor(t()*d.length)],x=p.x+t()*3.6-1.8,m=p.z+t()*3.6-1.8;Dr(x,m,.1)&&r(x,m,.037+t()*.122,.019+t()*.064,t()<.45?"#7b637545":"#f9dfbf45",t()-.5)}for(let h=0;h<290;h++){let d=t()*72-36,p=t()*84-55;if(!Dr(d,p,-.15))continue;let x=.094+t()*.284,m=x*.72;r(d,p+.038,x,m,"#837788"),r(d,p,x,m,"#c2b8b4")}let f=Array.from({length:690},(h,d)=>{let p=-65+d*.19;return{x:p,z:we(p)}});for(let[h,d]of[[3.58,"#48435f"],[3.21,"#635574"],[2.96,"#384266"],[2.765,"#85e4dc"],[2.64,"#3d97ab"],[2.26,"#236083"],[1.84,"#223e69"]])c(f,d,h);for(let h=0;h<478;h++){let d=t()*84-42,p=we(d)+(t()-.5)*2.31;r(d,p,t()*.22+.03,.014+t()*.046,t()<.3?"#e1fff99d":"#2cb8ce66",-.17*Math.cos(d*.52))}for(let[h,d,p]of Ai)o(h+.52*p,d-.53*p,2.77*p,2.4*p,"#373851"),o(h,d,.93*p,.78*p,"#1a293b");for(let[h,d,p]of Ns)o(h,d,1.6*p,1.29*p,"#414058");o(-4.53,-3.35,4.88,3.37,"#386976"),o(-2.11,-3.44,1.33,.83,"#6a6860");for(let h of Ln)o(h,we(h),2.3,3.42,"#192742");for(let h=0;h<225;h++){let d=t()*82-41,p=t()*94-59;if(Dr(d,p,.82)||Math.abs(p-we(d))<2.5)continue;let x=.5+t()*1.4;for(let m=0;m<3;m++)s.strokeStyle=m?"#c9b4d54f":"#4259706b",s.lineWidth=.042,s.beginPath(),s.ellipse(d,p,x+m*.127,x*.72+m*.11,.53,.2+m*.27,4.98),s.stroke()}for(let h=0;h<12;h++){s.beginPath(),s.arc(0,0,2.035,h*.524,h*.524+.388),s.strokeStyle="#ede2cead",s.lineWidth=.049,s.stroke();let d=h*.524;r(2.033*Math.cos(d),2.033*Math.sin(d),.064,.064,"#685873")}let l=new Er(i);l.colorSpace=ln,l.anisotropy=4;let u=new Yt(new Ge(Cc,Cc),new Le({map:l,roughness:1}));return u.rotation.x=-Math.PI/2,u.position.z=S2,u.receiveShadow=!0,u}var ri="#394766",w2="#29445c",Xe="#d6ccca",Ur="#dfa46a",Fu="#8a6582",Pc="#84edde",Ji="#fffdf0",Ic=Math.PI,{cos:Un,sin:Jn}=Math;function Ep(n,t){let e=Dn(147),i=V=>V[Math.floor(e()*V.length)],s=new Map,r={},o=new Xt,a=new dn,c=new z,f=new z,l=new pn;function u(V,B){return r[V]||(r[V]=B()),r[V]}function h(V,B,U,Z,K,rt,lt,gt,Lt=0,Ct=0,Dt=0,G=!0){let _t=V.id+"-"+G;s.has(_t)||s.set(_t,{g:V,cast:G,items:[]}),o.compose(f.set(U,Z,K),a.setFromEuler(l.set(Lt,Ct,Dt,"YXZ")),c.set(rt,lt,gt)),s.get(_t).items.push({matrix:o.clone(),color:new Tt(B),x:U,y:Z,z:K,r:Math.max(rt,lt,gt),cluster:x})}let d=[];function p(V,B,U,Z,K){d.push({x:V,y:B,z:U,r:Z,color:new Tt(K),cluster:x})}let x=null,m=(V,B,U,Z,K,rt,lt,gt=0,Lt=0,Ct=0,Dt=!0)=>h(u("orb",()=>We(mn(1,1,1,12,8),Ji,(G,_t)=>.84+_t*.17)),V,B,U,Z,K,rt,lt,gt,Lt,Ct,Dt),g=(V,B,U,Z,K,rt,lt,gt=0,Lt=0,Ct=0,Dt=.09)=>h(u("box"+Dt,()=>Se(1,1,1,Dt)),V,B,U,Z,K,rt,lt,gt,Lt,Ct),A=(V,B,U,Z,K,rt,lt,gt=0,Lt=0,Ct=0)=>h(u("cyl",()=>new rn(1,1,1,30)),V,B,U,Z,K,rt,lt,gt,Lt,Ct),S=(V,B,U,Z,K,rt,lt,gt=0,Lt=0,Ct=0,Dt=!1)=>h(u("small",()=>mn(1,1,1,6,4)),V,B,U,Z,K,rt,lt,gt,Lt,Ct,Dt),M=(V,B,U,Z,K,rt,lt,gt=0,Lt=!1)=>h(u("rock",()=>We(new Es(1,0),Ji,(Ct,Dt)=>.8+.22*Dt)),V,B,U,Z,K,rt,lt,.11,gt,.14,Lt);function w(V,B,U,Z,K=5){let rt=e()*6.28;for(let lt=0;lt<K;lt++){let gt=rt+lt*2.4,Lt=U*(.65+.55*e()),Ct=u("petal",()=>We(ve([[0,.047,.03],[.34,.18,.086],[.63,.165,.077],[.911,.095,.048,.048],[1,.002,.002,.09]],5),Ji,(Dt,G)=>.54+.55*G));h(Ct,i(Z),V,.008,B,Lt,Lt,Lt,e()*.9+.28,gt,0,U>.45)}}let _=["#8ca4ae","#8595b5","#ad9aba","#8fbfb6"],E=["#384964","#5a6791","#709aab","#64baae"];n.add(Ap(t));function C(V,B,U,Z){if(Dr(V,B,.28))return;let K=u("stalk",()=>Ti([[0,0,0],[.16,.57,0],[.12,.87,0],[0,1,0]],[.072,.049,.071,.045],5));h(K,"#675580",V,0,B,U,U,U),S(Z,V,U,B,.172*U,.256*U,.169*U),S(Xe,V-.04*U,U*1.112,B+.085*U,.109*U,.116*U,.102*U)}function y(V,B,U,Z){let K=B<-28,rt=Z%4===1,lt=K?"#695580":"#485471",gt=K?"#f59b94":rt?"#9fe6d6":"#ffbd90",Lt=K?"#8a657f":rt?"#417f8c":"#906884",Ct=u("spire",()=>We(ve([[0,.528],[.294,.34],[.645,.21,.219,0,1,-.091],[1.31,.135,.135,0,1,-.241],[1.86,.172,.17,0,1,-.143],[2.22,.31],[2.48,.523]],10),Ji,(_t,tt)=>.72+tt*.09)),Dt=u("saucer",()=>{let _t=ve([[-.31,.035],[-.255,.59],[-.157,1.24],[-.062,1.445],[.051,1.478],[.194,1.15],[.28,.596],[.473,.281],[.508,.002]],28),tt=_t.attributes.position;for(let j=0;j<tt.count;j++){let at=Math.atan2(tt.getX(j),tt.getZ(j));tt.setY(j,tt.getY(j)+.091*Math.sin(at*4)*Math.hypot(tt.getX(j),tt.getZ(j)))}return _t.computeVertexNormals(),We(_t,Ji,(j,at)=>.87+at*.58)});function G(_t,tt,j,at){h(Ct,lt,_t,0,tt,j,j,j);for(let At=0;At<3;At++){let mt=2.132+At*.109;A(At===1?gt:Lt,_t,mt*j,tt,(.319+At*.071)*j,.074*j,(.319+At*.071)*j)}h(Dt,gt,_t,2.491*j,tt,1.018*j,j,1.018*j,at,.11,at),h(Dt,Lt,_t,2.597*j,tt,j,j,j,at,.11,at),m(gt,_t,3.094*j,tt,.186*j,.151*j,.186*j);for(let At=0;At<9;At++){let mt=At*2.399,N=.962*Jn(mt),P=.962*Un(mt),Y=at*(N-P)+.09*Math.sin(4*(mt-.11));if(S(gt,_t+N*j,(2.831+Y)*j,tt+P*j,.098*j,.047*j,.11*j),At%2===0){let it=.31+.232*Math.cos(At*6.9);S(lt,_t+N*j,(2.31-it*.5+Y)*j,tt+P*j,.024*j,(it*.6+.026)*j,.024*j),S(gt,_t+N*j,(2.29-it+Y)*j,tt+P*j,.069*j,.135*j,.069*j),p(_t+N*j,(2.29-it+Y)*j,tt+P*j,.704*j,gt)}}}if(x={x:V,z:B,s:U},Z%5===2){let _t=u("ancient",()=>new ke(1,.17,7,36,5.59));h(_t,"#484268",V,1.48*U,B,U,U,U,.03,-.4,.962),h(_t,"#88ccd4",V,1.48*U,B,.975*U,.975*U,.975*U,.03,-.4,.81),h(_t,lt,V,1.48*U,B,1.12*U,1.12*U,1.12*U,.03,-.4,1.53);let tt=u("seed",()=>new on(1));h(tt,gt,V,1.58*U,B,.297*U,.557*U,.297*U,0,.62),p(V,1.58*U,B,2.08*U,gt),M(lt,V,.293*U,B,.885*U,.598*U,.68*U,.62)}else if(K){let _t=u("curl",()=>We(Ti([[.13,0,0],[.47,.46,.05],[.88,1.07,-.07],[.75,1.714,-.267],[.37,2.16,-.228],[.38,2.538,-.144]],[.295,.301,.209,.174,.109,.018],t?6:9,.77,t?5:12),Ji,(j,at)=>.57+.175*at));for(let j=0;j<4;j++){let at=j*Ic*.5+Z*.53,At=.84+.23*Un(j*1.8+Z);h(_t,j%2?"#997aab":"#627e99",V,0,B,U,U*At,U,0,at);for(let mt=0;mt<3;mt++){let N=.737+.154*mt,P=.04-mt*.07,Y=.68+.19*mt,it=(.093-mt*.012)*U;S(j%2?"#ffc887":"#aadcca",V+(Un(at)*N+Jn(at)*P)*U,U*At*Y,B+(Un(at)*P-Jn(at)*N)*U,it,it,it)}S("#eeb09f",V+(.38*Un(at)-.15*Jn(at))*U,2.62*U*At,B+(-.15*Un(at)-.38*Jn(at))*U,.055*U,.13*U,.055*U)}let tt=u("violet-seed",()=>We(ve([[0,.012],[.16,.211],[.59,.363],[.81,.299],[1,.012]],7),Ji,(j,at)=>.76+.4*at));p(V,1.951*U,B,2.436*U,"#ee85ab"),h(tt,"#eda3a7",V,1.275*U,B,U,1.135*U,U,0,Z),h(tt,"#ffd695",V,1.616*U,B,1.075*U,.521*U,1.075*U,0,Z),h(tt,"#ffd695",V,2.597*U,B,.304*U,.328*U,.304*U,0,Z)}else if(B<we(V)&&Z%3===0){let _t=u("lens",()=>new ke(1,.077,6,29));for(let tt of[-1,1]){let j=u("fin",()=>We(ve([[0,.36,.329],[.577,.435,.341],[1.252,.184,.258],[2,.115,.181],[2.18,0,0]],6),Ji,(at,At)=>.74+.12*At));h(j,"#484361",V+.526*tt*U,0,B,U,U,U,0,.07,-tt*.202),h(_t,"#9adaa9",V+.83*tt*U,1.47*U,B,.218*U,.248*U,.195*U,1.57,0,.14)}p(V,1.87*U,B,2.88*U,"#8ffff2"),m("#447486",V,1.87*U,B,.392*U,.39*U,.392*U),m("#a5f2d5",V,1.878*U,B,.281*U,.281*U,.48*U),h(_t,"#d5b48b",V,1.87*U,B,.571*U,.571*U,.571*U,.11,-.21),h(_t,"#95ccc1",V,1.87*U,B,.751*U,.751*U,.751*U,.81,1.34);for(let tt=0;tt<3;tt++)S("#c4e7e4",V,(.57+.286*tt)*U,B,.074*U,.11*U,.074*U)}else G(V,B,U,.14*Math.sin(Z+1)),G(V-.839*U,B+.4*U,.48*U,-.172);x=null;for(let _t=0;_t<6;_t++){let tt=_t*2.39;w(V+.553*U*Un(tt),B+.553*U*Jn(tt),(.64+.447*e())*U,K?_:E,5),_t<3&&C(V+.918*U*Un(tt),B+.918*U*Jn(tt),U*.644,gt)}}Ai.forEach(([V,B,U],Z)=>y(V,B,U,Z));for(let V=0;V<20;V++)for(let B of[-1,1]){let U=B*40,Z=V*4.65-57;M("#57627f",U,0,Z,3.36,3+e()*4,4.71,V,!0),M("#514967",V*4.45-40,0,B>0?33:-60,4.29,3+e()*3,4.2,V,!0)}function b(V,B,U){for(let Z=0;Z<5;Z++){let K=Z*2.4,rt=Z?.718:0,lt=U*(Z?.25+e()*.35:1);M(i(["#414966","#555472","#6e627d"]),V+U*rt*Un(K),.24*lt,B+U*rt*Jn(K),lt,.834*lt,lt*.86,K,!0),w(V+U*Un(K),B+U*Jn(K),U*(.47+e()*.64),E)}for(let Z=0;Z<3;Z++){let K=(Z-1)*U*.376,rt=U*(Z===1?1.59:1.15),lt=u("spike",()=>new ac(1,1,5));h(lt,["#987dab","#9eb6c8","#a38991"][Z],V+K,.54*rt,B,rt*.245,rt,rt*.25,0,.39,-K*.7)}}for(let V of Ns)b(...V);for(let V=0;V<(t?3160:5530);V++){let B=e()*76-38,U=e()*88-57;if(Math.abs(U-we(B))<1.78||Dr(B,U,.02))continue;let Z=e();if(Z<.11){let K=i(["#ce9e91","#80c0d4","#ffb791","#a786ce"]);for(let rt=0;rt<3;rt++)C(B+e()*.53,U+e()*.37,.39+e()*.41,K)}else if(Z<.25)w(B,U,.36+e()*.41,e()<.6?E:_,5);else if(Z<.35)for(let K=0;K<3;K++){let rt=e()*.186+.047;M("#6e6383",B+e()*.44,.007,U+e()*.4,rt,.6*rt,rt,e()*6)}else w(B,U,.11+e()*.201,_,3)}for(let V=0;V<204;V++){let B=e()*76-38;if(Ln.some(rt=>Math.abs(B-rt)<1.86))continue;let U=V%2?1:-1,Z=we(B)+U*(1.39+e()*.179),K=e()*.363+.088;M("#595677",B,.008,Z,K,.762*K,K*.968,e()*4,!0),V%3===0&&w(B,Z+U*.3,.85,E),V%6===0&&m("#58909f",B,.014,Z-U*.65,.231,.029,.167)}let R=-4.65,L=-4.02;x={x:R,z:L,s:1.4,lab:!0},A(ri,R,.18,L,2.49,.34,2.21),A(Xe,R,.373,L,2.45,.12,2.188),A("#c1ced4",R,1.27,L,2.21,1.71,2.03),A(Xe,R,1.44,L,2.23,1.511,2.059),A(ri,R,1.665,L,2.264,.956,2.088),A("#30637e",R,1.698,L,2.282,.707,2.095),A("#6caabb",R,1.913,L,2.287,.19,2.102);for(let V=0;V<12;V++){let B=V*Ic/6;g(Xe,R+2.22*Jn(B),1.69,L+2.055*Un(B),.135,1.15,.107,0,B)}m(Xe,R,2.23,L,2.342,1.317,2.186),A(Fu,R,2.364,L,2.365,.241,2.193),A(Xe,R,2.167,L,2.4,.217,2.239),A(ri,R,3.437,L,.99,.188,.893),A(Ur,R,3.594,L,.852,.136,.765),m("#5d91ab",R,3.65,L,.674,.319,.61),A(ri,R-1.031,3.762,L-.13,.048,1.786,.048),m(Ur,R-1.031,4.639,L-.13,.131,.131,.131),g(Xe,R,.82,L+1.973,1.67,2.56,.648,0,0,0,.173),g(ri,R,.91,L+2.081,1.426,2.055,.636,0,0,0,.158),g("#5d849b",R,.906,L+2.225,1.17,1.81,.389,0,0,0,.128),g(ri,R,.853,L+2.431,.052,1.674,.04);for(let V of[-1,1])g(Pc,R+.306*V,1.252,L+2.43,.355,.356,.057,0,0,0,.282);g(Fu,R,2.115,L+2.149,1.893,.311,.947),g(Xe,R,2.1,L+2.645,.928,.092,.045);for(let V=0;V<3;V++)g(V===2?"#8ba2b0":Xe,R,.345-V*.127,L+2.408+V*.245,1.723+.079*V,.194,.411);let k=R+.027;A(Xe,k,2.822,L+1.948,.525,.124,.525,Ic/2),A(Fu,k,2.822,L+2.023,.425,.062,.425,Ic/2),m(Ur,k,2.822,L+2.105,.209,.209,.093),h(u("logo",()=>new ke(.299,.032,6,26)),Xe,k,2.822,L+2.179,1,.44,1,0,0,.388);for(let V of[-1,1])g(ri,R+1.25*V,1.049,L+1.698,.253,1.98,.213,0,.644*V),g(Pc,R+1.289*V,1.042,L+1.783,.069,.603,.117,0,.644*V);x=null,g(ri,ue.x,.614,ue.z,.396,1.226,.375),g(Xe,ue.x,1.098,ue.z,.865,.694,.323,-.29),g(w2,ue.x,1.132,ue.z+.117,.742,.548,.161,-.29),g(Pc,ue.x,1.176,ue.z+.218,.231,.24,.044,-.29,0,.785);for(let[V,B,U]of[[-2.09,.426,-3.056],[-1.386,.365,-3.69],[-2.041,1.101,-3.181],[-7.181,.404,-2.224]]){let Z=B>1?.72:1;g("#535671",V,B,U,.899*Z,.822*Z,.825*Z,0,-.258),g(Ur,V,B+.254*Z,U,.934*Z,.186*Z,.848*Z,0,-.258),g(Xe,V-.091,B-.052,U+.394*Z,.416*Z,.229*Z,.052*Z,0,-.258)}for(let V of Ln){let B=we(V);for(let U=0;U<11;U++){let Z=B-2.167+.433*U;g(U%2?"#686b81":"#777c90",V,.045,Z,3.17,.115,.418,0,0,0,.049);for(let K of[-1,1])if(g(Pc,V+K*1.276,.108,Z,.056,.021,.357),U%4===1&&g("#e6dacc",V+K*.16,.108,Z,.362,.021,.069,0,-.539*K),U%5===0){let rt=V+K*1.549;A(ri,rt,.447,Z,.132,.878,.132),A(Xe,rt,.717,Z,.168,.49,.168),A(Ur,rt,.94,Z,.182,.13,.182)}}for(let U of[-1,1])g("#444061",V+U*1.54,.164,B,.153,.249,4.707),g("#89d2da",V+U*1.54,.678,B,.121,.109,4.473)}let O=5.41,v=-2.42;A("#353c5a",O,.868,v,.105,1.736,.105),A(Xe,O,1.727,v,.15,.182,.15),g("#6d7591",O,1.277,v,1.5,.55,.17,0,-.25,.09),g("#374661",O-.024,1.307,v+.053,1.417,.433,.124,0,-.25,.09);for(let V of[-1,1])g(Xe,O-.22,1.342+.075*V,v+.126,.305,.105,.058,0,-.25,V*.668);g(Xe,O+.032,1.34,v+.157,.535,.097,.06,0,-.25,.09);for(let V=0;V<=12;V++)for(let B of[-1,1])for(let[U,Z]of[[36.36*B,-55+7*V],[-36+V*6,B>0?29.33:-55.33]])A(ri,U,.293,Z,.148,.58,.148),A(Ur,U,.629,Z,.129,.107,.129);let T=new Le({roughness:.92});for(let V of s.values()){let{g:B,cast:U,items:Z}=V,K=new Map;for(let lt of Z){let gt=Math.floor(lt.x/8)*8+4,Lt=Math.floor(lt.z/8)*8+4,Ct=gt*256+Lt;K.has(Ct)||K.set(Ct,{x:gt,z:Lt,r:0,items:[]});let Dt=K.get(Ct);Dt.r=Math.max(Dt.r,lt.r+6+Math.abs(lt.y-1.127)*1.68),Dt.items.push(lt)}V.cells=[...K.values()],V.items=null;let rt=V.mesh=new Ts(B,T,Z.length);rt.instanceMatrix.setUsage(Ls),rt.setColorAt(0,Z[0].color),rt.instanceColor.setUsage(Ls),rt.frustumCulled=!1,rt.castShadow=U,rt.receiveShadow=!0,n.add(rt)}let F=new Ts(new Ge(1,1),new be({transparent:!0,map:Us(),depthWrite:!1,blending:Pn,opacity:.35,fog:!1}),d.length);F.frustumCulled=!1,n.add(F);let I=-100,H=-100,nt=0,X=0,ct=0;return(V,B,U,Z,K)=>{if(Math.hypot(V-I,B-H)<.22&&Math.abs(U-nt)<.015&&Z===X&&K===ct)return;I=V,H=B,nt=U,X=Z,ct=K;let rt=Jn(U),lt=Un(U);a.setFromEuler(l.set(-.543,U,0,"YXZ"));let gt=0;for(let Lt of d){let{x:Ct,y:Dt,z:G,r:_t,color:tt,cluster:j}=Lt,at=(Ct-V)*lt-(G-B)*rt,At=(G-B)*lt+(Ct-V)*rt;if(Math.abs(at)>Z+_t||Math.abs((Dt-1.127)*.856-At*.517)>K+_t)continue;let mt=(j.z-B)*lt+(j.x-V)*rt;mt>.24&&Math.abs((j.x-V)*lt-(j.z-B)*rt)<1.77*j.s+.42&&mt<6.8*j.s||(o.compose(f.set(Ct+rt*_t*.23,Dt+_t*.14,G+lt*_t*.23),a,c.set(_t,_t,1)),F.setMatrixAt(gt,o),F.setColorAt(gt++,tt))}F.count=gt,gt&&(F.instanceMatrix.needsUpdate=!0,F.instanceColor.needsUpdate=!0);for(let{mesh:Lt,cells:Ct,cast:Dt}of s.values()){let G=0;for(let _t of Ct){let tt=_t.x-V,j=_t.z-B;if(!(Math.abs(tt*lt-j*rt)>Z+_t.r+2||Math.abs(tt*rt+j*lt)>K*1.94+_t.r*2+2))for(let at of _t.items){let At=at.x-V,mt=at.z-B;if(at.r>=4.2&&(Math.abs(at.x)>=40||at.z>=33||at.z<=-60)&&At*rt+mt*lt>0)continue;let N=at.r+(Dt?1.07:.45);if(Math.abs(At*lt-mt*rt)>Z+N||Math.abs((at.y-1.127)*.856-(At*rt+mt*lt)*.517)>K+N)continue;let P=at.cluster;if(P){let Y=(P.x-V)*lt-(P.z-B)*rt,it=(P.z-B)*lt+(P.x-V)*rt;if(P.lab){if(it>.24&&it<5.85&&Math.abs(Y)<2.77&&at.y>.41)continue}else if(it>.24&&Math.abs(Y)<1.77*P.s+.42&&it<6.8*P.s)continue}Lt.setMatrixAt(G,at.matrix),Lt.setColorAt(G,at.color),G++}}if(Lt.count=G,Lt.visible=G>0,!!G)for(let _t of[Lt.instanceMatrix,Lt.instanceColor])_t.clearUpdateRanges(),_t.addUpdateRange(0,_t.itemSize*G),_t.needsUpdate=!0}}}var Ki=["mass","speed","hardness","energy","resonance","chaos"],Cp={mass:{short:"M",name:"Mass",th:"\u0E21\u0E27\u0E25",tip:"ATK \u0E15\u0E35\u0E43\u0E01\u0E25\u0E49 \xB7 DEF % \xB7 \u0E14\u0E32\u0E40\u0E21\u0E08\u0E04\u0E23\u0E34"},speed:{short:"S",name:"Speed",th:"\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27",tip:"ASPD (\u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A Resonance) \xB7 Flee \xB7 \u0E2D\u0E31\u0E15\u0E23\u0E32\u0E04\u0E23\u0E34 \xB7 ATK \u0E15\u0E35\u0E44\u0E01\u0E25"},hardness:{short:"H",name:"Hardness",th:"\u0E04\u0E27\u0E32\u0E21\u0E41\u0E02\u0E47\u0E07",tip:"Max HP \xB7 \u0E40\u0E08\u0E32\u0E30 DEF \xB7 \u0E14\u0E32\u0E40\u0E21\u0E08\u0E04\u0E23\u0E34"},energy:{short:"E",name:"Energy",th:"\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19",tip:"MATK \xB7 Max SP \xB7 SP Regen \xB7 \u0E40\u0E08\u0E32\u0E30 MDEF"},resonance:{short:"R",name:"Resonance",th:"\u0E2A\u0E31\u0E48\u0E19\u0E1E\u0E49\u0E2D\u0E07",tip:"Hit \xB7 ASPD (\u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A Speed) \xB7 MDEF % \xB7 ATK \u0E15\u0E35\u0E44\u0E01\u0E25"},chaos:{short:"C",name:"Chaos",th:"\u0E42\u0E01\u0E25\u0E32\u0E2B\u0E25",tip:"MATK Max \xB7 Overload \xB7 \u0E2B\u0E25\u0E1A/\u0E41\u0E21\u0E48\u0E19\u0E22\u0E33\u0E2A\u0E21\u0E1A\u0E39\u0E23\u0E13\u0E4C"}},ji=99,T2=50,ko=()=>Object.fromEntries(Ki.map(n=>[n,1])),Bo=n=>Math.floor((n-1)/10)+2,ku=[0,0];for(let n=2;n<=ji;n++)ku[n]=ku[n-1]+Bo(n-1);var A2=n=>ku[Math.max(1,Math.min(ji,n))];function Lc(n){let t=T2;for(let e=1;e<n;e++)t+=Math.floor(e/5)+6;return t}var Rp=n=>Ki.reduce((t,e)=>t+A2(n?.[e]??1),0),Fs=n=>Lc(n.lv)-Rp(n.stats);function Pp(n,t){let e=ko();for(let i of Ki){let s=n?.[i];Number.isInteger(s)&&(e[i]=Math.max(1,Math.min(ji,s)))}return Rp(e)>Lc(t)?ko():e}var Nr=(n,t,e)=>t*n/(n+e);function Kn(n){let t=n.stats??ko(),e=t.mass,i=t.speed,s=t.hardness,r=t.energy,o=t.resonance,a=t.chaos,c=n.lv??1,f=c-1,l=Math.max(1,r*2+o*1.2-a*.35),u=Math.max(l,r*2.2+a*2.4+o*.6),h=100+12*f+.12*f*f,p=(60+4*f+.04*f*f)*(1+r/100)+r*2,x=i*.3+o*.1+Math.sqrt(i*o)*.5;return{melee:e*2.2+s*1.4+e*i*.03,ranged:i*2+s*1.8+o*1.2,matkMin:l,matkMax:u,matk:(l+u)/2,hp:Math.round(h*(1+s/100)+s*5),sp:Math.round(p),regen:Math.max(.2,1+p*.01-s*.01),defPct:Nr(e,70,180),mdefPct:Nr(o,70,180),aspdPct:x,aspd:Math.min(3,1+x/100),flee:Math.max(0,c+i*1.5+o*.5-e*.3),hit:c+o*1.5+i*.5,dodge:Math.max(0,Nr(a,30,200)-r*.02),sure:Nr(a*.7+o*.3,30,200),critRate:Nr(i*.6+s*.4,60,150),critMult:1.4+s*.005+e*.003,overRate:Nr(a*.7+r*.3,60,150),overMult:1.3+a/(a+100)*.6+r*.002,pen:Math.min(30,(s*.8+o*.2)*.3),mpen:Math.min(30,(r*.6+o*.4)*.3)}}var xn=n=>Kn(n).hp,_n=n=>Kn(n).sp;function Dc(n){let t=n.level??1;return{flee:2+t*2,hit:5+t*3,defPct:Math.min(50,t*1.5),def:t*2,mdefPct:Math.min(50,t*1.5),mdef:t*2,dodge:n.elite?5:0}}var E2=(n,t,e)=>Math.max(t,Math.min(e,n)),Uc=(n,t)=>E2(80+n-t,5,100);function Nc(n,{defPct:t,def:e,pen:i,burst:s,mult:r,skill:o}){let a=t*(1-i/100)*(s?o?.5:0:1),c=s?0:e;return Math.max(1,n*(1-a/100)-c)*(s?r:1)}var ts=["Headgear","Overhead-Gear","Facegear","Neckgear","Bodygear","Mainhand-Gear","Offhand-Gear","Leggear","Footgear","Handgear","Wristgear","Auragear"],Fr=["Beginner","Vanguard"],es=(n,t)=>n===5||n===6?!t:n>=14?!!t:!0,ks=n=>n.gear.includes(14)?"thrust":n.gear.includes(15)?"slash":n.gear.includes(5)?"scan":"punch",Nn={thrust:.4,slash:.5,scan:.4},Oo=[[.27,.72],[.31,.56]],Bu=n=>n==="scan"?4.2:2.05,Fc=[3,4,5,6,7,8,9,10],C2=[["Orbit Shell","\u0E2B\u0E21\u0E27\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E0A\u0E31\u0E49\u0E19\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E01\u0E32\u0E28","def",2],["Halo Relay","\u0E40\u0E2A\u0E32\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E27\u0E07\u0E42\u0E04\u0E08\u0E23","pulse",4],["Echo Visor","\u0E41\u0E27\u0E48\u0E19\u0E27\u0E34\u0E40\u0E04\u0E23\u0E32\u0E30\u0E2B\u0E4C\u0E41\u0E23\u0E48","atk",2],["Thermal Collar","\u0E1B\u0E01\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E1B\u0E23\u0E31\u0E1A\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34","def",1],["Pioneer Vest","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E41\u0E23\u0E48","def",2],["Pulse Reader","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E2A\u0E41\u0E01\u0E19\u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E23\u0E48","pulse",3,"neutral"],["Prism Cell","\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E01\u0E1C\u0E25\u0E36\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19","heal",3],["Drift Cargo","\u0E01\u0E32\u0E07\u0E40\u0E01\u0E07\u0E40\u0E2A\u0E23\u0E34\u0E21\u0E40\u0E01\u0E23\u0E32\u0E30\u0E40\u0E02\u0E48\u0E32","def",1],["Trek Boots","\u0E23\u0E2D\u0E07\u0E40\u0E17\u0E49\u0E32\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1C\u0E34\u0E27\u0E14\u0E32\u0E27","speed",5],["Link Gloves","\u0E16\u0E38\u0E07\u0E21\u0E37\u0E2D\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C","atk",2],["Field Band","\u0E2A\u0E32\u0E22\u0E23\u0E31\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E37\u0E2D\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","heal",2],["Aether Ring","\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E08\u0E32\u0E01 Elite","atk",6],["Rare Earth Stone","\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E27\u0E34\u0E08\u0E31\u0E22","",0],["Elite Core","\u0E41\u0E01\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15 Elite","",0],["Shard Knife","\u0E21\u0E35\u0E14\u0E1C\u0E25\u0E36\u0E01\u0E02\u0E19\u0E32\u0E14\u0E2A\u0E31\u0E49\u0E19\u0E08\u0E32\u0E01 Luma Fields \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E41\u0E17\u0E07","atk",5,"dark"],["Dusk Saber","\u0E14\u0E32\u0E1A\u0E41\u0E2A\u0E07\u0E08\u0E32\u0E01\u0E41\u0E23\u0E48\u0E21\u0E48\u0E27\u0E07\u0E02\u0E2D\u0E07 Violet Reach \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1F\u0E31\u0E19\u0E42\u0E04\u0E49\u0E07","atk",7,"water"],["Orbit Guard","\u0E42\u0E25\u0E48\u0E2A\u0E19\u0E32\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E02\u0E2D\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E41\u0E19\u0E27\u0E2B\u0E19\u0E49\u0E32 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19","def",3],["Life Tonic","\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 HP \u0E17\u0E31\u0E19\u0E17\u0E35","hp",45],["Azure Tonic","\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 SP \u0E17\u0E31\u0E19\u0E17\u0E35","energy",35],["Solar Tonic","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35 60 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","boost",6]].map(([n,t,e,i,s=null],r)=>({id:r,name:n,description:t,stat:e,value:i,element:s,category:r>=17?"usable":r===12||r===13?"quest":"gear",cooldown:r>=17?r===19?60:8:0,slot:r>=17?null:ts[r>=14?r===16?6:5:r]??null})),Ip={12:2},Lp={atk:"ATK",def:"DEF",speed:"SPD %",pulse:"Pulse",heal:"Regen"},R2=[{id:0,name:"Star Punch",base:8,growth:5,scaling:3,cooldown:.64,stat:"atk",max_rank:10},{id:1,name:"Nova Pulse",element:"spirit",base:25,growth:12,scaling:3,cooldown:5,stat:"pulse",max_rank:10},{id:2,name:"Regen",base:20,growth:10,scaling:0,cooldown:12,stat:"heal",max_rank:10},{id:3,name:"Flux",base:22,growth:4,scaling:0,cooldown:16,stat:"energy",max_rank:10},{id:4,name:"Prism Ward",base:2,growth:1,scaling:0,cooldown:18,stat:"ward",max_rank:10},{id:5,name:"Comet",element:"fire",base:17,growth:7,scaling:3,cooldown:2.5,stat:"atk",max_rank:10}].map((n,t)=>({element:null,...n,cost:[0,12,10,0,8,6][t],role:["normal","active","hp","sp","buff","active"][t]})),P2=[{id:0,name:"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E2A\u0E33\u0E23\u0E27\u0E08",objective:"\u0E40\u0E01\u0E47\u0E1A Rare Earth Stone",goal:3,xp:80,field:"stone"},{id:1,name:"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E0A\u0E35\u0E27\u0E20\u0E32\u0E1E",objective:"\u0E01\u0E33\u0E08\u0E31\u0E14\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E15\u0E48\u0E32\u0E07\u0E14\u0E32\u0E27",goal:5,xp:65,field:"kills"},{id:2,name:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34",objective:"\u0E40\u0E01\u0E47\u0E1A Elite Core",goal:1,xp:120,field:"cores"}],I2=[{id:0,name:"Gadolinium Base"},{id:1,name:"Gadolinium Settlement"}],L2=[{id:0,name:"Aurora Basin",terrain:"\u0E17\u0E35\u0E48\u0E23\u0E32\u0E1A\u0E2A\u0E1B\u0E2D\u0E23\u0E4C",level:1},{id:1,name:"Luma Fields",terrain:"\u0E17\u0E38\u0E48\u0E07\u0E1C\u0E25\u0E36\u0E01",level:3},{id:2,name:"Violet Reach",terrain:"\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E2A\u0E35\u0E21\u0E48\u0E27\u0E07",level:6}],D2=[["Velora","earth",0,1,44,7,23],["Nimbi","water",0,1,50,8,25],["Fenn","fire",0,2,62,9,30],["Clove","wind",0,2,70,10,32],["Myla","earth",1,1,48,9,30],["Aster","fire",1,3,80,12,38],["Rook","neutral",1,4,104,14,50],["Orbis","wind",1,4,93,13,47],["Tauri","spirit",2,6,158,18,66],["Vesper","dark",2,6,145,19,70],["Mirra","holy",2,7,172,20,80],["Koru","dark",2,8,210,22,96]],U2=n=>Math.max(1,2.6-.2*(n-1)),Dp=D2.flatMap(([n,t,e,i,s,r,o],a)=>[0,1].map(c=>({id:a*2+c,name:n,element:t,zone:e,species:a,elite:c,nocturnal:a%2,level:i+c*3,hp:Math.round(s*(c?2.35:1)*U2(i+c*3)),attack:Math.round(r*(c?1.55:1)),xp:o*(c?3:1),respawn:c?29:11,drop_id:c?13:null}))),N2=Dp.flatMap(n=>[{monster:n.id,item:17+n.species%3,chance:40},...n.elite?[{monster:n.id,item:13,chance:100}]:[]]).map((n,t)=>({id:t,...n})),It={items:C2,skills:R2,monsters:Dp,quests:P2,zones:L2,maps:I2,drops:N2};function Up(n){if(n)for(let t of Object.keys(It))It[t].splice(0,It[t].length,...n[t])}function Ci(n,t=0,e=It){if(e.skills[t]?.element)return e.skills[t].element;let i=n.gear.find(s=>e.items[s]?.slot==="Mainhand-Gear");return e.items[i]?.element??"neutral"}function Qi(n,t,e=It){return n.gear.reduce((i,s)=>i+(e.items[s]?.stat===t?e.items[s].value:0),0)}function Np(n,t,e=It,i=Kn(n)){let s=e.skills[t];return s.stat==="pulse"?i.matk:s.stat!=="atk"?0:t===5||ks(n)==="scan"?i.ranged:i.melee}function Bs(n,t,e=It,i=Np(n,t,e)){let s=e.skills[t];return Math.round(s.base+s.growth*(n.ranks[t]??1)+i*s.scaling/3+Qi(n,s.stat,e)+([0,1,5].includes(t)?n.boost??0:0))}function Fp(n,t=It){return{atk:Bs(n,0,t),def:Qi(n,"def",t)+(n.ward||0),speed:100+Qi(n,"speed",t)}}function kp(n,t,e,i=It,s=Math.random){let r=Kn(n),o=Dc(t),c=i.skills[e].stat==="pulse",f=e===0;if(f&&s()*100<o.dodge)return{text:"\u0E2B\u0E25\u0E1A"};let l=s()*100<(c?r.overRate:r.critRate);if(f&&!l&&s()*100>=r.sure&&s()*100>=Uc(r.hit,o.flee))return{text:"\u0E1E\u0E25\u0E32\u0E14"};let u=c?r.matkMin+(r.matkMax-r.matkMin)*s():Np(n,e,i,r);return{base:Nc(Bs(n,e,i,u),c?{defPct:o.mdefPct,def:o.mdef,pen:r.mpen,burst:l,mult:r.overMult,skill:!f}:{defPct:o.defPct,def:o.def,pen:r.pen,burst:l,mult:r.critMult,skill:!f}),flag:l?c?{overload:!0}:{critical:!0}:void 0}}var Ri=2.71,kr=1.05,Os=1.358,kc=.302,Ou=.53,qe=.77,F2=28*Math.PI/180,ce=[-1,1],$e=n=>n<0?"R":"L",zs=["Little","Ring","Middle","Index"],zu=n=>(n-1.5)*.071,Vu=n=>[.155,.197,.219,.198][n];function Bp(){let n=[],t={};function e(u,h,d=0,p=0,x=0){let m=new To;return m.name=u,m.position.set(d,p,x),m.userData.index=n.length,n.push(m),t[u]=m,h&&h.add(m),m}function i(u,h,d=0,p=0,x=0){let m=new Me;m.name="Socket_"+u,m.position.set(d,p,x),h.add(m)}let s=e("root"),r=e("hip",s,0,Ri),o=e("Spine_Lower",r,0,.045),a=e("Spine_Mid",o,0,.055),c=e("chest",a,0,.06),f=e("Neck",c,0,1.23),l=e("head",f,0,Ou,.015);i("Waist",r,0,.145),i("Back",c,0,.57,-.29),i("Chest",c,0,.68,.31),i("Neck",f),i("Head",l,0,.38),i("AboveHead",l,0,.81),i("Face",l,0,-.04,.39),e("Smile",l,0,-.313*qe,.44*qe);for(let u of ce){let h=$e(u);i("Ear_"+h,l,u*.435,-.104,.032),e("Gaze_"+h,l,u*.158*qe,-.064*qe,.314*qe),e("Brow_"+h,l,u*.207*qe,.135*qe,.452*qe);let d=e("Clavicle_"+h,c,u*.185,.958),p=e("arm"+u,d,.338*u);p.rotation.z=u*F2;let x=e("elbow"+u,p,0,-.622),m=e("hand"+u,x,0,-.552);i("Shoulder_"+h,p),i("Wrist_"+h,m),i("Hand_"+h,m,0,-.166,.012);let g=e("grip"+u,m,0,-.178);for(let _=0;_<4;_++){let E=zs[_]+"_"+h,C=e(E,g,0,0,zu(_));e(E+"_Tip",C,0,-Vu(_)*.52)}let A=e("Thumb_"+h,m,-u*.045,-.08,.093);e("Thumb_"+h+"_Tip",A,-u*.035,-.083,.05),e("BeltMount_"+h,r);let S=e("thigh"+u,r,u*.284);i("Hip_"+h,r,u*.446,.12);let M=e("shin"+u,S,0,-kr),w=e("foot"+u,M,0,-Os);e("Toe_"+h,w,0,-.12,.245),i("Foot_"+h,w)}return s.updateMatrixWorld(!0),{bones:n,byName:t,root:s}}var Hu="#f5ae51",Bc="#413754",k2="#ffecca",Op="#81faff";function zp(n,t){let{patch:e,ball:i,put:s}=n;if(t(14)||t(15)){let r="hand-1",o=t(15),a=o?1.42:.716;n.module(o?"saber":"shard"),e(r,Bc,0,-.164,.023,.101,.461,.107,.032),i(r,Hu,0,.066,.023,.092,.087,.092),e(r,Hu,0,-.361,.023,.521,.091,.139,.042),e(r,Bc,0,-.412,.023,.268,.161,.174,.029);let c=ve([[-a,.001,.002],[-a*.74,.114,.054],[-a*.17,.157,.072],[0,.104,.056]],4);s(r,c,o?"#8cdfee":"#cfacff",0,-.442,.023),s(r,new on(1).scale(.044,a*.409,.024),k2,0,-.442-a*.383,.079),i(r,Op,0,-.412,.113,.058,.053,.029)}if(t(16)){n.module("orbitGuard");let r="hand1";for(let[o,a,c]of[[.114,.469,Bc],[.164,.448,Hu],[.183,.391,"#7160ae"],[.223,.286,Bc]])s(r,new rn(a,a,.104,10),c,o,-.091,.105,[0,-.52,1.57]);s(r,new on(1).scale(.105,.229,.146),Op,.307,-.086,.162,[0,-.52,0])}}function Vp(n,t,e,i,s){let r=n==="slash",o=Nn[n],a=(S,M)=>qt.smoothstep(t,S,M),c=r?.3:.21,f=a(0,c)-a(c,o),l=a(c,o)-(r?a(o,.65):a(.51,.86)),u=r?a(o,.65)-a(.68,1):0,h=a(0,.2)-a(.7,1),d=l+u,p=(r?-.45:-.24)*f+.31*l+.52*u,x=-.1*f+.38*l+.53*u,m=-.14*f+(r?.38:.58)*l+.44*u,g=a(.14,o)-a(.64,1),A=Ri-.01-.09*f-.24*d-.1*u-.1*g;if(i.hip.position.z=qt.lerp(i.hip.position.z,m,s),i.hip.position.y=qt.lerp(i.hip.position.y,A,s),e("hip"),e("chest",.02+x,p,-.11*f+.08*d),e("head",-.18-x*.79,-p*.85,.05*f),e("arm1",-.24*h+.43*d,0,.24+.24*h),e("elbow1",-.34-1.14*h,-.24*h,-.08),e("hand1",0,.14+.49*h,-.45*h),r)e("arm-1",-.04-2.41*f-1.15*l-.88*u,0,-.23-.43*f+.06*l+.29*u),e("elbow-1",-.34-.45*f+.15*l+.1*u,0,.08*d),e("hand-1",-.38*f-.2*l+.16*u,-.13,0);else{let S=f+.65*(a(.51,.8)-a(.8,1));e("arm-1",-.04+.66*S-1.39*l,0,-.23-.2*S+.12*l),e("elbow-1",-.34-1.53*S+.23*l,0,.12*S),e("hand-1",-.24*S-.11*l,-.13,.22*S)}return e("grip-1",0,0,.09+.72*h),e("grip1",0,0,-.09-.72*h),g}function Hp(n,t,e,i){let s=(u,h)=>qt.smoothstep(n,u,h),r=Nn.scan,o=s(0,.23)-s(.66,1),a=s(.14,r)-s(.68,.98),c=s(r,.49)-s(.49,.64),f=s(.02,r)-s(.68,1),l=.32*a-.13*o;return e.hip.position.z=qt.lerp(e.hip.position.z,.12*a-.04*c,i),e.hip.position.y=qt.lerp(e.hip.position.y,Ri-.002-.064*o,i),t("hip"),t("chest",.03+.075*a-.065*c,l,-.035*o),t("head",-.08+.18*a,-l,.035*o),t("arm-1",-.02-.35*o-.88*a+.12*c,0,-.25+.2*a),t("elbow-1",-.18-1.26*o+1.2*a-.23*c,0,.06+.09*a),t("hand-1",-.07*o+.24*a,-.13+.11*a),t("grip-1",0,0,.83),t("arm1",.03+.26*a,0,.25+.18*o),t("elbow1",-.18-.98*o,0,-.07),t("hand1",0,.14,-.23*o),t("grip1",0,0,-.09-.5*o),f}function Gp(n,t,e,i,s){let[r,o]=Oo[n],a=(x,m)=>qt.smoothstep(t,x,m),c=a(0,.14)-a(.8,1),f=n?.19:.27,l=x=>a(x-f,x)-a(x,x+f),u=l(r),h=l(o),d=(u-h)*(n?.35:.52),p=(u+h)*(n?.15:.24);i.hip.position.y=qt.lerp(i.hip.position.y,Ri-.14*c-.16*p,s),i.hip.position.z=qt.lerp(i.hip.position.z,.08*c+p,s),e("hip"),e("chest",.03+p,d,.07*(u-h)),e("head",-.11-p*.78,-d*.84);for(let x of[-1,1]){let m=x<0?u:h;e("arm"+x,-.28*c-1.16*m,0,x*(.24+.21*c-.46*m)),e("elbow"+x,-.19-1.54*c+1.58*m,-x*.23*(c-m),-x*.19*(c-m)),e("hand"+x,0,x*(.14+.3*c-.48*m),-x*.29*(c-m)),e("grip"+x,0,0,-x*(.09+.98*c))}return c}function Wp(n,t,e,i){let s=(f,l)=>qt.smoothstep(n,f,l),r=s(0,.23)-s(.23,.47),o=s(.19,.45)-s(.57,.98),a=s(0,.15)-s(.69,1),c=-.43*r+.51*o;e.hip.position.z=qt.lerp(e.hip.position.z,.297*o-.126*r,i),t("chest",.04+.27*o-.1*r,c,0),t("head",-.183,-c*.76,.05*a),t("arm1",-.39*a,0,.19+.24*a),t("elbow1",-.34-a*1.316,-.24*a,-.12),t("hand1",0,.61*a,-.49*a),t("arm-1",.311*r-1.493*o,-.208*o,-.222-.246*r),t("elbow-1",-.36-1.171*r+.258*o,.153,0),t("hand-1",0,.04,0),t("thigh-1",-.056-.584*o,0,-.14),t("shin-1",.094+.49*o),t("thigh1",.22*o,0,.168),t("shin1",.075+.18*r)}var Wu={slash:new Si(2.66,3.21,24,1,-Math.PI/2,1.22),punch:new Si(.387,.479,16)},Xp=[],zo=Wu.slash.attributes.position,Gu=zo.count/2;for(let n=0;n<zo.count;n++){let t=n%Gu/(Gu-1);n<Gu&&zo.setXYZ(n,zo.getX(n)*(1+.2*t),zo.getY(n)*(1+.2*t),0),Xp.push(.38,.9,1,(1-t)**1.56)}Wu.slash.setAttribute("color",new zt(Xp,4));function qp(n,t,e){let i=n.mode;if(i==="thrust"||i==="scan")return;let s=i==="slash",r=s?(e-.32)/.34:(e-.15)/.705,o=n.bones["hand-1"];if(i==="punch"&&n.punchStep!=null){let[c,f]=Oo[n.punchStep],l=e>(c+f)/2;l&&(o=n.bones.hand1),r=.45+(e-(l?f:c))/(n.punchStep?.24:.36)}if(t!=="attack"||r<=0||r>=1){n.trace&&(n.trace.visible=!1);return}if(!n.trace){let c=new be({color:i==="punch"?"#ffeac0":"#9fffff",vertexColors:s,transparent:!0,depthWrite:!1,side:Ve,blending:Pn});n.trace=new Yt(Wu[i],c)}let a=n.trace;a.parent!==o&&o.add(a),a.visible=!0,a.material.opacity=.65*Math.sin(r*Math.PI),s?(a.position.set(0,1.37,.023),a.rotation.y=-Math.PI/2):(a.position.set(0,-.283-r*.721,.03),a.rotation.x=1.57,a.scale.setScalar(.27+r*1.798))}var B2=[["#663934",1,0,1],["#7367bb",1.06,-.08,.63],["#de6636",.91,-.19,1.1],["#379581",.98,.18,.72],["#448bd7",1,.12,.83],["#514162",.91,0,1.06],["#daa443",1.04,-.03,.66],["#67bdca",.97,-.17,.76],["#82479c",.94,.15,.84],["#cc527a",1.065,.075,.68]],Oc="#402739";function O2(n,t,e,i){let s=n.detail(18,12,7),r=.161,o=[[3.14,"#ffeadd"],[2.3,"#ffefdf"],[1.58,"#fff6ec"],[1.03,"#fff7ee"],[.78,"#fff7ee"],[.533*i,"#fff7ee"],[.51*i,"#341f2b"],[.455*i,e],[.357*i,e],[.337*i,"#241929"],[.14,"#23192a"],[.001,"#23192a"]];n.lod&&o.splice(1,2),n.lite&&(o.splice(1,1),o.splice(-2,1));let a=ve(o.map(([h])=>[r*Math.cos(h),r*Math.sin(h)]),s),c=[],f=Array.from(a.index.array),l=(o.length-1)*s;for(let h=1;h<s-1;h++)f.push(0,h+1,h,l,l+h,l+h+1);for(let[,h]of o){let d=new Tt(h);for(let p=0;p<s;p++)c.push(d.r,d.g,d.b)}a.setIndex(f),a.setAttribute("color",new zt(c,3)),a.rotateX(Math.PI/2);let u="Gaze_"+$e(t);n.put(u,a,null,0,0,0,[0,t*.192,0]),n.ball(u,"#fffefa",t*.031-.031,.036,.155,.018,.018,.009,null,8,5),n.lod||n.ball(u,"#fff3d7",t*.031+.034,-.018,.148,.007,.007,.005,null,7,4)}function $p(n,t,e){let{module:i,ball:s,tuft:r,lite:o}=n,a="head",[c,f,l,u]=B2[e];i("Head_Base",1);let h=new Tt(t).multiply(new Tt("#ffb597")),d=[[-.54,.042,.061,.187],[-.525,.126,.17,.153],[-.483,.245,.267,.109],[-.416,.351,.362,.061],[-.327,.437,.426,.031],[-.23,.491,.455,.013],[-.155,.503,.467,.006],[-.07,.507,.474],[.005,.509,.474],[.094,.512,.479],[.216,.488,.465],[.34,.423,.412],[.477,.243,.27],[.515,.034,.049]];if(o)for(let _ of[12,8,6,4,2,1])d.splice(_,1);let p=ve(d,n.detail(38,25,12),.97),x=p.attributes.position,m=[],g=x.count/d.length,A=x.count-g,S=Array.from(p.index.array);for(let _=1;_<g-1;_++)S.push(0,_+1,_,A,A+_,A+_+1);p.setIndex(S);for(let _=0;_<x.count;_++){let E=Math.abs(x.getX(_)),C=x.getY(_),y=x.getZ(_),b=y>0?Math.exp(-(((E-.285)/.149)**2+((C+.218)/.103)**2)):0,R=y>0?Math.exp(-((E/.085)**2+((C+.181)/.11)**2)):0;x.setZ(_,y+b*.021+R*.041),m.push(...new Tt(t).lerp(h,.57*b+.32*R).toArray())}p.computeVertexNormals(),p.setAttribute("color",new zt(m,3)),n.put(a,p);let M="#ce7f6a";s(a,t,0,-.194,.5,.071,.048,.061,null,16,9);for(let _ of ce)o||s(a,M,_*.033,-.221,.538,.011,.006,.007,null,7,4),s(a,t,_*.503,-.145,-.023,.123,.158,.103,[0,.34*_,-.12*_],14,10),o||s(a,M,_*.548,-.144,.051,.062,.092,.028,[0,.63*_,0]),o||s(a,t,_*.522,-.165,.076,.036,.051,.022);for(let _ of ce){let E=$e(_),C="Gaze_"+E;i("Eye_"+E,3),O2(n,_,c,f),i("Lid_"+E,1),r(C,Oc,[[-.079*_,.016,.146],[-.036*_,.069,.14],[.031*_,.091,.128],[.107*_,.076,.096],[.148*_,.028,.051]],[.004,.012,.015,.014,.004],1,7,9),o||r(C,t,[[-.048*_,-.052,.146],[.031*_,-.088,.128],[.097*_,-.074,.099],[.145*_,-.023,.056]],[.005,.015,.016,.005],1,6,6),i("Eyebrow_"+E,1),r("Brow_"+E,Oc,[[-.123*_,-.003-l*.09,.023],[-.104*_,.014-l*.09,.023],[-.026*_,.03,.007],[.062*_,.027+l*.04,-.035],[.136*_,-.01+l*.1,-.09]],[.012,.036*u,.036*u,.027*u,.006],.75,9,9),[1,7,9].includes(e)&&r(C,Oc,[[.1*_,.078,.085],[.154*_,.098,.048]],[.013,.002],1,6,3),[5,8].includes(e)&&s(a,Oc,.296*_,-.225,.397,.012,.011,.009)}i("Mouth",1);let w=[.022,.047,.023,.03,.042,.003,.036,.019,.013,.038][e];r("Smile","#974f4c",[[-.134,w,.006],[-.082,.001,.013],[.012,-.008,.018],[.086,.002,.013],[.137,w+.006,.007]],[.004,.009,.01,.009,.004],1,7,9),o||r("Smile",t,[[-.078,-.019,.01],[.008,-.027,.014],[.079,-.018,.01]],[.003,.013,.003],1,6,6)}var Yp=["Drift","Comet","Halo bob","Twin orbit","Cinder","Tide","Meteor","Lunar","Breeze","Nova"],Vo=Yp.length,z2=["Buzz","Wave fade","Swoop","Curtains","Ripple","Short locs","Bangs bob","Silk bob","Feather","Cascade","High pony","Siren","Cloud","Gold locs"],Br=[...Yp,...z2],Or=["Dawn","Iris","Ember","Fern","Sky","Onyx","Sol","Frost","Dusk","Rose"];function Zp(n,t,e,i,s,r){let o="head",a=r?.84:1,c=(u,h,d,p,x,m,g,A=0)=>n.ball(o,u,h*a,d*a,p*a,x*a,m*a,g*a,[0,0,A],14,10),f=(u,h,d,p=1)=>n.tuft(o,u,h.map(x=>x.map(m=>m*a)),d.map(x=>x*a),p,10,10),l=[-1,1];for(let u of l)f(e,[[.31*u,.48,.1],[.49*u,.29,.218],[.515*u,.046,.146],[.481*u,-.094,.139]],[.143,.128,.083,.012]);if([2,3,7].includes(t))for(let u=-4;u<=4;u++){let h=u*.357,d=Math.sin(h),p=-Math.cos(h),x=t===7?.84:t===2?.415:.207;f(u%2?i:e,[[d*.36,.434,p*.33-.078],[d*.514,.187,p*.512-.097],[d*.543,-x*.74,p*.554-.125],[d*.478,-x,p*.485-.163]],[.105,.166,.156,.03],1.21)}if(t===1||t===6){for(let u=-2;u<=2;u++){let h=u*.213,d=1.056-Math.abs(u)*.14;f(u===0?s:i,[[h*.92,.297,.275],[h,.51,.373],[h*1.21,d*.844,.161],[h*1.57+(t===1?.25:0),d,-.187]],[.084,.154,.124,.005],1.5)}if(t===6)for(let u of l)for(let h=0;h<3;h++)f(e,[[u*.254,.39,-.14],[u*.568,.47-h*.139,-.218],[u*.871,.597-h*.207,-.345]],[.13,.176,.006])}else if(t===4){for(let u=0;u<12;u++){let h=u*.5236;c(u%3?i:e,.491*Math.sin(h),.367+.071*Math.cos(h*3),.392*Math.cos(h)-.023,.208,.224,.219)}for(let u=-1;u<=1;u++)c(i,u*.292,.615-u*u*.087,.052,.252,.243,.319);c(s,.318,.574,.367,.118,.11,.105)}else if(t===2||t===3){for(let u=-3;u<=3;u++){let h=u*.15;f(u===-2?s:i,[[h*.7,.57,.127],[h,.429,.459-h*h],[h,.187,.514-h*h],[h-.026,.116-Math.abs(u)*.018,.47-h*h]],[.096,.14,.106,.022])}if(t===3)for(let u of l)c(e,u*.567,.526,-.165,.302,.295,.274),c(i,u*.563,.576,-.135,.279,.27,.277),c(s,u*.671,.659,.083,.093,.056,.044,.39*u)}else{let u=t===8?-1:1;for(let h of l){let d=t===7?.06:t===9?.167:.128;f(i,[[.061*h,.608,.123],[.236*h,.491,.448],[.462*h,.207,.338],[.536*h,d,.286]],[.082,.207,.139,.013],1.2)}if((t===5||t===8)&&(f(i,[[-u*.421,.343,.27],[-u*.169,.594,.378],[u*.199,.357,.506],[u*.562,.062,.292],[u*.715,.164,.201]],[.068,.172,.218,.108,.004]),f(s,[[-u*.314,.487,.379],[0,.559,.558],[u*.318,.296,.599],[u*.507,.164,.435]],[.021,.08,.067,.003])),t===5)for(let h of l)f(e,[[h*.37,.324,.027],[h*.517,.052,-.16],[h*.625,-.223,-.268],[h*.791,-.123,-.321]],[.108,.162,.119,.008]),f(i,[[h*.32,.263,-.089],[h*.489,-.085,-.25],[h*.499,-.431,-.297],[h*.673,-.378,-.392]],[.169,.172,.104,.029]);if(t===8&&(f(i,[[-.263,.519,.088],[.103,.718,.125],[.423,.689,.063],[.547,.831,-.052]],[.106,.147,.079,.003]),f(s,[[.012,.53,.407],[.193,.694,.367],[.387,.695,.309],[.542,.788,.213]],[.101,.079,.044,.004])),t===7&&(c(i,0,.678,-.219,.27,.241,.26),c(s,0,.586,-.26,.293,.071,.265)),t===9){for(let h=-1;h<=1;h++)f(h?i:s,[[0,.496,-.226],[.056,.743,-.345],[h*.167,.782,-.626],[h*.281,.259,-.934],[h*.29,-.299,-.867]],[.139,.193,.228,.17,.011]);c(s,0,.703,-.212,.252,.083,.202)}}}var Be="#8ce5eb",V2=["Textile","Vinyl","Polymer","Cornea","Indicator"],Jp=[.86,.64,.58,.19,.48];function Kp(n){let t=new Tr(Uint8Array.from(n.flat()),n.length,1);return t.needsUpdate=!0,t}var H2=Kp(Jp.map(n=>[0,Math.round(n*255),0,255])),G2=Kp(Jp.map((n,t)=>t===4?[32,82,87,255]:[0,0,0,255]));function jp(){return new Le({vertexColors:!0,roughness:1,roughnessMap:H2,emissive:16777215,emissiveMap:G2})}function Ho(n,t){let e=n.attributes.position,i=Array.from(n.index.array),s=Array.from(e.array),r=Array.from(n.attributes.normal.array),o=n.userData.ao;for(let a of[0,e.count-t]){let c=new xi().setFromAttributeAndIndices(e,a,a+1,a+2).getNormal(new z);a||c.negate();let f=s.length/3;for(let l=0;l<t;l++){let u=a+l;s.push(e.getX(u),e.getY(u),e.getZ(u)),r.push(c.x,c.y,c.z),o.push(o[u])}for(let l=1;l<t-1;l++)a?i.push(f,f+l,f+l+1):i.push(f,f+l+1,f+l)}return n.deleteAttribute("uv"),n.setAttribute("position",new zt(s,3)),n.setAttribute("normal",new zt(r,3)),n.setIndex(i),n}function W2(n,t,e,i){let s=[],r=[],o=[],a=[n/2,t/2,e/2],c=(u,h)=>u*3+h;for(let u=0;u<8;u++){for(let d=0;d<3;d++)for(let p=0;p<3;p++){let x=u&1<<p?1:-1;s.push(x*(a[p]-(p===d?0:i))),r.push(p===d?x:0)}let h=[c(u,0),c(u,1),c(u,2)];o.push(...[0,3,5,6].includes(u)?h.reverse():h)}function f(u,h,d,p,x){o.push(...x?[u,d,h,u,p,d]:[u,h,d,u,d,p])}for(let u=0;u<3;u++){let h=(u+1)%3,d=(u+2)%3,p=1<<h,x=1<<d;for(let m of[0,1<<u])f(c(m,u),c(m+p,u),c(m+p+x,u),c(m+x,u),m===0);for(let m of[0,p,x,p+x]){let g=m+(1<<u);f(c(m,h),c(g,h),c(g,d),c(m,d),m===0||m===p+x)}}let l=new oe;return l.setAttribute("position",new zt(s,3)),l.setAttribute("normal",new zt(r,3)),l.setIndex(o),l}function X2(n,t){let e=n.slice(),i=([s,r,o=r,a=0])=>new z(r,s,o+a);for(;e.length>t;){let s=1,r=1/0;for(let o=1;o<e.length-1;o++){let a=new xc(i(e[o-1]),i(e[o+1])),c=i(e[o]),f=a.closestPointToPoint(c,!0,new z).distanceToSquared(c);f<r&&(r=f,s=o)}e.splice(s,1)}return e}function Qp(n,t){let e=[],i=[],s=[],r=[],o=[],a=[],c=[],f={},l,u,h=(_,E=0)=>{l=_,u=E},d=(_,E,C)=>[_,E,C][t],p=_=>Math.max(4,Math.round(_*d(.93,.58,.35))),x=t===2;function m(_,E,C,y=0,b=0,R=0,L=null,k=null,O=1){let v=n.byName[_],T=e.length/3,F=C===Be?4:u;C&&We(E,C,O),L&&E.applyMatrix4(new Xt().makeRotationFromEuler(new pn(...L,"YXZ"))),E.translate(y,b,R),(_==="head"||_.startsWith("Gaze_")||_.startsWith("Brow_")||_==="Smile")&&E.scale(qe,qe,qe);let I=E.attributes;for(let ct=0;ct<I.position.count;ct++){let V=I.position.getY(ct),[B,U,Z]=typeof k=="function"?k(I.position.getX(ct),V):[_,k?.[0],k?k[1](V,I.position.getZ(ct)):0];a.push(n.byName[B].userData.index,Z?n.byName[U].userData.index:0,0,0),c.push(1-Z,Z,0,0),s.push((F+.5)/V2.length,.5)}E.applyMatrix4(v.matrixWorld);let H=o.length;if(E.index)for(let ct of E.index.array)o.push(T+ct);else for(let ct=0;ct<I.position.count;ct++)o.push(T+ct);let nt=f[l]??(f[l]=[]),X=nt.at(-1);X&&X.finish===F&&X.start+X.count===H?X.count+=o.length-H:nt.push({start:H,count:o.length-H,finish:F}),e.push(...I.position.array),i.push(...I.normal.array),r.push(...I.color.array),E.dispose()}let g=(_,E,C,y,b,R,L,k,O,v=12,T=8)=>m(_,mn(R,L,k,p(v),Math.max(3,Math.round(T*d(.94,.62,.39)))),E,C,y,b,O),A=(_,E,C,y=1,b=16,R=null)=>{let L=p(b),k=x?Math.max(2,Math.round(C.length*.65)):t?Math.max(3,Math.round(C.length*.9)):C.length;C.length>k&&(C=X2(C,k)),m(_,Ho(ve(C,L,y),L),E,0,0,0,null,R)},S=(_,E,C,y,b,R,L,k,O,v,T)=>{let F=Math.min(O,Math.min(R,L,k)*.47),I=t===0&&F>.04?Se(R,L,k,F):x||!F||t===1&&F<.03?Se(R,L,k,0):W2(R,L,k,F);m(_,I,E,C,y,b,v,T)},M=(_,E,C,y,b=1,R=9,L=8,k,O)=>{let v=p(R),T=x?0:Math.max(C.length-1,Math.round(L*(t?.55:.94)));if(x&&C.length>3&&l!=="Backpack_Handle"){let F=C.map((I,H)=>H).filter(I=>I===0||I===C.length-1||I%2===C.length%2);C=F.map(I=>C[I]),y=F.map(I=>y[I])}m(_,Ho(Ti(C,y,v,b,T,k),v),E,0,0,0,null,O)};function w(){let _=[[0,4.61,0,.39],[0,3.96,0,.325],[0,3.39,0,.325],[0,3.41,-.487,.38],[0,2.87,0,.35],[0,2.6,0,.31]];for(let C of[-1,1])_.push([C*.18,4.936,.369,.145],[C*.405,4.57,0,.091],[C*.405,2.72,.218,.14],[C*.51,3.81,0,.21],[C*.284,2.35,.014,.25],[C*.284,1.92,0,.215],[C*.284,.8,0,.2],[C*.284,.22,.16,.24]);for(let C=0;C<e.length;C+=3){let y=1;for(let[b,R,L,k]of _){let O=R-e[C+1];if(Math.abs(O)>k+.37)continue;let v=b-e[C],T=L-e[C+2],F=v*i[C]+O*i[C+1]+T*i[C+2];if(F<=0)continue;let I=Math.sqrt(v*v+O*O+T*T);y*=1-.36*Math.min(1,k*k/(I*I))*F/I*Math.max(0,1-(I-k)/.37)}y=Math.max(.6,y);for(let b=0;b<3;b++)r[C+b]*=y}let E=new oe;for(let[C,y,b]of[["position",e,3],["normal",i,3],["color",r,3],["uv",s,2],["skinWeight",c,4]])E.setAttribute(C,new zt(y,b));return E.setAttribute("skinIndex",new br(a,4)),E.setIndex(o),E.userData.modules=f,E}return{lite:x,lod:t,count:p,detail:d,module:h,put:m,ball:g,band:A,patch:S,tuft:M,finish:w}}var{sin:Te,cos:tn,PI:Vr}=Math,{lerp:q2,smoothstep:ns}=qt,Go="head",Fn=(n,t)=>t.map(([e,i,s])=>[n*e,i,s]),zr=["chest",n=>.84*ns(-n/qe,.44,1.09)];function $2(n,t,e,i,s){let r=n.detail(56,32,18),o=n.detail(18,12,8),a=ve(Array.from({length:o},(l,u)=>[u,1]),r),c=a.attributes.position,f=[];for(let l=0;l<c.count;l++){let u=(l%r/r-.5)*2*Vr,h=Math.abs(u),d=Math.floor(l/r),p=.37-.024*ns(h,0,.74)-.363*ns(h,.76,1.223)-.45*ns(h,1.62,2.52),x=Math.max(0,(d-1)/(o-2)),m=q2(Math.asin((p-.044)/.56),1.555,x),g=d===0?.58:tn(m),A=.044+.56*Te(m);c.setXYZ(l,.538*g*Te(u),d===0?.015:A,.545*g*tn(u)-.029);let S=s?ns(A,p-.03,.274+.15*tn(u)):.83,M=new Tt(i).lerp(new Tt(s?e:t),S);f.push(...M.multiplyScalar(.97+.035*Te(73*l)+.034*tn(l*47)).toArray())}a.computeVertexNormals(),Ho(a,r),f.push(...f.slice(0,r*3),...f.slice(-r*3)),a.setAttribute("color",new zt(f,3)),n.put(Go,a)}function tm(n,t,e,i,s,r,o,a){let c=new Tt(e),f=new Tt(s),l=new Tt(i).lerp(f,.14),u=l.clone().lerp(c,.55),h=l.clone().lerp(f,.52),{detail:d,lod:p}=n,x=a&&!p,m=[],g=[];function A(S,M,w,_=1,E=[0,0,1],C=9,y=9,b=null){x&&M.forEach(([R,L,k],O)=>g.push({x:R,y:L,z:k,r:w[O],path:M})),m.push({color:S,path:M,widths:w,depth:_,axis:E,steps:C,segments:y,blend:b})}Y2(n,t,r,o,x,A,{root:c,mid:l,deep:u,bright:h,light:f,base:i,shade:e});for(let{color:S,path:M,widths:w,depth:_,axis:E,steps:C,segments:y,blend:b}of m){let R=x?y*2:d(y-1,5,4),L=x?C*2:d(Math.round(C*.88),Math.round(C*.52),C===1?1:Math.max(2,Math.round(C*.28))),k=Ho(Ti(M,w,R,_,L,E),R),{position:O,normal:v}=k.attributes,T=[],F=new Tt;for(let I=0;I<O.count;I++){let H=I%R/R,nt=Math.floor(I/R),X=nt<=L?nt/L:nt===L+1?0:1,ct=O.getY(I),V=O.getX(I),B=O.getZ(I),U=v.getX(I)*V+v.getZ(I)*(B+.06)+v.getY(I)*Math.max(0,ct),Z=ns(U,.14,.61)*Te(Vr*X)**2,K=p||C===1?1:1+.09*Te(H*6*Vr+X)+.063*tn(H*10*Vr-X),rt=1;if(x)for(let gt of g){let Lt=gt.y-ct;if(Math.abs(Lt)>.32||gt.path===M)continue;let Ct=gt.x-V,Dt=gt.z-B,G=gt.r*gt.r,_t=Ct*Ct+Lt*Lt+Dt*Dt;if(_t>5*G)continue;let tt=Ct*v.getX(I)+Lt*v.getY(I)+Dt*v.getZ(I);rt*=1-.42*ns(tt,-.034,.095)*(1-_t/(5*G))}let lt=.51+.74*ns(U,-.12,.57);F.copy(S).lerp(f,C===1?0:.41*Z).multiplyScalar(K*lt*(.72+.28*Te(Vr*X))*Math.max(.41,rt)),T.push(...F.toArray())}k.setAttribute("color",new zt(T,3)),o&&k.scale(.94,.94,.9),n.put(Go,k,null,0,0,0,null,b)}}function Y2(n,t,e,i,s,r,o){let{root:a,mid:c,deep:f,bright:l,light:u,base:h,shade:d}=o,{lite:p}=n;if(t<=2){if($2(n,h,d,e,t===2),t===1)return;for(let _=-4;_<=4;_++){let E=_*.49,C=Te(E),y=-tn(E);r(_%2?c:f,[[C*.1,.49,y*.13],[C*.29-.07,.545,y*.33],[C*.411+.048,.435,y*.487],[C*.391+.134,.302,y*.497]],[.075,.124,.105,.012],.85,[C,0,y],7,8)}for(let _=0;_<4;_++){let E=.4-_*.174,C=.477+_*.033;r(_===0?l:c,[[.36,C-.115,E-.09],[.236,C+.118,E-.065],[.025,C+.066,E+.048],[-.219,C-.033,E+.049],[-.387,C+.005,E-.03],[-.452,C+.084,E-.112]],[.044,.114,.113,.088,.053,.006],.91,[0,0,1],12,11)}r(c,[[.43,.283,.212],[.367,.507,.259],[.245,.654,.22],[.093,.743,.144]],[.058,.114,.082,.007]);return}let x=t===5||t===13;n.ball(Go,a,0,.006,-.185,.51,.462,.44,null,s?28:12,s?16:8),n.ball(Go,f,0,.312,-.103,.533,.334,.481,null,s?28:12,s?16:8);function m(_){for(let E of ce)r(f,Fn(E,[[.302,.416,.285],[.452,.266,.299],[.504,.061,.197],[_<-.3?.398:.48,_,_<-.3?.336:.174]]),[.108,.14,.077,.009],.85,[E,0,.44],8,8)}function g(_=0,E=!0){for(let C of ce){let y=_*C<0,b=_*C>0?.78:1,R=C*_;r(y?l:c,Fn(C,[[R,.538,.06],[R+.052,.624,.225],[R+.119*b,.566,.374],[R+.236*b,.456,.441],[.373,.31,.405],[.495,.225,.308],[.589,.182,.135]]),[.058,.091,.121,.141,.132,.09,.009],.88,[0,0,1],12,11),E&&r(y?u:l,Fn(C,[[R+.008,.597,.188],[R+.07,.628,.326],[R+.166*b,.527,.466],[.321,.309,.521],[.498,.217,.394],[.646,.305,.223]]),[.022,.046,.075,.096,.064,.008],.68,[0,0,1],12,10)}}if(t===3||t===4||t===11){m(t===11?-.456:-.092);for(let _=-4;_<=4;_++){let E=_<0?-1:1,C=_*.367,y=Te(C),b=-tn(C),R=Math.abs(_)/4,L=t===3?.123:0;r(_%2?c:f,[[L,.52,.26-R*.1],[y*.254+L*.45,.579,-.066+b*.142],[.535*y,.31,b*.481-.133],[.498*y,-.025+.18*R,b*.533-.127],[.253*y,-.469+.429*R*R,b*.341-.103]],[.064,.144,.16,.151,.015],.86,[y,0,b],11,9),_&&(!p||_%2===0)&&t!==11&&r(_%2?f:c,[[y*.24,.556,-.184],[y*.421+E*.084,.369,b*.488-.228],[y*.443+E*.137,.107,b*.504-.261],[y*.356,-.144+.116*R,b*.477-.169],[y*.294,-.443+.244*R,b*.348-.155]],[.054,.124,.139,.118,.012],.72,[y,0,b],9,8)}if(!p)for(let _ of ce)r(c,Fn(_,[[.137,.501,.243],[.338,.411,.326],[.489,.352,.225],[.545,.282,.075],[.557,.21,-.063],[.487,.119,-.261]]),[.078,.136,.13,.137,.108,.009],.85,[_,0,.2],10,8);if(t===4?g():(r(c,[[.14,.406,.198],[.053,.611,.307],[-.131,.604,.368],[-.336,.442,.373],[-.57,.351,.206],[-.625,.416,.094]],[.071,.152,.151,.139,.077,.008],.97,[0,0,1],13,11),r(l,[[.113,.527,.024],[.093,.636,.235],[.044,.567,.424],[-.068,.53,.534],[-.244,.31,.49],[-.467,.284,.391],[-.571,.366,.254]],[.036,.076,.089,.116,.124,.087,.007],.86,[0,0,1],13,12),r(u,[[.03,.568,.481],[-.135,.347,.619],[-.32,.24,.553],[-.492,.309,.443]],[.009,.059,.057,.006],.62,[0,0,1],10,8),r(c,[[.078,.561,.156],[.22,.553,.317],[.313,.471,.381],[.444,.366,.322],[.534,.185,.223],[.553,.095,.142]],[.058,.092,.115,.125,.084,.009],.83,[0,0,1],11,10)),t===11){let _=i?.72:1;n.ball(Go,"#ffbb52",0,.661*_,-.425*_,.254,.143,.184,[.7,0,0],16,10);for(let E=-2;E<=2;E++){if(p&&Math.abs(E)===2)continue;let C=E*.11,y=.91-.022*E*E,b=[[0,.572,-.371],[C*.46,y-.079,-.574],[C*.94,y,-.79],[C+.034,.589,-1.008],[C*.91-.038,.228+.058*E,-1.109+.027*E*E],[C*1.1,-.121+.041*E*E+.04*E,-1.054+.039*E*E],[C*1.32+.064,-.409+.049*E*E+.031*E,-.847+.02*E*E]];r(E===-1?l:E%2?f:c,b.map(([R,L,k])=>[R,_*L,_*k]),[.084,.119,.133,.139,.137,.088,.011],.89,[0,0,-1],15,9)}}return}if(x){let _=t===13,E=_?1.18:1;for(let C=0;C<3;C++){let y=(p?[4,6,6]:[7,9,8])[C];for(let b=0;b<y;b++){let R=(b-(y-1)*.5)*(p?[.75,.725,.83]:[.42,.485,.605])[C],L=b%3===0?-1:1,k=[-.244,.028,.281][C]+.086*Te(4*b+C)+.057*Math.abs(R),O=[.483,.557,.515][C]*E+.037*tn(b*5+C),v=(I,H,nt)=>[nt*Te(R+I*L),H+k,-.109-nt*tn(R+I*L)],T=[v(-.335,.165,O*.695),v(-.183,.108,O*.942),v(-.078,-.023,O*1.086),v(.166,-.084,O*1.122),v(.339,_?.016:.043,O*1.117),v(.345,.146,O*1.079)],F=(_?.18:.138)*(C===0?.84:1);r(b%3?c:f,T,[.074,F*.94,F,F*.84,F*.48,_?.026:.009],1,[Te(R),0,-tn(R)],9,8)}}for(let C=0;C<3;C++){let y=.181-C*.234,b=(_?.692:.62)-.038*C;r(C%2?f:c,Fn(C%2?-1:1,[[.337,b-.175,y],[.148,b+.028,y+.052],[-.065,b+.018,y],[-.253,b-.036,y],[-.371,b+.085,y-.026]]),[.069,.174,.181,.132,.009],1,[0,0,1],9,8)}for(let C of ce)r(c,Fn(C,[[.21,.459,.184],[.372,.474,.316],[.543,.278,.302],[.612,.228,.234],[.699,.317,.143]]),[.075,.145,.127,.081,.007],.85,[0,0,1],9,8);r(l,[[.328,.397,.219],[.231,.579,.339],[.051,.585,.436],[-.128,.357,.516],[-.352,.335,.449],[-.51,.482,.342]],[.061,.127,.133,.147,.109,.009],.91,[0,0,1],12,10),p||r(u,[[.09,.545,.494],[-.089,.339,.623],[-.26,.263,.562],[-.397,.391,.484]],[.026,.096,.072,.005],.81,[0,0,1],9,8);return}if(t===6||t===14){let _=t===14,E=(y,b,R=0)=>{let L=_?.071:.065,k=y.map((I,H)=>H===0?.049:H===y.length-1?.019:L);if(r(b,y,k,1,[0,0,1],_?11:9,8,_?zr:null),!R)return;let O=new qn(y.map(I=>new z(...I))),v=O.getPoint(R),T=O.getTangent(R),F=[-.052,.052].map(I=>v.clone().addScaledVector(T,I).toArray());r(new Tt(R>.8?"#ffe5bd":"#ffbf5e"),F,[.083,.083],1,[0,0,1],1,10,zr)},C=p?5:_?10:14;for(let y=0;y<C;y++){let b=(y/(C-1)-.5)*3.29,R=Te(b),L=-tn(b),k=.08*Te(7.1*y),O=.543+.034*tn(4.3*y),v=[[R*.272,.412,L*.27],[R*.46,.249,L*.48-.106],[R*O,.014,L*O-.131],[R*(O-.024),-.245+k,L*.527-.156],[R*.483,-.48+k+.194*R*R,L*.523-.147]];_&&v.splice(4,1,[R*.617,-.569,L*.564-.158],[R*.723,-.945+k,L*.558-.249]),E(v,y%2?f:c,_&&y%4===2?.763:0)}for(let y=-5;y<=5;y++){let b=y*(_?.335:.406),R=Te(b),L=-tn(b),k=Math.abs(y)/5;if(p&&_&&Math.abs(y)===4)continue;let O=.047*Te(y*1.95),v=[[R*.043,.574,.046],[R*.25-.05,.645+O,L*.297],[R*.478,.473+O,L*.49-.097],[R*.61,.238+O,L*.604-.126],[R*.627,-.09+O+.256*k,L*.625-.156]];_&&v.push([R*.601,-.19,L*.622-.167],[R*.68,-.54,L*.604-.195],[R*.757,-.939+O,L*.58-.282]),E(v,y%3?c:l,_&&y%3===0?.714+.046*y:_&&y===-4?.21:0)}for(let y of ce)if(_)E(Fn(y,[[.005,.526,.272],[.125,.588,.314],[.324,.453,.36],[.464,.212,.317],[.457,-.094,.274],[.44,-.531,.297],[.482,-.976,.487]]),y<0?l:c,y<0?.816:.763),E(Fn(y,[[.031,.56,.231],[.217,.566,.284],[.418,.41,.278],[.511,.24,.154],[.564,.147,-.082],[.607,-.157,-.335],[.644,-.586,-.295],[.767,-.982,-.219]]),c,y<0?.305:.84);else for(let b=0;b<3;b++)E(Fn(y,[[.025,.539,.116],[.054+b*.067,.642,.283-b*.092],[.156+b*.119,.543,.464-b*.071],[.246+b*.119,.377,.539-b*.119],[.217+b*.136,.224-b*.113+.036*y,.539-b*.122]]),b===0&&y<0?u:b===1?f:c);return}let A=t===7||t===8,S=t===10,M=t===12,w=p?4:M?5:6;for(let _=-w;_<=w;_++){let E=_/w*1.526,C=Te(E),y=-tn(E),b=Math.abs(_/w),R=.026*tn(_*2.21),L=p?.216:M?.18:.16,k=[[C*.022,.567,.132],[C*.269,.563+R*.56,y*.336+.03*b],[C*.485,.324,y*.503+.105*b-.056*(1-b)],[C*.545,.014,y*.53-.124]],O=[.074,L*.86,L,L];if(A)k.push([C*.609,-.24,y*.543-.18],[C*.57,-.422+R,y*.47-.154],[C*.357,-.483+.152*b*b,y*.309-.14]),O.push(L,.117,.018);else if(M)for(let v=0;v<=8;v++){let T=v*Vr/2+_*.57,F=.59+.036*tn(T)+.08*v/8,I=.129*Te(T);k.push([F*C+I*y,-.134-v*.117+R,y*F-I*C-.169-.087*v/8]),O.push(v===8?.012:v===7?.076:L*.84)}else{let v=S?1.13:.865;k.push([C*.537+.043*Te(_),-.296,y*.529-.157],[C*.581-.055*Te(_),-.576,y*.562-.167],[C*.599,-v+.102,y*.546-.246],[C*(S?.569:.526)+.052*Te(_*4),-v+R,y*.517-.207]),O.push(L,L*.96,.115,S?.068:.009)}r(_%3?c:f,k,O,.77,[C,0,y],M?16:13,M?8:9,A?null:zr)}if(t===7||S){for(let _=-3;_<=3;_++){let E=_*.112,C=S?.052+.047*Math.abs(_)+.049*Te(_*2):.235-.018*Math.abs(_);r(_%3===-1?l:c,[[E*.17,.543,.127],[E*.59,.576,.354],[E*.91,.411,.496-E*E],[E,.26,.528-E*E],[E+(S?.068:.003),C,.521-E*E]],[.037,.092,.094,.084,S?.009:.069],.72,[0,0,1],10,9)}for(let _ of ce)r(c,Fn(_,[[.044,.572,.128],[.263,.558,.235],[.396,.416,.284],[.46,.188,.259],[.455,-.182,.237],[.452,S?-.497:-.362,.255],[S?.391:.368,S?-.797:-.476,.392]]),[.059,.12,.138,.085,.062,.056,.007],.82,[_,0,.47],12,9,zr)}else{g(t===8?.087:t===12?.06:0,t!==8);for(let _ of ce)if(M)for(let E=0;E<(p?1:2);E++)r(E?c:l,Fn(_,[[.112,.51,.229],[.391,.392,.292],[.526,.114,.224],[.612,.069,-.026],[.608,-.168,-.114],[.772,-.318,.078],[.716,-.482,.195],[.532,-.611,.273],[.523,-.73,.392],[.674,-.848,.442],[.671,-.976,.434],[.565,-1.016,.398],[.539,-.963,.388]].map(([y,b,R],L)=>[y+E*.123,b+.06*E+.029*_*Te(L),R-E*.276])),[.062,.129,.094,.09,.084,.104,.106,.104,.091,.073,.055,.029,.006],.94,[_,0,.62],21,8,zr);else{let E=[[.082,.566,.151],[.333,.421,.281],[.511,.164,.211],[.602,.018,-.077],[.662,-.193,-.106],[.588,-.415,-.052],[.427,-.449,.053]];A||E.splice(4,3,[.574,-.207,-.019],[.532,-.495,.039],[.507,-.74,.238],[.304,-.819,.354]),r(l,Fn(_,E),A?[.06,.114,.099,.092,.084,.069,.006]:[.068,.11,.101,.087,.122,.132,.101,.007],.84,[_,0,.59],14,10,zr)}}}var em="#f1e5d7",nm="#51465d",im="#bbb0bc";function sm(n,[t,e,i],s,r,o,a,c){let{module:f,ball:l,band:u,tuft:h,patch:d,put:p}=n,x="head";if(f(o?"Hair_"+o:"Hair_Explorer_Purple_01",1),o>=Vo?tm(n,o-Vo+1,t,e,i,a,r(0),c):(l(x,t,0,.042,-.204,.581,.532,.486,null,22,14),l(x,e,0,.312,-.112,.598,.384,.565,null,20,12),o&&Zp(n,o,t,e,i,r(0))),!o){let m=(S,M,w,_=1)=>h(x,S,M,w,_,11,10),g="#795391",A=e==="#6e4a85"?g:e;for(let S=-2;S<=2;S++){let M=S*.55,w=Math.sin(M),_=-Math.cos(M),E=.042*S*S;m(S%2?e:t,[[w*.33,.412,_*.36-.16],[w*.5,.228,_*.5-.138],[w*.536-.054,.002+E*.45,_*.553-.104],[w*.48-.035,-.26+E,_*.489-.119],[w*.44,-.315+E,_*.425-.139]],[.078,.182,.183,.112,.027],1.06)}for(let S=-2;S<=2;S++){let M=S*.595,w=Math.sin(M),_=-Math.cos(M);m(S===-1||S===2?A:e,[[-.16+w*.221,.582,_*.208-.119],[w*.344-.099,.499,_*.403-.16],[w*.544+.018,.331,_*.548-.136],[w*.6+.069,.216,_*.57-.131],[w*.637+.108,.144+S*.058,_*.53-.12]],[.076,.181,.202,.141,.035],1.07)}for(let S of ce)m(t,[[S*.315,.381,.192],[S*.467,.221,.237],[S*.497,.04,.192],[S*.462,-.088,.164]],[.063,.118,.087,.019],1.18),m(e,[[.297*S,.482,.146],[.48*S,.394,.185],[.585*S,.197,.102],[.701*S,.126,.004],[.765*S,.18,-.071]],[.091,.175,.147,.085,.023],1.14);m(e,[[.435,.255,.225],[.409,.561,.206],[.19,.675,.19],[-.047,.786,.205],[-.103,.899,.176]],[.079,.137,.142,.1,.048],1.47),m(A,[[-.432,.383,-.21],[-.228,.551,-.389],[.095,.61,-.326],[.308,.642,-.276],[.388,.701,-.221]],[.09,.18,.17,.129,.032],1.26),m(e,[[.247,.452,.273],[.001,.569,.264],[-.32,.496,.246],[-.541,.563,.173],[-.578,.689,.095]],[.063,.211,.202,.112,.027],1.24),m(t,[[.327,.465,.282],[.003,.363,.38],[-.259,.287,.361],[-.474,.119,.22],[-.652,.079,.153]],[.073,.158,.145,.1,.024]),m(e,[[.398,.238,.332],[.306,.528,.424],[.037,.51,.473],[-.301,.432,.448],[-.502,.49,.321],[-.539,.628,.249]],[.04,.156,.177,.159,.109,.024],1.07),m(i,[[.348,.39,.375],[.246,.549,.506],[.012,.423,.592],[-.197,.298,.559],[-.361,.302,.467],[-.451,.38,.408]],[.034,.088,.114,.096,.063,.018])}if(f("Ear_Communicator",2),d(x,im,-.599,-.126,.065,.111,.121,.274,.052,[0,.32,0]),d(x,Be,-.648,-.122,.082,.034,.048,.172,.016,[0,.32,0]),d(x,Be,-.534,.042,.112,.061,.052,.184,.023,[.236,-.26,0]),r(0)){f("helmet"),u(x,em,[[-.562,.44,.514],[-.526,.67,.72],[-.4,.721,.756],[-.381,.61,.62]],1,24),d(x,nm,0,-.464,.729,.39,.159,.081,.03),d(x,Be,0,-.446,.771,.27,.052,.022,.009);for(let m of ce)l(x,s,.741*m,.024,0,.144,.302,.284),l(x,nm,.82*m,.027,0,.114,.243,.245),l(x,em,.87*m,.028,0,.098,.184,.183)}if(r(1)&&(f("overhead"),p(x,new ke(.436,.03,5,22),s,0,1.144,0,[1.57,0,.16]),d(x,Be,0,1.144,.443,.119,.119,.048,.019,[0,0,.785])),r(2)){f("visor"),h(x,Be,[[-.526,.096,.187],[-.389,.099,.473],[0,.106,.574],[.389,.099,.473],[.526,.096,.187]],[.026,.016,.019,.016,.026]);for(let m of ce)d(x,im,m*.512,.047,.219,.091,.153,.223,.041,[.08,.184*m,0])}}var qo="#f1e5d7",vn="#51465d",om="#41364c",Xo="#b9aabb",Wo="#9a8d9d",Tn=qt.smoothstep;function rm(n,t,e){let i=n.detail(22,14,8),s=e.length,r=[],o=[];for(let l=0;l<=i;l++)for(let u=0;u<s;u++){let[h,d,p,x,m=0]=e[u],g=x+l/i*(Math.PI*2-2*x);if(r.push(d*Math.sin(g),h,p*Math.cos(g)+m),l<i){let A=l*s+u,S=l*s+(u+1)%s;o.push(A,A+s,S,S,A+s,S+s)}}let a=i*s,c=e.map(([l,u,h,d,p=0])=>new Ot(h*Math.cos(d)+p+.33*u*Math.sin(d),l));for(let[l,u,h]of cc.triangulateShape(c,[]))for(let d of[l,u,h,a+l,a+h,a+u])o.push(r.length/3),r.push(...r.slice(d*3,d*3+3));let f=new oe;f.setAttribute("position",new zt(r,3)),f.setIndex(o),f.computeVertexNormals(),n.put("chest",f,t)}function am(n,t,[e,i,s,r],o,a){let{module:c,band:f,patch:l,tuft:u,lite:h}=n,d="chest";if(c("Body_Base",1),f("Neck",t,[[-.18,.165],[-.042,.135],[.18,.13],[.268,.151]],1,14,["head",p=>Tn(p,.12,.268)]),c("InnerSuit"),f(d,om,[[-.091,.413,.252],[.193,.417,.263],[.582,.423,.278],[.898,.449,.267],[1.057,.33,.219],[1.138,.186,.175]],.86,18),f(d,vn,[[1,.22,.19],[1.16,.213,.197],[1.224,.208,.193],[1.243,.178,.162]],.9),l(d,Be,0,.826,.276,.052,.157,.029,.014),o(4)){c("OuterJacket"),rm(n,e,[[.122,.439,.308,.37],[.15,.504,.355,.335],[.255,.506,.355,.34],[.519,.474,.342,.33],[.85,.519,.358,.366],[.991,.556,.321,.521],[1.073,.478,.279,.661],[1.114,.339,.258,.783],[1.06,.291,.21,.688],[.861,.406,.272,.43],[.212,.403,.258,.395]]);for(let p of ce)u(d,qo,[[.175*p,.147,.31],[.17*p,.268,.332],[.155*p,.593,.322],[.207*p,.87,.333],[.297*p,1.041,.213]],[.026,.036,.032,.031,.022],.88,7,9),h||l(d,qo,.267*p,.184,.296,.216,.058,.049,.022,[0,.41*p,0])}o(3)&&(c("Jacket_Collar"),rm(n,s,[[.81,.273,.354,.598],[.957,.355,.385,.572],[1.102,.399,.388,.589,-.014],[1.237,.441,.386,.678,-.033],[1.277,.414,.354,.696,-.035],[1.272,.359,.285,.71,-.032],[1.205,.341,.242,.68,-.032],[.844,.214,.289,.641]])),o(4)&&a&&Z2(n,r)}function Z2(n,t){let{module:e,patch:i,tuft:s,band:r,lite:o}=n,a="chest";e("Backpack_Straps");for(let c of ce)s(a,vn,[[.424*c,.23,-.329],[.463*c,.293,.013],[.368*c,.374,.264],[.361*c,.693,.281],[.413*c,.982,.212],[.411*c,1.081,.092],[.421*c,1.09,-.118],[.409*c,.969,-.341]],[.068,.067,.067,.071,.077,.077,.08,.074],.52,9,17,[0,0,1]),i(a,Xo,.395*c,.852,.285,.169,.166,.076,.028,[.17,c*.568,0]),i(a,om,.414*c,.847,.318,.111,.088,.025,.011,[.17,c*.568,0]),o||i(a,Wo,.423*c,.85,.33,.098,.02,.012,.005,[.17,c*.568,0]);e("Backpack_Body",2),i(a,vn,0,.545,-.433,.93,1.103,.444,.129),i(a,"#74627e",0,.557,-.57,.806,1.048,.343,.115),i(a,Wo,0,.34,-.725,.376,.403,.086,.039),i(a,qo,0,.907,-.593,.772,.364,.305,.091),i(a,"#776986",0,.873,-.709,.664,.239,.143,.068),s(a,Be,[[-.2,.849,-.784],[-.158,.889,-.784],[-.063,.92,-.784],[.064,.92,-.784],[.158,.889,-.784],[.2,.849,-.784]],[.01,.02,.022,.022,.02,.01],1,7,10),e("Backpack_Handle",2),s(a,t,[[-.2,1.02,-.496],[-.19,1.153,-.496],[-.119,1.177,-.496],[.121,1.177,-.496],[.19,1.153,-.496],[.2,1.02,-.496]],[.035,.036,.039,.039,.036,.035],1,8,12),o||i(a,vn,0,1.177,-.496,.24,.085,.091,.034),e("Backpack_Flap",2),r(a,"#e5d5c7",[[.386,.23,.052,-.736],[.422,.297,.067,-.737],[.5,.362,.077,-.737],[.742,.37,.073,-.737],[.777,.333,.051,-.737]],.42,16),i(a,t,0,.411,-.832,.223,.194,.08,.03),i(a,"#a56d38",0,.402,-.876,.128,.045,.017,.008);for(let c of ce){let f=c*.497;e("Backpack_Side_"+$e(c),2),i(a,Xo,f,.829,-.477,.229,.467,.327,.086),i(a,qo,c*.563,.92,-.477,.136,.261,.324,.061),i(a,Wo,c*.609,.761,-.478,.039,.249,.099,.019),i(a,Be,c*.631,.7,-.478,.024,.103,.062,.011),i(a,t,c*.636,.885,-.478,.083,.178,.148,.036),e("Backpack_Canister_"+$e(c),2);let l=(u,h)=>r(a,u,h.map(([d,p])=>[d,p,p,-.514,1,f]),1,14);l(vn,[[.009,.091],[.038,.141],[.097,.157],[.408,.155],[.47,.147],[.495,.118]]),l(Xo,[[.11,.153],[.139,.167],[.291,.168],[.312,.16]]),l(Be,[[.314,.163],[.346,.163]]),l(Wo,[[.449,.16],[.481,.156],[.529,.134],[.55,.088]]),o||i(a,vn,f,.246,-.675,.064,.126,.028,.013)}}function cm(n,t){let{module:e,band:i,tuft:s,patch:r}=n,o="hip";e("Utility_Belt"),i(o,vn,[[.196,.442,.269],[.423,.41,.26],[.509,.384,.253]],.8,16,["chest",c=>Tn(c,.194,.503)]),i(o,"#493d50",[[.061,.457,.283],[.08,.495,.31],[.217,.482,.306],[.239,.444,.287]],.72),e("Belt_Buckle",2),r(o,Xo,0,.148,.326,.292,.184,.085,.039),r(o,Be,0,.15,.372,.173,.057,.026,.012),e("Hip_Satchel",2),s("BeltMount_R",t,[[-.206,.144,.287],[-.235,-.044,.318],[-.314,-.187,.309],[-.452,-.276,.283]],[.046,.058,.052,.036],.4,8,9);let a=[-.118,-.574,-.137];for(let c of[-.474,-.323])r(o,vn,c,.023,.26,.084,.365,.116,.032,a);r("BeltMount_R",vn,-.453,-.221,.298,.428,.526,.218,.09,a),r("BeltMount_R","#806990",-.498,-.222,.373,.403,.451,.151,.062,a),r("BeltMount_R",Xo,-.514,-.083,.425,.414,.214,.1,.049,a),r("BeltMount_R",t,-.562,-.26,.485,.106,.362,.064,.029,a),r("BeltMount_R",t,-.572,-.186,.517,.151,.143,.06,.023,a),r("BeltMount_R","#ac7039",-.591,-.19,.544,.083,.039,.016,.007,a),e("Sample_Cartridge_Holder",2),r("BeltMount_L",vn,.447,-.016,.21,.268,.394,.173,.049,[0,.673,0]);for(let c=0;c<2;c++){e("Sample_Cartridge_0"+(c+1),2);let f=(l,u)=>i("BeltMount_L",l,u.map(([h,d])=>[h,d,d,.365-c*.095,1,.433+c*.121]),1,12);f("#78cedf",[[-.307,.049],[-.265,.062],[.119,.061]]),f(Wo,[[.026,.071],[.134,.071],[.155,.055]]),f(vn,[[-.341,.052],[-.334,.07],[-.247,.071]]),f(vn,[[-.083,.073],[.016,.073]]),n.lite||r("BeltMount_L",Be,.456+c*.121,-.163,.42-c*.095,.019,.143,.014,.006,[0,.51,0])}}function lm(n,t,[e,i,,s],r){let{module:o,band:a,ball:c,patch:f,tuft:l,lite:u}=n;for(let h of ce){let d="arm"+h,p="elbow"+h,x="hand"+h,m=$e(h);o("Jacket_Sleeve_"+m),a(d,e,[[-1.023,.135,.138],[-.986,.204,.19],[-.927,.246,.248],[-.805,.238,.242],[-.681,.216,.221],[-.597,.208,.216],[-.468,.212,.22],[-.25,.202,.214],[-.113,.18,.187],[.064,.123,.148]],1,16,[p,M=>Tn(-M,.447,.818)]),a(d,i,[[-.381,.208,.222],[-.343,.218,.229],[-.113,.226,.235],[.016,.211,.221],[.112,.167,.184],[.157,.113,.127],[.175,.041,.06]],1,16),c(d,"#ea9973",.214*h,-.189,.008,.026,.091,.091);let g=new ke(.134,.012,n.detail(4,3,3),n.detail(12,8,6));g.rotateX(Math.PI/2).scale(.36,1,1),n.put(d,g,s,.21*h,-.19,.008,[.23,0,0]),a(p,s,[[-.493,.155],[-.475,.172],[-.359,.179],[-.329,.15]],1,16),a(p,vn,[[-.609,.112],[-.569,.138],[-.484,.143]],1,12,[x,M=>Tn(-M,.48,.606)]),h<0&&r(10)&&f(p,i,-.131,-.53,0,.028,.071,.148,.014);let A=r(9)?"#503c5b":t;o((r(9)?"Glove_":"Hand_")+m,1),a(x,A,[[-.213,.062,.117],[-.176,.091,.146],[-.114,.101,.143],[-.023,.096,.123],[.024,.076,.106]],.83,12),r(9)&&f(x,i,h*.094,-.094,0,.034,.113,.161,.016);let S="Thumb_"+m;l(S,A,[[.02*h,.02,-.016],[0,-.026,.02],[-.04*h,-.078,.052],[-.061*h,-.147,.06],[-.068*h,-.177,.05]],[.025,.054,.05,.043,.015],.95,9,8,[1,0,0],[S+"_Tip",M=>Tn(-M,.049,.118)]);for(let M=0;M<4;M++){let w=zs[M]+"_"+m,_=Vu(M),E=(.046-M*.007)*h;l(w,A,[[0,.021,0],[0,-.024,0],[-.006*h,-.5*_,0],[-E*.69,-_*.88,-zu(M)*.03],[-E,-_,0]],[.032,.039,.037,.032,.014],1.22,u?10:8,6,[1,0,0],[w+"_Tip",C=>Tn(-C,.28*_,.76*_)])}}}function J2(n,t){let e=n.detail(16,12,8),i=e*3/4,s=[],r=[],o=new Map;function a(l,u,h){let d=Math.abs(l)<1e-6,p=u+":"+h.toFixed(5);if(d&&o.has(p))return o.get(p);let x=s.length/3;return s.push(d?0:l,u,h),d&&o.set(p,x),x}let c=a(0,.153,0);for(let l of ce){let u=function(p,x,m){l>0?r.push(p,x,m):r.push(p,m,x)},h=function(p,x,m){for(let g=0;g<m;g++){let A=(g+1)%e;u(p[g],p[A],x[g]),u(x[g],p[A],x[A])}},d;for(let[p,x,m]of[[-1.109,.166,.161],[-.991,.206,.216],[-.842,.219,.227],[-.553,.249,.25],[-.318,.268,.267]]){let g=Array.from({length:e},(A,S)=>{let M=S/e*Math.PI*2-Math.PI/4;return a(l*(.284+x*Math.sin(M)),p,m*Math.cos(M))});if(d)h(d,g,e);else for(let A=1;A<e-1;A++)u(g[0],g[A+1],g[A]);d=g}for(let[p,x,m]of[[-.178,.542,.265],[-.078,.543,.272],[.065,.516,.284],[.153,.458,.267]]){let g=p===-.178,A=[];for(let S=0;S<=i;S++){let M=S/i*Math.PI,w=Math.sign(Math.cos(M))*Math.abs(Math.cos(M))**.69;A.push(a(l*x*Math.sin(M),p,w*m*(g?1-.23*Math.abs(w)**14:1)))}if(g)for(let S=1;S<e-i;S++){let M=S/(e-i);A.push(a(0,p-.086*Math.sin(M*Math.PI),m*.77*(2*M-1)))}h(d,A,g?e:i),d=A}for(let p=0;p<i;p++)u(c,d[p],d[p+1])}let f=new oe;f.setAttribute("position",new zt(s,3)),f.setIndex(r),f.computeVertexNormals(),n.put("hip",f,t,0,0,0,null,(l,u)=>{let h=Math.sign(l)||1;return u<-.8?["thigh"+h,"shin"+h,Tn(-u,.894,1.186)]:["hip","thigh"+h,Tn(-u,.018,.311)*Math.max(Tn(-u,.264,.318),Tn(Math.abs(l),0,.149))]})}function hm(n,[,t,,e],i,s){let{module:r,band:o,patch:a,ball:c}=n;r("Cargo_Pants"),J2(n,s);for(let f of ce){let l="thigh"+f,u="shin"+f,h=$e(f);r("Cargo_Pants"),o(u,s,[[-.71,.143],[-.665,.158],[-.63,.186],[-.578,.238],[-.485,.277],[-.402,.273],[-.181,.229],[-.078,.213],[.014,.184],[.086,.14]],.87,16,[l,d=>Tn(d,-.12,.113)]),o(u,"#625071",[[-.89,.152],[-.684,.177],[-.607,.17]],.94,12),i(7)&&(r("Cargo_Pocket_"+h),a(l,s,f*.226,-.666,.008,.157,.349,.32,.063,[0,.184*f,0]),a(l,t,f*.274,-.563,.018,.091,.142,.329,.044,[0,.184*f,0]),r("KneePad_"+h,2),o(u,"#493d50",[[-.102,.23,.235],[-.084,.239,.246],[.048,.242,.247],[.065,.231,.237]],.89,n.lite?22:14),c(u,e,0,-.004,.209,.169,.239,.074,null,14,10),c(u,"#e5d5c7",0,-.003,.246,.162,.231,.096,null,16,12)),K2(n,f,i(8),t,e)}}function K2(n,t,e,i,s){let{module:r,band:o,patch:a,lite:c}=n,f=$e(t),l="foot"+t,u="shin"+t,h=e?qo:i,d=e?"#e97d5a":vn,p=[u,m=>Tn(m,.009,.267)],x=["Toe_"+f,(m,g)=>Tn(g,.211,.407)];r("Boot_"+f,2),o(l,i,[[-.103,.173,.203],[.033,.188,.19],[.194,.207,.214],[.448,.208,.209],[.52,.176,.183]],.86,16,p),o(l,h,[[.322,.211,.212],[.372,.226,.229],[.486,.238,.241],[.531,.224,.227],[.547,.173,.176]],.86,16,p),o(l,h,[[-.188,.241,.461,.166],[-.128,.261,.474,.169],[-.049,.254,.461,.168],[.018,.239,.432,.162],[.062,.219,.381,.141],[.094,.196,.282,.079],[.111,.181,.231,.039]],.79,20,x),e&&(a(l,i,0,.298,.188,.208,.443,.114,.052,[.103,0,0],p),o(l,i,[[.204,.213,.222],[.218,.232,.239],[.322,.235,.245],[.34,.222,.23]],.8,16,p),a(l,s,0,.275,.203,.394,.146,.126,.043,null,p),a(l,s,t*.222,.273,.093,.071,.163,.194,.032,null,p),a(l,s,0,.091,.337,.36,.105,.144,.035,[.416,0,0],x),a(l,Be,t*(c?.213:.249),-.043,-.008,.03,.044,.18,.014,[.028,.212*t,0]),c||a(l,i,0,-.071,-.289,.194,.152,.072,.031)),r("Outsole_"+f),o(l,d,[[-.257,.261,.472,.165],[-.221,.272,.485,.165],[-.163,.267,.484,.165],[-.137,.257,.473,.165]],.72,20,x);for(let[m,g,A]of[[-.184,.409,.203],[.044,.502,.19],[.274,.514,.194],[.501,.426,.189]])a(l,d,0,-.26,m,g,.084,A,.021,null,x)}var ss=[["#e9d9ca","#9376ac","#e47c5a","#f2b744"],["#58c5db","#33749b","#abedea","#ff916c"],["#9c83e7","#635290","#d8c0ff","#ffd97e"],["#f6bc4e","#cc7138","#ffe199","#6cdbdf"]],rs=["#edaf90","#b97453","#754337","#ffd2ac"],$o=[["#523461","#6e4a85","#9f70c1"],["#222741","#353958","#534c77"],["#b16836","#f69649","#ffd073"]],j2="#51465d",um="#78618d";function Q2(n,t){let e=n.bones,i=[],s=(r,o,a,c,f,l,u)=>{let h=new Yt(o,new Le({color:a,transparent:!0,opacity:u,roughness:.29,depthWrite:!1}));return h.position.set(c,f,l),r===e.head&&(h.scale.setScalar(qe),h.position.multiplyScalar(qe)),r.add(h),i.push(h),h};if(t(0)&&s(e.head,mn(.937,1.014,.911,22,16),"#b4eefe",0,.111,-.014,.235),t(2)&&s(e.head,mn(.561,.167,.254,18,8),"#45e0ff",0,-.039,.331,.345),t(11)){let r=s(e.root,new ke(1.32,.022,5,46),"#ffe5a7",0,.155,0,.94);r.rotation.x=1.57;for(let o=0;o<5;o++)s(r,new on(.101),Be,1.32*Math.sin(o*1.2566),1.32*Math.cos(o*1.2566),0,.98);n.aura=r}return()=>i.forEach(r=>{r.geometry.dispose(),r.material.dispose()})}function tM(n){n.module("tablet");let t=(e,i,s,r,o,a,c)=>n.patch("chest",e,0,.405+o*Math.cos(.65)-a*Math.sin(.65),.921+o*Math.sin(.65)+a*Math.cos(.65),i,s,r,c,[.65,0,0]);t("#6c567b",1.215,.797,.129,0,0,.057),t("#efdfce",1.189,.763,.082,0,.039,.039),t("#615077",1.14,.713,.02,0,-.064,.009),t("#83cbda",1.048,.612,.014,0,-.077,.005),t("#ae8bb1",.264,.23,.019,0,.084,.009),t(Be,.17,.055,.021,0,.098,.005)}var Hr=new Map;function Xu({suit:n=0,skin:t=0,hairId:e=0,haircut:i=0,faceId:s=0,lite:r=!1,lod:o=r?2:0,gear:a=Fc,holding:c=!1,backpack:f=!0,studio:l=!1}={}){let u=_=>a.includes(_),h=l&&o===0&&i>=Vo,d=Bp(),p=[n,t,e,i,s,o,c,f,h,...a].join(".");if(!Hr.has(p)){let _=Qp(d,o);$p(_,rs[t],s),sm(_,$o[e],ss[n][3],u,i,rs[t],h);let E=u(4)?ss[n]:[um,j2,ss[n][2],ss[n][3]];if(am(_,rs[t],E,u,f),cm(_,E[3]),lm(_,rs[t],E,u),hm(_,E,u,[um,"#316784","#695494","#a8583d"][n]),c?tM(_):zp(_,u),Hr.set(p,_.finish()),Hr.size>12){for(let[C,y]of Hr)if(!y.userData.users&&C!==p){y.dispose(),Hr.delete(C);break}}}let x=Hr.get(p);x.userData.users=(x.userData.users||0)+1;let m=jp(),g=new tc(x,m);g.add(d.root);let A=new ec(d.bones);g.bind(A),g.frustumCulled=!1,g.castShadow=!0;let S=new Ae;S.add(g);let M={mode:ks({gear:a}),group:S,mesh:g,bones:d.byName,triangles:x.index.count/3,expression(_){let E=_==="blink"||_==="down";for(let C of ce){let y=$e(C),b=d.byName["Gaze_"+y];b.scale.y=E?.05:1;let R=d.byName["Brow_"+y];R.rotation.z=C*(_==="focus"?.32:_==="down"?-.22:0)}d.byName.Smile.rotation.z=_==="down"?Math.PI:0},dispose(){M.trace?.material.dispose(),M.reader?.dispose(),M.camp?.removeFromParent(),S.removeFromParent(),x.userData.users--,w(),A.dispose(),m.dispose()}},w=Q2(M,u);return zc(M,"idle",0,1),M}var Pi=qt.lerp,is=Math.sin;function eM(n,t,e,i){let s=(f,l)=>qt.smoothstep(n,f,l),r=s(0,.39)-s(.68,1),o=s(.14,.52)-s(.57,.87),a=s(.46,.58)-s(.84,1),c=.91*r+.3*o;return e.hip.position.y=Pi(e.hip.position.y,Ri-.002-1.36*r-.28*o,i),e.hip.position.z=Pi(e.hip.position.z,-.31*r+.13*o,i),t("hip"),t("chest",c,.19*r,.16*o),t("head",-.44*r,-.23*r,-.1*o),t("arm-1",-.98*r-.48*o,0,-.25+.14*o),t("elbow-1",-.18-.69*r+.69*o-.46*a*(1-o),.11,.08),t("hand-1",-.08*o,-.16,.22*o),t("grip-1",0,0,.09+.91*a),t("arm1",-.29*r,0,.25+.51*r),t("elbow1",-.18-.8*r,-.32*r,-.38*r),t("hand1",.21*r,.14,-.21*r),t("grip1",0,0,-.09-.26*r),r}function zc(n,t,e,i,s=0){if(n.aura&&(n.aura.rotation.z=e),t==="a"){n.mesh.skeleton.pose(),n.expression("smile");return}let r=t==="gather",o=t==="attack"&&n.mode==="punch"&&n.punchStep!=null,a=r||o||t==="attack"&&!!Nn[n.mode],c=n.bones,f=a?qt.smoothstep(s,0,.12):1-Math.exp(-i*17);function l(X,ct=0,V=0,B=0){let U=c[X].rotation;U.set(Pi(U.x,ct,f),Pi(U.y,V,f),Pi(U.z,B,f))}let u=t==="sit",h=t==="death",d=t==="hit",p=t==="cast",x=t==="attack",m=t==="run",g=t==="walk",A=m||g,S=t==="tablet",M=e*(m?11.3:7.6),w=Math.sin(M),_=is(e*2.55),E=Math.sin(Math.PI*Math.min(s*1.29,1))**2,C=x?E:0,y=p?Math.sin(Math.PI*s):0,b=h?qt.smoothstep(s,0,.87):0,R=M/(2*Math.PI)%1,L=m?.34:.5,k=(m?4.72:2.54)*2*Math.PI/(m?11.3:7.6)/.515,O=(m?.177:.191)*Math.cos((R-L*.5)*2*Math.PI)**2,v=1.52*b,T=v-.27*b,F=kr*Math.cos(v)+(Os+kc)*Math.cos(T)+.318*is(T),I=u?.304:h?F:A?Ri-.31+O:Ri-.002,H=a?r?eM(s,l,c,f):o?Gp(n.punchStep,s,l,c,f):n.mode==="scan"?Hp(s,l,c,f):Vp(n.mode,s,l,c,f):0,nt=H*(r?.35:o?n.punchStep?.36:.57:n.mode==="scan"?.32:1);a||(c.hip.position.y=Pi(c.hip.position.y,I,f),l("hip",-v,A?w*.108:0,0),l("chest",u?.115:d?-.39:A?m?.245:.114:.022+_*.016+C*.228,A?-w*.24:d?.145:C*.95-y*.36,d?.14:0),l("head",S?.441:u?-.135:d?-.218:A?-.117:-.041-(n.tilt??0)+_*.025+b*.28,C*-.66+(A?.095*w:is(e*.89)*.083),A?0:is(e*1.1)*.041)),c.head.position.y=Pi(c.head.position.y,Ou+_*.01,f);for(let X of ce){let ct=(R+(X<0?.5:0))%1,V=Math.max(0,(ct-L)/(1-L)),B=is(Math.PI*V)**2,U=a?(X<0?nt:0)-c.hip.position.z:k*L*(V?-.5*Math.cos(Math.PI*V):.5-ct/L),Z=a&&X<0?.16*is(Math.PI*H):0,K=a?c.hip.position.y-kc-Z:I-kc-B*(m?.625:.285),rt=Math.acos(qt.clamp((K*K+U*U-kr**2-Os**2)/(2*kr*Os),-1,1)),lt=-Math.atan2(U,K)-Math.atan2(Os*is(rt),kr+Os*Math.cos(rt));if(a){l("thigh"+X,lt,0,X*(.03+.08*nt)),l("shin"+X,rt),l("foot"+X,-lt-rt,X*.115);continue}let gt=U/(k*L*.5),Lt=X<0?C:0;if(l("thigh"+X,u?-1.91:h?0:A?lt:-.039-C*.29*X,0,X*(u?.2:.03)),l("shin"+X,u?.49:h?.27*b:A?rt:.074+C*.225),l("foot"+X,u?.47:h?0:A?-lt-rt+B*(m?.42:.21):-.035,X*(u?.239:.115),u?0:-X*.03),S){l("arm"+X,-.351,0,X*.201),l("elbow"+X,-1.29,-X*.173,-X*.044),l("hand"+X,-.143,X*.37,0),l("grip"+X);continue}let Ct=A?gt*(m?.84:.529):.018+_*.014;l("arm"+X,u?-.75:d?.39:Ct-Lt*1.72-y*1.95,Lt*-.38,X*(u?.12:.252+_*.015+y*.68+b*.74+C*.167)),l("elbow"+X,u?-.78:A?m?-.82:-.32:-.173-C*.29-y*.28,X*(u?.48:.053),-X*.066),l("hand"+X,0,X*(A?.12:.14),0),l("grip"+X,0,0,-X*(n.reader&&X<0?.83:x?1.02:m?.61:p?-.19:.09))}!x&&!r?c.hip.position.z=Pi(c.hip.position.z,0,f):a||Wp(s,l,c,f);for(let X of ce){l("BeltMount_"+$e(X),Math.min(0,c["thigh"+X].rotation.x+.05)*.84);let ct=c["Gaze_"+$e(X)];ct.rotation.y=Pi(ct.rotation.y,A?0:.043*is(e*1.63),f);let V=r?X<0?c["grip-1"].rotation.z*.29:.05:x||m||n.reader&&X<0?.23:.046;for(let B of zs)l(B+"_"+$e(X)+"_Tip",0,0,-X*V)}n.expression(h?"down":x||p||d||r?"focus":e%4.31>4.16?"blink":"smile")}function os(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new oe,f=0;for(let l=0;l<n.length;++l){let u=n[l],h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,d,l),f+=d}}if(e){let l=0,u=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+l);l+=n[h].attributes.position.count}c.setIndex(u)}for(let l in r){let u=fm(r[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,u)}for(let l in o){let u=o[l][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let h=0;h<u;++h){let d=[];for(let x=0;x<o[l].length;++x)d.push(o[l][x][h]);let p=fm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(p)}}return c}function fm(n){let t,e,i,s=-1,r=0;for(let f=0;f<n.length;++f){let l=n[f];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new He(o,e,i),c=0;for(let f=0;f<n.length;++f){let l=n[f];if(l.isInterleavedBufferAttribute){let u=c/e;for(let h=0,d=l.count;h<d;h++)for(let p=0;p<e;p++){let x=l.getComponent(h,p);a.setComponent(h+u,p,x)}}else o.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}function nM(){let n=new Ae,t=new Map,e=[],i=n,s=Dn(452),r="#544b6b",o="#f1b26e",a="#98f4ed",c=(h,d,p,x,m)=>f(new lc(x,1),m,h,d,p);function f(h,d,p,x,m,g=!1){t.has(d)||t.set(d,g?new be({color:d}):new Le({color:d}));let A=new Yt(h,t.get(d));return A.position.set(p,x,m),A.castShadow=A.receiveShadow=!0,i.add(A),A}let l=(h,d,p,x,m,g,A=x)=>f(new rn(A,x,m,24),g,h,d,p);f(new xe(100,.4,90),"#639598",0,-.3,88),f(new xe(30,.2,27),"#887f8d",0,-.1,88);for(let h=-7;h<=7;h++)for(let d=-6;d<=6;d++){let p=h*2,x=88+d*2,g=Math.abs(p)<3||Math.abs(x-88)<3?["#d9bda1","#d6b7a9","#ceb3a2"]:["#af99a2","#ae9ca2","#b9a3a4"];f(new xe(1.97,.024,1.97),g[Math.floor(s()*3)],p,0,x),h%2===0&&d%2===0&&l(p,.018,x,.15,.01,o)}for(let h of[-1,1]){let d=88+h*12.83;f(new xe(28,.46,.65),r,0,.2,d),f(new xe(28,.11,.68),o,0,.44,d);for(let p=-5;p<=5;p++){let x=p*2.56;p&&(l(x,1.1,d,.14,1.5,r),u(x,1.97,d,.26));for(let m=0;m<3;m++){let g=s()*3+1.5;c(x+s()*2,g*.23,d+h*(2+m),g*.75,["#5c637e","#747098","#4c6e82"][m])}}}function u(h,d,p,x){f(new Rs(x,12,8),"#ffdb88",h,d,p,!0),l(h,d-x,p,x*.82,.14,o),l(h,d+x,p,x*.56,.1,r)}for(let h of[-1,1])for(let d of[-10,-4,4,10]){let p=h*4.32,x=88+d;l(p,.15,x,.84,.29,r),l(p,.33,x,.76,.16,o),l(p,.5,x,.68,.25,"#c38773",.78);for(let m=0;m<7;m++){let g=p+Math.cos(m*2.2)*.54,A=x+Math.sin(m*2.2)*.54;c(g,.69,A,.39,m%2?"#629389":"#54928f"),c(g,.92,A,.15,m%2?"#ffa386":"#efc68b")}l(p,1.39,x,.095,2.45,r),u(p,2.72,x,.36)}for(let h=0;h<16;h++){let d=h*Math.PI/8;for(let p of[2.4,4.7])f(new xe(.29,.018,.29),h%2?o:r,Math.sin(d)*p,.023,88+Math.cos(d)*p).rotation.y=d+Math.PI/4}for(let h of[-1,1]){f(new xe(.096,.02,25),"#f1d3a5",h*2,.013,88),f(new xe(28,.02,.096),"#f1d3a5",0,.013,88+h*2);for(let d=-2;d<=2;d++){let p=h*13.8,x=88+d*5.4;l(p,.95,x,.23,2,"#534b6b"),f(new Rs(.46,12,8),"#ffdb88",p,2,x,!0)}}for(let h of[3.6,4,5.4])f(new Si(h-.12,h,48),"#f1d3a5",0,.02,88).rotation.x=-Math.PI/2;for(let[h,[d,p]]of No.entries()){i=new Ae,n.add(i),e.push({x:d,z:p,batch:i});let x=["#eb8265","#50849d","#876ca9"][h%3];l(d,.2,p,2.38,.4,"#514465"),l(d,1.44,p,2,2.68,"#f4d6ae"),l(d,1.86,p,2.04,.8,"#414461"),l(d,2.35,p,2.1,.14,"#ffac56"),l(d,3.2,p,2.49,1.45,x,.98),l(d,4.05,p,.82,.35,"#63516c"),l(d,4.24,p,.65,.09,o),c(d,4.29,p,.44,a);for(let g of[.41,1.44,2.28,2.54])l(d,g,p,g>2?2.46:2.12,.075,g===2.54?o:r);for(let g=0;g<12;g++){let A=g*Math.PI/6;f(new xe(.11,2.1,.12),"#f8d7b1",d+2.07*Math.sin(A),1.37,p+2.07*Math.cos(A)).rotation.y=A,c(d+2.49*Math.sin(A),2.52,p+2.49*Math.cos(A),.09,o)}for(let g=0;g<8;g++){let A=Math.PI*g/4;f(new xe(.84,.51,.11),"#91e4fa",d+2.02*Math.sin(A),1.84,p+2.02*Math.cos(A),!0).rotation.y=A}let m=Math.atan2(-d,88-p);for(let g of[-1,1]){let A=d+2.29*Math.sin(m)+g*.31*Math.cos(m),S=p+2.29*Math.cos(m)-g*.31*Math.sin(m);f(new xe(.37,.43,.1),a,A,1.37,S,!0).rotation.y=m,f(new xe(.07,.33,.14),o,A,.86,S).rotation.y=m}f(new xe(1.94,.21,.96),o,d+2.22*Math.sin(m),2.17,p+2.22*Math.cos(m)).rotation.y=m;for(let[g,A,S,M]of[[2,1.35,2,"#55445e"],[2.09,1.07,1.83,x],[2.2,1.8,.23,"#e7cdac"]])f(new xe(A,S,.28),M,d+g*Math.sin(m),S/2,p+g*Math.cos(m)).rotation.y=m}for(let h of[n,...e.map(d=>d.batch)]){let d=new Map;for(let p of[...h.children]){if(!p.isMesh)continue;p.updateMatrix();let x=p.geometry.applyMatrix4(p.matrix);d.has(p.material)||d.set(p.material,[]),d.get(p.material).push(x.index?x.toNonIndexed():x),p.removeFromParent()}for(let[p,x]of d){let m=new Yt(os(x),p);m.receiveShadow=m.castShadow=!0,h.add(m);for(let g of x)g.dispose()}}return n.userData.districts=e,n}function dm(n,t){let e=n.children.find(E=>E.isHemisphereLight),i=nM(),s=new Ae,r=[];n.add(i,s);for(let[E,C,y]of[[1.5,.15,4801383],[1.34,.053,15715986],[1.16,.06,8519671]]){let b=new Yt(new ke(E,C,8,60),new be({color:y}));b.position.y=1.35,s.add(b),r.push(b)}for(let E of[-1,1]){let C=new Yt(new rn(.18,.27,1.45,8),new Le({color:5982828}));C.position.set(1.61*E,.74,0);let y=new Yt(new on(.32),new be({color:16764800}));y.scale.y=1.77,y.position.set(E*1.61,1.91,0),s.add(C,y)}let o=new Yt(new Ge(4,4),new be({color:6881279,map:Us(),transparent:!0,depthWrite:!1,side:Ve,blending:Pn}));o.position.y=1.35,s.add(o);for(let E of s.children)E.material.transparent=!0;let a=Dn(213),c=Array.from({length:520},()=>[a(),a(),a(),a()]);function f(E,C,y,b=!1){let R=new oe,L=new He(new Float32Array(E*(b?6:3)),3);R.setAttribute("position",L);let k={color:C,transparent:!0,depthWrite:!1,fog:!1},O=b?new sc(R,new Ao(k)):new Ar(R,new As({...k,size:y,map:Us(),blending:Pn}));return O.frustumCulled=!1,n.add(O),{obj:O,pos:L,n:E}}let l=f(280,16770711,_p),u=f(520,15661823,7),h=f(48,12450303,1,!0),d=f(450,10346495,1,!0),p=new Tt(8618153),x=new Tt(4344191),m=new Tt(16768969),g=new Tt(9218047),A=new pc(16769453,0,5.9,2),S=new Yt(new Ge(7.6,7.6),new be({map:Us(),color:16766113,transparent:!0,depthWrite:!1,blending:Pn}));S.rotation.x=-Math.PI/2,n.add(A,S);let M,w=new z;function _(E,C,y){let b=C.dead?0:E;w.set(C.x+.56*Math.sin(C.yaw),4.08,C.z+.56*Math.cos(C.yaw)),A.position.lerp(w,A.position.distanceToSquared(w)>9?1:1-Math.exp(-y*14)),A.intensity=b*5.1,S.position.set(A.position.x,.045,A.position.z),S.visible=b>.001,S.material.opacity=.22*b}return(E,C,y,b,R)=>{let{night:L,weather:k}=C,O=L?1:0;if(M=qt.lerp(M??O,O,1-Math.exp(-b*.8)),t.color.lerpColors(m,g,M),t.intensity=(k==="rain"?1.37:1.77)-M*.68,e.intensity=1.47-M*.7,_(M,E,b),n.fog.color.lerpColors(p,x,M),i.visible=!!E.area,E.area)for(let{x:ct,z:V,batch:B}of i.userData.districts){let U=ct-E.x,Z=V-E.z,K=Math.sin(R.yaw),rt=Math.cos(R.yaw);B.visible=!(U*K+Z*rt>.25&&U*K+Z*rt<8&&Math.abs(U*rt-Z*K)<2.82)}let v=gn[E.area];s.position.set(v.x,.06,v.z),s.rotation.y=R.yaw,r[2].scale.setScalar(.95+.048*Math.sin(y*3));let T=v.x-E.x,F=v.z-E.z,I=T*Math.sin(R.yaw)+F*Math.cos(R.yaw),H=T*Math.cos(R.yaw)-F*Math.sin(R.yaw),nt=I>0&&I<5&&Math.abs(H)<1.9?.34:1;for(let ct of s.children)ct.material.opacity=nt;o.material.opacity*=.72+.2*Math.cos(y*2);let X=Math.max(0,Math.sin(y*.64))**3*(k==="wind"?1:.38);for(let[ct,V]of[[l,L],[u,k==="snow"],[d,k==="rain"],[h,X>.02]]){let{obj:B,pos:U,n:Z}=ct;if(B.visible=R.weather&&V,!B.visible)continue;B.material.opacity=ct===h?.49*X:ct===d?.54:ct===u?.83:.91,B.position.set(E.x,0,E.z);let K=32/R.zoom,rt=R.quality==="low"?Math.ceil(Z*.55):Z;B.geometry.setDrawRange(0,rt*(B.isLineSegments?2:1));for(let lt=0;lt<rt;lt++){let[gt,Lt,Ct,Dt]=c[lt],G=(gt-.5)*K,_t=(Lt-.5)*K;if(ct===h){let tt=((gt+y*.32)%1-.5)*K,j=.5+3*Ct+.22*Math.sin(y*4+Dt*7);U.setXYZ(2*lt,tt,j,_t),U.setXYZ(2*lt+1,tt+.5+Dt*1.5,j+.08*Math.sin(y*4+Dt*7),_t-.15)}else if(ct===d){let tt=10-(Ct+y*(.89+Dt*.18))%1*10;U.setXYZ(2*lt,G-.18*tt,tt,_t),U.setXYZ(2*lt+1,G-.18*tt-.062,tt+.35,_t)}else ct===u?U.setXYZ(lt,G+Math.sin(y+Dt*12)*.62+X,9-(Ct+y*(.14+Dt*.055))%1*9,_t):U.setXYZ(lt,G+Math.cos(y*.68+Dt*13),.42+4*((Ct+y*.072)%1),_t+Math.sin(y*.35+Dt*12))}U.needsUpdate=!0}}}var qu=new Map;function Hc(n,t){if(!qu.has(n)){let i=function(o,a,c,f,l,u=0,h=0,d=0){o.rotateZ(u).rotateX(d).rotateY(h).translate(c,f,l),We(o,a),e.push(o.index?o.toNonIndexed():o)},e=[];t((o,a,c,f,l,u,h,...d)=>i(mn(l,u,h,10,7),o,a,c,f,...d),i);let r=os(e);qu.set(n,r),e.forEach(o=>o.dispose())}return new Yt(qu.get(n),new Le({roughness:.83,vertexColors:!0}))}var $u="#313457",Vc="#fffaeb",pm="#63f6ff",Yu="#ffbe39";function mm(){return Hc("bot",(n,t)=>{n(Vc,0,0,0,.335,.292,.282),n($u,0,-.011,.123,.296,.231,.218),n("#2e4660",0,0,.161,.276,.197,.199),n(Yu,0,-.258,0,.145,.068,.154),n(pm,0,-.301,.006,.096,.056,.113);for(let e of[-1,1])n(pm,e*.102,.014,.351,.031,.073,.014,0,.18*e),n(Yu,e*.301,.023,.024,.086,.15,.128),n($u,e*.34,.041,.046,.063,.089,.071),n(Vc,e*.399,.163,-.004,.068,.176,.078,-.59*e);n($u,0,.289,0,.029,.113,.029),n(Yu,0,.418,0,.065,.066,.066)})}var iM=[["#aa8bc6","#f3dac4","#e98873"],["#d48b9e","#ead4be","#ffbc81"],["#cd695e","#ffe1c5","#ef985d"],["#69a289","#ecdfbb","#e7c76b"],["#9781c0","#e4cfbf","#a7dfdb"],["#d97977","#f3d5ab","#fff0a7"],["#666988","#a1a2ba","#ffc379"],["#597eb3","#d2e2ea","#ffd589"],["#856baf","#edcfbf","#b49adc"],["#6655a1","#aa93d8","#f6c18a"],["#478d96","#95ceb8","#e3c074"],["#954e91","#b781b3","#efb477"]];function sM(n,t,e,i){let s=[],r=[2,2,4,4,7,5,4,2,2,4,6,5][n],o=r>4;for(let a=0;a<r;a++){let c=a%2?1:-1,f=a>1?1:-1,l=2*Math.PI*a/r,u=n===8?.48:o?.43:.39,h=o?.37*Math.sin(l):c*(n===8?.35:.258),d=o?.34*Math.cos(l):r===4?.286*f:0,p=n===8?.266:r===2?.18:n===9?.103:o?.115:.141,x=Hc("leg"+n+"-"+t,(m,g)=>{m(i,0,-u*.38,0,p*.87,u*.66,p*.88),m(e,0,-u+p*.68,.045,p,p*.68,p*1.26),m(i,0,-u+p*.56,p*1.02,p*.77,p*.44,p*.56)});x.position.set(h,u,d),x.userData={hip:u,z:d,phase:o?a*2.51:c*f>0?0:Math.PI},x.castShadow=!0,s.push(x)}return s}function gm(n,t,e,i,s){let{body:r,legs:o,group:a}=n,c=t.yaw-a.rotation.y;a.rotation.y+=Math.atan2(Math.sin(c),Math.cos(c))*(1-Math.exp(-e*11)),n.phase+=Math.min(.3,s)*8/a.scale.x,n.motion=qt.lerp(n.motion,t.walking?1:0,1-Math.exp(-e*13));let f=n.motion*Math.sin(n.phase),l=Math.sin(i*2.6+t.id),u=t.hp?0:qt.clamp((t.respawn-t.dead)/.45,0,1),h=(t.elite?1.32:.956)*(1-.3*u);for(let p of a.children)p===n.shadow?p.material.opacity=n.shadowOpacity*(1-u*u):(p.material.transparent=u>0,p.material.opacity=1-u*u);a.scale.setScalar(h);let d=t.hit>0?11879989:0;r.material.emissive.setHex(d),r.position.y=.043+.016*l+.038*Math.abs(f),r.rotation.z=f*.081,r.rotation.x=t.cool>1.37?.27:.022*l+.042*Math.abs(f),r.scale.y=1+l*.016-(t.hit>0?.11:0);for(let p of o){let{hip:x,z:m,phase:g}=p.userData,A=n.phase+g,S=Math.max(0,Math.cos(A))*n.motion;p.position.y=x+S*.112,p.position.z=m+Math.sin(A)*.099*n.motion,p.rotation.x=-Math.sin(A)*.31*n.motion,p.material.emissive.setHex(d)}}function xm(n,t=0){let[e,i,s]=iM[n],r=t?new Tt(e).multiplyScalar(.46):e,o=t?new Tt(i).lerp(new Tt("#947cba"),.44):i,a=t?"#ffbd56":s,c=Hc("mob"+n+"-"+t,(h,d)=>{let p="#37283e",x=(w,_,E,C,y,b,R=0)=>d(new on(1).scale(C,y,C),b,w,_,E,R,.58),m=(w,_,E)=>d(Ti(_,E,7,1,7),w,0,0,0);function g(w,_,E,C,y,b,R=0){d(new ke(C,y,7,28),b,w,_,E,R,0,1.39)}function A(w,_,E=.176){for(let C of[-1,1])h(p,C*E,w,_,.044,.086,.042,C*.031),h(t?a:Vc,C*E-.009,w+.036,_+.036,.015,.021,.009);h(p,0,w-.044,_+.034,.044,.014,.018)}function S(w,_,E,C,y,b=a){let R=w+C,L=_+y;m(r,[[w,_,E],[w+C*.254,L-.111,E],[R,L,E]],[.072,.058,.053]),h(b,R,L,E,.114,.128,.118)}function M(w,_,E){let C=ve([[-.128,.01],[-.128,.6],[-.071,.91],[.01,1],[.123,.94],[.28,.75],[.462,.49],[.54,.21],[.556,.001]],30),y=C.attributes.position;for(let b=0;b<y.count;b++){let R=y.getX(b),L=y.getZ(b);y.setY(b,y.getY(b)+Math.cos(5*Math.atan2(R,L))*.109*(R*R+L*L))}C.computeVertexNormals(),d(C.scale(_,_,_),E,0,w,0);for(let b=0;b<7;b++){let R=b*Math.PI*2/7+.32;h(o,_*.624*Math.sin(R),w+_*(.369+.031*Math.cos(5*R)),_*.624*Math.cos(R),.094,.051,.109,0,R,-.42)}}if(n===0||n===1){h(o,0,.61,0,.561,.541,.46),h(o,0,1.055,.024,.525,.44,.438);for(let w of[-1,1]){if(h(r,w*.557,.568,0,.159,.28,.17,w*.479),n===0)m(r,[[w*.242,1.329,0],[w*.589,1.137,0],[w*.802,1.114,0],[w*1.03,1.243,0]],[.142,.225,.186,.004]),h(o,w*.608,1.266,.143,.079,.057,.041,w*.18);else for(let _=0;_<2;_++)h(r,w*.552,.827+.25*_,-.141,.311,.147,.238,-w*.59);S(w*.11,1.37,-.013,w*.176,n===1?.502:.42)}if(n===0){h(r,0,1.307,-.042,.53,.252,.412),S(0,1.412,-.038,0,.517);for(let w of[-1,1])h(Vc,w*.079,.965,.475,.027,.039,.024);h(a,0,.824,0,.604,.113,.519)}else M(1.31,.756,r);A(1.09,.434),m("#926856",[[-.435,.802,.291],[-.092,.636,.478],[.378,.424,.388]],[.043,.054,.057]),d(Se(.352,.295,.146,.063),"#c9926c",.341,.432,.408,-.32,.332),h(a,.348,.473,.493,.094,.066,.036)}else if(n===2||n===3)if(h(o,0,.522,-.05,.463,.389,.671),n===2){h(o,0,.984,.323,.531,.419,.449);for(let w of[-1,1]){m(o,[[w*.25,1.127,.297],[w*.55,1.277,.274],[w*.787,1.597,.197]],[.143,.182,.004]),h(r,.54*w,1.326,.392,.093,.211,.083,-w*.707);for(let _=0;_<2;_++)h(_?r:a,w*(.16+_*.165),.602+.134*_,-.66,.178,.206,.506,0,-.544*w,.547);h(r,w*.271,.608,.368,.117,.196,.092,-.45*w)}x(0,1.192,.722,.087,.121,r),x(0,1.367,.348,.14,.29,r),A(.981,.739,.237)}else{m(o,[[0,.543,.276],[0,.877,.357],[0,1.244,.491]],[.281,.216,.183]),h(o,0,1.241,.489,.338,.27,.349),A(1.269,.796,.124);for(let w=0;w<6;w++){let _=w*.95;h(w%2?r:a,.271*Math.cos(_),.898,-.173+.301*Math.sin(_),.157,.397,.187,-.864*Math.cos(_),0,-.56)}for(let w=-1;w<2;w++)h(r,w*.146,1.465,.383,.111,.126,.219,0,0,.29)}else if(n===4)h(o,0,.752,0,.475,.559,.433),M(1.032,.831,r),A(.741,.411,.171),h(a,0,1.456,0,.154,.079,.161);else if(n===5){h(o,0,.588,0,.423,.535,.369);for(let w=0;w<5;w++){let _=w*1.25664;h(r,.42*Math.sin(_),.813+.42*Math.cos(_),.186,.234,.464,.239,-_),h(o,.572*Math.sin(_),.813+.572*Math.cos(_),.378,.048,.084,.031,-_)}h(r,0,.813,.174,.54,.538,.304),h("#753d62",0,.813,.423,.273,.273,.098);for(let w=0;w<2;w++)h(a,0,.813,.532,.057,.181,.038,w*1.571)}else if(n===6){d(new Es(1).scale(.772,.542,.708),r,0,.603,0);for(let w of[-1,0,1])x(w*.397,1.081-Math.abs(w)*.179,-.044,.251,.518,a,-w*.623),d(new Es(.315),o,w*.567,.71,-.295);A(.589,.608,.201)}else if(n===7){h(r,0,.852,0,.556,.554,.556),h(o,0,.944,.124,.512,.451,.476),g(0,.598,0,.823,.069,a,.26),S(0,1.294,0,.06,.336);for(let w=-1;w<=1;w+=2)h(a,w*.763,.99+w*.493,.259,.086,.086,.086);A(.998,.576,.155)}else if(n===8){h(o,0,.691,0,.767,.66,.606);for(let w of[-1,1])h(r,w*.67,.593,0,.206,.473,.293,w*.448),h(o,w*.78,.329,.072,.206,.2,.262),m(r,[[w*.351,1.091,.036],[w*.623,1.248,.039],[w*.603,1.533,.021]],[.231,.181,.006]),h(a,w*.608,1.396,.038,.093,.099,.093),h(r,w*.428,.715,.45,.132,.141,.101);A(.885,.561,.177),h(r,0,1.281,-.016,.348,.19,.336)}else if(n===9){h(r,0,.682,0,.479,.425,.625),h(o,0,.786,.451,.364,.303,.208),h(r,0,.799,.632,.141,.146,.072),h(a,.028,.856,.704,.046,.046,.027);for(let w of[-1,1]){S(w*.11,1,.194,.188*w,.427);for(let _ of[-1,1])h(r,w*.471,.818,.309*_,.221,.091,.481,w*.42,w*_*.891),h(a,w*.468,.87,.312*_,.149,.081,.386,w*.42,w*_*.891)}}else if(n===10){h(o,0,.56,0,.621,.492,.544);for(let w of[-1,1])S(.21*w,.904,0,.232*w,.456),h(r,.497*w,.753,.177,.16,.213,.105,-w*.57),h(a,.386*w,.577,.418,.085,.091,.049);A(.637,.519)}else{h(r,0,.894,0,.55,.575,.48),h(o,0,.843,.361,.388,.275,.201);for(let w=0;w<5;w++){let _=1.2566*w,E=Math.sin(_),C=Math.cos(_);h(r,E*.43,.594,C*.363,.181,.214,.186),h(a,E*.488,.582,C*.5,.05,.059,.053)}for(let w of[-1,1])m(r,[[w*.349,1.174,0],[w*.658,1.285,-.01],[w*.812,1.525,.065],[w*.834,1.733,.09]],[.219,.168,.092,.018]),h(a,w*.791,1.547,.059,.097,.114,.108);x(0,1.358,.284,.128,.279,a),A(.87,.534,.139)}if(t){g(0,.172,0,.794,.027,a);for(let w of[-1,1]){for(let _=0;_<3;_++)x((.452+_*.17)*w,.977-_*.143,-.348,.12,.48,a,-w*(.427+_*.302));x(w*.934,1.341,.196,.072,.154,"#fff3b9")}}}),f=sM(n,t,r,o);c.castShadow=!0;let l=new Ae,u=wi(2.01,1.517);return l.add(c,...f,u),l.scale.setScalar(t?1.32:.956),{group:l,body:c,legs:f,shadow:u,shadowOpacity:u.material.opacity,phase:0,motion:0}}function _m(){let n=Hc("ore",(t,e)=>{for(let i=-1;i<=1;i++){let s=i?1:1.52,r=ve([[0,.145],[s*.179,.242],[s*.694,.215],[s,0]],5).toNonIndexed();r.computeVertexNormals(),e(r,["#47cacb","#54c7ff","#9c90ff"][i+1],i*.194,0,.09*i,-i*.355,.26),t("#8586ad",i*.318,.145,.069,.284,.221,.266)}});return n.castShadow=!0,n.add(wi(1.83,1.36)),n}var jn=.35,Sm=.246;function rM(){let n=[];function t(a,c,f,l,u){n.push(We(a.index?a.toNonIndexed():a,c).translate(f,l,u))}let e="#806394",i="#43365e",s="#ffc152",r="#67faff",o=(a,c,f,l,u,h)=>t(new rn(a,a,c,16).rotateX(Math.PI/2),f,l,u,h);t(Se(.18,.58,.18,.05),e,0,-.025,0),t(Se(.2,.074,.196,.03),s,0,-.28,0),t(Se(.736,.45,.34,.09),"#ffebce",0,jn,0),t(Se(.425,.034,.151,.016),e,0,.573,0),t(Se(.414,.316,.045,.022),i,.068,jn,-.164),t(new ke(.105,.012,5,20),r,.068,jn,-.19),o(.029,.012,r,.068,jn,-.191),o(.05,.026,s,-.222,.268,-.176);for(let a of[.392,.458])t(Se(.111,.034,.04,.014),e,-.222,a,-.161);o(.197,.079,e,0,jn,.166),o(.153,.036,i,0,jn,.212),o(.113,.028,r,0,jn,.232),o(.059,.009,"#f4ffff",0,jn,Sm);for(let a of[-.363,.363])t(new rn(.104,.104,.051,12).rotateZ(Math.PI/2),e,a,jn,0);return os(n)}var oM=rM(),aM=new Le({vertexColors:!0,roughness:.62}),wm=new Ge(2,2),Tm={transparent:!0,depthWrite:!1,toneMapped:!1,blending:Pn};function cM(){return new Yt(wm,new je({...Tm,side:Ve,vertexShader:`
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
      }`}))}function vm(){let n=new je({...Tm,uniforms:{phase:{value:0}},vertexShader:`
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
      }`}),t=new Yt(wm,n);return t.renderOrder=4,t}var Zu=new z,lM=new z,hM=new z(0,1,0),ym=new Xt,uM=new Xt,Mm=new dn,bm=new dn,fM=new dn().setFromAxisAngle(new z(1,0,0),-Math.PI/2);function dM(n,t,e,i){n.getWorldPosition(Zu);let s=t.distanceTo(Zu),r=Math.asin(Math.min(.95,(jn+.012)*i/s));ym.lookAt(t,Zu,hM).multiply(uM.makeRotationX(r)),n.parent.getWorldQuaternion(Mm),bm.setFromRotationMatrix(ym).multiply(fM).premultiply(Mm.invert()),n.quaternion.slerp(bm,e)}function Am(n,t){let e=n.bones["hand-1"],i=new Yt(oM,aM);i.rotation.x=Math.PI/2,e.getObjectByName("Socket_Hand_R").add(i);let s=new Ae,r=vm(),o=vm(),a=cM(),c=new z;s.add(r,a,o),s.visible=!1,t.add(s);function f(u,h,d,p){if(s.visible=n.group.visible&&!!h?.group.visible&&u>.08&&u<.98,!s.visible)return;let x=Nn.scan,m=!p,g=Math.max(0,u-x),A=1-qt.smoothstep(g,.135,.29),S=qt.smoothstep(u,.17,x)-qt.smoothstep(g,.27,.53);h.body.localToWorld(c.set(0,.84,0));let M=n.group.position.distanceTo(h.group.position);n.bones["arm-1"].rotation.x+=.44*S*(1-qt.smoothstep(M,1,2.6)),dM(e,c,S,n.group.scale.x),r.visible=m||A>0,i.localToWorld(r.position.set(0,jn,Sm)),r.quaternion.copy(d.quaternion),r.scale.setScalar(m?.24*qt.smoothstep(u,.08,x):.38*A),r.material.uniforms.phase.value=m?.24:1-A,a.visible=p&&A>0,o.visible=p,!m&&(a.position.copy(r.position),a.lookAt(c),a.scale.set(A,A,r.position.distanceTo(c)),o.position.copy(c).addScaledVector(lM.set(0,0,1).applyQuaternion(d.quaternion),1.02*h.group.scale.x),o.quaternion.copy(d.quaternion),o.scale.setScalar((.81+.43*Math.sqrt(g))*h.group.scale.x),o.material.uniforms.phase.value=g/(.98-x))}function l(){s.removeFromParent(),i.removeFromParent(),s.traverse(u=>u.material?.dispose())}return{device:i,source:r,shaft:a,burst:o,update:f,dispose:l}}var Vs=n=>60+24*(n-1),Hs=[17,18,19],Gs=["#ffffff","#92dcd7","#c8acf2","#faa9b5","#ffda88","#8aa5ce"],Yo=["hpSkill","hpItem","spSkill","spItem"],Em=["\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E43\u0E0A\u0E49\u0E2A\u0E01\u0E34\u0E25\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E41\u0E25\u0E30\u0E43\u0E0A\u0E49\u0E2A\u0E01\u0E34\u0E25"];function Ju(n){let t=Math.floor(n/1e3)%3600,e=t>=1800,i=["wind","clear","rain","wind","clear","snow"][Math.floor(t/300)%6];return{night:e,weather:i,remaining:1800-t%1800}}var Wc=(n,t)=>!!n.nocturnal===t.night,Cm=(n,t)=>Wc(n,t)?1.1:.9,Rm=(n,t)=>Wc(n,t)?1.05:.95;function Gc(n,t=It){if(n==="item")return[19];if(n==="hpItem")return[17];if(n==="spItem")return[18];let e=n==="hpSkill"?"hp":n==="spSkill"?"sp":n;return t.skills.filter(i=>i.role===e).map(i=>i.id)}function Zo(n={},t=It){let e={mode:[0,1,2].includes(n.mode)?n.mode:2,all:n.all!==!1,counter:n.counter!==!1,pickup:n.pickup===!0,idle:n.idle===!0,storage:n.storage===!0,targets:[],recovery:{}};Array.isArray(n.targets)&&(e.targets=[...new Set(n.targets.filter(i=>Number.isInteger(i)&&t.monsters[i]))]);for(let i of["active","buff","item"]){let s=Gc(i,t),r=n[i]??(i==="active"?[1,5]:[]);e[i]=Array.from({length:10},(o,a)=>s.includes(r[a])?r[a]:null)}for(let i of Yo){let s=n.recovery?.[i],r=Gc(i,t),o=Number.isInteger(s?.at)?Math.max(1,Math.min(100,s.at)):i.endsWith("Skill")?50:25;e.recovery[i]={id:s===void 0&&i.endsWith("Skill")?r[0]:r.includes(s?.id)?s.id:null,at:o}}return e}function Ku(n,t,e){let i=n.config[t];for(let s=0;s<10;s++){let r=(n.cursor[t]+s)%10,o=i[r];if(o!==null&&e(o))return{index:r,id:o}}}var Gr=[];function Pm(n){let t=[];function e(u,h,d=0,p=0,x=0,m=0){u.rotateZ(m).translate(d,p,x),We(u,h),t.push(u.index?u.toNonIndexed():u)}let i="#473c62",s="#e97a4e",r="#ffc363",o=n?Gs[n]:"#ffe3be",a=ve([[0,1.48],[.17,1.51],[.71,1.392],[1.12,1.216],[1.53,.991],[1.947,.668],[2.12,.324],[2.14,.002]],16);e(a,o),e(ve([[.02,1.51],[.13,1.544],[.42,1.497],[.51,1.452]],16),i),e(ve([[.43,1.5],[.527,1.47]],16),s),e(ve([[1.67,.92],[1.993,.68],[2.165,.328],[2.178,0]],16),"#e58159");for(let u=0;u<8;u++){let h=(u+.5)*Math.PI/4,d=new qn([[0,1.546],[.61,1.45],[1.19,1.21],[1.83,.78],[2.082,.282]].map(([p,x])=>new z(Math.sin(h)*x,p,Math.cos(h)*x)));e(new hc(d,11,.034,6,!1),i),e(Se(.189,.165,.18),r,Math.sin(h)*1.54,.109,Math.cos(h)*1.54)}for(let[u,h,d]of[[.679,1.226,s],[.58,1.353,i],[.491,1.475,"#655171"]])e(Se(u*2,1.095,.32,.11),d,0,.644,h),e(new rn(u,u,.32,28).rotateX(1.571),d,0,1.052,h);e(Se(.067,1.324,.054),r,0,.792,1.654),e(Se(1.045,.128,.563),i,0,.096,1.73);for(let u of[-1,1])e(mn(.17,.322,.326),i,u*1.246,1.084,.03),e(mn(.12,.241,.244),"#83f3e2",u*1.329,1.084,.03),e(Se(.129,.237,.095),r,.342*u,1.096,1.652);e(Se(.741,.099,.151),i,0,2.177,0),e(mn(.131,.131,.131),r,0,2.315,0);let c=new Yt(os(t),new Le({vertexColors:!0,roughness:.86}));c.castShadow=!0;let f=new Ae,l=new Yt(Se(.926,1.472,.052,.026),new be({color:"#ffcd8a"}));return l.position.set(0,.896,1.699),f.add(c,wi(4.58,4.58,.51),l),f}function Im(n,t,e,i,s){var u,h;if(!n.camp&&!t.sit)return!1;n.camp||(n.camp=(Gr[u=t.tent]??(Gr[u]=Pm(t.tent))).clone(),n.color=t.tent,e.add(n.camp),n.fold=0),n.color!==t.tent&&(n.color=t.tent,n.camp.children[0].geometry=(Gr[h=t.tent]??(Gr[h]=Pm(t.tent))).children[0].geometry);let r=n.camp,o=n.mesh,a=n.fold=qt.clamp(n.fold+i*(t.sit?.765:-1.42),0,1),c=qt.smoothstep(a,.435,1),f=qt.smoothstep(a,0,.552);r.position.copy(n.group.position),r.position.x-=Math.sin(s)*1.41*(1-c),r.position.z-=Math.cos(s)*1.41*(1-c),r.rotation.y=s+.185,r.scale.setScalar(Math.max(.001,Math.sqrt(f))),r.scale.y=Math.max(.001,f);let l=qt.smoothstep(a,.28,.51)-qt.smoothstep(a,.81,1);return r.children[2].visible=l>.001,r.children[2].scale.x=l,o.position.set(Math.sin(s-t.yaw)*1.3,0,Math.cos(s-t.yaw)*1.3).multiplyScalar(Math.sin(c*Math.PI)),o.rotation.y=(s-t.yaw+Math.PI)%(Math.PI*2)*qt.smoothstep(a,.27,.53),o.scale.setScalar(1-.61*c),o.visible=c<.83,n.group.children[1].visible=c<.8,a||(r.removeFromParent(),n.camp=null),a>0}var Qn={neutral:{name:"\u0E44\u0E23\u0E49\u0E18\u0E32\u0E15\u0E38",color:"#e0e6ff"},fire:{name:"\u0E44\u0E1F",color:"#ff5738"},water:{name:"\u0E19\u0E49\u0E33",color:"#25c4ff"},wind:{name:"\u0E25\u0E21",color:"#38e8a5"},earth:{name:"\u0E14\u0E34\u0E19",color:"#ffb338"},spirit:{name:"\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13",color:"#f082f5"},dark:{name:"\u0E21\u0E37\u0E14",color:"#8355ed"},holy:{name:"\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C",color:"#fff275"}},pM={wind:{water:2,earth:.5},water:{fire:2,wind:.5},fire:{earth:2,water:.5},earth:{wind:2,fire:.5},spirit:{holy:2,neutral:2,dark:0},holy:{spirit:2,dark:2,neutral:0},dark:{holy:2,neutral:2,spirit:0},neutral:{dark:2,spirit:2,holy:0}},Ii=(n,t)=>pM[n]?.[t]??1;function ju(n,t,e){let i=Ii(t,e);return i===0?0:Math.max(1,Math.round(n*i))}var Qu=8,Lm=38,mM=.55,Li=.022,gM=new Tt("#ffffff"),Dm=new Tt("#ffd76a"),Um=Object.fromEntries(Object.entries(Qn).map(([n,t])=>[n,new Tt(t.color)])),xM=`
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
`,_M=`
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
`;function Nm(n){let t=new mc;t.setIndex([0,1,2,0,2,3]),t.setAttribute("position",new zt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));function e(S,M){let w=new ws(new Float32Array(Qu*Lm*M),M);return t.setAttribute(S,w.setUsage(Ls)),w}let i=e("head",4),s=e("tail",3),r=e("spin",2),o=e("tint",3),a=new Yt(t,new je({vertexShader:xM,fragmentShader:_M,transparent:!0,depthWrite:!1,toneMapped:!1}));a.visible=a.frustumCulled=!1,a.renderOrder=2,n.add(a);let c=new Ge(2,2),f=Array.from({length:Qu},()=>{let S=new Yt(c,new je({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{tint:{value:new Tt},progress:{value:0},radius:{value:1}},vertexShader:`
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
        }`}));return S.rotation.x=-Math.PI/2,S.visible=!1,n.add(S),S}),l=Dn(928),u=[],h=new z,d=new z,p=new z,x=new z(1,0,0);function m(S,M){let w=Um[S.element]??Um.neutral,_=S.elite?1.25:1,E=[w,w,gM,S.elite?Dm:w],C=[];for(let y=0;y<(S.elite?Lm:22);y++){let b=l()*Math.PI*2,R=(18+l()*42)*_*Li;C.push({dx:Math.cos(b)*R,dz:Math.sin(b)*R,up:(14+l()*34)*Li,y:64*_*(.15+l()*.7)*Li,x:(l()-.5)*16*_*Li,size:(2.6+l()*3*_)*Li,rotation:l()*Math.PI*2,speed:(l()-.5)*14,color:E[y%4],launch:.45+l()*.3,phase:l()*Math.PI*2,bend:(l()-.5)*90*Li})}u.push({x:S.x,z:S.z,time:M,stars:C,flash:S.elite?Dm:w,radius:(S.elite?70:44)*Li}),u.length>Qu&&u.shift()}function g(S,M){let w=Math.sin(S*Math.PI);d.copy(p).lerp(h,S*S).addScaledVector(x,M*w),d.y+=w*28*Li}function A(S,M,w,_,E){w&&(u.length=0);let C=0,y=0;u.length&&M.localToWorld(h.set(0,.62,0)),E&&x.setFromMatrixColumn(E.matrixWorld,0);for(let b=u.length-1;b>=0;b--){let R=u[b],L=S-R.time;if(L>=1.3){u.splice(b,1);continue}if(!(L<=0)){if(L>=.95){let k=f[y++],O=(L-.95)/.35;k.visible=!0;let v=k.material.uniforms;v.tint.value.copy(R.flash),v.progress.value=O,v.radius.value=R.radius/(R.radius+.07),k.position.set(_.x,(_.y??0)+.06,_.z),k.scale.setScalar(R.radius+.07)}for(let k of R.stars){let O=(L-k.launch)/mM;if(O>=1)continue;let v=1-(1-Math.min(1,L/k.launch))**3;p.set(R.x+v*k.dx,k.y+v*k.up,R.z+v*k.dz).addScaledVector(x,k.x+Math.sin(L*7+k.phase)*5*Li*v),O<0?(i.setXYZW(C,p.x,p.y,p.z,k.size),r.setXY(C,k.rotation+k.speed*L,Math.min(1,L*12))):(g(Math.max(0,O-.12),k.bend),s.setXYZ(C,d.x,d.y,d.z),g(O,k.bend),i.setXYZW(C,d.x,d.y,d.z,k.size*(1-O*.55)),r.setXY(C,0,-1)),o.setXYZ(C,k.color.r,k.color.g,k.color.b),C++}}}for(;y<f.length;y++)f[y].visible=!1;t.instanceCount=C,a.visible=C>0,C&&(i.needsUpdate=s.needsUpdate=r.needsUpdate=o.needsUpdate=!0)}return{emit:m,update:A}}var Fm=208;function km(n){let t=new Ts(new on(1),new be({toneMapped:!1}),Fm);t.instanceMatrix.setUsage(Ls),t.frustumCulled=!1,n.add(t);let e=Nm(n),i=new Me,s=new Tt,r=Dn(376),o=Array.from({length:121},()=>({x:-37+r()*74,t:r()*7,z:(r()-.5)*2.13})),a=[];function c(h,d){if(h.kind==="defeat")return e.emit(h,d);let p={level:16768097,heal:8912820,pulse:8844799,damage:16763755,hurt:16744804,loot:9694463}[h.kind];p&&(a.push({...h,color:p,time:d}),a.length>5&&a.shift())}let f=0;function l(h,d,p,x,m,g,A,S){f>=Fm||(i.position.set(h,d,p),i.scale.set(x,m,g),i.rotation.set(0,0,A),i.updateMatrix(),t.setMatrixAt(f,i.matrix),t.setColorAt(f++,s.setHex(S)))}function u(h,d,p,x,m=d,g){f=0,e.update(h,x,d.area,m,g);for(let A of o){let S=(A.x+37+h*.257)%74-37,M=we(S)+A.z;if(Ln.some(_=>Math.abs(S-_)<1.63)||Math.abs(d.x-S)>15||Math.abs(d.z-M)>14)continue;let w=Math.sin(h*1.91+A.t)**6;l(S,.024,M,.209*w,.013,.039,0,13631481)}for(let A of p)if(!(A.time||Math.abs(d.x-A.x)>12||Math.abs(d.z-A.z)>13))for(let S=0;S<5;S++){let M=h+S*2.72,w=(h*.44+S*.21)%1,_=.607+.121*Math.cos(M),E=.038*Math.sin(w*Math.PI);l(A.x+Math.cos(M)*_,.282+1.57*w,A.z+Math.sin(M)*_,E,E*1.91,E,.22,14941695)}for(let A=a.length-1;A>=0;A--){let S=a[A],M=S.kind==="damage"||S.kind==="hurt",w=(h-S.time)/(M?.348:.85);if(w>=1){a.splice(A,1);continue}let _=M?.75*Math.sqrt(w):S.kind==="pulse"?w*4.1:.856;for(let E=0;E<16;E++){let C=E*Math.PI/8+w*(M?.13:1.8),y=M?.97+Math.sin(C)*_:E%5*.141+w*2.5,b=(1-w)*(M?.088:.06);l(S.x+Math.cos(C)*_,y,S.z+(M?(E%5-2)*.206:Math.sin(C)*_),b,b*(M?2.45:1.85),b,M?C+Math.PI/2:.29,E%3?S.color:16774600)}}t.count=f,f&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}return{emit:c,update:u}}var Xc=qt.lerp,tf=new z,Bm=()=>{let n=new wr(-1,1,1,-1,.1,88);return n.position.set(0,0,26),n.lookAt(0,0,0),n};function qc(n,t,e,i,s,r,o=27){let a=o*Math.cos(r);n.position.set(t+a*Math.sin(s),e+o*Math.sin(r),i+a*Math.cos(s)),n.lookAt(t,e,i),n.updateMatrixWorld()}function $c(n,t,e,i){n.left=-(n.right=i*t/e*.5),n.bottom=-(n.top=i*.5),n.updateProjectionMatrix()}function Wr(n,t,e,i=.84,s=Math.PI*2){let r=new Yt(new Si(n-t,n,64,1,0,s),new be({color:e,side:Ve,transparent:!0,opacity:i,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r}function Om(n){let t=matchMedia("(pointer: coarse)").matches||innerWidth<720,e=new ja({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"}),i=new wo,s=Bm();i.background=new Tt("#747da3"),i.fog=new Qa(8618153,28.7,49);let r=Iu(i,!0);e.shadowMap.type=xu,e.shadowMap.enabled=!t;let o=new Ae;i.add(o);let a=Ep(o,t),c=dm(i,r),f=new Ae;f.add(Wr(1,.064,16739412,1),Wr(.91,.032,16773031,1));for(let tt=0;tt<4;tt++){let j=Wr(1.12,.105,16768629,1,.44);j.rotation.z=tt*Math.PI/2-.22,f.add(j)}i.add(f);let l=new Map,u=[],h=[],d=Wr(.48,.072,16777215),p=Wr(.87,.027,16776693),x=mm(),m=wi(.947,.619),g=Wr(1,.063,5760767),A=[],S=Dn(73);for(let tt=0;tt<668;tt++)A.push(S()*76-38,.23+S()*2.12,S()*86-56);let M=new oe;M.setAttribute("position",new zt(A,3));let w=new Ar(M,new As({color:10420213,size:.049,transparent:!0,opacity:.83,depthWrite:!1}));i.add(w,p,x,m,d,g),g.visible=d.visible=!1;let _=new gc,E=new Hn(new z(0,1,0),0),C=new wo,y=Bm(),b=wi(3.74,1.74,.34),R=km(i);C.add(b),Iu(C);let L={weather:!0,quality:t?"low":"high",zoomPercent:100,get zoom(){return xp(this.zoomPercent)},yaw:0,studio:!1,angle:0,pose:"idle",elevation:0},k=0,O=0,v=0,T=-20,F=-20,I,H,nt,X=1.27,ct=.06,V=0;function B(){O=innerWidth,v=innerHeight;let tt=L.quality==="low"?Math.min(1.34,devicePixelRatio):Math.min(1.85,devicePixelRatio);e.setPixelRatio(Math.min(tt,Math.sqrt(32e5/(O*v)))),e.setSize(O,v,!1),e.shadowMap.enabled=L.quality==="high"}B(),window.addEventListener("resize",B);function U(tt,j,at=0){let At=tf.set(tt,at,j).project(s);return{x:O*(1+At.x)/2,y:v*(1-At.y)/2}}function Z(tt,j){return _.setFromCamera({x:2*tt/O-1,y:1-2*j/v},s),_.ray.intersectPlane(E,new z)}function K(tt){d.position.set(tt.x,.143,tt.z),T=k}function rt(tt){R.emit(tt,k),(tt.kind==="pulse"||tt.kind==="heal"||tt.kind==="level")&&(g.position.set(tt.x,.137,tt.z),g.material.color.set(tt.kind==="pulse"?7003903:tt.kind==="heal"?8519596:16768597),F=k)}let lt=tt=>[tt.suit,tt.skin,tt.hairId,tt.haircut,tt.faceId,...tt.gear].join(":");function gt(tt,j){if(H===lt(tt))return;H=lt(tt),I?.dispose(),I=Xu({...tt,studio:!0}),C.add(I.group),b.visible=!1,I.group.rotation.y=.257;let at=Math.min(220,Math.floor(Math.min(O,v)*e.getPixelRatio()));e.setViewport(0,0,at/e.getPixelRatio(),at/e.getPixelRatio()),$c(y,1,1,1.73),qc(y,0,4.641,0,0,.048),e.render(C,y),j.getContext("2d").drawImage(n,0,n.height-at,at,at,0,0,j.width,j.height),e.setViewport(0,0,O,v),b.visible=!0}function Lt(tt,j,at){let At=j.width,mt=j.height,N=Math.min(1,n.width/At,n.height/mt),P=e.getPixelRatio();e.setViewport(0,0,At*N/P,mt*N/P);let Y=at?.close;$c(y,At,mt,Y?2.48:at?6.1:Math.max(6.41,3.86*mt/At)),qc(y,0,Y?4.41:2.65,0,0,at?.12:L.elevation||.065),I.group.rotation.y=at?.angle??L.angle,zc(I,L.pose,k,tt,k*.98%1),e.render(C,y);let it=j.getContext("2d");it.clearRect(0,0,At,mt),it.drawImage(n,0,n.height-mt*N,At*N,mt*N,0,0,At,mt),e.setViewport(0,0,O,v)}function Ct(tt,j,at,At,mt){k+=j,gt(tt,at),Lt(j,At,mt)}function Dt(){let{mesh:tt,bones:j,group:at}=I,At=tt.geometry,mt=At.userData.modules;for(let N of ce){let P=$e(N),Y=document.querySelector('[data-hand="'+P+'"]');if(!Y||Y.dataset.outfit===H)continue;let it=mt["Jacket_Sleeve_"+P][0],ut=(mt["Glove_"+P]??mt["Hand_"+P]).at(-1),ot=new Map,Pt=(bt,Gt,Wt,ee)=>{let W=j[bt].rotation;ot.set(W,W.clone()),W.set(Gt,Wt,ee,"ZXY")},yt=at.rotation.y;at.rotation.y=0,Pt("hip",0,0,0),Pt("chest",0,0,0),Pt("arm"+N,.26,-N*.28,N*2.74),Pt("elbow"+N,0,0,0),Pt("hand"+N,.16,-N*.11,N*.12),Pt("grip"+N,0,0,-N*1.12);for(let bt of zs)Pt(bt+"_"+P+"_Tip",0,0,-N*.61);Pt("Thumb_"+P,-.05,0,-N*.09);let Et=j["hand"+N].getWorldPosition(tf),Zt=Y.width,dt=Y.height,J=e.getPixelRatio(),ft=Math.min(1,n.width/Zt,n.height/dt);e.setViewport(0,0,Zt*ft/J,dt*ft/J),$c(y,Zt,dt,1.56),qc(y,Et.x-N*.244,Et.y-.36,Et.z,0,0),At.setDrawRange(it.start,ut.start+ut.count-it.start),b.visible=!1,e.render(C,y);let Ut=Y.getContext("2d");Ut.clearRect(0,0,Zt,dt),Ut.drawImage(n,0,n.height-dt*ft,Zt*ft,dt*ft,0,0,Zt,dt),Y.dataset.outfit=H,At.setDrawRange(0,1/0),b.visible=!0,at.rotation.y=yt;for(let[bt,Gt]of ot)bt.copy(Gt);e.setViewport(0,0,O,v)}}function G(tt,j,at,At,mt){let N=tt.players.find(J=>J.id===j);if(!N)return;k+=at,c(N,tt.sky,k,at,L),o.visible=w.visible=!N.area,gt(N,At),L.studio&&mt&&Lt(at,mt),document.querySelector(".tablet[open]")&&Dt(),(!l.has(j)||nt!==j)&&(nt=j,X=N.x+1.28,ct=N.z-.11);for(let[J,ft]of l)tt.players.some(Ut=>Ut.id===J)||(ft.dispose(),l.delete(J));let P=1-Math.exp(-at*20);for(let J of tt.players){let ft=l.get(J.id),Ut=Vt(N,J),bt=L.quality==="low"?2:j===J.id?0:Ut<(ft?.lod===1?10:8)?1:2,Gt=!!J.tablet&&J.pose==="idle"&&!J.dead,Wt=J.pose==="gather"&&J.gear.some(Ht=>Ht===14||Ht===15),ee=lt(J)+":"+bt+":"+Gt+":"+Wt;(!ft||ft.style!==ee)&&(ft?.dispose(),ft=Xu({...J,gear:Wt?J.gear.filter(Ht=>Ht!==14&&Ht!==15):J.gear,lod:bt,holding:Gt}),ft.mode==="scan"&&!Gt&&(ft.reader=Am(ft,i)),ft.lod=bt,ft.style=ee,ft.tilt=.24,ft.group.scale.setScalar(.515),ft.group.rotation.y=J.yaw,ft.group.position.set(J.x,0,J.z),ft.group.add(wi(3.36,1.85,.44)),l.set(J.id,ft),i.add(ft.group));let W=ft.group;if(W.visible=J.id===j||Ut<Math.max(18,24/L.zoom),!W.visible)continue;let St=J.yaw-W.rotation.y;W.rotation.y+=Math.atan2(Math.sin(St),Math.cos(St))*P;let st=Vt(J,W.position)>2.6;W.position.x=Xc(W.position.x,J.x,st?1:P),W.position.z=Xc(W.position.z,J.z,st?1:P),W.position.y=Math.abs(J.z-we(J.x))<2.37&&Ln.some(Ht=>Math.abs(J.x-Ht)<1.55)?.11:0;let ht=Im(ft,J,i,at,V),vt=J.dead?"death":J.hit>0&&J.pose!=="attack"&&J.pose!=="gather"?"hit":ht?ft.fold>.32?"walk":"cast":Gt?"tablet":J.pose;ft.punchStep=J.punchStep,ft.reader&&(ft.reader.device.visible=vt!=="gather");let Mt=J.time?1-J.action/J.time:0;(vt==="gather"||vt==="attack"&&(Nn[ft.mode]||ft.punchStep!=null))&&J.time?(ft.remaining!==J.action&&(ft.remaining=J.action,ft.sampleTime=k),Mt=Math.min(1,Mt+Math.min(.05,k-ft.sampleTime)/J.time)):ft.remaining=null,zc(ft,vt,vt==="walk"||vt==="run"?k*1.3:k,at,ht?ft.fold*2:J.dead?Math.min(1,(3-J.dead)*1.34):Mt),ft.reader?ft.readerProgress=vt==="attack"?Mt:0:qp(ft,vt,Mt),ft.mesh.material.color.setRGB(1,J.hit>0?.48:1,J.hit>0?.41:1)}let Y=l.get(j).group,{x:it,y:ut,z:ot}=Y.position,Pt=Math.max(8.68,Math.min(10.58,16.4*v/O),O/v<.74?11.6:10.18)/L.zoom;$c(s,O,v,Pt);let yt=Math.max(0,Pt-24);i.fog.near=28.7+yt,i.fog.far=49+yt+Math.max(0,Pt-11);let Et=Math.max(19,Math.hypot(s.right,s.top*1.94)+4),Zt=L.yaw-V;V+=Math.atan2(Math.sin(Zt),Math.cos(Zt))*(1-Math.exp(-at*9)),qc(s,it,1.127,ot,V,.543,27+yt),N.area||a(it,ot,V,s.right,s.top),f.visible=!1,r.position.set(it-8,14,ot+7),r.target.position.set(it,0,ot),p.position.set(it,ut+.015,ot),p.visible=!N.dead,p.scale.setScalar(1+.042*Math.sin(k*2.53));let dt=Math.hypot(X-it,ct-ot)>8?1:1-Math.exp(-at*4);X=Xc(X,it+1.339*Math.cos(V),dt),ct=Xc(ct,ot-.089-1.339*Math.sin(V),dt),x.position.set(X,1.474+.097*Math.sin(k*2.43),ct),x.rotation.set(.02,V-.349+.17*Math.sin(k*1.51),.095*Math.cos(k*2.43)),m.position.set(X,ut+.017,ct),g.visible=k-F<.68,g.scale.setScalar(.83+(k-F)*5.77),g.material.opacity=Lr(1-(k-F)*1.5,0,1),d.visible=k-T<1,d.material.opacity=Lr(1-(k-T),0,1),d.scale.setScalar(1+Math.sin((k-T)*9)*.218),w.position.set(Math.sin(k*.65)*.38,Math.cos(k*.83)*.33,0);for(let J of tt.enemies){if(Vt(N,J)>Et+2&&!u[J.id])continue;u[J.id]||(u[J.id]=xm(J.species,J.elite),i.add(u[J.id].group),u[J.id].group.position.set(J.x,0,J.z));let ft=u[J.id],{group:Ut}=ft,bt=Ut.visible;if(Ut.visible=!N.area&&(J.hp>0||J.dead>J.respawn-.45)&&Vt(N,J)<Et,!Ut.visible)continue;let Gt=Vt(Ut.position,J);Ut.position.lerp(tf.set(J.x,0,J.z),!bt||Gt>3?1:P),gm(ft,J,at,k,Gt*P),J.hp&&J.id===N.selected&&(f.visible=!0,f.position.copy(Ut.position),f.position.y=.068,f.scale.setScalar((J.elite?1.3:1)*(1+.04*Math.sin(k*5))),f.rotation.y=k*.8)}for(let J of tt.players){let ft=l.get(J.id);ft.reader?.update(ft.readerProgress,u[J.beam??J.aim],s,J.beam!=null)}for(let J of tt.nodes){if(!h[J.id]){let ft=h[J.id]=_m();i.add(ft),ft.position.set(J.x,0,J.z)}h[J.id].visible=!N.area&&J.time<=0&&Vt(N,J)<Et,h[J.id].material.emissive.setScalar(.056+.039*Math.sin(k*3+J.id))}R.update(k,N,tt.nodes,l.get(j).bones.chest,Y.position,s),e.render(i,s)}function _t(tt,j,at){let At=l.get(tt)?.camp;return At?(_.setFromCamera({x:2*j/O-1,y:1-2*at/v},s),!!_.intersectObject(At.children[0]).length):!1}return{onTent:_t,draw:G,dress:Ct,options:L,resize:B,place:U,unproject:Z,markerAt:K,effect:rt,actors:l,renderer:e}}var vM=["#ffe9d6","#ffc639","#ff686e","#ff953d","#c3ea36","#4ce1be","#66bcff","#b687fa","#de6df0","#ff8fcb"],yM=0;function zm(n,t){let e=t.text.replace(/^[−-]/,"");if(!/^\d+$/.test(e))return;let i=t.overload?"overload":t.critical?"critical":"",s=t.kind==="hurt"||!!i;n.classList.add("clayHit"),n.setAttribute("aria-label",(i==="overload"?"\u0E42\u0E2D\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E42\u0E2B\u0E25\u0E14! ":i?"\u0E04\u0E23\u0E34\u0E15\u0E34\u0E04\u0E2D\u0E25! ":"")+t.text);let r=document.createElement("span");r.className="clayDigits",t.hand!=null&&(r.style.translate=t.hand?"calc(55% + .35em) .15em":"calc(-55% - .35em) -.15em"),r.setAttribute("aria-hidden","true");let o=new Map,a=e.length>1?++yM:0;for(let[c,f]of[...e].entries()){let l=document.createElement("span"),u=o.get(f)||0;if(o.set(f,u+1),l.style.setProperty("--x",-.75*Number(f)+"em"),a){let h=.052+.065*((a*.618034+c*.381966+c*c*.073)%1);l.style.top=((a+c)%2?-h:h).toFixed(4)+"em"}l.style.setProperty("--delay",c*Math.min(48,300/e.length)+"ms"),l.style.setProperty("--clay",s?"#ff972b":vM[f]),u&&!s&&(l.style.filter="hue-rotate("+u*137+"deg) saturate(1.15) brightness(1.34)"),r.append(l)}if(s&&r.classList.add("warm"),i){let c=document.createElement("span");c.className="clayBadge "+i,r.append(c),r.classList.add(i)}n.replaceChildren(r)}var MM={dice:'<g transform="rotate(-13 16 16)"><rect x="4" y="4" width="24" height="24" rx="6"/><path stroke-width="4" d="M10.5 10.5h.1m10.9 0h.1M16 16h.1m-5.6 5.5h.1m10.9 0h.1"/></g>',inspect:'<circle cx="13" cy="13" r="9"/><path d="m20 20 8 8M9 13h8m-4-4v8"/>',auto:`<path class="play" fill="currentColor" d="M10 6 26 16 10 26Z"/>
    <g class="pause">
      <circle cx="16" cy="16" r="14" opacity=".22"/>
      <circle class="spinner" cx="16" cy="16" r="14" stroke-dasharray="56 32"/>
      <path stroke-width="4.5" d="M12 10.5v11m8-11v11"/>
    </g>`,back:'<path d="m20 7-9 9 9 9"/>',rotate:'<path d="M5 15a11 11 0 1 1 3 9M4 6v10h10"/>',heart:'<path fill="white" stroke="none" d="M16 28 4 17C-5 6 10-2 16 8 22-2 37 6 28 17Z"/>',next:'<path d="m12 7 9 9-9 9"/>',close:'<path d="m8 8 16 16M8 24 24 8"/>',bag:'<path d="M12 7V5q0-3 4-3t4 3v2M5 17H3v8q0 2 4 2m20-10h2v8q0 2-4 2"/><rect fill="#f5b76a" x="6" y="7" width="20" height="22" rx="6"/><path fill="#ffe8ad" d="M10 26v-6q0-2 3-2h6q3 0 3 2v6z"/><path d="M13 13h6"/>',skills:'<path fill="#9c93ee" d="m14 3 3.4 9.6L27 16l-9.6 3.4L14 29l-3.4-9.6L1 16l9.6-3.4Z"/><path d="M25 2v7m-3.5-3.5h7M25 23v6m-3-3h6"/>',sit:'<path fill="#efac6e" d="M2 26 13 6l8 20Z"/><path fill="#fff0cd" d="M13 6h8l9 20h-9z"/><path fill="#66496a" d="M8 26l5-12 3 12Z"/>',blade:'<path fill="#b9f7fa" d="M9 20 23 4l6-1-1 7-15 14Z"/><path d="M6 17l10 10M4 28l7-7"/>',stand:'<circle cx="16" cy="5" r="3"/><path d="M16 9v10L11 29M16 19l5 10M8 17l8-6 8 6"/>',chat:'<path d="M28 16c0 7-6 11-12 11q-3 0-5-1l-7 2 2-6q-3-3-3-7C3 0 28 0 28 16Z" fill="#a6dbed"/><path d="M10 16h.2m5.6 0h.2m5.6 0h.2" stroke-width="3.5"/>',audio:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="M21 11q5 5 0 10m4-14q9 9 0 18"/>',mute:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="m22 13 7 7m0-7-7 7"/>',settings:'<path d="m13 3 6 0 1 3 3 2 3-.5 3 5-2.5 3v2l2.5 3-3 5-3-.5-3 1.5-1 3h-6l-1-3L9 25l-3 .5-3-5 2.5-3v-3L3 12l3-5 3 .5L12 6Z"/><circle cx="16" cy="16" r="4.5"/>',crystal:'<g stroke="#264c72" stroke-width="1.4"><path fill="#a495f2" d="m3 14 2-4 6 3 5 15-10-4Z"/><path fill="#55bde6" d="M8 10 18 2l6 7-6 20-7-2Z"/><path stroke="none" fill="#c9fcff" d="m10 10 7-6-2 9-3 11Z"/><path stroke="none" fill="#89f5fc" d="m17 13 5-4-4-5Z"/><path fill="#81e9e4" d="m19 19 9-5 1 8-11 7Z"/></g><path stroke="white" stroke-width="1.5" d="M5 3v5M2.5 5.5h5M27 6v4m-2-2h4"/>',heal:'<path d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8Z" stroke="white" fill="white"/><path stroke="#c2ffe0" d="M25 3v4m-2-2h4M5 25v3m-1.5-1.5h3"/>',pulse:'<path d="m16 3 3 9 9 4-9 3-3 10-3-10-9-3 9-4Z" stroke="white" fill="white"/><path stroke="#c4faff" stroke-width="2" d="M4 11a13 13 0 0 1 7-7m10 0a13 13 0 0 1 7 7m0 10a13 13 0 0 1-7 7m-10 0a13 13 0 0 1-7-7"/>',fist:'<g transform="rotate(28 16 16)" stroke="#b74738" stroke-width="1.26" fill="#fff7e8"><path d="M7 19V9q0-3 4-2 1-4 5-2 4-3 6 1 4-1 4 3v9l-4 5v4H10v-4Z"/><path d="M11.2 7v5m5-7v7m5.3-6v7M10 23q-5-3-5-9 0-2 2-2h8q2 0 2 2 0 3-6 3 3 2 3 4"/><path fill="#ffe798" d="M9 23h14v5H9z"/></g><path d="m6 6 2 3M3 12l3 1M11 3v2" stroke="#ffe196" stroke-width="2"/>'};function Ce(n){return'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+MM[n]+"</svg>"}function Hm(){document.querySelectorAll("[data-icon]").forEach(n=>n.insertAdjacentHTML("afterbegin",Ce(n.dataset.icon)))}var bM=["tent","menu","bag","settings","character","skills","quest","party","guild","sun","moon","wind","clear","rain","snow","palette"],Vm=["show","hide"];function Ws(n){if(Vm.includes(n))return`<span aria-hidden="true" class="hudIcon toggle" style="background-position:${Vm.indexOf(n)*100}% 0"></span>`;let t=bM.indexOf(n);return`<span aria-hidden="true" class="hudIcon" style="background-position:${t%4*100/3}% ${Math.floor(t/4)*100/3}%"></span>`}var Yc=30,Xr=45,SM=1.05,ef=(n,t)=>Vt(n,t)<=SM&&Ir(n,t);function wM(n,t,e){if(t===1)return{x:n.x,z:n.z};let i=e.length*Math.PI*2/t;for(let s of[.85,1.25,.44,.18])for(let r=0;r<24;r++){let o=i+Math.PI/12*r,a={x:n.x+Math.cos(o)*s,z:n.z+Math.sin(o)*s};if(Qe(a.x,a.z)&&Ir(n,a)&&e.every(c=>Vt(c,a)>s*.66))return a}return{x:n.x,z:n.z}}function Gm(n,t){let e=new Map,i=0,s=0,r=u=>Math.max(s-u.born,(t()-u.stamp)/1e3);function o(u,h){let d=[];for(let A of n.drops)if(A.monster===u.type){let S=A.chance*Rm(n.monsters[u.type],h)/100,M=Math.floor(S)+ +(Math.random()<S%1);for(let w=0;w<M;w++)d.push(A.item)}if(!d.length)return;let p=null,x=0;for(let[A,S]of u.contributors)S>x&&(p=A,x=S);let m=t(),g=[];for(let A of d){let S=++i,M=wM(u,d.length,g);g.push(M),e.set(S,{id:S,...M,items:[{item:A,count:1}],owner:p,born:s,stamp:m})}}function a(u){s+=u;for(let h of e.values())r(h)>=Xr-1e-8&&e.delete(h.id)}function c(u,h){if(!u||h.area||h.dead)return!1;let d=r(u);return d<Xr-1e-8&&(u.owner===h.id||d>=Yc-1e-8)}function f(u,h=0){let d=8,p=null;for(let x of e.values()){let m=Vt(u,x);m<=d&&r(x)>=h&&c(x,u)&&(d=m,p=x)}return p}function l(){let u=[];for(let h of e.values()){let d=Math.ceil(Xr-r(h)-1e-8);d>0&&u.push({id:h.id,x:h.x,z:h.z,items:h.items,seconds:d,owner:d>Xr-Yc?h.owner:null})}return u}return{piles:e,drop:o,step:a,available:c,nearest:f,snapshot:l}}var qr=n=>60+(n-1)*36;var o3=It.skills.map(n=>n.cooldown),a3=It.monsters.map(n=>n.name),c3=It.skills.map(n=>n.name);var Wm=(n,t,e=1/0)=>t.reduce((i,s)=>s.hp>0&&Vt(n,s)<(i?Vt(n,i):e)?s:i,null),Xs=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z),Ko=(n,t)=>n+Math.random()*(t-n),Xm={suit:4,skin:4,hairId:3,haircut:Br.length,faceId:Or.length},qm=Object.keys(Xm),jo=n=>typeof n=="string"&&/^[\p{L}\p{M}0-9_]{2,14}$/u.test(n),nf={skillLevel:1,skillExp:0,tent:0,worldUntil:0,party:"",guild:"",config:null,stats:null,stock:null,vault:null,offlineSince:0,bytes:0,tokens:0,name:"REO",job:0,haircut:0,faceId:0,issued:!1,lv:1,xp:0,sp:0,stone:0,research:0,ranks:[1,1,1],suit:0,skin:0,hairId:0,gear:Fc,owned:Array.from({length:11},(n,t)=>t),kills:0,cores:0,cleared:[0,0,0]};function $m(n={}){let t={...nf,...n},e={name:t.name==="PHOENIX"?"REO":t.name,gear:[...t.gear]};for(let i of qm)e[i]=t[i];return e}function TM(n){let{bytes:t,tokens:e,path:i,dir:s,task:r,auto:o,contrib:a,pendingHit:c,pendingRoll:f,moveTTL:l,cursor:u,retaliate:h,offlineSince:d,chatAt:p,searchAt:x,planAt:m,picking:g,comboUntil:A,...S}=n;return c?.mode==="scan"&&(S.aim=c.id),S}function sf(n){let t={};for(let e of Object.keys(nf))t[e]=n[e];return t}var AM={roll:Math.random};function rf(n=It,t=Date.now,e=!1,i=()=>AM.roll()){let s=Ju(t()),r=0,o=new Map,a=Gm(n,t),c=n.nests??Lu,f=(n.deposits??Ec).map(([v,T,F=12],I)=>({x:v,z:T,id:I,item:F,duration:Ip[F]??2,time:0})),l=[];for(let[v,T]of c.entries()){let[,,F,I]=T,H=F*2+I,nt=n.monsters[H],X=nt.hp,{x:ct,z:V}=Du(T,nt.zone,l,f);l.push({id:v,x:ct,z:V,max:X,hp:X,type:H,species:F,elite:I,element:nt.element,level:nt.level,respawn:nt.respawn,homeX:ct,homeZ:V,yaw:Ko(-1,1),cool:1,dead:0,hit:0,contributors:new Map,target:null,roam:null,pause:Ko(.3,3),walking:!1})}let u=[];function h(v,T={}){let F={...nf,ranks:[1,1,1],...T,id:v,x:0,z:0,yaw:.22,cd:n.skills.map(()=>0),itemCD:{},area:0,ward:0,boost:0,wardTime:0,boostTime:0,running:!1,selected:null,cursor:{active:0,buff:0,item:0},retaliate:null,searchAt:0,planAt:0,pose:"idle",sit:!1,action:0,hit:0,dead:0,path:[],dir:null,task:null,mining:null,auto:null,moveTTL:0,walk:0,time:0};F.name==="PHOENIX"&&(F.name="REO");for(let[I,H]of[["scandium","bytes"],["yttrium","tokens"]])T[H]==null&&Number.isFinite(T[I])&&(F[H]=T[I]),delete F[I];return F.owned=[...new Set(F.owned.filter(I=>Number.isInteger(I)&&n.items[I]?.slot))],F.gear=[...new Set(F.gear.filter(I=>F.owned.includes(I)&&es(I,F.job)))],F.cleared=[...F.cleared],F.ranks=n.skills.map(I=>F.ranks[I.id]??1),F.config=Zo(F.config??{},n),F.stock={17:5,18:5,19:2,...F.stock},F.vault={...F.vault},F.stats=Pp(F.stats,F.lv),F.energy=_n(F),F.hp=xn(F),o.set(v,F),F}function d(v,T,F="info",I=v.x,H=v.z,nt,X){u.push({id:v.id,text:T,kind:F,x:I,z:H,hand:nt,...X,...["damage","pulse"].includes(F)?{area:v.area}:{privateTo:v.id}})}function p(v,T){let[F,I]=T.elite?[3,5]:[1,2],H=T.level*(F+Math.min(I-F,Math.floor(i()*(I-F+1))));v.bytes+=H,d(v,"+"+H+" Bytes","byte",T.x,T.z,void 0,{total:v.bytes})}function x(v,T){v.xp+=T,d(v,"+"+T+" XP","xp");let F=Math.ceil(T/2);for(v.skillExp+=F,d(v,"+"+F+" Skill EXP","skillxp");v.skillExp>=Vs(v.skillLevel);)v.skillExp-=Vs(v.skillLevel),v.skillLevel++,v.sp++,d(v,"Skill Lv. "+v.skillLevel+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25","level");for(;v.xp>=qr(v.lv);)v.xp-=qr(v.lv),v.lv++,v.sp++,v.energy=_n(v),v.hp=xn(v),d(v,"\u0E40\u0E25\u0E40\u0E27\u0E25 "+v.lv+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25 \u0E41\u0E25\u0E30 "+(Math.floor((v.lv-1)/5)+6)+" \u0E41\u0E15\u0E49\u0E21\u0E04\u0E48\u0E32\u0E2A\u0E16\u0E32\u0E19\u0E30","level")}function m(v){v.pose==="gather"&&(v.mining=null,v.picking=null,v.action=0,v.pose="idle"),v.dir=null,v.path=[],v.task=v.auto=null,v.sit=!1}function g(v,T,F){v.pose=T,v.action=v.time=F,v.sit=!1}function A(v,T,F,I=v.config.storage){I?v.vault[T]=(v.vault[T]??0)+F:T===13?v.cores+=F:T===12?v.stone+=F:v.stock[T]=(v.stock[T]??0)+F,d(v,n.items[T].name+" +"+F+(I?"  \u2192 \u0E04\u0E25\u0E31\u0E07":""),"loot")}function S(v,T,F,I,H){if(!T.hp)return;let nt=H===1&&v.pendingRoll?v.pendingRoll:kp(v,n.monsters[T.type],F,n,i);if(v.pendingRoll=H===0?nt:null,nt.text){H!==1&&d(v,nt.text,"immune",T.x,T.z),T.target=v.id;return}let X=ju(nt.base,I,T.element),ct=H===0?Math.ceil(X/2):H===1?Math.floor(X/2):X;if(!ct){d(v,"\u0E44\u0E23\u0E49\u0E1C\u0E25","immune",T.x,T.z);return}if(T.contributors.set(v.id,(T.contributors.get(v.id)??0)+Math.min(ct,T.hp)),T.hp=Math.max(0,T.hp-ct),T.hit=.24,T.target=v.id,d(v,"\u2212"+ct,"damage",T.x,T.z,H,nt.flag),T.hp===0){let V=n.monsters[T.type];T.dead=V.respawn,a.drop(T,s);for(let B of T.contributors.keys()){let U=o.get(B);U&&!U.dead&&Vt(U,T)<12&&(e||u.push({kind:"defeat",id:U.id,privateTo:U.id,x:T.x,z:T.z,element:T.element,elite:T.elite}),x(U,V.xp),p(U,T),U.kills++)}T.contributors.clear()}}function M(v,T,F){v.task=T,v.path=Fo(v,F),v.planAt=r+.35,v.dir=null,v.sit=!1}function w(v,T){if(!T||v.dead)return;let{cmd:F,id:I}=T;if(F==="pickup"){let H=a.piles.get(I);if(!a.available(H,v)){m(v),v.running||d(v,H?"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E22\u0E31\u0E07\u0E2A\u0E07\u0E27\u0E19\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E17\u0E33\u0E14\u0E32\u0E40\u0E21\u0E08\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14":"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E16\u0E39\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32\u0E41\u0E25\u0E49\u0E27");return}if(!ef(v,H)){(v.task?.cmd!=="pickup"||v.task.id!==I||!v.path.length)&&M(v,T,H);return}m(v),v.yaw=Xs(v,H),v.picking=I,g(v,"gather",.62)}else if(F==="collect"){let H=f[I];if(!H||H.time){v.task=null;return}if(Vt(v,H)>1.8)return M(v,T,H);m(v),v.mining=I,v.yaw=Xs(v,H),g(v,"gather",H.duration)}else if(F==="lab"){if(Vt(v,ue)>2.12)return M(v,T,ue);m(v);let H=n.quests[0];if(v.stone<H.goal)return d(v,"\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A "+H.goal+" \u0E01\u0E49\u0E2D\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22");v.stone-=H.goal,v.cleared[0]++,v.research++,g(v,"cast",.8),x(v,H.xp),d(v,"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08  \u2022  +"+H.xp+" XP","loot")}else if(F==="attack"){let H=T.skill??0,nt=l[I];if(!nt?.hp||v.area){m(v),v.selected=null;return}v.selected=nt.id;let X=ks(v),ct=H===1?4.2:H===5?5:Bu(X);if(Vt(v,nt)>ct||Yn(v)||Zn(v)!==Zn(nt)){!v.path.length||r>=v.planAt&&Vt(v.path.at(-1),nt)>.85?M(v,T,nt):v.task=T;return}if(v.path=[],v.dir=null,v.task=T,!_(v,H)||v.action>0)return;m(v),v.yaw=Xs(v,nt),E(v,H);let V=Ci(v,H,n),B=Kn(v).aspd;if(H)if(g(v,"cast",.62),d(v,"","pulse"),H===1)for(let U of l)v.running&&!y(v,U)||Vt(v,U)<4.4&&Zn(v)===Zn(U)&&S(v,U,H,V);else S(v,nt,H,V);else{let U=X==="punch"&&!v.job;g(v,"attack",(U?.6:.495)/B),v.cd[0]/=B,U?(v.punchStep=r<v.comboUntil&&v.punchStep===0?1:0,v.comboUntil=r+1.25,v.pendingHit={id:nt.id,mode:X,element:V,hand:0}):Nn[X]?v.pendingHit={id:nt.id,mode:X,element:V}:S(v,nt,0,V),nt.hp&&!v.running&&Ii(V,nt.element)&&(v.auto=nt.id)}}}function _(v,T){return v.cd[T]<=.01&&v.energy>=n.skills[T].cost}function E(v,T){v.cd[T]=n.skills[T].cooldown,v.energy-=n.skills[T].cost}function C(v,T,F=!1){if(v.action>0||(F?!Hs.includes(T)||!v.stock[T]||v.itemCD[T]>0:![2,3,4].includes(T)||!_(v,T)))return!1;let I=F?n.items[T].value:Bs(v,T,n);if(T===2||T===17){if(v.hp>=xn(v))return!1;let H=Math.min(xn(v)-v.hp,I);v.hp+=H,d(v,"+"+Math.ceil(H),"heal")}else if(T===3||T===18){if(v.energy>=_n(v))return!1;let H=Math.min(_n(v)-v.energy,I);v.energy+=H,d(v,"+"+Math.ceil(H)+" SP","heal")}else if(T===4){if(v.wardTime>0)return!1;v.ward=I,v.wardTime=30}else{if(v.boostTime>0)return!1;v.boost=I,v.boostTime=60}return F?(v.stock[T]--,v.itemCD[T]=n.items[T].cooldown):(E(v,T),g(v,"cast",.57)),!0}function y(v,T){return v.config.all||v.config.targets.includes(T.type)||v.config.counter&&T.id===v.retaliate&&T.target===v.id}function b(v){let T=v.config;for(let V of Yo){let{id:B,at:U}=T.recovery[V],Z=V.startsWith("hp")?v.hp/xn(v):v.energy/_n(v);if(B!==null&&Z*100<=U&&C(v,B,V.endsWith("Item")))return}if(T.pickup){if(v.task?.cmd==="pickup"){if(a.available(a.piles.get(v.task.id),v))return w(v,v.task);m(v)}let V=a.nearest(v,.45);if(V)return w(v,{cmd:"pickup",id:V.id})}let F=Ci(v,0,n),I=(V,B)=>Ii(n.skills[B].element??F,V.element)>0,H=V=>V?.hp&&y(v,V)&&(T.mode!==1&&I(V,0)||T.mode!==0&&T.active.some(B=>B!==null&&I(V,B))),nt=l[v.retaliate],X=T.counter&&nt?.target===v.id&&H(nt)?nt:l[v.selected];if(!H(X)){if(r<v.searchAt)return;if(X=Wm(v,l.filter(H)),!X){v.searchAt=r+.5,m(v),v.selected=null;return}}X.id!==v.selected&&(m(v),v.selected=X.id);for(let V of["buff","item"]){if(V==="buff"?v.wardTime>0:v.boostTime>0)continue;let B=Ku(v,V,U=>C(v,U,V==="item"));if(B){v.cursor[V]=(B.index+1)%10;return}}let ct=T.mode!==0&&Ku(v,"active",V=>_(v,V)&&I(X,V));if(!ct&&(T.mode===1||!I(X,0))){v.path=[];return}w(v,{cmd:"attack",id:X.id,skill:ct?ct.id:0}),ct&&v.cd[ct.id]>0&&(v.cursor.active=(ct.index+1)%10)}function R(v,T){let F=t(),I=T.channel??"area";if(typeof T.text!="string"||!["world","area","party","guild"].includes(I))return;let H=["party","guild"].includes(I),nt=H?v[I]:void 0;if(H&&!nt)return;let X=T.text.replace(/[\u0000-\u001f]/g," ").trim().slice(0,100);if(X){if(I==="world"){if(F<v.worldUntil)return d(v,"\u0E41\u0E0A\u0E17\u0E42\u0E25\u0E01\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 "+Math.ceil((v.worldUntil-F)/1e3)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35");v.worldUntil=F+3e5}else if(F-(v.chatAt??-1/0)<850)return;v.chatAt=F,u.push({id:v.id,kind:"chat",channel:I,area:v.area,group:nt,name:v.name,text:X})}}function L(v,T){if(!v||!T)return;if(T.cmd==="tablet"){v.tablet=T.open===!0;return}let{cmd:F,id:I}=T;if(F==="say")return R(v,T);if(F==="config"&&T.config&&typeof T.config=="object"){v.config=Zo(T.config,n),v.running&&(m(v),v.selected=null,v.searchAt=0,v.config.mode===1&&!v.config.active.some(H=>H!==null)&&(v.running=!1,d(v,"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 Active Skills \u0E01\u0E48\u0E2D\u0E19")));return}if(F==="tent"&&Number.isInteger(I)&&Gs[I]&&(v.tent=I),F==="withdraw"&&[12,13,...Hs].includes(I)&&v.vault[I]){let H=v.vault[I];I===12?v.stone+=H:I===13?v.cores+=H:v.stock[I]+=H,delete v.vault[I],d(v,"\u0E16\u0E2D\u0E19 "+n.items[I].name+" \xD7 "+H,"loot")}if(!v.dead){if(F==="auto"&&typeof T.on=="boolean"){if(v.area&&T.on)return d(v,"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E21\u0E2D\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07");if(T.on&&v.config.mode===1&&!v.config.active.some(H=>H!==null))return d(v,"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 Active Skills \u0E01\u0E48\u0E2D\u0E19");m(v),v.running=T.on,v.selected=null,v.searchAt=0;return}if(F==="pickup"&&!v.area&&(I===void 0||Number.isSafeInteger(I))){if(v.pose==="gather"&&v.mining===null)return;let H=I??a.nearest(v)?.id;return H===void 0?d(v,"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E14\u0E49\u0E43\u0E01\u0E25\u0E49 \u0E46"):(v.running=!1,v.selected=null,m(v),w(v,{cmd:F,id:H}))}if(["go","move","sit","home","attack","collect","lab","job"].includes(F)&&(v.running=!1,v.selected=null),v.area&&["attack","collect","lab"].includes(F))return d(v,"\u0E01\u0E25\u0E31\u0E1A\u0E1C\u0E48\u0E32\u0E19\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E17\u0E34\u0E28\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E01\u0E48\u0E2D\u0E19");if(F==="use"||F==="heal"){C(v,F==="heal"?2:I,T.item===!0)||d(v,"\u0E22\u0E31\u0E07\u0E43\u0E0A\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u2022 \u0E15\u0E23\u0E27\u0E08\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E25\u0E30\u0E04\u0E39\u0E25\u0E14\u0E32\u0E27\u0E19\u0E4C");return}if(F==="job"&&(I===0||I===1)&&I!==v.job){m(v),v.punchStep=void 0,v.job=I,I&&!v.issued&&(v.owned.push(14,15,16),v.issued=!0),v.gear=v.gear.filter(H=>es(H,I));for(let H of I?[v.owned.includes(15)?15:14,16]:[5,6])v.owned.includes(H)&&v.gear.push(H);v.gear.sort((H,nt)=>H-nt)}if(F==="discard"&&T.confirm===!0&&Number.isInteger(I)&&(I===12&&v.stone?v.stone--:I===13&&v.cores?v.cores--:Hs.includes(I)&&v.stock[I]?v.stock[I]--:v.owned.includes(I)&&es(I,v.job)&&(v.gear=v.gear.filter(H=>H!==I),v.owned=v.owned.filter(H=>H!==I))),F==="gear"&&es(I,v.job)&&Number.isInteger(I)&&v.owned.includes(I)&&typeof T.equip=="boolean"){let H=n.items[I].slot;H==="Mainhand-Gear"&&(v.punchStep=void 0),v.gear=v.gear.filter(nt=>n.items[nt].slot!==H),T.equip&&v.gear.push(I),v.gear.sort((nt,X)=>nt-X)}if(F==="claim"&&(I===1||I===2)){let H=n.quests[I];if(v[H.field]<H.goal)return;v[H.field]-=H.goal,v.cleared[I]++,x(v,H.xp),I===2&&!v.owned.includes(11)&&(v.owned.push(11),d(v,"\u0E1B\u0E25\u0E14\u0E25\u0E47\u0E2D\u0E01 Aether Ring","loot"))}if(F==="look"){for(let H of qm)Number.isInteger(T[H])&&T[H]>=0&&T[H]<Xm[H]&&(v[H]=T[H]);jo(T.name)&&(v.name=T.name)}if(F==="respec"&&T.confirm===!0){v.stats=ko(),v.hp=Math.min(v.hp,xn(v)),v.energy=Math.min(v.energy,_n(v)),d(v,"\u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15\u0E41\u0E15\u0E49\u0E21\u0E04\u0E48\u0E32\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E41\u0E25\u0E49\u0E27 \u2022 \u0E04\u0E37\u0E19 "+Fs(v)+" \u0E41\u0E15\u0E49\u0E21");return}if(F==="stat"&&Ki.includes(T.key)&&(T.n===void 0||Number.isInteger(T.n))){let H=Number.isInteger(T.n)?Math.max(1,Math.min(ji,T.n)):1;for(let nt=0;nt<H&&v.stats[T.key]<ji&&Fs(v)>=Bo(v.stats[T.key]);nt++)v.stats[T.key]++;return}if(F==="up"&&Number.isInteger(I)&&I>=0&&I<n.skills.length&&v.sp>0&&v.ranks[I]<n.skills[I].max_rank&&(v.ranks[I]++,v.sp--,d(v,n.skills[I].name+" Lv. "+v.ranks[I],"loot")),F==="sit"){let H=!v.sit;m(v),v.sit=H,H&&(v.action=0)}if(F==="move"&&Number.isFinite(T.x)&&Number.isFinite(T.z)){m(v);let H=Math.hypot(T.x,T.z);H>.02&&(v.action=0),H>.02&&(v.dir={x:T.x/H,z:T.z/H,run:!!T.run}),v.moveTTL=.55}if(F==="go"&&Number.isFinite(T.x)&&Number.isFinite(T.z)&&(m(v),v.action=0,v.path=Fo(v,T)),F==="home"&&(m(v),v.action=0,v.path=Fo(v,v.area?gn[1]:{x:0,z:0})),F==="attack"||F==="lab"||F==="collect"){if(F==="collect"&&v.mining===I||I!=null&&(!Number.isInteger(I)||I<0||I>=(F==="collect"?f.length:l.length)))return;let H=[1,5].includes(T.skill)?T.skill:0;if(F==="attack"){if(v.energy<n.skills[H].cost)return d(v,"SP \u0E44\u0E21\u0E48\u0E1E\u0E2D");let nt=l[I]??Wm(v,l);if(!nt?.hp)return d(v,"\u0E23\u0E2D\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07");m(v),w(v,{cmd:F,id:nt.id,skill:H})}else m(v),w(v,{cmd:F,id:I})}}}function k(v){if(s=Ju(t()),r+=v,a.step(v),!e)for(let T of f)T.time=Math.max(0,T.time-v);for(let T of o.values()){if(T.dead){T.dead=Math.max(0,T.dead-v),T.dead||Object.assign(T,{x:0,z:0,yaw:.22,hp:xn(T),pose:"idle",hit:0,action:0});continue}T.cd=T.cd.map(X=>Math.max(0,X-v));for(let X of Hs)T.itemCD[X]&&(T.itemCD[X]=Math.max(0,T.itemCD[X]-v));T.wardTime=Math.max(0,T.wardTime-v),T.boostTime=Math.max(0,T.boostTime-v),T.wardTime||(T.ward=0),T.boostTime||(T.boost=0),T.energy=Math.min(_n(T),T.energy+v*Kn(T).regen*(T.sit?5:Yn(T)?2.5:1)),T.selected!==null&&!l[T.selected]?.hp&&(T.selected=null),T.hit=Math.max(0,T.hit-v);let F=T.pendingHit;if(F)if(!T.action||T.pose!=="attack"||ks(T)!==F.mode||F.hand!=null&&T.punchStep==null)T.pendingHit=null;else{let X=F.hand==null?[Nn[F.mode]]:Oo[T.punchStep],ct=l[F.id];for(;T.pendingHit&&T.time-T.action+v+1e-8>=T.time*X[F.hand??0]&&(T.pendingHit=null,!(!ct.hp||Vt(T,ct)>Bu(F.mode)||Zn(T)!==Zn(ct)));)F.mode==="scan"&&(T.yaw=Xs(T,ct),T.beam=ct.id),S(T,ct,0,F.element,F.hand),F.hand===0&&ct.hp&&Ii(F.element,ct.element)&&(F.hand=1,T.pendingHit=F)}if(T.action=T.action<=v+1e-8?0:T.action-v,T.picking!=null&&T.action<=T.time*.46){let X=a.piles.get(T.picking);T.picking=null,a.available(X,T)&&ef(T,X)?(a.piles.delete(X.id),A(T,X.items[0].item,1)):T.running||d(T,"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E16\u0E39\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32\u0E41\u0E25\u0E49\u0E27")}if(T.beam!=null&&(!T.action||ks(T)!=="scan")&&(T.beam=void 0),T.mining!==null){let X=f[T.mining];X.time||T.area||Vt(T,X)>1.8?m(T):T.action||(T.mining=null,X.time=18,A(T,X.item,1,!1),x(T,12))}if(T.moveTTL-=v,T.moveTTL<=0&&(T.dir=null),(T.sit||Yn(T))&&(T.hp=Math.min(xn(T),T.hp+v*(T.sit?8:2))),T.action>0||(T.running?b(T):T.task&&(T.task.cmd==="attack"||T.task.cmd==="pickup"||!T.path.length||Vt(T,T.path.at(-1))<1.31)?w(T,T.task):T.auto!=null&&w(T,{cmd:"attack",id:T.auto}),T.action>0))continue;let I=T.path[0],H=T.dir,nt=!!I||H?.run;if(T.pose=T.sit?"sit":"idle",I||H){let X=I?Xs(T,I):Math.atan2(H.x,H.z),ct=v*1.3*(nt?4.72:2.54)*(100+Qi(T,"speed",n))/105;if(T.yaw=X,I&&Vt(T,I)<=ct)T.x=I.x,T.z=I.z,T.path.shift();else{let V=I&&Vt(T,I);Uu(T,Math.sin(X)*ct,Math.cos(X)*ct),I&&Vt(T,I)>=V-1e-6&&(T.path=Fo(T,T.path.at(-1)))}!T.running&&!T.task&&Vt(T,gn[T.area])<1.32&&(m(T),T.running=!1,T.selected=null,T.area=1-T.area,T.x=0,T.z=T.area?81:23,d(T,n.maps[T.area].name)),T.walk+=v,T.pose=nt?"run":"walk"}}for(let T of l){if(T.dead){if(T.dead=Math.max(0,T.dead-v),!T.dead){let{x:V,z:B}=Du(c[T.id],n.monsters[T.type].zone,l,f,T);Object.assign(T,{x:V,z:B,homeX:V,homeZ:B,hp:T.max,hit:0,target:null,walking:!1,roam:null,pause:1})}continue}T.cool=Math.max(0,T.cool-v),T.hit=Math.max(0,T.hit-v);let F=o.get(T.target),I={x:T.homeX,z:T.homeZ},H=n.monsters[T.type];if((!F||!(V=>!V.area&&!V.dead&&!Yn(V)&&Zn(V)===H.zone&&Vt(V,I)<8.5)(F))&&(F=null,T.target=null),T.walking=!1,F)T.roam=null;else{if(e)continue;if(T.pause-=v,!T.roam&&T.pause<=0){let V=Ko(0,Math.PI*2),B=Ko(1,3.3),U={x:I.x+Math.sin(V)*B,z:I.z+Math.cos(V)*B};!Yn(U)&&Zn(U)===H.zone&&Qe(U.x,U.z)?T.roam=U:T.pause=.7}if(!T.roam)continue}let X=F??T.roam,ct=Vt(T,X);if(ct>(F?1.41:.14)){T.yaw=Xs(T,X);let V=Math.min(ct,v*(F?1.09+H.zone*.19+T.elite*.31:.72+.07*(T.species%4))),B=T.x,U=T.z;Uu(T,Math.sin(T.yaw)*V,Math.cos(T.yaw)*V),(Yn(T)||Zn(T)!==H.zone)&&(T.x=B,T.z=U),T.walking=Vt(T,X)<ct-1e-4,T.walking||(T.roam=null,T.pause=1)}else if(!F)T.roam=null,T.pause=Ko(1,4);else if(T.cool<=0){T.cool=1.61,T.yaw=Xs(T,F);let V=Kn(F),B=Dc(H);if(i()*100<V.dodge||i()*100>=Uc(B.hit,V.flee)){d(F,"\u0E2B\u0E25\u0E1A","immune");continue}let U=Math.round(Nc(H.attack*Cm(H,s)+4,{defPct:V.defPct,def:Qi(F,"def",n)+F.ward,pen:0})),Z=ju(U,T.element,Ci(F,0,n));if(!Z){d(F,"\u0E44\u0E23\u0E49\u0E1C\u0E25","immune");continue}F.hp=Math.max(0,F.hp-Z),F.hit=.245,F.retaliate=T.id,d(F,"\u2212"+Z,"hurt"),F.hp<=0&&(m(F),F.dead=3,F.selected=null,F.pendingHit=null,F.beam=void 0,F.pose="death")}}}function O(){return{sky:s,ground:a.snapshot(),players:[...o.values()].map(TM),enemies:l.map(({contributors:v,homeX:T,homeZ:F,pause:I,roam:H,...nt})=>nt),nodes:f,events:u.splice(0)}}return{add:h,players:o,enemies:l,nodes:f,events:u,step:k,input:L,snapshot:O}}function*EM(n,t=It,e=Date.now()){if(!n.offlineSince||!n.config?.idle)return;let i=Math.min(21600,Math.max(0,Math.floor((e-n.offlineSince)/1e3))),s=n.offlineSince;if(n.offlineSince=0,!i)return;let r=rf(t,()=>s,!0),o=r.add("idle",n);r.input(o,{cmd:"auto",on:!0});let a=o.kills,c=0,f=0,l=0;for(let u=0;o.running&&u<i*4;u++){u%480===479&&(yield),s+=250,r.step(.25);for(let h of r.events)h.kind==="xp"&&(c+=parseInt(h.text)),h.kind==="skillxp"&&(f+=parseInt(h.text)),h.kind==="byte"&&(l+=parseInt(h.text));r.events.length=0}return Object.assign(n,sf(o)),{seconds:i,kills:o.kills-a,xp:c,skill:f,bytes:l}}function Ym(...n){let t=EM(...n),e;do e=t.next();while(!e.done);return e.value}var Zm=n=>"Offline Idle \u2022 "+Math.floor(n.seconds/60)+" \u0E19\u0E32\u0E17\u0E35 \u2022 "+n.kills+" \u0E15\u0E31\u0E27 \u2022 +"+n.xp+" EXP \u2022 +"+n.skill+" Skill EXP \u2022 +"+(n.bytes??0)+" Bytes";var Oe=(n,t)=>{try{return JSON.parse(localStorage.getItem("reo."+n))??t}catch{return t}},An=(n,t)=>{try{localStorage.setItem("reo."+n,JSON.stringify(t))}catch{}};function Jm(n){let t,e,i,s=Oe("guest",null),r=0,o=0,a=0,c="";try{s=sessionStorage.getItem("reo.tab")||s}catch{}let f=location.protocol==="file:"||location.search.includes("solo"),l,u={state:null,id:null,mode:"connecting",wallet:null,preview:null,send:d,tick:S,enter:h};function h(M){!u.preview||l||u.mode==="reconnecting"||(l=M,u.mode="entering",e?d({cmd:"join",look:l}):g())}function d(M){t?t.input(i,M):e?.readyState===1&&e.send(JSON.stringify(M))}function p(M){if(M.patch){let w=u.state;w.sky=M.sky,M.ground&&(w.ground=M.ground);for(let _ of["players","enemies","nodes"])for(let E of M[_]){let C=w[_].findIndex(y=>y.id===E.id);C<0?w[_].push(E):w[_][C]=E}w.players=w.players.filter(_=>M.online.includes(_.id))}else u.state=M;for(let w of M.events)n(w)}function x(){if(!t)return;let M=sf(i),w=JSON.stringify(M);c!==w&&An("solo",M),c=w}function m(){e=null,u.mode="solo",u.preview=$m(Oe("solo",{}))}function g(){t=rf(),u.id="solo";let M=Oe("solo",{}),w=Ym(M);u.wallet=i=t.add(u.id,M),t.input(i,{...l,cmd:"look"}),x(),u.mode="solo",p(t.snapshot()),w&&t.events.push({id:i.id,kind:"loot",x:0,z:0,text:Zm(w)}),addEventListener("pagehide",()=>{i.config.idle&&(i.offlineSince=Date.now()),x()}),addEventListener("pageshow",()=>{i.offlineSince=0})}function A(){e=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/world"),e.onopen=()=>d(u.id||l?{cmd:"join",token:s,look:l}:{cmd:"fitting",token:s}),e.onmessage=({data:M})=>{let w=JSON.parse(M);if(w.preview)u.preview=w.preview,u.mode="online",r=0;else if(w.id){l=void 0,Up(w.catalog),u.wallet=w.wallet,u.id=w.id,u.mode="online",(!s||!Oe("guest",null)||s===w.token&&Oe("guest",null)===s)&&An("guest",w.token);try{sessionStorage.setItem("reo.tab",w.token)}catch{}s=w.token,r=0}else p(w)},e.onclose=()=>{if(!u.preview&&!u.id&&++r>=2){m();return}u.mode="reconnecting",o=performance.now()+1500}}function S(M){if(t){for(a+=M;a>=1/60;)t.step(1/60),a-=1/60;p(t.snapshot()),x()}else o&&performance.now()>o&&(o=0,A())}return f?m():A(),u}function Km(n){let t='<svg xmlns="http://www.w3.org/2000/svg" width="38" height="40" viewBox="0 0 38 40"><g stroke-linecap="round" stroke-linejoin="round" stroke="#392f52" stroke-width="1.85" fill="#fffdf2">'+n+"</g></svg>";return'url("data:image/svg+xml,'+encodeURIComponent(t)+'") 7 3, pointer'}var CM=["M13 32C9 28 1 19 4 16Q6 13 12 20L4 6C2 1 8 0 10 4L17 15Q17 10 22 12L24 15Q26 11 30 15L32 18Q36 17 36 23Q35 30 29 34Z","M11 31 3 22Q0 16 5 16L10 20 5 7Q4 2 9 3Q11 3 15 14L14 6Q15 1 19 4L21 15 23 8Q26 4 29 9L28 17Q32 11 35 15L33 25 28 33Z","M12 32 5 24Q0 17 6 15L8 11Q11 6 16 10Q19 5 24 10Q31 8 32 15Q37 17 34 24L28 33Z"],of=CM.map(n=>Km('<path d="'+n+'"/><path fill="none" stroke="#9289af" d="m16 21 3 5m2-7 3 5m2-7 3 5"/><rect x="11" y="30" width="20" height="7" rx="3.5" fill="#ffc376"/>')),RM=Km('<path d="M5 2 15 6 30 24 23 29 7 12Z" fill="#9bedff"/><path d="m10 8 14 15" stroke="white"/><path fill="#9369be" d="m24 27 4-3 8 10-4 3Z"/><path fill="#ffca6d" d="m17 28 13-12 4 4-14 12Z"/><circle cx="26" cy="24" r="3" fill="#f07e6b"/>');function jm(n){document.documentElement.style.setProperty("--hand",of[0]);let t="";return(e,i)=>{let s=e==="loot"?of[[0,1,2,1][Math.floor(i/155)%4]]:e==="enemy"?RM:e==="rotate"?"grabbing":of[0];t!==s&&(n.style.cursor=t=s)}}var Qm=new Path2D("M0 -1.14 L.34 -.38 1.1 -.33 .55 .19 .69 .94 0 .59 -.69 .94 -.55 .19 -1.1 -.33 -.34 -.38Z"),t0=new Path2D("M0 1.36 L-.96 -.96 0 -.58 .96 -.96Z"),PM=Nu.map(n=>{let t=new Path2D;for(let[e,i]of n)t.lineTo(e,i);return t}),af=new Path2D;for(let n=-37;n<=37;n+=.25)af.lineTo(n,we(n));var Zc=new Path2D(af);Zc.lineTo(37,29);Zc.lineTo(-37,29);Zc.closePath();function Jc(n,t,e,i=0,s=!1){let r=n.width,o=n.height,a=n.getContext("2d"),c=e.area?s?r/34:r/27:s?Math.min(r/76,o/88):r/27,f=s?0:e.x,l=s?e.area?88:-13:e.z,u=(d,p,x,m)=>{a.fillStyle=m,a.beginPath(),a.arc(d,p,x,0,Math.PI*2),a.fill()};if(a.setTransform(1,0,0,1,0,0),a.fillStyle="#383150",a.fillRect(0,0,r,o),a.save(),a.translate(r/2,o/2),a.scale(c,c),a.rotate(i),a.translate(-f,-l),e.area){a.fillStyle="#89afb1",a.fillRect(-14,75,28,26),a.fillStyle="#d4bdad",a.fillRect(-2,75,4,26),a.fillRect(-14,86,28,4);for(let[d,p]of No)u(d,p,2.4,"#4a4266"),u(d,p,2,"#eb9a70")}else{a.save(),a.beginPath(),a.rect(Ei.left,Ei.top,Ei.right-Ei.left,Ei.bottom-Ei.top),a.clip(),a.fillStyle="#778294",a.fillRect(-36,-55,72,84),a.fillStyle="#76658c",a.fillRect(-36,-55,72,27),a.fillStyle="#689595",a.fill(Zc),a.fillStyle="#bdfbd331",a.fillRect(-10.4,-6,20.8,14),a.lineJoin="round",a.lineCap="round",a.strokeStyle="#d6c3b7",a.lineWidth=1.18;for(let d of PM)a.stroke(d);a.strokeStyle="#326481",a.lineWidth=2.85,a.stroke(af);for(let d of Ln)a.fillStyle="#edd6ac",a.fillRect(d-1.38,we(d)-2.03,2.76,4.06);for(let[d,p,x]of Ai)u(d,p,x*1.19,"#353d626e"),u(d-.18,p-.29,x*.86,"#acc6cc5e");if(u(ue.x,ue.z,1.71,"#fff8e7"),u(ue.x,ue.z,1.41,"#db7658"),a.fillStyle="white",a.fillRect(ue.x-.94,ue.z-.26,1.88,.52),a.fillRect(ue.x-.26,ue.z-.94,.52,1.88),a.restore(),s){a.font="600 2.48px Fredoka",a.textAlign="center",a.lineWidth=.69,a.strokeStyle="#4b435c",a.fillStyle="#fff5df";for(let[d,p]of[11,-8.2,-30].entries()){let x=It.zones[d].name;a.strokeText(x,-7,p),a.fillText(x,-7,p)}}for(let d of t.nodes)d.time||(a.save(),a.translate(d.x,d.z),a.rotate(.785),a.fillStyle="#314364",a.fillRect(-.62,-.62,1.24,1.24),a.fillStyle="#8bfaff",a.fillRect(-.44,-.44,.88,.88),a.restore());for(let d of t.enemies)d.hp&&(d.elite?(a.save(),a.translate(d.x,d.z),a.fillStyle="#ffc554",a.strokeStyle="#553451",a.lineWidth=.32,a.stroke(Qm),a.fill(Qm),a.restore()):(u(d.x,d.z,.538,"#fff3d9"),u(d.x,d.z,.414,"#d94354")))}let h=gn[e.area];if(u(h.x,h.z,1.35,"#49326c"),u(h.x,h.z,.96,"#83fffd"),s){a.font="600 1.55px Fredoka",a.textAlign="center",a.lineWidth=.37,a.strokeStyle="#302847",a.fillStyle="#e4ffff";let d="\u2726 "+It.maps[1-e.area].name;a.strokeText(d,0,h.z-1.7),a.fillText(d,0,h.z-1.7)}for(let d of t.players)e.area===d.area&&e.id!==d.id&&u(d.x,d.z,.58,"white");a.translate(e.x,e.z),a.rotate(-e.yaw),a.strokeStyle="white",a.lineWidth=.35,a.fillStyle="#272644",a.stroke(t0),a.fill(t0),a.restore()}function as(n){let t=Qn[n];return t?`<span class="elementTag" style="--element:${t.color}">${t.name}</span>`:""}var IM=["orbit-shell","halo-relay","echo-visor","thermal-collar","pioneer-vest","pulse-reader","prism-cell","drift-cargo","trek-boots","link-gloves","field-band","aether-ring","rare-earth-stone","elite-core","shard-knife","dusk-saber","orbit-guard"],LM=["1.25% 2%","49.75% 2%","98.2% 2%",".75% 99.4%","49.25% 98.65%","99.65% 97.7%"];function e0(n){return`<span class="fieldIcon gear-art" style="background-position:${LM[n]}"></span>`}function Kc(n){return n>=3?e0(n):`<img class="tablet-icon" src="public/tablet-${["star-punch","nova-pulse","regen"][n]}.png" alt="" draggable="false">`}function $r(n){return n>=17?e0(n-17):`<img class="gear-art" src="./public/item-${IM[n]}.png" alt="" draggable="false">`}var jc=["L","R"].map(n=>'<canvas class="grip" data-hand="'+n+'" width="496" height="720" aria-hidden="true"></canvas>').join("");var fe=n=>document.getElementById(n),DM=["1234567890","QWERTYUIOP[","ASDFGHJKL;'"],UM=n=>({"[":"BracketLeft",";":"Semicolon","'":"Quote"})[n]??(/\d/.test(n)?"Digit":"Key")+n,Yr=n=>n>=17?$r(n):Kc(n),qs=n=>(n>=17?It.items:It.skills)[n].name;function s0(n,t,e){let i=Oe("bindings",{1:1,2:2,3:0,4:5,5:3,6:4,7:17,8:18,9:19}),s=Oe("rows",1),r=fe("keys"),o=fe("assign"),a=new Map;function c(d){let p=i[d],x=n();return p==null||!x?!1:(p>=17||["hp","sp","buff"].includes(It.skills[p].role)?t({cmd:"use",id:p,item:p>=17}):t({cmd:"attack",id:x.selected??void 0,skill:p}),!0)}function f(d){o.hidden=!1,o.replaceChildren();let p=document.createElement("strong");p.textContent="\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07 \u2022 "+d,o.append(p);for(let x of[...It.skills.map(m=>m.id),...Hs,null]){let m=document.createElement("button");x!==null&&(m.innerHTML=Yr(x)),m.append(x===null?"\u0E25\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07":qs(x)),m.onclick=()=>{i[d]=x,An("bindings",i),o.hidden=!0,l()},o.append(m)}}function l(){r.replaceChildren(),a.clear();for(let p of DM.slice(0,s).reverse())for(let x of p){let m=i[x],g=document.createElement("button");g.className="slot",g.dataset.key=x,g.dataset.hint=m==null?"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 \u2022 "+x:qs(m),g.setAttribute("aria-label",g.dataset.hint+" \u2022 "+x+" \u2022 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19"),g.innerHTML="<kbd>"+x+"</kbd>"+(m==null?"\uFF0B":Yr(m))+'<span class="cool"></span><small></small>',g.onclick=()=>{c(x)||f(x)},g.oncontextmenu=A=>{A.preventDefault(),f(x)},a.set(UM(x),g),r.append(g)}let d=document.createElement("button");d.id="rows",d.innerHTML="TAB<br>"+(s===3?"ALL":s+"/3"),d.onclick=()=>{s=s%3+1,An("rows",s),l()},r.append(d),document.documentElement.style.setProperty("--rows",s)}l(),addEventListener("pointerdown",d=>{o.contains(d.target)||(o.hidden=!0)}),fe("autoPrefs").onclick=e,fe("auto").onclick=()=>t({cmd:"auto",on:!n().running});function u(d){fe("auto").setAttribute("aria-pressed",d.running);for(let p of a.values()){let x=i[p.dataset.key];if(x==null)continue;let m=x>=17?d.itemCD[x]:d.cd[x],g=m>.02?String(Math.ceil(m)):"",A=p.querySelector(".cool");A.textContent!==g&&(A.textContent=g),p.classList.toggle("empty",x>=17?!d.stock[x]:d.energy<It.skills[x].cost),x>=17&&(p.lastElementChild.textContent=d.stock[x])}}function h(d){let p=a.get(d.code);return!p||i[p.dataset.key]==null?!1:(d.repeat||p.click(),!0)}return{update:u,press:h}}var n0={world:"\u0E42\u0E25\u0E01",area:"\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48",party:"\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49",guild:"\u0E01\u0E34\u0E25",log:"\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19"},Qc={announcement:"\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28",system:"\u0E23\u0E30\u0E1A\u0E1A",gm:"GM"};function r0(n,t,e){let i=[],s=fe("messages"),r=fe("chatBox"),o=fe("message"),a="area",c="";function f(){s.replaceChildren();for(let p of i){if(!Qc[p.channel]&&p.channel!==a||p.channel==="area"&&p.area!==t()?.area)continue;let x=document.createElement("div"),m=document.createElement("b");m.textContent=Qc[p.channel]??p.name??"",x.append(m,(m.textContent?"  ":"")+p.text),x.className=p.channel,s.append(x)}s.childElementCount||(s.textContent=a==="log"?"EXP \u0E41\u0E25\u0E30\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E17\u0E35\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E30\u0E41\u0E2A\u0E14\u0E07\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48":n.mode==="solo"?"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21"),s.scrollTop=s.scrollHeight}function l(){let p=t();if(!p)return;let x=Object.keys(n0).filter(m=>!["party","guild"].includes(m)||p[m]);x.includes(a)||(a="area"),fe("channels").replaceChildren();for(let m of x){let g=document.createElement("button");g.textContent=n0[m],g.dataset.channel=m,g.setAttribute("aria-pressed",m===a),g.onclick=()=>{a=m,l(),a!=="log"&&o.focus()},fe("channels").append(g)}fe("sendChat").hidden=a==="log",f(),u()}function u(){if(r.hidden||!t())return;let p=t(),x=[p.party,p.guild,p.area].join(":");if(c!==x){c=x,l();return}let m=a==="world"?Math.max(0,Math.ceil((p.worldUntil-Date.now())/1e3)):0;o.disabled=fe("sendChat").lastElementChild.disabled=!!m,o.placeholder=m?"\u0E15\u0E30\u0E42\u0E01\u0E19\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 "+Math.floor(m/60)+":"+String(m%60).padStart(2,"0"):a==="world"?"\u0E15\u0E30\u0E42\u0E01\u0E19\u0E17\u0E31\u0E48\u0E27\u0E42\u0E25\u0E01 \u2022 \u0E17\u0E38\u0E01 5 \u0E19\u0E32\u0E17\u0E35":"\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u2026"}fe("chat").onclick=()=>{r.hidden=!r.hidden,fe("chat").setAttribute("aria-expanded",!r.hidden),fe("chat").classList.remove("unread"),r.hidden?o.blur():(dispatchEvent(new Event("stopmovement")),l(),a!=="log"&&o.focus())},o.onkeydown=p=>{p.key==="Escape"&&fe("chat").click(),p.stopPropagation()},fe("sendChat").onsubmit=p=>{p.preventDefault();let x=o.value.trim();x&&n.send({cmd:"say",channel:a,text:x}),o.value=""};function h(p){p.kind!=="chat"&&(p={channel:p.kind==="info"?"system":"log",text:p.text}),i.push(p),i.length>240&&i.shift(),r.hidden&&p.channel!=="log"&&fe("chat").classList.add("unread"),Qc[p.channel]&&p.kind==="chat"&&e(Qc[p.channel]+" \u2022 "+p.text),r.hidden||f()}function d(p){if(!t()?.[p]){e(p==="party"?"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E40\u0E02\u0E49\u0E32\u0E23\u0E48\u0E27\u0E21\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E40\u0E02\u0E49\u0E32\u0E23\u0E48\u0E27\u0E21\u0E01\u0E34\u0E25\u0E14\u0E4C");return}a=p,r.hidden?fe("chat").click():(l(),o.focus())}return{line:h,update:u,openGroup:d}}var i0={rain:"\u0E1D\u0E19\u0E40\u0E1A\u0E32",wind:"\u0E25\u0E21\u0E41\u0E23\u0E07",snow:"\u0E2B\u0E34\u0E21\u0E30",clear:"\u0E42\u0E1B\u0E23\u0E48\u0E07"},tl=n=>(n??0).toLocaleString("en-US");function o0(){let n=fe("more"),t=fe("extra");function e(f){n.setAttribute("aria-expanded",f),n.setAttribute("aria-label",n.dataset.hint=f?"\u0E0B\u0E48\u0E2D\u0E19\u0E17\u0E32\u0E07\u0E25\u0E31\u0E14":"\u0E41\u0E2A\u0E14\u0E07\u0E17\u0E32\u0E07\u0E25\u0E31\u0E14"),n.innerHTML=Ws(f?"hide":"show"),t.hidden=!f}n.onclick=()=>{e(t.hidden),An("shortcutsOpen",!t.hidden)},e(Oe("shortcutsOpen",!1)),document.querySelectorAll("[data-art]").forEach(f=>f.insertAdjacentHTML("afterbegin",Ws(f.dataset.art)));let i=fe("orbitIcon"),s=fe("weatherIcon");function r(f,l,u){f.dataset.kind!==l&&(f.dataset.kind=l,f.innerHTML=Ws(l),f.dataset.hint=u)}let o,a=0,c;return f=>{if(f.remaining===c?.remaining&&f.night===c.night&&f.weather===c.weather)return;c=f;let l=f.night?"\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19":"\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19";r(i,f.night?"moon":"sun",l),r(s,f.weather,i0[f.weather]),o&&o!==l&&a++,o=l;let u=360*(a+1-f.remaining/1800)-90;i.style.transform="rotate("+u+"deg) translateY(calc(-1 * var(--radius))) rotate("+-u+"deg)",fe("radar").setAttribute("aria-label","\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48 \u2022 "+l+" \u2022 "+i0[f.weather])}}function a0(){let n=fe("hoverName"),t,e,i=()=>{e&&n.hidePopover(),e=t=null};return addEventListener("pointermove",s=>{s.pointerType==="mouse"&&!s.buttons?t={x:s.clientX,y:s.clientY}:i()}),addEventListener("pointerdown",i),addEventListener("blur",i),document.addEventListener("pointerleave",i),s=>{if(!t)return;let{x:r,y:o}=t,a=document.elementFromPoint(r,o),c=a?.closest("[data-hint],[data-art]"),f=c?.dataset.hint??c?.getAttribute("aria-label")??(a===fe("game")?s:null);if(!f){e&&n.hidePopover(),e=null;return}e!==f&&(n.textContent=f,e||n.showPopover(),e=f),n.style.left=Math.max(5,Math.min(innerWidth-n.offsetWidth-5,r+14))+"px",n.style.top=(o>n.offsetHeight+20?o-n.offsetHeight-12:o+19)+"px"}}var el=n=>document.getElementById(n),$s=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),nl=(n,t,e)=>`<button class="toggle" data-toggle="${n}" aria-pressed="${e}">${t}<b>${e?"ON":"OFF"}</b></button>`,NM=(n,t)=>`<button class="pick" data-pick="${n}">${t==null?"\uFF0B \u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19":Yr(t)+$s(qs(t))}</button>`;function c0(n,t,e,i,s){let r=n?["\u0E2A\u0E35\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C","\u0E02\u0E2D\u0E07\u0E15\u0E01\u0E41\u0E15\u0E48\u0E07","\u0E2D\u0E31\u0E1B\u0E40\u0E01\u0E23\u0E14"]:["Basic Setup","Monster Target","Recovery","VIP"],o=n?"My Tent":"Auto Setting",a=Zo(e().config);i("tablet",o,`
    ${jc}
    <div class="case"><div class="screen app">
      <header><h2>${Ce(n?"sit":"settings")}${o}</h2>
      <nav>${r.map((w,_)=>`<button data-page="${_}">${w}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${Ce("close")}</button></header>
      <section id="appPage"></section>
      <section id="register" hidden></section>
    </div></div>`),el("panel").dataset.theme=Oe("tabletTheme",0),el("sleep").onclick=s,t.send({cmd:"tablet",open:!0});let c=0,f=e().tent,l=el("appPage"),u=el("register"),h=()=>{t.send({cmd:"config",config:a}),S()};function d(w){let[_,E]=w.split("-"),C=Gc(_);u.hidden=!1,u.innerHTML=`<div><div class="row"><h3>\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19</h3><button aria-label="\u0E1B\u0E34\u0E14">${Ce("close")}</button></div>
      ${C.map(y=>`<button class="pick" data-id="${y}">${Yr(y)}${$s(qs(y))}${y>=17?" \xD7 "+e().stock[y]:""}</button>`).join("")}
      <button class="sub" data-id="">\u0E25\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07</button></div>`,u.onclick=y=>{let b=y.target.closest("button");if(!b&&y.target!==u||(u.hidden=!0,!b?.hasAttribute("data-id")))return;let R=b.dataset.id===""?null:+b.dataset.id;E===void 0?a.recovery[_].id=R:a[_][+E]=R,h()}}function p(){return c?`<div class="preview"><h3>${r[c]}</h3><p>\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07 \u2022 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</p>
      <div class="row">${(c===1?["\u0E42\u0E04\u0E21\u0E44\u0E1F","\u0E1E\u0E23\u0E21","\u0E18\u0E07\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E17\u0E35\u0E21"]:["\u0E40\u0E15\u0E35\u0E22\u0E07\u0E1E\u0E31\u0E01","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1C\u0E25\u0E34\u0E15 SP","\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07"]).map(w=>'<button disabled class="sub">'+w+"</button>").join("")}</div></div>`:`<div class="preview"><div class="tentView" style="--fabric:${f?Gs[f]:"#ffe3be"}">${Ce("sit")}</div>
      <h3>\u0E2A\u0E35\u0E1C\u0E49\u0E32\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C</h3><p>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2A\u0E35\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</p>
      <div class="colors">${Gs.map((w,_)=>`<button data-color="${_}" aria-label="\u0E2A\u0E35\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C ${_+1}" style="background:${_?w:"#ffe3be"}" aria-pressed="${f===_}"></button>`).join("")}</div></div>`}function x(){let w=(_,E)=>`<section><h3>${E}</h3><div class="registerRow">${a[_].map((C,y)=>`<button class="slot" data-pick="${_}-${y}" data-hint="${C===null?E+" "+(y+1):$s(qs(C))}" aria-label="${C===null?E+" "+(y+1):$s(qs(C))}"><kbd>${y+1}</kbd>${C===null?"\uFF0B":Yr(C)}</button>`).join("")}</div></section>`;return`<div class="row"><h3>\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E01\u0E32\u0E23\u0E15\u0E48\u0E2D\u0E2A\u0E39\u0E49</h3><button class="main" id="mode">${Em[a.mode]} \u21BB</button></div>
    ${nl("pickup","\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34",a.pickup)}
    ${w("active","Active Skills")}${w("buff","Buff Skills")}${w("item","Item Buff")}
    <p>\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 \u2022 \u0E27\u0E19\u0E08\u0E32\u0E01\u0E0B\u0E49\u0E32\u0E22\u0E44\u0E1B\u0E02\u0E27\u0E32 \u0E02\u0E49\u0E32\u0E21\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E22\u0E31\u0E07\u0E15\u0E34\u0E14\u0E04\u0E39\u0E25\u0E14\u0E32\u0E27\u0E19\u0E4C \u0E41\u0E25\u0E30\u0E15\u0E48\u0E2D\u0E1A\u0E31\u0E1F\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32</p>`}function m(){let w=new Set(t.state.enemies.map(E=>E.type)),_=e().area?[]:It.monsters.filter(E=>w.has(E.id));return`<div class="choices">${["\u0E2A\u0E39\u0E49\u0E21\u0E2D\u0E19\u0E17\u0E38\u0E01\u0E15\u0E31\u0E27\u0E43\u0E19\u0E41\u0E21\u0E1E","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E21\u0E2D\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E39\u0E49"].map((E,C)=>`<button data-all="${1-C}" aria-pressed="${a.all===!C}">${E}</button>`).join("")}</div>
      ${nl("counter","\u0E2A\u0E39\u0E49\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E42\u0E14\u0E19\u0E15\u0E35",a.counter)}
      <h3>${$s(It.maps[e().area].name)}</h3>
      <div class="mobList">${_.map(E=>`<button data-type="${E.id}" aria-pressed="${a.all||a.targets.includes(E.id)}"><span>${E.elite?"\u2605 ":""}${$s(E.name)} <small>Lv. ${E.level} ${E.nocturnal?"\u263E":"\u2600"}</small></span>${as(E.element)}</button>`).join("")||"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E21\u0E2D\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07"}</div>`}function g(){return Yo.map((w,_)=>{let{id:E,at:C}=a.recovery[w];return`${_%2?"":"<h3>"+(_?"SP":"HP")+"</h3>"}<div class="recover"><b>${_%2?"\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21":"\u0E2A\u0E01\u0E34\u0E25"}</b>${NM(w,E)}
      <input type="range" data-at="${w}" min="1" max="100" value="${C}" aria-label="${w}"><output>\u2264 ${C}%</output></div>`}).join("")}function A(){let w=Object.entries(e().vault);return`${nl("idle","Offline Idle",a.idle)}
      <p>\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22 \u0E04\u0E33\u0E19\u0E27\u0E13\u0E1C\u0E25 Auto \u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 6 \u0E0A\u0E31\u0E48\u0E27\u0E42\u0E21\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21</p>
      ${nl("storage","Auto storage",a.storage)}
      <p>\u0E2A\u0E48\u0E07\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E02\u0E49\u0E32\u0E04\u0E25\u0E31\u0E07 \u0E2B\u0E32\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E43\u0E2B\u0E49 Auto \u0E40\u0E14\u0E34\u0E19\u0E40\u0E01\u0E47\u0E1A \u0E43\u0E2B\u0E49\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34\u0E43\u0E19 Basic Setup</p>
      <h3>\u0E04\u0E25\u0E31\u0E07\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25</h3><div class="mobList">${w.map(([_,E])=>`<button data-withdraw="${_}">\u0E16\u0E2D\u0E19 ${$s(It.items[_].name)} \xD7 ${E}</button>`).join("")||"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21"}</div>`}function S(){document.querySelectorAll("[data-page]").forEach(w=>w.setAttribute("aria-pressed",+w.dataset.page===c)),l.innerHTML=n?p():[x,m,g,A][c]()}for(let w of document.querySelectorAll("[data-page]"))w.onclick=()=>{c=+w.dataset.page,l.scrollTop=0,S()};l.onclick=w=>{let _=w.target.closest("button");if(!_)return;let E=_.dataset;if(E.color!==void 0){f=+E.color,t.send({cmd:"tent",id:f}),S();return}if(E.withdraw!==void 0){t.send({cmd:"withdraw",id:+E.withdraw}),_.disabled=!0;return}if(E.pick)return d(E.pick);if(E.toggle)a[E.toggle]=!a[E.toggle];else if(E.all!==void 0)a.all=!!+E.all;else if(E.type!==void 0){let C=+E.type;a.all?(a.all=!1,a.targets=[C]):a.targets.includes(C)?a.targets=a.targets.filter(y=>y!==C):a.targets.push(C)}else if(_.id==="mode")a.mode=(a.mode+1)%3;else return;h()},l.oninput=w=>{if(!w.target.dataset.at)return;let _=+w.target.value;a.recovery[w.target.dataset.at].at=_,w.target.nextElementSibling.textContent="\u2264 "+_+"%"},l.onchange=()=>t.send({cmd:"config",config:a}),S();let M=JSON.stringify(e().vault);return()=>{if(c!==3)return;let w=JSON.stringify(e().vault);w!==M&&(M=w,S())}}var an=n=>document.getElementById(n),Di=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),FM=["\u0E42\u0E14\u0E21\u0E43\u0E2A\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2D\u0E2D\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E40\u0E02\u0E15\u0E2A\u0E1B\u0E2D\u0E23\u0E4C","\u0E2A\u0E48\u0E07\u0E15\u0E48\u0E2D\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07 Nova Pulse","\u0E40\u0E25\u0E19\u0E2A\u0E4C\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E17\u0E35\u0E48\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E23\u0E31\u0E01\u0E29\u0E32\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E02\u0E49\u0E32\u0E21\u0E40\u0E02\u0E15\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1A\u0E38\u0E41\u0E1C\u0E48\u0E19\u0E23\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E22\u0E34\u0E07\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34 \u0E41\u0E25\u0E30\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07 Nova Pulse","\u0E1A\u0E23\u0E23\u0E08\u0E38\u0E1C\u0E25\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E23\u0E30\u0E1A\u0E1A\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 Regen","\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32\u0E14\u0E49\u0E32\u0E19\u0E02\u0E49\u0E32\u0E07\u0E41\u0E25\u0E30\u0E2A\u0E19\u0E31\u0E1A\u0E40\u0E02\u0E48\u0E32\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E44\u0E01\u0E25","\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27\u0E43\u0E19\u0E01\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E41\u0E25\u0E30\u0E27\u0E34\u0E48\u0E07","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19","\u0E1B\u0E23\u0E31\u0E1A\u0E2A\u0E21\u0E14\u0E38\u0E25\u0E01\u0E32\u0E23\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39\u0E14\u0E49\u0E27\u0E22 Regen","\u0E2A\u0E48\u0E07 Elite Core \u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32 Quests \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19","\u0E40\u0E01\u0E47\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E25\u0E38\u0E48\u0E21\u0E1C\u0E25\u0E36\u0E01\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E19\u0E33\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E32\u0E23\u0E01\u0E33\u0E08\u0E31\u0E14 Elite \u0E43\u0E0A\u0E49\u0E2A\u0E48\u0E07\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Dusk Saber \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Shard Knife \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E27\u0E21\u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E21\u0E35\u0E14\u0E2B\u0E23\u0E37\u0E2D\u0E14\u0E32\u0E1A\u0E44\u0E14\u0E49\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E2D\u0E07\u0E41\u0E1A\u0E1A"],kM=["\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14","\u0E02\u0E2D\u0E07\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","Gears","\u0E02\u0E22\u0E30","\u0E02\u0E2D\u0E07\u0E40\u0E04\u0E27\u0E2A"],l0=["\u0E0A\u0E37\u0E48\u0E2D","\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17","\u0E23\u0E32\u0E04\u0E32","\u0E04\u0E27\u0E32\u0E21\u0E41\u0E23\u0E23\u0E4C"],BM=[120,230,170,80,140,180,135,75,125,115,190,950,20,450,340,550,290],OM=[1,2,2,1,1,2,2,1,2,1,2,4,1,3,2,3,2],cf=n=>It.items[n].price??BM[n]??0,lf=n=>It.items[n].rarity??OM[n]??1,h0=n=>n.slot?2:{usable:1,junk:3,quest:4}[n.category]??4;function u0(n,t,e){let i=null,s=!1,r,o=0,a=0,c="",f=0,l=g=>g>=17?n().stock[g]:g===12?n().stone:g===13?n().cores:Number(n().owned.includes(g)),u=g=>$r(g);function h(){let g=n();an("mounts").innerHTML=ts.map((A,S)=>{let M=g.gear.find(C=>It.items[C].slot===A),w=M!==void 0,_=A+" \xB7 "+(w?It.items[M].name:"\u0E27\u0E48\u0E32\u0E07"),E=M??(g.job&&S===5?15:g.job&&S===6?16:S);return`<button class="mount ${w?"on":""}" data-slot="${S}" ${w?'data-item="'+M+'"':""} data-hint="${Di(w?It.items[M].name:_)}" aria-label="${Di(_)}">${u(E)}</button>`}).join(""),document.querySelectorAll(".mount").forEach(A=>A.onclick=()=>{let S=+A.dataset.slot,M=A.dataset.item??g.owned.find(w=>es(w,g.job)&&It.items[w].slot===ts[S])??(g.job&&S===5?15:g.job&&S===6?16:S);d(Number(M))})}function d(g){Date.now()<o||(i=g,s=!1,x())}function p(){i=null,s=!1}function x(){let g=n(),A=an("pageContent"),S=i;if(S!==null){let M=It.items[S],w=g.gear.includes(S),_=l(S),E=g.gear.find(R=>It.items[R].slot===M.slot&&R!==S),C=!_&&M.slot&&S!==11,y=M.slot?Lp[M.stat]+" +"+M.value:"\xD7 "+_,b=S>=17?"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E":S>=14?"Vanguard":S===5||S===6?"Beginner":"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E";A.innerHTML=`<button class="return" id="inventoryBack">${Ce("back")} \u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32</button>
      <article class="item-info"><div class="item-figure" ${_?'data-item="'+S+'"':""}>${u(S)}</div>
      <div><small>${M.slot||(S>=17?"Consumable":"Quest item")} \xB7 ${b}</small><h3>${Di(M.name)}</h3>
      <b>${y}</b> ${as(M.element)}<p>${Di(M.description)}</p><small>${cf(S)} Byte \xB7 ${["","Common","Uncommon","Rare","Epic"][lf(S)]}</small></div></article>
      <p class="description">${Di(FM[S]||M.description)}${E!==void 0?" \xB7 \u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E08\u0E30\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48 "+Di(It.items[E].name):""}</p>
      ${s?`<div role="alertdialog" aria-label="\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E17\u0E34\u0E49\u0E07" class="discard-box"><b>\u0E17\u0E34\u0E49\u0E07 ${Di(M.name)} 1 \u0E0A\u0E34\u0E49\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48</b>
      <p>\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E08\u0E30\u0E16\u0E39\u0E01\u0E25\u0E1A\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E41\u0E25\u0E30\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32 \u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49</p><div class="row"><button class="sub" id="keep">\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</button><button class="main hot" id="discard">\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E17\u0E34\u0E49\u0E07</button></div></div>`:`<div class="row info-actions">${_?'<button id="askDrop" class="sub">\u0E17\u0E34\u0E49\u0E07\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21</button>':""}
      <button class="main" id="equip" ${C?"disabled":""}>${_&&S>=17?"\u0E43\u0E0A\u0E49\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21":C?"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E43\u0E19\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32":!_||!M.slot?"\u0E14\u0E39\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08":w?"\u0E16\u0E2D\u0E14\u0E2D\u0E2D\u0E01":"\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"}</button></div>`}`,an("inventoryBack").onclick=()=>{p(),x()},s?(an("keep").onclick=()=>{s=!1,x()},an("discard").onclick=()=>{t({cmd:"discard",id:S,confirm:!0}),p(),x()},an("keep").focus()):(an("askDrop")&&(an("askDrop").onclick=()=>{s=!0,x()}),an("equip").onclick=()=>_&&S>=17?t({cmd:"use",id:S,item:!0}):_&&M.slot?t({cmd:"gear",id:S,equip:!w}):e(2))}else{let M=(y,b)=>It.items[y].name.localeCompare(It.items[b].name),w=y=>h0(It.items[y])*100+ts.indexOf(It.items[y].slot),_=[M,(y,b)=>w(y)-w(b),(y,b)=>cf(b)-cf(y),(y,b)=>lf(b)-lf(y)],E=[...g.owned.filter(y=>es(y,g.job)),12,13,17,18,19].filter(y=>{let b=It.items[y];return l(y)&&(!a||h0(b)===a)&&(a!==2||!c||b.slot===c)}).sort((y,b)=>_[f](y,b)||M(y,b)),C=y=>{let b=It.items[y],R=g.gear.includes(y);return`<button class="stored ${R?"equipped":""}" data-item="${y}" data-gear="${y}" data-hint="${Di(b.name)}" aria-label="${Di(b.name)}${R?" \u0E2A\u0E27\u0E21\u0E2D\u0E22\u0E39\u0E48":""}">${u(y)}${b.slot?"":"<b>\xD7 "+l(y)+"</b>"}</button>`};A.innerHTML=`<div class="filters">${kM.map((y,b)=>`<button data-filter="${b}" aria-pressed="${a===b}">${y}</button>`).join("")}</div>
        <div class="sortRow">${a===2?`<select id="gearSlot" aria-label="\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"><option value="">\u0E17\u0E38\u0E01\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07</option>${ts.map(y=>`<option ${c===y?"selected":""}>${y}</option>`).join("")}</select>`:`<small>${E.length} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23</small>`}
        <button id="sortBag">\u0E40\u0E23\u0E35\u0E22\u0E07\u0E15\u0E32\u0E21${l0[f]}</button></div>
        ${E.length?`<div class="pack">${E.map(C).join("")}</div>`:'<p class="emptyBag">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E43\u0E19\u0E2B\u0E21\u0E27\u0E14\u0E19\u0E35\u0E49</p>'}
        <p>\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 \xB7 \u0E25\u0E32\u0E01\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48</p>`,A.querySelectorAll("[data-item]").forEach(y=>y.onclick=()=>d(+y.dataset.item)),A.querySelectorAll("[data-filter]").forEach(y=>y.onclick=()=>{a=+y.dataset.filter,c="",x()}),an("gearSlot")&&(an("gearSlot").onchange=y=>{c=y.target.value,x()}),an("sortBag").onclick=()=>{f=(f+1)%l0.length,x()}}an("readout").scrollTop=0}function m(){let g=an("body");r=null,a=0,c="";let A=an("readout");A.addEventListener("click",M=>{Date.now()<o&&M.stopImmediatePropagation()},!0),g.onpointerdown=M=>{if(r||M.button!==0||M.target.closest("select"))return;o=0;let w=M.target.closest("[data-item]"),_=A.contains(M.target);if(!_&&!w)return;let E=w&&!s&&l(+w.dataset.item)?+w.dataset.item:null;M.target.setPointerCapture(M.pointerId),r={x:M.clientX,y:M.clientY,id:E,from:!!w?.hasAttribute("data-slot"),pid:M.pointerId,scroll:_,top:A.scrollTop,el:w}};let S=M=>{if(!r||M.pointerId!==r.pid)return;let w=r;if(r=null,!w.ghost&&!w.panning||(o=Date.now()+210,w.panning)||(w.ghost.remove(),g.classList.remove("dragging"),g.querySelectorAll(".valid,.over").forEach(E=>E.classList.remove("valid","over")),M.type!=="pointerup"))return;let _=document.elementFromPoint(M.clientX,M.clientY);if(_?.closest(".bio")){let E=_.closest("[data-slot]")?.dataset.slot;It.items[w.id].slot&&(E===void 0||ts[E]===It.items[w.id].slot)&&t({cmd:"gear",id:w.id,equip:!0})}else w.from&&_?.closest("#readout")&&t({cmd:"gear",id:w.id,equip:!1})};g.onpointermove=M=>{if(!r||M.pointerId!==r.pid)return;if(!r.ghost){if(!r.panning&&Math.hypot(M.clientX-r.x,M.clientY-r.y)<8)return;if(r.scroll&&(r.panning||r.id===null||A.scrollHeight>A.clientHeight&&Math.abs(M.clientY-r.y)>Math.abs(M.clientX-r.x))){r.panning=!0,A.setPointerCapture(M.pointerId),A.scrollTop=r.top+r.y-M.clientY;return}if(r.id===null)return;r.el.setPointerCapture(M.pointerId);let _=r.ghost=document.createElement("div");_.className="held-item",_.innerHTML=u(r.id),g.append(_),g.classList.add("dragging"),g.querySelector('[data-slot="'+ts.indexOf(It.items[r.id].slot)+'"]')?.classList.add("valid")}let w=g.getBoundingClientRect();r.ghost.style.transform="translate("+(M.clientX-w.left-31)+"px,"+(M.clientY-w.top-31)+"px)"},g.onpointercancel=g.onpointerup=S,g.onlostpointercapture=M=>{M.buttons||S(M)}}return{render:x,reset:p,ring:h,bind:m}}var me=n=>document.getElementById(n),zM=["Inventory","Stats","Quests","Skills"],VM=["Inventory","Stats","Research log","Skills"],f0=[{key:"bytes",name:"Byte",icon:"scandium"},{key:"tokens",name:"Token",icon:"yttrium"}],HM=n=>`<img class="tablet-icon" src="public/tablet-${n}.png" alt="" draggable="false">`,il=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function GM(){let n=["wind","water","fire","earth","spirit","holy","dark","neutral"],t=n.map(i=>`<th scope="col"><span>${Qn[i].name}</span></th>`).join(""),e=n.map(i=>{let s=n.map(r=>{let o=Ii(i,r);return`<td data-factor="${o}">${o===1?"\u2013":o===.5?"\xBD":"\xD7"+o}</td>`});return`<tr><th scope="row">${as(i)}</th>${s.join("")}</tr>`});return`<table><thead><tr><th>\u0E42\u0E08\u0E21\u0E15\u0E35 \u2193</th>${t}</tr></thead><tbody>${e.join("")}</tbody></table>`}function d0({view:n,client:t,self:e,close:i,navigate:s}){let r=n.options,o=t.send,a=0,c,f=!1,l=u0(e,o,m),u=()=>{let w=e();me("career").textContent=Fr[w.job],me("owner").textContent=w.name,me("level").textContent="Lv. "+w.lv;for(let{key:_}of f0)me(_).textContent=tl(t.wallet?.[_]);me("mana")&&(me("mana").textContent=Math.floor(w.energy)+" / "+_n(w)),me("life")&&(me("life").textContent=Math.ceil(w.hp)+" / "+xn(w))};function h(w){let _=e(),E=t.state.enemies.filter(b=>b.hp&&!!b.elite==(w===2)),C=_.lv+(w===2?3:0),y=b=>Math.max(0,b.level-C)*120+Math.hypot(b.x-_.x,b.z-_.z);return E.sort((b,R)=>y(b)-y(R))[0]}function d(){let w=e();me("pageContent").innerHTML=`<div class="taskList">${It.quests.map(_=>{let E=w[_.field],C=E>=_.goal,y=_.id&&!C?h(_.id):null,b=y?" \xB7 "+il(It.monsters[y.type].name)+" Lv. "+y.level:"";return`<div class="record"><div class="row"><b>${il(_.name)}</b><strong>+${_.xp} XP</strong></div>
       <p>${il(_.objective)} \xB7 ${Math.min(E,_.goal)} / ${_.goal}${b}</p>
       <div class="row"><div class="meter"><i style="width:${Math.min(E/_.goal,1)*100}%"></i></div>
       <button class="main ${C?"hot":""}" ${_.id===0?'id="navigate"':""} data-job="${_.id}">${_.id===0?C?"\u0E44\u0E1B\u0E2A\u0E48\u0E07\u0E17\u0E35\u0E48\u0E10\u0E32\u0E19":"\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19":C?"\u0E23\u0E31\u0E1A\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25":y?_.id===2?"\u0E04\u0E49\u0E19\u0E2B\u0E32 Elite":"\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22":"\u0E23\u0E2D\u0E40\u0E01\u0E34\u0E14\u0E43\u0E2B\u0E21\u0E48"}</button></div></div>`}).join("")}</div><p>\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22\u0E41\u0E25\u0E49\u0E27 ${w.research} \u0E04\u0E23\u0E31\u0E49\u0E07 \xB7 \u0E2A\u0E48\u0E07 Elite Core \u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A Aether Ring</p>`,me("navigate").onclick=s;for(let _ of[1,2])document.querySelector('[data-job="'+_+'"]').onclick=()=>{let E=e(),C=It.quests[_];if(E[C.field]>=C.goal)o({cmd:"claim",id:_});else{let y=h(_);if(!y){A();return}o({cmd:"attack",id:y.id}),i()}}}function p(){let w=e();me("pageContent").innerHTML=`<div class="row"><b>\u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D</b><strong>${w.sp} \u0E41\u0E15\u0E49\u0E21</strong></div>
      <div class="taskList">${It.skills.map(_=>`<div class="line">
       <div class="ability ability${_.id}">${Kc(_.id)}</div><div><b>${il(_.name)} \xB7 Lv. ${w.ranks[_.id]} / ${_.max_rank}</b> ${_.id===0||_.role==="active"?as(Ci(w,_.id)):""}
        <p>${["\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E1E\u0E25\u0E31\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27","\u0E1F\u0E37\u0E49\u0E19 HP","\u0E1F\u0E37\u0E49\u0E19 SP","DEF 30 \u0E27\u0E34 +","\u0E42\u0E08\u0E21\u0E15\u0E35\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25"][_.id]} ${Bs(w,_.id)} \xB7 ${_.cost} SP \xB7 ${_.cooldown} \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35</p></div>
       <button class="main upgrade" ${w.sp<1||w.ranks[_.id]>=_.max_rank?"disabled":""}>${w.ranks[_.id]>=_.max_rank?"MAX":"+1"}</button></div>`).join("")}</div>
      <p>\u0E40\u0E21\u0E37\u0E48\u0E2D Base Level \u0E2B\u0E23\u0E37\u0E2D Skill Level \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E30\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21 \u0E2D\u0E31\u0E1B\u0E2A\u0E01\u0E34\u0E25\u0E44\u0E14\u0E49\u0E08\u0E19\u0E16\u0E36\u0E07\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14</p>`,document.querySelectorAll(".upgrade").forEach((_,E)=>_.onclick=()=>{o({cmd:"up",id:E}),_.disabled=!0})}function x(){let w=e(),_=Fp(w),E=Kn(w),C=Fs(w),y=(k,O)=>`<div class="line"><span>${k}</span><b>${O}</b></div>`,b=(k,O=0)=>k.toFixed(O),R=Qi(w,"def")+(w.ward||0);me("pageContent").innerHTML=`<div class="row statHead"><b>\u0E41\u0E15\u0E49\u0E21\u0E04\u0E48\u0E32\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D</b><strong>${C} \u0E41\u0E15\u0E49\u0E21</strong><button class="main" id="respec" ${C===Lc(w.lv)?"disabled":""}>\u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15\u0E1F\u0E23\u0E35</button></div>
      <div class="taskList statList">${Ki.map(k=>{let O=Cp[k],v=w.stats[k],T=Bo(v),F=v>=ji;return`<div class="line stat-${k}"><span class="statChip">${O.short}</span>
          <div><b>${O.name} <small>${O.th}</small></b><p>${O.tip}</p></div>
          <strong class="statValue">${v}</strong>
          <span class="statCost">${F?"MAX":"\u0E43\u0E0A\u0E49 "+T}</span>
          <button class="main raise" data-key="${k}" data-n="1" ${F||C<T?"disabled":""} aria-label="\u0E40\u0E1E\u0E34\u0E48\u0E21 ${O.name} 1">+1</button>
          <button class="main raise" data-key="${k}" data-n="10" ${F||C<T?"disabled":""} aria-label="\u0E40\u0E1E\u0E34\u0E48\u0E21 ${O.name} \u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 10">+10</button></div>`}).join("")}</div>
      <p>Lv. 1 \u0E21\u0E35 50 \u0E41\u0E15\u0E49\u0E21 \u0E40\u0E25\u0E40\u0E27\u0E25\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E44\u0E14\u0E49 floor(\u0E40\u0E25\u0E40\u0E27\u0E25 \xF7 5) + 6 \u0E41\u0E15\u0E49\u0E21 \u0E04\u0E48\u0E32\u0E17\u0E35\u0E48\u0E2A\u0E39\u0E07\u0E02\u0E36\u0E49\u0E19\u0E43\u0E0A\u0E49\u0E41\u0E15\u0E49\u0E21\u0E15\u0E48\u0E2D\u0E02\u0E31\u0E49\u0E19\u0E21\u0E32\u0E01\u0E02\u0E36\u0E49\u0E19 \u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15\u0E44\u0E14\u0E49\u0E1F\u0E23\u0E35\u0E44\u0E21\u0E48\u0E08\u0E33\u0E01\u0E31\u0E14\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E17\u0E14\u0E25\u0E2D\u0E07\u0E23\u0E30\u0E1A\u0E1A</p>
      <h3>\u0E04\u0E48\u0E32\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E22\u0E48\u0E2D\u0E22</h3>
      <div class="statGrid subStats">
        ${y("ATK \u0E15\u0E35\u0E43\u0E01\u0E25\u0E49 / \u0E44\u0E01\u0E25",b(E.melee)+" / "+b(E.ranged))}${y("MATK",b(E.matkMin)+" ~ "+b(E.matkMax))}
        ${y("HP",'<span id="life"></span>')}${y("SP \xB7 Regen",'<span id="mana"></span> \xB7 '+b(E.regen,1)+"/\u0E27\u0E34")}
        ${y("DEF % / +\u0E2B\u0E19\u0E48\u0E27\u0E22",b(E.defPct,1)+"% / "+R)}${y("MDEF % / +\u0E2B\u0E19\u0E48\u0E27\u0E22",b(E.mdefPct,1)+"% / 0")}
        ${y("ASPD","+"+b(E.aspdPct,1)+"%")}${y("Hit / Flee",b(E.hit)+" / "+b(E.flee))}
        ${y("\u0E2D\u0E31\u0E15\u0E23\u0E32\u0E04\u0E23\u0E34 / \u0E14\u0E32\u0E40\u0E21\u0E08\u0E04\u0E23\u0E34",b(E.critRate,1)+"% / \xD7"+b(E.critMult,2))}${y("Overload / \u0E14\u0E32\u0E40\u0E21\u0E08",b(E.overRate,1)+"% / \xD7"+b(E.overMult,2))}
        ${y("\u0E40\u0E08\u0E32\u0E30 DEF / MDEF",b(E.pen,1)+"% / "+b(E.mpen,1)+"%")}${y("\u0E2B\u0E25\u0E1A / \u0E41\u0E21\u0E48\u0E19\u0E22\u0E33\u0E2A\u0E21\u0E1A\u0E39\u0E23\u0E13\u0E4C",b(E.dodge,1)+"% / "+b(E.sure,1)+"%")}
      </div>
      <h3>\u0E2A\u0E01\u0E34\u0E25\u0E41\u0E25\u0E30\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C</h3>
      <div class="statGrid">${y("Skill Lv. "+w.skillLevel,w.skillExp+" / "+Vs(w.skillLevel))}${y("XP",w.xp+" / "+qr(w.lv))}
        ${y("Star Punch",_.atk)}${y("Nova Pulse",Bs(w,1))}${y("\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27\u0E40\u0E14\u0E34\u0E19",_.speed+"%")}${y("Skill Points",w.sp)}</div>
      <details id="elementChart" ${f?"open":""}>
      <summary><span>\u0E18\u0E32\u0E15\u0E38\u0E2D\u0E32\u0E27\u0E38\u0E18 ${as(Ci(w))}</span><span>\u0E15\u0E32\u0E23\u0E32\u0E07\u0E18\u0E32\u0E15\u0E38</span></summary>
      <p>\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E18\u0E32\u0E15\u0E38\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E41\u0E25\u0E30\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19 \u0E2A\u0E01\u0E34\u0E25\u0E42\u0E08\u0E21\u0E15\u0E35\u0E43\u0E0A\u0E49\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E2A\u0E01\u0E34\u0E25\u0E40\u0E2D\u0E07 \u0E18\u0E32\u0E15\u0E38\u0E04\u0E39\u0E13\u0E2B\u0E25\u0E31\u0E07\u0E2A\u0E38\u0E14\u0E2B\u0E25\u0E31\u0E07\u0E2B\u0E31\u0E01\u0E40\u0E01\u0E23\u0E32\u0E30\u0E41\u0E25\u0E30\u0E04\u0E23\u0E34</p>
      ${GM()}
      <p>\u0E41\u0E16\u0E27\u0E04\u0E37\u0E2D\u0E1C\u0E39\u0E49\u0E42\u0E08\u0E21\u0E15\u0E35 \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C\u0E04\u0E37\u0E2D\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A \xB7 \xD72 \u0E2A\u0E2D\u0E07\u0E40\u0E17\u0E48\u0E32 \xB7 \xBD \u0E04\u0E23\u0E36\u0E48\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 \xB7 \xD70 \u0E44\u0E23\u0E49\u0E1C\u0E25 \xB7 \u2013 \u0E1B\u0E01\u0E15\u0E34</p>
    </details>`,me("elementChart").ontoggle=k=>{f=k.target.open};let L=me("respec");L.onclick=()=>{if(L.dataset.armed){o({cmd:"respec",confirm:!0}),L.disabled=!0;return}L.dataset.armed="1",L.textContent="\u0E01\u0E14\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19",L.classList.add("hot"),setTimeout(()=>{L.isConnected&&!L.disabled&&(delete L.dataset.armed,L.textContent="\u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15\u0E1F\u0E23\u0E35",L.classList.remove("hot"))},4e3)},document.querySelectorAll(".raise").forEach(k=>k.onclick=()=>{o({cmd:"stat",key:k.dataset.key,n:Number(k.dataset.n)}),document.querySelectorAll(".raise").forEach(O=>{O.disabled=!0})}),u()}function m(w){l.reset(),a=w,r.pose="idle",r.elevation=0,me("sectionTitle").textContent=VM[w],document.querySelectorAll("[data-tab]").forEach(_=>_.setAttribute("aria-pressed",Number(_.dataset.tab)===w)),me("mounts").hidden=w!==0,me("pageContent").className="tab"+w,me("readout").scrollTop=0,A()}let g=w=>[...w.gear,"/",w.sp,...Ki.map(_=>w.stats?.[_]),...w.ranks,w.lv,w.xp,w.stone,w.cores,w.kills,w.research,w.owned.length,w.job,w.ward,w.boost,...Object.values(w.stock),a===2?t.state.enemies.filter(_=>_.hp).length:0].join(":");function A(){c=g(e()),l.ring(),[l.render,x,d,p][a]()}function S(){me("owner")&&(u(),g(e())!==c&&A())}function M(w=0){let _=["\u0E25\u0E32\u0E40\u0E27\u0E19\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E1F\u0E49\u0E32\u0E17\u0E30\u0E40\u0E25","\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C","\u0E01\u0E38\u0E2B\u0E25\u0E32\u0E1A","\u0E2D\u0E33\u0E1E\u0E31\u0E19","\u0E01\u0E23\u0E21\u0E17\u0E48\u0E32","\u0E1E\u0E25\u0E31\u0E21\u0E25\u0E32\u0E22\u0E08\u0E38\u0E14","\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C\u0E25\u0E32\u0E22\u0E17\u0E32\u0E07","\u0E14\u0E34\u0E19\u0E40\u0E1C\u0E32","\u0E2A\u0E19\u0E17\u0E30\u0E40\u0E25","\u0E44\u0E2D\u0E23\u0E34\u0E2A","\u0E2B\u0E21\u0E2D\u0E01\u0E04\u0E23\u0E32\u0E21","\u0E27\u0E07\u0E42\u0E04\u0E08\u0E23","\u0E15\u0E32\u0E23\u0E32\u0E07\u0E2B\u0E21\u0E32\u0E01\u0E23\u0E38\u0E01","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E17\u0E23\u0E32\u0E22","\u0E2B\u0E21\u0E39\u0E48\u0E14\u0E32\u0E27"],E=Oe("tabletTheme",0);me("panel").dataset.theme=E,me("body").innerHTML=`
    ${jc}
    <div class="case"><div class="screen">
      <header><h2><img src="public/reo.svg" alt="">My Tablet<button id="skinPicker" aria-label="\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15" data-hint="\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15" popovertarget="skins">${Ws("palette")}</button></h2>
      <section id="skins" popover="auto" aria-label="\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">
        <strong>\u0E2A\u0E35\u0E41\u0E25\u0E30\u0E25\u0E32\u0E22\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15</strong>
        <div class="themes">${_.map((y,b)=>`<button data-theme="${b}" aria-pressed="${b===E}">${y}</button>`).join("")}</div>
      </section>
      <nav>${zM.map((y,b)=>`<button data-tab="${b}">${Ws(["bag","character","quest","skills"][b])}${y}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${Ce("close")}</button></header>
      <div class="readings">
        <section class="bio">
          <div class="pilot"><div class="row"><strong id="owner"></strong><b id="level"></b></div><span id="career"></span></div>
          <div class="studio"><canvas id="studio" width="530" height="780"></canvas>
          <div id="mounts"></div></div>
        </section>
        <section id="readout"><div class="readout-title row"><h3 id="sectionTitle"></h3><div id="wallet">${f0.map(({key:y,name:b,icon:R})=>`<div>${HM(R)}<b id="${y}"></b> <span>${b}</span></div>`).join('<i aria-hidden="true">|</i>')}</div></div>
        <div id="pageContent"></div></section>
      </div>
    </div></div>`;let C=me("skins");C.onbeforetoggle=y=>{if(y.newState!=="open")return;let b=me("skinPicker").getBoundingClientRect();C.style.left=Math.max(10,Math.min(innerWidth-356,b.left-16))+"px",C.style.top=b.bottom+7+"px"},C.onclick=y=>{let b=y.target.closest("button[data-theme]");if(b){An("tabletTheme",Number(b.dataset.theme)),me("panel").dataset.theme=b.dataset.theme;for(let R of C.querySelectorAll("button"))R.setAttribute("aria-pressed",R===b)}},l.bind(),r.angle=0,r.studio=!0,o({cmd:"tablet",open:!0}),me("sleep").onclick=i,document.querySelectorAll("[data-tab]").forEach(y=>y.onclick=()=>m(Number(y.dataset.tab))),u(),m(w)}return{open:M,update:S}}var pt=n=>document.getElementById(n);function p0(n,t,e,i,s,r){let o=pt("panel"),a=pt("body"),c=n.options,f=r0(t,e,i),l=t.send,u="",h;function d(L=!1){h=c0(L,t,e,x,p)}function p(){if(u!=="tablet"||matchMedia("(prefers-reduced-motion: reduce)").matches)return o.close();o.classList.contains("lowering")||(o.classList.add("lowering"),Promise.allSettled(o.getAnimations().map(L=>L.finished)).then(()=>o.close()))}o.oncancel=L=>{L.preventDefault(),p()};function x(L,k,O){a.onpointerdown=a.onpointermove=a.onpointerup=a.onpointercancel=a.onlostpointercapture=null,u=L,o.className=L,o.querySelector("h2").textContent=k,a.innerHTML=O,o.open||o.showModal(),window.dispatchEvent(new Event("stopmovement"))}pt("close").onclick=p,o.onclose=()=>{u==="tablet"&&l({cmd:"tablet",open:!1}),c.studio=!1,u="",h=null,a.innerHTML=""},o.onclick=L=>{if(L.target.closest("#skins"))return;let k=o.getBoundingClientRect();(L.clientX<k.left||L.clientX>k.right||L.clientY<k.top||L.clientY>k.bottom)&&p()};function m(){let L=e();if(L.stone>=It.quests[0].goal)l({cmd:"lab"});else{let k=t.state.nodes.filter(O=>O.time<=0).sort((O,v)=>Vt(O,L)-Vt(v,L))[0];k?l({cmd:"collect",id:k.id}):i("\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E15\u0E31\u0E27\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}p()}let g=d0({view:n,client:t,self:e,close:p,navigate:m});function A(L){x("tablet","My Tablet",""),g.open(L)}let S=()=>A(0),M=S,w=()=>A(2),_=()=>A(3);function E(){let L=e().area;x("mapPanel",It.maps[L].name,`
      <canvas id="largeMap" width="760" height="880"></canvas>
      <p>\u0E41\u0E15\u0E30\u0E1A\u0E19\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19 \u0E27\u0E07\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E04\u0E37\u0E2D\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E01\u0E31\u0E1A\u0E10\u0E32\u0E19</p>
      <button class="main" id="home">\u0E01\u0E25\u0E31\u0E1A Gadolinium Base</button>`),pt("home").onclick=()=>{l({cmd:"home"}),p()},pt("largeMap").onclick=k=>{let O=k.target.getBoundingClientRect(),v=Math.min(O.width/760,O.height/880)*(L?760/34:10),T=(k.clientX-O.left-O.width/2)/v,F=(k.clientY-O.top-O.height/2)/v+(L?88:-13),I=gn[L],H=Vt({x:T,z:F},I)<2.6?I:{x:T,z:F};l({cmd:"go",...H}),n.markerAt(H),p()}}function C(){let L=e(),k=(O,v)=>v.map((T,F)=>`<button class="swatch ${L[O]===F?"current":""}" data-field="${O}" data-choice="${F}" style="background:${T}" aria-label="${O} ${F+1}"></button>`).join("");pt("appearance").innerHTML=`<div class="col">
      <div class="row"><input id="name" maxlength="14" aria-label="\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19"><button id="rename" class="main">\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D</button></div>
      <div class="line">\u0E0A\u0E38\u0E14\u0E2A\u0E33\u0E23\u0E27\u0E08<div class="row">${k("suit",ss.map(O=>O[0]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E21<div class="row">${k("hairId",$o.map(O=>O[1]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E34\u0E27<div class="row">${k("skin",rs)}</div></div>
      ${[["haircut","\u0E17\u0E23\u0E07\u0E1C\u0E21",Br],["faceId","\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32",Or],["job","\u0E2D\u0E32\u0E0A\u0E35\u0E1E",Fr]].map(([O,v,T])=>`<div class="line picker"><label for="${O}">${v}</label><div>
        <button aria-label="${v}\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32" data-step="-1">${Ce("back")}</button>
        <select id="${O}">${T.map((F,I)=>'<option value="'+I+'" '+(I===L[O]?"selected":"")+">"+(O==="job"?"":String(I+1).padStart(2,"0")+" \xB7 ")+F+"</option>").join("")}</select>
        <button aria-label="${v}\u0E16\u0E31\u0E14\u0E44\u0E1B" data-step="1">${Ce("next")}</button></div></div>`).join("")}
      <button class="main hot" id="done">\u0E01\u0E25\u0E31\u0E1A\u0E2A\u0E39\u0E48\u0E40\u0E01\u0E21</button></div>`;for(let O of["haircut","faceId","job"]){let v=pt(O);v.onchange=()=>l(O==="job"?{cmd:O,id:+v.value}:{cmd:"look",[O]:+v.value});for(let T of v.parentNode.querySelectorAll("button"))T.onclick=()=>{v.selectedIndex=(v.selectedIndex+ +T.dataset.step+v.length)%v.length,v.onchange()}}pt("name").value=L.name,pt("rename").onclick=()=>{let O=pt("name").value.trim();jo(O)?(l({cmd:"look",name:O}),pt("rename").textContent="\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27"):(pt("name").setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),pt("name").reportValidity())},pt("name").oninput=()=>{pt("name").setCustomValidity(""),pt("rename").textContent="\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D"},pt("done").onclick=p,document.querySelectorAll(".swatch").forEach(O=>O.onclick=()=>{let{field:v,choice:T}=O.dataset;l({cmd:"look",[v]:Number(T)}),O.parentElement.querySelector(".current")?.classList.remove("current"),O.classList.add("current")})}function y(){x("prefs","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32",`
      <nav class="choices">${["\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B","\u0E20\u0E32\u0E1E","\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E1A\u0E31\u0E0D\u0E0A\u0E35"].map((T,F)=>'<button data-pref="'+F+'">'+T+"</button>").join("")}</nav>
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
      <p>\u0E04\u0E25\u0E34\u0E01\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19\u0E04\u0E35\u0E22\u0E4C\u0E25\u0E31\u0E14 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E41\u0E01\u0E49\u0E44\u0E02 \u0E41\u0E16\u0E27\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E30\u0E21\u0E35\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E08\u0E30\u0E43\u0E0A\u0E49\u0E41\u0E17\u0E19\u0E1B\u0E38\u0E48\u0E21\u0E40\u0E14\u0E34\u0E21 \u0E01\u0E14\u0E25\u0E39\u0E01\u0E28\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E14\u0E49\u0E15\u0E25\u0E2D\u0E14</p></section>`),C();let L=["general","graphics","sound","account"];function k(T){L.forEach((F,I)=>pt(F).hidden=I!==T);for(let F of a.querySelectorAll("[data-pref]"))F.setAttribute("aria-pressed",+F.dataset.pref===T)}for(let T of a.querySelectorAll("[data-pref]"))T.onclick=()=>k(+T.dataset.pref);k(0),pt("weather").checked=c.weather,pt("weather").onchange=T=>{c.weather=T.target.checked,An("weather",c.weather)};function O(){pt("audio").innerHTML=Ce(r.enabled?"audio":"mute")+" \u0E40\u0E2A\u0E35\u0E22\u0E07\u0E40\u0E01\u0E21 <b>"+(r.enabled?"ON":"OFF")+"</b>",pt("audio").setAttribute("aria-pressed",r.enabled)}O(),pt("audio").onclick=()=>{r.enabled=!r.enabled,An("sound",r.enabled),O(),s(580,822)},pt("volume").value=r.volume*100,pt("volume").oninput=T=>{r.volume=+T.target.value/100,An("volume",r.volume)},pt("quality").value=c.quality,pt("quality").onchange=T=>{c.quality=T.target.value,n.resize(),An("quality",c.quality)},pt("leftTurn").onclick=()=>c.yaw-=Math.PI/4,pt("rightTurn").onclick=()=>c.yaw+=Math.PI/4;function v(T){c.zoomPercent=bc(T),pt("zoom").textContent=c.zoomPercent+"%"}v(c.zoomPercent),pt("reset").onclick=()=>{v(100),c.yaw=0},pt("minus").onclick=()=>v(c.zoomPercent-20),pt("plus").onclick=()=>v(c.zoomPercent+20)}let b={bag:M,skills:_,profile:S,character:()=>A(1),quest:w,settings:y,radar:E,party:()=>f.openGroup("party"),guild:()=>f.openGroup("guild")};for(let[L,k]of Object.entries(b))pt(L).onclick=k;function R(){if(f.update(),!o.open)return;if(h)return h();let L=e();u==="tablet"&&g.update(),u==="mapPanel"&&Jc(pt("largeMap"),t.state,L,0,!0),u==="prefs"&&(pt("online").textContent=t.mode==="online"?t.state.players.length+" \u0E04\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C":"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27")}return{update:R,line:f.line,app:d}}var Ye=n=>document.getElementById(n),hf=[["haircut","\u0E17\u0E23\u0E07\u0E1C\u0E21",Br],["faceId","\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32",Or],["hairId","\u0E2A\u0E35\u0E1C\u0E21",["\u0E21\u0E48\u0E27\u0E07","\u0E01\u0E23\u0E21\u0E17\u0E48\u0E32","\u0E2A\u0E49\u0E21"],$o.map(n=>n[1])],["skin","\u0E2A\u0E35\u0E1C\u0E34\u0E27",["\u0E1E\u0E35\u0E0A","\u0E19\u0E49\u0E33\u0E1C\u0E36\u0E49\u0E07","\u0E19\u0E49\u0E33\u0E15\u0E32\u0E25\u0E40\u0E02\u0E49\u0E21","\u0E04\u0E23\u0E35\u0E21"],rs],["suit","\u0E0A\u0E38\u0E14\u0E2A\u0E33\u0E23\u0E27\u0E08",["\u0E04\u0E23\u0E35\u0E21","\u0E1F\u0E49\u0E32","\u0E21\u0E48\u0E27\u0E07","\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E07"],ss.map(([n,,t])=>"linear-gradient(135deg,"+n+" 65%,"+t+" 65%)")]],WM=n=>String(n).padStart(2,"0");function m0(n,t){let e=Ye("dressForm"),i=Ye("model"),s=Ye("dressName"),r=Ye("enterGame"),o=t.preview,a={...o},c,f,l=!1,u={angle:.22,close:!1},h=[];for(let[m,g,A,S]of hf){let E=function(C,y){let b=document.createElement("button");return b.type="button",b.setAttribute("aria-label",C),b.title=C,b.onclick=y,_.append(b),b},M=document.createElement("div");M.setAttribute("role","group"),M.setAttribute("aria-label",g);let w=document.createElement("span");w.textContent=g;let _=document.createElement("div");if(M.append(w,_),Ye("dressOptions").append(M),S){_.className="dyes";let C=A.map((y,b)=>{let R=E(g+" "+y,()=>{a[m]=b,d()});return R.style.background=S[b],R});h.push(()=>C.forEach((y,b)=>y.setAttribute("aria-pressed",a[m]===b)))}else{_.className="cycle";let C=b=>{a[m]=(a[m]+b+A.length)%A.length,d()};E(g+"\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",()=>C(-1)).innerHTML=Ce("back");let y=document.createElement("select");y.setAttribute("aria-label",g),A.forEach((b,R)=>y.add(new Option(WM(R+1)+"  \xB7  "+b,R))),y.onchange=()=>{a[m]=+y.value},_.append(y),E(g+"\u0E16\u0E31\u0E14\u0E44\u0E1B",()=>C(1)).innerHTML=Ce("next"),h.push(()=>y.value=a[m])}}function d(){for(let m of h)m()}s.oninput=()=>{s.setCustomValidity(""),Ye("nameLength").textContent=s.value.length+"/14"};function p(m){u.close=m,u.angle=m?0:.22,i.parentElement.classList.toggle("closeup",m),Ye("detail").setAttribute("aria-pressed",m),Ye("detail").innerHTML=m?"\u0E14\u0E39\u0E40\u0E15\u0E47\u0E21\u0E15\u0E31\u0E27":Ce("inspect")+" \u0E14\u0E39\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32"}function x(){a={...o},s.value=o.name,s.oninput(),p(!1),d()}return Ye("restore").onclick=x,Ye("shuffle").onclick=()=>{for(let[m,,g]of hf)a[m]=Math.floor(Math.random()*g.length);d()},Ye("turnLeft").onclick=()=>u.angle-=Math.PI/4,Ye("turnRight").onclick=()=>u.angle+=Math.PI/4,Ye("detail").onclick=()=>p(!u.close),i.onpointerdown=m=>{!m.isPrimary||m.button!==0||(i.setPointerCapture(m.pointerId),c={id:m.pointerId,x:m.clientX,angle:u.angle})},i.onpointermove=m=>{c?.id===m.pointerId&&(u.angle=c.angle+(m.clientX-c.x)*Math.PI*2/i.clientWidth)},i.onlostpointercapture=()=>{c=null},e.onsubmit=m=>{if(m.preventDefault(),l||t.mode==="reconnecting")return;let g=s.value.trim();if(!jo(g)){s.setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),s.reportValidity();return}l=!0,e.inert=!0,r.textContent="\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u2026";let A={name:g};for(let[S]of hf)A[S]=a[S];t.enter(A)},x(),Ye("load").hidden=!0,Ye("wardrobe").hidden=!1,m=>{if(f!==t.mode){f=t.mode;let M=Ye("dressMode");M.textContent={online:"\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C",solo:"\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27",reconnecting:"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48\u2026",entering:"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u2026"}[f],M.dataset.mode=f,r.disabled=f==="reconnecting"||l}if(o!==t.preview){let M=JSON.stringify(o)!==JSON.stringify(t.preview);o=t.preview,M&&x()}let g=Math.min(2,devicePixelRatio),A=Math.round(i.clientWidth*g),S=Math.round(i.clientHeight*g);!A||!S||((i.width!==A||i.height!==S)&&(i.width=A,i.height=S),n.dress(a,m,Ye("avatar"),i,u))}}Hm();var XM=o0(),qM=a0(),Re;try{Re=Om(pt("game"))}catch(n){throw pt("load").textContent="\u0E40\u0E1B\u0E34\u0E14\u0E09\u0E32\u0E01 3D \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E42\u0E1B\u0E23\u0E14\u0E43\u0E0A\u0E49\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E17\u0E35\u0E48\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A WebGL 2",n}var ze=Re.options;ze.weather=Oe("weather",!0);ze.quality=Oe("quality",ze.quality);Re.resize();var S0=matchMedia("(pointer:coarse)").matches||innerWidth<740,Fi,rl={enabled:Oe("sound",!0),volume:Oe("volume",1)};function Ui(n,t=n,e=.137,i=.063){if(!rl.enabled||!rl.volume||!Fi)return;i*=rl.volume;let s=Fi.createOscillator(),r=Fi.createGain(),o=Fi.currentTime;s.type="sine",s.frequency.setValueAtTime(n,o),s.frequency.exponentialRampToValueAtTime(t,o+e),r.gain.setValueAtTime(.001,o),r.gain.exponentialRampToValueAtTime(i,o+.011),r.gain.exponentialRampToValueAtTime(.001,o+e),s.connect(r).connect(Fi.destination),s.start(),s.stop(o+e)}function w0(){!Fi&&window.AudioContext&&(Fi=new AudioContext),Fi?.state==="suspended"&&Fi.resume()}addEventListener("pointerdown",n=>{w0(),n.target.closest("button")&&Ui(480,760,.096,.036)});var ie=Jm($M),ta,oi=ie.send,yn=()=>ie.state?.players.find(n=>n.id===ie.id),Qr=p0(Re,ie,yn,to,Ui,rl),T0=s0(yn,oi,()=>Qr.app()),Ni=null,ol=!1,g0="",x0=0,ea=new Map;function to(n){let t=document.createElement("div");t.className="notice",t.textContent=n,pt("notices").appendChild(t),pt("notices").childElementCount>3&&pt("notices").firstChild.remove(),setTimeout(()=>t.remove(),2500)}function Zr(n,t,e,i,s,r){let o=ea.get(n);o||(o=document.createElement("div"),o.className="label "+t,pt("labels").appendChild(o),ea.set(n,o)),o.dataset.text!==e&&(o.textContent=e,o.dataset.text=e);let a=Re.place(i,r,s);return o.style.transform="translate("+Math.round(a.x)+"px,"+Math.round(a.y)+"px) translate(-50%,-100%)",o.hidden=!1,o}function $M(n){if(n.kind==="chat"){Qr.line(n);return}if(!(n.id!==ie.id&&n.kind!=="damage"&&n.kind!=="pulse")&&(n.kind==="byte"&&ie.wallet&&(ie.wallet.bytes=n.total),["xp","skillxp","byte","level","loot","info"].includes(n.kind)&&Qr.line(n),n.kind!=="skillxp"&&(Re.effect(n),n.kind!=="defeat")))if(["xp","byte","damage","hurt","heal","immune"].includes(n.kind)){let t=Symbol(),e=Zr(t,"gain "+n.kind,n.text,n.x,n.kind==="damage"?1.82:n.kind==="xp"?3.63:n.kind==="byte"?3.2:3,n.z);(n.kind==="damage"||n.kind==="hurt")&&zm(e,n),setTimeout(()=>{ea.delete(t),e.remove()},950),n.kind==="damage"&&Ui(234,57,.158,.114),n.kind==="hurt"&&Ui(166,85),n.kind==="heal"&&Ui(315,977,.39)}else n.kind==="pulse"?Ui(877,155,.393):(to(n.text),(n.kind==="level"||n.kind==="loot")&&(Ui(661,674),setTimeout(()=>Ui(891,948,.2),127),n.kind==="level"&&setTimeout(()=>Ui(1347,1350,.4),266)))}function YM(n){if(n.dead||n.mining!=null)return null;if(n.sit)return{cmd:"tentApp",text:"\u0E41\u0E15\u0E48\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C"};let t=gn[n.area];if(Vt(n,t)<5)return{cmd:"go",x:t.x,z:t.z,text:"\u0E44\u0E1B "+It.maps[1-n.area].name};let e=ie.state.nodes.find(i=>!i.time&&Vt(i,n)<2.07);return e?{cmd:"collect",id:e.id,text:"\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:Vt(n,ue)<2.37&&n.stone>=It.quests[0].goal?{cmd:"lab",text:"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:null}pt("action").onclick=()=>{Ni?.cmd==="tentApp"?Qr.app(!0):Ni&&oi(Ni)};function A0(n,t){!yn()||yn().dead||(oi(n===2?{cmd:"heal"}:{cmd:"attack",id:t,skill:n}),n!==2&&Yn(yn())&&to("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22"))}pt("sit").onclick=()=>oi({cmd:"sit"});var ci=pt("game"),_0=jm(ci),ti=null,en=null,Jr=null,cs=null;function E0(n,t){if(yn()?.area)return null;let e=null,i=1/0,s=(r,o,a)=>{if(r.hp===0||r.time>0)return;let c=Re.place(r.x,r.z,o),f=Re.place(r.x,r.z,0),l=Math.max(S0?24:12,Math.abs(f.y-c.y)*a),u=Math.hypot((c.x-n)*1.19,c.y-t)/l;u<=1&&u<i&&(i=u,e=r)};for(let r of ie.state.enemies)s(r,r.elite?1.12:.828,1.22);for(let r of ie.state.nodes)s(r,.71,1.17);return s(ue,1,.78),e}var ai=new Map,v0;function ff(n){ze.zoomPercent=bc(n);let t=pt("zoomBadge");t.textContent="\u0E0B\u0E39\u0E21 "+ze.zoomPercent+"%",t.hidden=!1,clearTimeout(v0),v0=setTimeout(()=>t.hidden=!0,1200)}var jr,C0=()=>{let[n,t]=ai.values();return Math.hypot(n.x-t.x,n.y-t.y)};ci.oncontextmenu=n=>n.preventDefault();ci.onpointerdown=n=>{if(n.pointerType==="touch"&&(ai.set(n.pointerId,{x:n.clientX,y:n.clientY}),ai.size>=2)){ti=null,jr={size:Math.max(C0(),8),zoom:ze.zoomPercent};return}n.button===2?(ti=null,en={x:n.clientX,y:n.clientY,yaw:ze.yaw,moved:!1},ci.setPointerCapture(n.pointerId)):n.button===0&&yn()&&(n.pointerType==="mouse"?(ti=null,R0(n.clientX,n.clientY)):ti=[n.clientX,n.clientY])};ci.onpointermove=n=>{if(ai.has(n.pointerId)&&ai.set(n.pointerId,{x:n.clientX,y:n.clientY}),jr&&ai.size>=2){let t=jr.zoom*C0()/jr.size;Math.abs(t-ze.zoomPercent)>=20/2+2&&ff(t)}en&&(Math.hypot(n.clientX-en.x,n.clientY-en.y)>5&&(en.moved=!0),en.moved&&(ze.yaw=en.yaw-(n.clientX-en.x)*.008)),n.pointerType==="mouse"&&(Jr={x:n.clientX,y:n.clientY})};ci.onpointerleave=()=>{Jr=null};ci.onlostpointercapture=ci.onpointercancel=n=>{ai.delete(n.pointerId),ai.size<2&&(jr=null),en=null,ti=null};ci.onpointerup=n=>{if(ai.delete(n.pointerId),ai.size<2&&(jr=null),en||n.button!==0){let i=n.clientX,s=n.clientY;en&&!en.moved&&n.button===2?yn()?.sit&&Re.onTent(ie.id,i,s)?(cs=null,Qr.app(!0)):cs&&n.timeStamp-cs.at<420&&Math.hypot(i-cs.x,s-cs.y)<12?(ze.yaw=0,ff(100),cs=null):cs={x:i,y:s,at:n.timeStamp}:cs=null,en=null,ti=null;return}if(!ti||!yn())return;let t=n.clientX,e=n.clientY;if(Math.hypot(ti[0]-t,ti[1]-e)>20){ti=null;return}ti=null,R0(t,e)};function R0(n,t){eo.size&&al();let e=gn[yn().area],i=Re.place(e.x,e.z,1.35),s=Re.place(e.x,e.z),r=Math.hypot(i.x-n,i.y-t)<Math.abs(s.y-i.y)*1.2?e:Re.unproject(n,t),o=E0(n,t);o?o===ue?yn().stone<It.quests[0].goal?pt("quest").click():oi({cmd:"lab"}):o.hp?A0(0,o.id):oi({cmd:"collect",id:o.id}):(oi({cmd:"go",x:r.x,z:r.z}),Re.markerAt(r))}ci.onwheel=n=>{n.deltaY&&ff(ze.zoomPercent-Math.sign(n.deltaY)*20)};var eo=new Set,ZM=["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"],ls=pt("pad"),Kr=null,y0="",uf=0;function na(n=!1){let t=(f,l)=>eo.has(f)||eo.has(l)?1:0,e=Kr?.x??t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),i=Kr?.z??t("KeyS","ArrowDown")-t("KeyW","ArrowUp"),s=Kr?.run??!!t("ShiftLeft","ShiftRight"),r=e*Math.cos(ze.yaw)+i*Math.sin(ze.yaw),o=i*Math.cos(ze.yaw)-e*Math.sin(ze.yaw),a={cmd:"move",x:r,z:o,run:s},c=r||o?JSON.stringify(a):"";c===y0&&(!c||performance.now()-uf<186)||!n&&Kr&&performance.now()-uf<47||(y0=c,uf=performance.now(),oi(a))}function al(){eo.clear(),Kr=null,ls.firstElementChild.style.transform="",na(!0)}function P0(n){let t=ls.getBoundingClientRect(),e=t.width*.364,i=(n.clientX-t.left-t.width/2)/e,s=(n.clientY-t.top-t.height/2)/e,r=Math.hypot(i,s),o=Math.max(1,r);Kr={x:i/o,z:s/o,run:r>.76},ls.firstElementChild.style.transform="translate("+i/o*e+"px,"+s/o*e+"px)",na()}ls.onpointerdown=n=>{ls.setPointerCapture(n.pointerId),P0(n)};ls.onpointermove=n=>{ls.hasPointerCapture(n.pointerId)&&P0(n)};ls.onlostpointercapture=al;addEventListener("blur",al);addEventListener("stopmovement",al);addEventListener("keydown",n=>{if(!yn()||pt("panel").open||n.target.closest("input,select,textarea")||n.ctrlKey||n.altKey||n.metaKey)return;if(w0(),T0.press(n)){n.preventDefault();return}if(ZM.includes(n.code)){n.preventDefault(),eo.add(n.code),na();return}if(n.repeat)return;if(n.code==="Space"){n.preventDefault(),A0(0,yn().selected??void 0);return}if(n.code==="Escape"&&!pt("chatBox").hidden){pt("chat").click();return}if(n.code==="KeyZ"){n.preventDefault(),oi({cmd:"pickup"});return}let t={KeyX:"sit",KeyB:"bag",KeyV:"skills",KeyN:"quest",KeyM:"party",Comma:"guild",KeyC:"character",Enter:"chat",Escape:"settings",KeyF:"action"}[n.code];t&&(n.preventDefault(),pt(t).click())});addEventListener("keyup",n=>{eo.delete(n.code)&&na()});var Ue=(n,t)=>{pt(n).textContent!==t&&(pt(n).textContent=t)},sl=!1;function JM(n){let t=S0||innerWidth<740;ol||(pt("load").hidden=!0,pt("hud").hidden=!1,ol=!0,x0=performance.now()),g0!==ie.mode&&(ie.mode==="reconnecting"&&to("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48\u2026"),ie.mode==="solo"&&location.protocol!=="file:"&&to("\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27"),g0=ie.mode),pt("tip").dataset.narrow!==String(t)&&(pt("tip").dataset.narrow=t,pt("tip").innerHTML=t?"\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E08\u0E2D\u0E22\u0E0B\u0E49\u0E32\u0E22":"<kbd>W A S D</kbd> \u0E40\u0E14\u0E34\u0E19 &nbsp; <kbd>Shift</kbd> \u0E27\u0E34\u0E48\u0E07 &nbsp; \xB7 &nbsp; \u0E04\u0E25\u0E34\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19"),pt("tip").style.opacity=n.walk>.25||n.sit||performance.now()-x0>17e3?0:1,Ue("playerName",n.name),Ue("jobName",Fr[n.job]),T0.update(n);let e=Jr&&!en&&!pt("panel").open&&E0(Jr.x,Jr.y);qM(e?.item!=null?It.items[e.item].name:null),(Jr||en)&&!pt("panel").open?_0(en?"rotate":e?.hp?"enemy":e&&e!==ue?"loot":"hand",performance.now()):_0("hand",0),Ue("cash",tl(ie.wallet?.bytes)),Ue("lv","Base Lv. "+n.lv),Ue("skillLevel","Skill Lv. "+n.skillLevel),Ue("hp",Math.ceil(n.hp)+" / "+xn(n)),Ue("energy",Math.floor(n.energy)+" / "+_n(n)),Ue("buffs",[n.ward?"DEF +"+n.ward+" \u2022 "+Math.ceil(n.wardTime)+"s":"",n.boost?"ATK +"+n.boost+" \u2022 "+Math.ceil(n.boostTime)+"s":""].filter(Boolean).join("   ")),pt("buffs").hidden=!(n.ward||n.boost);for(let[a,c,f]of[["hp",n.hp,xn(n)],["energy",n.energy,_n(n)],["xp",n.xp,qr(n.lv)],["skillExp",n.skillExp,Vs(n.skillLevel)]]){let l=100*c/f,u=pt(a);u.parentElement.querySelector("i").style.width=l+"%",a==="xp"||a==="skillExp"?Ue(a,l.toFixed(2).padStart(5,"0")+"%"):u.parentElement.style.setProperty("--shade",Math.max(0,1-l/65))}let i=ie.state.sky,s=ie.state.enemies[n.selected];if(pt("target").hidden=!s?.hp,s?.hp){let a=It.monsters[s.type];Ue("monsterName",(s.elite?"\u2605 ":"")+a.name+" \u2022 Lv. "+s.level);let c=Qn[s.element]??Qn.neutral,f=Ii(Ci(n),s.element);Ue("monsterElement",c.name),pt("monsterElement").style.setProperty("--element",c.color),Ue("matchup","\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34 "+f*100+"%"),pt("matchup").dataset.factor=f,Ue("monsterHP",s.hp+" / "+s.max),Ue("affinity",(a.nocturnal?"\u263E":"\u2600")+(Wc(a,i)?" ATK +10%":" ATK \u221210%")),pt("target").querySelector("i").style.width=s.hp/s.max*100+"%"}XM(i),pt("quest").classList.toggle("ready",It.quests.some(a=>n[a.field]>=a.goal)),Ue("location",It.maps[n.area].name),pt("location").dataset.zone=Yn(n)?"base":"wild",pt("sp").hidden=n.sp===0,Ue("sp",String(n.sp));let r=Fs(n);if(pt("statPoints").hidden=r<2,Ue("statPoints",String(r)),pt("more").classList.toggle("alert",pt("extra").hidden&&(r>=2||n.sp>0)),n.sit!==sl&&(sl=n.sit,pt("sit").setAttribute("aria-label",sl?"\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C":"\u0E01\u0E32\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C\u0E1E\u0E31\u0E01\u0E1F\u0E37\u0E49\u0E19"),pt("sit").setAttribute("aria-pressed",sl)),Ni=YM(n),pt("action").hidden=!Ni,Ni&&pt("action").dataset.label!==Ni.text){pt("action").dataset.label=Ni.text;let a=document.createElement("kbd");a.textContent="F",pt("action").replaceChildren(a,Ni.text)}pt("respawn").hidden=!n.dead,n.dead&&Ue("respawn","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E43\u0E19 "+Math.ceil(n.dead)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35"),Jc(pt("minimap"),ie.state,n,ze.yaw);let o=pt("minimap").offsetWidth*.36;pt("north").style.transform="translate("+Math.sin(ze.yaw)*o+"px,"+-Math.cos(ze.yaw)*o+"px)",Qr.update()}function KM(n,t,e){let i="drop"+n.id,s=Zr(i,"pile","",n.x,.05,n.z),r=s.firstElementChild;if(!r){r=document.createElement("button");let l=n.items[0].item;r.innerHTML="<small></small><span>"+$r(l)+"</span>",r.dataset.hint=It.items[l].name,r.onclick=()=>{r.dataset.state==="locked"?to("\u0E2A\u0E07\u0E27\u0E19\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E17\u0E33\u0E14\u0E32\u0E40\u0E21\u0E08\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 \u2022 "+r.firstChild.textContent):oi({cmd:"pickup",id:n.id})},s.appendChild(r)}let o=Re.place(n.x,n.z,.05),a=o.x,c=o.y;for(let l of[0,60,-60,120,-120]){let u=e.filter(x=>o.y+l>=x.top&&o.y+l<=x.bottom),h=x=>u.every(m=>Math.abs(x-m.x)>=m.gap);if(h(o.x)){c=o.y+l;break}let p=u.flatMap(x=>[x.x-x.gap-1,x.x+x.gap+1]).filter(x=>x>=42&&x<=innerWidth-42&&h(x)).sort((x,m)=>Math.abs(x-o.x)-Math.abs(m-o.x))[0];if(p!==void 0){a=p,c=o.y+l;break}}e.push({x:a,top:c-58,bottom:c+58,gap:82}),s.style.translate=Math.round(a-o.x)+"px "+Math.round(c-o.y)+"px";let f=n.owner==null?"public":n.owner===t.id?"mine":"locked";if(r.dataset.state!==f||r.dataset.seconds!==String(n.seconds)){r.dataset.state=f,r.dataset.seconds=n.seconds;let l=f==="public"?n.seconds:n.seconds-Xr+Yc,u=f==="locked"?"\u0E23\u0E2D":f==="mine"?"\u0E02\u0E2D\u0E07\u0E40\u0E23\u0E32":"\u0E17\u0E38\u0E01\u0E04\u0E19";r.firstChild.textContent=u+" \xB7 "+l+" \u0E27\u0E34",r.setAttribute("aria-label",r.dataset.hint+" \u2022 "+u+" "+l+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35")}return i}function jM(n){let t=new Set;if(pt("gather").hidden=n.mining==null,n.mining!=null){let i=ie.state.nodes[n.mining];pt("gatherBar").value=1-n.action/i.duration,Ue("gatherTime",(Math.ceil(n.action*10)/10).toFixed(1)+" \u0E27\u0E34")}if(!n.area&&ie.state.ground?.length){let{x:i,y:s,z:r}=Re.actors.get(n.id).group.position,o=Re.place(i,r,s),a=Re.place(i,r,s+2.65).y,c=[{x:o.x,top:a,bottom:o.y+52,gap:Math.min(79,38+(o.y-a)*.2)}];for(let f of ie.state.ground)Vt(n,f)<16&&t.add(KM(f,n,c))}let e=gn[n.area];Vt(n,e)<12&&Vt(n,e)>5&&(Zr("gate","portal","\u2726 "+It.maps[1-n.area].name,e.x,3.23,e.z),t.add("gate"));for(let[i,s]of Re.actors){let r=ie.state.players.find(f=>f.id===i);if(!r||r.dead||!s.group.visible)continue;let{x:o,y:a,z:c}=s.group.position;Zr("p"+i,i===ie.id?"mine":"other",r.name,o,a+(r.sit?3.03:2.89),c),t.add("p"+i)}for(let i of ie.state.enemies){if(!i.hp||Vt(n,i)>(i.elite?8:5.4))continue;let s=Zr("e"+i.id,i.elite?"enemy elite":"enemy",(i.elite?"\u2605 Elite ":"")+It.monsters[i.type].name+"  Lv. "+i.level,i.x,2.07+i.elite*.69,i.z);s.firstElementChild||(s.appendChild(document.createElement("i")),s.style.setProperty("--element",(Qn[i.element]??Qn.neutral).color)),s.style.setProperty("--pc",i.hp/i.max*100+"%"),t.add("e"+i.id)}for(let i of ie.state.nodes){if(i.time||Vt(n,i)>11)continue;let s=Zr("n"+i.id,"stone","",i.x,1.48,i.z);s.firstElementChild||(s.innerHTML="<em>\u2726</em>"),t.add("n"+i.id)}for(let[i,s]of ea)typeof i=="string"&&!t.has(i)&&(s.remove(),ea.delete(i))}var M0=performance.now(),b0=0;function I0(n){let t=Math.max(0,Math.min(.16,(n-M0)/1e3));M0=n,ie.tick(t);let e=yn();!ol&&!e&&ie.preview&&(ta??(ta=m0(Re,ie)),ta(t)),e&&(ta&&(pt("wardrobe").remove(),ta=null),na(),Re.draw(ie.state,ie.id,t,pt("avatar"),pt("studio")),(n-b0>=62||!ol)&&(JM(e),b0=n),jM(e)),requestAnimationFrame(I0)}requestAnimationFrame(I0);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
