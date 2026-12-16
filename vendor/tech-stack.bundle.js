(()=>{var KA=Object.defineProperty;var JA=(i,e,t)=>e in i?KA(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var k=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var $A=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Fe=(i,e,t)=>JA(i,typeof e!="symbol"?e+"":e,t);function QA(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function jA(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function My(){let i=dl("canvas");return i.style.display="block",i}function sm(...i){let e="THREE."+i.shift();ea?ea("log",e,...i):console.log(e,...i)}function by(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=by(i);let e="THREE."+i.shift();if(ea)ea("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=by(i);let e="THREE."+i.shift();if(ea)ea("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function al(...i){let e=i.join(" ");e in v_||(v_[e]=!0,Ke(...i))}function Ty(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Fl(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function e1(i,e){return(i%e+e)%e}function op(i,e,t){return(1-t)*i+t*e}function Ay(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function om(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function t1(i,e){if(e.constructor===Float32Array)return i;let t=om(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function n1(i,e){if(e.constructor===Float32Array)return i;let t=om(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function i1(){let i={enabled:!0,workingColorSpace:fl,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===bt&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(r.r=Qo(r.r),r.g=Qo(r.g),r.b=Qo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rr?ul:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fl]:{primaries:e,whitePoint:n,transfer:ul,toXYZ:M_,fromXYZ:b_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:M_,fromXYZ:b_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),i}function Tr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function fp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}function dp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function vp(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Bs.fromArray(i,s);let a=r.x*Math.abs(Bs.x)+r.y*Math.abs(Bs.y)+r.z*Math.abs(Bs.z),l=e.dot(Bs),f=t.dot(Bs),u=n.dot(Bs);if(Math.max(-Math.max(l,f,u),Math.min(l,f,u))>a)return!1}return!0}function y1(i,e,t,n,r,s,o,a){let l;if(e.side===Bn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===us,a),l===null)return null;hu.copy(a),hu.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(hu);return f<t.near||f>t.far?null:{distance:f,point:hu.clone(),object:i}}function pu(i,e,t,n,r,s,o,a,l,f){i.getVertexPosition(a,fu),i.getVertexPosition(l,uu),i.getVertexPosition(f,cu);let u=y1(i,e,t,n,fu,uu,cu,N_);if(u){let h=new j;is.getBarycoord(N_,fu,uu,cu,h),r&&(u.uv=is.getInterpolatedAttribute(r,a,l,f,h,new _t)),s&&(u.uv1=is.getInterpolatedAttribute(s,a,l,f,h,new _t)),o&&(u.normal=is.getInterpolatedAttribute(o,a,l,f,h,new j),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c:f,normal:new j,materialIndex:0};is.getNormal(fu,uu,cu,d.normal),u.face=d,u.barycoord=h}return u}function U_(i,e,t,n,r,s,o){let a=Pp.distanceSqToPoint(i);if(a<t){let l=new j;Pp.closestPointToPoint(i,l),l.applyMatrix4(n);let f=r.ray.origin.distanceTo(l);if(f<r.near||f>r.far)return;s.push({distance:f,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(B_(r))r.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(B_(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Ks(i[t]);for(let r in n)e[r]=n[r]}return e}function B_(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function S1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function am(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}function Ko(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _u(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ry(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function T1(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function w1(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=Ry(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=T1(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function k_(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function z_(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function um(i,e,t,n){let r=N1(n);switch(t){case $p:return i*e;case jp:return i*e/r.components*r.byteLength;case fc:return i*e/r.components*r.byteLength;case cs:return i*e*2/r.components*r.byteLength;case uc:return i*e*2/r.components*r.byteLength;case Qp:return i*e*3/r.components*r.byteLength;case qi:return i*e*4/r.components*r.byteLength;case cc:return i*e*4/r.components*r.byteLength;case Rl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:case mc:return Math.max(i,16)*Math.max(e,8)/4;case dc:case pc:return Math.max(i,8)*Math.max(e,8)/2;case gc:case xc:case yc:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _c:case Ll:case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oc:case Uc:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nl:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N1(i){switch(i){case di:case Yp:return{byteLength:1,components:1};case la:case Zp:case Xi:return{byteLength:2,components:1};case ac:case lc:return{byteLength:2,components:4};case Hi:case oc:case Wi:return{byteLength:4,components:1};case Kp:case Jp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var H_,Lp,W_,Al,X_,sa,us,Bn,rr,Xs,oa,El,Np,Fp,q_,qs,Y_,Z_,K_,J_,$_,Q_,j_,ey,Op,Up,ty,ny,iy,ry,sy,oy,ay,ly,fy,bu,Tu,wu,jo,Au,Eu,Cu,Ru,Bp,uy,cy,sr,kp,zp,Vp,Gp,Hp,Wp,Xp,qp,Ys,aa,ic,rc,Pu,tr,Du,dn,dy,Cl,Un,sc,Er,di,Yp,Zp,la,oc,Hi,Wi,Xi,ac,lc,Zs,Kp,Jp,$p,Qp,qi,wr,Cr,jp,fc,cs,uc,cc,Rl,Pl,Dl,Il,dc,hc,pc,mc,gc,xc,_c,yc,vc,Ll,Sc,Mc,bc,Tc,wc,Ac,Ec,Cc,Rc,Pc,Dc,Ic,Lc,Nc,Fc,Oc,Uc,Bc,kc,zc,Nl,Vc,ll,Iu,Su,Ap,Ep,Cp,Rp,hy,em,py,Rr,ai,fl,ul,bt,Mu,my,gy,xy,_y,tm,yy,vy,nm,im,Sy,rm,Ai,cl,v_,ea,wy,nr,wn,sp,Lu,cm,_t,ir,dm,j,ap,S_,hm,$e,lp,M_,b_,pt,ko,Nu,r1,ta,s1,up,Jn,pm,kt,Fu,li,hl,Ou,nc,Bt,zo,Bi,o1,a1,Qr,jf,si,T_,w_,rs,pl,l1,A_,Vo,yr,eu,il,f1,u1,E_,C_,R_,P_,c1,Go,cp,fi,Vs,d1,na,Ey,jr,tu,it,An,ml,ki,vr,hp,Sr,Ho,Wo,D_,pp,mp,gp,xp,_p,yp,is,ss,Mr,zi,nu,Xo,qo,Yo,es,ts,Us,rl,iu,ru,Bs,Qt,su,h1,Kn,gl,xl,Ei,p1,sl,Sp,Gs,m1,wi,Mp,Zo,oi,ol,cn,Gi,bp,g1,x1,Vi,_1,os,br,Tp,ou,au,_l,Uu,I_,ks,lu,L_,fu,uu,cu,wp,du,N_,hu,Ci,Bu,zs,v1,mu,Hs,F_,ku,zu,O_,Pp,gu,xu,yl,vl,Ar,Sl,Ml,ia,Ws,Cy,M1,b1,ui,Vu,Gu,Hu,as,Wu,Xu,qu,Yu,ci,ls,Zu,Ku,Ju,bl,fs,$u,Qu,Py,ju,yu,vu,er,Tl,ns,V_,G_,On,ec,Jo,$o,ra,tc,lm,A1,fm,E1,C1,R1,P1,D1,I1,L1,Dp,It,j3,wl,mm,Ip,gm=k(()=>{H_=0,Lp=1,W_=2,Al=1,X_=2,sa=3,us=0,Bn=1,rr=2,Xs=0,oa=1,El=2,Np=3,Fp=4,q_=5,qs=100,Y_=101,Z_=102,K_=103,J_=104,$_=200,Q_=201,j_=202,ey=203,Op=204,Up=205,ty=206,ny=207,iy=208,ry=209,sy=210,oy=211,ay=212,ly=213,fy=214,bu=0,Tu=1,wu=2,jo=3,Au=4,Eu=5,Cu=6,Ru=7,Bp=0,uy=1,cy=2,sr=0,kp=1,zp=2,Vp=3,Gp=4,Hp=5,Wp=6,Xp=7,qp=300,Ys=301,aa=302,ic=303,rc=304,Pu=1e3,tr=1001,Du=1002,dn=1003,dy=1004,Cl=1005,Un=1006,sc=1007,Er=1008,di=1009,Yp=1010,Zp=1011,la=1012,oc=1013,Hi=1014,Wi=1015,Xi=1016,ac=1017,lc=1018,Zs=1020,Kp=35902,Jp=35899,$p=1021,Qp=1022,qi=1023,wr=1026,Cr=1027,jp=1028,fc=1029,cs=1030,uc=1031,cc=1033,Rl=33776,Pl=33777,Dl=33778,Il=33779,dc=35840,hc=35841,pc=35842,mc=35843,gc=36196,xc=37492,_c=37496,yc=37488,vc=37489,Ll=37490,Sc=37491,Mc=37808,bc=37809,Tc=37810,wc=37811,Ac=37812,Ec=37813,Cc=37814,Rc=37815,Pc=37816,Dc=37817,Ic=37818,Lc=37819,Nc=37820,Fc=37821,Oc=36492,Uc=36494,Bc=36495,kc=36283,zc=36284,Nl=36285,Vc=36286,ll=2300,Iu=2301,Su=2302,Ap=2303,Ep=2400,Cp=2401,Rp=2402,hy=3200,em=0,py=1,Rr="",ai="srgb",fl="srgb-linear",ul="linear",bt="srgb",Mu=7680,my=519,gy=512,xy=513,_y=514,tm=515,yy=516,vy=517,nm=518,im=519,Sy=35044,rm="300 es",Ai=2e3,cl=2001;v_={},ea=null;wy={[bu]:bu,[wu]:Cu,[Au]:Au,[jo]:Eu,[Tu]:Tu,[Cu]:wu,[Ru]:Ru,[Eu]:jo},nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sp=Math.PI/180,Lu=180/Math.PI;cm=class cm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cm.prototype.isVector2=!0;_t=cm,ir=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],f=n[r+1],u=n[r+2],h=n[r+3],d=s[o+0],c=s[o+1],m=s[o+2],_=s[o+3];if(h!==_||l!==d||f!==c||u!==m){let p=l*d+f*c+u*m+h*_;p<0&&(d=-d,c=-c,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+d*a,f=f*g+c*a,u=u*g+m*a,h=h*g+_*a}else{l=l*g+d*a,f=f*g+c*a,u=u*g+m*a,h=h*g+_*a;let v=1/Math.sqrt(l*l+f*f+u*u+h*h);l*=v,f*=v,u*=v,h*=v}}e[t]=l,e[t+1]=f,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],f=n[r+2],u=n[r+3],h=s[o],d=s[o+1],c=s[o+2],m=s[o+3];return e[t]=a*m+u*h+l*c-f*d,e[t+1]=l*m+u*d+f*h-a*c,e[t+2]=f*m+u*c+a*d-l*h,e[t+3]=u*m-a*h-l*d-f*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,f=a(n/2),u=a(r/2),h=a(s/2),d=l(n/2),c=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*u*h+f*c*m,this._y=f*c*h-d*u*m,this._z=f*u*m+d*c*h,this._w=f*u*h-d*c*m;break;case"YXZ":this._x=d*u*h+f*c*m,this._y=f*c*h-d*u*m,this._z=f*u*m-d*c*h,this._w=f*u*h+d*c*m;break;case"ZXY":this._x=d*u*h-f*c*m,this._y=f*c*h+d*u*m,this._z=f*u*m+d*c*h,this._w=f*u*h-d*c*m;break;case"ZYX":this._x=d*u*h-f*c*m,this._y=f*c*h+d*u*m,this._z=f*u*m-d*c*h,this._w=f*u*h+d*c*m;break;case"YZX":this._x=d*u*h+f*c*m,this._y=f*c*h+d*u*m,this._z=f*u*m-d*c*h,this._w=f*u*h-d*c*m;break;case"XZY":this._x=d*u*h-f*c*m,this._y=f*c*h-d*u*m,this._z=f*u*m+d*c*h,this._w=f*u*h+d*c*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],f=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(u-l)*c,this._y=(s-f)*c,this._z=(o-r)*c}else if(n>a&&n>h){let c=2*Math.sqrt(1+n-a-h);this._w=(u-l)/c,this._x=.25*c,this._y=(r+o)/c,this._z=(s+f)/c}else if(a>h){let c=2*Math.sqrt(1+a-n-h);this._w=(s-f)/c,this._x=(r+o)/c,this._y=.25*c,this._z=(l+u)/c}else{let c=2*Math.sqrt(1+h-n-a);this._w=(o-r)/c,this._x=(s+f)/c,this._y=(l+u)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,f=t._z,u=t._w;return this._x=n*u+o*a+r*f-s*l,this._y=r*u+o*l+s*a-n*f,this._z=s*u+o*f+n*l-r*a,this._w=o*u-n*a-r*l-s*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let f=Math.acos(a),u=Math.sin(f);l=Math.sin(l*f)/u,t=Math.sin(t*f)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dm=class dm{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(S_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(S_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,f=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*f+o*h-a*u,this.y=n+l*u+a*f-s*h,this.z=r+l*h+s*u-o*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ap.copy(this).projectOnVector(e),this.sub(ap)}reflect(e){return this.sub(ap.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dm.prototype.isVector3=!0;j=dm,ap=new j,S_=new ir,hm=class hm{constructor(e,t,n,r,s,o,a,l,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,f)}set(e,t,n,r,s,o,a,l,f){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],f=n[1],u=n[4],h=n[7],d=n[2],c=n[5],m=n[8],_=r[0],p=r[3],g=r[6],v=r[1],b=r[4],y=r[7],T=r[2],w=r[5],x=r[8];return s[0]=o*_+a*v+l*T,s[3]=o*p+a*b+l*w,s[6]=o*g+a*y+l*x,s[1]=f*_+u*v+h*T,s[4]=f*p+u*b+h*w,s[7]=f*g+u*y+h*x,s[2]=d*_+c*v+m*T,s[5]=d*p+c*b+m*w,s[8]=d*g+c*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],f=e[7],u=e[8];return t*o*u-t*a*f-n*s*u+n*a*l+r*s*f-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],f=e[7],u=e[8],h=u*o-a*f,d=a*l-u*s,c=f*s-o*l,m=t*h+n*d+r*c;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=h*_,e[1]=(r*f-u*n)*_,e[2]=(a*n-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=c*_,e[7]=(n*l-f*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),f=Math.sin(s);return this.set(n*l,n*f,-n*(l*o+f*a)+o+e,-r*f,r*l,-r*(-f*o+l*a)+a+t,0,0,1),this}scale(e,t){return al("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lp.makeScale(e,t)),this}rotate(e){return al("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lp.makeRotation(-e)),this}translate(e,t){return al("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hm.prototype.isMatrix3=!0;$e=hm,lp=new $e,M_=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b_=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt=i1();Nu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ko===void 0&&(ko=dl("canvas")),ko.width=e.width,ko.height=e.height;let r=ko.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ko}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Tr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Tr(t[n]/255)*255):t[n]=Tr(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},r1=0,ta=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Fl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(fp(r[o].image)):s.push(fp(r[o]))}else s=fp(r);n.url=s}return t||(e.images[this.uuid]=n),n}};s1=0,up=new j,Jn=class i extends nr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=tr,r=tr,s=Un,o=Er,a=qi,l=di,f=i.DEFAULT_ANISOTROPY,u=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Fl(),this.name="",this.source=new ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(up).x}get height(){return this.source.getSize(up).y}get depth(){return this.source.getSize(up).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pu:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case Du:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pu:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case Du:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=qp;Jn.DEFAULT_ANISOTROPY=1;pm=class pm{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,f=l[0],u=l[4],h=l[8],d=l[1],c=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(f+c+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(f+1)/2,y=(c+1)/2,T=(g+1)/2,w=(u+d)/4,x=(h+_)/4,S=(m+p)/4;return b>y&&b>T?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=w/n,s=x/n):y>T?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=w/r,s=S/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=x/s,r=S/s),this.set(n,r,s,t),this}let v=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((f+c+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pm.prototype.isVector4=!0;kt=pm,Fu=class extends nr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Jn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ta(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Fu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hl=class extends Jn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ou=class extends Jn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},nc=class nc{constructor(e,t,n,r,s,o,a,l,f,u,h,d,c,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,f,u,h,d,c,m,_,p)}set(e,t,n,r,s,o,a,l,f,u,h,d,c,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=f,g[6]=u,g[10]=h,g[14]=d,g[3]=c,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/zo.setFromMatrixColumn(e,0).length(),s=1/zo.setFromMatrixColumn(e,1).length(),o=1/zo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),f=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,c=o*h,m=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=f,t[1]=c+m*f,t[5]=d-_*f,t[9]=-a*l,t[2]=_-d*f,t[6]=m+c*f,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,c=l*h,m=f*u,_=f*h;t[0]=d+_*a,t[4]=m*a-c,t[8]=o*f,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=c*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,c=l*h,m=f*u,_=f*h;t[0]=d-_*a,t[4]=-o*h,t[8]=m+c*a,t[1]=c+m*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*f,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,c=o*h,m=a*u,_=a*h;t[0]=l*u,t[4]=m*f-c,t[8]=d*f+_,t[1]=l*h,t[5]=_*f+d,t[9]=c*f-m,t[2]=-f,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,c=o*f,m=a*l,_=a*f;t[0]=l*u,t[4]=_-d*h,t[8]=m*h+c,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-f*u,t[6]=c*h+m,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*l,c=o*f,m=a*l,_=a*f;t[0]=l*u,t[4]=-h,t[8]=f*u,t[1]=d*h+_,t[5]=o*u,t[9]=c*h-m,t[2]=m*h-c,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o1,e,a1)}lookAt(e,t,n){let r=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Qr.crossVectors(n,si),Qr.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Qr.crossVectors(n,si)),Qr.normalize(),jf.crossVectors(si,Qr),r[0]=Qr.x,r[4]=jf.x,r[8]=si.x,r[1]=Qr.y,r[5]=jf.y,r[9]=si.y,r[2]=Qr.z,r[6]=jf.z,r[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],f=n[12],u=n[1],h=n[5],d=n[9],c=n[13],m=n[2],_=n[6],p=n[10],g=n[14],v=n[3],b=n[7],y=n[11],T=n[15],w=r[0],x=r[4],S=r[8],R=r[12],C=r[1],I=r[5],L=r[9],V=r[13],D=r[2],G=r[6],q=r[10],O=r[14],Z=r[3],z=r[7],P=r[11],te=r[15];return s[0]=o*w+a*C+l*D+f*Z,s[4]=o*x+a*I+l*G+f*z,s[8]=o*S+a*L+l*q+f*P,s[12]=o*R+a*V+l*O+f*te,s[1]=u*w+h*C+d*D+c*Z,s[5]=u*x+h*I+d*G+c*z,s[9]=u*S+h*L+d*q+c*P,s[13]=u*R+h*V+d*O+c*te,s[2]=m*w+_*C+p*D+g*Z,s[6]=m*x+_*I+p*G+g*z,s[10]=m*S+_*L+p*q+g*P,s[14]=m*R+_*V+p*O+g*te,s[3]=v*w+b*C+y*D+T*Z,s[7]=v*x+b*I+y*G+T*z,s[11]=v*S+b*L+y*q+T*P,s[15]=v*R+b*V+y*O+T*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],f=e[13],u=e[2],h=e[6],d=e[10],c=e[14],m=e[3],_=e[7],p=e[11],g=e[15],v=l*c-f*d,b=a*c-f*h,y=a*d-l*h,T=o*c-f*u,w=o*d-l*u,x=o*h-a*u;return t*(_*v-p*b+g*y)-n*(m*v-p*T+g*w)+r*(m*b-_*T+g*x)-s*(m*y-_*w+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],f=e[6],u=e[10];return t*(o*u-a*f)-n*(s*u-a*l)+r*(s*f-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],f=e[7],u=e[8],h=e[9],d=e[10],c=e[11],m=e[12],_=e[13],p=e[14],g=e[15],v=t*a-n*o,b=t*l-r*o,y=t*f-s*o,T=n*l-r*a,w=n*f-s*a,x=r*f-s*l,S=u*_-h*m,R=u*p-d*m,C=u*g-c*m,I=h*p-d*_,L=h*g-c*_,V=d*g-c*p,D=v*V-b*L+y*I+T*C-w*R+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return e[0]=(a*V-l*L+f*I)*G,e[1]=(r*L-n*V-s*I)*G,e[2]=(_*x-p*w+g*T)*G,e[3]=(d*w-h*x-c*T)*G,e[4]=(l*C-o*V-f*R)*G,e[5]=(t*V-r*C+s*R)*G,e[6]=(p*y-m*x-g*b)*G,e[7]=(u*x-d*y+c*b)*G,e[8]=(o*L-a*C+f*S)*G,e[9]=(n*C-t*L-s*S)*G,e[10]=(m*w-_*y+g*v)*G,e[11]=(h*y-u*w-c*v)*G,e[12]=(a*R-o*I-l*S)*G,e[13]=(t*I-n*R+r*S)*G,e[14]=(_*b-m*T-p*v)*G,e[15]=(u*T-h*b+d*v)*G,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,f=s*o,u=s*a;return this.set(f*o+n,f*a-r*l,f*l+r*a,0,f*a+r*l,u*a+n,u*l-r*o,0,f*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,f=s+s,u=o+o,h=a+a,d=s*f,c=s*u,m=s*h,_=o*u,p=o*h,g=a*h,v=l*f,b=l*u,y=l*h,T=n.x,w=n.y,x=n.z;return r[0]=(1-(_+g))*T,r[1]=(c+y)*T,r[2]=(m-b)*T,r[3]=0,r[4]=(c-y)*w,r[5]=(1-(d+g))*w,r[6]=(p+v)*w,r[7]=0,r[8]=(m+b)*x,r[9]=(p-v)*x,r[10]=(1-(d+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=zo.set(r[0],r[1],r[2]).length(),a=zo.set(r[4],r[5],r[6]).length(),l=zo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Bi.copy(this);let f=1/o,u=1/a,h=1/l;return Bi.elements[0]*=f,Bi.elements[1]*=f,Bi.elements[2]*=f,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=h,Bi.elements[9]*=h,Bi.elements[10]*=h,t.setFromRotationMatrix(Bi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=Ai,l=!1){let f=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),c=(n+r)/(n-r),m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===Ai)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===cl)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return f[0]=u,f[4]=0,f[8]=d,f[12]=0,f[1]=0,f[5]=h,f[9]=c,f[13]=0,f[2]=0,f[6]=0,f[10]=m,f[14]=_,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ai,l=!1){let f=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),c=-(n+r)/(n-r),m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===Ai)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===cl)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return f[0]=u,f[4]=0,f[8]=0,f[12]=d,f[1]=0,f[5]=h,f[9]=0,f[13]=c,f[2]=0,f[6]=0,f[10]=m,f[14]=_,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};nc.prototype.isMatrix4=!0;Bt=nc,zo=new j,Bi=new Bt,o1=new j(0,0,0),a1=new j(1,1,1),Qr=new j,jf=new j,si=new j,T_=new Bt,w_=new ir,rs=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],f=r[5],u=r[9],h=r[2],d=r[6],c=r[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,f),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,c),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,c),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,c),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,c));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,f),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,c),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return T_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(T_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return w_.setFromEuler(this),this.setFromQuaternion(w_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";pl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},l1=0,A_=new j,Vo=new ir,yr=new Bt,eu=new j,il=new j,f1=new j,u1=new ir,E_=new j(1,0,0),C_=new j(0,1,0),R_=new j(0,0,1),P_={type:"added"},c1={type:"removed"},Go={type:"childadded",child:null},cp={type:"childremoved",child:null},fi=class i extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Fl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new rs,n=new ir,r=new j(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Bt},normalMatrix:{value:new $e}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vo.setFromAxisAngle(e,t),this.quaternion.multiply(Vo),this}rotateOnWorldAxis(e,t){return Vo.setFromAxisAngle(e,t),this.quaternion.premultiply(Vo),this}rotateX(e){return this.rotateOnAxis(E_,e)}rotateY(e){return this.rotateOnAxis(C_,e)}rotateZ(e){return this.rotateOnAxis(R_,e)}translateOnAxis(e,t){return A_.copy(e).applyQuaternion(this.quaternion),this.position.add(A_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(E_,e)}translateY(e){return this.translateOnAxis(C_,e)}translateZ(e){return this.translateOnAxis(R_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eu.copy(e):eu.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(il,eu,this.up):yr.lookAt(eu,il,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),Vo.setFromRotationMatrix(yr),this.quaternion.premultiply(Vo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(P_),Go.child=e,this.dispatchEvent(Go),Go.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c1),cp.child=e,this.dispatchEvent(cp),cp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(P_),Go.child=e,this.dispatchEvent(Go),Go.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,e,f1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,u1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let f=0,u=l.length;f<u;f++){let h=l[f];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,f=this.material.length;l<f;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),f=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),c=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),f.length>0&&(n.textures=f),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),c.length>0&&(n.animations=c),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let l=[];for(let f in a){let u=a[f];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fi.DEFAULT_UP=new j(0,1,0);fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Vs=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},d1={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),g=this._getHandJoint(f,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=f.joints["index-finger-tip"],h=f.joints["thumb-tip"],d=u.position.distanceTo(h.position),c=.02,m=.005;f.inputState.pinching&&d>c+m?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&d<=c-m&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ey={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jr={h:0,s:0,l:0},tu={h:0,s:0,l:0};it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=e1(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=dp(o,s,e+1/3),this.g=dp(o,s,e),this.b=dp(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=ai){function n(s){s!==void 0&&parseFloat(s)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){let n=Ey[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=Qo(e.r),this.g=Qo(e.g),this.b=Qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return pt.workingToColorSpace(An.copy(this),e),Math.round(gt(An.r*255,0,255))*65536+Math.round(gt(An.g*255,0,255))*256+Math.round(gt(An.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(An.copy(this),t);let n=An.r,r=An.g,s=An.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,f,u=(a+o)/2;if(a===o)l=0,f=0;else{let h=o-a;switch(f=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=f,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=ai){pt.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,r=An.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(jr),this.setHSL(jr.h+e,jr.s+t,jr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jr),e.getHSL(tu);let n=op(jr.h,tu.h,t),r=op(jr.s,tu.s,t),s=op(jr.l,tu.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new it;it.NAMES=Ey;ml=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ki=new j,vr=new j,hp=new j,Sr=new j,Ho=new j,Wo=new j,D_=new j,pp=new j,mp=new j,gp=new j,xp=new kt,_p=new kt,yp=new kt,is=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ki.subVectors(e,t),r.cross(ki);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ki.subVectors(r,t),vr.subVectors(n,t),hp.subVectors(e,t);let o=ki.dot(ki),a=ki.dot(vr),l=ki.dot(hp),f=vr.dot(vr),u=vr.dot(hp),h=o*f-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,c=(f*l-a*u)*d,m=(o*u-a*l)*d;return s.set(1-c-m,m,c)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Sr)===null?!1:Sr.x>=0&&Sr.y>=0&&Sr.x+Sr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Sr.x),l.addScaledVector(o,Sr.y),l.addScaledVector(a,Sr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return xp.setScalar(0),_p.setScalar(0),yp.setScalar(0),xp.fromBufferAttribute(e,t),_p.fromBufferAttribute(e,n),yp.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(xp,s.x),o.addScaledVector(_p,s.y),o.addScaledVector(yp,s.z),o}static isFrontFacing(e,t,n,r){return ki.subVectors(n,t),vr.subVectors(e,t),ki.cross(vr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),ki.cross(vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ho.subVectors(r,n),Wo.subVectors(s,n),pp.subVectors(e,n);let l=Ho.dot(pp),f=Wo.dot(pp);if(l<=0&&f<=0)return t.copy(n);mp.subVectors(e,r);let u=Ho.dot(mp),h=Wo.dot(mp);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*f;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Ho,o);gp.subVectors(e,s);let c=Ho.dot(gp),m=Wo.dot(gp);if(m>=0&&c<=m)return t.copy(s);let _=c*f-l*m;if(_<=0&&f>=0&&m<=0)return a=f/(f-m),t.copy(n).addScaledVector(Wo,a);let p=u*m-c*h;if(p<=0&&h-u>=0&&c-m>=0)return D_.subVectors(s,r),a=(h-u)/(h-u+(c-m)),t.copy(r).addScaledVector(D_,a);let g=1/(p+_+d);return o=_*g,a=d*g,t.copy(n).addScaledVector(Ho,o).addScaledVector(Wo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ss=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(s,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nu.copy(n.boundingBox)),nu.applyMatrix4(e.matrixWorld),this.union(nu)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rl),iu.subVectors(this.max,rl),Xo.subVectors(e.a,rl),qo.subVectors(e.b,rl),Yo.subVectors(e.c,rl),es.subVectors(qo,Xo),ts.subVectors(Yo,qo),Us.subVectors(Xo,Yo);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Us.z,Us.y,es.z,0,-es.x,ts.z,0,-ts.x,Us.z,0,-Us.x,-es.y,es.x,0,-ts.y,ts.x,0,-Us.y,Us.x,0];return!vp(t,Xo,qo,Yo,iu)||(t=[1,0,0,0,1,0,0,0,1],!vp(t,Xo,qo,Yo,iu))?!1:(ru.crossVectors(es,ts),t=[ru.x,ru.y,ru.z],vp(t,Xo,qo,Yo,iu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mr=[new j,new j,new j,new j,new j,new j,new j,new j],zi=new j,nu=new ss,Xo=new j,qo=new j,Yo=new j,es=new j,ts=new j,Us=new j,rl=new j,iu=new j,ru=new j,Bs=new j;Qt=new j,su=new _t,h1=0,Kn=class extends nr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sy,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=e!==void 0?om(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)su.fromBufferAttribute(this,t),su.applyMatrix3(e),this.setXY(t,su.x,su.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):t1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):n1(e,this.array)}},gl=class extends Kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xl=class extends Kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ei=class extends Kn{constructor(e,t,n){super(new Float32Array(e),t,n)}},p1=new ss,sl=new j,Sp=new j,Gs=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):p1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sl.subVectors(e,this.center);let t=sl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(sl,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sl.copy(e.center).add(Sp)),this.expandByPoint(sl.copy(e.center).sub(Sp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},m1=0,wi=new Bt,Mp=new fi,Zo=new j,oi=new ss,ol=new ss,cn=new j,Gi=class i extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Fl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(QA(e)?xl:gl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,n){return wi.makeTranslation(e,t,n),this.applyMatrix4(wi),this}scale(e,t,n){return wi.makeScale(e,t,n),this.applyMatrix4(wi),this}lookAt(e){return Mp.lookAt(e),Mp.updateMatrix(),this.applyMatrix4(Mp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zo).negate(),this.translate(Zo.x,Zo.y,Zo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ei(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ol.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(oi.min,ol.min),oi.expandByPoint(cn),cn.addVectors(oi.max,ol.max),oi.expandByPoint(cn)):(oi.expandByPoint(ol.min),oi.expandByPoint(ol.max))}oi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)cn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(cn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let f=0,u=a.count;f<u;f++)cn.fromBufferAttribute(a,f),l&&(Zo.fromBufferAttribute(e,f),cn.add(Zo)),r=Math.max(r,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],f=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new j,l[R]=new j;let u=new j,h=new j,d=new j,c=new _t,m=new _t,_=new _t,p=new j,g=new j;function v(R,C,I){f[R]=f[C]=f[I]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,I),c.fromBufferAttribute(s,R),m.fromBufferAttribute(s,C),_.fromBufferAttribute(s,I),h.sub(u),d.sub(u),m.sub(c),_.sub(c);let L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(L),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(L),a[R].add(p),a[C].add(p),a[I].add(p),l[R].add(g),l[C].add(g),l[I].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,C=b.length;R<C;++R){let I=b[R],L=I.start,V=I.count;for(let D=L,G=L+V;D<G;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new j,T=new j,w=new j,x=new j;function S(R){w.fromBufferAttribute(r,R),x.copy(w);let C=a[R];y.copy(C),y.sub(w.multiplyScalar(w.dot(C))).normalize(),T.crossVectors(x,C);let L=T.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,C=n.count;R<C;++R)f[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,c=n.count;d<c;d++)n.setXYZ(d,0,0,0);let r=new j,s=new j,o=new j,a=new j,l=new j,f=new j,u=new j,h=new j;if(e)for(let d=0,c=e.count;d<c;d+=3){let m=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),f.fromBufferAttribute(n,p),a.add(u),l.add(u),f.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,f.x,f.y,f.z)}else for(let d=0,c=t.count;d<c;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){let f=a.array,u=a.itemSize,h=a.normalized,d=new f.constructor(l.length*u),c=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?c=l[_]*a.data.stride+a.offset:c=l[_]*u;for(let g=0;g<u;g++)d[m++]=f[c++]}return new Kn(d,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],f=e(l,n);t.setAttribute(a,f)}let s=this.morphAttributes;for(let a in s){let l=[],f=s[a];for(let u=0,h=f.length;u<h;u++){let d=f[u],c=e(d,n);l.push(c)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let f=o[a];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(e[f]=l[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let f=n[l];e.data.attributes[l]=f.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],u=[];for(let h=0,d=f.length;h<d;h++){let c=f[h];u.push(c.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let f in r){let u=r[f];this.setAttribute(f,u.clone(t))}let s=e.morphAttributes;for(let f in s){let u=[],h=s[f];for(let d=0,c=h.length;d<c;d++)u.push(h[d].clone(t));this.morphAttributes[f]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let f=0,u=o.length;f<u;f++){let h=o[f];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bp=new j,g1=new j,x1=new $e,Vi=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bp.subVectors(n,t).cross(g1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bp),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||x1.getNormalMatrix(e),r=this.coplanarPoint(bp).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_1=0,os=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Fl(),this.name="",this.type="Material",this.blending=oa,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Op,this.blendDst=Up,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=my,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mu,this.stencilZFail=Mu,this.stencilZPass=Mu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},br=new j,Tp=new j,ou=new j,au=new j,_l=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(br.copy(this.origin).addScaledVector(this.direction,t),br.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Tp.copy(e).add(t).multiplyScalar(.5),ou.copy(t).sub(e).normalize(),au.copy(this.origin).sub(Tp);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ou),a=au.dot(this.direction),l=-au.dot(ou),f=au.lengthSq(),u=Math.abs(1-o*o),h,d,c,m;if(u>0)if(h=o*l-a,d=o*a-l,m=s*u,h>=0)if(d>=-m)if(d<=m){let _=1/u;h*=_,d*=_,c=h*(h+o*d+2*a)+d*(o*h+d+2*l)+f}else d=s,h=Math.max(0,-(o*d+a)),c=-h*h+d*(d+2*l)+f;else d=-s,h=Math.max(0,-(o*d+a)),c=-h*h+d*(d+2*l)+f;else d<=-m?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),c=-h*h+d*(d+2*l)+f):d<=m?(h=0,d=Math.min(Math.max(-s,-l),s),c=d*(d+2*l)+f):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),c=-h*h+d*(d+2*l)+f);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),c=-h*h+d*(d+2*l)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Tp).addScaledVector(ou,d),c}intersectSphere(e,t){if(e.radius<0)return null;br.subVectors(e.center,this.origin);let n=br.dot(this.direction),r=br.dot(br)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,f=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return f>=0?(n=(e.min.x-d.x)*f,r=(e.max.x-d.x)*f):(n=(e.max.x-d.x)*f,r=(e.min.x-d.x)*f),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,br)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,f=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,c=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,y=Math.abs(l),T=Math.abs(f),w=Math.abs(u),x,S,R,C,I,L,V,D,G,q,O,Z;if(y>=T&&y>=w?(R=l,L=h,G=m,Z=g,l>=0?(x=f,S=u,C=d,I=c,V=_,D=p,q=v,O=b):(x=u,S=f,C=c,I=d,V=p,D=_,q=b,O=v)):T>=w?(R=f,L=d,G=_,Z=v,f>=0?(x=u,S=l,C=c,I=h,V=p,D=m,q=b,O=g):(x=l,S=u,C=h,I=c,V=m,D=p,q=g,O=b)):(R=u,L=c,G=p,Z=b,u>=0?(x=l,S=f,C=h,I=d,V=m,D=_,q=g,O=v):(x=f,S=l,C=d,I=h,V=_,D=m,q=v,O=g)),R===0)return null;let z=x/R,P=S/R,te=1/R,ve=C-z*L,Le=I-P*L,K=V-z*G,le=D-P*G,J=q-z*Z,ne=O-P*Z,$=J*le-ne*K,fe=ve*ne-Le*J,We=K*Le-le*ve;if(r){if($<0||fe<0||We<0)return null}else if(($<0||fe<0||We<0)&&($>0||fe>0||We>0))return null;let de=$+fe+We;if(de===0)return null;let Ne=te*($*L+fe*G+We*Z);return(de>0?Ne<0:Ne>0)?null:this.at(Ne/de,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Uu=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Bp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},I_=new Bt,ks=new _l,lu=new Gs,L_=new j,fu=new j,uu=new j,cu=new j,wp=new j,du=new j,N_=new j,hu=new j,Ci=class extends fi{constructor(e=new Gi,t=new Uu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){du.set(0,0,0);for(let l=0,f=s.length;l<f;l++){let u=a[l],h=s[l];u!==0&&(wp.fromBufferAttribute(h,e),o?du.addScaledVector(wp,u):du.addScaledVector(wp.sub(t),u))}t.add(du)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lu.copy(n.boundingSphere),lu.applyMatrix4(s),ks.copy(e.ray).recast(e.near),!(lu.containsPoint(ks.origin)===!1&&(ks.intersectSphere(lu,L_)===null||ks.origin.distanceToSquared(L_)>(e.far-e.near)**2))&&(I_.copy(s).invert(),ks.copy(e.ray).applyMatrix4(I_),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,f=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,c=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=o[p.materialIndex],v=Math.max(p.start,c.start),b=Math.min(a.count,Math.min(p.start+p.count,c.start+c.count));for(let y=v,T=b;y<T;y+=3){let w=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);r=pu(this,g,e,n,f,u,h,w,x,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,c.start),_=Math.min(a.count,c.start+c.count);for(let p=m,g=_;p<g;p+=3){let v=a.getX(p),b=a.getX(p+1),y=a.getX(p+2);r=pu(this,o,e,n,f,u,h,v,b,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=o[p.materialIndex],v=Math.max(p.start,c.start),b=Math.min(l.count,Math.min(p.start+p.count,c.start+c.count));for(let y=v,T=b;y<T;y+=3){let w=y,x=y+1,S=y+2;r=pu(this,g,e,n,f,u,h,w,x,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,c.start),_=Math.min(l.count,c.start+c.count);for(let p=m,g=_;p<g;p+=3){let v=p,b=p+1,y=p+2;r=pu(this,o,e,n,f,u,h,v,b,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};Bu=class extends Jn{constructor(e=null,t=1,n=1,r,s,o,a,l,f=dn,u=dn,h,d){super(null,o,a,l,f,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zs=new Gs,v1=new _t(.5,.5),mu=new j,Hs=class{constructor(e=new Vi,t=new Vi,n=new Vi,r=new Vi,s=new Vi,o=new Vi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],f=s[3],u=s[4],h=s[5],d=s[6],c=s[7],m=s[8],_=s[9],p=s[10],g=s[11],v=s[12],b=s[13],y=s[14],T=s[15];if(r[0].setComponents(f-o,c-u,g-m,T-v).normalize(),r[1].setComponents(f+o,c+u,g+m,T+v).normalize(),r[2].setComponents(f+a,c+h,g+_,T+b).normalize(),r[3].setComponents(f-a,c-h,g-_,T-b).normalize(),n)r[4].setComponents(l,d,p,y).normalize(),r[5].setComponents(f-l,c-d,g-p,T-y).normalize();else if(r[4].setComponents(f-l,c-d,g-p,T-y).normalize(),t===Ai)r[5].setComponents(f+l,c+d,g+p,T+y).normalize();else if(t===cl)r[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=v1.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mu.x=r.normal.x>0?e.max.x:e.min.x,mu.y=r.normal.y>0?e.max.y:e.min.y,mu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},F_=new Bt,ku=class i{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];F_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Hs),n[r].setFromProjectionMatrix(F_,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Hs),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}},zu=class extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},O_=new Bt,Pp=new _l,gu=new Gs,xu=new j,yl=class extends fi{constructor(e=new Gi,t=new zu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gu.copy(n.boundingSphere),gu.applyMatrix4(r),gu.radius+=s,e.ray.intersectsSphere(gu)===!1)return;O_.copy(r).invert(),Pp.copy(e.ray).applyMatrix4(O_);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,o.start),c=Math.min(f.count,o.start+o.count);for(let m=d,_=c;m<_;m++){let p=f.getX(m);xu.fromBufferAttribute(h,p),U_(xu,p,l,r,e,t,this)}}else{let d=Math.max(0,o.start),c=Math.min(h.count,o.start+o.count);for(let m=d,_=c;m<_;m++)xu.fromBufferAttribute(h,m),U_(xu,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};vl=class extends Jn{constructor(e=[],t=Ys,n,r,s,o,a,l,f,u){super(e,t,n,r,s,o,a,l,f,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ar=class extends Jn{constructor(e,t,n=Hi,r,s,o,a=dn,l=dn,f,u=wr,h=1){if(u!==wr&&u!==Cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,l,u,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sl=class extends Ar{constructor(e,t=Hi,n=Ys,r,s,o=dn,a=dn,l,f=wr){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,f),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ml=class extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ia=class i extends Gi{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],f=[],u=[],h=[],d=0,c=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ei(f,3)),this.setAttribute("normal",new Ei(u,3)),this.setAttribute("uv",new Ei(h,2));function m(_,p,g,v,b,y,T,w,x,S,R){let C=y/x,I=T/S,L=y/2,V=T/2,D=w/2,G=x+1,q=S+1,O=0,Z=0,z=new j;for(let P=0;P<q;P++){let te=P*I-V;for(let ve=0;ve<G;ve++){let Le=ve*C-L;z[_]=Le*v,z[p]=te*b,z[g]=D,f.push(z.x,z.y,z.z),z[_]=0,z[p]=0,z[g]=w>0?1:-1,u.push(z.x,z.y,z.z),h.push(ve/x),h.push(1-P/S),O+=1}}for(let P=0;P<S;P++)for(let te=0;te<x;te++){let ve=d+te+G*P,Le=d+te+G*(P+1),K=d+(te+1)+G*(P+1),le=d+(te+1)+G*P;l.push(ve,Le,le),l.push(Le,K,le),Z+=6}a.addGroup(c,Z,R),c+=Z,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ws=class i extends Gi{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),f=a+1,u=l+1,h=e/a,d=t/l,c=[],m=[],_=[],p=[];for(let g=0;g<u;g++){let v=g*d-o;for(let b=0;b<f;b++){let y=b*h-s;m.push(y,-v,0),_.push(0,0,1),p.push(b/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+f*g,y=v+f*(g+1),T=v+1+f*(g+1),w=v+1+f*g;c.push(b,y,w),c.push(y,T,w)}this.setIndex(c),this.setAttribute("position",new Ei(m,3)),this.setAttribute("normal",new Ei(_,3)),this.setAttribute("uv",new Ei(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};Cy={clone:Ks,merge:En},M1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M1,this.fragmentShader=b1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=S1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(r.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(r.value);break;case"v3":this.uniforms[n].value=new j().fromArray(r.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vu=class extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gu=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hu=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};as=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wu=class extends as{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ep,endingEnd:Ep}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cp:s=e,a=2*t-n;break;case Rp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cp:o=e,l=2*n-t;break;case Rp:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let f=(n-t)*.5,u=this.valueSize;this._weightPrev=f/(t-a),this._weightNext=f/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,f=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,c=this._weightNext,m=(n-t)/(r-t),_=m*m,p=_*m,g=-d*p+2*d*_-d*m,v=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*m+1,b=(-1-c)*p+(1.5+c)*_+.5*m,y=c*p-c*_;for(let T=0;T!==a;++T)s[T]=g*o[u+T]+v*o[f+T]+b*o[l+T]+y*o[h+T];return s}},Xu=class extends as{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,f=l-a,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[f+d]*h+o[l+d]*u;return s}},qu=class extends as{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yu=class extends as{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,f=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(r-t),_=1-m;for(let p=0;p!==a;++p)s[p]=o[f+p]*_+o[l+p]*m;return s}let d=a*2,c=e-1;for(let m=0;m!==a;++m){let _=o[f+m],p=o[l+m],g=c*d+m*2,v=h[g],b=h[g+1],y=e*d+m*2,T=u[y],w=u[y+1],x=w1(n,t,v,T,r);s[m]=Ry(x,_,b,w,p)}return s}};ci=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ko(t,this.TimeBufferType),this.values=Ko(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ko(e.times,Array),values:Ko(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),_u(e.settings)&&(n.settings={inTangents:Ko(e.settings.inTangents,Array),outTangents:Ko(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ll:t=this.InterpolantFactoryMethodDiscrete;break;case Iu:t=this.InterpolantFactoryMethodLinear;break;case Su:t=this.InterpolantFactoryMethodSmooth;break;case Ap:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ll;case this.InterpolantFactoryMethodLinear:return Iu;case this.InterpolantFactoryMethodSmooth:return Su;case this.InterpolantFactoryMethodBezier:return Ap}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_u(this.settings)&&(k_(this.settings.inTangents,e),k_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_u(this.settings)&&(z_(this.settings.inTangents,e),z_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&jA(r))for(let a=0,l=r.length;a!==l;++a){let f=r[a];if(isNaN(f)){Je("KeyframeTrack: Value is not a valid number.",this,a,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Su,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,f=e[a],u=e[a+1];if(f!==u&&(a!==1||f!==e[0]))if(r)l=!0;else{let h=a*n,d=h-n,c=h+n;for(let m=0;m!==n;++m){let _=t[h+m];if(_!==t[d+m]||_!==t[c+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let c=0;c!==n;++c)t[d+c]=t[h+c]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,f=0;f!==n;++f)t[l+f]=t[a+f];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,_u(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Iu;ls=class extends ci{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=ll;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;Zu=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}};Zu.prototype.ValueTypeName="color";Ku=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}};Ku.prototype.ValueTypeName="number";Ju=class extends as{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),f=e*a;for(let u=f+a;f!==u;f+=4)ir.slerpFlat(s,0,o,f-a,o,f,l);return s}},bl=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ju(this.times,this.values,this.getValueSize(),e)}};bl.prototype.ValueTypeName="quaternion";bl.prototype.InterpolantFactoryMethodSmooth=void 0;fs=class extends ci{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ll;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;$u=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}};$u.prototype.ValueTypeName="vector";Qu=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return f.push(u,h),this},this.removeHandler=function(u){let h=f.indexOf(u);return h!==-1&&f.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=f.length;h<d;h+=2){let c=f[h],m=f[h+1];if(c.global&&(c.lastIndex=0),c.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Py=new Qu,ju=class{constructor(e){this.manager=e!==void 0?e:Py,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ju.DEFAULT_MATERIAL_NAME="__DEFAULT";yu=new j,vu=new ir,er=new j,Tl=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yu,vu,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yu,vu,er.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(yu,vu,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yu,vu,er.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new j,V_=new _t,G_=new _t,On=class extends Tl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lu*2*Math.atan(Math.tan(sp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,V_,G_),t.subVectors(G_,V_)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,f=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/f,r*=o.width/l,n*=o.height/f}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ec=class extends Tl{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,o=s+f*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jo=-90,$o=1,ra=class extends fi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new On(Jo,$o,e,t);r.layers=this.layers,this.add(r);let s=new On(Jo,$o,e,t);s.layers=this.layers,this.add(s);let o=new On(Jo,$o,e,t);o.layers=this.layers,this.add(o);let a=new On(Jo,$o,e,t);a.layers=this.layers,this.add(a);let l=new On(Jo,$o,e,t);l.layers=this.layers,this.add(l);let f=new On(Jo,$o,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let f of t)this.remove(f);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cl)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,f,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,c),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},tc=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lm="\\[\\]\\.:\\/",A1=new RegExp("["+lm+"]","g"),fm="[^"+lm+"]",E1="[^"+lm.replace("\\.","")+"]",C1=/((?:WC+[\/:])*)/.source.replace("WC",fm),R1=/(WCOD+)?/.source.replace("WCOD",E1),P1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fm),D1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fm),I1=new RegExp("^"+C1+R1+P1+D1+"$"),L1=["material","materials","bones","map"],Dp=class{constructor(e,t,n){let r=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(A1,"")}static parseTrackName(e){let t=I1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);L1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===f){f=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let o=e[r];if(o===void 0){let f=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Dp;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];j3=new Float32Array(1),wl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ke("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},mm=class mm{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};mm.prototype.isMatrix2=!0;Ip=mm;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Qy(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function O1(i){let e=new WeakMap;function t(a,l){let f=a.array,u=a.usage,h=f.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,f,u),a.onUploadCallback();let c;if(f instanceof Float32Array)c=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)c=i.HALF_FLOAT;else if(f instanceof Uint16Array)a.isFloat16BufferAttribute?c=i.HALF_FLOAT:c=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)c=i.SHORT;else if(f instanceof Uint32Array)c=i.UNSIGNED_INT;else if(f instanceof Int32Array)c=i.INT;else if(f instanceof Int8Array)c=i.BYTE;else if(f instanceof Uint8Array)c=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)c=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:c,bytesPerElement:f.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,f){let u=l.array,h=l.updateRanges;if(i.bindBuffer(f,a),h.length===0)i.bufferSubData(f,0,u);else{h.sort((c,m)=>c.start-m.start);let d=0;for(let c=1;c<h.length;c++){let m=h[d],_=h[c];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let c=0,m=h.length;c<m;c++){let _=h[c];i.bufferSubData(f,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let f=e.get(a);if(f===void 0)e.set(a,t(a,l));else if(f.version<a.version){if(f.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,a,l),f.version=a.version}}return{get:r,remove:s,update:o}}function xR(i,e,t,n,r,s){let o=new it(0),a=r===!0?0:1,l,f,u=null,h=0,d=null;function c(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function m(v){let b=!1,y=c(v);y===null?p(o,a):y&&y.isColor&&(p(y,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,b){let y=c(b);y&&y.isCubeTexture?(f===void 0&&(f=new Ci(new ia(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Ks(ar.backgroundCube.uniforms),vertexShader:ar.backgroundCube.vertexShader,fragmentShader:ar.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=y,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(gR.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(jy),f.material.toneMapped=pt.getTransfer(y.colorSpace)!==bt,(u!==y||h!==y.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ci(new Ws(2,2),new ui({name:"BackgroundMaterial",uniforms:Ks(ar.background.uniforms),vertexShader:ar.background.vertexShader,fragmentShader:ar.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pt.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(Gc,am(i)),t.buffers.color.setClear(Gc.r,Gc.g,Gc.b,b,s)}function g(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:m,addToRenderList:_,dispose:g}}function _R(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(I,L,V,D,G){let q=!1,O=h(I,D,V,L);s!==O&&(s=O,f(s.object)),q=c(I,D,V,G),q&&m(I,D,V,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(I,L,V,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function f(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function h(I,L,V,D){let G=D.wireframe===!0,q=n[L.id];q===void 0&&(q={},n[L.id]=q);let O=I.isInstancedMesh===!0?I.id:0,Z=q[O];Z===void 0&&(Z={},q[O]=Z);let z=Z[V.id];z===void 0&&(z={},Z[V.id]=z);let P=z[G];return P===void 0&&(P=d(l()),z[G]=P),P}function d(I){let L=[],V=[],D=[];for(let G=0;G<t;G++)L[G]=0,V[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:D,object:I,attributes:{},index:null}}function c(I,L,V,D){let G=s.attributes,q=L.attributes,O=0,Z=V.getAttributes();for(let z in Z)if(Z[z].location>=0){let te=G[z],ve=q[z];if(ve===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(ve=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(ve=I.instanceColor)),te===void 0||te.attribute!==ve||ve&&te.data!==ve.data)return!0;O++}return s.attributesNum!==O||s.index!==D}function m(I,L,V,D){let G={},q=L.attributes,O=0,Z=V.getAttributes();for(let z in Z)if(Z[z].location>=0){let te=q[z];te===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(te=I.instanceColor));let ve={};ve.attribute=te,te&&te.data&&(ve.data=te.data),G[z]=ve,O++}s.attributes=G,s.attributesNum=O,s.index=D}function _(){let I=s.newAttributes;for(let L=0,V=I.length;L<V;L++)I[L]=0}function p(I){g(I,0)}function g(I,L){let V=s.newAttributes,D=s.enabledAttributes,G=s.attributeDivisors;V[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),G[I]!==L&&(i.vertexAttribDivisor(I,L),G[I]=L)}function v(){let I=s.newAttributes,L=s.enabledAttributes;for(let V=0,D=L.length;V<D;V++)L[V]!==I[V]&&(i.disableVertexAttribArray(V),L[V]=0)}function b(I,L,V,D,G,q,O){O===!0?i.vertexAttribIPointer(I,L,V,G,q):i.vertexAttribPointer(I,L,V,D,G,q)}function y(I,L,V,D){_();let G=D.attributes,q=V.getAttributes(),O=L.defaultAttributeValues;for(let Z in q){let z=q[Z];if(z.location>=0){let P=G[Z];if(P===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(P=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(P=I.instanceColor)),P!==void 0){let te=P.normalized,ve=P.itemSize,Le=e.get(P);if(Le===void 0)continue;let K=Le.buffer,le=Le.type,J=Le.bytesPerElement,ne=le===i.INT||le===i.UNSIGNED_INT||P.gpuType===oc;if(P.isInterleavedBufferAttribute){let $=P.data,fe=$.isInterleavedBuffer===!0?$.stride:$.itemSize,We=P.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let de=0;de<z.locationSize;de++)g(z.location+de,$.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let de=0;de<z.locationSize;de++)p(z.location+de);i.bindBuffer(i.ARRAY_BUFFER,K);for(let de=0;de<z.locationSize;de++)b(z.location+de,ve/z.locationSize,le,te,fe*J,(We+ve/z.locationSize*de)*J,ne)}else{if(P.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)g(z.location+$,P.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let $=0;$<z.locationSize;$++)p(z.location+$);i.bindBuffer(i.ARRAY_BUFFER,K);for(let $=0;$<z.locationSize;$++)b(z.location+$,ve/z.locationSize,le,te,ve*J,ve/z.locationSize*$*J,ne)}}else if(O!==void 0){let te=O[Z];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(z.location,te);break;case 3:i.vertexAttrib3fv(z.location,te);break;case 4:i.vertexAttrib4fv(z.location,te);break;default:i.vertexAttrib1fv(z.location,te)}}}}v()}function T(){R();for(let I in n){let L=n[I];for(let V in L){let D=L[V];for(let G in D){let q=D[G];for(let O in q)u(q[O].object),delete q[O];delete D[G]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let V in L){let D=L[V];for(let G in D){let q=D[G];for(let O in q)u(q[O].object),delete q[O];delete D[G]}}delete n[I.id]}function x(I){for(let L in n){let V=n[L];for(let D in V){let G=V[D];if(G[I.id]===void 0)continue;let q=G[I.id];for(let O in q)u(q[O].object),delete q[O];delete G[I.id]}}}function S(I){for(let L in n){let V=n[L],D=I.isInstancedMesh===!0?I.id:0,G=V[D];if(G!==void 0){for(let q in G){let O=G[q];for(let Z in O)u(O[Z].object),delete O[Z];delete G[q]}delete V[D],Object.keys(V).length===0&&delete n[L]}}}function R(){C(),o=!0,s!==r&&(s=r,f(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function yR(i,e,t){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let d=0;for(let c=0;c<u;c++)d+=f[c];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function vR(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==qi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==di&&x!==Wi&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",u=l(f);u!==f&&(Ke("WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let c=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:c,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:w}}function SR(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Vi,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let c=h.length!==0||d||n!==0||r;return r=d,n=h.length,c},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,c){let m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!r||m===null||m.length===0||s&&!p)s?u(null):f();else{let v=s?0:n,b=v*4,y=g.clippingState||null;l.value=y,y=u(m,d,b,c);for(let T=0;T!==b;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function f(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,c,m){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=c+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,y=c;b!==_;++b,y+=4)o.copy(h[b]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Iy(i,e,t){return new Bl(i,{minFilter:Er,generateMipmaps:e,type:Xi,colorSpace:fl,depthBuffer:t})}function kl(i,e,t){return new ui({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Bn,blending:Xs,depthTest:!1,depthWrite:!1})}function ER(){return kl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ev}u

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
	`)}function CR(){return kl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tv}},`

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
	`)}function RR(){return kl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bR}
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
	`)}function Ly(){return kl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ny(){return kl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function PR(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,c=!1){return d==null?null:c?o(d):s(d)}function s(d){if(d&&d.isTexture){let c=d.mapping;if(c===ic||c===rc)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new Bl(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",f),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let c=d.mapping,m=c===ic||c===rc,_=c===Ys||c===aa;if(m||_){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Wc(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Wc(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function a(d,c){return c===ic?d.mapping=Ys:c===rc&&(d.mapping=aa),d}function l(d){let c=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&c++;return c===m}function f(d){let c=d.target;c.removeEventListener("dispose",f);let m=e.get(c);m!==void 0&&(e.delete(c),m.dispose())}function u(d){let c=d.target;c.removeEventListener("dispose",u);let m=t.get(c);m!==void 0&&(t.delete(c),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function DR(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&al("WebGLRenderer: "+n+" extension not supported."),r}}}function IR(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);let _=s.get(m);_&&(e.remove(_),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function f(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function h(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=_!==null?_.array.length:p.array.length/3-1,b=p.count>=65535?xl:gl,y=new b(Math.ceil(v/3)*6,1),T=y.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,R=0;S<v;S+=3){let C=x[S+0],I=x[S+1],L=x[S+2];T[R++]=C,T[R++]=I,T[R++]=I,T[R++]=L,T[R++]=L,T[R++]=C}}else{g=p.version;for(let x=0,S=0;x<v;x+=3){let R=x+0,C=x+1,I=x+2;T[S++]=R,T[S++]=C,T[S++]=C,T[S++]=I,T[S++]=I,T[S++]=R}}y.version=g;let w=s.get(m);w&&e.remove(w),s.set(m,y)}function d(m){let _=s.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&h(m)}else h(m);return s.get(m)}function c(){for(let m in r){let _=r[m].deref();_!==void 0&&l(_)}}return{get:f,update:u,getWireframeAttribute:d,dispose:c}}function LR(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,s,h*o),t.update(d,n,1)}function f(h,d,c){c!==0&&(i.drawElementsInstanced(n,d,s,h*o,c),t.update(d,n,c))}function u(h,d,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,c);let _=0;for(let p=0;p<c;p++)_+=d[p];t.update(_,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=f,this.renderMultiDraw=u}function NR(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function FR(i,e,t){let n=new WeakMap,r=new kt;function s(o,a,l){let f=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let c=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;c===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*T*4*h),x=new hl(w,y,T,h);x.type=Wi,x.needsUpdate=!0;let S=b*4;for(let C=0;C<h;C++){let I=p[C],L=g[C],V=v[C],D=y*T*4*C;for(let G=0;G<I.count;G++){let q=G*S;c===!0&&(r.fromBufferAttribute(I,G),w[D+q+0]=r.x,w[D+q+1]=r.y,w[D+q+2]=r.z,w[D+q+3]=0),m===!0&&(r.fromBufferAttribute(L,G),w[D+q+4]=r.x,w[D+q+5]=r.y,w[D+q+6]=r.z,w[D+q+7]=0),_===!0&&(r.fromBufferAttribute(V,G),w[D+q+8]=r.x,w[D+q+9]=r.y,w[D+q+10]=r.z,w[D+q+11]=V.itemSize===4?r.w:1)}}d={count:h,texture:x,size:new _t(y,T)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let c=0;for(let _=0;_<f.length;_++)c+=f[_];let m=a.morphTargetsRelative?1:1-c;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",f)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function OR(i,e,t,n,r){let s=new WeakMap;function o(f){let u=r.render.frame,h=f.geometry,d=e.get(f,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),s.get(f)!==u&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,u))),f.isSkinnedMesh){let c=f.skeleton;s.get(c)!==u&&(c.update(),s.set(c,u))}return d}function a(){s=new WeakMap}function l(f){let u=f.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function BR(i,e,t,n,r,s){let o=new li(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,f=null,u=new Gi;u.setAttribute("position",new Ei([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ei([0,2,0,0,2,0],2));let h=new Vu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ci(u,h),c=new ec(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,v=null,b=[],y=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),l!==null&&l.setSize(T,w);for(let x=0;x<b.length;x++){let S=b[x];S.setSize&&S.setSize(T,w)}},this.setEffects=function(T){b=T,y=b.length>0&&b[0].isRenderPass===!0;let w=o.width,x=o.height;b.length>0&&a===null&&(a=new li(w,x,{type:Xi,depthBuffer:!1,stencilBuffer:!1}),l=new li(w,x,{type:Xi,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&b.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&f===null&&(f=new Ar(w,x),s===!0&&(f.format=Cr,f.type=Zs)),o.dispose(),o.depthTexture=S?f:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<b.length;R++){let C=b[R];C.setSize&&C.setSize(w,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(f)}},this.begin=function(T,w){if(p||T.toneMapping===sr&&b.length===0)return!1;if(v=w,w!==null){let x=w.width,S=w.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return y===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=sr,!0},this.hasRenderPass=function(){return y},this.end=function(T,w){T.toneMapping=g,p=!0;let x=o,S=a;for(let R=0;R<b.length;R++){let C=b[R];C.enabled!==!1&&(C.render(T,S,x,w),C.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(m!==T.outputColorSpace||_!==T.toneMapping){m=T.outputColorSpace,_=T.toneMapping,h.defines={},pt.getTransfer(m)===bt&&(h.defines.SRGB_TRANSFER="");let R=UR[_];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(d,c),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}function ua(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Fy[r];if(s===void 0&&(s=new Float32Array(r),Fy[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qc(i,e){let t=Oy[e];t===void 0&&(t=new Int32Array(e),Oy[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kR(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function VR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function GR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function HR(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;ky.set(n),i.uniformMatrix2fv(this.addr,!1,ky),an(t,n)}}function WR(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;By.set(n),i.uniformMatrix3fv(this.addr,!1,By),an(t,n)}}function XR(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Uy.set(n),i.uniformMatrix4fv(this.addr,!1,Uy),an(t,n)}}function qR(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function YR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function ZR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function KR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function JR(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $R(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function QR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function jR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Yc(i){return i.version===0&&(i.compareFunction=im,i.needsUpdate=!0),i}function eP(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Yc(iv):s=nv,t.setTexture2D(e||s,r)}function tP(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ov,r)}function nP(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Yc(rv):s=av,t.setTextureCube(e||s,r)}function iP(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||sv,r)}function rP(i){switch(i){case 5126:return kR;case 35664:return zR;case 35665:return VR;case 35666:return GR;case 35674:return HR;case 35675:return WR;case 35676:return XR;case 5124:case 35670:return qR;case 35667:case 35671:return YR;case 35668:case 35672:return ZR;case 35669:case 35673:return KR;case 5125:return JR;case 36294:return $R;case 36295:return QR;case 36296:return jR;case 35678:case 36198:case 36298:case 36306:case 35682:return eP;case 35679:case 36299:case 36307:return tP;case 35680:case 36300:case 36308:case 36293:return nP;case 36289:case 36303:case 36311:case 36292:return iP}}function sP(i,e){i.uniform1fv(this.addr,e)}function oP(i,e){let t=ua(e,this.size,2);i.uniform2fv(this.addr,t)}function aP(i,e){let t=ua(e,this.size,3);i.uniform3fv(this.addr,t)}function lP(i,e){let t=ua(e,this.size,4);i.uniform4fv(this.addr,t)}function fP(i,e){let t=ua(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uP(i,e){let t=ua(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cP(i,e){let t=ua(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dP(i,e){i.uniform1iv(this.addr,e)}function hP(i,e){i.uniform2iv(this.addr,e)}function pP(i,e){i.uniform3iv(this.addr,e)}function mP(i,e){i.uniform4iv(this.addr,e)}function gP(i,e){i.uniform1uiv(this.addr,e)}function xP(i,e){i.uniform2uiv(this.addr,e)}function _P(i,e){i.uniform3uiv(this.addr,e)}function yP(i,e){i.uniform4uiv(this.addr,e)}function vP(i,e,t){let n=this.cache,r=e.length,s=qc(t,r);on(n,s)||(i.uniform1iv(this.addr,s),an(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Yc(iv):o=nv;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function SP(i,e,t){let n=this.cache,r=e.length,s=qc(t,r);on(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ov,s[o])}function MP(i,e,t){let n=this.cache,r=e.length,s=qc(t,r);on(n,s)||(i.uniform1iv(this.addr,s),an(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Yc(rv):o=av;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function bP(i,e,t){let n=this.cache,r=e.length,s=qc(t,r);on(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||sv,s[o])}function TP(i){switch(i){case 5126:return sP;case 35664:return oP;case 35665:return aP;case 35666:return lP;case 35674:return fP;case 35675:return uP;case 35676:return cP;case 5124:case 35670:return dP;case 35667:case 35671:return hP;case 35668:case 35672:return pP;case 35669:case 35673:return mP;case 5125:return gP;case 36294:return xP;case 36295:return _P;case 36296:return yP;case 35678:case 36198:case 36298:case 36306:case 35682:return vP;case 35679:case 36299:case 36307:return SP;case 35680:case 36300:case 36308:case 36293:return MP;case 36289:case 36303:case 36311:case 36292:return bP}}function zy(i,e){i.seq.push(e),i.map[e.id]=e}function wP(i,e,t){let n=i.name,r=n.length;for(xm.lastIndex=0;;){let s=xm.exec(n),o=xm.lastIndex,a=s[1],l=s[2]==="]",f=s[3];if(l&&(a=a|0),f===void 0||f==="["&&o+2===r){zy(t,f===void 0?new ym(a,i,e):new vm(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Sm(a),zy(t,h)),t=h}}}function Vy(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function CP(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function RP(i){pt._getMatrix(Gy,pt.workingColorSpace,i);let e=`mat3( ${Gy.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case ul:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hy(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+CP(i.getShaderSource(e),a)}else return s}function PP(i,e){let t=RP(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function IP(i,e){let t=DP[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function LP(){pt.getLuminanceCoefficients(Hc);let i=Hc.x.toFixed(4),e=Hc.y.toFixed(4),t=Hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NP(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ul).join(`
`)}function FP(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function OP(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ul(i){return i!==""}function Wy(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xy(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Mm(i){return i.replace(UP,BP)}function BP(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mm(t)}function qy(i){return i.replace(kP,zP)}function zP(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yy(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function GP(i){return VP[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function WP(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":HP[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function qP(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":XP[i.combine]||"ENVMAP_BLENDING_NONE"}function YP(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=GP(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=WP(t),h=qP(t),d=NP(t),c=FP(s),m=r.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(Ul).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(Ul).join(`
`),p.length>0&&(p+=`
`)):(_=[Yy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ul).join(`
`),p=[Yy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sr?"#define TONE_MAPPING":"",t.toneMapping!==sr?rt.tonemapping_pars_fragment:"",t.toneMapping!==sr?IP("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,PP("linearToOutputTexel",t.outputColorSpace),LP(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ul).join(`
`)),o=Mm(o),o=Wy(o,t),o=Xy(o,t),a=Mm(a),a=Wy(a,t),a=Xy(a,t),o=qy(o),a=qy(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===rm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+_+o,b=g+p+a,y=Vy(r,r.VERTEX_SHADER,v),T=Vy(r,r.FRAGMENT_SHADER,b);r.attachShader(m,y),r.attachShader(m,T),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(C){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(m)||"",L=r.getShaderInfoLog(y)||"",V=r.getShaderInfoLog(T)||"",D=I.trim(),G=L.trim(),q=V.trim(),O=!0,Z=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,y,T);else{let z=Hy(r,y,"vertex"),P=Hy(r,T,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+z+`
`+P)}else D!==""?Ke("WebGLProgram: Program Info Log:",D):(G===""||q==="")&&(Z=!1);Z&&(C.diagnostics={runnable:O,programLog:D,vertexShader:{log:G,prefix:_},fragmentShader:{log:q,prefix:p}})}r.deleteShader(y),r.deleteShader(T),x=new fa(r,m),S=OP(r,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,AP)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=EP++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}function KP(i){return i===cs||i===Ll||i===Nl}function JP(i,e,t,n,r,s){let o=new pl,a=new bm,l=new Set,f=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,R,C,I,L){let V=C.fog,D=I.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||G,q),Z=d[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let P=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,te=P!==void 0?P.length:0,ve=0;D.morphAttributes.position!==void 0&&(ve=1),D.morphAttributes.normal!==void 0&&(ve=2),D.morphAttributes.color!==void 0&&(ve=3);let Le,K,le,J;if(Z){let ae=ar[Z];Le=ae.vertexShader,K=ae.fragmentShader}else{Le=x.vertexShader,K=x.fragmentShader;let ae=a.getVertexShaderStage(x),Pe=a.getFragmentShaderStage(x);a.update(x,ae,Pe),le=ae.id,J=Pe.id}let ne=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),fe=I.isInstancedMesh===!0,We=I.isBatchedMesh===!0,de=!!x.map,Ne=!!x.matcap,Ae=!!O,Te=Ae&&O.isPMREMTexture===!0,Ie=!!x.aoMap,Ge=!!x.lightMap,X=!!x.bumpMap&&x.wireframe===!1,Xe=!!x.normalMap,mt=!!x.displacementMap,Qe=!!x.emissiveMap,qe=!!x.metalnessMap,at=!!x.roughnessMap,tt=x.anisotropy>0,F=x.clearcoat>0,Ye=x.diffuseRoughness>0,nt=x.dispersion>0,Ze=x.retroreflectivity>0,pe=x.iridescence>0,ut=x.sheen>0,Be=x.transmission>0,ye=tt&&!!x.anisotropyMap,E=F&&!!x.clearcoatMap,M=F&&!!x.clearcoatNormalMap,B=F&&!!x.clearcoatRoughnessMap,ce=Ye&&!!x.diffuseRoughnessMap,re=pe&&!!x.iridescenceMap,he=pe&&!!x.iridescenceThicknessMap,me=ut&&!!x.sheenColorMap,H=ut&&!!x.sheenRoughnessMap,ie=!!x.specularMap,xe=!!x.specularColorMap,N=!!x.specularIntensityMap,se=Be&&!!x.transmissionMap,ee=Be&&!!x.thicknessMap,Se=!!x.gradientMap,_e=!!x.alphaMap,Me=x.alphaTest>0,ge=!!x.alphaHash,be=!!x.extensions,ue=sr;x.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ue=i.toneMapping);let oe=Te?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,we={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Le,fragmentShader:K,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:We,batchingColor:We&&I._colorsTexture!==null,instancing:fe,instancingColor:fe&&I.instanceColor!==null,instancingMorph:fe&&I.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:de,matcap:Ne,envMap:Ae,envMapMode:Ae&&O.mapping,envMapPMREM:Te,envMapMaxLod:Te?oe.length-1:null,envMapSize:Te?oe[0].width:null,aoMap:Ie,lightMap:Ge,bumpMap:X,normalMap:Xe,displacementMap:mt,emissiveMap:Qe,normalMapObjectSpace:Xe&&x.normalMapType===py,normalMapTangentSpace:Xe&&x.normalMapType===em,packedNormalMap:Xe&&x.normalMapType===em&&KP(x.normalMap.format),metalnessMap:qe,roughnessMap:at,anisotropy:tt,anisotropyMap:ye,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:Ye,diffuseRoughnessMap:ce,dispersion:nt,retroreflection:Ze,iridescence:pe,iridescenceMap:re,iridescenceThicknessMap:he,sheen:ut,sheenColorMap:me,sheenRoughnessMap:H,specularMap:ie,specularColorMap:xe,specularIntensityMap:N,transmission:Be,transmissionMap:se,thicknessMap:ee,gradientMap:Se,opaque:x.transparent===!1&&x.blending===oa&&x.alphaToCoverage===!1,alphaMap:_e,alphaTest:Me,alphaHash:ge,combine:x.combine,mapUv:de&&c(x.map.channel),aoMapUv:Ie&&c(x.aoMap.channel),lightMapUv:Ge&&c(x.lightMap.channel),bumpMapUv:X&&c(x.bumpMap.channel),normalMapUv:Xe&&c(x.normalMap.channel),displacementMapUv:mt&&c(x.displacementMap.channel),emissiveMapUv:Qe&&c(x.emissiveMap.channel),metalnessMapUv:qe&&c(x.metalnessMap.channel),roughnessMapUv:at&&c(x.roughnessMap.channel),anisotropyMapUv:ye&&c(x.anisotropyMap.channel),clearcoatMapUv:E&&c(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&c(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&c(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&c(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&c(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&c(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&c(x.sheenColorMap.channel),sheenRoughnessMapUv:H&&c(x.sheenRoughnessMap.channel),specularMapUv:ie&&c(x.specularMap.channel),specularColorMapUv:xe&&c(x.specularColorMap.channel),specularIntensityMapUv:N&&c(x.specularIntensityMap.channel),transmissionMapUv:se&&c(x.transmissionMap.channel),thicknessMapUv:ee&&c(x.thicknessMap.channel),alphaMapUv:_e&&c(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Xe||tt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(de||_e),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:$,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(ae=>ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:de&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:Qe&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===rr,flipSided:x.side===Bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:be&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&x.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=d[x.type],R;if(S){let C=ar[S];R=Cy.clone(C.uniforms)}else R=x.uniforms;return R}function b(x,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new YP(i,S,x,r),f.push(R),u.set(S,R)),R}function y(x){if(--x.usedTimes===0){let S=f.indexOf(x);f[S]=f[f.length-1],f.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:f,dispose:w}}function $P(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function QP(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ky(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d){let c=0;return d.isInstancedMesh&&(c+=2),d.isSkinnedMesh&&(c+=1),c}function a(d,c,m,_,p,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:c,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=c,v.material=m,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=p,v.group=g),e++,v}function l(d,c,m,_,p,g,v){v.reversedDepth===!0&&(p=-p);let b=a(d,c,m,_,p,g);m.transmission>0?n.push(b):m.transparent===!0?r.push(b):t.push(b)}function f(d,c,m,_,p,g){let v=a(d,c,m,_,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,c){t.length>1&&t.sort(d||QP),n.length>1&&n.sort(c||Zy),r.length>1&&r.sort(c||Zy)}function h(){for(let d=e,c=i.length;d<c;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:f,finish:h,sort:u}}function jP(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Ky,i.set(n,[o])):r>=s.length?(o=new Ky,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function eD(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new it};break;case"SpotLight":t={position:new j,direction:new j,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function tD(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function iD(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rD(i){let e=new eD,t=tD(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new j);let r=new j,s=new Bt,o=new Bt;function a(f){let u=0,h=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let c=0,m=0,_=0,p=0,g=0,v=0,b=0,y=0,T=0,w=0,x=0,S=0,R=0,C=0;f.sort(iD);for(let L=0,V=f.length;L<V;L++){let D=f[L],G=D.color,q=D.intensity,O=D.distance,Z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===cs?Z=D.shadow.map.texture:Z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=G.r*q,h+=G.g*q,d+=G.b*q;else if(D.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(D.sh.coefficients[z],q);C++}else if(D.isSunLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let P=D.shadow,te=t.get(D);te.shadowIntensity=P.intensity,te.shadowBias=P.bias,te.shadowNormalBias=P.normalBias,te.shadowRadius=P.radius,te.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[m]=te,n.sunShadowMap[m]=Z;let ve=P.getViewportCount();for(let Le=0;Le<ve;Le++)n.sunShadowMatrix[_+Le]=P.getMatrix(Le),n.sunShadowCascade[_+Le]=P._cascadeData[Le];_+=ve,m++}n.sun[c]=z,c++}else if(D.isDirectionalLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let P=D.shadow,te=t.get(D);te.shadowIntensity=P.intensity,te.shadowBias=P.bias,te.shadowNormalBias=P.normalBias,te.shadowRadius=P.radius,te.shadowMapSize=P.mapSize,n.directionalShadow[p]=te,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=D.shadow.matrix,T++}n.directional[p]=z,p++}else if(D.isSpotLight){let z=e.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(G).multiplyScalar(q),z.distance=O,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,n.spot[v]=z;let P=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,P.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[v]=P.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=P.intensity,te.shadowBias=P.bias,te.shadowNormalBias=P.normalBias,te.shadowRadius=P.radius,te.shadowMapSize=P.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=Z,x++}v++}else if(D.isRectAreaLight){let z=e.get(D);z.color.copy(G).multiplyScalar(q),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=z,b++}else if(D.isPointLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){let P=D.shadow,te=t.get(D);te.shadowIntensity=P.intensity,te.shadowBias=P.bias,te.shadowNormalBias=P.normalBias,te.shadowRadius=P.radius,te.shadowMapSize=P.mapSize,te.shadowCameraNear=P.camera.near,te.shadowCameraFar=P.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=z,g++}else if(D.isHemisphereLight){let z=e.get(D);z.skyColor.copy(D.color).multiplyScalar(q),z.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[y]=z,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.sunLength!==c||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==x||I.numSpotMaps!==S||I.numLightProbes!==C)&&(n.sun.length=c,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,I.sunLength=c,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=x,I.numSpotMaps=S,I.numLightProbes=C,n.version=nD++)}function l(f,u){let h=0,d=0,c=0,m=0,_=0,p=0,g=u.matrixWorldInverse;for(let v=0,b=f.length;v<b;v++){let y=f[v];if(y.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),d++}else if(y.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let T=n.point[c];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),c++}else if(y.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Jy(i){let e=new rD(i),t=[],n=[],r=[];function s(h){u.camera=h,t.length=0,n.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function f(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:f,pushLight:o,pushShadow:a}}function sD(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Jy(i),e.set(r,[a])):s>=o.length?(a=new Jy(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function uD(i,e,t){let n=new Hs,r=new _t,s=new _t,o=new kt,a=new Gu,l=new Hu,f={},u=t.maxTextureSize,h={[us]:Bn,[Bn]:us,[rr]:rr},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:oD,fragmentShader:aD}),c=d.clone();c.defines.HORIZONTAL_PASS=1;let m=new Gi;m.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ci(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let g=this.type;this.render=function(w,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===X_&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Al);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Xs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let V=g!==this.type;V&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=w.length;D<G;D++){let q=w[D],O=q.shadow;if(O===void 0){Ke("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let Z=O.getFrameExtents();r.multiply(Z),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,O.mapSize.y=s.y));let z=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=z,O.map===null||V===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===sa){if(q.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new li(r.x,r.y,{format:cs,type:Xi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new Ar(r.x,r.y,Wi),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=wr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=dn,O.map.depthTexture.magFilter=dn}else q.isPointLight?(O.map=new Bl(r.x),O.map.depthTexture=new Sl(r.x,Hi)):(O.map=new li(r.x,r.y),O.map.depthTexture=new Ar(r.x,r.y,Hi)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=wr,this.type===Al?(O.map.depthTexture.compareFunction=z?nm:tm,O.map.depthTexture.minFilter=Un,O.map.depthTexture.magFilter=Un):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=dn,O.map.depthTexture.magFilter=dn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let P=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,S);let te=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let ve=0;ve<P;ve++){let Le=O.getCamera(ve);if(q.isPointLight){let K=O.camera,le=O.matrix,J=q.distance||K.far;J!==K.far&&(K.far=J,K.updateProjectionMatrix()),Ol.setFromMatrixPosition(q.matrixWorld),K.position.copy(Ol),_m.copy(K.position),_m.add(lD[ve]),K.up.copy(fD[ve]),K.lookAt(_m),K.updateMatrixWorld(),le.makeTranslation(-Ol.x,-Ol.y,-Ol.z),$y.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix($y,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(O.map),i.clear());let K=O.getViewport(ve);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),L.viewport(o)}n=O.getFrustum(ve),y(x,S,Le,q,te,this.type)}O.isPointLightShadow!==!0&&this.type===sa&&v(O,S),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,C,I)};function v(w,x){let S=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,c.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,c.needsUpdate=!0),w.mapPass===null?w.mapPass=new li(r.x,r.y,{format:cs,type:Xi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,_,null),c.uniforms.shadow_pass.value=w.mapPass.texture,c.uniforms.resolution.value.set(w.map.width,w.map.height),c.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,c,_,null)}function b(w,x,S,R){let C=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)C=I;else if(C=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=C.uuid,V=x.uuid,D=f[L];D===void 0&&(D={},f[L]=D);let G=D[V];G===void 0&&(G=C.clone(),D[V]=G,x.addEventListener("dispose",T)),C=G}if(C.visible=x.visible,C.wireframe=x.wireframe,R===sa?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=i.properties.get(C);L.light=S}return C}function y(w,x,S,R,C,I){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===sa)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let D=e.update(w),G=w.material;if(Array.isArray(G)){let q=D.groups;for(let O=0,Z=q.length;O<Z;O++){let z=q[O],P=G[z.materialIndex];if(P&&P.visible){let te=b(w,P,R,I);w.onBeforeShadow(i,w,x,S,D,te,z),i.renderBufferDirect(S,null,D,te,w,z),w.onAfterShadow(i,w,x,S,D,te,z)}}}else if(G.visible){let q=b(w,G,R,I);w.onBeforeShadow(i,w,x,S,D,q,null),i.renderBufferDirect(S,null,D,q,w,null),w.onAfterShadow(i,w,x,S,D,q,null)}}let V=w.children;for(let D=0,G=V.length;D<G;D++)y(V[D],x,S,R,C,I)}function T(w){w.target.removeEventListener("dispose",T);for(let S in f){let R=f[S],C=w.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function cD(i,e){function t(){let N=!1,se=new kt,ee=null,Se=new kt(0,0,0,0);return{setMask:function(_e){ee!==_e&&!N&&(i.colorMask(_e,_e,_e,_e),ee=_e)},setLocked:function(_e){N=_e},setClear:function(_e,Me,ge,be,ue){ue===!0&&(_e*=be,Me*=be,ge*=be),se.set(_e,Me,ge,be),Se.equals(se)===!1&&(i.clearColor(_e,Me,ge,be),Se.copy(se))},reset:function(){N=!1,ee=null,Se.set(-1,0,0,0)}}}function n(){let N=!1,se=!1,ee=null,Se=null,_e=null;return{setReversed:function(Me){if(se!==Me){let ge=e.get("EXT_clip_control");Me?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),se=Me;let be=_e;_e=null,this.setClear(be)}},getReversed:function(){return se},setTest:function(Me){Me?$(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Me){ee!==Me&&!N&&(i.depthMask(Me),ee=Me)},setFunc:function(Me){if(se&&(Me=wy[Me]),Se!==Me){switch(Me){case bu:i.depthFunc(i.NEVER);break;case Tu:i.depthFunc(i.ALWAYS);break;case wu:i.depthFunc(i.LESS);break;case jo:i.depthFunc(i.LEQUAL);break;case Au:i.depthFunc(i.EQUAL);break;case Eu:i.depthFunc(i.GEQUAL);break;case Cu:i.depthFunc(i.GREATER);break;case Ru:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Me}},setLocked:function(Me){N=Me},setClear:function(Me){_e!==Me&&(_e=Me,se&&(Me=1-Me),i.clearDepth(Me))},reset:function(){N=!1,ee=null,Se=null,_e=null,se=!1}}}function r(){let N=!1,se=null,ee=null,Se=null,_e=null,Me=null,ge=null,be=null,ue=null;return{setTest:function(oe){N||(oe?$(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(oe){se!==oe&&!N&&(i.stencilMask(oe),se=oe)},setFunc:function(oe,we,ae){(ee!==oe||Se!==we||_e!==ae)&&(i.stencilFunc(oe,we,ae),ee=oe,Se=we,_e=ae)},setOp:function(oe,we,ae){(Me!==oe||ge!==we||be!==ae)&&(i.stencilOp(oe,we,ae),Me=oe,ge=we,be=ae)},setLocked:function(oe){N=oe},setClear:function(oe){ue!==oe&&(i.clearStencil(oe),ue=oe)},reset:function(){N=!1,se=null,ee=null,Se=null,_e=null,Me=null,ge=null,be=null,ue=null}}}let s=new t,o=new n,a=new r,l={},f=new WeakMap,u={},h={},d={},c=new WeakMap,m=[],_=null,p=!1,g=null,v=null,b=null,y=null,T=null,w=null,x=null,S=new it(0,0,0),R=0,C=!1,I=null,L=null,V=null,D=null,G=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=Z>=1):z.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=Z>=2);let P=null,te={},ve=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),K=new kt().fromArray(ve),le=new kt().fromArray(Le);function J(N,se,ee,Se){let _e=new Uint8Array(4),Me=i.createTexture();i.bindTexture(N,Me),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<ee;ge++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(se+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return Me}let ne={};ne[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(jo),X(!1),Xe(Lp),$(i.CULL_FACE),Ie(Xs);function $(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function fe(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function We(N,se){return d[N]!==se?(i.bindFramebuffer(N,se),d[N]=se,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=se),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=se),!0):!1}function de(N,se){let ee=m,Se=!1;if(N){ee=c.get(se),ee===void 0&&(ee=[],c.set(se,ee));let _e=N.textures;if(ee.length!==_e.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,ge=_e.length;Me<ge;Me++)ee[Me]=i.COLOR_ATTACHMENT0+Me;ee.length=_e.length,Se=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ee)}function Ne(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let Ae={[qs]:i.FUNC_ADD,[Y_]:i.FUNC_SUBTRACT,[Z_]:i.FUNC_REVERSE_SUBTRACT};Ae[K_]=i.MIN,Ae[J_]=i.MAX;let Te={[$_]:i.ZERO,[Q_]:i.ONE,[j_]:i.SRC_COLOR,[Op]:i.SRC_ALPHA,[sy]:i.SRC_ALPHA_SATURATE,[iy]:i.DST_COLOR,[ty]:i.DST_ALPHA,[ey]:i.ONE_MINUS_SRC_COLOR,[Up]:i.ONE_MINUS_SRC_ALPHA,[ry]:i.ONE_MINUS_DST_COLOR,[ny]:i.ONE_MINUS_DST_ALPHA,[oy]:i.CONSTANT_COLOR,[ay]:i.ONE_MINUS_CONSTANT_COLOR,[ly]:i.CONSTANT_ALPHA,[fy]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(N,se,ee,Se,_e,Me,ge,be,ue,oe){if(N===Xs){p===!0&&(fe(i.BLEND),p=!1);return}if(p===!1&&($(i.BLEND),p=!0),N!==q_){if(N!==g||oe!==C){if((v!==qs||T!==qs)&&(i.blendEquation(i.FUNC_ADD),v=qs,T=qs),oe)switch(N){case oa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFunc(i.ONE,i.ONE);break;case Np:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fp:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",N);break}else switch(N){case oa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Np:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fp:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",N);break}b=null,y=null,w=null,x=null,S.set(0,0,0),R=0,g=N,C=oe}return}_e=_e||se,Me=Me||ee,ge=ge||Se,(se!==v||_e!==T)&&(i.blendEquationSeparate(Ae[se],Ae[_e]),v=se,T=_e),(ee!==b||Se!==y||Me!==w||ge!==x)&&(i.blendFuncSeparate(Te[ee],Te[Se],Te[Me],Te[ge]),b=ee,y=Se,w=Me,x=ge),(be.equals(S)===!1||ue!==R)&&(i.blendColor(be.r,be.g,be.b,ue),S.copy(be),R=ue),g=N,C=!1}function Ge(N,se){N.side===rr?fe(i.CULL_FACE):$(i.CULL_FACE);let ee=N.side===Bn;se&&(ee=!ee),X(ee),N.blending===oa&&N.transparent===!1?Ie(Xs):Ie(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let Se=N.stencilWrite;a.setTest(Se),Se&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Qe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function Xe(N){N!==H_?($(i.CULL_FACE),N!==L&&(N===Lp?i.cullFace(i.BACK):N===W_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),L=N}function mt(N){N!==V&&(O&&i.lineWidth(N),V=N)}function Qe(N,se,ee){N?($(i.POLYGON_OFFSET_FILL),(D!==se||G!==ee)&&(D=se,G=ee,o.getReversed()&&(se=-se,ee=-ee),i.polygonOffset(se,ee))):fe(i.POLYGON_OFFSET_FILL)}function qe(N){N?$(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function at(N){N===void 0&&(N=i.TEXTURE0+q-1),P!==N&&(i.activeTexture(N),P=N)}function tt(N,se,ee){ee===void 0&&(P===null?ee=i.TEXTURE0+q-1:ee=P);let Se=te[ee];Se===void 0&&(Se={type:void 0,texture:void 0},te[ee]=Se),(Se.type!==N||Se.texture!==se)&&(P!==ee&&(i.activeTexture(ee),P=ee),i.bindTexture(N,se||ne[N]),Se.type=N,Se.texture=se)}function F(){let N=te[P];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ye(){try{i.compressedTexImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function Ze(){try{i.texSubImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function pe(){try{i.texSubImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function ye(){try{i.texStorage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function M(){try{i.texImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function B(){try{i.texImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function ce(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function re(N,se){h[N]!==se&&(i.pixelStorei(N,se),h[N]=se)}function he(N){K.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function me(N){le.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),le.copy(N))}function H(N,se){let ee=f.get(se);ee===void 0&&(ee=new WeakMap,f.set(se,ee));let Se=ee.get(N);Se===void 0&&(Se=i.getUniformBlockIndex(se,N.name),i.uniformBlockBinding(se,Se,Se),ee.set(N,Se))}function ie(N,se,ee){let _e=f.get(se).get(N);l[_e]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,ee),l[_e]=ee)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},P=null,te={},d={},l={},c=new WeakMap,m=[],_=null,p=!1,g=null,v=null,b=null,y=null,T=null,w=null,x=null,S=new it(0,0,0),R=0,C=!1,I=null,L=null,V=null,D=null,G=null,K.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:fe,bindFramebuffer:We,drawBuffers:de,useProgram:Ne,setBlending:Ie,setMaterial:Ge,setFlipSided:X,setCullFace:Xe,setLineWidth:mt,setPolygonOffset:Qe,setScissorTest:qe,activeTexture:at,bindTexture:tt,unbindTexture:F,compressedTexImage2D:Ye,compressedTexImage3D:nt,texImage2D:M,texImage3D:B,pixelStorei:re,getParameter:ce,updateUBOMapping:H,uniformBlockBinding:ie,texStorage2D:ye,texStorage3D:E,texSubImage2D:Ze,texSubImage3D:pe,compressedTexSubImage2D:ut,compressedTexSubImage3D:Be,scissor:he,viewport:me,reset:xe}}function dD(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new _t,u=new WeakMap,h=new Set,d,c=new WeakMap,m=new Set,_=new FinalizationRegistry(E=>m.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return p?new OffscreenCanvas(E,M):dl("canvas")}function v(E,M,B){let ce=1,re=ye(E);if((re.width>B||re.height>B)&&(ce=B/Math.max(re.width,re.height)),ce<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let he=Math.floor(ce*re.width),me=Math.floor(ce*re.height);d===void 0&&(d=g(he,me));let H=M?g(he,me):d;return H.width=he,H.height=me,H.getContext("2d").drawImage(E,0,0,he,me),Ke("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+he+"x"+me+")."),H}else return"data"in E&&Ke("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),E;return E}function b(E){return E.generateMipmaps}function y(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,M,B,ce,re,he=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let me;ce&&(me=e.get("EXT_texture_norm16"),me||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=M;if(M===i.RED&&(B===i.FLOAT&&(H=i.R32F),B===i.HALF_FLOAT&&(H=i.R16F),B===i.UNSIGNED_BYTE&&(H=i.R8),B===i.UNSIGNED_SHORT&&me&&(H=me.R16_EXT),B===i.SHORT&&me&&(H=me.R16_SNORM_EXT)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.R8UI),B===i.UNSIGNED_SHORT&&(H=i.R16UI),B===i.UNSIGNED_INT&&(H=i.R32UI),B===i.BYTE&&(H=i.R8I),B===i.SHORT&&(H=i.R16I),B===i.INT&&(H=i.R32I)),M===i.RG&&(B===i.FLOAT&&(H=i.RG32F),B===i.HALF_FLOAT&&(H=i.RG16F),B===i.UNSIGNED_BYTE&&(H=i.RG8),B===i.UNSIGNED_SHORT&&me&&(H=me.RG16_EXT),B===i.SHORT&&me&&(H=me.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RG8UI),B===i.UNSIGNED_SHORT&&(H=i.RG16UI),B===i.UNSIGNED_INT&&(H=i.RG32UI),B===i.BYTE&&(H=i.RG8I),B===i.SHORT&&(H=i.RG16I),B===i.INT&&(H=i.RG32I)),M===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RGB8UI),B===i.UNSIGNED_SHORT&&(H=i.RGB16UI),B===i.UNSIGNED_INT&&(H=i.RGB32UI),B===i.BYTE&&(H=i.RGB8I),B===i.SHORT&&(H=i.RGB16I),B===i.INT&&(H=i.RGB32I)),M===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),B===i.UNSIGNED_INT&&(H=i.RGBA32UI),B===i.BYTE&&(H=i.RGBA8I),B===i.SHORT&&(H=i.RGBA16I),B===i.INT&&(H=i.RGBA32I)),M===i.RGB&&(B===i.UNSIGNED_SHORT&&me&&(H=me.RGB16_EXT),B===i.SHORT&&me&&(H=me.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),M===i.RGBA){let ie=he?ul:pt.getTransfer(re);B===i.FLOAT&&(H=i.RGBA32F),B===i.HALF_FLOAT&&(H=i.RGBA16F),B===i.UNSIGNED_BYTE&&(H=ie===bt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&me&&(H=me.RGBA16_EXT),B===i.SHORT&&me&&(H=me.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function x(E,M){let B;return E?M===null||M===Hi||M===Zs?B=i.DEPTH24_STENCIL8:M===Wi?B=i.DEPTH32F_STENCIL8:M===la&&(B=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hi||M===Zs?B=i.DEPTH_COMPONENT24:M===Wi?B=i.DEPTH_COMPONENT32F:M===la&&(B=i.DEPTH_COMPONENT16),B}function S(E,M){return b(E)===!0||E.isFramebufferTexture&&E.minFilter!==dn&&E.minFilter!==Un?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function R(E){let M=new WeakRef(E);n.get(E).__ref=M,m.add(M),_.register(E,M,M)}function C(E){let M=n.get(E).__ref;M!==void 0&&(m.delete(M),_.unregister(M))}function I(E){V(E.target)}function L(E){D(E.target)}function V(E){E.removeEventListener("dispose",I),C(E),q(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function D(E){E.removeEventListener("dispose",L),C(E),Z(E)}function G(){for(let E of m){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):V(M))}m.clear(),h.clear()}function q(E){let M=n.get(E);if(M.__webglInit===void 0)return;let B=E.source,ce=c.get(B);if(ce){let re=ce[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&O(E),Object.keys(ce).length===0&&c.delete(B)}n.remove(E)}function O(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let B=E.source,ce=c.get(B);delete ce[M.__cacheKey],o.memory.textures--}function Z(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&V(B),E.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(M.__webglFramebuffer[re]))for(let he=0;he<M.__webglFramebuffer[re].length;he++)i.deleteFramebuffer(M.__webglFramebuffer[re][he]);else i.deleteFramebuffer(M.__webglFramebuffer[re]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[re])}else{if(Array.isArray(M.__webglFramebuffer))for(let re=0;re<M.__webglFramebuffer.length;re++)i.deleteFramebuffer(M.__webglFramebuffer[re]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let re=0;re<M.__webglColorRenderbuffer.length;re++)M.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[re]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ce=E.textures;for(let re=0,he=ce.length;re<he;re++){let me=n.get(ce[re]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(ce[re])}n.remove(E)}let z=0;function P(){z=0}function te(){return z}function ve(E){z=E}function Le(){let E=z;return E>=r.maxTextures&&Ke("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,E}function K(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function le(E,M){let B=n.get(E);if(E.isVideoTexture&&ut(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let ce=E.image;if(ce===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(B,E,M);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function J(E,M){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Ge(B,E,M);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function ne(E,M){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Ge(B,E,M);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function $(E,M){let B=n.get(E);if(E.version>0&&B.__version!==E.version){X(B,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}let fe={[Pu]:i.REPEAT,[tr]:i.CLAMP_TO_EDGE,[Du]:i.MIRRORED_REPEAT},We={[dn]:i.NEAREST,[dy]:i.NEAREST_MIPMAP_NEAREST,[Cl]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[sc]:i.LINEAR_MIPMAP_NEAREST,[Er]:i.LINEAR_MIPMAP_LINEAR},de={[gy]:i.NEVER,[im]:i.ALWAYS,[xy]:i.LESS,[tm]:i.LEQUAL,[_y]:i.EQUAL,[nm]:i.GEQUAL,[yy]:i.GREATER,[vy]:i.NOTEQUAL};function Ne(E,M){if(M.type===Wi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Un||M.magFilter===sc||M.magFilter===Cl||M.magFilter===Er||M.minFilter===Un||M.minFilter===sc||M.minFilter===Cl||M.minFilter===Er)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,fe[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,fe[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,fe[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,We[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,We[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,de[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===dn||M.minFilter!==Cl&&M.minFilter!==Er||M.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ae(E,M){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",I),R(M));let ce=M.source,re=c.get(ce);re===void 0&&(re={},c.set(ce,re));let he=K(M);if(he!==E.__cacheKey){re[he]===void 0&&(re[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),re[he].usedTimes++;let me=re[E.__cacheKey];me!==void 0&&(re[E.__cacheKey].usedTimes--,me.usedTimes===0&&O(M)),E.__cacheKey=he,E.__webglTexture=re[he].texture}return B}function Te(E,M,B){return Math.floor(Math.floor(E/B)/M)}function Ie(E,M,B,ce){let he=E.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,B,ce,M.data);else{he.sort((N,se)=>N.start-se.start);let me=0;for(let N=1;N<he.length;N++){let se=he[me],ee=he[N],Se=se.start+se.count,_e=Te(ee.start,M.width,4),Me=Te(se.start,M.width,4);ee.start<=Se+1&&_e===Me&&Te(ee.start+ee.count-1,M.width,4)===_e?se.count=Math.max(se.count,ee.start+ee.count-se.start):(++me,he[me]=ee)}he.length=me+1;let H=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let N=0,se=he.length;N<se;N++){let ee=he[N],Se=Math.floor(ee.start/4),_e=Math.ceil(ee.count/4),Me=Se%M.width,ge=Math.floor(Se/M.width),be=_e,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,Me,ge,be,ue,B,ce,M.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,H),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function Ge(E,M,B){let ce=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ce=i.TEXTURE_3D);let re=Ae(E,M),he=M.source;t.bindTexture(ce,E.__webglTexture,i.TEXTURE0+B);let me=n.get(he);if(he.version!==me.__version||re===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ue=pt.getPrimaries(pt.workingColorSpace),oe=M.colorSpace===Rr?null:pt.getPrimaries(M.colorSpace),we=M.colorSpace===Rr||ue===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ie=v(M.image,!1,r.maxTextureSize);ie=Be(M,ie);let xe=s.convert(M.format,M.colorSpace),N=s.convert(M.type),se=w(M.internalFormat,xe,N,M.normalized,M.colorSpace,M.isVideoTexture);Ne(ce,M);let ee,Se=M.mipmaps,_e=M.isVideoTexture!==!0,Me=me.__version===void 0||re===!0,ge=he.dataReady,be=S(M,ie);if(M.isDepthTexture)se=x(M.format===Cr,M.type),Me&&(_e?t.texStorage2D(i.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,xe,N,null));else if(M.isDataTexture)if(Se.length>0){_e&&Me&&t.texStorage2D(i.TEXTURE_2D,be,se,Se[0].width,Se[0].height);for(let ue=0,oe=Se.length;ue<oe;ue++)ee=Se[ue],_e?ge&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ee.width,ee.height,xe,N,ee.data):t.texImage2D(i.TEXTURE_2D,ue,se,ee.width,ee.height,0,xe,N,ee.data);M.generateMipmaps=!1}else _e?(Me&&t.texStorage2D(i.TEXTURE_2D,be,se,ie.width,ie.height),ge&&Ie(M,ie,xe,N)):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,xe,N,ie.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){_e&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,se,Se[0].width,Se[0].height,ie.depth);for(let ue=0,oe=Se.length;ue<oe;ue++)if(ee=Se[ue],M.format!==qi)if(xe!==null)if(_e){if(ge)if(M.layerUpdates.size>0){let we=um(ee.width,ee.height,M.format,M.type);for(let ae of M.layerUpdates){let Pe=ee.data.subarray(ae*we/ee.data.BYTES_PER_ELEMENT,(ae+1)*we/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,ae,ee.width,ee.height,1,xe,Pe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,ie.depth,xe,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,se,ee.width,ee.height,ie.depth,0,ee.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,ie.depth,xe,N,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,se,ee.width,ee.height,ie.depth,0,xe,N,ee.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{_e&&Me&&t.texStorage2D(i.TEXTURE_2D,be,se,Se[0].width,Se[0].height);for(let ue=0,oe=Se.length;ue<oe;ue++)ee=Se[ue],M.format!==qi?xe!==null?_e?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ee.width,ee.height,xe,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,se,ee.width,ee.height,0,ee.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?ge&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ee.width,ee.height,xe,N,ee.data):t.texImage2D(i.TEXTURE_2D,ue,se,ee.width,ee.height,0,xe,N,ee.data)}else if(M.isDataArrayTexture)if(_e){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,se,ie.width,ie.height,ie.depth),ge)if(M.layerUpdates.size>0){let ue=um(ie.width,ie.height,M.format,M.type);for(let oe of M.layerUpdates){let we=ie.data.subarray(oe*ue/ie.data.BYTES_PER_ELEMENT,(oe+1)*ue/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,ie.width,ie.height,1,xe,N,we)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,xe,N,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,xe,N,ie.data);else if(M.isData3DTexture)_e?(Me&&t.texStorage3D(i.TEXTURE_3D,be,se,ie.width,ie.height,ie.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,xe,N,ie.data)):t.texImage3D(i.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,xe,N,ie.data);else if(M.isFramebufferTexture){if(Me)if(_e)t.texStorage2D(i.TEXTURE_2D,be,se,ie.width,ie.height);else{let ue=ie.width,oe=ie.height;for(let we=0;we<be;we++)t.texImage2D(i.TEXTURE_2D,we,se,ue,oe,0,xe,N,null),ue>>=1,oe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ie.parentNode!==ue){ue.appendChild(ie),h.add(M),ue.onpaint=oe=>{let we=oe.changedElements;for(let ae of h)we.includes(ae.image)&&(ae.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let we=i.RGBA,ae=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,we,ae,Pe,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(_e&&Me){let ue=ye(Se[0]);t.texStorage2D(i.TEXTURE_2D,be,se,ue.width,ue.height)}for(let ue=0,oe=Se.length;ue<oe;ue++)ee=Se[ue],_e?ge&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,xe,N,ee):t.texImage2D(i.TEXTURE_2D,ue,se,xe,N,ee);M.generateMipmaps=!1}else if(_e){if(Me){let ue=ye(ie);t.texStorage2D(i.TEXTURE_2D,be,se,ue.width,ue.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,N,ie)}else t.texImage2D(i.TEXTURE_2D,0,se,xe,N,ie);b(M)&&M.mipmapsAutoUpdate===!0&&y(ce),me.__version=he.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function X(E,M,B){if(M.image.length!==6)return;let ce=Ae(E,M),re=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let he=n.get(re);if(re.version!==he.__version||ce===!0){t.activeTexture(i.TEXTURE0+B);let me=pt.getPrimaries(pt.workingColorSpace),H=M.colorSpace===Rr?null:pt.getPrimaries(M.colorSpace),ie=M.colorSpace===Rr||me===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let xe=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,se=[];for(let ae=0;ae<6;ae++)!xe&&!N?se[ae]=v(M.image[ae],!0,r.maxCubemapSize):se[ae]=N?M.image[ae].image:M.image[ae],se[ae]=Be(M,se[ae]);let ee=se[0],Se=s.convert(M.format,M.colorSpace),_e=s.convert(M.type),Me=w(M.internalFormat,Se,_e,M.normalized,M.colorSpace),ge=M.isVideoTexture!==!0,be=he.__version===void 0||ce===!0,ue=re.dataReady,oe=S(M,ee);Ne(i.TEXTURE_CUBE_MAP,M);let we;if(M.isDepthTexture){if(Me=x(M.format===Cr,M.type),be)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,ee.width,ee.height);else for(let ae=0;ae<6;ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Me,ee.width,ee.height,0,Se,_e,null)}else if(xe){ge&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Me,ee.width,ee.height);for(let ae=0;ae<6;ae++){we=se[ae].mipmaps;for(let Pe=0;Pe<we.length;Pe++){let ct=we[Pe];M.format!==qi?Se!==null?ge?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,0,0,ct.width,ct.height,Se,ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,Me,ct.width,ct.height,0,ct.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,0,0,ct.width,ct.height,Se,_e,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,Me,ct.width,ct.height,0,Se,_e,ct.data)}}}else{if(we=M.mipmaps,ge&&be){we.length>0&&oe++;let ae=ye(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Me,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(N){ge?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,se[ae].width,se[ae].height,Se,_e,se[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Me,se[ae].width,se[ae].height,0,Se,_e,se[ae].data);for(let Pe=0;Pe<we.length;Pe++){let je=we[Pe].image[ae].image;ge?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,0,0,je.width,je.height,Se,_e,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,Me,je.width,je.height,0,Se,_e,je.data)}}else{ge?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Se,_e,se[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Me,Se,_e,se[ae]);for(let Pe=0;Pe<we.length;Pe++){let ct=we[Pe];ge?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,0,0,Se,_e,ct.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,Me,Se,_e,ct.image[ae])}}}b(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),he.__version=re.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Xe(E,M,B,ce,re,he){let me=s.convert(B.format,B.colorSpace),H=s.convert(B.type),ie=w(B.internalFormat,me,H,B.normalized,B.colorSpace),xe=n.get(M),N=n.get(B);if(N.__renderTarget=M,!xe.__hasExternalTextures){let se=Math.max(1,M.width>>he),ee=Math.max(1,M.height>>he);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,he,ie,se,ee,M.depth,0,me,H,null):t.texImage2D(re,he,ie,se,ee,0,me,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),pe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,re,N.__webglTexture,0,Ze(M)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,re,N.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(E,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let ce=M.depthTexture,re=ce&&ce.isDepthTexture?ce.type:null,he=x(M.stencilBuffer,re),me=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(M),he,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(M),he,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,he,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,E)}else{let ce=M.textures;for(let re=0;re<ce.length;re++){let he=ce[re],me=s.convert(he.format,he.colorSpace),H=s.convert(he.type),ie=w(he.internalFormat,me,H,he.normalized,he.colorSpace);pe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(M),ie,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(M),ie,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ie,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(E,M,B){let ce=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(M.depthTexture);re.__renderTarget=M;let he=ce?M.depthTexture.image[0]:M.depthTexture.image;(!re.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),ce?$(M.depthTexture,0):le(M.depthTexture,0);let me=re.__webglTexture,H=Ze(M),ie=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,xe=M.depthTexture.format===Cr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===wr)pe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ie,me,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ie,me,0);else if(M.depthTexture.format===Cr)pe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ie,me,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ie,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(E){let M=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let ce=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ce){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ce.removeEventListener("dispose",re)};ce.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=ce}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let ce=0;ce<6;ce++)Qe(M.__webglFramebuffer[ce],E,ce);else E.texture.mipmaps.length>0?Qe(M.__webglFramebuffer[0],E,0):Qe(M.__webglFramebuffer,E,0);else if(B){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]===void 0)M.__webglDepthbuffer[ce]=i.createRenderbuffer(),mt(M.__webglDepthbuffer[ce],E,!1);else{let re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,he)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),mt(M.__webglDepthbuffer,E,!1);else{let re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(E,M,B){let ce=n.get(E);M!==void 0&&Xe(ce.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&qe(E)}function tt(E){let M=E.texture,B=n.get(E),ce=n.get(M);E.addEventListener("dispose",L),R(E);let re=E.textures,he=E.isWebGLCubeRenderTarget===!0,me=re.length>1;if(me||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=M.version,o.memory.textures++),he){B.__webglFramebuffer=[];for(let H=0;H<6;H++)if(M.mipmaps.length>0){B.__webglFramebuffer[H]=[];for(let ie=0;ie<M.mipmaps.length;ie++)B.__webglFramebuffer[H][ie]=i.createFramebuffer()}else B.__webglFramebuffer[H]=i.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let H=0;H<M.mipmaps.length;H++)B.__webglFramebuffer[H]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(me)for(let H=0,ie=re.length;H<ie;H++){let xe=n.get(re[H]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&pe(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let H=0;H<re.length;H++){let ie=re[H];B.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[H]);let xe=s.convert(ie.format,ie.colorSpace),N=s.convert(ie.type),se=w(ie.internalFormat,xe,N,ie.normalized,ie.colorSpace,E.isXRRenderTarget===!0),ee=Ze(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,se,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,B.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,M);for(let H=0;H<6;H++)if(M.mipmaps.length>0)for(let ie=0;ie<M.mipmaps.length;ie++)Xe(B.__webglFramebuffer[H][ie],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ie);else Xe(B.__webglFramebuffer[H],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);b(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(me){for(let H=0,ie=re.length;H<ie;H++){let xe=re[H],N=n.get(xe),se=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(se=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,N.__webglTexture),Ne(se,xe),Xe(B.__webglFramebuffer,E,xe,i.COLOR_ATTACHMENT0+H,se,0),b(xe)&&y(se)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(H=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,ce.__webglTexture),Ne(H,M),M.mipmaps.length>0)for(let ie=0;ie<M.mipmaps.length;ie++)Xe(B.__webglFramebuffer[ie],E,M,i.COLOR_ATTACHMENT0,H,ie);else Xe(B.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,H,0);b(M)?y(H):M.mipmaps.length>0&&i.texParameteri(H,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&qe(E)}function F(E){let M=E.textures;for(let B=0,ce=M.length;B<ce;B++){let re=M[B];if(b(re)&&re.mipmapsAutoUpdate===!0){let he=T(E),me=n.get(re).__webglTexture;t.bindTexture(he,me),y(he),t.unbindTexture()}}}let Ye=[];function nt(E){if(E.samples>0){if(pe(E)===!1){let M=E.textures,B=E.width,ce=E.height,re=i.COLOR_BUFFER_BIT,he=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(E),H=M.length>1;if(H)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[xe]);let N=n.get(M[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,B,ce,0,0,B,ce,re,i.NEAREST),l===!0&&(Ye.length=0,Ye.push(i.COLOR_ATTACHMENT0+xe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ye.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,me.__webglColorRenderbuffer[xe]);let N=n.get(M[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ze(E){return Math.min(r.maxSamples,E.samples)}function pe(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ut(E){let M=o.render.frame;u.get(E)!==M&&(u.set(E,M),E.update())}function Be(E,M){let B=E.colorSpace,ce=E.format,re=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==fl&&B!==Rr&&(pt.getTransfer(B)===bt?(ce!==qi||re!==di)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",B)),M}function ye(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(f.width=E.naturalWidth||E.width,f.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(f.width=E.displayWidth,f.height=E.displayHeight):(f.width=E.width,f.height=E.height),f}this.allocateTextureUnit=Le,this.resetTextureUnits=P,this.getTextureUnits=te,this.setTextureUnits=ve,this.setTexture2D=le,this.setTexture2DArray=J,this.setTexture3D=ne,this.setTextureCube=$,this.rebindTextures=at,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=pe,this.dispose=G}function hD(i,e){function t(n,r=Rr){let s,o=pt.getTransfer(r);if(n===di)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yp)return i.BYTE;if(n===Zp)return i.SHORT;if(n===la)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Wi)return i.FLOAT;if(n===Xi)return i.HALF_FLOAT;if(n===$p)return i.ALPHA;if(n===Qp)return i.RGB;if(n===qi)return i.RGBA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===jp)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===Rl||n===Pl||n===Dl||n===Il)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Rl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Il)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Rl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Il)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===hc||n===pc||n===mc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===dc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===_c||n===yc||n===vc||n===Ll||n===Sc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===gc||n===xc)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_c)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===yc)return s.COMPRESSED_R11_EAC;if(n===vc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ll)return s.COMPRESSED_RG11_EAC;if(n===Sc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===bc||n===Tc||n===wc||n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Dc||n===Ic||n===Lc||n===Nc||n===Fc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Mc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oc||n===Uc||n===Bc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Oc)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===zc||n===Nl||n===Vc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===kc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function xD(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,am(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,v,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),h(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),d(p,g),g.isMeshPhysicalMaterial&&c(p,g,y)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),_(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,b):g.isSpriteMaterial?f(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Bn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Bn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),b=v.envMap,y=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(gD.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(lv),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=b*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function f(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function c(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function _D(i,e,t,n){let r={},s={};function o(v,b){let y=b.program;n.uniformBlockBinding(v,y,r[v.id])}function a(v,b){let y=r[v.id];y===void 0&&(m(v),y=l(v),r[v.id]=y,v.addEventListener("dispose",p));let T=b.program;n.updateUBOMapping(v,T);let w=e.render.frame;s[v.id]!==w&&(f(v),s[v.id]=w)}function l(v){let b=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function f(v){let b=r[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,x=y.length;w<x;w++){let S=y[w];if(Array.isArray(S))for(let R=0,C=S.length;R<C;R++)u(S[R],w,R,T);else u(S,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,b,y,T){if(d(v,b,y,T)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let C=x[R],I=_(C,!0);h(C,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function h(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function d(v,b,y,T){let w=v.value,x=b+"_"+y;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let S=T[x],R=!1;for(let C=0;C<w.length;C++)c(w[C],S,C)===!0&&(R=!0);return R}return c(w,T,x)}function c(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let T=b[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){let b=v.uniforms,y=0,T=16;for(let x=0,S=b.length;x<S;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let C=0,I=R.length;C<I;C++){let L=R[C],V=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(b[x])||Array.isArray(L.value),G=y;for(let O=0,Z=V.length;O<Z;O++){let z=V[O],P=_(z,D),te=y%T,ve=te%P.boundary,Le=te+ve;y+=ve,Le!==0&&T-Le<P.storage&&(y+=T-Le),O===0&&(G=y),y+=P.storage}let q=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new q((y-G)/Float32Array.BYTES_PER_ELEMENT),L.__offset=G}}let w=y%T;return w>0&&(y+=T-w),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let b=v.target;b.removeEventListener("dispose",p),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function g(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:g}}function vD(){return or===null&&(or=new Bu(yD,16,16,cs,Xi),or.name="DFG_LUT",or.minFilter=Un,or.magFilter=Un,or.wrapS=tr,or.wrapT=tr,or.generateMipmaps=!1,or.needsUpdate=!0),or}var U1,B1,k1,z1,V1,G1,H1,W1,X1,q1,Y1,Z1,K1,J1,$1,Q1,j1,eE,tE,nE,iE,rE,sE,oE,aE,lE,fE,uE,cE,dE,hE,pE,mE,gE,xE,_E,yE,vE,SE,ME,bE,TE,wE,AE,EE,CE,RE,PE,DE,IE,LE,NE,FE,OE,UE,BE,kE,zE,VE,GE,HE,WE,XE,qE,YE,ZE,KE,JE,$E,QE,jE,eC,tC,nC,iC,rC,sC,oC,aC,lC,fC,uC,cC,dC,hC,pC,mC,gC,xC,_C,yC,vC,SC,MC,bC,TC,wC,AC,EC,CC,RC,PC,DC,IC,LC,NC,FC,OC,UC,BC,kC,zC,VC,GC,HC,WC,XC,qC,YC,ZC,KC,JC,$C,QC,jC,eR,tR,nR,iR,rR,sR,oR,aR,lR,fR,uR,cR,dR,hR,pR,mR,rt,Re,ar,Gc,gR,jy,Bl,Dy,MR,bR,ev,tv,TR,wR,AR,Wc,UR,nv,iv,rv,sv,ov,av,Fy,Oy,Uy,By,ky,ym,vm,Sm,xm,fa,AP,EP,Gy,DP,Hc,UP,kP,VP,HP,XP,ZP,bm,Tm,nD,oD,aD,lD,fD,$y,Ol,_m,pD,mD,wm,Am,gD,lv,yD,or,Xc,fv=k(()=>{gm();gm();U1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B1=`#ifdef USE_ALPHAHASH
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
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H1=`#ifdef USE_AOMAP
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
#endif`,W1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X1=`#ifdef USE_BATCHING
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
#endif`,q1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J1=`#ifdef USE_IRIDESCENCE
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
#endif`,$1=`#ifdef USE_BUMPMAP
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,oE=`#define PI 3.141592653589793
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
} // validated`,aE=`vec3 transformedNormal = objectNormal;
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
#endif`,lE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dE="gl_FragColor = linearToOutputTexel( gl_FragColor );",hE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pE=`#ifdef USE_ENVMAP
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
#endif`,mE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gE=`#ifdef USE_ENVMAP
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
#endif`,xE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_E=`#ifdef USE_ENVMAP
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
#endif`,yE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,SE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ME=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bE=`#ifdef USE_GRADIENTMAP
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
}`,TE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,EE=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,CE=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,RE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,IE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,LE=`PhysicalMaterial material;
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
#endif`,NE=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,FE=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,OE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,UE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,BE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,kE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,XE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qE=`#if defined( USE_POINTS_UV )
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
#endif`,YE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,JE=`#if defined( USE_MORPHCOLORS )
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
#endif`,$E=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QE=`#ifdef USE_MORPHTARGETS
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
#endif`,jE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tC=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sC=`#ifdef USE_NORMALMAP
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
#endif`,oC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cC=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_C=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yC=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,SC=`float getShadowMask() {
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
}`,MC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bC=`#ifdef USE_SKINNING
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
#endif`,TC=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wC=`#ifdef USE_SKINNING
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
#endif`,AC=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,EC=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CC=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RC=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PC=`#ifdef USE_TRANSMISSION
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
#endif`,DC=`#ifdef USE_TRANSMISSION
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
#endif`,IC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,OC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UC=`uniform sampler2D t2D;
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
}`,BC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kC=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GC=`#include <common>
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
}`,HC=`#if DEPTH_PACKING == 3200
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
}`,WC=`#define DISTANCE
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
}`,XC=`#define DISTANCE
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
}`,qC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZC=`uniform float scale;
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
}`,KC=`uniform vec3 diffuse;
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
}`,JC=`#include <common>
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
}`,$C=`uniform vec3 diffuse;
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
}`,QC=`#define LAMBERT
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
}`,jC=`#define LAMBERT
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
}`,eR=`#define MATCAP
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
}`,tR=`#define MATCAP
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
}`,nR=`#define NORMAL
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
}`,iR=`#define NORMAL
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
}`,rR=`#define PHONG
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
}`,sR=`#define PHONG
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
}`,oR=`#define STANDARD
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
}`,aR=`#define STANDARD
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
}`,lR=`#define TOON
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
}`,fR=`#define TOON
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
}`,uR=`uniform float size;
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
}`,cR=`uniform vec3 diffuse;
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
}`,dR=`#include <common>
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
}`,hR=`uniform vec3 color;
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
}`,pR=`uniform float rotation;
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
}`,mR=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:U1,alphahash_pars_fragment:B1,alphamap_fragment:k1,alphamap_pars_fragment:z1,alphatest_fragment:V1,alphatest_pars_fragment:G1,aomap_fragment:H1,aomap_pars_fragment:W1,batching_pars_vertex:X1,batching_vertex:q1,begin_vertex:Y1,beginnormal_vertex:Z1,bsdfs:K1,iridescence_fragment:J1,bumpmap_pars_fragment:$1,clipping_planes_fragment:Q1,clipping_planes_pars_fragment:j1,clipping_planes_pars_vertex:eE,clipping_planes_vertex:tE,color_fragment:nE,color_pars_fragment:iE,color_pars_vertex:rE,color_vertex:sE,common:oE,defaultnormal_vertex:aE,displacementmap_pars_vertex:lE,displacementmap_vertex:fE,emissivemap_fragment:uE,emissivemap_pars_fragment:cE,colorspace_fragment:dE,colorspace_pars_fragment:hE,envmap_fragment:pE,envmap_common_pars_fragment:mE,envmap_pars_fragment:gE,envmap_pars_vertex:xE,envmap_physical_pars_fragment:CE,envmap_vertex:_E,fog_vertex:yE,fog_pars_vertex:vE,fog_fragment:SE,fog_pars_fragment:ME,gradientmap_pars_fragment:bE,lightmap_pars_fragment:TE,lights_lambert_fragment:wE,lights_lambert_pars_fragment:AE,lights_pars_begin:EE,lights_toon_fragment:RE,lights_toon_pars_fragment:PE,lights_phong_fragment:DE,lights_phong_pars_fragment:IE,lights_physical_fragment:LE,lights_physical_pars_fragment:NE,lights_fragment_begin:FE,lights_fragment_maps:OE,lights_fragment_end:UE,lightprobes_pars_fragment:BE,logdepthbuf_fragment:kE,logdepthbuf_pars_fragment:zE,logdepthbuf_pars_vertex:VE,logdepthbuf_vertex:GE,map_fragment:HE,map_pars_fragment:WE,map_particle_fragment:XE,map_particle_pars_fragment:qE,metalnessmap_fragment:YE,metalnessmap_pars_fragment:ZE,morphinstance_vertex:KE,morphcolor_vertex:JE,morphnormal_vertex:$E,morphtarget_pars_vertex:QE,morphtarget_vertex:jE,normal_fragment_begin:eC,normal_fragment_maps:tC,normal_pars_fragment:nC,normal_pars_vertex:iC,normal_vertex:rC,normalmap_pars_fragment:sC,clearcoat_normal_fragment_begin:oC,clearcoat_normal_fragment_maps:aC,clearcoat_pars_fragment:lC,iridescence_pars_fragment:fC,opaque_fragment:uC,packing:cC,premultiplied_alpha_fragment:dC,project_vertex:hC,dithering_fragment:pC,dithering_pars_fragment:mC,roughnessmap_fragment:gC,roughnessmap_pars_fragment:xC,shadowmap_pars_fragment:_C,shadowmap_pars_vertex:yC,shadowmap_vertex:vC,shadowmask_pars_fragment:SC,skinbase_vertex:MC,skinning_pars_vertex:bC,skinning_vertex:TC,skinnormal_vertex:wC,specularmap_fragment:AC,specularmap_pars_fragment:EC,tonemapping_fragment:CC,tonemapping_pars_fragment:RC,transmission_fragment:PC,transmission_pars_fragment:DC,uv_pars_fragment:IC,uv_pars_vertex:LC,uv_vertex:NC,worldpos_vertex:FC,background_vert:OC,background_frag:UC,backgroundCube_vert:BC,backgroundCube_frag:kC,cube_vert:zC,cube_frag:VC,depth_vert:GC,depth_frag:HC,distance_vert:WC,distance_frag:XC,equirect_vert:qC,equirect_frag:YC,linedashed_vert:ZC,linedashed_frag:KC,meshbasic_vert:JC,meshbasic_frag:$C,meshlambert_vert:QC,meshlambert_frag:jC,meshmatcap_vert:eR,meshmatcap_frag:tR,meshnormal_vert:nR,meshnormal_frag:iR,meshphong_vert:rR,meshphong_frag:sR,meshphysical_vert:oR,meshphysical_frag:aR,meshtoon_vert:lR,meshtoon_frag:fR,points_vert:uR,points_frag:cR,shadow_vert:dR,shadow_frag:hR,sprite_vert:pR,sprite_frag:mR},Re={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ar={basic:{uniforms:En([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:En([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:En([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:En([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:En([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new it(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:En([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:En([Re.points,Re.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:En([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:En([Re.common,Re.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:En([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:En([Re.sprite,Re.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:En([Re.common,Re.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:En([Re.lights,Re.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ar.physical={uniforms:En([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};Gc={r:0,b:0,g:0},gR=new Bt,jy=new $e;jy.set(-1,0,0,0,1,0,0,0,1);Bl=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ia(5,5,5),s=new ui({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Xs});s.uniforms.tEquirect.value=t;let o=new Ci(r,s),a=t.minFilter;return t.minFilter===Er&&(t.minFilter=Un),new ra(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Dy=256,MR=3,bR=20,ev=256,tv=16,TR=3,wR=new j,AR=new it,Wc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ra(1,10,null),this._boxMesh=new Ci(new ia(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=wR}=s,l=this._renderer;this._setSize(o);let f=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,c=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(AR));let p=new ra(n,r,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=c,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ny(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ly(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dy,Ay(e))}_fromTexture(e,t){e.mapping===Ys||e.mapping===aa?this._setSize(e.image.length===0?Dy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Iy(e,!1,!1),n=Math.log2(e)-MR;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Iy(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ys||e.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ny()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ly()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ER(),this._integrationMaterial=CR());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/tv);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-TR)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ev*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=RR());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};UR={[kp]:"LINEAR_TONE_MAPPING",[zp]:"REINHARD_TONE_MAPPING",[Vp]:"CINEON_TONE_MAPPING",[Gp]:"ACES_FILMIC_TONE_MAPPING",[Wp]:"AGX_TONE_MAPPING",[Xp]:"NEUTRAL_TONE_MAPPING",[Hp]:"CUSTOM_TONE_MAPPING"};nv=new Jn,iv=new Ar(1,1),rv=new Sl(1),sv=new hl,ov=new Ou,av=new vl,Fy=[],Oy=[],Uy=new Float32Array(16),By=new Float32Array(9),ky=new Float32Array(4);ym=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rP(t.type)}},vm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=TP(t.type)}},Sm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},xm=/(\w+)(\])?(\[|\.)?/g;fa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);wP(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};AP=37297,EP=0;Gy=new $e;DP={[kp]:"Linear",[zp]:"Reinhard",[Vp]:"Cineon",[Gp]:"ACESFilmic",[Wp]:"AgX",[Xp]:"Neutral",[Hp]:"Custom"};Hc=new j;UP=/^[ \t]*#include +<([\w\d./]+)>/gm;kP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;VP={[Al]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};HP={[aa]:"ENVMAP_MODE_REFRACTION"};XP={[Bp]:"ENVMAP_BLENDING_MULTIPLY",[uy]:"ENVMAP_BLENDING_MIX",[cy]:"ENVMAP_BLENDING_ADD"};ZP=0,bm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tm(e),t.set(e,n)),n}},Tm=class{constructor(e){this.id=ZP++,this.code=e,this.usedTimes=0}};nD=0;oD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aD=`uniform sampler2D shadow_pass;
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
}`,lD=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],fD=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],$y=new Bt,Ol=new j,_m=new j;pD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mD=`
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

}`,wm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ml(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ui({vertexShader:pD,fragmentShader:mD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ci(new Ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Am=class extends nr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,f=null,u=null,h=null,d=null,c=null,m=null,_=typeof XRWebGLBinding<"u",p=new wm,g={},v=t.getContextAttributes(),b=null,y=null,T=[],w=[],x=new _t,S=null,R=null,C=new On;C.viewport=new kt;let I=new On;I.viewport=new kt;let L=[C,I],V=new tc,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=T[K];return le===void 0&&(le=new na,T[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=T[K];return le===void 0&&(le=new na,T[K]=le),le.getGripSpace()},this.getHand=function(K){let le=T[K];return le===void 0&&(le=new na,T[K]=le),le.getHandSpace()};function q(K){let le=w.indexOf(K.inputSource);if(le===-1)return;let J=T[le];J!==void 0&&(J.update(K.inputSource,K.frame,f||o),J.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Z);for(let K=0;K<T.length;K++){let le=w[K];le!==null&&(w[K]=null,T[K].disconnect(le))}D=null,G=null,p.reset();for(let K in g)delete g[K];if(e.setRenderTarget(b),c=null,d=null,h=null,r=null,y=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(K){f=K},this.getBaseLayer=function(){return d!==null?d:c},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ne=null,$=null;v.depth&&($=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=v.stencil?Cr:wr,ne=v.stencil?Zs:Hi);let fe={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(fe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new li(d.textureWidth,d.textureHeight,{format:qi,type:di,depthTexture:new Ar(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};c=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),y=new li(c.framebufferWidth,c.framebufferHeight,{format:qi,type:di,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),f=null,o=await r.requestReferenceSpace(a),Le.setContext(r),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(K){for(let le=0;le<K.removed.length;le++){let J=K.removed[le],ne=w.indexOf(J);ne>=0&&(w[ne]=null,T[ne].disconnect(J))}for(let le=0;le<K.added.length;le++){let J=K.added[le],ne=w.indexOf(J);if(ne===-1){for(let fe=0;fe<T.length;fe++)if(fe>=w.length){w.push(J),ne=fe;break}else if(w[fe]===null){w[fe]=J,ne=fe;break}if(ne===-1)break}let $=T[ne];$&&$.connect(J)}}function z(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let le=K.near,J=K.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(J=p.depthFar)),V.near=I.near=C.near=le,V.far=I.far=C.far=J,(D!==V.near||G!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,G=V.far),V.layers.mask=K.layers.mask|6,C.layers.mask=V.layers.mask&-5,I.layers.mask=V.layers.mask&-3;let ne=K.parent,$=V.cameras;z(V,ne);for(let fe=0;fe<$.length;fe++)z($[fe],ne);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),P(K,V,ne)};function P(K,le,J){J===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(J.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Lu*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&c===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(K){return g[K]};let te=null;function ve(K,le){if(u=le.getViewerPose(f||o),m=le,u!==null){let J=u.views;c!==null&&(e.setRenderTargetFramebuffer(y,c.framebuffer),e.setRenderTarget(y));let ne=!1;J.length!==V.cameras.length&&(V.cameras.length=0,ne=!0);for(let de=0;de<J.length;de++){let Ne=J[de],Ae=null;if(c!==null)Ae=c.getViewport(Ne);else{let Ie=h.getViewSubImage(d,Ne);Ae=Ie.viewport,de===0&&(e.setRenderTargetTextures(y,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(y))}let Te=L[de];Te===void 0&&(Te=new On,Te.layers.enable(de),Te.viewport=new kt,L[de]=Te),Te.matrix.fromArray(Ne.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Ne.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),de===0&&(V.matrix.copy(Te.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ne===!0&&V.cameras.push(Te)}let $=r.enabledFeatures;if($&&$.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let de=h.getDepthInformation(J[0]);de&&de.isValid&&de.texture&&p.init(de,r.renderState)}if($&&$.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let de=0;de<J.length;de++){let Ne=J[de].camera;if(Ne){let Ae=g[Ne];Ae||(Ae=new Ml,g[Ne]=Ae);let Te=h.getCameraImage(Ne);Ae.sourceTexture=Te}}}}for(let J=0;J<T.length;J++){let ne=w[J],$=T[J];ne!==null&&$!==void 0&&$.update(ne,le,f||o)}te&&te(K,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}let Le=new Qy;Le.setAnimationLoop(ve),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}},gD=new Bt,lv=new $e;lv.set(-1,0,0,0,1,0,0,0,1);yD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),or=null;Xc=class{constructor(e={}){let{canvas:t=My(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:c=di}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=c,p=new Set([cc,uc,fc]),g=new Set([di,Hi,la,Zs,ac,lc]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,w=null,x=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,L=null,V=null,D=null,G=null;this._outputColorSpace=ai;let q=0,O=0,Z=null,z=-1,P=null,te=new kt,ve=new kt,Le=null,K=new it(0),le=0,J=t.width,ne=t.height,$=1,fe=null,We=null,de=new kt(0,0,J,ne),Ne=new kt(0,0,J,ne),Ae=!1,Te=new Hs,Ie=new ku,Ge=!1,X=!1,Xe=new Bt,mt=new j,Qe=new kt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function tt(){return Z===null?$:1}let F=n;function Ye(A,U){return t.getContext(A,U)}let nt,Ze,pe,ut,Be,ye,E,M,B,ce,re,he,me,H,ie,xe,N,se,ee,Se,_e,Me,ge;try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ae,!1),F===null){let U="webgl2";if(F=Ye(U,A),F===null)throw Ye(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(A){throw t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Je("WebGLRenderer: "+A.message),A}function be(){nt=new DR(F),nt.init(),_e=new hD(F,nt),Ze=new vR(F,nt,e,_e),pe=new cD(F,nt),Ze.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),V=F.createFramebuffer(),D=F.createFramebuffer(),G=F.createFramebuffer(),ut=new NR(F),Be=new $P,ye=new dD(F,nt,pe,Be,Ze,_e,ut),E=new PR(C),M=new O1(F),Me=new _R(F,M),B=new IR(F,M,ut,Me),ce=new OR(F,B,M,Me,ut),se=new FR(F,Ze,ye),ie=new SR(Be),re=new JP(C,E,nt,Ze,Me,ie),he=new xD(C,Be),me=new jP,H=new sD(nt),N=new xR(C,E,pe,ce,m,l),xe=new uD(C,ce,Ze),ge=new _D(F,ut,Ze,pe),ee=new yR(F,nt,ut),Se=new LR(F,nt,ut),ut.programs=re.programs,C.capabilities=Ze,C.extensions=nt,C.properties=Be,C.renderLists=me,C.shadowMap=xe,C.state=pe,C.info=ut}_!==di&&(R=new BR(_,t.width,t.height,a,r,s));let ue=new Am(C,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(A){A!==void 0&&($=A,this.setSize(J,ne,!1))},this.getSize=function(A){return A.set(J,ne)},this.setSize=function(A,U,Q=!0){if(ue.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,ne=U,t.width=Math.floor(A*$),t.height=Math.floor(U*$),Q===!0&&(t.style.width=A+"px",t.style.height=U+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(J*$,ne*$).floor()},this.setDrawingBufferSize=function(A,U,Q){J=A,ne=U,$=Q,t.width=Math.floor(A*Q),t.height=Math.floor(U*Q),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(_===di){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(te)},this.getViewport=function(A){return A.copy(de)},this.setViewport=function(A,U,Q,W){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,U,Q,W),pe.viewport(te.copy(de).multiplyScalar(tt()).round())},this.getScissor=function(A){return A.copy(Ne)},this.setScissor=function(A,U,Q,W){A.isVector4?Ne.set(A.x,A.y,A.z,A.w):Ne.set(A,U,Q,W),pe.scissor(ve.copy(Ne).multiplyScalar(tt()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(A){pe.setScissorTest(Ae=A)},this.setOpaqueSort=function(A){fe=A},this.setTransparentSort=function(A){We=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,Q=!0){let W=0;if(A){let Y=!1;if(Z!==null){let Ce=Z.texture.format;Y=p.has(Ce)}if(Y){let Ce=Z.texture.type,ke=g.has(Ce),Ee=N.getClearColor(),De=N.getClearAlpha(),He=Ee.r,et=Ee.g,dt=Ee.b;ke?(v[0]=He,v[1]=et,v[2]=dt,v[3]=De,F.clearBufferuiv(F.COLOR,0,v)):(b[0]=He,b[1]=et,b[2]=dt,b[3]=De,F.clearBufferiv(F.COLOR,0,b))}else W|=F.COLOR_BUFFER_BIT}U&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),N.dispose(),me.dispose(),H.dispose(),ye.dispose(),Be.dispose(),E.dispose(),ce.dispose(),B.dispose(),Me.dispose(),ge.dispose(),re.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Et),ue.removeEventListener("sessionend",Mt),nn.stop()};function oe(A){A.preventDefault(),sm("WebGLRenderer: Context Lost."),I=!0}function we(){sm("WebGLRenderer: Context Restored."),I=!1;let A=ut.autoReset,U=xe.enabled,Q=xe.autoUpdate,W=xe.needsUpdate,Y=xe.type;be(),ut.autoReset=A,xe.enabled=U,xe.autoUpdate=Q,xe.needsUpdate=W,xe.type=Y}function ae(A){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pe(A){let U=A.target;U.removeEventListener("dispose",Pe),ct(U)}function ct(A){je(A),Be.remove(A)}function je(A){let U=Be.get(A).programs;U!==void 0&&(U.forEach(function(Q){re.releaseProgram(Q)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,Q,W,Y,Ce){U===null&&(U=qe);let ke=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ee=Ti(A,U,Q,W,Y);pe.setMaterial(W,ke);let De=Q.index,He=1;if(W.wireframe===!0){if(De=B.getWireframeAttribute(Q),De===void 0)return;He=2}let et=Q.drawRange,dt=Q.attributes.position,ze=et.start*He,ht=(et.start+et.count)*He;Ce!==null&&(ze=Math.max(ze,Ce.start*He),ht=Math.min(ht,(Ce.start+Ce.count)*He)),De!==null?(ze=Math.max(ze,0),ht=Math.min(ht,De.count)):dt!=null&&(ze=Math.max(ze,0),ht=Math.min(ht,dt.count));let $t=ht-ze;if($t<0||$t===1/0)return;Me.setup(Y,W,Ee,Q,De);let Dt,Rt=ee;if(De!==null&&(Dt=M.get(De),Rt=Se,Rt.setIndex(Dt)),Y.isMesh)W.wireframe===!0?(pe.setLineWidth(W.wireframeLinewidth*tt()),Rt.setMode(F.LINES)):Rt.setMode(F.TRIANGLES);else if(Y.isLine){let bn=W.linewidth;bn===void 0&&(bn=1),pe.setLineWidth(bn*tt()),Y.isLineSegments?Rt.setMode(F.LINES):Y.isLineLoop?Rt.setMode(F.LINE_LOOP):Rt.setMode(F.LINE_STRIP)}else Y.isPoints?Rt.setMode(F.POINTS):Y.isSprite&&Rt.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let bn=Y._multiDrawStarts,Ve=Y._multiDrawCounts,Fn=Y._multiDrawCount,St=De?M.get(De).bytesPerElement:1,Fs=Be.get(W).currentProgram.getUniforms();for(let Tn=0;Tn<Fn;Tn++)Fs.setValue(F,"_gl_DrawID",Tn),Rt.render(bn[Tn]/St,Ve[Tn])}else if(Y.isInstancedMesh)Rt.renderInstances(ze,$t,Y.count);else if(Q.isInstancedBufferGeometry){let bn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ve=Math.min(Q.instanceCount,bn);Rt.renderInstances(ze,$t,Ve)}else Rt.render(ze,$t)};function Nt(A,U,Q,W){L!==null&&A.isNodeMaterial&&L.setObject(W,A),Ge===!0&&ie.setState(A,Q,!1),A.transparent===!0&&A.side===rr&&A.forceSinglePass===!1?(A.side=Bn,A.needsUpdate=!0,ri(A,U,W),A.side=us,A.needsUpdate=!0,ri(A,U,W),A.side=rr):ri(A,U,W)}this.compile=function(A,U,Q=null){Q===null&&(Q=A),L!==null&&L.renderStart(A,U,Q),w=H.get(Q),w.init(U),S.push(w),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),A!==Q&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),X=this.localClippingEnabled,Ge=ie.init(this.clippingPlanes,X),Ge===!0&&ie.setGlobalState(this.clippingPlanes,U),L!==null&&xe.render(w.state.shadowsArray,Q,U);let W=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ce=Y.material;if(Ce)if(Array.isArray(Ce))for(let ke=0;ke<Ce.length;ke++){let Ee=Ce[ke];Nt(Ee,Q,U,Y),W.add(Ee)}else Nt(Ce,Q,U,Y),W.add(Ce)}),w=S.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(A,U,Q=null){let W=this.compile(A,U,Q);return new Promise(Y=>{function Ce(){if(W.forEach(function(ke){let De=Be.get(ke).currentProgram;(De===void 0||De.isReady())&&W.delete(ke)}),W.size===0){Y(A);return}setTimeout(Ce,10)}nt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Kt=null;function Ft(A){Kt&&Kt(A)}function Et(){nn.stop()}function Mt(){nn.start()}let nn=new Qy;nn.setAnimationLoop(Ft),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(A){Kt=A,ue.setAnimationLoop(A),A===null?nn.stop():nn.start()},ue.addEventListener("sessionstart",Et),ue.addEventListener("sessionend",Mt),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,U);let Q=ue.enabled===!0&&ue.isPresenting===!0,W=R!==null&&(Z===null||Q)&&R.begin(C,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(U),U=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,U,Z),w=H.get(A,S.length),w.init(U),w.state.textureUnits=ye.getTextureUnits(),S.push(w),Xe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ie.setFromArrayCamera(U):Te.setFromProjectionMatrix(Xe,Ai,U.reversedDepth),X=this.localClippingEnabled,Ge=ie.init(this.clippingPlanes,X),T=me.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let ke=C.xr.getDepthSensingMesh();ke!==null&&Ct(ke,U,-1/0,C.sortObjects)}Ct(A,U,0,C.sortObjects),T.finish(),L!==null&&L.updateLights(w.state.lightsArray),C.sortObjects===!0&&T.sort(fe,We),at=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,at&&N.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&ie.beginShadows();let Y=w.state.shadowsArray;if(xe.render(Y,A,U),Ge===!0&&ie.endShadows(),(W&&R.hasRenderPass())===!1){let ke=T.opaque,Ee=T.transmissive;if(w.setupLights(),U.isArrayCamera){let De=U.cameras;if(Ee.length>0)for(let He=0,et=De.length;He<et;He++){let dt=De[He];ii(ke,Ee,A,dt)}at&&N.render(A);for(let He=0,et=De.length;He<et;He++){let dt=De[He];Mn(T,A,dt,dt.viewport)}}else Ee.length>0&&ii(ke,Ee,A,U),at&&N.render(A),Mn(T,A,U)}Z!==null&&O===0&&(ye.updateMultisampleRenderTarget(Z),ye.updateRenderTargetMipmap(Z)),W&&R.end(C),A.isScene===!0&&A.onAfterRender(C,A,U),Me.resetDefaultState(),z=-1,P=null,S.pop(),S.length>0?(w=S[S.length-1],ye.setTextureUnits(w.state.textureUnits),Ge===!0&&ie.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,L!==null&&L.renderEnd()};function Ct(A,U,Q,W){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let ke=U.isArrayCamera?Ie:Te;if(!A.frustumCulled||A.intersectsFrustum(ke)){W&&Qe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Xe);let Ee=ce.update(A),De=A.material;De.visible&&T.push(A,Ee,De,Q,Qe.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let ke=U.isArrayCamera?Ie:Te;if(!A.frustumCulled||A.intersectsFrustum(ke)){let Ee=ce.update(A),De=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Qe.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Qe.copy(Ee.boundingSphere.center)),Qe.applyMatrix4(A.matrixWorld).applyMatrix4(Xe)),Array.isArray(De)){let He=Ee.groups;for(let et=0,dt=He.length;et<dt;et++){let ze=He[et],ht=De[ze.materialIndex];ht&&ht.visible&&T.push(A,Ee,ht,Q,Qe.z,ze,U)}}else De.visible&&T.push(A,Ee,De,Q,Qe.z,null,U)}}}let Ce=A.children;for(let ke=0,Ee=Ce.length;ke<Ee;ke++)Ct(Ce[ke],U,Q,W)}function Mn(A,U,Q,W){let{opaque:Y,transmissive:Ce,transparent:ke}=A;w.setupLightsView(Q),Ge===!0&&ie.setGlobalState(C.clippingPlanes,Q),W&&pe.viewport(te.copy(W)),Y.length>0&&Ht(Y,U,Q),Ce.length>0&&Ht(Ce,U,Q),ke.length>0&&Ht(ke,U,Q),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function ii(A,U,Q,W){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let ze=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new li(1,1,{generateMipmaps:!0,type:ze?Xi:di,minFilter:Er,samples:Math.max(4,Ze.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Ce=w.state.transmissionRenderTarget[W.id],ke=W.viewport||te;Ce.setSize(ke.z*C.transmissionResolutionScale,ke.w*C.transmissionResolutionScale);let Ee=C.getRenderTarget(),De=C.getActiveCubeFace(),He=C.getActiveMipmapLevel();C.setRenderTarget(Ce),C.getClearColor(K),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),at&&N.render(Q);let et=C.toneMapping;C.toneMapping=sr;let dt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Ge===!0&&ie.setGlobalState(C.clippingPlanes,W),Ht(A,Q,W),ye.updateMultisampleRenderTarget(Ce),ye.updateRenderTargetMipmap(Ce),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ht=0,$t=U.length;ht<$t;ht++){let Dt=U[ht],{object:Rt,geometry:bn,material:Ve,group:Fn}=Dt;if(Ve.side===rr&&Rt.layers.test(W.layers)){let St=Ve.side;Ve.side=Bn,Ve.needsUpdate=!0,Jt(Rt,Q,W,bn,Ve,Fn),Ve.side=St,Ve.needsUpdate=!0,ze=!0}}ze===!0&&(ye.updateMultisampleRenderTarget(Ce),ye.updateRenderTargetMipmap(Ce))}C.setRenderTarget(Ee,De,He),C.setClearColor(K,le),dt!==void 0&&(W.viewport=dt),C.toneMapping=et}function Ht(A,U,Q){let W=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,Ce=A.length;Y<Ce;Y++){let ke=A[Y],{object:Ee,geometry:De,group:He}=ke,et=ke.material;et.allowOverride===!0&&W!==null&&(et=W),Ee.layers.test(Q.layers)&&Jt(Ee,U,Q,De,et,He)}}function Jt(A,U,Q,W,Y,Ce){L!==null&&Y.isNodeMaterial&&L.setObject(A,Y),A.onBeforeRender(C,U,Q,W,Y,Ce),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(C,U,Q,W,A,Ce),Y.transparent===!0&&Y.side===rr&&Y.forceSinglePass===!1?(Y.side=Bn,Y.needsUpdate=!0,C.renderBufferDirect(Q,U,W,Y,A,Ce),Y.side=us,Y.needsUpdate=!0,C.renderBufferDirect(Q,U,W,Y,A,Ce),Y.side=rr):C.renderBufferDirect(Q,U,W,Y,A,Ce),A.onAfterRender(C,U,Q,W,Y,Ce)}function rn(A){let U=0;for(let Q of A)Q.texture!==null&&U++;return U}function ri(A,U,Q){U.isScene!==!0&&(U=qe);let W=Be.get(A),Y=w.state.lights,Ce=w.state.shadowsArray,ke=Y.state.version,Ee=re.getParameters(A,Y.state,Ce,U,Q,w.state.lightProbeGridArray),De=re.getProgramCacheKey(Ee),He=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let et=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=E.get(A.envMap||W.environment,et),W.envMapRotation=W.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",Pe),He=new Map,W.programs=He,W.programVariants=new Map);let dt=He.get(De);if(dt!==void 0){if(W.currentProgram===dt&&W.lightsStateVersion===ke)return Wt(A,Ee),dt}else Ee.uniforms=re.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Q,Ee),A.onBeforeCompile(Ee,C),dt=re.acquireProgram(Ee,De),He.set(De,dt),W.uniforms=Ee.uniforms;let ze=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=ie.uniform),Wt(A,Ee),W.needsLights=$f(A),W.lightsStateVersion=ke,W.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.sunLights.value=Y.state.sun,ze.sunLightShadows.value=Y.state.sunShadow,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.sunShadowMatrix.value=Y.state.sunShadowMatrix,ze.sunShadowCascade.value=Y.state.sunShadowCascade,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=rn(w.state.lightProbeGridArray),W.currentProgram=dt,W.uniformsList=null,dt}function Bo(A,U,Q,W,Y){let Ce=Be.get(A),ke=Ce.currentProgram.id+","+W+","+Y,Ee=Ce.programVariants.get(ke);return Ee===void 0?(Ee=ri(A,U,Q),Ce.programVariants.set(ke,Ee)):(Ce.currentProgram=Ee,Ce.uniformsList=null,Ce.outputColorSpace=W,Ce.toneMapping=Y),Ee}function sn(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=fa.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Wt(A,U){let Q=Be.get(A);Q.outputColorSpace=U.outputColorSpace,Q.batching=U.batching,Q.batchingColor=U.batchingColor,Q.instancing=U.instancing,Q.instancingColor=U.instancingColor,Q.instancingMorph=U.instancingMorph,Q.skinning=U.skinning,Q.morphTargets=U.morphTargets,Q.morphNormals=U.morphNormals,Q.morphColors=U.morphColors,Q.morphTargetsCount=U.morphTargetsCount,Q.numClippingPlanes=U.numClippingPlanes,Q.numIntersection=U.numClipIntersection,Q.vertexAlphas=U.vertexAlphas,Q.vertexTangents=U.vertexTangents,Q.toneMapping=U.toneMapping}function Ti(A,U,Q,W,Y){U.isScene!==!0&&(U=qe),ye.resetTextureUnits();let Ce=U.fog,ke=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,Ee=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:pt.workingColorSpace,De=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,He=E.get(W.envMap||ke,De),et=W.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,dt=!!Q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ze=!!Q.morphAttributes.position,ht=!!Q.morphAttributes.normal,$t=!!Q.morphAttributes.color,Dt=sr;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Dt=C.toneMapping);let Rt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,bn=Rt!==void 0?Rt.length:0,Ve=Be.get(W),Fn=w.state.lights;if(Ge===!0&&(X===!0||A!==P)){let Ut=A===P&&W.id===z;ie.setState(W,A,Ut)}let St=!1,Fs=!1;W.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Fn.state.version||Y.isBatchedMesh&&Ve.batching===!1||!Y.isBatchedMesh&&Ve.batching===!0||Y.isBatchedMesh&&Ve.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ve.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ve.instancing===!1||!Y.isInstancedMesh&&Ve.instancing===!0||Y.isSkinnedMesh&&Ve.skinning===!1||!Y.isSkinnedMesh&&Ve.skinning===!0||Y.isInstancedMesh&&Ve.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ve.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ve.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ve.instancingMorph===!1&&Y.morphTexture!==null||Ve.envMap!==He||W.fog===!0&&Ve.fog!==Ce||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ie.numPlanes||Ve.numIntersection!==ie.numIntersection)||Ve.vertexAlphas!==et||Ve.vertexTangents!==dt||Ve.morphTargets!==ze||Ve.morphNormals!==ht||Ve.morphColors!==$t||Ve.morphTargetsCount!==bn||Ve.numLightProbeGrids!==rn(w.state.lightProbeGridArray)?St=!0:(Ve.outputColorSpace!==Ee||Ve.toneMapping!==Dt)&&(Fs=!0):(St=!0,Ve.__version=W.version);let Tn=Ve.currentProgram;(St===!0||Fs===!0)&&(Tn=Fs===!0?Bo(W,U,Y,Ee,Dt):ri(W,U,Y),L&&W.isNodeMaterial&&L.onUpdateProgram(W,Tn,Ve));let Qf=!1,$r=!1,Os=!1,yt=Tn.getUniforms(),mn=Ve.uniforms;if(pe.useProgram(Tn.program)&&(Qf=!0,$r=!0,Os=!0),W.id!==z&&(z=W.id,$r=!0),Qf||P!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),yt.setValue(F,"projectionMatrix",A.projectionMatrix),yt.setValue(F,"viewMatrix",A.matrixWorldInverse);let un=yt.map.cameraPosition;un!==void 0&&un.setValue(F,mt.setFromMatrixPosition(A.matrixWorld)),Ze.logarithmicDepthBuffer&&yt.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&yt.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),P!==A&&(P=A,$r=!0,Os=!0)}if(Ve.needsLights&&(Fn.state.sunShadowMap.length>0&&yt.setValue(F,"sunShadowMap",Fn.state.sunShadowMap,ye),Fn.state.directionalShadowMap.length>0&&yt.setValue(F,"directionalShadowMap",Fn.state.directionalShadowMap,ye),Fn.state.spotShadowMap.length>0&&yt.setValue(F,"spotShadowMap",Fn.state.spotShadowMap,ye),Fn.state.pointShadowMap.length>0&&yt.setValue(F,"pointShadowMap",Fn.state.pointShadowMap,ye)),Y.isSkinnedMesh){yt.setOptional(F,Y,"bindMatrix"),yt.setOptional(F,Y,"bindMatrixInverse");let Ut=Y.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),yt.setValue(F,"boneTexture",Ut.boneTexture,ye))}Y.isBatchedMesh&&(yt.setOptional(F,Y,"batchingTexture"),yt.setValue(F,"batchingTexture",Y._matricesTexture,ye),yt.setOptional(F,Y,"batchingIdTexture"),yt.setValue(F,"batchingIdTexture",Y._indirectTexture,ye),yt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&yt.setValue(F,"batchingColorTexture",Y._colorsTexture,ye));let Ui=Q.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&se.update(Y,Q,Tn),($r||Ve.receiveShadow!==Y.receiveShadow)&&(Ve.receiveShadow=Y.receiveShadow,yt.setValue(F,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(mn.envMapIntensity.value=U.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=vD()),$r){if(yt.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ve.needsLights&&nl(mn,Os),Ce&&W.fog===!0&&he.refreshFogUniforms(mn,Ce),he.refreshMaterialUniforms(mn,W,$,ne,w.state.transmissionRenderTarget[A.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Ut=y,un=0;for(let _r of w.state.lightProbeGridArray)_r.texture!==null&&(Ut.textures[un]=_r.texture,Ut.min[un]=_r.boundingBox.min,Ut.max[un]=_r.boundingBox.max,Ut.resolution[un]=_r.resolution,un++);for(let _r in Ut)Ut[_r].length=un;mn.probesSH.value=Ut.textures,mn.probesMin.value=Ut.min,mn.probesMax.value=Ut.max,mn.probesResolution.value=Ut.resolution}fa.upload(F,sn(Ve),mn,ye)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(fa.upload(F,sn(Ve),mn,ye),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&yt.setValue(F,"center",Y.center),yt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),yt.setValue(F,"normalMatrix",Y.normalMatrix),yt.setValue(F,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Ut=W.uniformsGroups;for(let un=0,_r=Ut.length;un<_r;un++){let y_=Ut[un];ge.update(y_,Tn),ge.bind(y_,Tn)}}return Tn}function nl(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function $f(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,U,Q){let W=Be.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Be.get(A.texture).__webglTexture=U,Be.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let Q=Be.get(A);Q.__webglFramebuffer=U,Q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,Q=0){Z=A,q=U,O=Q;let W=null,Y=!1,Ce=!1;if(A){let Ee=Be.get(A);if(Ee.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(F.FRAMEBUFFER,Ee.__webglFramebuffer),te.copy(A.viewport),ve.copy(A.scissor),Le=A.scissorTest,pe.viewport(te),pe.scissor(ve),pe.setScissorTest(Le),z=-1;return}else if(Ee.__webglFramebuffer===void 0)ye.setupRenderTarget(A);else if(Ee.__hasExternalTextures)ye.rebindTextures(A,Be.get(A.texture).__webglTexture,Be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let et=A.depthTexture;if(Ee.__boundDepthTexture!==et){if(et!==null&&Be.has(et)&&(A.width!==et.image.width||A.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(A)}}let De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ce=!0);let He=Be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[U])?W=He[U][Q]:W=He[U],Y=!0):A.samples>0&&ye.useMultisampledRTT(A)===!1?W=Be.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?W=He[Q]:W=He,te.copy(A.viewport),ve.copy(A.scissor),Le=A.scissorTest}else te.copy(de).multiplyScalar($).floor(),ve.copy(Ne).multiplyScalar($).floor(),Le=Ae;if(Q!==0&&(W=V),pe.bindFramebuffer(F.FRAMEBUFFER,W)&&pe.drawBuffers(A,W),pe.viewport(te),pe.scissor(ve),pe.setScissorTest(Le),Y){let Ee=Be.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,Q)}else if(Ce){let Ee=U;for(let De=0;De<A.textures.length;De++){let He=Be.get(A.textures[De]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+De,He.__webglTexture,Q,Ee)}}else if(A!==null&&Q!==0){let Ee=Be.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,Q)}z=-1};function Jr(A){let U=Be.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Ze.textureFormatReadable(A.format),U.__typeReadable=Ze.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,Q,W,Y,Ce,ke,Ee=0){if(!(A&&A.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke],Array.isArray(De)&&(De=De[0])),De){pe.bindFramebuffer(F.FRAMEBUFFER,De);try{let He=A.textures[Ee],et=He.format,dt=He.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee);let ze=Jr(He);if(ze.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-W&&Q>=0&&Q<=A.height-Y&&F.readPixels(U,Q,W,Y,_e.convert(et),_e.convert(dt),Ce)}finally{let He=Z!==null?Be.get(Z).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,U,Q,W,Y,Ce,ke,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke],Array.isArray(De)&&(De=De[0])),De)if(U>=0&&U<=A.width-W&&Q>=0&&Q<=A.height-Y){pe.bindFramebuffer(F.FRAMEBUFFER,De);let He=A.textures[Ee],et=He.format,dt=He.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee);let ze=Jr(He);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.bufferData(F.PIXEL_PACK_BUFFER,Ce.byteLength,F.STREAM_READ),F.readPixels(U,Q,W,Y,_e.convert(et),_e.convert(dt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let $t=Z!==null?Be.get(Z).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,$t);let Dt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ty(F,Dt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ce),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ht),F.deleteSync(Dt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,Q=0){let W=Math.pow(2,-Q),Y=Math.floor(A.image.width*W),Ce=Math.floor(A.image.height*W),ke=U!==null?U.x:0,Ee=U!==null?U.y:0;ye.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,ke,Ee,Y,Ce),pe.unbindTexture()},this.copyTextureToTexture=function(A,U,Q=null,W=null,Y=0,Ce=0){let ke,Ee,De,He,et,dt,ze,ht,$t,Dt=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if(Q!==null)ke=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,De=Q.isBox3?Q.max.z-Q.min.z:1,He=Q.min.x,et=Q.min.y,dt=Q.isBox3?Q.min.z:0;else{let yt=Math.pow(2,-Y);ke=Math.floor(Dt.width*yt),Ee=Math.floor(Dt.height*yt),A.isDataArrayTexture?De=Dt.depth:A.isData3DTexture?De=Math.floor(Dt.depth*yt):De=1,He=0,et=0,dt=0}W!==null?(ze=W.x,ht=W.y,$t=W.z):(ze=0,ht=0,$t=0);let Rt=_e.convert(U.format),bn=_e.convert(U.type),Ve;U.isData3DTexture?(ye.setTexture3D(U,0),Ve=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ye.setTexture2DArray(U,0),Ve=F.TEXTURE_2D_ARRAY):(ye.setTexture2D(U,0),Ve=F.TEXTURE_2D),pe.activeTexture(F.TEXTURE0),pe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),pe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pe.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Fn=pe.getParameter(F.UNPACK_ROW_LENGTH),St=pe.getParameter(F.UNPACK_IMAGE_HEIGHT),Fs=pe.getParameter(F.UNPACK_SKIP_PIXELS),Tn=pe.getParameter(F.UNPACK_SKIP_ROWS),Qf=pe.getParameter(F.UNPACK_SKIP_IMAGES);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Dt.width),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Dt.height),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,He),pe.pixelStorei(F.UNPACK_SKIP_ROWS,et),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,dt);let $r=A.isDataArrayTexture||A.isData3DTexture,Os=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let yt=Be.get(A),mn=Be.get(U),Ui=Be.get(yt.__renderTarget),Ut=Be.get(mn.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ui.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let un=0;un<De;un++)$r&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(A).__webglTexture,Y,dt+un),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(U).__webglTexture,Ce,$t+un)),F.blitFramebuffer(He,et,He+ke,et+Ee,ze,ht,ze+ke,ht+Ee,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Be.has(A)){let yt=Be.get(A),mn=Be.get(U);pe.bindFramebuffer(F.READ_FRAMEBUFFER,D),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let Ui=0;Ui<De;Ui++)$r?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,yt.__webglTexture,Y,dt+Ui):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yt.__webglTexture,Y),Os?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mn.__webglTexture,Ce,$t+Ui):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mn.__webglTexture,Ce),Y!==0?F.blitFramebuffer(He,et,He+ke,et+Ee,ze,ht,ze+ke,ht+Ee,F.COLOR_BUFFER_BIT,F.NEAREST):Os?F.copyTexSubImage3D(Ve,Ce,ze,ht,$t+Ui,He,et,ke,Ee):F.copyTexSubImage2D(Ve,Ce,ze,ht,He,et,ke,Ee);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Os?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ve,Ce,ze,ht,$t,ke,Ee,De,Rt,bn,Dt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Ve,Ce,ze,ht,$t,ke,Ee,De,Rt,Dt.data):F.texSubImage3D(Ve,Ce,ze,ht,$t,ke,Ee,De,Rt,bn,Dt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ce,ze,ht,ke,Ee,Rt,bn,Dt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ce,ze,ht,Dt.width,Dt.height,Rt,Dt.data):F.texSubImage2D(F.TEXTURE_2D,Ce,ze,ht,ke,Ee,Rt,bn,Dt);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Fn),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,St),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Fs),pe.pixelStorei(F.UNPACK_SKIP_ROWS,Tn),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,Qf),Ce===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Ve),pe.unbindTexture()},this.initRenderTarget=function(A){Be.get(A).__webglFramebuffer===void 0&&ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ye.setTextureCube(A,0):A.isData3DTexture?ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ye.setTexture2DArray(A,0):ye.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){q=0,O=0,Z=null,pe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}});function Pr(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function _v(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}var ei,Xl,Gm,gn,Ot,Pi,At,Nm,SD,MD,yv,bD,TD,ln,Xt,Ir,sd,ur,jn,Hm,Zc,vv,Rn,wD,AD,uv,Wm,js,Em,Xm,ED,CD,Vt,lr,Fm,qm,pi,Qc,Sv,Mv,od,ql,bv,Yl,RD,Kc,PD,Ym,hs,Om,Tv,$n,Cm,cv,Jc,Zm,Km,ps,Jm,kn,qt,zt,eo,DD,jc,$m,wv,Av,Ev,mi,ID,da,dv,ed,Gl,LD,Cv,ad,ms,Js,ND,Um,FD,hv,ha,td,ld,fd,Rv,fr,Pv,Dv,OD,nd,UD,BD,pa,pv,kD,Ri,Hl,gs,$l,xn,zD,Bm,Iv,VD,Di,km,Lv,Nv,zm,Fv,Ov,GD,HD,WD,Uv,XD,qD,ga,Bv,YD,mv,hi,zl,ca,kv,zv,Pt,Vl,Rm,Vv,Gv,gv,Dr,ZD,Qm,Zl,Qn,ma,xt,KD,JD,$D,QD,jD,eI,$s,to,Hv,Pm,Dm,jm,Kl,Cn,tI,eg,nI,tg,ds,Vm,ng,iI,rI,sI,Wl,id,Wv,Zt,ig,Xv,oI,aI,ud,qv,lI,rg,sg,fI,uI,cI,og,zn,Qs,$c,dI,xv,hI,Im,Jl,Yv,pI,rd,mI,gI,Lm,Pn,xI,_I,yI,vI,SI,MI,bI,TI,wI,AI,EI,CI,RI,PI,DI,II,LI,NI,ag=k(()=>{ei={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Xl={duration:.5,overwrite:!1,delay:0},Pi=1e8,At=1/Pi,Nm=Math.PI*2,SD=Nm/4,MD=0,yv=Math.sqrt,bD=Math.cos,TD=Math.sin,ln=function(e){return typeof e=="string"},Xt=function(e){return typeof e=="function"},Ir=function(e){return typeof e=="number"},sd=function(e){return typeof e>"u"},ur=function(e){return typeof e=="object"},jn=function(e){return e!==!1},Hm=function(){return typeof window<"u"},Zc=function(e){return Xt(e)||ln(e)},vv=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Rn=Array.isArray,wD=/random\([^)]+\)/g,AD=/,\s*/g,uv=/(?:-?\.?\d|\.)+/gi,Wm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,js=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Em=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Xm=/[+-]=-?[.\d]+/,ED=/[^,'"\[\]\s]+/gi,CD=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,pi={},Qc={},Mv=function(e){return(Qc=da(e,pi))&&Pn},od=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ql=function(e,t){return!t&&console.warn(e)},bv=function(e,t){return e&&(pi[e]=t)&&Qc&&(Qc[e]=t)||pi},Yl=function(){return 0},RD={suppressEvents:!0,isStart:!0,kill:!1},Kc={suppressEvents:!0,kill:!1},PD={suppressEvents:!0},Ym={},hs=[],Om={},$n={},Cm={},cv=30,Jc=[],Zm="",Km=function(e){var t=e[0],n,r;if(ur(t)||Xt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Jc.length;r--&&!Jc[r].targetTest(t););n=Jc[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new jm(e[r],n)))||e.splice(r,1);return e},ps=function(e){return e._gsap||Km(Di(e))[0]._gsap},Jm=function(e,t,n){return(n=e[t])&&Xt(n)?e[t]():sd(n)&&e.getAttribute&&e.getAttribute(t)||n},kn=function(e,t){return(e=e.split(",")).forEach(t)||e},qt=function(e){return Math.round(e*1e5)/1e5||0},zt=function(e){return Math.round(e*1e7)/1e7||0},eo=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},DD=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},jc=function(){var e=hs.length,t=hs.slice(0),n,r;for(Om={},hs.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},$m=function(e){return!!(e._initted||e._startAt||e.add)},wv=function(e,t,n,r){hs.length&&!gn&&jc(),e.render(t,n,r||!!(gn&&t<0&&$m(e))),hs.length&&!gn&&jc()},Av=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(ED).length<2?t:ln(e)?e.trim():e},Ev=function(e){return e},mi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},ID=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},da=function(e,t){for(var n in t)e[n]=t[n];return e},dv=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ur(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},ed=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Gl=function(e){var t=e.parent||Vt,n=e.keyframes?ID(Rn(e.keyframes)):mi;if(jn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},LD=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Cv=function(e,t,n,r,s){n===void 0&&(n="_first"),r===void 0&&(r="_last");var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},ad=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},ms=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Js=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},ND=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Um=function(e,t,n,r){return e._startAt&&(gn?e._startAt.revert(Kc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},FD=function i(e){return!e||e._ts&&i(e.parent)},hv=function(e){return e._repeat?ha(e._tTime,e=e.duration()+e._rDelay)*e:0},ha=function(e,t){var n=Math.floor(e=zt(e/t));return e&&n===e?n-1:n},td=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ld=function(e){return e._end=zt(e._start+(e._tDur/Math.abs(e._ts||e._rts||At)||0))},fd=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=zt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ld(e),n._dirty||Js(n,e)),e},Rv=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=td(e.rawTime(),t),(!t._dur||$l(0,t.totalDuration(),n)-t._tTime>At)&&t.render(n,!0)),Js(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-At}},fr=function(e,t,n,r){return t.parent&&ms(t),t._start=zt((Ir(n)?n:!n&&nd(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Vt?Ri(e,n,t):e._time)+t._delay),t._end=zt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Cv(e,t,"_first","_last",e._sort?"_start":0),nd(t)||(e._recent=t),r||Rv(e,t),e._ts<0&&fd(e,e._tTime),e},Pv=function(e,t){return(pi.ScrollTrigger||od("scrollTrigger",t))&&pi.ScrollTrigger.create(t,e)},Dv=function(e,t,n,r,s){if(ng(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!gn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Tv!==Qn.frame)return hs.push(e),e._lazy=[s,r],1},OD=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},nd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},UD=function(e,t,n,r){var s=e.ratio,o=t<0||!t&&(!e._start&&OD(e)&&!(!e._initted&&nd(e))||(e._ts<0||e._dp._ts<0)&&!nd(e))?0:1,a=e._rDelay,l=0,f,u,h;if(a&&e._repeat&&(l=$l(0,e._tDur,t),u=ha(l,a),e._yoyo&&u&1&&(o=1-o),u!==ha(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||gn||r||e._zTime===At||!t&&e._zTime){if(!e._initted&&Dv(e,t,r,n,l))return;for(h=e._zTime,e._zTime=t||(n?At:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,f=e._pt;f;)f.r(o,f.d),f=f._next;t<0&&Um(e,t,n,!0),e._onUpdate&&!n&&hi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&hi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ms(e,1),!n&&!gn&&(hi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},BD=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},pa=function(e,t,n,r){var s=e._repeat,o=zt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:zt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&fd(e,e._tTime=e._tDur*a),e.parent&&ld(e),n||Js(e.parent,e),e},pv=function(e){return e instanceof Cn?Js(e):pa(e,e._dur)},kD={_start:0,endTime:Yl,totalDuration:Yl},Ri=function i(e,t,n){var r=e.labels,s=e._recent||kD,o=e.duration()>=Pi?s.endTime(!1):e._dur,a,l,f;return ln(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),f=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(f?(a<0?s:n).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),f&&n&&(l=l/100*(Rn(n)?n[0]:n).totalDuration()),a>1?i(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Hl=function(e,t,n){var r=Ir(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=jn(l.vars.inherit)&&l.parent;o.immediateRender=jn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Zt(t[0],o,t[s+1])},gs=function(e,t){return e||e===0?t(e):t},$l=function(e,t,n){return n<e?e:n>t?t:n},xn=function(e,t){return!ln(e)||!(t=CD.exec(e))?"":t[1]},zD=function(e,t,n){return gs(n,function(r){return $l(e,t,r)})},Bm=[].slice,Iv=function(e,t){return e&&ur(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ur(e[0]))&&!e.nodeType&&e!==lr},VD=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return ln(r)&&!t||Iv(r,1)?(s=n).push.apply(s,Di(r)):n.push(r)})||n},Di=function(e,t,n){return Ot&&!t&&Ot.selector?Ot.selector(e):ln(e)&&!n&&(Fm||!ma())?Bm.call((t||qm).querySelectorAll(e),0):Rn(e)?VD(e,n):Iv(e)?Bm.call(e,0):e?[e]:[]},km=function(e){return e=Di(e)[0]||ql("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Di(t,n.querySelectorAll?n:n===e?ql("Invalid scope")||qm.createElement("div"):e)}},Lv=function(e){return e.sort(function(){return .5-Math.random()})},Nv=function(e){if(Xt(e))return e;var t=ur(e)?e:{each:e},n=$s(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,f=t.axis,u=r,h=r;return ln(r)?u=h={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],h=r[1]),function(d,c,m){var _=(m||t).length,p=o[_],g,v,b,y,T,w,x,S,R;if(!p){if(R=t.grid==="auto"?0:(t.grid||[1,Pi])[1],!R){for(x=-Pi;x<(x=m[R++].getBoundingClientRect().left)&&R<_;);R<_&&R--}for(p=o[_]=[],g=l?Math.min(R,_)*u-.5:r%R,v=R===Pi?0:l?_*h/R-.5:r/R|0,x=0,S=Pi,w=0;w<_;w++)b=w%R-g,y=v-(w/R|0),p[w]=T=f?Math.abs(f==="y"?y:b):yv(b*b+y*y),T>x&&(x=T),T<S&&(S=T);r==="random"&&Lv(p),p.max=x-S,p.min=S,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(R>_?_-1:f?f==="y"?_/R:R:Math.max(R,_/R))||0)*(r==="edges"?-1:1),p.b=_<0?s-_:s,p.u=xn(t.amount||t.each)||0,n=n&&_<0?eI(n):n}return _=(p[d]-p.min)/p.max||0,zt(p.b+(n?n(_):_)*p.v)+p.u}},zm=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=zt(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Ir(n)?0:xn(n))}},Fv=function(e,t){var n=Rn(e),r,s;return!n&&ur(e)&&(r=n=e.radius||Pi,e.values?(e=Di(e.values),(s=!Ir(e[0]))&&(r*=r)):e=zm(e.increment)),gs(t,n?Xt(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),f=Pi,u=0,h=e.length,d,c;h--;)s?(d=e[h].x-a,c=e[h].y-l,d=d*d+c*c):d=Math.abs(e[h]-a),d<f&&(f=d,u=h);return u=!r||f<=r?e[u]:o,s||u===o||Ir(o)?u:u+xn(o)}:zm(e))},Ov=function(e,t,n,r){return gs(Rn(e)?!t:n===!0?!!(n=0):!r,function(){return Rn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},GD=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,o){return o(s)},r)}},HD=function(e,t){return function(n){return e(parseFloat(n))+(t||xn(n))}},WD=function(e,t,n){return Bv(e,t,0,1,n)},Uv=function(e,t,n){return gs(n,function(r){return e[~~t(r)]})},XD=function i(e,t,n){var r=t-e;return Rn(e)?Uv(e,i(0,e.length),t):gs(n,function(s){return(r+(s-e)%r)%r+e})},qD=function i(e,t,n){var r=t-e,s=r*2;return Rn(e)?Uv(e,i(0,e.length-1),t):gs(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},ga=function(e){return e.replace(wD,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(AD);return Ov(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},Bv=function(e,t,n,r,s){var o=t-e,a=r-n;return gs(s,function(l){return n+((l-e)/o*a||0)})},YD=function i(e,t,n,r){var s=isNaN(e+t)?0:function(c){return(1-c)*e+c*t};if(!s){var o=ln(e),a={},l,f,u,h,d;if(n===!0&&(r=1)&&(n=null),o)e={p:e},t={p:t};else if(Rn(e)&&!Rn(t)){for(u=[],h=e.length,d=h-2,f=1;f<h;f++)u.push(i(e[f-1],e[f]));h--,s=function(m){m*=h;var _=Math.min(d,~~m);return u[_](m-_)},n=t}else r||(e=da(Rn(e)?[]:{},e));if(!u){for(l in t)eg.call(a,e,l,"get",t[l]);s=function(m){return sg(m,a)||(o?e.p:e)}}}return gs(n,s)},mv=function(e,t,n){var r=e.labels,s=Pi,o,a,l;for(o in r)a=r[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},hi=function(e,t,n){var r=e.vars,s=r[t],o=Ot,a=e._ctx,l,f,u;if(s)return l=r[t+"Params"],f=r.callbackScope||e,n&&hs.length&&jc(),a&&(Ot=a),u=l?s.apply(f,l):s.call(f),Ot=o,u},zl=function(e){return ms(e),e.scrollTrigger&&e.scrollTrigger.kill(!!gn),e.progress()<1&&hi(e,"onInterrupt"),e},kv=[],zv=function(e){if(e)if(e=!e.name&&e.default||e,Hm()||e.headless){var t=e.name,n=Xt(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Yl,render:sg,add:eg,kill:uI,modifier:fI,rawVars:0},o={targetTest:0,get:0,getSetter:ud,aliases:{},register:0};if(ma(),e!==r){if($n[t])return;mi(r,mi(ed(e,s),o)),da(r.prototype,da(s,ed(e,o))),$n[r.prop=t]=r,e.targetTest&&(Jc.push(r),Ym[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}bv(t,r),e.register&&e.register(Pn,r,zn)}else kv.push(e)},Pt=255,Vl={aqua:[0,Pt,Pt],lime:[0,Pt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Pt],navy:[0,0,128],white:[Pt,Pt,Pt],olive:[128,128,0],yellow:[Pt,Pt,0],orange:[Pt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Pt,0,0],pink:[Pt,192,203],cyan:[0,Pt,Pt],transparent:[Pt,Pt,Pt,0]},Rm=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Pt+.5|0},Vv=function(e,t,n){var r=e?Ir(e)?[e>>16,e>>8&Pt,e&Pt]:0:Vl.black,s,o,a,l,f,u,h,d,c,m;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Vl[e])r=Vl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Pt,r&Pt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Pt,e&Pt]}else if(e.substr(0,3)==="hsl"){if(r=m=e.match(uv),!t)l=+r[0]%360/360,f=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(f+1):u+f-u*f,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=Rm(l+1/3,s,o),r[1]=Rm(l,s,o),r[2]=Rm(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(Wm),n&&r.length<4&&(r[3]=1),r}else r=e.match(uv)||Vl.transparent;r=r.map(Number)}return t&&!m&&(s=r[0]/Pt,o=r[1]/Pt,a=r[2]/Pt,h=Math.max(s,o,a),d=Math.min(s,o,a),u=(h+d)/2,h===d?l=f=0:(c=h-d,f=u>.5?c/(2-h-d):c/(h+d),l=h===s?(o-a)/c+(o<a?6:0):h===o?(a-s)/c+2:(s-o)/c+4,l*=60),r[0]=~~(l+.5),r[1]=~~(f*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},Gv=function(e){var t=[],n=[],r=-1;return e.split(Dr).forEach(function(s){var o=s.match(js)||[];t.push.apply(t,o),n.push(r+=o.length+1)}),t.c=n,t},gv=function(e,t,n){var r="",s=(e+r).match(Dr),o=t?"hsla(":"rgba(",a=0,l,f,u,h;if(!s)return e;if(s=s.map(function(d){return(d=Vv(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=Gv(e),l=n.c,l.join(r)!==u.c.join(r)))for(f=e.replace(Dr,"1").split(js),h=f.length-1;a<h;a++)r+=f[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!f)for(f=e.split(Dr),h=f.length-1;a<h;a++)r+=f[a]+s[a];return r+f[h]},Dr=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Vl)i+="|"+e+"\\b";return new RegExp(i+")","gi")})(),ZD=/hsl[a]?\(/,Qm=function(e){var t=e.join(" "),n;if(Dr.lastIndex=0,Dr.test(t))return n=ZD.test(t),e[1]=gv(e[1],n),e[0]=gv(e[0],n,Gv(e[1])),!0},Qn=(function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,f,u,h,d,c,m=function _(p){var g=i()-r,v=p===!0,b,y,T,w;if((g>e||g<0)&&(n+=g-t),r+=g,T=r-n,b=T-o,(b>0||v)&&(w=++h.frame,d=T-h.time*1e3,h.time=T=T/1e3,o+=b+(b>=s?0:s-b),y=1),v||(l=f(_)),y)for(c=0;c<a.length;c++)a[c](T,d,w,p)};return h={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){Sv&&(!Fm&&Hm()&&(lr=Fm=window,qm=lr.document||{},pi.gsap=Pn,(lr.gsapVersions||(lr.gsapVersions=[])).push(Pn.version),Mv(Qc||lr.GreenSockGlobals||!lr.gsap&&lr||{}),kv.forEach(zv)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),f=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},Zl=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Zl=0,f=Yl},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){s=1e3/(p||240),o=h.time*1e3+s},add:function(p,g,v){var b=g?function(y,T,w,x){p(y,T,w,x),h.remove(b)}:p;return h.remove(p),a[v?"unshift":"push"](b),ma(),b},remove:function(p,g){~(g=a.indexOf(p))&&a.splice(g,1)&&c>=g&&c--},_listeners:a},h})(),ma=function(){return!Zl&&Qn.wake()},xt={},KD=/^[\d.\-M][\d.\-,\s]/,JD=/["']/g,$D=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,f;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,f=l.substr(0,a),t[r]=isNaN(f)?f.replace(JD,"").trim():+f,r=l.substr(a+1).trim();return t},QD=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},jD=function(e){var t=(e+"").split("("),n=xt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[$D(t[1])]:QD(e).split(",").map(Av)):xt._CE&&KD.test(e)?xt._CE("",e):n},eI=function(e){return function(t){return 1-e(1-t)}},$s=function(e,t){return e&&(Xt(e)?e:xt[e]||jD(e))||t},to=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},o;return kn(e,function(a){xt[a]=pi[a]=s,xt[o=a.toLowerCase()]=n;for(var l in s)xt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=xt[a+"."+l]=s[l]}),s},Hv=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Pm=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Nm*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*TD((u-o)*s)+1},l=e==="out"?a:e==="in"?function(f){return 1-a(1-f)}:Hv(a);return s=Nm/s,l.config=function(f,u){return i(e,f,u)},l},Dm=function i(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Hv(n);return r.config=function(s){return i(e,s)},r};kn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;to(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});xt.Linear.easeNone=xt.none=xt.Linear.easeIn;to("Elastic",Pm("in"),Pm("out"),Pm());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(a){return a<t?i*a*a:a<n?i*Math.pow(a-1.5/e,2)+.75:a<r?i*(a-=2.25/e)*a+.9375:i*Math.pow(a-2.625/e,2)+.984375};to("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);to("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});to("Circ",function(i){return-(yv(1-i*i)-1)});to("Sine",function(i){return i===1?1:-bD(i*SD)+1});to("Back",Dm("in"),Dm("out"),Dm());xt.SteppedEase=xt.steps=pi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,o=1-At;return function(a){return((r*$l(0,o,a)|0)+s)*n}}};Xl.ease=xt["quad.out"];kn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Zm+=i+","+i+"Params,"});jm=function(e,t){this.id=MD++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Jm,this.set=t?t.getSetter:ud},Kl=(function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,pa(this,+t.duration,1,1),this.data=t.data,Ot&&(this._ctx=Ot,Ot.data.push(this)),Zl||Qn.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,pa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(ma(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(fd(this,n),!s._dp||s.parent||Rv(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&fr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===At||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),wv(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+hv(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+hv(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?ha(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-At?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?td(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-At?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime($l(-Math.abs(this._delay),a,s),r!==!1),ld(this),ND(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ma(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==At,o;if(s)for(this._tTime-=At,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+At){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(n){if(arguments.length){this._start=zt(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&fr(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(jn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?td(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=PD);var r=gn;return gn=n,$m(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),gn=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,pv(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,pv(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(Ri(this,n),jn(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,jn(r)),this._dur||(this._zTime=-At),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-At:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-At,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-At)},e.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},e.then=function(n){var r=this,s=r._prom;return new Promise(function(o){var a=Xt(n)?n:Ev,l=function(){var u=r.then;r.then=null,s&&s(),Xt(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){zl(this)},i})();mi(Kl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-At,_prom:0,_ps:!1,_rts:1});Cn=(function(i){_v(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=jn(n.sortChildren),Vt&&fr(n.parent||Vt,Pr(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Pv(Pr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return Hl(0,arguments,this),this},t.from=function(r,s,o){return Hl(1,arguments,this),this},t.fromTo=function(r,s,o,a){return Hl(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,Gl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Zt(r,s,Ri(this,o),1),this},t.call=function(r,s,o){return fr(this,Zt.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,f,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=f,o.onCompleteParams=u,o.parent=this,new Zt(r,o,Ri(this,l)),this},t.staggerFrom=function(r,s,o,a,l,f,u){return o.runBackwards=1,Gl(o).immediateRender=jn(o.immediateRender),this.staggerTo(r,s,o,a,l,f,u)},t.staggerFromTo=function(r,s,o,a,l,f,u,h){return a.startAt=o,Gl(a).immediateRender=jn(a.immediateRender),this.staggerTo(r,s,a,l,f,u,h)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,f=this._dur,u=r<=0?0:zt(r),h=this._zTime<0!=r<0&&(this._initted||!f),d,c,m,_,p,g,v,b,y,T,w,x;if(this!==Vt&&u>l&&r>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&f&&(u+=this._time-a,r+=this._time-a),d=u,y=this._start,b=this._ts,g=!b,h&&(f||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(w=this._yoyo,p=f+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(p*100+r,s,o);if(d=zt(u%p),u===l?(_=this._repeat,d=f):(T=zt(u/p),_=~~T,_&&_===T&&(d=f,_--),d>f&&(d=f)),T=ha(this._tTime,p),!a&&this._tTime&&T!==_&&this._tTime-T*p-this._dur<=0&&(T=_),w&&_&1&&(d=f-d,x=1),_!==T&&!this._lock){var S=w&&T&1,R=S===(w&&_&1);if(_<T&&(S=!S),a=S?0:u%f?f:u,this._lock=1,this.render(a||(x?0:zt(_*p)),s,!f)._lock=0,this._tTime=u,!s&&this.parent&&hi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,T=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(f=this._dur,l=this._tDur,R&&(this._lock=2,a=S?f:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=BD(this,zt(a),zt(d)),v&&(u-=d-(d=v._start))),this._tTime=u,this._time=d,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&f&&!s&&!T&&(hi(this,"onStart"),this._tTime!==u))return this;if(d>=a&&r>=0)for(c=this._first;c;){if(m=c._next,(c._act||d>=c._start)&&c._ts&&v!==c){if(c.parent!==this)return this.render(r,s,o);if(c.render(c._ts>0?(d-c._start)*c._ts:(c._dirty?c.totalDuration():c._tDur)+(d-c._start)*c._ts,s,o),d!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=-At);break}}c=m}else{c=this._last;for(var C=r<0?r:d;c;){if(m=c._prev,(c._act||C<=c._end)&&c._ts&&v!==c){if(c.parent!==this)return this.render(r,s,o);if(c.render(c._ts>0?(C-c._start)*c._ts:(c._dirty?c.totalDuration():c._tDur)+(C-c._start)*c._ts,s,o||gn&&$m(c)),d!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=C?-At:At);break}}c=m}}if(v&&!s&&(this.pause(),v.render(d>=a?0:-At)._zTime=d>=a?1:-1,this._ts))return this._start=y,ld(this),this.render(r,s,o);this._onUpdate&&!s&&hi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((r||!f)&&(u===l&&this._ts>0||!u&&this._ts<0)&&ms(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(hi(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(Ir(s)||(s=Ri(this,s,r)),!(r instanceof Kl)){if(Rn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(ln(r))return this.addLabel(r,s);if(Xt(r))r=Zt.delayedCall(0,r);else return this}return this!==r?fr(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Pi);for(var l=[],f=this._first;f;)f._start>=a&&(f instanceof Zt?s&&l.push(f):(o&&l.push(f),r&&l.push.apply(l,f.getChildren(!0,s,o)))),f=f._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return ln(r)?this.removeLabel(r):Xt(r)?this.killTweensOf(r):(r.parent===this&&ad(this,r),r===this._recent&&(this._recent=this._last),Js(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=zt(Qn.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Ri(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=Zt.delayedCall(0,s||Yl,o);return a.data="isPause",this._hasPause=1,fr(this,a,Ri(this,r))},t.removePause=function(r){var s=this._first;for(r=Ri(this,r);s;)s._start===r&&s.data==="isPause"&&ms(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)ds!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Di(r),l=this._first,f=Ir(s),u;l;)l instanceof Zt?DD(l._targets,a)&&(f?(!ds||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=Ri(o,r),l=s,f=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,c,m=Zt.to(o,mi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(f&&"time"in f?f.time:o._time))/o.timeScale())||At,onStart:function(){if(o.pause(),!c){var p=s.duration||Math.abs((a-(f&&"time"in f?f.time:o._time))/o.timeScale());m._dur!==p&&pa(m,p,0,1).render(m._time,!0,!0),c=1}u&&u.apply(m,h||[])}},s));return d?m.render(0):m},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,mi({startAt:{time:Ri(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),mv(this,Ri(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),mv(this,Ri(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+At)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,f;for(r=zt(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(f in l)l[f]>=o&&(l[f]+=r);return Js(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Js(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=Pi,f,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(h=o.parent;a;)f=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,fr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=zt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=f;pa(o,o===Vt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(Vt._ts&&(wv(Vt,td(r,Vt)),Tv=Qn.frame),Qn.frame>=cv){cv+=ei.autoSleep||120;var s=Vt._first;if((!s||!s._ts)&&ei.autoSleep&&Qn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Qn.sleep()}}},e})(Kl);mi(Cn.prototype,{_lock:0,_hasPause:0,_forcing:0});tI=function(e,t,n,r,s,o,a){var l=new zn(this._pt,e,t,0,1,rg,null,s),f=0,u=0,h,d,c,m,_,p,g,v;for(l.b=n,l.e=r,n+="",r+="",(g=~r.indexOf("random("))&&(r=ga(r)),o&&(v=[n,r],o(v,e,t),n=v[0],r=v[1]),d=n.match(Em)||[];h=Em.exec(r);)m=h[0],_=r.substring(f,h.index),c?c=(c+1)%5:_.substr(-5)==="rgba("&&(c=1),m!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:m.charAt(1)==="="?eo(p,m)-p:parseFloat(m)-p,m:c&&c<4?Math.round:0},f=Em.lastIndex);return l.c=f<r.length?r.substring(f,r.length):"",l.fp=a,(Xm.test(r)||g)&&(l.e=0),this._pt=l,l},eg=function(e,t,n,r,s,o,a,l,f,u){Xt(r)&&(r=r(s||0,e,o));var h=e[t],d=n!=="get"?n:Xt(h)?f?e[t.indexOf("set")||!Xt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](f):e[t]():h,c=Xt(h)?f?oI:Xv:ig,m;if(ln(r)&&(~r.indexOf("random(")&&(r=ga(r)),r.charAt(1)==="="&&(m=eo(d,r)+(xn(d)||0),(m||m===0)&&(r=m))),!u||d!==r||Vm)return!isNaN(d*r)&&r!==""?(m=new zn(this._pt,e,t,+d||0,r-(d||0),typeof h=="boolean"?lI:qv,0,c),f&&(m.fp=f),a&&m.modifier(a,this,e),this._pt=m):(!h&&!(t in e)&&od(t,r),tI.call(this,e,t,d,r,c,l||ei.stringFilter,f))},nI=function(e,t,n,r,s){if(Xt(e)&&(e=Wl(e,s,t,n,r)),!ur(e)||e.style&&e.nodeType||Rn(e)||vv(e))return ln(e)?Wl(e,s,t,n,r):e;var o={},a;for(a in e)o[a]=Wl(e[a],s,t,n,r);return o},tg=function(e,t,n,r,s,o){var a,l,f,u;if($n[e]&&(a=new $n[e]).init(s,a.rawVars?t[e]:nI(t[e],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new zn(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==ca))for(f=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)f[a._props[u]]=l;return a},ng=function i(e,t,n){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,f=r.onUpdate,u=r.runBackwards,h=r.yoyoEase,d=r.keyframes,c=r.autoRevert,m=e._dur,_=e._startAt,p=e._targets,g=e.parent,v=g&&g.data==="nested"?g.vars.targets:p,b=e._overwrite==="auto"&&!Gm,y=e.timeline,T=r.easeReverse||h,w,x,S,R,C,I,L,V,D,G,q,O,Z;if(y&&(!d||!s)&&(s="none"),e._ease=$s(s,Xl.ease),e._rEase=T&&($s(T)||e._ease),e._from=!y&&!!r.runBackwards,e._from&&(e.ratio=1),!y||d&&!r.stagger){if(V=p[0]?ps(p[0]).harness:0,O=V&&r[V.prop],w=ed(r,Ym),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!c?_.render(-1,!0):_.revert(u&&m?Kc:RD),_._lazy=0),o){if(ms(e._startAt=Zt.set(p,mi({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&jn(l),startAt:null,delay:0,onUpdate:f&&function(){return hi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(gn||!a&&!c)&&e._startAt.revert(Kc),a&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!_){if(t&&(a=!1),S=mi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&jn(l),immediateRender:a,stagger:0,parent:g},w),O&&(S[V.prop]=O),ms(e._startAt=Zt.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(gn?e._startAt.revert(Kc):e._startAt.render(-1,!0)),e._zTime=t,!a)i(e._startAt,At,At);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&jn(l)||l&&!m,x=0;x<p.length;x++){if(C=p[x],L=C._gsap||Km(p)[x]._gsap,e._ptLookup[x]=G={},Om[L.id]&&hs.length&&jc(),q=v===p?x:v.indexOf(C),V&&(D=new V).init(C,O||w,e,q,v)!==!1&&(e._pt=R=new zn(e._pt,C,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(z){G[z]=R}),D.priority&&(I=1)),!V||O)for(S in w)$n[S]&&(D=tg(S,w,e,q,C,v))?D.priority&&(I=1):G[S]=R=eg.call(e,C,S,"get",w[S],q,v,0,r.stringFilter);e._op&&e._op[x]&&e.kill(C,e._op[x]),b&&e._pt&&(ds=e,Vt.killTweensOf(C,G,e.globalTime(t)),Z=!e.parent,ds=0),e._pt&&l&&(Om[L.id]=1)}I&&og(e),e._onInit&&e._onInit(e)}e._onUpdate=f,e._initted=(!e._op||e._pt)&&!Z,d&&t<=0&&y.render(Pi,!0,!0)},iI=function(e,t,n,r,s,o,a,l){var f=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,c;if(!f)for(f=e._ptCache[t]=[],d=e._ptLookup,c=e._targets.length;c--;){if(u=d[c][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Vm=1,e.vars[t]="+=0",ng(e,a),Vm=0,l?ql(t+" not eligible for reset. Try splitting into individual properties"):1;f.push(u)}for(c=f.length;c--;)h=f[c],u=h._pt||h,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=qt(n)+xn(h.e)),h.b&&(h.b=u.s+xn(h.b))},rI=function(e,t){var n=e[0]?ps(e[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return t;s=da({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},sI=function(e,t,n,r){var s=t.ease||r||"power1.inOut",o,a;if(Rn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,f){return a.push({t:f/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Wl=function(e,t,n,r,s){return Xt(e)?e.call(t,n,r,s):ln(e)&&~e.indexOf("random(")?ga(e):e},id=Zm+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Wv={};kn(id+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return Wv[i]=1});id=id.split(",");Zt=(function(i){_v(e,i);function e(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:Gl(r))||this;var l=a.vars,f=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,c=l.overwrite,m=l.keyframes,_=l.defaults,p=l.scrollTrigger,g=r.parent||Vt,v=(Rn(n)||vv(n)?Ir(n[0]):"length"in r)?[n]:Di(n),b,y,T,w,x,S,R,C;if(a._targets=v.length?Km(v):ql("GSAP target "+n+" not found. https://gsap.com",!ei.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=c,m||d||Zc(f)||Zc(u)){r=a.vars;var I=r.easeReverse||r.yoyoEase;if(b=a.timeline=new Cn({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:v}),b.kill(),b.parent=b._dp=Pr(a),b._start=0,d||Zc(f)||Zc(u)){if(w=v.length,R=d&&Nv(d),ur(d))for(x in d)~id.indexOf(x)&&(C||(C={}),C[x]=d[x]);for(y=0;y<w;y++)T=ed(r,Wv),T.stagger=0,I&&(T.easeReverse=I),C&&da(T,C),S=v[y],T.duration=+Wl(f,Pr(a),y,S,v),T.delay=(+Wl(u,Pr(a),y,S,v)||0)-a._delay,!d&&w===1&&T.delay&&(a._delay=u=T.delay,a._start+=u,T.delay=0),b.to(S,T,R?R(y,S,v):0),b._ease=xt.none;b.duration()?f=u=0:a.timeline=0}else if(m){Gl(mi(b.vars.defaults,{ease:"none"})),b._ease=$s(m.ease||r.ease||"none");var L=0,V,D,G;if(Rn(m))m.forEach(function(q){return b.to(v,q,">")}),b.duration();else{T={};for(x in m)x==="ease"||x==="easeEach"||sI(x,m[x],T,m.easeEach);for(x in T)for(V=T[x].sort(function(q,O){return q.t-O.t}),L=0,y=0;y<V.length;y++)D=V[y],G={ease:D.e,duration:(D.t-(y?V[y-1].t:0))/100*f},G[x]=D.v,b.to(v,G,L),L+=G.duration;b.duration()<f&&b.to({},{duration:f-b.duration()})}}f||a.duration(f=b.duration())}else a.timeline=0;return c===!0&&!Gm&&(ds=Pr(a),Vt.killTweensOf(v),ds=0),fr(g,Pr(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(h||!f&&!m&&a._start===zt(g._time)&&jn(h)&&FD(Pr(a))&&g.data!=="nested")&&(a._tTime=-At,a.render(Math.max(0,-u)||0)),p&&Pv(Pr(a),p),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,f=this._dur,u=r<0,h=r>l-At&&!u?l:r<At?0:r,d,c,m,_,p,g,v,b;if(!f)UD(this,r,s,o);else if(h!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=h,b=this.timeline,this._repeat){if(_=f+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+r,s,o);if(d=zt(h%_),h===l?(m=this._repeat,d=f):(p=zt(h/_),m=~~p,m&&m===p?(d=f,m--):d>f&&(d=f)),g=this._yoyo&&m&1,g&&(d=f-d),p=ha(this._tTime,_),d===a&&!o&&this._initted&&m===p)return this._tTime=h,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(zt(_*m),!0).invalidate()._lock=0)}if(!this._initted){if(Dv(this,u?r:d,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(f!==this._dur)return this.render(r,s,o)}if(this._rEase){var y=d<a;if(y!==this._inv){var T=y?a:f-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=T?(y?-1:1)/T:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/f);if(this._from&&(this.ratio=v=1-v),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!p&&(hi(this,"onStart"),this._tTime!==h))return this;for(c=this._pt;c;)c.r(v,c.d),c=c._next;b&&b.render(r<0?r:b._dur*b._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&Um(this,r,s,o),hi(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&hi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Um(this,r,!0,!0),(r||!f)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&ms(this,1),!s&&!(u&&!a)&&(h||a||g)&&(hi(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){Zl||Qn.wake(),this._ts||this.play();var f=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||ng(this,f),u=this._ease(f/this._dur),iI(this,r,s,o,a,u,f,l)?this.resetTo(r,s,o,a,1):(fd(this,0),this.parent||Cv(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?zl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!gn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,ds&&ds.vars.overwrite!==!0)._first||zl(this),this.parent&&o!==this.timeline.totalDuration()&&pa(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Di(r):a,f=this._ptLookup,u=this._pt,h,d,c,m,_,p,g;if((!s||s==="all")&&LD(a,l))return s==="all"&&(this._pt=0),zl(this);for(h=this._op=this._op||[],s!=="all"&&(ln(s)&&(_={},kn(s,function(v){return _[v]=1}),s=_),s=rI(a,s)),g=a.length;g--;)if(~l.indexOf(a[g])){d=f[g],s==="all"?(h[g]=s,m=d,c={}):(c=h[g]=h[g]||{},m=s);for(_ in m)p=d&&d[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&ad(this,p,"_pt"),delete d[_]),c!=="all"&&(c[_]=1)}return this._initted&&!this._pt&&u&&zl(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Hl(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return Hl(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return Vt.killTweensOf(r,s,o)},e})(Kl);mi(Zt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});kn("staggerTo,staggerFrom,staggerFromTo",function(i){Zt[i]=function(){var e=new Cn,t=Bm.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});ig=function(e,t,n){return e[t]=n},Xv=function(e,t,n){return e[t](n)},oI=function(e,t,n,r){return e[t](r.fp,n)},aI=function(e,t,n){return e.setAttribute(t,n)},ud=function(e,t){return Xt(e[t])?Xv:sd(e[t])&&e.setAttribute?aI:ig},qv=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},lI=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},rg=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},sg=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},fI=function(e,t,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,n),s=o},uI=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?ad(this,t,"_pt"):t.dep||(n=1),t=r;return!n},cI=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},og=function(e){for(var t=e._pt,n,r,s,o;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=n}e._pt=s},zn=(function(){function i(t,n,r,s,o,a,l,f,u){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||qv,this.d=l||this,this.set=f||ig,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=cI,this.m=n,this.mt=s,this.tween=r},i})();kn(Zm+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return Ym[i]=1});pi.TweenMax=pi.TweenLite=Zt;pi.TimelineLite=pi.TimelineMax=Cn;Vt=new Cn({sortChildren:!1,defaults:Xl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ei.stringFilter=Qm;Qs=[],$c={},dI=[],xv=0,hI=0,Im=function(e){return($c[e]||dI).map(function(t){return t()})},Jl=function(){var e=Date.now(),t=[];e-xv>2&&(Im("matchMediaInit"),Qs.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,f;for(a in r)o=lr.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,f=1);f&&(n.revert(),l&&t.push(n))}),Im("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),xv=e,Im("matchMedia"))},Yv=(function(){function i(t,n){this.selector=n&&km(n),this.data=[],this._r=[],this.isReverted=!1,this.id=hI++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){Xt(n)&&(s=r,r=n,n=Xt);var o=this,a=function(){var f=Ot,u=o.selector,h;return f&&f!==o&&f.data.push(o),s&&(o.selector=km(s)),Ot=o,h=r.apply(o,arguments),Xt(h)&&o._r.push(h),Ot=f,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Xt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var r=Ot;Ot=null,n(this),Ot=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof Zt&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,f;l--;)f=s.data[l],f.data==="isFlip"&&(f.revert(),f.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)f=s.data[l],f instanceof Cn?f.data!=="nested"&&(f.scrollTrigger&&f.scrollTrigger.revert(),f.kill()):!(f instanceof Zt)&&f.revert&&f.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=Qs.length;o--;)Qs[o].id===this.id&&Qs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Jl):a.removeEventListener("change",Jl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},i})(),pI=(function(){function i(t){this.contexts=[],this.scope=t,Ot&&Ot.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){ur(n)||(n={matches:n});var o=new Yv(0,s||this.scope),a=o.conditions={},l,f,u;Ot&&!o.selector&&(o.selector=Ot.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(f in n)f==="all"?u=1:(l=lr.matchMedia(n[f]),l&&(Qs.indexOf(o)<0&&Qs.push(o),(a[f]=l.matches)&&(u=1),l.addListener?l.addListener(Jl):l.addEventListener("change",Jl),(o._mqs||(o._mqs=[])).push(l)));return u&&r(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i})(),rd={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return zv(r)})},timeline:function(e){return new Cn(e)},getTweensOf:function(e,t){return Vt.getTweensOf(e,t)},getProperty:function(e,t,n,r){ln(e)&&(e=Di(e)[0]);var s=ps(e||{}).get,o=n?Ev:Av;return n==="native"&&(n=""),e&&(t?o(($n[t]&&$n[t].get||s)(e,t,n,r)):function(a,l,f){return o(($n[a]&&$n[a].get||s)(e,a,l,f))})},quickSetter:function(e,t,n){if(e=Di(e),e.length>1){var r=e.map(function(u){return Pn.quickSetter(u,t,n)}),s=r.length;return function(u){for(var h=s;h--;)r[h](u)}}e=e[0]||{};var o=$n[t],a=ps(e),l=a.harness&&(a.harness.aliases||{})[t]||t,f=o?function(u){var h=new o;ca._pt=0,h.init(e,n?u+n:u,ca,0,[e]),h.render(1,h),ca._pt&&sg(1,ca)}:a.set(e,l);return o?f:function(u){return f(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var r,s=Pn.to(e,mi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),o=function(l,f,u){return s.resetTo(t,l,f,u)};return o.tween=s,o},isTweening:function(e){return Vt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=$s(e.ease,Xl.ease)),dv(Xl,e||{})},config:function(e){return dv(ei,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!$n[a]&&!pi[a]&&ql(t+" effect requires "+a+" plugin.")}),Cm[t]=function(a,l,f){return n(Di(a),mi(l||{},s),f)},o&&(Cn.prototype[t]=function(a,l,f){return this.add(Cm[t](a,ur(l)?l:(f=l)&&{},this),f)})},registerEase:function(e,t){xt[e]=$s(t)},parseEase:function(e,t){return arguments.length?$s(e,t):xt},getById:function(e){return Vt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Cn(e),r,s;for(n.smoothChildTiming=jn(e.smoothChildTiming),Vt.remove(n),n._dp=0,n._time=n._tTime=Vt._time,r=Vt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof Zt&&r.vars.onComplete===r._targets[0]))&&fr(n,r,r._start-r._delay),r=s;return fr(Vt,n,0),n},context:function(e,t){return e?new Yv(e,t):Ot},matchMedia:function(e){return new pI(e)},matchMediaRefresh:function(){return Qs.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Jl()},addEventListener:function(e,t){var n=$c[e]||($c[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=$c[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:XD,wrapYoyo:qD,distribute:Nv,random:Ov,snap:Fv,normalize:WD,getUnit:xn,clamp:zD,splitColor:Vv,toArray:Di,selector:km,mapRange:Bv,pipe:GD,unitize:HD,interpolate:YD,shuffle:Lv},install:Mv,effects:Cm,ticker:Qn,updateRoot:Cn.updateRoot,plugins:$n,globalTimeline:Vt,core:{PropTween:zn,globals:bv,Tween:Zt,Timeline:Cn,Animation:Kl,getCache:ps,_removeLinkedListItem:ad,reverting:function(){return gn},context:function(e){return e&&Ot&&(Ot.data.push(e),e._ctx=Ot),Ot},suppressOverwrites:function(e){return Gm=e}}};kn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return rd[i]=Zt[i]});Qn.add(Cn.updateRoot);ca=rd.to({},{duration:0});mI=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},gI=function(e,t){var n=e._targets,r,s,o;for(r in t)for(s=n.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=mI(o,r)),o&&o.modifier&&o.modifier(t[r],e,n[s],r))},Lm=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,f;if(ln(s)&&(l={},kn(s,function(u){return l[u]=1}),s=l),t){l={};for(f in s)l[f]=t(s[f]);s=l}gI(a,s)}}}},Pn=rd.registerPlugin({name:"attr",init:function(e,t,n,r,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)gn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Lm("roundProps",zm),Lm("modifiers"),Lm("snap",Fv))||rd;Zt.version=Cn.version=Pn.version="3.15.1";Sv=1;Hm()&&ma();xI=xt.Power0,_I=xt.Power1,yI=xt.Power2,vI=xt.Power3,SI=xt.Power4,MI=xt.Linear,bI=xt.Quad,TI=xt.Cubic,wI=xt.Quart,AI=xt.Quint,EI=xt.Strong,CI=xt.Elastic,RI=xt.Back,PI=xt.SteppedEase,DI=xt.Bounce,II=xt.Sine,LI=xt.Expo,NI=xt.Circ});var Zv,xs,_a,hg,so,FI,Kv,pg,OI,Nr,ro,ya,xa,Jv,mg,UI,BI,cr,fg,kI,zI,VI,GI,rS,sS,HI,WI,XI,qI,YI,ZI,Gt,ti,KI,oS,JI,aS,lS,ug,gi,$v,va,cg,Qv,jv,fS,uS,ys,_s,eS,$I,vs,Lr,QI,tS,jI,eL,cd,jl,cS,dS,nS,gg,dg,ef,dd,lg,tL,no,Ql,io,hS,nL,iL,iS,rL,xg,pS=k(()=>{ag();OI=function(){return typeof window<"u"},Nr={},ro=180/Math.PI,ya=Math.PI/180,xa=Math.atan2,Jv=1e8,mg=/([A-Z])/g,UI=/(left|right|width|margin|padding|x)/i,BI=/[\s,\(]\S/,cr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},fg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},kI=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},zI=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},VI=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},GI=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},rS=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},sS=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},HI=function(e,t,n){return e.style[t]=n},WI=function(e,t,n){return e.style.setProperty(t,n)},XI=function(e,t,n){return e._gsap[t]=n},qI=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},YI=function(e,t,n,r,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},ZI=function(e,t,n,r,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Gt="transform",ti=Gt+"Origin",KI=function i(e,t){var n=this,r=this.target,s=r.style,o=r._gsap;if(e in Nr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=cr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Lr(r,a)}):this.tfm[e]=o.x?o[e]:Lr(r,e),e===ti&&(this.tfm.zOrigin=o.zOrigin);else return cr.transform.split(",").forEach(function(a){return i.call(n,a,t)});if(this.props.indexOf(Gt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(ti,t,"")),e=Gt}(s||t)&&this.props.push(e,t,s[e])},oS=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},JI=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(mg,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=pg(),(!s||!s.isStart)&&!n[Gt]&&(oS(n),r.zOrigin&&n[ti]&&(n[ti]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},aS=function(e,t){var n={target:e,props:[],revert:JI,save:KI};return e._gsap||Pn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},ug=function(e,t){var n=xs.createElementNS?xs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):xs.createElement(e);return n&&n.style?n:xs.createElement(e)},gi=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(mg,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,va(t)||t,1)||""},$v="O,Moz,ms,Ms,Webkit".split(","),va=function(e,t,n){var r=t||so,s=r.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!($v[o]+e in s););return o<0?null:(o===3?"ms":o>=0?$v[o]:"")+e},cg=function(){OI()&&window.document&&(Zv=window,xs=Zv.document,_a=xs.documentElement,so=ug("div")||{style:{}},FI=ug("div"),Gt=va(Gt),ti=Gt+"Origin",so.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",lS=!!va("perspective"),pg=Pn.core.reverting,hg=1)},Qv=function(e){var t=e.ownerSVGElement,n=ug("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),_a.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),_a.removeChild(n),s},jv=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},fS=function(e){var t,n;try{t=e.getBBox()}catch{t=Qv(e),n=1}return t&&(t.width||t.height)||n||(t=Qv(e)),t&&!t.width&&!t.x&&!t.y?{x:+jv(e,["x","cx","x1"])||0,y:+jv(e,["y","cy","y1"])||0,width:0,height:0}:t},uS=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&fS(e))},ys=function(e,t){if(t){var n=e.style,r;t in Nr&&t!==ti&&(t=Gt),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(mg,"-$1").toLowerCase())):n.removeAttribute(t)}},_s=function(e,t,n,r,s,o){var a=new zn(e._pt,t,n,0,1,o?sS:rS);return e._pt=a,a.b=r,a.e=s,e._props.push(n),a},eS={deg:1,rad:1,turn:1},$I={grid:1,flex:1},vs=function i(e,t,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=so.style,l=UI.test(t),f=e.tagName.toLowerCase()==="svg",u=(f?"client":"offset")+(l?"Width":"Height"),h=100,d=r==="px",c=r==="%",m,_,p,g;if(r===o||!s||eS[r]||eS[o])return s;if(o!=="px"&&!d&&(s=i(e,t,n,"px")),g=e.getCTM&&uS(e),(c||o==="%")&&(Nr[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[u],qt(c?s/m*h:s/100*m);if(a[l?"width":"height"]=h+(d?o:r),_=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!f?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===xs||!_.appendChild)&&(_=xs.body),p=_._gsap,p&&c&&p.width&&l&&p.time===Qn.time&&!p.uncache)return qt(s/p.width*h);if(c&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=h+r,m=e[u],v?e.style[t]=v:ys(e,t)}else(c||o==="%")&&!$I[gi(_,"display")]&&(a.position=gi(e,"position")),_===e&&(a.position="static"),_.appendChild(so),m=so[u],_.removeChild(so),a.position="absolute";return l&&c&&(p=ps(_),p.time=Qn.time,p.width=_[u]),qt(d?m*s/h:m&&s?h/m*s:0)},Lr=function(e,t,n,r){var s;return hg||cg(),t in cr&&t!=="transform"&&(t=cr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Nr[t]&&t!=="transform"?(s=ef(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:dd(gi(e,ti))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=cd[t]&&cd[t](e,t,n)||gi(e,t)||Jm(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?vs(e,t,s,n)+n:s},QI=function(e,t,n,r){if(!n||n==="none"){var s=va(t,e,1),o=s&&gi(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=gi(e,"borderTopColor"))}var a=new zn(this._pt,e.style,t,0,1,rg),l=0,f=0,u,h,d,c,m,_,p,g,v,b,y,T;if(a.b=n,a.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=gi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(_=e.style[t],e.style[t]=r,r=gi(e,t)||r,_?e.style[t]=_:ys(e,t)),u=[n,r],Qm(u),n=u[0],r=u[1],d=n.match(js)||[],T=r.match(js)||[],T.length){for(;h=js.exec(r);)p=h[0],v=r.substring(l,h.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(_=d[f++]||"")&&(c=parseFloat(_)||0,y=_.substr((c+"").length),p.charAt(1)==="="&&(p=eo(c,p)+y),g=parseFloat(p),b=p.substr((g+"").length),l=js.lastIndex-b.length,b||(b=b||ei.units[t]||y,l===r.length&&(r+=b,a.e+=b)),y!==b&&(c=vs(e,t,_,b)||0),a._pt={_next:a._pt,p:v||f===1?v:",",s:c,c:g-c,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?sS:rS;return Xm.test(r)&&(a.e=0),this._pt=a,a},tS={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},jI=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=tS[n]||n,t[1]=tS[r]||r,t.join(" ")},eL=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,o=n._gsap,a,l,f;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),f=s.length;--f>-1;)a=s[f],Nr[a]&&(l=1,a=a==="transformOrigin"?ti:Gt),ys(n,a);l&&(ys(n,Gt),o&&(o.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",ef(n,1),o.uncache=1,oS(r)))}},cd={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var o=e._pt=new zn(e._pt,t,n,0,0,eL);return o.u=r,o.pr=-10,o.tween=s,e._props.push(n),1}}},jl=[1,0,0,1,0,0],cS={},dS=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},nS=function(e){var t=gi(e,Gt);return dS(t)?jl:t.substr(7).match(Wm).map(qt)},gg=function(e,t){var n=e._gsap||ps(e),r=e.style,s=nS(e),o,a,l,f;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?jl:s):(s===jl&&!e.offsetParent&&e!==_a&&!n.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(f=1,a=e.nextElementSibling,_a.appendChild(e)),s=nS(e),l?r.display=l:ys(e,"display"),f&&(a?o.insertBefore(e,a):o?o.appendChild(e):_a.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},dg=function(e,t,n,r,s,o){var a=e._gsap,l=s||gg(e,!0),f=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,c=l[0],m=l[1],_=l[2],p=l[3],g=l[4],v=l[5],b=t.split(" "),y=parseFloat(b[0])||0,T=parseFloat(b[1])||0,w,x,S,R;n?l!==jl&&(x=c*p-m*_)&&(S=y*(p/x)+T*(-_/x)+(_*v-p*g)/x,R=y*(-m/x)+T*(c/x)-(c*v-m*g)/x,y=S,T=R):(w=fS(e),y=w.x+(~b[0].indexOf("%")?y/100*w.width:y),T=w.y+(~(b[1]||b[0]).indexOf("%")?T/100*w.height:T)),r||r!==!1&&a.smooth?(g=y-f,v=T-u,a.xOffset=h+(g*c+v*_)-g,a.yOffset=d+(g*m+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=T,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!n,e.style[ti]="0px 0px",o&&(_s(o,a,"xOrigin",f,y),_s(o,a,"yOrigin",u,T),_s(o,a,"xOffset",h,a.xOffset),_s(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+T)},ef=function(e,t){var n=e._gsap||new jm(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),f=gi(e,ti)||"0",u,h,d,c,m,_,p,g,v,b,y,T,w,x,S,R,C,I,L,V,D,G,q,O,Z,z,P,te,ve,Le,K,le;return u=h=d=_=p=g=v=b=y=0,c=m=1,n.svg=!!(e.getCTM&&uS(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Gt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Gt]!=="none"?l[Gt]:"")),r.scale=r.rotate=r.translate="none"),x=gg(e,n.svg),n.svg&&(n.uncache?(Z=e.getBBox(),f=n.xOrigin-Z.x+"px "+(n.yOrigin-Z.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),dg(e,O||f,!!O||n.originIsAbsolute,n.smooth!==!1,x)),T=n.xOrigin||0,w=n.yOrigin||0,x!==jl&&(I=x[0],L=x[1],V=x[2],D=x[3],u=G=x[4],h=q=x[5],x.length===6?(c=Math.sqrt(I*I+L*L),m=Math.sqrt(D*D+V*V),_=I||L?xa(L,I)*ro:0,v=V||D?xa(V,D)*ro+_:0,v&&(m*=Math.abs(Math.cos(v*ya))),n.svg&&(u-=T-(T*I+w*V),h-=w-(T*L+w*D))):(le=x[6],Le=x[7],P=x[8],te=x[9],ve=x[10],K=x[11],u=x[12],h=x[13],d=x[14],S=xa(le,ve),p=S*ro,S&&(R=Math.cos(-S),C=Math.sin(-S),O=G*R+P*C,Z=q*R+te*C,z=le*R+ve*C,P=G*-C+P*R,te=q*-C+te*R,ve=le*-C+ve*R,K=Le*-C+K*R,G=O,q=Z,le=z),S=xa(-V,ve),g=S*ro,S&&(R=Math.cos(-S),C=Math.sin(-S),O=I*R-P*C,Z=L*R-te*C,z=V*R-ve*C,K=D*C+K*R,I=O,L=Z,V=z),S=xa(L,I),_=S*ro,S&&(R=Math.cos(S),C=Math.sin(S),O=I*R+L*C,Z=G*R+q*C,L=L*R-I*C,q=q*R-G*C,I=O,G=Z),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,g=180-g),c=qt(Math.sqrt(I*I+L*L+V*V)),m=qt(Math.sqrt(q*q+le*le)),S=xa(G,q),v=Math.abs(S)>2e-4?S*ro:0,y=K?1/(K<0?-K:K):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!dS(gi(e,Gt)),O&&e.setAttribute("transform",O))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(c*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=qt(c),n.scaleY=qt(m),n.rotation=qt(_)+a,n.rotationX=qt(p)+a,n.rotationY=qt(g)+a,n.skewX=v+a,n.skewY=b+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(f.split(" ")[2])||!t&&n.zOrigin||0)&&(r[ti]=dd(f)),n.xOffset=n.yOffset=0,n.force3D=ei.force3D,n.renderTransform=n.svg?nL:lS?hS:tL,n.uncache=0,n},dd=function(e){return(e=e.split(" "))[0]+" "+e[1]},lg=function(e,t,n){var r=xn(t);return qt(parseFloat(t)+parseFloat(vs(e,"x",n+"px",r)))+r},tL=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,hS(e,t)},no="0deg",Ql="0px",io=") ",hS=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,f=n.rotation,u=n.rotationY,h=n.rotationX,d=n.skewX,c=n.skewY,m=n.scaleX,_=n.scaleY,p=n.transformPerspective,g=n.force3D,v=n.target,b=n.zOrigin,y="",T=g==="auto"&&e&&e!==1||g===!0;if(b&&(h!==no||u!==no)){var w=parseFloat(u)*ya,x=Math.sin(w),S=Math.cos(w),R;w=parseFloat(h)*ya,R=Math.cos(w),o=lg(v,o,x*R*-b),a=lg(v,a,-Math.sin(w)*-b),l=lg(v,l,S*R*-b+b)}p!==Ql&&(y+="perspective("+p+io),(r||s)&&(y+="translate("+r+"%, "+s+"%) "),(T||o!==Ql||a!==Ql||l!==Ql)&&(y+=l!==Ql||T?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+io),f!==no&&(y+="rotate("+f+io),u!==no&&(y+="rotateY("+u+io),h!==no&&(y+="rotateX("+h+io),(d!==no||c!==no)&&(y+="skew("+d+", "+c+io),(m!==1||_!==1)&&(y+="scale("+m+", "+_+io),v.style[Gt]=y||"translate(0, 0)"},nL=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,f=n.skewX,u=n.skewY,h=n.scaleX,d=n.scaleY,c=n.target,m=n.xOrigin,_=n.yOrigin,p=n.xOffset,g=n.yOffset,v=n.forceCSS,b=parseFloat(o),y=parseFloat(a),T,w,x,S,R;l=parseFloat(l),f=parseFloat(f),u=parseFloat(u),u&&(u=parseFloat(u),f+=u,l+=u),l||f?(l*=ya,f*=ya,T=Math.cos(l)*h,w=Math.sin(l)*h,x=Math.sin(l-f)*-d,S=Math.cos(l-f)*d,f&&(u*=ya,R=Math.tan(f-u),R=Math.sqrt(1+R*R),x*=R,S*=R,u&&(R=Math.tan(u),R=Math.sqrt(1+R*R),T*=R,w*=R)),T=qt(T),w=qt(w),x=qt(x),S=qt(S)):(T=h,S=d,w=x=0),(b&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(b=vs(c,"x",o,"px"),y=vs(c,"y",a,"px")),(m||_||p||g)&&(b=qt(b+m-(m*T+_*x)+p),y=qt(y+_-(m*w+_*S)+g)),(r||s)&&(R=c.getBBox(),b=qt(b+r/100*R.width),y=qt(y+s/100*R.height)),R="matrix("+T+","+w+","+x+","+S+","+b+","+y+")",c.setAttribute("transform",R),v&&(c.style[Gt]=R)},iL=function(e,t,n,r,s){var o=360,a=ln(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?ro:1),f=l-r,u=r+f+"deg",h,d;return a&&(h=s.split("_")[1],h==="short"&&(f%=o,f!==f%(o/2)&&(f+=f<0?o:-o)),h==="cw"&&f<0?f=(f+o*Jv)%o-~~(f/o)*o:h==="ccw"&&f>0&&(f=(f-o*Jv)%o-~~(f/o)*o)),e._pt=d=new zn(e._pt,t,n,r,f,kI),d.e=u,d.u="deg",e._props.push(n),d},iS=function(e,t){for(var n in t)e[n]=t[n];return e},rL=function(e,t,n){var r=iS({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,f,u,h,d,c,m;r.svg?(f=n.getAttribute("transform"),n.setAttribute("transform",""),o[Gt]=t,a=ef(n,1),ys(n,Gt),n.setAttribute("transform",f)):(f=getComputedStyle(n)[Gt],o[Gt]=t,a=ef(n,1),o[Gt]=f);for(l in Nr)f=r[l],u=a[l],f!==u&&s.indexOf(l)<0&&(c=xn(f),m=xn(u),h=c!==m?vs(n,l,f,m):parseFloat(f),d=parseFloat(u),e._pt=new zn(e._pt,a,l,h,d-h,fg),e._pt.u=m||0,e._props.push(l));iS(a,r)};kn("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",o=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(a){return e<2?i+a:"border"+a+i});cd[e>1?"border"+i:i]=function(a,l,f,u,h){var d,c;if(arguments.length<4)return d=o.map(function(m){return Lr(a,m,f)}),c=d.join(" "),c.split(d[0]).length===5?d[0]:c;d=(u+"").split(" "),c={},o.forEach(function(m,_){return c[m]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,c,h)}});xg={name:"css",register:cg,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var o=this._props,a=e.style,l=n.vars.startAt,f,u,h,d,c,m,_,p,g,v,b,y,T,w,x,S,R;hg||cg(),this.styles=this.styles||aS(e),S=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!($n[_]&&tg(_,t,n,r,e,s)))){if(c=typeof u,m=cd[_],c==="function"&&(u=u.call(n,r,e,s),c=typeof u),c==="string"&&~u.indexOf("random(")&&(u=ga(u)),m)m(this,e,_,u,n)&&(x=1);else if(_.substr(0,2)==="--")f=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Dr.lastIndex=0,Dr.test(f)||(p=xn(f),g=xn(u),g?p!==g&&(f=vs(e,_,f,g)+g):p&&(u+=p)),this.add(a,"setProperty",f,u,r,s,0,0,_),o.push(_),S.push(_,0,a[_]);else if(c!=="undefined"){if(l&&_ in l?(f=typeof l[_]=="function"?l[_].call(n,r,e,s):l[_],ln(f)&&~f.indexOf("random(")&&(f=ga(f)),xn(f+"")||f==="auto"||(f+=ei.units[_]||xn(Lr(e,_))||""),(f+"").charAt(1)==="="&&(f=Lr(e,_))):f=Lr(e,_),d=parseFloat(f),v=c==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),h=parseFloat(u),_ in cr&&(_==="autoAlpha"&&(d===1&&Lr(e,"visibility")==="hidden"&&h&&(d=0),S.push("visibility",0,a.visibility),_s(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),_!=="scale"&&_!=="transform"&&(_=cr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),b=_ in Nr,b){if(this.styles.save(_),R=u,c==="string"&&u.substring(0,6)==="var(--"){if(u=gi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=gi(e,"perspective"),C?e.style.perspective=C:ys(e,"perspective")}h=parseFloat(u)}if(y||(T=e._gsap,T.renderTransform&&!t.parseTransform||ef(e,t.parseTransform),w=t.smoothOrigin!==!1&&T.smooth,y=this._pt=new zn(this._pt,a,Gt,0,1,T.renderTransform,T,0,-1),y.dep=1),_==="scale")this._pt=new zn(this._pt,T,"scaleY",T.scaleY,(v?eo(T.scaleY,v+h):h)-T.scaleY||0,fg),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){S.push(ti,0,a[ti]),u=jI(u),T.svg?dg(e,u,0,w,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==T.zOrigin&&_s(this,T,"zOrigin",T.zOrigin,g),_s(this,a,_,dd(f),dd(u)));continue}else if(_==="svgOrigin"){dg(e,u,1,w,0,this);continue}else if(_ in cS){iL(this,T,_,d,v?eo(d,v+u):u);continue}else if(_==="smoothOrigin"){_s(this,T,"smooth",T.smooth,u);continue}else if(_==="force3D"){T[_]=u;continue}else if(_==="transform"){rL(this,u,e);continue}}else _ in a||(_=va(_)||_);if(b||(h||h===0)&&(d||d===0)&&!BI.test(u)&&_ in a)p=(f+"").substr((d+"").length),h||(h=0),g=xn(u)||(_ in ei.units?ei.units[_]:p),p!==g&&(d=vs(e,_,f,g)),this._pt=new zn(this._pt,b?T:a,_,d,(v?eo(d,v+h):h)-d,!b&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?GI:fg),this._pt.u=g||0,b&&R!==u?(this._pt.b=f,this._pt.e=R,this._pt.r=VI):p!==g&&g!=="%"&&(this._pt.b=f,this._pt.r=zI);else if(_ in a)QI.call(this,e,_,f,v?v+u:u);else if(_ in e)this.add(e,_,f||e[_],v?v+u:u,r,s);else if(_!=="parseTransform"){od(_,u);continue}b||(_ in a?S.push(_,0,a[_]):typeof e[_]=="function"?S.push(_,2,e[_]()):S.push(_,1,f||e[_])),o.push(_)}}x&&og(this)},render:function(e,t){if(t.tween._time||!pg())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Lr,aliases:cr,getSetter:function(e,t,n){var r=cr[t];return r&&r.indexOf(",")<0&&(t=r),t in Nr&&t!==ti&&(e._gsap.x||Lr(e,"x"))?n&&Kv===n?t==="scale"?qI:XI:(Kv=n||{})&&(t==="scale"?YI:ZI):e.style&&!sd(e.style[t])?HI:~t.indexOf("-")?WI:ud(e,t)},core:{_removeProperty:ys,_getMatrix:gg}};Pn.utils.checkPrefix=va;Pn.core.getStyleSaver=aS;(function(i,e,t,n){var r=kn(i+","+e+","+t,function(s){Nr[s]=1});kn(e,function(s){ei.units[s]="deg",cS[s]=1}),cr[r[13]]=i+","+e,kn(n,function(s){var o=s.split(":");cr[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");kn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){ei.units[i]="px"});Pn.registerPlugin(xg)});var Sa,ZU,mS=k(()=>{ag();pS();Sa=Pn.registerPlugin(xg)||Pn,ZU=Sa.core.Tween});function gS(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function sL(i,e,t){return e&&gS(i.prototype,e),t&&gS(i,t),i}var _n,md,oL,ni,Ss,Ms,ba,_S,oo,Ta,yS,Fr,Yi,vS,SS,MS,Ma,st,Zi,nf,_g,aL,Ur,rf,Gn,Vn,hd,pd,yg,gd,Dn,jt,Hn,lL,Or,xd,tf,xS,bS,TS,Yt,wS=k(()=>{SS=function(){return _n||typeof window<"u"&&(_n=window.gsap)&&_n.registerPlugin&&_n},MS=1,Ma=[],st=[],Zi=[],nf=Date.now,_g=function(e,t){return t},aL=function(){var e=Ta.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,st),r.push.apply(r,Zi),st=n,Zi=r,_g=function(o,a){return t[o](a)}},Ur=function(e,t){return~Zi.indexOf(e)&&Zi[Zi.indexOf(e)+1][t]},rf=function(e){return!!~yS.indexOf(e)},Gn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},Vn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},hd="scrollLeft",pd="scrollTop",yg=function(){return Fr&&Fr.isPressed||st.cache++},gd=function(e,t){var n=function r(s){if(s||s===0){MS&&ni.history.scrollRestoration!=="manual"&&(ni.history.scrollRestoration="manual");var o=Fr&&Fr.isPressed;s=r.v=Math.round(s)||(Fr&&Fr.iOS?1:0),e(s),r.cacheID=st.cache,o&&_g("ss",s)}else(t||st.cache!==r.cacheID||_g("ref"))&&(r.cacheID=st.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},Dn={s:hd,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:gd(function(i){return arguments.length?ni.scrollTo(i,jt.sc()):ni.pageXOffset||Ss[hd]||Ms[hd]||ba[hd]||0})},jt={s:pd,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Dn,sc:gd(function(i){return arguments.length?ni.scrollTo(Dn.sc(),i):ni.pageYOffset||Ss[pd]||Ms[pd]||ba[pd]||0})},Hn=function(e,t){return(t&&t._ctx&&t._ctx.selector||_n.utils.toArray)(e)[0]||(typeof e=="string"&&_n.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},lL=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Or=function(e,t){var n=t.s,r=t.sc;rf(e)&&(e=Ss.scrollingElement||Ms);var s=st.indexOf(e),o=r===jt.sc?1:2;!~s&&(s=st.push(e)-1),st[s+o]||Gn(e,"scroll",yg);var a=st[s+o],l=a||(st[s+o]=gd(Ur(e,n),!0)||(rf(e)?r:gd(function(f){return arguments.length?e[n]=f:e[n]})));return l.target=e,a||(l.smooth=_n.getProperty(e,"scrollBehavior")==="smooth"),l},xd=function(e,t,n){var r=e,s=e,o=nf(),a=o,l=t||50,f=Math.max(500,l*3),u=function(m,_){var p=nf();_||p-o>l?(s=r,r=m,a=o,o=p):n?r+=m:r=s+(m-s)/(p-a)*(o-a)},h=function(){s=r=n?0:r,a=o=0},d=function(m){var _=a,p=s,g=nf();return(m||m===0)&&m!==r&&u(m),o===a||g-a>f?0:(r+(n?p:-p))/((n?g:o)-_)*1e3};return{update:u,reset:h,getVelocity:d}},tf=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},xS=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},bS=function(){Ta=_n.core.globals().ScrollTrigger,Ta&&Ta.core&&aL()},TS=function(e){return _n=e||SS(),!md&&_n&&typeof document<"u"&&document.body&&(ni=window,Ss=document,Ms=Ss.documentElement,ba=Ss.body,yS=[ni,Ss,Ms,ba],oL=_n.utils.clamp,vS=_n.core.context||function(){},oo="onpointerenter"in ba?"pointer":"mouse",_S=Yt.isTouch=ni.matchMedia&&ni.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ni||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Yi=Yt.eventTypes=("ontouchstart"in Ms?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Ms?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return MS=0},500),md=1),Ta||bS(),md};Dn.op=jt;st.cache=0;Yt=(function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){md||TS(_n)||console.warn("Please gsap.registerPlugin(Observer)"),Ta||bS();var r=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,f=n.debounce,u=n.preventDefault,h=n.onStop,d=n.onStopDelay,c=n.ignore,m=n.wheelSpeed,_=n.event,p=n.onDragStart,g=n.onDragEnd,v=n.onDrag,b=n.onPress,y=n.onRelease,T=n.onRight,w=n.onLeft,x=n.onUp,S=n.onDown,R=n.onChangeX,C=n.onChangeY,I=n.onChange,L=n.onToggleX,V=n.onToggleY,D=n.onHover,G=n.onHoverEnd,q=n.onMove,O=n.ignoreCheck,Z=n.isNormalizer,z=n.onGestureStart,P=n.onGestureEnd,te=n.onWheel,ve=n.onEnable,Le=n.onDisable,K=n.onClick,le=n.scrollSpeed,J=n.capture,ne=n.allowClicks,$=n.lockAxis,fe=n.onLockAxis;this.target=a=Hn(a)||Ms,this.vars=n,c&&(c=_n.utils.toArray(c)),r=r||1e-9,s=s||0,m=m||1,le=le||1,o=o||"wheel,touch,pointer",f=f!==!1,l||(l=parseFloat(ni.getComputedStyle(ba).lineHeight)||22);var We,de,Ne,Ae,Te,Ie,Ge,X=this,Xe=0,mt=0,Qe=n.passive||!u&&n.passive!==!1,qe=Or(a,Dn),at=Or(a,jt),tt=qe(),F=at(),Ye=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Yi[0]==="pointerdown",nt=rf(a),Ze=a.ownerDocument||Ss,pe=[0,0,0],ut=[0,0,0],Be=0,ye=function(){return Be=nf()},E=function(be,ue){return(X.event=be)&&c&&lL(be.target,c)||ue&&Ye&&be.pointerType!=="touch"||O&&O(be,ue)},M=function(){X._vx.reset(),X._vy.reset(),de.pause(),h&&h(X)},B=function(){var be=X.deltaX=xS(pe),ue=X.deltaY=xS(ut),oe=Math.abs(be)>=r,we=Math.abs(ue)>=r;I&&(oe||we)&&I(X,be,ue,pe,ut),oe&&(T&&X.deltaX>0&&T(X),w&&X.deltaX<0&&w(X),R&&R(X),L&&X.deltaX<0!=Xe<0&&L(X),Xe=X.deltaX,pe[0]=pe[1]=pe[2]=0),we&&(S&&X.deltaY>0&&S(X),x&&X.deltaY<0&&x(X),C&&C(X),V&&X.deltaY<0!=mt<0&&V(X),mt=X.deltaY,ut[0]=ut[1]=ut[2]=0),(Ae||Ne)&&(q&&q(X),Ne&&(p&&Ne===1&&p(X),v&&v(X),Ne=0),Ae=!1),Ie&&!(Ie=!1)&&fe&&fe(X),Te&&(te(X),Te=!1),We=0},ce=function(be,ue,oe){pe[oe]+=be,ut[oe]+=ue,X._vx.update(be),X._vy.update(ue),f?We||(We=requestAnimationFrame(B)):B()},re=function(be,ue){$&&!Ge&&(X.axis=Ge=Math.abs(be)>Math.abs(ue)?"x":"y",Ie=!0),Ge!=="y"&&(pe[2]+=be,X._vx.update(be,!0)),Ge!=="x"&&(ut[2]+=ue,X._vy.update(ue,!0)),f?We||(We=requestAnimationFrame(B)):B()},he=function(be){if(!E(be,1)){be=tf(be,u);var ue=be.clientX,oe=be.clientY,we=ue-X.x,ae=oe-X.y,Pe=X.isDragging;X.x=ue,X.y=oe,(Pe||(we||ae)&&(Math.abs(X.startX-ue)>=s||Math.abs(X.startY-oe)>=s))&&(Ne||(Ne=Pe?2:1),Pe||(X.isDragging=!0),re(we,ae))}},me=X.onPress=function(ge){E(ge,1)||ge&&ge.button||(X.axis=Ge=null,de.pause(),X.isPressed=!0,ge=tf(ge),Xe=mt=0,X.startX=X.x=ge.clientX,X.startY=X.y=ge.clientY,X._vx.reset(),X._vy.reset(),Gn(Z?a:Ze,Yi[1],he,Qe,!0),X.deltaX=X.deltaY=0,b&&b(X))},H=X.onRelease=function(ge){if(!E(ge,1)){Vn(Z?a:Ze,Yi[1],he,!0);var be=!isNaN(X.y-X.startY),ue=X.isDragging,oe=ue&&(Math.abs(X.x-X.startX)>3||Math.abs(X.y-X.startY)>3),we=tf(ge);!oe&&be&&(X._vx.reset(),X._vy.reset(),u&&ne&&_n.delayedCall(.08,function(){if(nf()-Be>300&&!ge.defaultPrevented){if(ge.target.click)ge.target.click();else if(Ze.createEvent){var ae=Ze.createEvent("MouseEvents");ae.initMouseEvent("click",!0,!0,ni,1,we.screenX,we.screenY,we.clientX,we.clientY,!1,!1,!1,!1,0,null),ge.target.dispatchEvent(ae)}}})),X.isDragging=X.isGesturing=X.isPressed=!1,h&&ue&&!Z&&de.restart(!0),Ne&&B(),g&&ue&&g(X),y&&y(X,oe)}},ie=function(be){return be.touches&&be.touches.length>1&&(X.isGesturing=!0)&&z(be,X.isDragging)},xe=function(){return(X.isGesturing=!1)||P(X)},N=function(be){if(!E(be)){var ue=qe(),oe=at();ce((ue-tt)*le,(oe-F)*le,1),tt=ue,F=oe,h&&de.restart(!0)}},se=function(be){if(!E(be)){be=tf(be,u),te&&(Te=!0);var ue=(be.deltaMode===1?l:be.deltaMode===2?ni.innerHeight:1)*m;ce(be.deltaX*ue,be.deltaY*ue,0),h&&!Z&&de.restart(!0)}},ee=function(be){if(!E(be)){var ue=be.clientX,oe=be.clientY,we=ue-X.x,ae=oe-X.y;X.x=ue,X.y=oe,Ae=!0,h&&de.restart(!0),(we||ae)&&re(we,ae)}},Se=function(be){X.event=be,D(X)},_e=function(be){X.event=be,G(X)},Me=function(be){return E(be)||tf(be,u)&&K(X)};de=X._dc=_n.delayedCall(d||.25,M).pause(),X.deltaX=X.deltaY=0,X._vx=xd(0,50,!0),X._vy=xd(0,50,!0),X.scrollX=qe,X.scrollY=at,X.isDragging=X.isGesturing=X.isPressed=!1,vS(this),X.enable=function(ge){return X.isEnabled||(Gn(nt?Ze:a,"scroll",yg),o.indexOf("scroll")>=0&&Gn(nt?Ze:a,"scroll",N,Qe,J),o.indexOf("wheel")>=0&&Gn(a,"wheel",se,Qe,J),(o.indexOf("touch")>=0&&_S||o.indexOf("pointer")>=0)&&(Gn(a,Yi[0],me,Qe,J),Gn(Ze,Yi[2],H),Gn(Ze,Yi[3],H),ne&&Gn(a,"click",ye,!0,!0),K&&Gn(a,"click",Me),z&&Gn(Ze,"gesturestart",ie),P&&Gn(Ze,"gestureend",xe),D&&Gn(a,oo+"enter",Se),G&&Gn(a,oo+"leave",_e),q&&Gn(a,oo+"move",ee)),X.isEnabled=!0,X.isDragging=X.isGesturing=X.isPressed=Ae=Ne=!1,X._vx.reset(),X._vy.reset(),tt=qe(),F=at(),ge&&ge.type&&me(ge),ve&&ve(X)),X},X.disable=function(){X.isEnabled&&(Ma.filter(function(ge){return ge!==X&&rf(ge.target)}).length||Vn(nt?Ze:a,"scroll",yg),X.isPressed&&(X._vx.reset(),X._vy.reset(),Vn(Z?a:Ze,Yi[1],he,!0)),Vn(nt?Ze:a,"scroll",N,J),Vn(a,"wheel",se,J),Vn(a,Yi[0],me,J),Vn(Ze,Yi[2],H),Vn(Ze,Yi[3],H),Vn(a,"click",ye,!0),Vn(a,"click",Me),Vn(Ze,"gesturestart",ie),Vn(Ze,"gestureend",xe),Vn(a,oo+"enter",Se),Vn(a,oo+"leave",_e),Vn(a,oo+"move",ee),X.isEnabled=X.isPressed=X.isDragging=!1,Le&&Le(X))},X.kill=X.revert=function(){X.disable();var ge=Ma.indexOf(X);ge>=0&&Ma.splice(ge,1),Fr===X&&(Fr=0)},Ma.push(X),Z&&rf(a)&&(Fr=X),X.enable(_)},sL(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i})();Yt.version="3.15.1";Yt.create=function(i){return new Yt(i)};Yt.register=TS;Yt.getAll=function(){return Ma.slice()};Yt.getById=function(i){return Ma.filter(function(e){return e.vars.id===i})[0]};SS()&&_n.registerPlugin(Yt)});var Ue,Ca,ft,wt,yi,Tt,Lg,Ld,xf,cf,of,_d,In,Od,Ag,Xn,AS,ES,Ra,HS,vg,WS,Wn,Eg,XS,qS,bs,Cg,Ng,Pa,Fg,Ts,Rg,Sg,yd,Ln,Mg,Ni,af,CS,RS,fL,PS,DS,dr,lf,YS,ZS,ho,KS,JS,uL,cL,hr,vd,_i,Nn,ff,ao,sf,wa,Aa,$S,QS,Og,Ug,fo,uo,df,hf,pf,mf,en,Ii,Ia,Bg,fn,Li,dL,IS,Br,Nd,jS,hL,kg,pL,Sd,pn,hn,Md,LS,bd,Fd,Cd,Td,Rd,lt,Pg,_f,NS,Ea,bg,uf,po,mL,eM,mo,xi,tM,nM,zg,iM,qn,co,FS,gL,rM,OS,lo,Dg,Pd,gf,kr,Ig,Dd,xL,Tg,_L,Da,wd,yL,Id,US,vL,BS,sM,Ad,kS,ot,zS,wg,Ed,SL,oM,ML,VS,GS,bL,aM=k(()=>{wS();yd=1,Ln=Date.now,Mg=Ln(),Ni=0,af=0,CS=function(e,t,n){var r=_i(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},RS=function(e,t){return t&&(!_i(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},fL=function i(){return af&&requestAnimationFrame(i)},PS=function(){return Od=1},DS=function(){return Od=0},dr=function(e){return e},lf=function(e){return Math.round(e*1e5)/1e5||0},YS=function(){return typeof window<"u"},ZS=function(){return Ue||YS()&&(Ue=window.gsap)&&Ue.registerPlugin&&Ue},ho=function(e){return!!~Lg.indexOf(e)},KS=function(e){return(e==="Height"?Fg:ft["inner"+e])||yi["client"+e]||Tt["client"+e]},JS=function(e){return Ur(e,"getBoundingClientRect")||(ho(e)?function(){return Id.width=ft.innerWidth,Id.height=Fg,Id}:function(){return Br(e)})},uL=function(e,t,n){var r=n.d,s=n.d2,o=n.a;return(o=Ur(e,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(t?KS(s):e["client"+s])||0}},cL=function(e,t){return!t||~Zi.indexOf(e)?JS(e):function(){return Id}},hr=function(e,t){var n=t.s,r=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+r)&&(o=Ur(e,n))?o()-JS(e)()[s]:ho(e)?(yi[n]||Tt[n])-KS(r):e[n]-e["offset"+r])},vd=function(e,t){for(var n=0;n<Ra.length;n+=3)(!t||~t.indexOf(Ra[n+1]))&&e(Ra[n],Ra[n+1],Ra[n+2])},_i=function(e){return typeof e=="string"},Nn=function(e){return typeof e=="function"},ff=function(e){return typeof e=="number"},ao=function(e){return typeof e=="object"},sf=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},wa=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},Aa=Math.abs,$S="left",QS="top",Og="right",Ug="bottom",fo="width",uo="height",df="Right",hf="Left",pf="Top",mf="Bottom",en="padding",Ii="margin",Ia="Width",Bg="Height",fn="px",Li=function(e){return ft.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},dL=function(e){var t=Li(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},IS=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Br=function(e,t){var n=t&&Li(e)[Ag]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ue.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Nd=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},jS=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},hL=function(e){return function(t){return Ue.utils.snap(jS(e),t)}},kg=function(e){var t=Ue.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return t(r);if(s>0){for(r-=o,a=0;a<n.length;a++)if(n[a]>=r)return n[a];return n[a-1]}else for(a=n.length,r+=o;a--;)if(n[a]<=r)return n[a];return n[0]}:function(r,s,o){o===void 0&&(o=.001);var a=t(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:t(s<0?r-e:r+e)}},pL=function(e){return function(t,n){return kg(jS(e))(t,n.direction)}},Sd=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},pn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},hn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Md=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},LS={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},bd={toggleActions:"play",anticipatePin:0},Fd={top:0,left:0,center:.5,bottom:1,right:1},Cd=function(e,t){if(_i(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in Fd?Fd[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Td=function(e,t,n,r,s,o,a,l){var f=s.startColor,u=s.endColor,h=s.fontSize,d=s.indent,c=s.fontWeight,m=wt.createElement("div"),_=ho(n)||Ur(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,g=_?Tt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,b=v?f:u,y="border-color:"+b+";font-size:"+h+";color:"+b+";font-weight:"+c+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(y+=(r===jt?Og:Ug)+":"+(o+parseFloat(d))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=y,m.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(m,g.children[0]):g.appendChild(m),m._offset=m["offset"+r.op.d2],Rd(m,0,r,v),m},Rd=function(e,t,n,r){var s={display:"block"},o=n[r?"os2":"p2"],a=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+o+Ia]=1,s["border"+a+Ia]=0,s[n.p]=t+"px",Ue.set(e,s)},lt=[],Pg={},NS=function(){return Ln()-Ni>34&&(_f||(_f=requestAnimationFrame(kr)))},Ea=function(){(!Wn||!Wn.isPressed||Wn.startX>Tt.clientWidth)&&(st.cache++,Wn?_f||(_f=requestAnimationFrame(kr)):kr(),Ni||mo("scrollStart"),Ni=Ln())},bg=function(){qS=ft.innerWidth,XS=ft.innerHeight},uf=function(e){st.cache++,(e===!0||!In&&!WS&&!wt.fullscreenElement&&!wt.webkitFullscreenElement&&(!Eg||qS!==ft.innerWidth||Math.abs(ft.innerHeight-XS)>ft.innerHeight*.25))&&Ld.restart(!0)},po={},mL=[],eM=function i(){return hn(ot,"scrollEnd",i)||lo(!0)},mo=function(e){return po[e]&&po[e].map(function(t){return t()})||mL},xi=[],tM=function(e){for(var t=0;t<xi.length;t+=5)(!e||xi[t+4]&&xi[t+4].query===e)&&(xi[t].style.cssText=xi[t+1],xi[t].getBBox&&xi[t].setAttribute("transform",xi[t+2]||""),xi[t+3].uncache=1)},nM=function(){st.cache++,st.forEach(function(e){return Nn(e)&&(e.rec=e())})},zg=function(e,t){var n;for(Xn=0;Xn<lt.length;Xn++)n=lt[Xn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Ts=!0,t&&tM(t),t||mo("revert")},iM=function(e,t){st.cache++,(t||!qn)&&st.forEach(function(n){return Nn(n)&&n.cacheID++&&(n.rec=0)}),_i(e)&&(Ng=e,ft.history.scrollRestoration!==e&&(ft.history.scrollRestoration=e))},co=0,gL=function(){if(FS!==co){var e=FS=co;requestAnimationFrame(function(){return e===co&&lo(!0)})}},rM=function(){Tt.appendChild(Pa),Fg=!Wn&&Pa.offsetHeight||ft.innerHeight,Tt.removeChild(Pa)},OS=function(e){return xf(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},lo=function(e,t){if(yi=wt.documentElement,Tt=wt.body,Lg=[ft,wt,yi,Tt],Ni&&!e&&!Ts){pn(ot,"scrollEnd",eM);return}rM(),qn=ot.isRefreshing=!0,Ts||nM();var n=mo("refreshInit");HS&&ot.sort(),t||zg(),st.forEach(function(r){Nn(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),lt.slice(0).forEach(function(r){return r.refresh()}),Ts=!1,lt.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),Rg=1,OS(!0),lt.forEach(function(r){var s=hr(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),OS(!1),Rg=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),st.forEach(function(r){Nn(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),iM(Ng,1),Ld.pause(),co++,qn=2,kr(2),lt.forEach(function(r){return Nn(r.vars.onRefresh)&&r.vars.onRefresh(r)}),qn=ot.isRefreshing=!1,mo("refresh")},Dg=0,Pd=1,kr=function(e){if(e===2||!qn&&!Ts){ot.isUpdating=!0,gf&&gf.update(0);var t=lt.length,n=Ln(),r=n-Mg>=50,s=t&&lt[0].scroll();if(Pd=Dg>s?-1:1,qn||(Dg=s),r&&(Ni&&!Od&&n-Ni>200&&(Ni=0,mo("scrollEnd")),of=Mg,Mg=n),Pd<0){for(Xn=t;Xn-- >0;)lt[Xn]&&lt[Xn].update(0,r);Pd=1}else for(Xn=0;Xn<t;Xn++)lt[Xn]&&lt[Xn].update(0,r);ot.isUpdating=!1}_f=0},Ig=[$S,QS,Ug,Og,Ii+mf,Ii+df,Ii+pf,Ii+hf,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Dd=Ig.concat([fo,uo,"boxSizing","max"+Ia,"max"+Bg,"position",Ii,en,en+pf,en+df,en+mf,en+hf]),xL=function(e,t,n){Da(n);var r=e._gsap;if(r.spacerIsNative)Da(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Tg=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=Ig.length,o=t.style,a=e.style,l;s--;)l=Ig[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Ug]=a[Og]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[fo]=Nd(e,Dn)+fn,o[uo]=Nd(e,jt)+fn,o[en]=a[Ii]=a[QS]=a[$S]="0",Da(r),a[fo]=a["max"+Ia]=n[fo],a[uo]=a["max"+Bg]=n[uo],a[en]=n[en],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},_L=/([A-Z])/g,Da=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,o;for((e.t._gsap||Ue.core.getCache(e.t)).uncache=1;r<n;r+=2)o=e[r+1],s=e[r],o?t[s]=o:t[s]&&t.removeProperty(s.replace(_L,"-$1").toLowerCase())}},wd=function(e){for(var t=Dd.length,n=e.style,r=[],s=0;s<t;s++)r.push(Dd[s],n[Dd[s]]);return r.t=e,r},yL=function(e,t,n){for(var r=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],r.push(a,a in t?t[a]:e[o+1]);return r.t=e.t,r},Id={left:0,top:0},US=function(e,t,n,r,s,o,a,l,f,u,h,d,c,m){Nn(e)&&(e=e(l)),_i(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?Cd("0"+e.substr(3),n):0));var _=c?c.time():0,p,g,v;if(c&&c.seek(0),isNaN(e)||(e=+e),ff(e))c&&(e=Ue.utils.mapRange(c.scrollTrigger.start,c.scrollTrigger.end,0,d,e)),a&&Rd(a,n,r,!0);else{Nn(t)&&(t=t(l));var b=(e||"0").split(" "),y,T,w,x;v=Hn(t,l)||Tt,y=Br(v)||{},(!y||!y.left&&!y.top)&&Li(v).display==="none"&&(x=v.style.display,v.style.display="block",y=Br(v),x?v.style.display=x:v.style.removeProperty("display")),T=Cd(b[0],y[r.d]),w=Cd(b[1]||"0",n),e=y[r.p]-f[r.p]-u+T+s-w,a&&Rd(a,w,r,n-w<20||a._isStart&&w>20),n-=n-w}if(m&&(l[m]=e||-.001,e<0&&(e=0)),o){var S=e+n,R=o._isStart;p="scroll"+r.d2,Rd(o,S,r,R&&S>20||!R&&(h?Math.max(Tt[p],yi[p]):o.parentNode[p])<=S+1),h&&(f=Br(a),h&&(o.style[r.op.p]=f[r.op.p]-r.op.m-o._offset+fn))}return c&&v&&(p=Br(v),c.seek(d),g=Br(v),c._caScrollDist=p[r.p]-g[r.p],e=e/c._caScrollDist*d),c&&c.seek(_),c?e:Math.round(e)},vL=/(webkit|moz|length|cssText|inset)/i,BS=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,o,a;if(t===Tt){e._stOrig=s.cssText,a=Li(e);for(o in a)!+o&&!vL.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=r}else s.cssText=e._stOrig;Ue.core.getCache(e).uncache=1,t.appendChild(e)}},sM=function(e,t,n){var r=t,s=r;return function(o){var a=Math.round(e());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=r,r=Math.round(o),r}},Ad=function(e,t,n){var r={};r[t.p]="+="+n,Ue.set(e,r)},kS=function(e,t){var n=Or(e,t),r="_scroll"+t.p2,s=function o(a,l,f,u,h){var d=o.tween,c=l.onComplete,m={};f=f||n();var _=sM(n,f,function(){d.kill(),o.tween=0});return h=u&&h||0,u=u||a-f,d&&d.kill(),l[r]=a,l.inherit=!1,l.modifiers=m,m[r]=function(){return _(f+u*d.ratio+h*d.ratio*d.ratio)},l.onUpdate=function(){st.cache++,o.tween&&kr()},l.onComplete=function(){o.tween=0,c&&c.call(d)},d=o.tween=Ue.to(e,l),d};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},pn(e,"wheel",n.wheelHandler),ot.isTouch&&pn(e,"touchmove",n.wheelHandler),s},ot=(function(){function i(t,n){Ca||i.register(Ue)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Cg(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!af){this.update=this.refresh=this.kill=dr;return}n=IS(_i(n)||ff(n)||n.nodeType?{trigger:n}:n,bd);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,f=s.onToggle,u=s.onRefresh,h=s.scrub,d=s.trigger,c=s.pin,m=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,g=s.onScrubComplete,v=s.onSnapComplete,b=s.once,y=s.snap,T=s.pinReparent,w=s.pinSpacer,x=s.containerAnimation,S=s.fastScrollEnd,R=s.preventOverlaps,C=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Dn:jt,I=!h&&h!==0,L=Hn(n.scroller||ft),V=Ue.core.getCache(L),D=ho(L),G=("pinType"in n?n.pinType:Ur(L,"pinType")||D&&"fixed")==="fixed",q=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=I&&n.toggleActions.split(" "),Z="markers"in n?n.markers:bd.markers,z=D?0:parseFloat(Li(L)["border"+C.p2+Ia])||0,P=this,te=n.onRefreshInit&&function(){return n.onRefreshInit(P)},ve=uL(L,D,C),Le=cL(L,D),K=0,le=0,J=0,ne=Or(L,C),$,fe,We,de,Ne,Ae,Te,Ie,Ge,X,Xe,mt,Qe,qe,at,tt,F,Ye,nt,Ze,pe,ut,Be,ye,E,M,B,ce,re,he,me,H,ie,xe,N,se,ee,Se,_e;if(P._startClamp=P._endClamp=!1,P._dir=C,p*=45,P.scroller=L,P.scroll=x?x.time.bind(x):ne,de=ne(),Ts&&ne.rec==null&&(ne.rec=de),P.vars=n,r=r||n.animation,"refreshPriority"in n&&(HS=1,n.refreshPriority===-9999&&(gf=P)),V.tweenScroll=V.tweenScroll||{top:kS(L,jt),left:kS(L,Dn)},P.tweenTo=$=V.tweenScroll[C.p],P.scrubDuration=function(oe){ie=ff(oe)&&oe,ie?H?H.duration(oe):H=Ue.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ie,paused:!0,onComplete:function(){return g&&g(P)}}):(H&&H.progress(1).kill(),H=0)},r&&(r.vars.lazy=!1,r._initted&&!P.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),P.animation=r.pause(),r.scrollTrigger=P,P.scrubDuration(h),he=0,l||(l=r.vars.id)),y&&((!ao(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Tt.style&&Ue.set(D?[Tt,yi]:L,{scrollBehavior:"auto"}),st.forEach(function(oe){return Nn(oe)&&oe.target===(D?wt.scrollingElement||yi:L)&&(oe.smooth=!1)}),We=Nn(y.snapTo)?y.snapTo:y.snapTo==="labels"?hL(r):y.snapTo==="labelsDirectional"?pL(r):y.directional!==!1?function(oe,we){return kg(y.snapTo)(oe,Ln()-le<500?0:we.direction)}:Ue.utils.snap(y.snapTo),xe=y.duration||{min:.1,max:2},xe=ao(xe)?cf(xe.min,xe.max):cf(xe,xe),N=Ue.delayedCall(y.delay||ie/2||.1,function(){var oe=ne(),we=Ln()-le<500,ae=$.tween;if((we||Math.abs(P.getVelocity())<10)&&!ae&&!Od&&K!==oe){var Pe=(oe-Ae)/qe,ct=r&&!I?r.totalProgress():Pe,je=we?0:(ct-me)/(Ln()-of)*1e3||0,Nt=Ue.utils.clamp(-Pe,1-Pe,Aa(je/2)*je/.185),Kt=Pe+(y.inertia===!1?0:Nt),Ft,Et,Mt=y,nn=Mt.onStart,Ct=Mt.onInterrupt,Mn=Mt.onComplete;if(Ft=We(Kt,P),ff(Ft)||(Ft=Kt),Et=Math.max(0,Math.round(Ae+Ft*qe)),oe<=Te&&oe>=Ae&&Et!==oe){if(ae&&!ae._initted&&ae.data<=Aa(Et-oe))return;y.inertia===!1&&(Nt=Ft-Pe),$(Et,{duration:xe(Aa(Math.max(Aa(Kt-ct),Aa(Ft-ct))*.185/je/.05||0)),ease:y.ease||"power3",data:Aa(Et-oe),onInterrupt:function(){return N.restart(!0)&&Ct&&wa(P,Ct)},onComplete:function(){P.update(),K=ne(),r&&!I&&(H?H.resetTo("totalProgress",Ft,r._tTime/r._tDur):r.progress(Ft)),he=me=r&&!I?r.totalProgress():P.progress,v&&v(P),Mn&&wa(P,Mn)}},oe,Nt*qe,Et-oe-Nt*qe),nn&&wa(P,nn,$.tween)}}else P.isActive&&K!==oe&&N.restart(!0)}).pause()),l&&(Pg[l]=P),d=P.trigger=Hn(d||c!==!0&&c),_e=d&&d._gsap&&d._gsap.stRevert,_e&&(_e=_e(P)),c=c===!0?d:Hn(c),_i(a)&&(a={targets:d,className:a}),c&&(m===!1||m===Ii||(m=!m&&c.parentNode&&c.parentNode.style&&Li(c.parentNode).display==="flex"?!1:en),P.pin=c,fe=Ue.core.getCache(c),fe.spacer?at=fe.pinState:(w&&(w=Hn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),fe.spacerIsNative=!!w,w&&(fe.spacerState=wd(w))),fe.spacer=Ye=w||wt.createElement("div"),Ye.classList.add("pin-spacer"),l&&Ye.classList.add("pin-spacer-"+l),fe.pinState=at=wd(c)),n.force3D!==!1&&Ue.set(c,{force3D:!0}),P.spacer=Ye=fe.spacer,re=Li(c),ye=re[m+C.os2],Ze=Ue.getProperty(c),pe=Ue.quickSetter(c,C.a,fn),Tg(c,Ye,re),F=wd(c)),Z){mt=ao(Z)?IS(Z,LS):LS,X=Td("scroller-start",l,L,C,mt,0),Xe=Td("scroller-end",l,L,C,mt,0,X),nt=X["offset"+C.op.d2];var Me=Hn(Ur(L,"content")||L);Ie=this.markerStart=Td("start",l,Me,C,mt,nt,0,x),Ge=this.markerEnd=Td("end",l,Me,C,mt,nt,0,x),x&&(Se=Ue.quickSetter([Ie,Ge],C.a,fn)),!G&&!(Zi.length&&Ur(L,"fixedMarkers")===!0)&&(dL(D?Tt:L),Ue.set([X,Xe],{force3D:!0}),M=Ue.quickSetter(X,C.a,fn),ce=Ue.quickSetter(Xe,C.a,fn))}if(x){var ge=x.vars.onUpdate,be=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){P.update(0,0,1),ge&&ge.apply(x,be||[])})}if(P.previous=function(){return lt[lt.indexOf(P)-1]},P.next=function(){return lt[lt.indexOf(P)+1]},P.revert=function(oe,we){if(!we)return P.kill(!0);var ae=oe!==!1||!P.enabled,Pe=In;ae!==P.isReverted&&(ae&&(se=Math.max(ne(),P.scroll.rec||0),J=P.progress,ee=r&&r.progress()),Ie&&[Ie,Ge,X,Xe].forEach(function(ct){return ct.style.display=ae?"none":"block"}),ae&&(In=P,P.update(ae)),c&&(!T||!P.isActive)&&(ae?xL(c,Ye,at):Tg(c,Ye,Li(c),E)),ae||P.update(ae),In=Pe,P.isReverted=ae)},P.refresh=function(oe,we,ae,Pe){if(!((In||!P.enabled)&&!we)){if(c&&oe&&Ni){pn(i,"scrollEnd",eM);return}!qn&&te&&te(P),In=P,$.tween&&!ae&&($.tween.kill(),$.tween=0),H&&H.pause(),_&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(W){return W.vars.immediateRender&&W.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var ct=ve(),je=Le(),Nt=x?x.duration():hr(L,C),Kt=qe<=.01||!qe,Ft=0,Et=Pe||0,Mt=ao(ae)?ae.end:n.end,nn=n.endTrigger||d,Ct=ao(ae)?ae.start:n.start||(n.start===0||!d?0:c?"0 0":"0 100%"),Mn=P.pinnedContainer=n.pinnedContainer&&Hn(n.pinnedContainer,P),ii=d&&Math.max(0,lt.indexOf(P))||0,Ht=ii,Jt,rn,ri,Bo,sn,Wt,Ti,nl,$f,Jr,A,U,Q;for(Z&&ao(ae)&&(U=Ue.getProperty(X,C.p),Q=Ue.getProperty(Xe,C.p));Ht-- >0;)Wt=lt[Ht],Wt.end||Wt.refresh(0,1)||(In=P),Ti=Wt.pin,Ti&&(Ti===d||Ti===c||Ti===Mn)&&!Wt.isReverted&&(Jr||(Jr=[]),Jr.unshift(Wt),Wt.revert(!0,!0)),Wt!==lt[Ht]&&(ii--,Ht--);for(Nn(Ct)&&(Ct=Ct(P)),Ct=CS(Ct,"start",P),Ae=US(Ct,d,ct,C,ne(),Ie,X,P,je,z,G,Nt,x,P._startClamp&&"_startClamp")||(c?-.001:0),Nn(Mt)&&(Mt=Mt(P)),_i(Mt)&&!Mt.indexOf("+=")&&(~Mt.indexOf(" ")?Mt=(_i(Ct)?Ct.split(" ")[0]:"")+Mt:(Ft=Cd(Mt.substr(2),ct),Mt=_i(Ct)?Ct:(x?Ue.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ae):Ae)+Ft,nn=d)),Mt=CS(Mt,"end",P),Te=Math.max(Ae,US(Mt||(nn?"100% 0":Nt),nn,ct,C,ne()+Ft,Ge,Xe,P,je,z,G,Nt,x,P._endClamp&&"_endClamp"))||-.001,Ft=0,Ht=ii;Ht--;)Wt=lt[Ht]||{},Ti=Wt.pin,Ti&&Wt.start-Wt._pinPush<=Ae&&!x&&Wt.end>0&&(Jt=Wt.end-(P._startClamp?Math.max(0,Wt.start):Wt.start),(Ti===d&&Wt.start-Wt._pinPush<Ae||Ti===Mn)&&isNaN(Ct)&&(Ft+=Jt*(1-Wt.progress)),Ti===c&&(Et+=Jt));if(Ae+=Ft,Te+=Ft,P._startClamp&&(P._startClamp+=Ft),P._endClamp&&!qn&&(P._endClamp=Te||-.001,Te=Math.min(Te,hr(L,C))),qe=Te-Ae||(Ae-=.01)&&.001,Kt&&(J=Ue.utils.clamp(0,1,Ue.utils.normalize(Ae,Te,se))),P._pinPush=Et,Ie&&Ft&&(Jt={},Jt[C.a]="+="+Ft,Mn&&(Jt[C.p]="-="+ne()),Ue.set([Ie,Ge],Jt)),c&&!(Rg&&P.end>=hr(L,C)))Jt=Li(c),Bo=C===jt,ri=ne(),ut=parseFloat(Ze(C.a))+Et,!Nt&&Te>1&&(A=(D?wt.scrollingElement||yi:L).style,A={style:A,value:A["overflow"+C.a.toUpperCase()]},D&&Li(Tt)["overflow"+C.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+C.a.toUpperCase()]="scroll")),Tg(c,Ye,Jt),F=wd(c),rn=Br(c,!0),nl=G&&Or(L,Bo?Dn:jt)(),m?(E=[m+C.os2,qe+Et+fn],E.t=Ye,Ht=m===en?Nd(c,C)+qe+Et:0,Ht&&(E.push(C.d,Ht+fn),Ye.style.flexBasis!=="auto"&&(Ye.style.flexBasis=Ht+fn)),Da(E),Mn&&lt.forEach(function(W){W.pin===Mn&&W.vars.pinSpacing!==!1&&(W._subPinOffset=!0)}),G&&ne(se)):(Ht=Nd(c,C),Ht&&Ye.style.flexBasis!=="auto"&&(Ye.style.flexBasis=Ht+fn)),G&&(sn={top:rn.top+(Bo?ri-Ae:nl)+fn,left:rn.left+(Bo?nl:ri-Ae)+fn,boxSizing:"border-box",position:"fixed"},sn[fo]=sn["max"+Ia]=Math.ceil(rn.width)+fn,sn[uo]=sn["max"+Bg]=Math.ceil(rn.height)+fn,sn[Ii]=sn[Ii+pf]=sn[Ii+df]=sn[Ii+mf]=sn[Ii+hf]="0",sn[en]=Jt[en],sn[en+pf]=Jt[en+pf],sn[en+df]=Jt[en+df],sn[en+mf]=Jt[en+mf],sn[en+hf]=Jt[en+hf],tt=yL(at,sn,T),qn&&ne(0)),r?($f=r._initted,vg(1),r.render(r.duration(),!0,!0),Be=Ze(C.a)-ut+qe+Et,B=Math.abs(qe-Be)>1,G&&B&&tt.splice(tt.length-2,2),r.render(0,!0,!0),$f||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),vg(0)):Be=qe,A&&(A.value?A.style["overflow"+C.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+C.a));else if(d&&ne()&&!x)for(rn=d.parentNode;rn&&rn!==Tt;)rn._pinOffset&&(Ae-=rn._pinOffset,Te-=rn._pinOffset),rn=rn.parentNode;Jr&&Jr.forEach(function(W){return W.revert(!1,!0)}),P.start=Ae,P.end=Te,de=Ne=qn?se:ne(),!x&&!qn&&!Ts&&(de<se&&ne(se),P.scroll.rec=0),P.revert(!1,!0),le=Ln(),N&&(K=-1,N.restart(!0)),In=0,r&&I&&(r._initted||ee)&&r.progress()!==ee&&r.progress(ee||0,!0).render(r.time(),!0,!0),(Kt||J!==P.progress||x||_||r&&!r._initted)&&(r&&!I&&(r._initted||J||r.vars.immediateRender!==!1)&&r.totalProgress(x&&Ae<-.001&&!J?Ue.utils.normalize(Ae,Te,0):J,!0),P.progress=Kt||(de-Ae)/qe===J?0:J),c&&m&&(Ye._pinOffset=Math.round(P.progress*Be)),H&&H.invalidate(),isNaN(U)||(U-=Ue.getProperty(X,C.p),Q-=Ue.getProperty(Xe,C.p),Ad(X,C,U),Ad(Ie,C,U-(Pe||0)),Ad(Xe,C,Q),Ad(Ge,C,Q-(Pe||0))),Kt&&!qn&&P.update(),u&&!qn&&!Qe&&(Qe=!0,u(P),Qe=!1)}},P.getVelocity=function(){return(ne()-Ne)/(Ln()-of)*1e3||0},P.endAnimation=function(){sf(P.callbackAnimation),r&&(H?H.progress(1):r.paused()?I||sf(r,P.direction<0,1):sf(r,r.reversed()))},P.labelToScroll=function(oe){return r&&r.labels&&(Ae||P.refresh()||Ae)+r.labels[oe]/r.duration()*qe||0},P.getTrailing=function(oe){var we=lt.indexOf(P),ae=P.direction>0?lt.slice(0,we).reverse():lt.slice(we+1);return(_i(oe)?ae.filter(function(Pe){return Pe.vars.preventOverlaps===oe}):ae).filter(function(Pe){return P.direction>0?Pe.end<=Ae:Pe.start>=Te})},P.update=function(oe,we,ae){if(!(x&&!ae&&!oe)){var Pe=qn===!0?se:P.scroll(),ct=oe?0:(Pe-Ae)/qe,je=ct<0?0:ct>1?1:ct||0,Nt=P.progress,Kt,Ft,Et,Mt,nn,Ct,Mn,ii;if(we&&(Ne=de,de=x?ne():Pe,y&&(me=he,he=r&&!I?r.totalProgress():je)),p&&c&&!In&&!yd&&Ni&&(!je&&Ae<Pe+(Pe-Ne)/(Ln()-of)*p?je=1e-4:je===1&&Te>Pe+(Pe-Ne)/(Ln()-of)*p&&(je=.9999)),je!==Nt&&P.enabled){if(Kt=P.isActive=!!je&&je<1,Ft=!!Nt&&Nt<1,Ct=Kt!==Ft,nn=Ct||!!je!=!!Nt,P.direction=je>Nt?1:-1,P.progress=je,nn&&!In&&(Et=je&&!Nt?0:je===1?1:Nt===1?2:3,I&&(Mt=!Ct&&O[Et+1]!=="none"&&O[Et+1]||O[Et],ii=r&&(Mt==="complete"||Mt==="reset"||Mt in r))),R&&(Ct||ii)&&(ii||h||!r)&&(Nn(R)?R(P):P.getTrailing(R).forEach(function(ri){return ri.endAnimation()})),I||(H&&!In&&!yd?(H._dp._time-H._start!==H._time&&H.render(H._dp._time-H._start),H.resetTo?H.resetTo("totalProgress",je,r._tTime/r._tDur):(H.vars.totalProgress=je,H.invalidate().restart())):r&&r.totalProgress(je,!!(In&&(le||oe)))),c){if(oe&&m&&(Ye.style[m+C.os2]=ye),!G)pe(lf(ut+Be*je));else if(nn){if(Mn=!oe&&je>Nt&&Te+1>Pe&&Pe+1>=hr(L,C),T)if(!oe&&(Kt||Mn)){var Ht=Br(c,!0),Jt=Pe-Ae;BS(c,Tt,Ht.top+(C===jt?Jt:0)+fn,Ht.left+(C===jt?0:Jt)+fn)}else BS(c,Ye);Da(Kt||Mn?tt:F),B&&je<1&&Kt||pe(ut+(je===1&&!Mn?Be:0))}}y&&!$.tween&&!In&&!yd&&N.restart(!0),a&&(Ct||b&&je&&(je<1||!Sg))&&xf(a.targets).forEach(function(ri){return ri.classList[Kt||b?"add":"remove"](a.className)}),o&&!I&&!oe&&o(P),nn&&!In?(I&&(ii&&(Mt==="complete"?r.pause().totalProgress(1):Mt==="reset"?r.restart(!0).pause():Mt==="restart"?r.restart(!0):r[Mt]()),o&&o(P)),(Ct||!Sg)&&(f&&Ct&&wa(P,f),q[Et]&&wa(P,q[Et]),b&&(je===1?P.kill(!1,1):q[Et]=0),Ct||(Et=je===1?1:3,q[Et]&&wa(P,q[Et]))),S&&!Kt&&Math.abs(P.getVelocity())>(ff(S)?S:2500)&&(sf(P.callbackAnimation),H?H.progress(1):sf(r,Mt==="reverse"?1:!je,1))):I&&o&&!In&&o(P)}if(ce){var rn=x?Pe/x.duration()*(x._caScrollDist||0):Pe;M(rn+(X._isFlipped?1:0)),ce(rn)}Se&&Se(-Pe/x.duration()*(x._caScrollDist||0))}},P.enable=function(oe,we){P.enabled||(P.enabled=!0,pn(L,"resize",uf),D||pn(L,"scroll",Ea),te&&pn(i,"refreshInit",te),oe!==!1&&(P.progress=J=0,de=Ne=K=ne()),we!==!1&&P.refresh())},P.getTween=function(oe){return oe&&$?$.tween:H},P.setPositions=function(oe,we,ae,Pe){if(x){var ct=x.scrollTrigger,je=x.duration(),Nt=ct.end-ct.start;oe=ct.start+Nt*oe/je,we=ct.start+Nt*we/je}P.refresh(!1,!1,{start:RS(oe,ae&&!!P._startClamp),end:RS(we,ae&&!!P._endClamp)},Pe),P.update()},P.adjustPinSpacing=function(oe){if(E&&oe){var we=E.indexOf(C.d)+1;E[we]=parseFloat(E[we])+oe+fn,E[1]=parseFloat(E[1])+oe+fn,Da(E)}},P.disable=function(oe,we){if(oe!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,we||H&&H.pause(),se=0,fe&&(fe.uncache=1),te&&hn(i,"refreshInit",te),N&&(N.pause(),$.tween&&$.tween.kill()&&($.tween=0)),!D)){for(var ae=lt.length;ae--;)if(lt[ae].scroller===L&&lt[ae]!==P)return;hn(L,"resize",uf),D||hn(L,"scroll",Ea)}},P.kill=function(oe,we){P.disable(oe,we),H&&!we&&H.kill(),l&&delete Pg[l];var ae=lt.indexOf(P);ae>=0&&lt.splice(ae,1),ae===Xn&&Pd>0&&Xn--,ae=0,lt.forEach(function(Pe){return Pe.scroller===P.scroller&&(ae=1)}),ae||qn||Ts||(P.scroll.rec=0),r&&(r.scrollTrigger=null,oe&&r.revert({kill:!1}),we||r.kill()),Ie&&[Ie,Ge,X,Xe].forEach(function(Pe){return Pe.parentNode&&Pe.parentNode.removeChild(Pe)}),gf===P&&(gf=0),c&&(fe&&(fe.uncache=1),ae=0,lt.forEach(function(Pe){return Pe.pin===c&&ae++}),ae||(fe.spacer=0)),n.onKill&&n.onKill(P)},lt.push(P),P.enable(!1,!1),_e&&_e(P),r&&r.add&&!qe){var ue=P.update;P.update=function(){P.update=ue,st.cache++,Ae||Te||P.refresh()},Ue.delayedCall(.01,P.update),qe=.01,Ae=Te=0}else P.refresh();c&&gL()},i.register=function(n){return Ca||(Ue=n||ZS(),YS()&&window.document&&i.enable(),Ca=af),Ca},i.defaults=function(n){if(n)for(var r in n)bd[r]=n[r];return bd},i.disable=function(n,r){af=0,lt.forEach(function(o){return o[r?"kill":"disable"](n)}),hn(ft,"wheel",Ea),hn(wt,"scroll",Ea),clearInterval(_d),hn(wt,"touchcancel",dr),hn(Tt,"touchstart",dr),Sd(hn,wt,"pointerdown,touchstart,mousedown",PS),Sd(hn,wt,"pointerup,touchend,mouseup",DS),Ld.kill(),vd(hn);for(var s=0;s<st.length;s+=3)Md(hn,st[s],st[s+1]),Md(hn,st[s],st[s+2])},i.enable=function(){if(ft=window,wt=document,yi=wt.documentElement,Tt=wt.body,Ue){if(xf=Ue.utils.toArray,cf=Ue.utils.clamp,Cg=Ue.core.context||dr,vg=Ue.core.suppressOverwrites||dr,Ng=ft.history.scrollRestoration||"auto",Dg=ft.pageYOffset||0,Ue.core.globals("ScrollTrigger",i),Tt){af=1,Pa=document.createElement("div"),Pa.style.height="100vh",Pa.style.position="absolute",rM(),fL(),Yt.register(Ue),i.isTouch=Yt.isTouch,bs=Yt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Eg=Yt.isTouch===1,pn(ft,"wheel",Ea),Lg=[ft,wt,yi,Tt],Ue.matchMedia?(i.matchMedia=function(u){var h=Ue.matchMedia(),d;for(d in u)h.add(d,u[d]);return h},Ue.addEventListener("matchMediaInit",function(){nM(),zg()}),Ue.addEventListener("matchMediaRevert",function(){return tM()}),Ue.addEventListener("matchMedia",function(){lo(0,1),mo("matchMedia")}),Ue.matchMedia().add("(orientation: portrait)",function(){return bg(),bg})):console.warn("Requires GSAP 3.11.0 or later"),bg(),pn(wt,"scroll",Ea);var n=Tt.hasAttribute("style"),r=Tt.style,s=r.borderTopStyle,o=Ue.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=Br(Tt),jt.m=Math.round(a.top+jt.sc())||0,Dn.m=Math.round(a.left+Dn.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(Tt.setAttribute("style",""),Tt.removeAttribute("style")),_d=setInterval(NS,250),Ue.delayedCall(.5,function(){return yd=0}),pn(wt,"touchcancel",dr),pn(Tt,"touchstart",dr),Sd(pn,wt,"pointerdown,touchstart,mousedown",PS),Sd(pn,wt,"pointerup,touchend,mouseup",DS),Ag=Ue.utils.checkPrefix("transform"),Dd.push(Ag),Ca=Ln(),Ld=Ue.delayedCall(.2,lo).pause(),Ra=[wt,"visibilitychange",function(){var u=ft.innerWidth,h=ft.innerHeight;wt.hidden?(AS=u,ES=h):(AS!==u||ES!==h)&&uf()},wt,"DOMContentLoaded",lo,ft,"load",lo,ft,"resize",uf],vd(pn),lt.forEach(function(u){return u.enable(0,1)}),l=0;l<st.length;l+=3)Md(hn,st[l],st[l+1]),Md(hn,st[l],st[l+2])}else if(wt){var f=function u(){i.enable(),wt.removeEventListener("DOMContentLoaded",u)};wt.addEventListener("DOMContentLoaded",f)}}},i.config=function(n){"limitCallbacks"in n&&(Sg=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(_d)||(_d=r)&&setInterval(NS,r),"ignoreMobileResize"in n&&(Eg=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(vd(hn)||vd(pn,n.autoRefreshEvents||"none"),WS=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=Hn(n),o=st.indexOf(s),a=ho(s);~o&&st.splice(o,a?6:2),r&&(a?Zi.unshift(ft,r,Tt,r,yi,r):Zi.unshift(s,r))},i.clearMatchMedia=function(n){lt.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var o=(_i(n)?Hn(n):n).getBoundingClientRect(),a=o[s?fo:uo]*r||0;return s?o.right-a>0&&o.left+a<ft.innerWidth:o.bottom-a>0&&o.top+a<ft.innerHeight},i.positionInViewport=function(n,r,s){_i(n)&&(n=Hn(n));var o=n.getBoundingClientRect(),a=o[s?fo:uo],l=r==null?a/2:r in Fd?Fd[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/ft.innerWidth:(o.top+l)/ft.innerHeight},i.killAll=function(n){if(lt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=po.killAll||[];po={},r.forEach(function(s){return s()})}},i})();ot.version="3.15.1";ot.saveStyles=function(i){return i?xf(i).forEach(function(e){if(e&&e.style){var t=xi.indexOf(e);t>=0&&xi.splice(t,5),xi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ue.core.getCache(e),Cg())}}):xi};ot.revert=function(i,e){return zg(!i,e)};ot.create=function(i,e){return new ot(i,e)};ot.refresh=function(i){return i?uf(!0):(Ca||ot.register())&&lo(!0)};ot.update=function(i){return++st.cache&&kr(i===!0?2:0)};ot.clearScrollMemory=iM;ot.maxScroll=function(i,e){return hr(i,e?Dn:jt)};ot.getScrollFunc=function(i,e){return Or(Hn(i),e?Dn:jt)};ot.getById=function(i){return Pg[i]};ot.getAll=function(){return lt.filter(function(i){return i.vars.id!=="ScrollSmoother"})};ot.isScrolling=function(){return!!Ni};ot.snapDirectional=kg;ot.addEventListener=function(i,e){var t=po[i]||(po[i]=[]);~t.indexOf(e)||t.push(e)};ot.removeEventListener=function(i,e){var t=po[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};ot.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,o=function(f,u){var h=[],d=[],c=Ue.delayedCall(r,function(){u(h,d),h=[],d=[]}).pause();return function(m){h.length||c.restart(!0),h.push(m.trigger),d.push(m),s<=h.length&&c.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Nn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Nn(s)&&(s=s(),pn(ot,"refresh",function(){return s=e.batchMax()})),xf(i).forEach(function(l){var f={};for(a in n)f[a]=n[a];f.trigger=l,t.push(ot.create(f))}),t};zS=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},wg=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Yt.isTouch?" pinch-zoom":""):"none",e===yi&&i(Tt,t)},Ed={auto:1,scroll:1},SL=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Ue.core.getCache(s),a=Ln(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Tt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Ed[(l=Li(s)).overflowY]||Ed[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!ho(s)&&(Ed[(l=Li(s)).overflowY]||Ed[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},oM=function(e,t,n,r){return Yt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&SL,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&pn(wt,Yt.eventTypes[0],GS,!1,!0)},onDisable:function(){return hn(wt,Yt.eventTypes[0],GS,!0)}})},ML=/(input|label|select|textarea)/i,GS=function(e){var t=ML.test(e.target.tagName);(t||VS)&&(e._gsapAllow=!0,VS=t)},bL=function(e){ao(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,f=Hn(e.target)||yi,u=Ue.core.globals().ScrollSmoother,h=u&&u.get(),d=bs&&(e.content&&Hn(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),c=Or(f,jt),m=Or(f,Dn),_=1,p=(Yt.isTouch&&ft.visualViewport?ft.visualViewport.scale*ft.visualViewport.width:ft.outerWidth)/ft.innerWidth,g=0,v=Nn(r)?function(){return r(a)}:function(){return r||2.8},b,y,T=oM(f,e.type,!0,s),w=function(){return y=!1},x=dr,S=dr,R=function(){l=hr(f,jt),S=cf(bs?1:0,l),n&&(x=cf(0,hr(f,Dn))),b=co},C=function(){d._gsap.y=lf(parseFloat(d._gsap.y)+c.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",c.offset=c.cacheID=0},I=function(){if(y){requestAnimationFrame(w);var Z=lf(a.deltaY/2),z=S(c.v-Z);if(d&&z!==c.v+c.offset){c.offset=z-c.v;var P=lf((parseFloat(d&&d._gsap.y)||0)-c.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",d._gsap.y=P+"px",c.cacheID=st.cache,kr()}return!0}c.offset&&C(),y=!0},L,V,D,G,q=function(){R(),L.isActive()&&L.vars.scrollY>l&&(c()>l?L.progress(1)&&c(l):L.resetTo("scrollY",l))};return d&&Ue.set(d,{y:"+=0"}),e.ignoreCheck=function(O){return bs&&O.type==="touchmove"&&I(O)||_>1.05&&O.type!=="touchstart"||a.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){y=!1;var O=_;_=lf((ft.visualViewport&&ft.visualViewport.scale||1)/p),L.pause(),O!==_&&wg(f,_>1.01?!0:n?!1:"x"),V=m(),D=c(),R(),b=co},e.onRelease=e.onGestureStart=function(O,Z){if(c.offset&&C(),!Z)G.restart(!0);else{st.cache++;var z=v(),P,te;n&&(P=m(),te=P+z*.05*-O.velocityX/.227,z*=zS(m,P,te,hr(f,Dn)),L.vars.scrollX=x(te)),P=c(),te=P+z*.05*-O.velocityY/.227,z*=zS(c,P,te,hr(f,jt)),L.vars.scrollY=S(te),L.invalidate().duration(z).play(.01),(bs&&L.vars.scrollY>=l||P>=l-1)&&Ue.to({},{onUpdate:q,duration:z})}o&&o(O)},e.onWheel=function(){L._ts&&L.pause(),Ln()-g>1e3&&(b=0,g=Ln())},e.onChange=function(O,Z,z,P,te){if(co!==b&&R(),Z&&n&&m(x(P[2]===Z?V+(O.startX-O.x):m()+Z-P[1])),z){c.offset&&C();var ve=te[2]===z,Le=ve?D+O.startY-O.y:c()+z-te[1],K=S(Le);ve&&Le!==K&&(D+=K-Le),c(K)}(z||Z)&&kr()},e.onEnable=function(){wg(f,n?!1:"x"),ot.addEventListener("refresh",q),pn(ft,"resize",q),c.smooth&&(c.target.style.scrollBehavior="auto",c.smooth=m.smooth=!1),T.enable()},e.onDisable=function(){wg(f,!0),hn(ft,"resize",q),ot.removeEventListener("refresh",q),T.kill()},e.lockAxis=e.lockAxis!==!1,a=new Yt(e),a.iOS=bs,bs&&!c()&&c(1),bs&&Ue.ticker.add(dr),G=a._dc,L=Ue.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:sM(c,c(),function(){return L.pause()})},onUpdate:kr,onComplete:G.vars.onComplete}),a};ot.sort=function(i){if(Nn(i))return lt.sort(i);var e=ft.pageYOffset||0;return ot.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ft.innerHeight}),lt.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ot.observe=function(i){return new Yt(i)};ot.normalizeScroll=function(i){if(typeof i>"u")return Wn;if(i===!0&&Wn)return Wn.enable();if(i===!1){Wn&&Wn.kill(),Wn=i;return}var e=i instanceof Yt?i:bL(i);return Wn&&Wn.target===e.target&&Wn.kill(),ho(e.target)&&(Wn=e),e};ot.core={_getVelocityProp:xd,_inputObserver:oM,_scrollers:st,_proxies:Zi,bridge:{ss:function(){Ni||mo("scrollStart"),Ni=Ln()},ref:function(){return In}}};ZS()&&Ue.registerPlugin(ot)});function lM(i,e){let t=0;for(let n=0;n<i.length;n++){let r=i[n][e];r!==null&&r>t&&(t=r)}return t}var Ud,fM=k(()=>{Ud=class{constructor(e){this.stop=()=>{for(let n of this.animations)n.stop()};let t=new Set;for(let n of e)n&&t.add(n.grouped||n);this.animations=[...t]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(n=>n.attachTimeline(e));return()=>{t.forEach((n,r)=>{n&&n(),this.animations[r].stop()})}}get time(){return this.getAll("time")}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll("speed")}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return lM(this.animations,"duration")}get iterationDuration(){return lM(this.animations,"iterationDuration")}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}}});var La,uM=k(()=>{fM();La=class extends Ud{then(e,t){return this.finished.finally(e).then(()=>{})}}});function Vg(i,e){i.indexOf(e)===-1&&i.push(e)}function zr(i,e){let t=i.indexOf(e);t>-1&&i.splice(t,1)}var Gg=k(()=>{});var vi,cM=k(()=>{vi=(i,e,t)=>t>e?e:t<i?i:t});var yn,dM=k(()=>{yn={}});var yf,hM=k(()=>{yf=i=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(i)});var go,pM=k(()=>{go=i=>typeof i=="object"&&i!==null});var vf,mM=k(()=>{vf=i=>/^0[^.\s]+$/u.test(i)});function Hg(i){let e;return()=>(e===void 0&&(e=i()),e)}var gM=k(()=>{});var Vr,Bd=k(()=>{Vr=i=>i});var Sf,xM=k(()=>{Sf=(...i)=>i.reduce((e,t)=>n=>t(e(n)))});var xo,_M=k(()=>{xo=(i,e,t)=>{let n=e-i;return n?(t-i)/n:1}});var Na,yM=k(()=>{Gg();Na=class{constructor(){this.subscriptions=[]}add(e){return Vg(this.subscriptions,e),()=>this.remove(e)}remove(e){zr(this.subscriptions,e)}notify(e,t,n){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](e,t,n);else for(let s=0;s<r;s++){let o=this.subscriptions[s];o&&o(e,t,n)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}});var vn,Si,vM=k(()=>{vn=i=>i*1e3,Si=i=>i/1e3});var Wg,SM=k(()=>{Wg=(i,e)=>e?i*(1e3/e):0});var MM,bM=k(()=>{MM=(i,e,t)=>{let n=e-i;return((t-i)%n+n)%n+i}});function ws(i,e,t,n){return i===e&&t===n?Vr:r=>{let s=0,o=1,a=r;for(let l=0;;l++){a>=s&&a<=o||(a=(s+o)/2);let f=Xg(a,i,t)-r;if(f*f<1e-28||l===40)break;f>0?o=a:s=a,a-=f*1e-7/(Xg(a+1e-7,i,t)-r-f)}return Xg(a,e,n)}}var Xg,kd=k(()=>{Bd();Xg=(i,e,t)=>i*(3*(1-i)*((1-i)*e+i*t)+i*i)});var zd,qg=k(()=>{zd=i=>e=>e<=.5?i(2*e)/2:(2-i(2*(1-e)))/2});var _o,Vd=k(()=>{_o=i=>e=>1-i(1-e)});var Yg,Mf,TM,Zg=k(()=>{kd();qg();Vd();Yg=ws(.33,1.53,.69,.99),Mf=_o(Yg),TM=zd(Mf)});var wM,AM=k(()=>{Zg();wM=i=>i>=1?1:(i*=2)<1?.5*Mf(i):.5*(2-Math.pow(2,-10*(i-1)))});var Gd,EM,CM,RM=k(()=>{qg();Vd();Gd=i=>1-Math.sin(Math.acos(i)),EM=_o(Gd),CM=zd(Gd)});var Kg,Jg,Fa,$g=k(()=>{kd();Kg=ws(.42,0,1,1),Jg=ws(0,0,.58,1),Fa=ws(.42,0,.58,1)});var Gr,Qg=k(()=>{Gr=i=>Array.isArray(i)&&typeof i[0]!="number"});function bf(i,e){return Gr(i)?i[MM(0,i.length,e)]:i}var PM=k(()=>{bM();Qg()});var yo,jg=k(()=>{yo=i=>Array.isArray(i)&&typeof i[0]=="number"});var TL,wL,Hr,DM=k(()=>{Bd();AM();Zg();RM();kd();$g();jg();TL={linear:Vr,easeIn:Kg,easeInOut:Fa,easeOut:Jg,circIn:Gd,circInOut:CM,circOut:EM,backIn:Mf,backInOut:TM,backOut:Yg,anticipate:wM},wL=i=>typeof i=="string",Hr=i=>{if(yo(i)){typeof process<"u";let[e,t,n,r]=i;return ws(e,t,n,r)}else if(wL(i))return typeof process<"u",TL[i];return i}});var vt=k(()=>{Gg();cM();dM();hM();pM();mM();gM();Bd();xM();_M();yM();vM();SM();$g();Vd();PM();jg();Qg();DM()});var Sn,As=k(()=>{Sn={delta:0,timestamp:0,isProcessing:!1}});function AL(){Hd=void 0}var Hd,Lt,vo=k(()=>{vt();As();Lt={now:()=>(Hd===void 0&&Lt.set(Sn.isProcessing||yn.useManualTiming?Sn.timestamp:performance.now()),Hd),set:i=>{Hd=i,queueMicrotask(AL)}}});var So,Wd=k(()=>{So=i=>i.startsWith("--")});function Mo(i,e,t){So(e)?i.style.setProperty(e,t):i.style[e]=t}var IM,LM,Xd=k(()=>{Wd();IM=(i,e,t)=>i.animate(e,t),LM=(i,e,t)=>new Animation(new KeyframeEffect(i,e,t))});function Oa(i,{repeat:e,repeatType:t="loop"},n,r=1){let s,o,a=0;for(let u=0;u<i.length;u++){let h=i[u];h!==null&&(a++||(s=h),o=h)}let f=r<0||e&&t!=="loop"&&e%2===1?0:a-1;return!f||n===void 0?f?o:s:n}var ex=k(()=>{});var bo,qd=k(()=>{bo=(i,e,t=10)=>{let n="",r=Math.max(Math.round(e/t),2);for(let s=0;s<r;s++)n+=Math.round(i(s/(r-1))*1e4)/1e4+", ";return`linear(${n.substring(0,n.length-2)})`}});function Ua(i,e=50,t=2e4,n){let r=0,s=i.next(r);for(n?.push(s.value);!s.done&&r<t;)r+=e,s=i.next(r),n?.push(s.value);return r>=t?1/0:r}var Yd=k(()=>{});function To(i,e=100,t){let{keyframes:n,velocity:r}=i,s=n&&n[n.length-1]-n[0],o=t({...i,velocity:r&&s?r*e/s:r,keyframes:[0,e]}),a=Math.min(Ua(o),2e4);return{type:"keyframes",ease:l=>o.next(a*l).value/e,duration:Si(a)}}var Zd=k(()=>{vt();Yd()});function zM(i,e){if(!(i>1))return 1;let t=Math.sqrt(i*i-1),n=i-t,r=i+t,s=2*t*Math.exp(-e)*(1+e);return VM(o=>r*Math.exp(-n*o)-n*Math.exp(-r*o)-s,o=>Math.exp(-r*o)-Math.exp(-n*o),e)/e}function rx(i,e){return i*Math.sqrt(1-e*e)}function VM(i,e,t){let n=t;for(let r=1;r<OL;r++)n=n-i(n)/e(n);return n}function UL({duration:i=CL,bounce:e=BM}){let t,n,r=kM(e);i=vi(NL,FL,Si(i)),r<1?(t=f=>{let u=f*r,h=u*i,d=rx(f,r),c=Math.exp(-h);return nx-u/d*c},n=f=>{let h=f*r*i,d=r*r*f*f*i,c=Math.exp(-h),m=rx(f*f,r);return(-t(f)+nx>0?-1:1)*-d*c/m}):(t=f=>{let u=Math.exp(-f*i),h=f*i+1;return-nx+u*h},n=f=>{let u=Math.exp(-f*i),h=-f*(i*i);return u*h});let s=5/i,o=VM(t,n,s),a=o*zM(r,o*i),l=a*a;return{stiffness:l,damping:r*2*Math.sqrt(l),duration:vn(i)}}function ix(i,e){if(sx(i,e))return i}function GM(i){let e=ix(i.stiffness),t=ix(i.damping,!0),n=ix(i.mass),r={...i,stiffness:e??NM,damping:t??FM,mass:n??EL,isResolvedFromDuration:!1,isTimeDefined:(e??t??n)===void 0&&(i.duration!==void 0||i.bounce!==void 0)};if(r.isTimeDefined){if(i.visualDuration){let s=kM(i.bounce||0),o=2*Math.PI/(i.visualDuration*1.2)*zM(s,2*Math.PI/1.2);r.stiffness=o*o,r.damping=2*s*Math.sqrt(r.stiffness)}else Object.assign(r,UL(r)),r.isResolvedFromDuration=!0;(!sx(r.stiffness)||!sx(r.damping,!0))&&(r.stiffness=NM,r.damping=FM)}return r}function UM(i=RL,e=BM){let t=typeof i!="object"?{visualDuration:i,keyframes:[0,1],bounce:e}:i,n=t.keyframes[0],r=t.keyframes[t.keyframes.length-1],s={done:!1,value:n},{stiffness:o,damping:a,mass:l,duration:f,isResolvedFromDuration:u,isTimeDefined:h}=GM(t),d=x=>u?0:-Si(x),c=a/(2*Math.sqrt(o*l)),m=Si(Math.sqrt(o/l)),_=c*m,p={target:r,delta:r-n,velocity:d(t.velocity)||0,restSpeed:0,restDelta:0},g=()=>{let x=Math.abs(p.delta)<5;p.restSpeed=t.restSpeed||(x?PL:DL),p.restDelta=t.restDelta||(x?IL:LL)};g();let v,b,y;if(c<1){let x=rx(m,c),S={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};y=()=>{S.A=(p.velocity+_*p.delta)/x,S.sinC=_*S.A+p.delta*x,S.cosC=_*p.delta-S.A*x};let R=C=>{C!==S.t&&(S.t=C,S.env=Math.exp(-_*C),S.sin=Math.sin(x*C),S.cos=Math.cos(x*C))};v=C=>(R(C),p.target-S.env*(S.A*S.sin+p.delta*S.cos)),b=C=>(R(C),S.env*(S.sinC*S.sin+S.cosC*S.cos))}else if(c===1){let x={C:0};y=()=>{x.C=p.velocity+m*p.delta},v=S=>p.target-Math.exp(-m*S)*(p.delta+x.C*S),b=S=>Math.exp(-m*S)*(m*x.C*S-p.velocity)}else{let x=m*Math.sqrt(c*c-1),S=_-x,R=_+x,C=x<1||h?1/0:300/x,I=(V,D)=>Math.exp(D>C?(_-V)*C-_*D:-V*D),L={S:0,F:0};y=()=>{let V=(p.velocity+_*p.delta)/x;L.S=(p.delta+V)/2,L.F=(p.delta-V)/2},v=V=>p.target-L.S*I(S,V)-L.F*I(R,V),b=V=>S*L.S*I(S,V)+R*L.F*I(R,V)}y();let T=u&&f||null,w={calculatedDuration:T,retarget:(x,S)=>{p.target=x[x.length-1],p.delta=p.target-x[0],p.velocity=d(S),t.restSpeed&&t.restDelta||g(),w.calculatedDuration=T,s.done=!1,y()},velocity:x=>vn(b(x)),next:x=>{let S=v(x);if(u)s.done=x>=f;else{let R=vn(b(x));s.done=Math.abs(R)<=p.restSpeed&&Math.abs(p.target-S)<=p.restDelta}return s.value=s.done?p.target:S,s},toString:()=>{let x=Math.min(Ua(w),2e4),S=bo(R=>w.next(x*R).value,x,30);return x+"ms "+S}};return w}var NM,FM,EL,CL,BM,RL,PL,DL,IL,LL,NL,FL,OM,kM,OL,nx,sx,Fi,Tf=k(()=>{vt();qd();Yd();Zd();NM=100,FM=10,EL=1,CL=800,BM=.3,RL=.3,PL=.01,DL=2,IL=.005,LL=.5,NL=.01,FL=10,OM=.05,kM=i=>i<0?1/Math.max(1+i,OM):Math.max(1-i,OM);OL=12;nx=.001;sx=(i,e)=>(e?i>=0:i>0)&&i<1/0;Fi=Object.assign(UM,{applyToOptions:i=>{let e=To(i,100,UM);return i.ease=e.ease,i.duration=vn(e.duration),i.type="keyframes",i}})});function wo({keyframes:i,velocity:e=0,power:t=.8,timeConstant:n=325,bounceDamping:r=10,bounceStiffness:s=500,modifyTarget:o,min:a,max:l,restDelta:f=.5,restSpeed:u}){let h=i[0],d={done:!1,value:h},c=x=>x<a||x>l,m=x=>a===void 0?l:l===void 0||Math.abs(a-x)<Math.abs(l-x)?a:l,_=t*e,p=h+_,g=o?o(p):p;g!==p&&(_=g-h);let v=x=>-_*Math.exp(-x/n),b=x=>{let S=v(x);d.done=Math.abs(S)<=f,d.value=d.done?g:x?g+S:h},y,T,w=x=>{c(d.value)&&(y=x,T=Fi({keyframes:[d.value,m(d.value)],velocity:-v(x)/n*1e3,damping:r,stiffness:s,restDelta:f,restSpeed:u}))};return w(0),{calculatedDuration:null,next:x=>{let S=!1;return!T&&y===void 0&&(S=!0,b(x),w(x)),y!==void 0&&x>=y?T.next(x-y):(!S&&b(x),d)}}}var ox=k(()=>{Tf()});var Kd,HM=k(()=>{Kd=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"]});function WM(i){let e=new Set,t=new Set,n=!1,r=!1,s,o=new Set,a;function l(u){o.has(u)&&(t.add(u),i());try{(s=u)(a)}catch(h){queueMicrotask(()=>{throw h})}}let f={schedule:(u,h=!1,d=!1)=>{let c=d&&n,m=c?e:t;return h&&o.add(u),c&&u!==s&&m.delete(u),m.add(u),u},cancel:u=>{t.delete(u),o.delete(u)},process:u=>{if(a=u,n){r=!0;return}n=!0;let h=e;e=t,t=h,e.forEach(l),e.clear(),s=void 0,n=!1,r&&(r=!1,f.process(u))}};return f}var XM=k(()=>{});function qM(i,e,t={delta:0,timestamp:0,isProcessing:!1}){let n=!1,r=!0,s=()=>n=!0,o={},a={};for(let b of Kd){let y=o[b]=WM(s);a[b]=(T,w=!1,x=!1)=>(n||g(),y.schedule(T,w,x))}let{setup:l,read:f,resolveKeyframes:u,preUpdate:h,update:d,preRender:c,render:m,postRender:_}=o,p=()=>{let b=yn.useManualTiming,y=b?t.timestamp:performance.now();n=!1,b||(t.delta=r?1e3/60:Math.max(Math.min(y-t.timestamp,BL),1)),t.timestamp=y,t.isProcessing=!0,l.process(t),f.process(t),u.process(t),h.process(t),d.process(t),c.process(t),m.process(t),_.process(t),t.isProcessing=!1,n&&e&&(r=!1,i(p))},g=()=>{n=!0,r=!0,t.isProcessing||i(p)};return{schedule:a,cancel:b=>{for(let y=0;y<Kd.length;y++)o[Kd[y]].cancel(b)},state:t,steps:o}}var BL,YM=k(()=>{vt();HM();XM();BL=40});var ZM,tn,KM,Wr=k(()=>{vt();YM();As();ZM=qM(typeof requestAnimationFrame<"u"?requestAnimationFrame:Vr,!0,Sn),tn=ZM.schedule,KM=ZM.cancel});var JM,$M=k(()=>{vo();As();Wr();JM=i=>{let e=({timestamp:t})=>i(t);return{start:(t=!0)=>tn.update(e,t),stop:()=>KM(e),now:()=>Sn.isProcessing?Sn.timestamp:Lt.now()}}});var pr,wf=k(()=>{pr=i=>Math.round(i*1e5)/1e5});function Jd(i){return typeof i!="string"?!1:i.split("/*")[0].includes("var(--")}var kL,zL,Ba,VL,$d=k(()=>{kL=i=>e=>typeof e=="string"&&e.startsWith(i),zL=kL("var(--"),Ba=i=>zL(i)?VL.test(i.split("/*")[0].trim()):!1,VL=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu});var ax,Qd,Xr,Af,Ao=k(()=>{vt();ax=i=>typeof i=="number",Qd={test:ax,parse:parseFloat,transform:i=>i},Xr={test:ax,parse:parseFloat,transform:i=>vi(0,1,i)},Af={test:ax,parse:parseFloat,transform:i=>i,default:1}});var jd,lx=k(()=>{jd=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu});var QM,jM=k(()=>{QM=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu});var ka,eh,th=k(()=>{lx();jM();ka=(i,e)=>t=>!!(typeof t=="string"&&QM.test(t)&&t.startsWith(i)||e&&t!=null&&Object.prototype.hasOwnProperty.call(t,e)),eh=(i,e,t)=>n=>{if(typeof n!="string")return n;let[r,s,o,a]=n.match(jd);return{[i]:parseFloat(r),[e]:parseFloat(s),[t]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}}});var fx,ux,Es,nh=k(()=>{vt();Ao();wf();th();fx={test:i=>typeof i=="number",parse:parseFloat,transform:i=>Math.round(vi(0,255,i))},ux=({red:i,green:e,blue:t,alpha:n=1})=>"rgba("+fx.transform(i)+", "+fx.transform(e)+", "+fx.transform(t)+", "+pr(Xr.transform(n))+")",Es={test:ka("rgb","red"),parse:eh("red","green","blue"),transform:ux}});function GL(i){let e=i.length>5?2:1,t=ih(i,3,e);return{red:parseInt(ih(i,0,e),16),green:parseInt(ih(i,1,e),16),blue:parseInt(ih(i,2,e),16),alpha:t?parseInt(t,16)/255:1}}var ih,Ef,cx=k(()=>{nh();th();ih=(i,e,t)=>{let n=i.substring(1+e*t,1+(e+1)*t);return t>1?n:n+n};Ef={test:ka("#"),parse:GL,transform:ux}});var Cf,Ki,Cs,Oe,eb,tb,dx,Eo=k(()=>{Cf=i=>({test:e=>typeof e=="string"&&e.endsWith(i)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${i}`}),Ki=Cf("deg"),Cs=Cf("%"),Oe=Cf("px"),eb=Cf("vh"),tb=Cf("vw"),dx={...Cs,parse:i=>Cs.parse(i)/100,transform:i=>Cs.transform(i*100)}});var Rs,hx=k(()=>{Ao();Eo();wf();th();Rs={test:ka("hsl","hue"),parse:eh("hue","saturation","lightness"),transform:({hue:i,saturation:e,lightness:t,alpha:n=1})=>"hsla("+Math.round(i)+", "+Cs.transform(pr(e))+", "+Cs.transform(pr(t))+", "+pr(Xr.transform(n))+")"}});var Ji,px=k(()=>{cx();hx();nh();Ji={test:i=>Es.test(i)||Ef.test(i)||Rs.test(i),parse:i=>Es.test(i)?Es.parse(i):Rs.test(i)?Rs.parse(i):Ef.parse(i),transform:i=>typeof i=="string"?i:i.hasOwnProperty("red")?Es.transform(i):Rs.transform(i),getAnimatableNone:i=>{let e=Ji.parse(i);return e.alpha=0,Ji.transform(e)}}});function XL(i){return isNaN(i)&&typeof i=="string"&&mx(i)}function mx(i){let e=i.toString();return HL.test(e)||WL.test(e)}function za(i){let e=i.toString(),t=[],n={color:[],number:[],var:[]},r=[],s=0,a=e.replace(ZL,l=>(Ji.test(l)?(n.color.push(s),r.push(rb),t.push(Ji.parse(l))):l.startsWith(YL)?(n.var.push(s),r.push(qL),t.push(l)):(n.number.push(s),r.push(ib),t.push(parseFloat(l))),++s,nb)).split(nb);return{values:t,split:a,indexes:n,types:r}}function KL(i){return za(i).values}function rh({split:i,types:e}){let t=i.length;return n=>{let r="";for(let s=0;s<t;s++)if(r+=i[s],n[s]!==void 0){let o=e[s];o===ib?r+=pr(n[s]):o===rb?r+=Ji.transform(n[s]):r+=n[s]}return r}}function JL(i){return rh(za(i))}function QL(i){let e=za(i);return rh(e)(e.values.map((n,r)=>$L(n,e.split[r])))}var HL,WL,ib,rb,qL,YL,nb,ZL,$L,Mi,Ps=k(()=>{px();wf();HL=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,WL=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;ib="number",rb="color",qL="var",YL="var(",nb="${}",ZL=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;$L=(i,e)=>typeof i=="number"?e?.trim().endsWith("/")?i:0:Ji.test(i)?Ji.getAnimatableNone(i):i;Mi={test:XL,parse:KL,createTransformer:JL,getAnimatableNone:QL}});function gx(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*(2/3-t)*6:i}function sb({hue:i,saturation:e,lightness:t,alpha:n}){i/=360,e/=100,t/=100;let r=0,s=0,o=0;if(!e)r=s=o=t;else{let a=t<.5?t*(1+e):t+e-t*e,l=2*t-a;r=gx(l,a,i+1/3),s=gx(l,a,i),o=gx(l,a,i-1/3)}return{red:Math.round(r*255),green:Math.round(s*255),blue:Math.round(o*255),alpha:n}}var ob=k(()=>{});function Va(i,e){return t=>t>0?e:i}var xx=k(()=>{});var $i,_x,Ga=k(()=>{$i=(i,e,t)=>i+(e-i)*t,_x=(i,e)=>t=>$i(i,e,t)});function ab(i){let e=e2(i);if(!e)return!1;let t=e.parse(i);return e===Rs&&(t=sb(t)),t}var yx,jL,e2,vx,lb=k(()=>{cx();hx();ob();nh();xx();Ga();yx=(i,e,t)=>{let n=i*i,r=t*(e*e-n)+n;return r<0?0:Math.sqrt(r)},jL=[Ef,Es,Rs],e2=i=>jL.find(e=>e.test(i));vx=(i,e)=>{let t=ab(i),n=ab(e);if(!t||!n)return Va(i,e);let r={...t};return s=>(r.red=yx(t.red,n.red,s),r.green=yx(t.green,n.green,s),r.blue=yx(t.blue,n.blue,s),r.alpha=$i(t.alpha,n.alpha,s),Es.transform(r))}});function fb(i,e){return sh.has(i)?t=>t<=0?i:e:t=>t>=1?e:i}var sh,ub=k(()=>{sh=new Set(["none","hidden"])});function oh(i){return typeof i=="number"?_x:typeof i=="string"?Ba(i)?Va:Ji.test(i)?vx:i2:Array.isArray(i)?cb:typeof i=="object"?Ji.test(i)?vx:t2:Va}function cb(i,e){let t=[...i],n=t.length,r=i.map((s,o)=>oh(s)(s,e[o]));return s=>{for(let o=0;o<n;o++)t[o]=r[o](s);return t}}function t2(i,e){let t={...i,...e},n={};for(let r in t)i[r]!==void 0&&e[r]!==void 0&&(n[r]=oh(i[r])(i[r],e[r]));return r=>{for(let s in n)t[s]=n[s](r);return t}}function n2(i,e){let t=[],n={color:0,var:0,number:0};for(let r=0;r<e.values.length;r++){let s=e.types[r],o=i.indexes[s][n[s]],a=i.values[o]??0;t[r]=a,n[s]++}return t}var i2,db=k(()=>{vt();$d();px();Ps();lb();xx();Ga();ub();i2=(i,e)=>{let t=za(i),n=za(e);return t.indexes.var.length===n.indexes.var.length&&t.indexes.color.length===n.indexes.color.length&&t.indexes.number.length>=n.indexes.number.length?sh.has(i)&&!n.values.length||sh.has(e)&&!t.values.length?fb(i,e):Sf(cb(n2(t,n),n.values),rh(n)):Va(i,e)}});function r2(i,e){let t=hb.exec(i);if(!t)return;let n=hb.exec(e);if(!n||t[2]!==n[2])return;let r=t[2],s=parseFloat(t[1]),o=parseFloat(n[1]);return a=>pr($i(s,o,a))+r}function Ha(i,e,t){if(typeof i=="number"&&typeof e=="number"&&typeof t=="number")return $i(i,e,t);if(typeof i=="string"&&typeof e=="string"){let r=r2(i,e);if(r)return r}return oh(i)(i,e)}var hb,ah=k(()=>{wf();db();Ga();hb=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu});function s2(i,e,t){let n=[],r=yn.mix||Ha,s=i.length-1;for(let o=0;o<s;o++){let a=t?.(i[o],i[o+1])||r(i[o],i[o+1]);if(e){let l=Array.isArray(e)?e[o]||Vr:e;a=Sf(l,a)}n.push(a)}return n}function pb(i,e,{clamp:t=!0,ease:n,mixer:r}={}){let s=i.length;if(s===1)return()=>e[0];if(s===2&&e[0]===e[1])return()=>e[1];let o=i[0]===i[1];i[0]>i[s-1]&&(i=[...i].reverse(),e=[...e].reverse());let a=s2(e,n,r),l=a.length,f=u=>{if(o&&u<i[0])return e[0];let h=0;if(l>1)for(;h<i.length-2&&!(u<i[h+1]);h++);let d=xo(i[h],i[h+1],u);return a[h](d)};return t?u=>f(vi(i[0],i[s-1],u)):f}var mb=k(()=>{vt();ah()});function Co(i){let e=[0],t=i.length-1;for(let n=1;n<=t;n++)e.push(n/t);return e}var lh=k(()=>{});function gb(i,e){return i.map(t=>t*e)}var xb=k(()=>{});function o2(i,e){return i.map(()=>e||Fa).splice(0,i.length-1)}function Oi(i){return a2(i,Ha,pb)}function a2({duration:i=300,keyframes:e,times:t,ease:n="easeInOut",mixer:r},s,o){let a=typeof e[0]=="number"?void 0:r,l=Gr(n)?n.map(Hr):Hr(n)||Fa,f={done:!1,value:e[0]},u=o?-1:0;if(o&&!a){for(let m=1;m<e.length;m++)if(e[m]!==e[m-1]){if(u>=0){u=-2;break}u=m-1}}let h=t&&t.length===e.length?t:Co(e);if(u>=0||!o){let m=h[u]*i,_=h[u+1]*i,p=e[u],g=e[u+1],v=Array.isArray(l)?l[u]:l,b=(yn.mix||s)(p,g),y=e.length-2;return{calculatedDuration:i,next:T=>(f.value=u&&T<m?b(0):u<y&&(T>=_||!i)?typeof g=="number"?g:b(1):b(v(T>=_||!i?1:T<=m?0:(T-m)/(_-m))),f.done=T>=i,f)}}let d=gb(h,i),c=o(d,e,{ease:Array.isArray(l)?l:o2(e,l),mixer:a});return{calculatedDuration:i,next:m=>(f.value=c(m),f.done=m>=i,f)}}var fh=k(()=>{vt();mb();ah();lh();xb()});function uh(i,e){let{type:t}=i;typeof t=="string"&&(i.type=t==="tween"||t==="keyframes"?e:l2[t])}var l2,Sx=k(()=>{ox();Tf();l2={decay:wo,inertia:wo,spring:Fi}});function Ro(i,e){let{options:t}=i;uh(t,Oi);let{type:n,repeat:r=0,repeatDelay:s=0,repeatType:o,velocity:a=0}=t,{keyframes:l}=t,f=n||Oi;if(e&&f===Oi&&o!=="mirror"){_b(i,t.duration??300,r,s),i.generator=void 0,i.mixKeyframes=void 0;return}if(i.mixKeyframes=void 0,f!==Oi&&typeof l[0]!="number"){let h=t.mixer?.(l[0],l[1])||Ha(l[0],l[1]);i.mixKeyframes=d=>h(d/100),l=[0,100]}let u=f(l===t.keyframes?t:{...t,keyframes:l});o==="mirror"&&(i.mirroredGenerator=f({...t,keyframes:[...l].reverse(),velocity:-a})),u.calculatedDuration===null&&(u.calculatedDuration=Ua(u)),_b(i,u.calculatedDuration,r,s),i.generator=u}function _b(i,e,t,n){i.calculatedDuration=e,i.resolvedDuration=e+n,i.totalDuration=i.resolvedDuration*(t+1)-n}function Mx(i,e,t){let{generator:n,totalDuration:r,mixKeyframes:s,mirroredGenerator:o,resolvedDuration:a}=i,{keyframes:l,repeat:f,repeatType:u,repeatDelay:h}=i.options;if(t){let _=i.delayState||(i.delayState={done:!1,value:void 0});return _.value=l[0],_}let d=e,c=n;if(f){let _=Math.min(e,r)/a,p=Math.floor(_),g=_%1;!g&&_>=1&&(g=1),g===1&&p--,p=Math.min(p,f+1),p%2&&(u==="reverse"?(g=1-g,h&&(g-=h/a)):u==="mirror"&&(c=o)),d=vi(0,1,g)*a}let m=c.next(d);return s&&(m.value=s(m.value)),m}var bx=k(()=>{vt();ah();fh();Yd();Sx()});var f2,yb,vb=k(()=>{vt();f2=40,yb=(i,e)=>e-i>f2&&!yn.useManualTiming?e:i});function u2(i,e){return{kind:i,animation:e,timestamp:Lt.now(),frameTimestamp:Sn.timestamp,frameIsProcessing:Sn.isProcessing}}function Sb(i,e,t){let n=globalThis.__MOTION_INSPECT__;if(n)try{n({...u2("animation-start",i),options:t?{...e,...t}:e})}catch{}}var Mb=k(()=>{As();vo()});var Rf,bb=k(()=>{Rf=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}}});var Wa,ch,dh=k(()=>{Wa=new WeakMap,ch={}});var Pf,c2,Ff,d2,Df,qr,Tb,Eb,ph,Do,If,mh,gh,Po,Lf,hh,wx,Nf,Tx,h2,Ax,Cb,xh,wb,Rb,Ex,Pb,Ab,yh,_h,Cx,Rx,p2,Px,m2,Of,Db,Xa,Ib,Dx,vh=k(()=>{dh();Wr();As();Pf=new Set,c2=0,Ff=(i,e)=>{e?Pf.add(i):Pf.delete(i),c2=Pf.size},d2=6,Df=new Map,qr=new Map,Tb=i=>i.size>=d2,Eb=()=>Tb(qr)||Tb(Df),ph=new Set,Do=1e3/60,If=Do,mh=0,gh=0,Po=0,Lf=0,hh=0,wx=0,Nf=0,h2=()=>Lf=performance.now(),Ax=4,Cb=()=>{let i=performance.now();if(!Po||i-Lf>500)return Nf=0;wx+=Math.max(i-Nf-Ax-1,0),Nf=i,setTimeout(Cb,Ax)},xh={computer:2e3,touch:100,max:500},Rb=()=>typeof matchMedia<"u"&&(wb||(wb=matchMedia("(pointer:coarse)"))).matches,Ex=i=>Math.max(qr.size,Df.size)>i,Pb=()=>Ex(Rb()?xh.touch:xh.computer),Ab=i=>If>Do*i&&mh>(Ex(xh.max)&&Rb()?Ex(xh.max*2)?1/0:Do:Math.max(Do,gh)/4),yh=!1,_h=0,Cx=0,Rx=30,p2=i=>i.schedule(!0),Px=i=>{yh=i,_h=12,Cx=0,i?(ph.forEach(p2),ph.clear()):Pf.forEach(Db)},m2=()=>{let{timestamp:i}=Sn;if(Po&&i-Po<500&&(If+=(Math.min(i-Po,100)-If)*.1,mh+=(Math.max(wx-hh,0)-mh)*.1,gh+=(hh-gh)*.1,Do=Math.max(4,Math.min(Do,If))),Po=i,wx=0,hh=(Lf=performance.now())-i,!Tx&&typeof MessageChannel<"u"&&typeof requestAnimationFrame<"u"){let e=new MessageChannel;Tx=e.port2,e.port1.onmessage=()=>{hh+=performance.now()-Lf,requestAnimationFrame(h2)}}Nf||(Nf=Lf,setTimeout(Cb,Ax)),Tx?.postMessage(0),!(_h&&--_h)&&(yh?Ab(1.1)?Cx=0:++Cx>=Rx&&(Rx*=2,Px(!1)):Ab(1.25)?Px(!0):Pf.forEach(Db))},Of=i=>!!(ch.mark=Dx)&&Eb()&&!yh&&Pb()&&!!ph.add(i),Db=i=>i.isScrolling||Of(i)&&i.demote(!0),Xa=i=>ph.delete(i),Ib=()=>{Df=qr,qr=new Map,Df.forEach((i,e)=>i?.animation?.state==="running"&&qr.set(e,i)),Eb()&&Pb()?m2():(Px(!0),yh=!1,_h=Po=mh=gh=0,If=Do=1e3/60,Rx=30),Df.size?tn.postRender(Ib):Po=0},Dx=(i,e)=>{if(qr.has(i)){e&&qr.set(i,e);return}qr.size||tn.postRender(Ib),qr.set(i,e)}});function Nb(i){Nx(i.parent,Lt.now());let e=i.group=i.composition.join(i);e.isJS||e.schedule(!1)}function Ix(i){let{parent:e,group:t}=i;i.isDone||e.numDone++,i.isDone=!0,i.notifyFinished(),i.onDone(),i.pooled&&Xa(i),i.plan.transition.onComplete?.(),t&&!t.isFinishing&&t.release(i),(i.native||t)&&Gb(e)}function Lx(i){let{options:e}=i;return Oa(e.keyframes,e,e.finalKeyframe,i.parent.playbackSpeed)}function g2(i){i.isStopped||(i.parent.state==="idle"||i.options.onStop?.(),i.isStopped=!0,i.resolver?.cancel(),Hb(i),y2(i.parent,i))}function x2(i,e){return i.holdTime??Math.round((e-i.startTime)*i.playbackSpeed*1e4)/1e4}function bh(i,e){for(let t of i.tracks)t.isStopped||t.options[e]?.()}function Ob(i,e,[t,n]){let{name:r,keyframes:s,times:o,delay:a}=i.options,l=Fb={[r]:s};o&&(l.offset=o),n&&(l.easing=n);let f=IM(e,l,{...t,delay:a});return mr(i.native=f,i),f}function Bf(i,e){if(i.isCancelled)return e.cancel();i.startTime!==null&&(i.state==="paused"?(e.pause(),e.currentTime=i.holdTime??0):(e.startTime=Nx(i,Lt.now()),i.holdTime===null||(e.currentTime=i.holdTime)))}function Nx(i,e){return i.startTime===i.pendingStartTime&&(i.startTime=yb(i.startTime,e)),i.pendingStartTime=void 0,i.startTime}function Ds(i,e,t){for(let n of i.tracks){let{native:r}=n;r&&!n.isStopped&&(t||!n.isScrolling)&&e(r,n)}}function Ub(i,e){let t=Lt.now(),{state:n,playbackSpeed:r}=i.parent,s=e(t);return i.value.setWithVelocity(n==="running"&&r?e(t-10):s,s,10),s}function kb(i,{calculatedDuration:e,options:t},n,r=zb(i)){return r?n*(e+(t.delay||0))/r:n}function zb(i){return i.unfollow&&vn(i.iterationDuration)}function Vb(i,e){let t=e.native,n=e.options.pseudoElement;e.native=void 0,mr(t,e,!1),Qi?.[3]===t&&(Qi=void 0);let r=(Sh.get(t)||1)-1,s=r>0;if(s&&Sh.set(t,r),s&&t.effect.setKeyframes(t.effect.getKeyframes().map(({[e.name]:o,...a})=>a)),!e.isDone&&i.startTime!==null){let o=Ub(e,a=>Bb(e,a));n||Xb(e,o)}n||s||t.cancel()}function Gb(i){i.numDone<i.tracks.length-i.numOut||(i.startTime!==null&&(i.currentTime=i.playbackSpeed<0?0:i.totalDuration,Ya(i,"finished")),i.isInterrupted||i.notifyFinished())}function Fx(i){let{driver:e=JM,startTime:t}=i.options;i.driver||(i.driver=e(r=>{i.tick(r),i.isOffloaded&&i.driver?.stop()})),bh(i,"onPlay");let n=i.driver.now();i.state==="finished"?(i.updateFinished(),i.startTime=n+(i.playbackSpeed<0?i.calculatedDuration:0)):i.holdTime!==null?i.startTime=n-i.holdTime/(i.playbackSpeed||1):i.startTime||(i.startTime=t??(i.pendingStartTime=n)),i.holdTime=null,i.state="running",i.driver.start()}function Ox(i){i.state="paused",i.updateTime(Lt.now()),i.holdTime=i.currentTime}function Za(i,e,t){for(let n of i.tracks){let{group:r}=n;!n.composition||!n.isReady||n.isStopped||n.isDone||n.scrollTimeline||(t?Nb(n):r&&!r.isJS&&r.schedule(!1,e))}}function Hb(i){let{value:e}=i;e.animation===i&&(e.animation=void 0)}function Ux(i){i.tracks.forEach(Hb)}function Bx(i){for(let e of i.tracks)e.group?.release(e)}function Ya(i,e="idle"){i.state=e,i.driver?.stop(),i.driver=void 0,i.startTime=i.holdTime=null}function Wb(i,e){if(e.pooled&&Xa(e),e.native)Vb(i,e);else if(e.isAccelerated())e.sync();else{let t=Lt.now();e.isReady&&!e.isDone&&i.startTime!==null&&e.value.updatedAt!==t&&(e.value.updatedAt=t,e.update(Bb(e,t)))}}function y2(i,e){Wb(i,e),e.group?.release(e),e.isReady||i.numPending--,e.isDone&&(e.isDone=!1,i.numDone--),i.isInterrupted=!0,i.numOut++,i.numOut===i.tracks.length&&Ya(i)}function v2(){let i=this.tracks;if(mr(this),!i[0].options.pseudoElement){for(let e of i){let t=Lx(e);e.update(t),Xb(e,t)}this.cancel()}i.forEach(e=>e.isStopped||Ix(e))}function mr(i,e,t=!0){let n=i.tracks||[];for(let r of e?[e]:n)r.pooled&&Ff(r,!!e&&t);n=e?n.filter(r=>r!==e).concat(t?e:[]):[],i.tracks=n.length?n:void 0,i.onfinish=n.length?v2:null}var Uf,Mh,qa,Qi,Fb,_2,Sh,Bb,Xb,Th=k(()=>{vt();vo();Xd();ex();ox();$M();bx();vb();Mb();bb();vh();Uf=class extends Rf{constructor(e,t,n,r,s){super(),this.parent=e,this.options=t,this.value=n,this.plan=r,this.onDone=s,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>g2(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),Ro(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state==="running"&&Nb(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??kb(this.parent,this,x2(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,n){this.generator||Ro(this);let{options:r,totalDuration:s}=this;return e-=r.delay||0,!n&&e>=s&&r.type!==wo?Oa(r.keyframes,r,t?void 0:r.finalKeyframe):Mx(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(Vb(e,this),this.generator||Ro(this),e.state==="running"&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let n=Ob(this,...t);n.playbackRate=e.playbackSpeed,Bf(e,n)}catch{}}sync(){Ub(this,e=>this.sampleAt(e,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(Lt.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===wo?this.sampleAt(Lt.now()):Lx(this)),Ix(this))}};Mh={},qa=class extends Rf{constructor(e){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,n,r){let s=new Uf(this,e,t,n,r);return this.tracks.push(s),this.numPending++,s}onTrackReady(e,t=e){Sb(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:n,totalDuration:r,options:s}=e;n>this.calculatedDuration&&(this.calculatedDuration=n);let o=r+(s.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){Fx(this),this.options.autoplay===!1?Ox(this):Za(this,!1,!0),Ds(this,e=>Bf(this,e))}pool(e,t,n){if(e.name==="transform"&&!n[0].pseudoElement&&(e.pooled=[t,n],Of(e)))return e.init();e.resolver=void 0;let r=_2(e,n),s;r&&Qi?.[0]===this&&Qi[1]===t&&Qi[2]===r?(Qi[4][e.name]=e.options.keyframes,s=Qi[3],Sh.set(s,(Sh.get(s)||1)+1),s.effect.setKeyframes(Qi[4]),mr(e.native=s,e)):(s=Ob(e,t,n),r&&s.effect.setKeyframes&&(Qi||queueMicrotask(()=>Qi=void 0),Qi=[this,t,r,s,Fb]));let{duration:o,iterations:a}=n[0];e.calculatedDuration=e.resolvedDuration=o,e.totalDuration=o*a,e.isReady=!0,this.onTrackReady(e),Bf(this,s)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;Nx(this,e);let{playbackSpeed:t,holdTime:n,totalDuration:r,tracks:s}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-r/t)),this.updateTime(e);let o=this.currentTime,a=t>=0,l=n===null,f=this.state==="finished"&&l,u=this.state==="running"&&l,h=zb(this),d=this.numPending,c=0,m=!1;for(let _=0;_<s.length;_++){let p=s[_];if(p.isDone||p.isStopped||!p.isReady)continue;let{options:g}=p,v=g.delay||0,b=p.totalDuration,y=kb(this,p,o,h)-(a?v:-v),T=a?y<0:y>b,w=f?b:Math.max(y,0);if(m||(m=!0,this.currentTime=w),p.native||!f&&!this.isCancelling&&p.isAccelerated()){d++,c++;continue}if(T&&!f&&p.value.get?.()===g.keyframes[0]&&!p.plan.transition.onUpdate&&!p.value.passiveEffect){d++;continue}p.generator||Ro(p);let x=Mx(p,w,T),{value:S}=x,R=!T&&(a?p.calculatedDuration<1/0?w>=b:x.done:w<=0),C=f||u&&R;C&&g.type!==wo&&(S=Lx(p)),p.update(S),C?Ix(p):d++}this.numOut&&(this.tracks=s.filter(_=>!_.isStopped),this.numOut=0),this.isOffloaded=d>0&&d===c,!d&&(u||f)&&this.finish()}finish(){Ya(this,"finished"),Gb(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||Wb(this,e);this.isStopped=!0,Ux(this),this.state!=="idle"&&(Ya(this),bh(this,"onStop")),Bx(this)}};_2=({name:i,plan:e,options:{delay:t,times:n,keyframes:r}},[s,o])=>i!=="transform"&&i!=="opacity"||s.pseudoElement||o||n?"":[s.duration,s.easing,s.iterations,s.direction,t,r.length,e.base.allowFlatten]+"",Sh=new WeakMap;Bb=(i,e)=>i.sampleTime(i.at(e),!1,!0);Xb=(i,e)=>{let t=i.value.owner.current;t&&Mo(t,i.name,e)}});var qb,Yb=k(()=>{qb={}});function wh(i,e){let t=Hg(i);return()=>qb[e]??t()}var kx=k(()=>{vt();Yb()});var Zb,Kb=k(()=>{kx();Zb=wh(()=>window.ScrollTimeline!==void 0,"scrollTimeline")});function Ah(i){return i.includes("scale")?1:0}function Eh(i,e){if(!i||i==="none")return Ah(e);let t=i.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!t)return Ah(e);let n=(t[1]?M2:S2)[e],r=t[2].split(",").map(s=>parseFloat(s));return typeof n=="function"?n(r):r[n]}function jb(i){Gx=!0;try{i()}finally{Gx=!1,Hx=Wx=void 0}}var Io,zx,S2,Vx,Jb,$b,Qb,M2,Gx,Hx,Wx,eT,Ch=k(()=>{Io=i=>i*180/Math.PI,zx=i=>{let e=Io(Math.atan2(i[1],i[0]));return Vx(e)},S2={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:i=>(Math.abs(i[0])+Math.abs(i[3]))/2,rotate:zx,rotateZ:zx,skewX:i=>Io(Math.atan(i[1])),skewY:i=>Io(Math.atan(i[2])),skew:i=>(Math.abs(i[1])+Math.abs(i[2]))/2},Vx=i=>(i=i%360,i<0&&(i+=360),i),Jb=zx,$b=i=>Math.hypot(i[0],i[1]),Qb=i=>Math.hypot(i[4],i[5]),M2={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:$b,scaleY:Qb,scaleZ:i=>Math.hypot(i[8],i[9],i[10]),scale:i=>($b(i)+Qb(i))/2,rotateX:i=>Vx(Io(Math.atan2(i[6],i[5]))),rotateY:i=>Vx(Io(Math.atan2(-i[2],i[0]))),rotateZ:Jb,rotate:Jb,skewX:i=>Io(Math.atan(i[4])),skewY:i=>Io(Math.atan(i[1])),skew:i=>(Math.abs(i[1])+Math.abs(i[4]))/2};Gx=!1;eT=(i,e)=>((!Gx||i!==Hx)&&(Hx=i,Wx=getComputedStyle(i).transform||"none"),Eh(Wx,e))});function T2(i){let[e,t]=i.slice(0,-1).split("(");if(e==="drop-shadow")return i;let[n]=t.match(jd)||[];if(!n)return i;let r=t.replace(n,""),s=b2.has(e)?1:0;return n!==t&&(s*=100),e+"("+s+r+")"}var b2,w2,tT,nT=k(()=>{Ps();lx();b2=new Set(["brightness","contrast","saturate","opacity"]);w2=/\b([a-z-]*)\(.*?\)/gu,tT=Object.assign({},Mi,{getAnimatableNone:i=>{let e=i.match(w2);return e?e.map(T2).join(" "):i}})});var iT,rT=k(()=>{Ps();iT=Object.assign({},Mi,{getAnimatableNone:i=>{let e=Mi.parse(i);return Mi.createTransformer(i)(e.map(n=>typeof n=="number"?0:typeof n=="object"?{...n,alpha:1}:n))}})});function Rh(i,e){return i===sT&&e===oT||(Xx=(i==="filter"||i==="WebkitFilter"?tT:i==="mask"||i==="WebkitMask"?iT:Mi).getAnimatableNone(e),sT=i,oT=e),Xx}var sT,oT,Xx,qx=k(()=>{Ps();nT();rT()});function Ph(i){for(let e=1;e<i.length;e++)i[e]??(i[e]=i[e-1])}var Yx=k(()=>{});var bi,Yn,Yr=k(()=>{bi=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Yn=new Set([...bi,"pathRotation"])});function uT(i){let e=[];return E2.forEach(t=>{let n=i.getValue(t);if(n!==void 0){let r=n.get(),s=Ah(t);if(r===s)return;e.push([t,r]),n.set(s)}}),e}function aT(i,e,t,n,r,s){let o=parseFloat(i);if(!isNaN(o))return o;let{min:a,max:l}=e()[t],f=l-a;return s==="border-box"?f:f-parseFloat(n)-parseFloat(r)}var Zx,A2,E2,cT,lT,fT,Dh,Kx=k(()=>{Ch();Yr();Ao();Eo();Zx=i=>i===Qd||i===Oe,A2=new Set(["x","y","z"]),E2=bi.filter(i=>!A2.has(i));cT=new Set(["bottom","right"]);lT=({transform:i})=>Eh(i,"x"),fT=({transform:i})=>Eh(i,"y"),Dh={width:({width:i,paddingLeft:e="0",paddingRight:t="0",boxSizing:n},r)=>aT(i,r,"x",e,t,n),height:({height:i,paddingTop:e="0",paddingBottom:t="0",boxSizing:n},r)=>aT(i,r,"y",e,t,n),top:({top:i})=>parseFloat(i),left:({left:i})=>parseFloat(i),bottom:({top:i},e)=>{let{y:t}=e();return parseFloat(i)+(t.max-t.min)},right:({left:i},e)=>{let{x:t}=e();return parseFloat(i)+(t.max-t.min)},x:lT,y:fT,translateX:lT,translateY:fT}});function dT(){if($x){let i=[],e=new Set,t=new Set;Lo.forEach(r=>{r.needsMeasurement&&(i.push(r),e.add(r.element),cT.has(r.name)&&t.add(r.element))});let n=new Map;t.forEach(r=>{let s=uT(r);s.length&&(n.set(r,s),r.render())}),i.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();let s=n.get(r);s&&s.forEach(([o,a])=>{r.getValue(o)?.set(a)})}),i.forEach(r=>r.measureEndState()),i.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}$x=!1,Jx=!1,Lo.forEach(i=>i.complete(Qx)),Lo.clear()}function hT(){jb(()=>Lo.forEach(i=>{i.readKeyframes(),i.needsMeasurement&&($x=!0)}))}function Ja(){Qx=!0,hT(),dT(),Qx=!1}function C2(i,e,t){if(typeof i=="string"){if(yf(i)||vf(i))return parseFloat(i);if(!Mi.test(i)&&Mi.test(t))return Rh(e,t)}return i??void 0}function R2(i,e,t,n){i.setCurrent(e),n&&t?.latestValues&&(t.latestValues[n]=e)}var Lo,Jx,$x,Qx,Ka,kf=k(()=>{vt();Ch();Ps();qx();Yx();Kx();Wr();Lo=new Set,Jx=!1,$x=!1,Qx=!1;Ka=class{constructor(e,t,n,r,s,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=r,this.element=s,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(Lo.add(this),Jx||(Jx=!0,tn.read(hT),tn.resolveKeyframes(dT))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:r}=this;if(e[0]===null){let s=r?.get(),o=e[e.length-1];if(s!==void 0)e[0]=s;else if(n&&t){let a=C2(n.readValue(t,o),t,o);a!==void 0&&(e[0]=a)}if(e[0]===void 0&&(e[0]=o),r&&s===void 0){let a=e[0];e.some(l=>l!==null&&l!==a)?R2(r,a,n,t):r.set(a)}}Ph(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Lo.delete(this)}cancel(){this.state==="scheduled"&&(Lo.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}});function P2(i,e){i.numPending&&Ja();let t=e.timeline&&Zb(),n=!1;for(let r of i.tracks){let{options:s}=r;if(r.isStopped)continue;t&&r.schedule();let{native:o}=r;r.plan.base.allowFlatten&&(o?o.effect?.updateTiming({easing:"linear"}):(s.type="keyframes",s.ease="linear",s.duration=r.plan.base.duration,r.isReady&&Ro(r))),o&&t&&(mr(o),r.isScrolling=!0,o.timeline=e.timeline,e.onAttach?.(o)),r.composition&&(t&&r.canAccelerate?r.scrollTimeline=e:r.observe(),r.group?.schedule(!0)),!r.isScrolling&&!r.scrollTimeline&&(n=!0)}return n&&i.follow(e),()=>i.unfollow?.()}var jx,pT=k(()=>{Kb();kf();Th();bx();jx=()=>{Mh.attach=P2}});var Is,Ih=k(()=>{Is=(i,e)=>e&&typeof i=="number"?e.transform(i):i});var e0,mT=k(()=>{e0={test:i=>typeof i=="number",parse:parseFloat,transform:Math.round}});var Lh,t0=k(()=>{Ao();Eo();Lh={rotate:Ki,pathRotation:Ki,rotateX:Ki,rotateY:Ki,rotateZ:Ki,scale:Af,scaleX:Af,scaleY:Af,scaleZ:Af,skew:Ki,skewX:Ki,skewY:Ki,distance:Oe,translateX:Oe,translateY:Oe,translateZ:Oe,x:Oe,y:Oe,z:Oe,perspective:Oe,transformPerspective:Oe,opacity:Xr,originX:dx,originY:dx,originZ:Oe}});var gr,zf=k(()=>{mT();Ao();Eo();t0();gr=Object.assign({borderWidth:Oe,borderTopWidth:Oe,borderRightWidth:Oe,borderBottomWidth:Oe,borderLeftWidth:Oe,borderRadius:Oe,borderTopLeftRadius:Oe,borderTopRightRadius:Oe,borderBottomRightRadius:Oe,borderBottomLeftRadius:Oe,width:Oe,maxWidth:Oe,height:Oe,maxHeight:Oe,top:Oe,right:Oe,bottom:Oe,left:Oe,inset:Oe,insetBlock:Oe,insetBlockStart:Oe,insetBlockEnd:Oe,insetInline:Oe,insetInlineStart:Oe,insetInlineEnd:Oe,padding:Oe,paddingTop:Oe,paddingRight:Oe,paddingBottom:Oe,paddingLeft:Oe,paddingBlock:Oe,paddingBlockStart:Oe,paddingBlockEnd:Oe,paddingInline:Oe,paddingInlineStart:Oe,paddingInlineEnd:Oe,margin:Oe,marginTop:Oe,marginRight:Oe,marginBottom:Oe,marginLeft:Oe,marginBlock:Oe,marginBlockStart:Oe,marginBlockEnd:Oe,marginInline:Oe,marginInlineStart:Oe,marginInlineEnd:Oe,fontSize:Oe,backgroundPositionX:Oe,backgroundPositionY:Oe},Lh,{zIndex:e0,fillOpacity:Xr,strokeOpacity:Xr,numOctaves:e0})});function Fh(i,e,t,n=bi){let r="";for(let o=0;o<n.length;o++){let a=n[o],l=i[a];if(l===void 0)continue;let f=t&&(e[a]=Is(l,gr[a]));n0(a,l)||(r+=(r&&" ")+Nh(a,l,f||void 0))}let s=i.pathRotation;return s&&(r+=(r&&" ")+Nh("rotate",s)),t?t(e,r):r||"none"}var D2,gT,Nh,n0,i0=k(()=>{Ih();zf();t0();Yr();D2={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},gT={},Nh=(i,e,t=Is(e,Lh[i]))=>(gT[i]||(gT[i]=(D2[i]||i)+"("))+t+")",n0=(i,e)=>(typeof e=="number"?e:parseFloat(e))===(i.startsWith("scale")?1:0)});var Zr,Oh=k(()=>{Zr=([i,e,t,n])=>`cubic-bezier(${i}, ${e}, ${t}, ${n})`});var Vf,r0=k(()=>{Oh();Vf={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Zr([0,.65,.55,1]),circOut:Zr([.55,0,1,.45]),backIn:Zr([.31,.01,.66,-.59]),backOut:Zr([.33,1.53,.69,.99])}});var Ls,Gf=k(()=>{Ls=new Set(["opacity","clipPath","filter","transform"])});var I2,xT,_T=k(()=>{I2=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,xT=i=>i.some(e=>typeof e=="string"&&I2.test(e))});var yT,vT=k(()=>{yT=({mixer:i,keyframes:e})=>i&&typeof e[0]!="number"&&e.some((t,n)=>n&&i(e[n-1],t))});function o0(i,e){let{onUpdate:t,transformTemplate:n}=i.motionValue.owner.getProps();return!t&&!i.hasOnUpdate&&(!e||!n)&&i.type!=="inertia"&&!yT(i)}function ST(i){let{motionValue:e,name:t,repeatDelay:n,repeatType:r,damping:s,keyframes:o}=i,a=!!(t&&Ls.has(t));if(!a&&!(t&&L2.has(t)))return!1;let l=e?.owner?.current;return!(l instanceof HTMLElement)&&!(l instanceof SVGElement)?!1:s0()&&(a||xT(o))&&!n&&r!=="mirror"&&s!==0&&o0(i,t==="transform")}var L2,s0,a0=k(()=>{vt();Gf();_T();vT();L2=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),s0=()=>!yn.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate")});var $a,Uh=k(()=>{kx();$a=wh(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing")});function k2(i){let e=wT(i);return(No(e,"transform")||"none")==="none"&&!No(e,"pathRotation")&&!e.projection?.isProjecting()&&o0(i,!0)}function z2(i,e){let{startTime:t,calculatedDuration:n,resolvedDuration:r,totalDuration:s,options:o}=i,{speed:a}=i,{keyframes:l,repeat:f,repeatType:u,repeatDelay:h,type:d,delay:c}=o,m=vi(2,h0,Math.ceil(n/10)),{ease:_,times:p}=o,g=p||Co(l),v;if(!(r<1/0)||!a||u==="mirror"||e&&f||g.length!==l.length||g[0]||g[g.length-1]!==1||g.some((R,C)=>C&&R<=g[C-1]))return;if(d===Oi)_??(_="easeInOut"),v=g.slice(1).map((R,C)=>U2(Gr(_)?_[C]||"linear":_,m));else{let R=parseFloat(l[0]),C=parseFloat(l[1])-R;if(!(Math.abs(C)>0))return;g=[0,1],v=[bo(I=>(parseFloat(i.sampleTime(c+I*n,!0))-R)/C,m+1,1)]}let b=l,y=t+c/a,T=f?r:s,w=f+1,x=u==="reverse",S=()=>{g.unshift(0),b=[b[0],...b],v.unshift("linear")};if(e){if(c){let R=s/(c+s);g=g.map(C=>1-R+C*R),S()}y=T=0,w=a=1}else if(f&&h){let R=n/r,C=x?(1-R)/2:0;g=[...g.map(I=>C+I*R),1],b=[...b,b[b.length-1]],v.push("linear"),x&&(S(),y-=C*r/a),w-=1-R-C}return[y,T,w,f&&x?"alternate":"normal",a,g,b,v]}function H2(i){let e=wT(i.options),t=AT(e.current)||W2(e);return t.tracks.add(i),t}function W2(i){let e=i.current,t=new Set,n={},r=[],s=[],o=new Set,a=new Map,l,f=()=>Le(!0),u=J=>{clearTimeout(l),J===void 0||(l=setTimeout(f,J))},h,d,c,m=0,_=0,p=!1,g=!1,v,b=!1,y=!1,T=!1,w=!1,x=!1,S=-1/0,R=J=>{for(let ne of t)if(ne.name===J)return!0},C=()=>{let J={},ne;for(let $ of bi){let fe=No(i,$);fe!==void 0&&(ne=J[$]=fe)}o.forEach($=>{let fe=No(i,$);fe!==void 0&&Mo(e,$,fe)}),ne!==void 0&&Mo(e,"transform",Fh(J,{}))},I=(J=!0)=>{J&&C(),clearTimeout(l),v?.(),h=void 0,d&&(d.onfinish=d.oncancel=null,d.cancel(),d=c=void 0,le.isScrolling=!1,Ff(le,!1))},L=J=>{let ne={};n={},s=[];for(let $ of t){let{name:fe}=$;ne[fe]=$,Yn.has(fe)||(s.push(fe),o.add(fe),ji($)&&(n[fe]=$.sampleAt(J)))}return r=bi.filter($=>{let fe=ne[$];if(fe&&!ji(fe))return!0;let We=n[$]=fe?fe.sampleAt(J):No(i,$);return We!==void 0&&!n0($,We)}),ne},V=()=>{let J=r.length?{transform:[]}:{};for(let ne of s)J[ne]=[];return J},D=(J,ne)=>{let $=LM(e,J,ne);return $.oncancel=()=>d===$&&K(),d||Ff(le,!0),d=$},G=(J,ne)=>{let $={},fe,We=!1,de=[],Ne=r.concat(s),Ae={};for(let ye of Ne){let E=J[ye];if(!E||ji(E))continue;let M=z2(E,ne);if(!M)return;$[ye]=M;let{curve:B}=E.options;B&&!(Ae[B]?.[1]>=M[1])&&(Ae[B]=M)}for(let ye in $){let E=$[ye],M=Ae[J[ye].options.curve];if(M&&(E[1]=M[1],E[7]=M[7]),fe){if(E[2]!==fe[2]||E[3]!==fe[3]||E[4]!==fe[4])return;We||(We=Math.abs(E[0]-fe[0])>1||Math.abs(E[1]-fe[1])>1)}fe||(fe=E)}if(!fe)return null;let{0:Te,1:Ie,2:Ge,3:X,4:Xe}=fe,mt=Object.values($);if(We){if(Ge!==1||!(Xe>0))return;Te=Math.min(...mt.map(E=>E[0])),Ie=Math.max(...mt.map(([E,M])=>(E-Te)*Xe+M));let ye=Te;for(let[E,M]of[...mt].sort((B,ce)=>B[0]-ce[0])){if(E>ye+1)return;ye=Math.max(ye,E+M/Xe)}for(let E of mt){let M=(E[0]-Te)*Xe;E[5]=E[5].map(B=>(M+B*E[1])/Ie)}}for(let ye of mt)for(let E of ye[5])de.includes(E)||de.push(E);if(de.sort(TT),mt.every(ye=>ye[5].length===de.length)){let ye=[],E=V(),M=!0;for(let B=0;B<de.length;B++){let ce={},re;for(let he of Ne){let me=$[he],H=me?me[6][B]:n[he];me&&H!==me[6][B+1]&&(re&&re!==me[7][B]&&(M=!1),re=me[7][B]),E[he]?E[he].push(H):ce[he]=H}E.transform?.push(c0(ce)),B<de.length-1&&ye.push(re||"linear")}if(M)return[Te,Ie,Ge,X,Xe,de,E,ye]}let Qe=Ge===1&&!ne,qe=ye=>Te+ye*Ie/Xe,at=(ye,E)=>{let M=ye.length-1,B=ye.indexOf(E);return B>=0||E>ye[M]?B>=0?B:M:ye.findIndex(ce=>ce>E)-1},tt=(ye,E)=>E>=0&&E<ye.length-1&&ye[E]!==ye[E+1],F=de.slice(1).map((ye,E)=>{let M="linear",B,ce=!0;for(let re in $){let{5:he,6:me,7:H}=$[re],ie=at(he,de[E]);if(!tt(me,ie))continue;let xe=H[ie];((he[ie]!==de[E]||he[ie+1]!==ye)&&(ne||xe!=="linear")||B&&B!==xe)&&(ce=!1),M=B=xe}if(ce)return M}),Ye=0;if(F.forEach((ye,E)=>ye===void 0&&(Ye+=de[E+1]-de[E])),Ye&&!Qe)return;let nt=Math.max(2*MT*Xe/Ie,2*Ye/h0),Ze=[],pe=[],ut=V(),Be=(ye,E,M)=>{let B={};for(let ce of Ne){let re=n[ce];if($[ce]){let{5:he,6:me}=$[ce],H=at(he,de[E]);if(re=me[Math.max(H,0)],tt(me,H)&&(M||he[H]!==ye)){let ie=re;if(re=J[ce].sampleAt(qe(ye)),typeof re!=typeof ie)return!0}}ut[ce]?ut[ce].push(re):B[ce]=re}ut.transform?.push(c0(B)),Ze.push(ye)};for(let ye=0;ye<de.length;ye++){if(Be(de[ye],ye))return;if(ye<F.length){let E=F[ye];if(E===void 0){for(let M=de[ye]+nt;M<de[ye+1]-nt/2;M+=nt)if(pe.push("linear"),Be(M,ye,!0))return}pe.push(E||"linear")}}return b=We,[Te,Ie,Ge,X,Xe,Ze,ut,pe]},q=(J,ne)=>{let $=[ne,r+"",s+""];for(let de of r.concat(s)){let Ne=J[de];if(Ne&&!ji(Ne)){let{delay:Ae,velocity:Te,times:Ie,keyframes:Ge}=Ne.options;$.push(Ne.plan,Ne.startTime,Ne.speed,Ae,Te,Ie+"",Ge.length,...Ge)}else $.push(n[de])}let fe;if(Qa&&V2(Qa[0],$))[,fe,b]=Qa;else{if(fe=G(J),!fe)return fe;Qa||tn.postRender(()=>Qa=void 0),Qa=[$,fe,b]}let We=[...fe];return We[6]={...fe[6]},We},O=(J,ne)=>{let $=1/0,fe=[],We=[];for(let Ie of t){if(Ie.speed<0)return;ji(Ie)||(We.push(Ie),$=Math.min($,u0(Ie)))}if(!($<1/0))return;let de=$-ne,Ne=Math.max(MT,de/h0);for(let Ie=ne;Ie<$;Ie+=Ne)fe.push(Ie);fe.push($);for(let Ie of We){let{startTime:Ge,speed:X,resolvedDuration:Xe,options:mt}=Ie,{delay:Qe,repeat:qe,repeatType:at}=mt;if(!qe||at!=="loop")continue;let tt=Ge+Qe/X,F=Xe/X;for(let Ye=tt+F*Math.ceil((ne-tt)/F);Ye<$;Ye+=F)Ye>ne&&fe.push(Ye,Ye+.01)}fe.sort(TT);let Ae=(Ie,Ge)=>{let X=J[Ie];return X&&!ji(X)?X.sampleAt(Ge):n[Ie]},Te=V();for(let Ie of fe){let Ge={};for(let X of r)Ge[X]=Ae(X,Ie);Te.transform?.push(c0(Ge));for(let X of s)Te[X].push(Ae(X,Ie))}return[ne,de,1,"normal",1,fe.map(Ie=>(Ie-ne)/de),Te]},Z=J=>{T=!1,a.clear();for(let qe of t)a.set(qe,[qe.at(J),qe.speed,ji(qe)]);let ne=L(J);b=!1;let $=q(ne,J);if($===void 0&&($=O(ne,J)),I(!1),$===null)return C(),!0;if(!$)return;let[fe,We,de,Ne,Ae,Te,Ie,Ge]=$,X=0;if(de===1&&Ae>0){let qe=Object.values(Ie),at=Ye=>qe.map(nt=>nt[Ye])+"",tt=0,F=Te.length-1;for(;tt<F&&at(tt+1)===at(tt);)tt++;for(;F>tt&&at(F-1)===at(F);)F--;if(tt<F){let Ye=Te[tt],nt=Te[F]-Ye;fe+=Ye*We/Ae,X=(1-Te[F])*We,We*=nt,Te=Te.slice(tt,F+1).map(pe=>(pe-Ye)/nt);for(let pe in Ie)Ie[pe]=Ie[pe].slice(tt,F+1);Ge&&(Ge=Ge.slice(tt,F));let Ze=Math.floor((fe-d0)/d0)*d0-J;if(Ze>0)return t.forEach(pe=>pe.sync()),u(h=Ze),!0}}let Xe=null,mt=!1;for(let qe in Ie){let at=Ie[qe];at.some(tt=>tt!==at[0])?(Xe||(Xe={}))[qe]=at:mt=!0}mt&&C(),Xe&&Te.length>2&&(Xe.offset=Te,Ge?.some(qe=>qe!=="linear")&&(Xe.easing=Ge)),m=fe-J,_=We*de+X;let Qe=D(Xe,{duration:We,iterations:de,direction:Ne,endDelay:X,easing:Te.length>2?"linear":Ge?.[0]||"linear",fill:"both"});return Ae!==1&&(Qe.playbackRate=Ae),Qe.startTime=Lt.now()+m,de<1/0&&(Qe.onfinish=f),!0},z=J=>{a.clear();let ne=G(L(Lt.now()),!0);if(I(!1),!ne)return ne===null?C():K(!0);let $=ne[6];$.offset=ne[5],$.easing=ne[7];let fe=D($,{duration:1e3,fill:"both"});fe.timeline=J.timeline,J.onAttach?J.onAttach(fe):fe.play(),c=fe,le.isScrolling=!0,Xa(le)},P=()=>t.size?!1:(w=!0,Xa(le),AT(e)===le&&Wa.delete(e),le.isJS||I(),!0),te=()=>{let J=Lt.now();if(le.isJS||(le.isFinishing=!0,t.forEach(de=>{if(de.state!=="running"||de.scrollTimeline)return;let{speed:Ne}=de;(Ne>0?u0(de)<=J+1:Ne<0&&de.at(J)<=1)&&(de.complete(),n[de.name]=No(i,de.name),a.has(de)||(p=!0))}),le.isFinishing=!1),g=!1,w||(t.forEach(de=>f0(de)&&t.delete(de)),P()))return;let ne=!1;for(let de of t){let{scrollTimeline:Ne}=de;if(!de.canAccelerate||ne!==!1&&Ne!==ne)return K(!0);ne=Ne}if(!ne&&Of(le))return K(!0);le.isJS&&(le.isJS=!1,p=!0);let $=p,fe=x,We=y&&d;if(p=x=y=!1,ne)return z(ne);if(T||(T=!!We),!We&&($||T||!p0.retime?.(t,a,d,h,m,_,u,J,fe))){if(fe){if(J-S<F2)return K();S=J}if(!Z(J))return K(!0)}else if(h!==void 0&&!fe)return;ve(J),t.forEach(de=>ji(de)&&de.sync())},ve=J=>{if(v?.(),!d||!b)return;let ne=1/0,$=0;for(let fe of t){if(ji(fe)||fe.speed<=0)continue;let We=u0(fe);We>J+1&&(ne=Math.min(ne,We)),$=Math.max($,We)}ne<$-1&&(v=N2(ne,J,()=>{let fe=g;Le(!1),y=!fe}))},Le=(J,ne)=>{w||(y=!1,p||(p=J),x||(x=!!ne),g||(g=!0,Sn.isProcessing?tn.render(te,!1,!0):G2(te)))},K=J=>{if(!(le.isJS||w))return t.forEach(ne=>{ne.isAccelerated()&&ne.sync(),J||(ne.canAccelerate=!1)}),le.isJS=!0,a.clear(),I(),t.forEach(ne=>f0(ne)||ne.parent.js?.start()),t.forEach(ne=>ne.scrollTimeline&&ne.observe()),!0},le={tracks:t,isJS:!1,isFinishing:!1,schedule:Le,demote:K,scrollTime(J){let ne=!le.isJS&&c?.effect?.getComputedTiming().progress;return typeof ne=="number"?ne*J.iterationDuration*1e3:void 0},release(J){f0(J)&&t.delete(J),P()||Le(!0)},check(){if(!le.isJS){for(let J in n)if(No(i,J)!==n[J]&&!R(J))return Le(!0,!0)}}};return Wa.set(e,le),le}var p0,h0,l0,N2,MT,F2,bT,O2,U2,TT,wT,AT,f0,ji,u0,No,c0,B2,ET,Qa,V2,Hf,d0,G2,Bh=k(()=>{vt();Wr();As();vo();i0();Yr();fh();lh();Oh();r0();a0();Xd();Gf();qd();Uh();vh();dh();p0={},h0=50,l0=new Map,N2=(i,e,t)=>{i=Math.ceil(i);let n=l0.get(i);if(!n){let r=n=new Set;l0.set(i,n),setTimeout(()=>{l0.delete(i),r.forEach(s=>s())},i-e)}return n.add(t),()=>n.delete(t)},MT=16,F2=100,bT=new WeakMap,O2=(i,e)=>{let t=bT.get(i);return t?.[0]!==e&&bT.set(i,t=[e,bo(i,e+1,1)]),t[1]},U2=(i,e)=>{if(yo(i))return Zr(i);let t=typeof i=="string"&&Vf[i];return t&&t[0]!=="c"?t:O2(Hr(i),e)},TT=(i,e)=>i-e,wT=i=>i.motionValue.owner,AT=i=>Wa.get(i),f0=({state:i})=>i==="idle"||i==="finished",ji=i=>!i.scrollTimeline&&(i.parent.holdTime!==null||!i.speed),u0=i=>i.startTime+((i.options.delay||0)+i.totalDuration)/i.speed,No=(i,e)=>{let t=i.getValue(e);return t?t.get():i.latestValues?.[e]},c0=i=>{let e="";for(let t in i)e+=Nh(t,i[t])+" ";return e||"none"},B2={canAccelerate:k2,join:H2},ET=(i,e,t)=>(i!=="pathRotation"&&Yn.has(i)||t&&i!=="transform"&&Ls.has(i))&&e.owner?.current instanceof HTMLElement&&s0()&&$a()?B2:void 0;V2=(i,e)=>i.length===e.length&&i.every((t,n)=>t===e[n]),d0=100,G2=i=>{Hf||queueMicrotask(()=>{let e=Hf;Hf=void 0,e.forEach(t=>t())}),(Hf||(Hf=[])).push(i)}});var CT,RT=k(()=>{Bh();CT=(i,e,t,n,r,s,o,a,l)=>{let f,u=0,h;for(let c of i){h=c;let m=e.get(c);if(!m)return!1;let[_,p,g]=m,v=c.at(a),b=ji(c);if(g){if(b&&(v===_||!t))continue;return!1}let y=(v-_)/p,T=b?0:c.speed/p;if(f===void 0)f=y,u=T;else if(Math.abs(y-f)>1||T!==u)return!1}if(n!==void 0){if(f===void 0||l&&u)return!1;if(o(),u<0)o(h.at(a)/-h.speed+16);else if(u){let c=(n-f)/u;if(c<1)return!1;o(c)}return!0}if(f===void 0||!t)return!0;let d=f-r;return d<0&&(l||r<=0)||d>=s?!1:(u?t.updatePlaybackRate&&t.playState==="running"&&Math.abs(Number(t.currentTime)-d)<20?t.playbackRate!==u&&t.updatePlaybackRate(u):(t.playbackRate!==u&&(t.playbackRate=u),t.startTime=a-d/u):(t.startTime=null,t.currentTime=d),!0)}});function LT(i){for(let e of i.tracks)e.isDone&&(e.isDone=!1,i.numDone--,e.updateFinished())}function PT(i,e,t){LT(i),i.state==="finished"&&i.updateFinished(),i.currentTime=e;let{driver:n,playbackSpeed:r}=i;n?(i.startTime===null||i.holdTime!==null||!r?i.holdTime=e:i.startTime=n.now()-e/r,n.start(!1)):(i.startTime=0,i.state="paused",i.holdTime=e,i.tick(e)),Ds(i,(s,o)=>{mr(s,o),s.currentTime=e,i.holdTime===null&&s.play()}),t&&Za(i,!0)}var X2,q2,DT,IT,Fo,kh=k(()=>{vt();vo();kf();Th();RT();Bh();X2={get duration(){return this.numPending&&Ja(),Si(this.calculatedDuration)},get iterationDuration(){this.numPending&&Ja();let i=0;for(let{calculatedDuration:e,options:t}of this.tracks)i=Math.max(i,e+(t.delay||0));return Si(i)},play(){this.isStopped||(this.state==="finished"&&LT(this),this.isCancelled=!1,Fx(this),Ds(this,(i,e)=>{mr(i,e),i.play()}),Za(this,!1,!0))},pause(){Ox(this),Ds(this,i=>Bf(this,i)),Za(this)},complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,this.js?.start(),Ds(this,i=>i.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),Ya(this),bh(this,"onCancel"),Ux(this),this.isCancelling=!1,Ds(this,i=>{mr(i),i.cancel()},!0),Bx(this)},get time(){return this.isOffloaded&&this.tick(Lt.now()),Si(this.currentTime)},set time(i){PT(this,vn(i),!0)},get speed(){return this.playbackSpeed},set speed(i){let e=this.playbackSpeed!==i&&this.driver;e&&this.updateTime(Lt.now()),this.playbackSpeed=i,e&&PT(this,this.currentTime),Ds(this,t=>t.playbackRate=i),Za(this)},attachTimeline(i){return Mh.attach(this,i)},follow(i){this.unfollow||(this.unfollow=(this.driver?.stop(),i.observe(this)))}},q2={observe(){let i=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,i&&this.parent.follow(i)},get duration(){return this.isReady||Ja(),Si(this.calculatedDuration)},get iterationDuration(){return this.duration+Si(this.options.delay||0)},get time(){return this.parent.time},set time(i){this.parent.time=i},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(i){return this.parent.attachTimeline(i)}},DT=(i,e)=>{let t=Object.getOwnPropertyDescriptors(e);for(let n in t)t[n].enumerable=!1;Object.defineProperties(i,t)},Fo=()=>{IT||(IT=!0,DT(qa.prototype,X2),DT(Uf.prototype,q2),p0.retime=CT)}});function m0(i,e){if(i)return typeof i=="function"?$a()?bo(i,e):"ease-out":yo(i)?Zr(i):Array.isArray(i)?i.map(t=>m0(t,e)||Vf.easeOut):Vf[i]}var NT=k(()=>{vt();Uh();qd();Oh();r0()});function Oo(i){return typeof i=="function"&&"applyToOptions"in i}var zh=k(()=>{});function Kr(i,e){return new Vh(i,e)}var FT,OT,UT,Vh,Gh=k(()=>{vt();vo();Wr();FT=30,OT=i=>!isNaN(parseFloat(i)),UT={current:void 0},Vh=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Lt.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=OT(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){var n;return e==="change"?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((n=this.events||(this.events={}))[e]||(n[e]=new Na)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let r=(t=this.events||(this.events={})).change||(t.change=new Na);this.changeSubscriber&&(r.add(this.changeSubscriber),this.changeSubscriber=void 0),r.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){tn.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=t=>this.updateAndNotify(t))):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){t&&(this.updatedAt=Lt.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||(this.dependents=new Set)).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=Lt.now(),n=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=n,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=OT(e)),e!==n&&(this.dirty(),this.dependents))for(let r of this.dependents)r.dirty()}get(){UT.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=Lt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>FT)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,FT),{current:n,prevFrameValue:r}=this;return Wg(typeof n=="number"&&typeof r=="number"?n-r:parseFloat(n)-parseFloat(r),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let n=!1,r;r=e(()=>{n=!0,this.events?.animationComplete?.notify(),this.animation===r&&(this.animation=void 0),t?.()}),n||(this.animation=r),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}}});var g0,BT=k(()=>{Ps();g0=(i,e)=>e==="zIndex"?!1:!!(typeof i=="number"||Array.isArray(i)||typeof i=="string"&&(Mi.test(i)||i==="0")&&!i.startsWith("url("))});function Y2(i){let e=i[0];if(i.length===1)return!0;for(let t=0;t<i.length;t++)if(i[t]!==e)return!0}function kT(i,e,t,n){let r=i[0];if(r===null)return!1;if(e==="display"||e==="visibility")return!0;let s=i[i.length-1],o=g0(r,e),a=g0(s,e);return!o||!a?!1:Y2(i)||(t==="spring"||Oo(t))&&n}var zT=k(()=>{zh();BT()});var Z2,K2,J2,$2,VT,GT=k(()=>{Yr();Z2={type:"spring",stiffness:500,damping:25,restSpeed:10},K2=i=>({type:"spring",stiffness:550,damping:i===0?2*Math.sqrt(550):30,restSpeed:10}),J2={type:"keyframes",duration:.8},$2={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},VT=(i,{keyframes:e})=>e.length>2?J2:Yn.has(i)?i.startsWith("scale")?K2(e[1]):Z2:$2});function HT(i,e){if(i?.inherit&&e){let{inherit:t,...n}=i;return{...e,...n}}return i}var WT=k(()=>{});function XT(i,e){let t=i?.[e]??i?.default??i;return t!==i?HT(t,i):t}var qT=k(()=>{WT()});function YT(i){for(let e in i)if(!Q2.has(e))return!0;return!1}var Q2,ZT=k(()=>{Q2=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"])});function x0(i){i.duration=0,i.type="keyframes"}var KT=k(()=>{});function JT(i){i.autoplay??(i.autoplay=!0),i.delay??(i.delay=0),i.type??(i.type="keyframes"),i.repeat??(i.repeat=0),i.repeatDelay??(i.repeatDelay=0),i.repeatType??(i.repeatType="loop")}var $T=k(()=>{});function j2(i,e){if(i===e)return!0;let t=0;for(let n in i){if(n!=="delay"&&n!=="times"&&!e3(i[n],e[n]))return!1;t++}for(let n in e)t--;return t===0}function t3(i,e,t,n){let r={ease:"easeOut",...e,name:i,element:n,hasOnUpdate:!!e.onUpdate};r.onUpdate=r.onComplete=r.velocity=void 0,YT(e)||Object.assign(r,VT(i,{keyframes:t})),r.duration&&(r.duration=vn(r.duration)),r.repeatDelay&&(r.repeatDelay=vn(r.repeatDelay));let s=r.type===!1||r.duration===0&&!r.repeatDelay,o=!!(yn.instantAnimations||yn.skipAnimations||n?.shouldSkipAnimations||e.skipAnimations);return(s||o)&&x0(r),r.allowFlatten=!e.type&&!e.ease,JT(r),{transition:e,base:r,isInstant:s,isSkipped:o,isLong:t.length>2,target:t[1]}}function n3(i){if(!("ease"in i)){let{ease:e}=i.base;i.ease=Gr(e)?e:Hr(e)}return i.ease}function i3(i,e,t,n,r){let s=i.plans||(i.plans={}),o=s[e];return(!o||!j2(o.transition,t)||o.isLong!==n.length>2||o.target!==n[1]&&(o.target===0||n[1]===0)||o.base.element?.shouldSkipAnimations!==r?.shouldSkipAnimations)&&(o=s[e]=t3(e,t,n,r)),o}function QT(i,e){let{type:t,repeat:n=0,repeatType:r,pseudoElement:s}=i,{duration:o=300}=i;if(Oo(t))$a()&&({duration:o,ease:e}=t.applyToOptions({...i}));else if(t!==Oi)return!1;let a=m0(e==="anticipate"||e==="backInOut"||e==="circInOut"?Hr(e):e,o),l=Array.isArray(a);return[{duration:o,easing:l?"linear":a,fill:"both",iterations:n+1,direction:r==="reverse"?"alternate":"normal",pseudoElement:s},l?a:void 0]}function r3(i,e){let t=[...i];if(t[0]===null){let n=e.get();t[0]=n??t[t.length-1],n===void 0&&e.set(t[0])}return Ph(t),t}function s3(i,e){let{keyframes:t}=i,n=Math.abs(parseFloat(t[1])-parseFloat(t[0]))||100,r=[i.stiffness,i.damping,i.mass,i.duration,i.bounce,i.visualDuration,i.restDelta,i.restSpeed]+"",s=r+n;if(!e[s]){let o=To(i,n,Fi);e[s]={ease:o.ease,duration:vn(o.duration),type:Oi,curve:r}}Object.assign(i,e[s])}function o3(i,e,t,n,r){let{options:s}=i,o=(l,f)=>{let{name:u,type:h,velocity:d,delay:c}=s,m=kT(l,u,h,d);if(m||((yn.instantAnimations||!c)&&i.update(Oa(l,s,f)),l[0]=l[l.length-1],x0(s),s.repeat=0),s.finalKeyframe=f,s.keyframes=l,r&&m&&s3(s,r),m&&!i.composition&&ST(s)){uh(s,Oi);let{plan:_}=i,p=s.type===Oi?_.waapi??(_.waapi=QT(s,_.base.ease)):QT(s,_.base.ease);if(i.isStopped||e.isStopped)return;if(p)try{return e.pool(i,t.owner.current,p)}catch{}}i.init()},a=n&&(n.KeyframeResolver||Ka);if(a){let l=new a(s.keyframes,o,s.name,t,n);i.resolver=l,l.scheduleResolve()}else o(r3(s.keyframes,t))}var e3,Hh,_0=k(()=>{vt();Th();ex();kf();Yx();zT();GT();qT();ZT();KT();$T();a0();Uh();zh();Sx();NT();fh();Tf();Zd();Wr();e3=(i,e)=>i===e||Array.isArray(i)&&Array.isArray(e)&&i.length===e.length&&i.every((t,n)=>t===e[n]);Hh=(i,e,t,n,r={},s,o,a,l)=>f=>{let u=i||{},h=XT(r,e)||{},d=Array.isArray(n)?n:[null,n],c=i3(u,e,h,d,o),{base:m}=c,_=c.isSkipped?0:-((r.elapsed||0)-vn(h.delay||r.delay||0));if(m.from!==void 0&&(d[0]=m.from),(c.isSkipped||c.isInstant&&!_)&&!l&&t.get()!==void 0){let R=Oa(d,h);if(R!==void 0){tn.update(()=>{t.set(R),h.onUpdate?.(R),f(),h.onComplete?.()});return}}let p="velocity"in h?h.velocity:t.getVelocity(),g=s?.(e,t,a),v=u.animation||(u.animation=new qa(m.driver)),b=v.options;m.autoplay===!1&&(b.autoplay=!1),b.startTime??(b.startTime=m.startTime);let y=l||m.isSync?void 0:o,T={...m,element:y,ease:g?m.ease:n3(c),keyframes:d,times:h.times,delay:_,velocity:p,motionValue:t},{type:w}=T,x=g&&(w==="spring"||w===Fi)&&!p&&(u.springs||(u.springs={})),S=v.add(T,t,c,f);return S.composition=g,o3(S,v,t,y,x),i||v.start(),S}});function l3(i){let e=a3.exec(i);if(!e)return[,];let[,t,n,r]=e;return[`--${t??n}`,r]}function y0(i,e,t=1){let[n,r]=l3(i);if(!n)return;let s=window.getComputedStyle(e).getPropertyValue(n);if(s){let o=s.trim();return yf(o)?parseFloat(o):o}return Ba(r)?y0(r,e,t+1):r}var a3,jT=k(()=>{vt();$d();a3=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u});var Wh,v0=k(()=>{Yr();Wh=new Set(["width","height","top","left","right","bottom",...bi])});var Uo,S0=k(()=>{Uo=i=>!!(i&&i.getVelocity)});var ew,tw=k(()=>{ew={test:i=>i==="auto",parse:i=>i}});var nw,iw=k(()=>{nw=i=>e=>e.test(i)});var f3,M0,rw=k(()=>{tw();Ao();Eo();iw();f3=[Qd,Oe,Cs,Ki,tb,eb,ew],M0=i=>f3.find(nw(i))});function sw(i){return typeof i=="number"?i===0:i!==null?i==="none"||i==="0"||vf(i):!0}var ow=k(()=>{vt()});function aw(i,e,t){let n=0,r;for(;n<i.length&&!r;){let s=i[n];typeof s=="string"&&!u3.has(s)&&mx(s)&&(r=i[n]),n++}if(r&&t)for(let s of e)i[s]!==r&&(i[s]=Rh(t,r))}var u3,lw=k(()=>{Ps();qx();u3=new Set(["auto","none","0"])});var Xh,fw=k(()=>{v0();rw();jT();$d();kf();ow();lw();Kx();Xh=class extends Ka{constructor(e,t,n,r,s){super(e,t,n,r,s,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:n}=this,r=e[0]??n?.get();if(!t?.current||r===void 0)return!1;for(let s=0;s<e.length;s++)if(Jd(s?e[s]:r))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t?.current)return;super.readKeyframes();for(let u=0;u<e.length;u++){let h=e[u];if(typeof h=="string"&&(h=h.trim(),Ba(h))){let d=y0(h,t.current);d!==void 0&&(e[u]=d),u===e.length-1&&(this.finalKeyframe=h)}}if(this.resolveNoneKeyframes(),!Wh.has(n)||e.length!==2)return;let[r,s]=e;if(typeof r=="number"&&typeof s=="number")return;let o=M0(r),a=M0(s),l=Jd(r),f=Jd(s);if(l!==f&&Dh[n]){this.needsMeasurement=!0;return}if(o!==a)if(Zx(o)&&Zx(a))for(let u=0;u<e.length;u++){let h=e[u];typeof h=="string"&&(e[u]=parseFloat(h))}else Dh[n]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let r=0;r<e.length;r++)(e[r]===null||sw(e[r]))&&n.push(r);n.length&&aw(e,n,t)}measure(){let{element:e,name:t}=this;return Dh[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e?.current)return;n==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&this.motionValue?.jump(r,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let n=t.length-1,r=t[n];t[n]=this.measure(),r!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=r),this.resolveNoneKeyframes()}}});function b0(i,e){let t=i[i.length-1];for(let n=1;n<=e;n++){let r=xo(0,e,n);i.push($i(t,1,r))}}var uw=k(()=>{vt();Ga()});function w0(i){qh(i),T0.unshift(i)}function qh(i){zr(T0,i)}function A0(i){return T0.find(e=>e.test(i))}function Yh(i,e,t={},n,r){Fo();let s=[],{velocity:o,path:a}=t,l=r||{},f=t.reduceMotion??n?.shouldReduceMotion;a?.animateValues&&n&&(e={...e},a.animateValues(i,e,t,0,s));let u=!1,h=n?.current instanceof HTMLElement;if(h)for(let c in e)u||(u=Yn.has(c));for(let c in e){if(c==="transition"||c==="transitionEnd")continue;let m=e[c];if(m===void 0)continue;let _=i(c),p=_.get();if(p!==void 0&&!_.isAnimating()&&!Array.isArray(m)&&m===p&&!o){tn.update(()=>_.set(m));continue}_.run(Hh(l,c,_,m,f&&Wh.has(c)?{type:!1}:t,ET,n,u)),_.animation&&s.push(_.animation),h&&!(Yn.has(c)||Ls.has(c)||c.startsWith("origin")||c.startsWith("transition"))&&Dx(n.current,_)}r||l.animation?.start();let{transitionEnd:d}=e;if(d){let c=()=>tn.update(()=>{for(let m in d)i(m).set(d[m])});s.length?Promise.all(s).then(c):c()}return s}function cw(i,e,t,n,r){return Yh(s=>{let o=i.getValue(s);if(!o){let a=e[s],l=c3(a)??i.readValue(s,a);o=i.getValue(s,l)}return o},e,t,n,r)}function c3(i){let e=Array.isArray(i)?i[0]:void 0;return e===null?void 0:e}var T0,E0,C0=k(()=>{vt();v0();Yr();vh();Bh();Gf();kh();_0();Wr();T0=[];E0=(i,e,t,n,r,s)=>cw(i.node(e),t,n,r,s)});var ja,Zh=k(()=>{ja=new WeakMap});function dw(i){return go(i)&&"offsetHeight"in i&&!("ownerSVGElement"in i)}var hw=k(()=>{vt()});function Wf(i){return go(i)&&"ownerSVGElement"in i}var R0=k(()=>{vt()});function P0(i){return Zn.current?.add(i),i}var Zn,D0,Kh=k(()=>{Zn={};D0=i=>Zn.current?Zn.current.bind(i):i});function Xf(i,e,t){if(i==null)return[];if(i instanceof EventTarget)return[i];if(typeof i=="string"){let n=e?e.current:Zn.current?.root||document,r=t?.[i]??n.querySelectorAll(i);return r?Array.from(r):[]}return Array.from(i).filter(n=>n!=null)}var pw=k(()=>{Kh()});var mw,gw,xw=k(()=>{mw=()=>({min:0,max:0}),gw=()=>({x:mw(),y:mw()})});function h3(i){let e=_w.get(i);if(!e){let t={nodes:[],flush:()=>{let{nodes:n}=t;t.nodes=[];for(let r=0;r<n.length;r++)n[r].flush();t.nodes.length&&i(t.flush)}};_w.set(i,e=t)}return e}var d3,_w,Jh,yw=k(()=>{Wr();As();xw();Gh();d3={},_w=new Map;Jh=class{constructor(e=tn.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=h3(e)}set(e,t,n){this.unbind(e);let{latestValues:r,isSync:s,onChange:o}=this,a={render:n,value:t,onChange:void 0};if(this.bindings[e]=a,t){this.values.set(e,t);let l=t.get();l!==void 0&&(r[e]=l,n&&!this.isSilent&&this.schedule(n)),t.addChangeSubscriber(a.onChange=f=>{s&&Sn.isProcessing?n?.(f):(r[e]=f,o?.call(this,e),n&&this.schedule(n))})}else n&&this.schedule(n);return()=>{this.bindings[e]===a&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:n}=t;if(this.stop(t),n)if(n.shared)this.schedule(n);else{let{pending:r}=this;for(let s=0;s<this.numPending;s++)r[s]===n&&(r[s]=r[--this.numPending])}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:n}){t&&e.removeChangeSubscriber(t),n?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let n=t.get();n!==void 0&&(this.latestValues[e]=n)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let n=this.values.get(e);return!n&&t!==void 0&&(n=Kr(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,n)),n}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:n}=this;for(let r=0;r<n;r++)if(t[r]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let n=0;n<t;n++)e[n]()}queueAll(e){let{bindings:t,latestValues:n}=this;for(let r in t){let s=t[r]?.render;s&&n[r]!==void 0&&(!e||e(r))&&this.queue(s)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return gw()}getProps(){return d3}}});function el(i,{step:e,sync:t,nodes:n,...r}={}){let s=new WeakMap,o=f=>{let u=n?.get(f);return u?.bind===i?u:s.get(f)},a=f=>{let u=o(f);return u||(u=new Jh(e,t),u.current=f,u.bind=i,u.read=r.read,(n&&!n.has(f)?n:s).set(f,u)),u};return Object.assign((f,u)=>{let h=a(f),d=[];for(let c in u)d.push(i(f,h,c,u[c]));return()=>{for(let c of d)c()}},r,{get:(f,u)=>o(f)?.getValue(u),flush:f=>o(f)?.flush(),state:o,node:a})}var $h=k(()=>{yw()});var jh,p3,Qh,m3,g3,I0,x3,_3,vw,ep,L0,N0=k(()=>{dh();Wd();Gf();Ch();i0();Zh();Yr();hw();R0();zf();Eo();Ih();$h();Xd();jh=(i,e,t)=>{let n=i.shared||(i.shared={});return n[e]||(n[e]=Object.assign(t(),{shared:!0}))},p3=/^(c[xy]|r[xy]?)$/,Qh=(i,e)=>Is(i.latestValues[e],gr[e]||(p3.test(e)?Oe:void 0)),m3={},g3=(i,e,t)=>{let n=jh(e,"transform",()=>{let o=[],a=d=>e.values?.get(d)?.isAnimating(),l=e.scheduleRender?void 0:o,{style:f}=i,u=i.ownerSVGElement!==void 0&&i.tagName!=="svg",h=()=>{Wa.get(i)?.check();let{latestValues:d}=e;if(d.transform)return;let{transformTemplate:c}=e.getProps(),m=Fh(d,c?{}:m3,c,l),_=m==="none"&&f.transform&&f.transform!=="none"&&o.some(a);f.transform=_?"translateX(0px)":m,_&&e.schedule?.(h),u&&(f.transformOrigin||(f.transformOrigin="50% 50%"),f.transformBox||(f.transformBox=d.transformBox||e.getProps().style?.transformBox||"fill-box"))};return Object.assign(h,{keys:o})}),{keys:r}=n,s=t?bi.indexOf(t):-1;if(s>=0&&!r.includes(t)){let o=r.length;for(;o&&bi.indexOf(r[o-1])>s;)o--;r.splice(o,0,t)}return n},I0=(i,e,t)=>Yn.has(t)?g3(i,e,t):t.startsWith("origin")?jh(e,"origin",()=>()=>{i.style.transformOrigin=`${Qh(e,"originX")??"50%"} ${Qh(e,"originY")??"50%"} ${Qh(e,"originZ")??0}`}):x3(i,e,t),x3=(i,e,t)=>{let n=Ls.has(t);return()=>{if(!n){let r=e.values?.get(t);r?.isAnimating()&&ch.mark?.(i,r)}Mo(i,t,Qh(e,t))}},_3=(i,e,t,n)=>e.set(t,n,I0(i,e,t)),vw=i=>dw(i)||Wf(i),ep=(i,e)=>{if(Yn.has(e))return eT(i,e);let t=getComputedStyle(i),n=So(e)?t.getPropertyValue(e):t[e];return typeof n=="string"&&n.trim()||0},L0=el(_3,{nodes:ja})});function qf(i){return i.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var F0=k(()=>{});var Sw,Mw=k(()=>{Sw=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"]});function y3(i,e){if(!(e in i))return!1;let t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(i),e)||Object.getOwnPropertyDescriptor(i,e);return t&&typeof t.set=="function"}var O0,bw=k(()=>{F0();zf();Ih();O0=(i,{latestValues:e},t,n=t)=>{let r=y3(i,n);!r&&(n.startsWith("data")||n.startsWith("aria"))&&(n=qf(n));let s=gr[t]||gr[n];return r?()=>{i[n]=Is(e[t],gr[t])}:()=>{let o=Is(e[t],s);o==null?i.removeAttribute(n):i.setAttribute(n,String(o))}}});function ww(i){return i.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}var v3,S3,M3,Tw,U0,Aw=k(()=>{Wd();F0();Zh();Mw();Yr();zf();bw();N0();$h();v3=i=>Yn.has(i)||i.startsWith("origin")||So(i),S3=(i,e,t)=>{let{latestValues:n}=e;return t.startsWith("path")&&!Yn.has(t)?t==="pathOffset"?()=>{i.setAttribute("pathLength","1"),i.setAttribute("stroke-dashoffset",`${-n.pathOffset}`)}:jh(e,"dash",()=>()=>{let{pathLength:r=1,pathSpacing:s}=n;i.setAttribute("pathLength","1"),i.setAttribute("stroke-dasharray",`${r} ${s??1-Number(r)}`)}):t.startsWith("attr")?O0(i,e,t,ww(t)):t==="d"?()=>{let r=n.d?.replace(/path\(|["')]/g,"");r===void 0?i.removeAttribute(t):i.setAttribute(t,r)}:(v3(t)||t in i.style&&!(t==="offset"&&i.tagName==="stop")?I0:O0)(i,e,t)},M3=(i,e,t,n)=>e.set(t,n,S3(i,e,t)),Tw=(i,e)=>Yn.has(e)?gr[e]?.default||0:So(e)||Sw.includes(e)?ep(i,e)||i.getAttribute(qf(e))||0:(e=ww(e),i.getAttribute(qf(e))??i.getAttribute(e)??void 0),U0=el(M3,{nodes:ja})});function Ew({top:i,left:e,right:t,bottom:n}){return{x:{min:e,max:t},y:{min:i,max:n}}}function Cw(i,e){if(!e)return i;let t=e({x:i.left,y:i.top}),n=e({x:i.right,y:i.bottom});return{top:t.y,left:t.x,bottom:n.y,right:n.x}}var Rw=k(()=>{});function Pw(i,e){return Ew(Cw(i.getBoundingClientRect(),e))}var Dw=k(()=>{Rw()});function w3(){return Pw(this.current)}function Iw(i){let e=T3[Wf(i)?1:0],t=ja.get(i)||e.node(i);return t.KeyframeResolver||(t.KeyframeResolver=Xh,t.measureViewportBox=w3,t.read||(t.read=e.read)),t}function B0(i,e,t,n=Iw(i),r){return Zn.current?.track(i),Yh(s=>n.getValue(s,null),e,t,n,r)}var b3,T3,Lw=k(()=>{N0();Aw();Dw();Zh();R0();Kh();fw();C0();b3=()=>(Object.assign(L0,{test:vw,read:ep}),Object.assign(U0,{test:Wf,read:Tw}),[L0,U0]),T3=b3()});var k0,Nw=k(()=>{vt();$h();k0=el((i,e,t,n)=>e.set(t,n,(r=n.get())=>{i[t]=r}),{test:i=>go(i),read:(i,e)=>{let t=i[e];return typeof t=="string"||typeof t=="number"?t:void 0},sync:!0})});function Yf(i,e,t){Fo();let n=Uo(i)?i:Kr(i);return n.run(Hh(void 0,"",n,e,t)),n.animation}var Fw=k(()=>{_0();Gh();S0();kh()});var xr=k(()=>{uM();Tf();Zd();zh();lh();uw();C0();pT();kh();Lw();Nw();Kh();Ga();pw();Gh();S0();Fw()});function Zf(i){return typeof i=="object"&&!Array.isArray(i)}var z0=k(()=>{});function tp(i,e,t,n){return i==null?[]:typeof i=="string"&&Zf(e)?Xf(i,t,n):i instanceof NodeList?Array.from(i):Array.isArray(i)?i.filter(r=>r!=null):[i]}var V0=k(()=>{xr();z0()});function Ow(i,e,t){return i*(e+1)+t*e}var Uw=k(()=>{});function G0(i,e){if(e.has(i))return e.get(i);let[,t,n]=i.match(/^(.+?)([+-][\d.]+)$/)||[];return e.has(t)?Math.max(0,e.get(t)+parseFloat(n)):void 0}function Bw(i,e,t,n){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,i+parseFloat(e)):e==="<"?t:e.startsWith("<")?Math.max(0,t+parseFloat(e.slice(1))):G0(e,n)??i}var H0=k(()=>{});function A3(i,e,t){for(let n=0;n<i.length;n++){let r=i[n];r.at>e&&r.at<t&&(zr(i,r),n--)}}function zw(i,e,t,n,r,s){let o=kw.get(i);if(o===void 0){o=-1/0;for(let{at:a}of i)a>o&&(o=a)}o>r&&A3(i,r,s);for(let a=0;a<e.length;a++){let l=$i(r,s,n[a]);l>o&&(o=l),i.push({value:e[a],at:l,easing:bf(t,a)})}kw.set(i,o)}var kw,Vw=k(()=>{xr();vt();kw=new WeakMap});function Gw(i,e,t=0){let n=e+1+e*t;for(let r=0;r<i.length;r++)i[r]=i[r]/n}var Hw=k(()=>{});function Ww(i,e){return i.at===e.at?i.value===null?1:e.value===null?-1:0:i.at-e.at}var Xw=k(()=>{});function Zw(i,{defaultTransition:e={},...t}={},n,r,s){let o=e.duration||.3,a=new Map,l=new Map,f={},u=new Map,h=0,d=0,c=0,m=(g,v)=>{let b=v,y=T=>typeof T=="number"?v+T:Bw(d,T,h,u);for(let T=0;T<g.length;T++){let w=g[T];if(typeof w=="string"){u.set(w,d);continue}else if(!Array.isArray(w)){let L=w.at===void 0?d:y(w.at);"sequence"in w?(h=d=L,d=m(w.sequence,L),h=L,b=Math.max(b,d)):u.set(w.name,L);continue}let[x,S,R={}]=w;R.at!==void 0&&(d=y(R.at));let C=0,I=(L,V,D,G=0,q=0)=>{let O=R3(L),{delay:Z=0,times:z=Co(O),type:P=e.type||"keyframes",repeat:te,repeatType:ve,repeatDelay:Le=0,...K}=V,{ease:le=e.ease||"easeOut",duration:J}=V;D.mixer||(D.mixer=V.mixer);let ne=typeof Z=="function"?Z(G,q):Z,$=O.length,fe=Oo(P)?P:r?.[P||"keyframes"];if($<=2&&fe){let Ae=100;if($===2&&I3(O)){let Ge=O[1]-O[0];Ae=Math.abs(Ge)}let Te={...e,...K};J!==void 0&&(Te.duration=vn(J));let Ie=To(Te,Ae,fe);le=Ie.ease,J=Ie.duration}J??(J=o);let We=d+ne;z.length===1&&z[0]===0&&(z[1]=1);let de=z.length-O.length;if(de>0&&b0(z,de),O.length===1&&O.unshift(null),te&&typeof process<"u",te&&te<C3){let Ae=J>0?Le/J:0;J=Ow(J,te,Le);let Te=[...O],Ie=[...z];le=Array.isArray(le)?[...le]:[le];let Ge=[...le],X=ve==="reverse"||ve==="mirror",Xe=Te,mt=Ge;X&&(Xe=[...Te].reverse(),ve==="reverse"&&(mt=[...Ge].reverse().map(Qe=>typeof Qe=="function"?_o(Qe):Qe)));for(let Qe=0;Qe<te;Qe++){let qe=X&&Qe%2===0,at=qe?Xe:Te,tt=qe?mt:Ge,F=(Qe+1)*(1+Ae);Ae>0&&(O.push(O[O.length-1]),z.push(F),le.push("linear")),O.push(...at);for(let Ye=0;Ye<at.length;Ye++)z.push(Ie[Ye]+F),le.push(Ye===0?"linear":bf(tt,Ye-1))}Gw(z,te,Ae)}let Ne=We+J;zw(D,O,le,z,We,Ne),C=Math.max(ne+J,C),c=Math.max(Ne,c)};if(Uo(x)){let L=qw(x,l);I(S,R,Yw("default",L))}else{let L=tp(x,S,n,f),V=L.length;for(let D=0;D<V;D++){S=S,R=R;let G=L[D],q=qw(G,l);for(let O in S)I(S[O],P3(R,O),Yw(O,q),D,V)}}h=d,d+=C,b=Math.max(b,d)}return b};m(i,0),s&&(s.duration=c,s.labels=u);let{type:_,...p}=e;return l.forEach((g,v)=>{for(let b in g){let y=g[b];y.sort(Ww);let T=[],w=[],x=[];for(let R=0;R<y.length;R++){let{at:C,value:I,easing:L}=y[R];T.push(I),w.push(xo(0,c,C)),x.push(L||"easeOut")}w[0]!==0&&(w.unshift(0),T.unshift(T[0]),x.unshift(E3)),w[w.length-1]!==1&&(w.push(1),T.push(null)),a.has(v)||a.set(v,{keyframes:{},transition:{}});let S=a.get(v);S.keyframes[b]=T,S.transition[b]={...p,duration:c,ease:x,times:w,mixer:y.mixer||e.mixer,...t}}}),a}function qw(i,e){return!e.has(i)&&e.set(i,{}),e.get(i)}function Yw(i,e){return e[i]||(e[i]=[]),e[i]}function R3(i){return Array.isArray(i)?i:[i]}function P3(i,e){return i&&i[e]?{...i,...i[e]}:{...i}}var E3,C3,D3,I3,Kw=k(()=>{xr();vt();V0();Uw();H0();Vw();Hw();Xw();E3="easeInOut",C3=20;D3=i=>typeof i=="number",I3=i=>i.every(D3)});function L3(i,e){return Uo(i)||typeof i=="number"||typeof i=="string"&&!Zf(e)}function np(i,e,t,n,r){let s=[];if(L3(i,e))s.push(Yf(i,Zf(e)&&e.default||e,t&&(t.default||t)));else{if(i==null)return s;let o=tp(i,e,n),a=o.length,l=r||{};for(let f=0;f<a;f++){let u=o[f],h=typeof t?.delay=="function"?{...t,delay:t.delay(f,a)}:t;u instanceof Element?s.push(...B0(u,e,h,void 0,l)):s.push(...E0(A0(u)??k0,u,e,h,void 0,l))}r||l.animation?.start()}return s}var W0=k(()=>{xr();z0();V0()});function Jw(i,e,t,n){let r=[],s=i.map(f=>{if(Array.isArray(f)&&typeof f[0]=="function"){let u=f[0],h=Kr(0);return h.on("change",u),f.length===1?[h,[0,1]]:f.length===2?[h,[0,1],f[1]]:[h,f[1],f[2]]}return f}),o=Zw(s,e,t,{spring:Fi},n),a=e?.reduceMotion??e?.defaultTransition?.reduceMotion,l={};return o.forEach(({keyframes:f,transition:u},h)=>{r.push(...np(h,f,{...u,reduceMotion:a},void 0,l))}),l.animation?.start(),r}var $w=k(()=>{xr();Kw();W0()});function tl({repeat:i=0,repeatDelay:e=0,repeatType:t="loop",delay:n=0},r,s,o){let a=r+e,l=o===void 0;if(l){let f=Math.max(0,s-n);o=a&&f>0?Math.min(i,Math.ceil(f/a-1e-9)-1):0,s=Math.min(f-o*a,r)}return t!=="loop"&&o%2&&(s=r-s),[o,l?s:n+o*a+s]}function N3(i,e){let t=[...i],n=typeof t[0]=="function"?Math.max(1,t.length-1):2;return t[n]={...t[n],at:e},t}function eA(i){i.pause(),i.time=0,i.stop()}var Qw,jw,Kf,tA=k(()=>{xr();vt();$w();H0();Qw=0;jw=(i,e)=>e===void 0?i:{name:i,at:e};Kf=class i{constructor(e=[],t={},n){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=Zn.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},Fo(),this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(r=>this.add(r)),n?(this.isDirty=!1,this.isWrapped=!0,this.group=new La(n),this.watch()):(this.invalidate(),this.flush())}add(e,t){return e instanceof i&&e.adopt(this),this.push({item:e,at:t})}call(e,t){return this.push({item:e,at:t,marker:{name:"_m"+Qw++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:"_m"+Qw++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(n=>{n.item===e&&(n.at=t)}),this.invalidate()}remove(e){return e instanceof i&&(e.parent=void 0),this.entries=this.entries.filter(t=>t.item!==e),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),n=this.iterationDuration,r=this.time,[s]=tl(this.options,n,r),o=tl(this.options,n,t,s)[1],a=Math.abs(this.speed);return this.speed=o<r?-a:a,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return jx(),this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&(eA(this.group),this.group=void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,n=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(n=t.animations.length?t.time:0,eA(t)),this.isRebuilding=!1);let{defaultTransition:r,onComplete:s,onUpdate:o,onRepeat:a,onReverseComplete:l,autoplay:f,scope:u,...h}=this.options,d={};u?.reduceMotion!==void 0&&(d.reduceMotion=u.reduceMotion),u?.skipAnimations!==void 0&&(d.skipAnimations=u.skipAnimations),Object.assign(d,h);let c=new Map,m={},_=Zn.current;Zn.current=this.motionScope;let p;try{p=Jw(this.toSequence(c),{defaultTransition:r,...d},u,m)}finally{Zn.current=_}let g=m.labels,v=d.duration??m.duration,b=m.duration?v/m.duration:1;if(g.forEach((C,I)=>g.set(I,C*b)),this.markers=[],c.forEach((C,I)=>{C.time=g.get(I),g.delete(I),v=Math.max(v,C.time),this.markers.push(C)}),this.markers.sort((C,I)=>C.time-I.time),this.labels=g,this.totalDuration=v,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let C=this.clock=Kr(0);C.on("change",I=>C===this.clock&&this.onClock(I)),p.unshift(this.clockAnimation=Yf(C,[0,v],{...d,duration:v,ease:"linear"}))}let y=this.group=new La(p),{delay:T=0,repeat:w=0,repeatDelay:x=0}=this.options,[S,R]=tl(this.options,e,n);n>T&&(n=tl(this.options,v,Math.min(R,v),S)[1]),this.isDone&&n<T+(w+1)*(v+x)-x&&this.newFinished(),this.scrollTimeline?this.detachScroll=y.attachTimeline(this.scrollTimeline):(y.speed=this.playbackSpeed,this.isPaused&&y.pause(),n&&(y.time=n)),this.repeatIndex=this.currentRepeat(),this.prevTime=n||-1,this.watch()}toSequence(e){return this.entries.map(({item:t,at:n,marker:r})=>r?(e.set(r.name,r),jw(r.name,n)):t instanceof i?{sequence:t.toSequence(e),at:n}:typeof t=="string"?jw(t,n):n===void 0?t:Array.isArray(t)?N3(t,n):{...t,at:n})}resolve(e){return this.flush(),typeof e=="number"?e:G0(e,this.labels)??this.time}currentRepeat(){return tl(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:n,onRepeat:r,repeatType:s="loop"}=this.options;n?.(e);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let l=this.speed>0==(s==="loop"||!(this.repeatIndex%2)),f=l?this.totalDuration:0;if(this.cross(t,f))return;this.repeatIndex+=a,r?.(),t=s==="loop"?l?-1:1/0:f}this.cross(t,e)}cross(e,t){if(e===t)return;let n=t>e,r=o=>n?o>e&&o<=t:o<e&&o>=t;this.stopAt!==void 0&&r(this.stopAt)&&(t=this.stopAt);let s=n?this.markers:[...this.markers].reverse();for(let o of s)if(r(o.time)&&(o.callback?.(n?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&r(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=tl(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:n}=this.options,r=this.speed<0&&n||t,s=this.resolveFinished;r?.(),s()})}newFinished(){this.isDone=!1,this.finished=new Promise(n=>{this.resolveFinished=n});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&zr(e.animations,this)})}}});function F3(i){return Array.isArray(i)&&i.some(e=>Array.isArray(e)||e?.sequence)}function nA(i={}){let{scope:e,reduceMotion:t,skipAnimations:n}=i;function r(s,o,a){let l=Zn.current?.transition,f={};t!==void 0&&(f.reduceMotion=t),n!==void 0&&(f.skipAnimations=n);let u;if(F3(s)){let h={...f,...o,scope:e};l&&(h.defaultTransition={...l,...h.defaultTransition}),h.reduceMotion=o?.reduceMotion??h.defaultTransition?.reduceMotion??t,u=new Kf(s,h)}else{let{onComplete:h,...d}=a||{},c={...f,...l,...d},{onUpdate:m}=d,_=typeof s=="number"||typeof s=="string"&&(typeof o=="string"||Array.isArray(o))?[m||(()=>{}),Array.isArray(o)?o:[s,o],{...c,onUpdate:void 0}]:[s,o,c];u=new Kf([_],{...f,onComplete:h,scope:e},np(s,o,c,e))}return u}return r}var X0,iA=k(()=>{xr();tA();W0();X0=Object.assign(nA(),{addEffect:w0,removeEffect:qh})});function q0(i,e,{root:t,margin:n,amount:r="some"}={}){let s=Xf(i);e=D0(e);let o=new WeakMap,a=f=>{f.forEach(u=>{let h=o.get(u.target);if(u.isIntersecting!==!!h)if(u.isIntersecting){let d=e(u.target,u);typeof d=="function"?o.set(u.target,d):l.unobserve(u.target)}else typeof h=="function"&&(h(u),o.delete(u.target))})},l=new IntersectionObserver(a,{root:t,rootMargin:n,threshold:typeof r=="number"?r:O3[r]});return s.forEach(f=>l.observe(f)),P0(()=>l.disconnect())}var O3,rA=k(()=>{xr();O3={some:0,all:1}});var sA=k(()=>{xr();vt();iA();rA()});var oA=k(()=>{sA()});function uA(i,e,t){return Math.max(i,Math.min(e,t))}function U3(i,e,t){return(1-t)*i+t*e}function B3(i,e,t,n){return U3(i,e,1-Math.exp(-t*n))}function k3(i,e){return(i%e+e)%e}function G3(i,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,i.apply(this,n)},e)}}function lA(i,e){return i===1?W3:i===2?e:1}var aA,z3,V3,H3,cA,W3,Ns,X3,fA,Jf,Y0,hA=k(()=>{aA="1.3.31";z3=.05,V3=class{constructor(){Fe(this,"isRunning",!1);Fe(this,"value",0);Fe(this,"from",0);Fe(this,"to",0);Fe(this,"currentTime",0);Fe(this,"lerp");Fe(this,"duration");Fe(this,"easing");Fe(this,"onUpdate")}advance(i){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=i;let t=uA(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=B3(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<z3&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(i,e,{lerp:t,duration:n,easing:r,onStart:s,onUpdate:o}){this.from=this.value=i,this.to=e,this.lerp=t,this.duration=n,this.easing=r,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};H3=class{constructor(i,e,{autoResize:t=!0,debounce:n=250}={}){Fe(this,"wrapper");Fe(this,"content");Fe(this,"width",0);Fe(this,"height",0);Fe(this,"scrollHeight",0);Fe(this,"scrollWidth",0);Fe(this,"debouncedResize");Fe(this,"wrapperResizeObserver");Fe(this,"contentResizeObserver");Fe(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Fe(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Fe(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=i,this.content=e,t&&(this.debouncedResize=G3(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},cA=class{constructor(){Fe(this,"events",{})}emit(i,...e){let t=this.events[i]||[];for(let n=0,r=t.length;n<r;n++)t[n]?.(...e)}on(i,e){return this.events[i]?this.events[i].push(e):this.events[i]=[e],()=>{this.events[i]=this.events[i]?.filter(t=>e!==t)}}off(i,e){this.events[i]=this.events[i]?.filter(t=>e!==t)}destroy(){this.events={}}},W3=100/6,Ns={passive:!1};X3=class{constructor(i,e={wheelMultiplier:1,touchMultiplier:1}){Fe(this,"element");Fe(this,"options");Fe(this,"touchStart",{x:0,y:0});Fe(this,"lastDelta",{x:0,y:0});Fe(this,"window",{width:0,height:0});Fe(this,"emitter",new cA);Fe(this,"onTouchStart",i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})});Fe(this,"onTouchMove",i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i,n=-(e-this.touchStart.x)*this.options.touchMultiplier,r=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:r},this.emitter.emit("scroll",{deltaX:n,deltaY:r,event:i})});Fe(this,"onTouchEnd",i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})});Fe(this,"onWheel",i=>{let{deltaMode:e}=i,{deltaX:t,deltaY:n}=i,r=lA(e,this.window.width),s=lA(e,this.window.height);t*=r,n*=s,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:i})});Fe(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=i,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ns),this.element.addEventListener("touchstart",this.onTouchStart,Ns),this.element.addEventListener("touchmove",this.onTouchMove,Ns),this.element.addEventListener("touchend",this.onTouchEnd,Ns)}on(i,e){return this.emitter.on(i,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ns),this.element.removeEventListener("touchstart",this.onTouchStart,Ns),this.element.removeEventListener("touchmove",this.onTouchMove,Ns),this.element.removeEventListener("touchend",this.onTouchEnd,Ns)}},fA=i=>Math.min(1,1.001-2**(-10*i)),Jf=new WeakMap,Y0=class dA{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:f,lerp:u=.1,infinite:h=!1,orientation:d="vertical",gestureOrientation:c=d==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:_=1,autoResize:p=!0,prevent:g,virtualScroll:v,overscroll:b=!0,autoRaf:y=!1,anchors:T=!1,autoToggle:w=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:S=!1,naiveDimensions:R=S,stopInertiaOnNavigate:C=!1,respectReducedMotion:I=!0}={}){Fe(this,"_isScrolling",!1);Fe(this,"_isStopped",!1);Fe(this,"_isLocked",!1);Fe(this,"_isManuallyLocked",!1);Fe(this,"_preventNextNativeScrollEvent",!1);Fe(this,"_resetVelocityTimeout",null);Fe(this,"_rafId",null);Fe(this,"_isDraggingSelection",!1);Fe(this,"nestedInstances",new Set);Fe(this,"_nestedSweepFrame",0);Fe(this,"_adopter",null);Fe(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Fe(this,"isTouching");Fe(this,"isIos");Fe(this,"time",0);Fe(this,"userData",{});Fe(this,"lastVelocity",0);Fe(this,"velocity",0);Fe(this,"direction",0);Fe(this,"options");Fe(this,"targetScroll");Fe(this,"animatedScroll");Fe(this,"animate",new V3);Fe(this,"emitter",new cA);Fe(this,"dimensions");Fe(this,"virtualScroll");Fe(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Fe(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Fe(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Fe(this,"onClick",e=>{let t=e.composedPath().filter(r=>r instanceof HTMLAnchorElement&&r.href).map(r=>new URL(r.href)),n=new URL(window.location.href);if(this.options.anchors){let r=t.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(r){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(r.hash);this.scrollTo(o,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(r=>n.host===r.host&&n.pathname!==r.pathname)){this.internalReset();return}});Fe(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Fe(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let s=r.type.includes("touch"),o=r.type.includes("wheel");if(s&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let a=t===0&&n===0;if(this.options.syncTouch&&s&&r.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&t===0,f=this.options.allowNestedScroll==="smooth";if(a||l&&!f)return;let u=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let h=r.composedPath();h=h.slice(0,h.indexOf(this.rootElement));let d=this.options.prevent,c=y=>typeof d=="function"&&d?.(y)||y.hasAttribute?.("data-lenis-prevent")||u==="vertical"&&y.hasAttribute?.("data-lenis-prevent-vertical")||u==="horizontal"&&y.hasAttribute?.("data-lenis-prevent-horizontal")||s&&y.hasAttribute?.("data-lenis-prevent-touch")||o&&y.hasAttribute?.("data-lenis-prevent-wheel"),m=h.find(y=>y instanceof HTMLElement&&(c(y)||this.options.allowNestedScroll&&this.hasNestedScroll(y,{deltaX:t,deltaY:n})));if(m){f&&(o&&this.options.smoothWheel||s&&this.options.syncTouch)&&!h.slice(h.indexOf(m)).some(y=>y instanceof HTMLElement&&c(y))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,e);return}if(l)return;let _=this.options.syncTouch&&s||this.options.smoothWheel&&o,p=!_&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!p){r.cancelable&&r.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let g=n;this.options.gestureOrientation==="both"?g=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation==="horizontal"&&(g=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:n)>0||this.animatedScroll===this.limit&&(this._adopter?g:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let v=s&&this.options.syncTouch,b=s&&r.type==="touchend";b&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,...v?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Fe(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Fe(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=aA,window.lenis||(window.lenis={}),window.lenis.version=aA,d==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof f!="function"?f=fA:typeof f=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:f,lerp:u,infinite:h,gestureOrientation:c,orientation:d,touchMultiplier:m,wheelMultiplier:_,autoResize:p,prevent:g,virtualScroll:v,overscroll:b,autoRaf:y,anchors:T,autoToggle:w,allowNestedScroll:x,naiveDimensions:R,stopInertiaOnNavigate:C,respectReducedMotion:I},this.dimensions=new H3(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new X3(n,{touchMultiplier:m,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Jf.set(this.rootElement,this)}static get(e){return Jf.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Jf.get(this.rootElement)===this&&Jf.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let s=r[0],o=r[r.length-1],a=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=a,f=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||f}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:f,onComplete:u,force:h=!1,userData:d}={}){if(this.prefersReducedMotion&&(s?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!h)return;let c=e,m=t;if(typeof c=="string"&&["top","left","start","#"].includes(c))c=0;else if(typeof c=="string"&&["bottom","right","end"].includes(c))c=this.limit;else{let _=null;if(typeof c=="string"?(_=c.startsWith("#")?document.getElementById(c.slice(1)):document.querySelector(c),_||(c==="#top"?c=0:console.warn("Lenis: Target not found",c))):c instanceof Element&&(_=c),_){if(this.options.wrapper!==window){let T=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?T.left:T.top}let p=_.getBoundingClientRect(),g=getComputedStyle(_),v=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),b=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(b.scrollPaddingLeft):Number.parseFloat(b.scrollPaddingTop);c=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(y)?0:y)}}if(typeof c=="number"){if(c+=m,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let _=c-this.animatedScroll;_>this.limit/2?c-=this.limit:_<-this.limit/2&&(c+=this.limit)}}else c=uA(0,c,this.limit);if(c===this.targetScroll){f?.(this),u?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=c,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=c),typeof a=="number"&&typeof l!="function"?l=fA:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,c,{duration:a,easing:l,lerp:o,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling="smooth",f?.(this)},onUpdate:(_,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),s&&(this.targetScroll=_),p||this.emit(),p&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Jf.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let n=getComputedStyle(e),r=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,o=r&&!s?"horizontal":"vertical",a=window.lenis?.horizontal,l=new dA({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||(e._lenis={});let s=e._lenis,o,a,l,f,u,h,d,c,m,_;if(r-(s.time??0)>2e3){s.time=Date.now();let x=window.getComputedStyle(e);if(s.computedStyle=x,o=["auto","overlay","scroll"].includes(x.overflowX),a=["auto","overlay","scroll"].includes(x.overflowY),u=["auto"].includes(x.overscrollBehaviorX),h=["auto"].includes(x.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;d=e.scrollWidth,c=e.scrollHeight,m=e.clientWidth,_=e.clientHeight,l=d>m,f=c>_,s.isScrollableX=l,s.isScrollableY=f,s.scrollWidth=d,s.scrollHeight=c,s.clientWidth=m,s.clientHeight=_,s.hasOverscrollBehaviorX=u,s.hasOverscrollBehaviorY=h}else l=s.isScrollableX,f=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,d=s.scrollWidth,c=s.scrollHeight,m=s.clientWidth,_=s.clientHeight,u=s.hasOverscrollBehaviorX,h=s.hasOverscrollBehaviorY;if(!(o&&l||a&&f))return!1;let p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical",g,v,b,y,T,w;if(p==="horizontal")g=Math.round(e.scrollLeft),v=d-m,b=t,y=o,T=l,w=u;else if(p==="vertical")g=Math.round(e.scrollTop),v=c-_,b=n,y=a,T=f,w=h;else return!1;return!w&&(g>=v||g<=0)?!0:(b>0?g<v:g>0)&&y&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?k3(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}}});var ip,Z0=k(()=>{ip={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"}});var pA,mA,gA=k(()=>{Z0();pA=([i,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{let s=pA(r);n.appendChild(s)}),n},mA=(i,e={})=>{let n={...ip,...e};return pA(["svg",n,i])}});var xA,_A=k(()=>{xA=(...i)=>{let e=new Set;for(let t of i)if(typeof t=="string")for(let n of t.split(/\s+/))n&&e.add(n);return[...e].join(" ")}});var K0,yA=k(()=>{K0=i=>{if(i==null||typeof i!="object")return!1;for(let e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&i[e]!=null)return!0;return!1}});var vA,SA=k(()=>{vA=i=>{let e="",t=!1;for(let n of i){if(n==="-"||n==="_"||n<=" "){t=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=t?n.toUpperCase():n,t=!1}return e}});var MA,bA=k(()=>{SA();MA=i=>{let e=vA(i);return e.charAt(0).toUpperCase()+e.slice(1)}});var q3,TA,J0,wA=k(()=>{gA();Z0();_A();yA();bA();q3=i=>Array.from(i.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),TA=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],J0=(i,{nameAttr:e,icons:t,attrs:n})=>{let r=i.getAttribute(e);if(r==null)return;let s=MA(r),o=t[s];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);let a=q3(i),l=K0(a)||K0(n)?{}:{"aria-hidden":"true"},f={...ip,"data-lucide":r,...l,...n,...a},u=TA(a),h=TA(n),d=xA("lucide",`lucide-${r}`,...u,...h);d&&Object.assign(f,{class:d});let c=mA(o,f);return i.parentNode?.replaceChild(c,i)}});var $0,AA=k(()=>{$0=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]]});var Q0,EA=k(()=>{Q0=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]});var j0,CA=k(()=>{j0=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]});var e_,RA=k(()=>{e_=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]]});var t_,PA=k(()=>{t_=[["path",{d:"M20 6 9 17l-5-5"}]]});var n_,DA=k(()=>{n_=[["path",{d:"m9 18 6-6-6-6"}]]});var i_,IA=k(()=>{i_=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]]});var r_,LA=k(()=>{r_=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]]});var s_,NA=k(()=>{s_=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]]});var o_,FA=k(()=>{o_=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]]});var a_,OA=k(()=>{a_=[["path",{d:"M15 6a9 9 0 0 0-9 9V3"}],["circle",{cx:"18",cy:"6",r:"3"}],["circle",{cx:"6",cy:"18",r:"3"}]]});var l_,UA=k(()=>{l_=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]]});var rp,BA=k(()=>{rp=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]});var f_,kA=k(()=>{f_=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]]});var u_,zA=k(()=>{u_=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]]});var c_,VA=k(()=>{c_=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]]});var d_,GA=k(()=>{d_=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]]});var h_,HA=k(()=>{h_=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]]});var p_,WA=k(()=>{p_=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]]});var m_,XA=k(()=>{m_=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]]});var g_,qA=k(()=>{g_=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]]});var x_,YA=k(()=>{x_=[["path",{d:"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"}]]});var __,ZA=k(()=>{wA();AA();EA();CA();RA();PA();DA();IA();LA();NA();FA();OA();UA();BA();kA();zA();VA();GA();HA();WA();XA();qA();YA();__=({icons:i={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(o=>J0(o,{nameAttr:e,icons:i,attrs:t})),r&&Array.from(n.querySelectorAll("template")).forEach(a=>__({icons:i,nameAttr:e,attrs:t,root:a.content,inTemplates:r})),e==="data-lucide"){let o=n.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>J0(a,{nameAttr:"icon-name",icons:i,attrs:t})))}}});var $3=$A(()=>{fv();mS();aM();oA();hA();ZA();Sa.registerPlugin(ot);var Y3={Activity:$0,ArrowRight:Q0,ArrowUpRight:j0,BookOpen:e_,Check:t_,ChevronRight:n_,Coins:i_,Copy:r_,Cpu:s_,ExternalLink:o_,GitBranch:a_,Globe:l_,Layers:rp,Lock:f_,Radio:u_,Search:c_,Send:d_,ShieldCheck:h_,Terminal:p_,Users:m_,Wallet:g_,Zap:x_};function Z3(i){__({icons:Y3,attrs:{"stroke-width":1.65,"aria-hidden":"true"},...i?{root:i}:{}})}function K3(){if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return null;let e=new Y0({duration:1.05,easing:n=>Math.min(1,1.001-Math.pow(2,-10*n)),orientation:"vertical",smoothWheel:!0,wheelMultiplier:.95,touchMultiplier:1.4});e.on("scroll",ot.update);let t=n=>{e.raf(n*1e3)};return Sa.ticker.add(t),Sa.ticker.lagSmoothing(0),e}function J3(i){if(!i)return{setHighlight(){},destroy(){}};let e=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,t;try{t=new Xc({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return{setHighlight(){},destroy(){}}}t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.setClearColor(0,0);let n=new ml,r=new On(42,16/9,.1,120);r.position.set(0,6.2,14.2),r.lookAt(0,-.4,0);let s=new Ws(46,28,96,60);s.rotateX(-Math.PI/2);let o={uTime:{value:0},uMouse:{value:new _t(0,0)},uAccent:{value:new it("#10b981")},uAccentMix:{value:.18}},a=new ui({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
      uniform float uTime;
      uniform vec2 uMouse;
      varying vec3 vWorldPos;
      varying float vElev;
      void main() {
        vec3 pos = position;
        float distMouse = length(pos.xz - vec2(uMouse.x * 12.0, -uMouse.y * 6.0));
        float wave = sin(pos.x * 0.32 + uTime * 0.65) * cos(pos.z * 0.28 - uTime * 0.45) * 0.24;
        float ripple = exp(-distMouse * 0.16) * 0.52;
        pos.y += wave + ripple;
        vElev = wave + ripple;
        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform vec2 uMouse;
      uniform vec3 uAccent;
      uniform float uAccentMix;
      varying vec3 vWorldPos;
      varying float vElev;

      float gridLine(vec2 coord, float scale, float width) {
        vec2 p = coord * scale;
        vec2 g = abs(fract(p - 0.5) - 0.5) / fwidth(p);
        float l = min(g.x, g.y);
        return 1.0 - min(l / width, 1.0);
      }

      void main() {
        float minor = gridLine(vWorldPos.xz, 1.0, 1.15);
        float major = gridLine(vWorldPos.xz, 0.25, 1.5);
        float distCenter = length(vWorldPos.xz * vec2(0.045, 0.085));
        float radialFade = smoothstep(1.18, 0.12, distCenter);

        float distMouse = length(vWorldPos.xz - vec2(uMouse.x * 12.0, -uMouse.y * 6.0));
        float spotlight = exp(-distMouse * 0.18);

        // Luminous $1.00 PAR meridian plane at x = 2.0
        float parBand = exp(-abs(vWorldPos.x - 2.0) * 1.45);

        vec3 baseLine = vec3(0.24, 0.30, 0.40);
        vec3 col = mix(baseLine, uAccent, clamp(uAccentMix + spotlight * 0.55, 0.0, 0.85));
        col = mix(col, vec3(0.92, 0.35, 0.20), parBand * 0.52);

        float alpha = (minor * 0.34 + major * 0.68 + parBand * 0.28) * radialFade;
        alpha += spotlight * major * 0.38 * radialFade;
        alpha *= clamp(0.76 + vElev * 0.6, 0.35, 1.0);

        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),l=new Ci(s,a);l.position.y=-2.2,n.add(l);let f=[{id:"vertex",z:-3.2,color:new it("#10b981"),speed:4.8,count:68},{id:"aistudio",z:-1.1,color:new it("#14b8a6"),speed:3.6,count:56},{id:"claude",z:1,color:new it("#ea5833"),speed:2.9,count:56},{id:"azure",z:3.1,color:new it("#3b82f6"),speed:2.2,count:44}],u=f.reduce((Z,z)=>Z+z.count,0),h=new Float32Array(u*3),d=new Float32Array(u*3),c=new Float32Array(u),m=[],_=0;for(let Z of f)for(let z=0;z<Z.count;z++){let P=-20+Math.random()*40,te=-1.65+(Math.random()-.5)*.35,ve=Z.z+(Math.random()-.5)*.55;h[_*3]=P,h[_*3+1]=te,h[_*3+2]=ve,d[_*3]=Z.color.r,d[_*3+1]=Z.color.g,d[_*3+2]=Z.color.b,c[_]=2.8+Math.random()*4.4,m.push({routeId:Z.id,speed:Z.speed*(.72+Math.random()*.56),baseColor:Z.color,baseSize:c[_],phase:Math.random()*Math.PI*2}),_++}let p=new Gi;p.setAttribute("position",new Kn(h,3)),p.setAttribute("aColor",new Kn(d,3)),p.setAttribute("aSize",new Kn(c,1));let g=new ui({transparent:!0,depthWrite:!1,blending:El,uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
      attribute vec3 aColor;
      attribute float aSize;
      uniform float uPixelRatio;
      varying vec3 vColor;
      void main() {
        vColor = aColor;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float core = smoothstep(0.5, 0.06, d);
        gl_FragColor = vec4(vColor, core * 0.85);
      }
    `}),v=new yl(p,g);n.add(v);let b=null,y=0,T=0,w=0,x=0,S=!0,R=0,C=new wl,I={vertex:"#10b981",aistudio:"#14b8a6",claude:"#ea5833",azure:"#3b82f6"};function L(){let Z=i.parentElement;if(!Z)return;let z=Math.max(Z.clientWidth,320),P=Math.max(Z.clientHeight,320);t.setSize(z,P,!1),r.aspect=z/P,r.updateProjectionMatrix()}let V=typeof ResizeObserver<"u"?new ResizeObserver(L):null;V&&i.parentElement&&V.observe(i.parentElement),L();let D=typeof IntersectionObserver<"u"?new IntersectionObserver(Z=>{S=Z.some(z=>z.isIntersecting)},{threshold:.02}):null;D&&D.observe(i);function G(Z){let z=i.getBoundingClientRect();!z.width||!z.height||(y=((Z.clientX-z.left)/z.width-.5)*2,T=((Z.clientY-z.top)/z.height-.5)*2)}window.addEventListener("pointermove",G,{passive:!0});function q(){let Z=Math.min(C.getDelta(),.05),z=C.elapsedTime;w+=(y-w)*.06,x+=(T-x)*.06,o.uTime.value=z,o.uMouse.value.set(w,x),r.position.x=w*1.15,r.position.y=6.2-x*.45,r.lookAt(0,-.5,0);let P=p.attributes.position,te=p.attributes.aSize;for(let ve=0;ve<m.length;ve++){let Le=m[ve],K=b&&b===Le.routeId?2.15:b?.45:1,le=P.getX(ve)+Le.speed*K*Z;le>20&&(le=-20),P.setX(ve,le);let J=-1.6+Math.sin(z*1.8+Le.phase)*.14;P.setY(ve,J),te.setX(ve,Le.baseSize*(b===Le.routeId?1.55:b?.5:1))}P.needsUpdate=!0,te.needsUpdate=!0,t.render(n,r)}function O(){R=requestAnimationFrame(O),S&&q()}return e?q():O(),{setHighlight(Z){b=Z||null;let z=I[b]||"#10b981";o.uAccent.value.set(z),o.uAccentMix.value=b?.42:.18,e&&q()},destroy(){cancelAnimationFrame(R),window.removeEventListener("pointermove",G),V&&V.disconnect(),D&&D.disconnect(),s.dispose(),a.dispose(),p.dispose(),g.dispose(),t.dispose()}}}window.ApikeyTech={gsap:Sa,ScrollTrigger:ot,motion:{animate:X0,spring:Fi,inView:q0},Lenis:Y0,renderIcons:Z3,initSmoothScroll:K3,initOpticalCanvas:J3}});$3();})();
