(()=>{var a_=Object.defineProperty;var Ne=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var o_=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},l_=(i,t)=>{for(var e in t)a_(i,e,{get:t[e],enumerable:!0})};function c_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function h_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function h0(){let i=Gr("canvas");return i.style.display="block",i}function ja(...i){let t="THREE."+i.shift();Vr?Vr("log",t,...i):console.log(t,...i)}function u0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=u0(i);let t="THREE."+i.shift();if(Vr)Vr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=u0(i);let t="THREE."+i.shift();if(Vr)Vr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vs(...i){let t=i.join(" ");t in Hp||(Hp[t]=!0,Xt(...i))}function d0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Fd(i,t){return(i%t+t)%t}function u_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function d_(i,t,e){return i!==t?(e-i)/(t-i):0}function Ya(i,t,e){return(1-e)*i+e*t}function f_(i,t,e,n){return Ya(i,t,1-Math.exp(-e*n))}function p_(i,t=1){return t-Math.abs(Fd(i,t*2)-t)}function m_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function g_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function x_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function __(i,t){return i+Math.random()*(t-i)}function v_(i){return i*(.5-Math.random())}function y_(i){i!==void 0&&(Gp=i);let t=Gp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function M_(i){return i*qa}function b_(i){return i*qs}function S_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function w_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Od(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function T_(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),h=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*p,c*h,o*l);break;case"YXY":i.set(c*h,o*u,c*p,o*l);break;case"ZYZ":i.set(c*p,c*h,o*u,o*l);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kd(i,t){if(t.constructor===Float32Array)return i;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zd(i,t){if(t.constructor===Float32Array)return i;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function E_(){let i={enabled:!0,workingColorSpace:Nn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nn]:{primaries:t,whitePoint:n,transfer:Ja,toXYZ:Wp,fromXYZ:Xp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Wp,fromXYZ:Xp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Nu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}function Fu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Wu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zs.fromArray(i,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=t.dot(zs),l=e.dot(zs),u=n.dot(zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}function tm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function G_(i,t,e,n,s,r,a,o){let c;if(t.side===yn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Pi,o),c===null)return null;Gl.copy(o),Gl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Gl);return l<e.near||l>e.far?null:{distance:l,point:Gl.clone(),object:i}}function Vl(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,kl),i.getVertexPosition(c,zl),i.getVertexPosition(l,Bl);let u=G_(i,t,e,n,kl,zl,Bl,im);if(u){let d=new L;Ms.getBarycoord(im,kl,zl,Bl,d),s&&(u.uv=Ms.getInterpolatedAttribute(s,o,c,l,d,new at)),r&&(u.uv1=Ms.getInterpolatedAttribute(r,o,c,l,d,new at)),a&&(u.normal=Ms.getInterpolatedAttribute(a,o,c,l,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new L,materialIndex:0};Ms.getNormal(kl,zl,Bl,f.normal),u.face=f,u.barycoord=d}return u}function $l(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(fc.fromBufferAttribute(o,s),pc.fromBufferAttribute(o,r),e.distanceSqToSegment(fc,pc,Zu,fm)>n)return;Zu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Zu);if(!(l<t.near||l>t.far))return{distance:l,point:fm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function xm(i,t,e,n,s,r,a){let o=cd.distanceSqToPoint(i);if(o<e){let c=new L;cd.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Bd(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,h=(o-a)/u-(c-a)/(u+d)+(c-o)/d;f*=u,h*=u,s(a,o,f,h)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function ym(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Y_(i,t){let e=1-i;return e*e*t}function $_(i,t){return 2*(1-i)*i*t}function K_(i,t){return i*i*t}function $a(i,t,e,n){return Y_(i,t)+$_(i,e)+K_(i,n)}function J_(i,t){let e=1-i;return e*e*e*t}function j_(i,t){let e=1-i;return 3*e*e*i*t}function Z_(i,t){return 3*(1-i)*i*i*t}function Q_(i,t){return i*i*i*t}function Ka(i,t,e,n,s){return J_(i,t)+j_(i,e)+Z_(i,n)+Q_(i,s)}function tv(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=m0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=rv(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let u=o,d=c;for(let f=e;f<s;f+=e){let h=i[f],p=i[f+1];h<o&&(o=h),p<c&&(c=p),h>u&&(u=h),p>d&&(d=p)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return go(r,a,e,o,c,l,0),a}function m0(i,t,e,n,s){let r;if(s===gv(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Mm(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Mm(a/n|0,i[a],i[a+1],r);return r&&Zr(r,r.next)&&(_o(r),r=r.next),r}function Js(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function go(i,t,e,n,s,r,a){if(!i)return;!a&&r&&hv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?nv(i,n,s,r):ev(i)){t.push(c.i,i.i,l.i),_o(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=iv(Js(i),t),go(i,t,e,n,s,r,2)):a===2&&sv(i,t,e,n,s,r):go(Js(i),t,e,n,s,r,1);break}}}function ev(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,u=Math.min(s,r,a),d=Math.min(o,c,l),f=Math.max(s,r,a),h=Math.max(o,c,l),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&Wa(s,o,r,c,a,l,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function nv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,f=a.y,h=Math.min(o,c,l),p=Math.min(u,d,f),x=Math.max(o,c,l),m=Math.max(u,d,f),g=ud(h,p,t,e,n),_=ud(x,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=_;){if(M.x>=h&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Wa(o,u,c,d,l,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=h&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Wa(o,u,c,d,l,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=h&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Wa(o,u,c,d,l,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=h&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Wa(o,u,c,d,l,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function iv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zr(n,s)&&x0(n,e,e.next,s)&&xo(n,s)&&xo(s,n)&&(t.push(n.i,e.i,s.i),_o(e),_o(e.next),e=i=s),e=e.next}while(e!==i);return Js(e)}function sv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fv(a,o)){let c=_0(a,o);a=Js(a,a.next),c=Js(c,c.next),go(a,t,e,n,s,r,0),go(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function rv(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=m0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(dv(l))}s.sort(av);for(let r=0;r<s.length;r++)e=ov(s[r],e);return e}function av(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ov(i,t){let e=lv(i,t);if(!e)return t;let n=_0(e,i);return Js(n,n.next),Js(e,e.next)}function lv(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Zr(i,e))return e;do{if(Zr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&g0(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);xo(e,i)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&cv(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function cv(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function hv(i,t,e,n){let s=i;do s.z===0&&(s.z=ud(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,uv(s)}function uv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function ud(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function dv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function g0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Wa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&g0(i,t,e,n,s,r,a,o)}function fv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pv(i,t)&&(xo(i,t)&&xo(t,i)&&mv(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||Zr(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zr(i,t){return i.x===t.x&&i.y===t.y}function x0(i,t,e,n){let s=Zl(Xe(i,t,e)),r=Zl(Xe(i,t,n)),a=Zl(Xe(e,n,i)),o=Zl(Xe(e,n,t));return!!(s!==r&&a!==o||s===0&&jl(i,e,t)||r===0&&jl(i,n,t)||a===0&&jl(e,i,n)||o===0&&jl(e,t,n))}function jl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zl(i){return i>0?1:i<0?-1:0}function pv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&x0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xo(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function mv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _0(i,t){let e=dd(i.i,i.x,i.y),n=dd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mm(i,t,e,n){let s=dd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function bm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function _v(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wm(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function wm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}function ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function bv(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Tm(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let c=0;c!==t;++c)s[a++]=i[o+c]}return s}function Sv(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}function v0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Tv(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=v0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=wv(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function Em(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Am(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Ev(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return ws;case"color":return Ao;case"quaternion":return Qi;case"bool":case"boolean":return ji;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Av(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Ev(i.type);if(i.times===void 0){let n=[],s=[];Sv(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Xa(i.settings)&&(e.settings={inTangents:ys(i.settings.inTangents,Float32Array),outTangents:ys(i.settings.outTangents,Float32Array)}),e}function Rm(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Rv(){this._document.hidden===!1&&this.reset()}function Wd(i,t,e,n){let s=Ov(n);switch(e){case Rd:return i*t;case Hc:return i*t/s.components*s.byteLength;case Gc:return i*t/s.components*s.byteLength;case Es:return i*t*2/s.components*s.byteLength;case Vc:return i*t*2/s.components*s.byteLength;case Cd:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case Wc:return i*t*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qc:case $c:return Math.max(i,16)*Math.max(t,8)/4;case Xc:case Yc:return Math.max(i,8)*Math.max(t,8)/2;case Kc:case Jc:case Zc:case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jc:case $o:case th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ih:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ph:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mh:case gh:case xh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _h:case vh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ko:case yh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ov(i){switch(i){case Vn:case wd:return{byteLength:1,components:1};case aa:case Td:case rn:return{byteLength:2,components:1};case zc:case Bc:return{byteLength:2,components:4};case gi:case kc:case Jn:return{byteLength:4,components:1};case Ed:case Ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Nm,yd,Dm,Uo,Lc,ia,Pi,yn,En,ns,Ts,On,Md,bd,Nc,er,Um,Fm,Om,km,zm,Bm,Hm,Gm,Fo,Oo,Vm,Wm,Xm,qm,Ym,$m,Km,Jm,jm,ic,sc,rc,kr,ac,oc,zr,lc,Dc,Zm,Qm,Ii,ko,zo,Bo,Ho,Go,nr,Vo,sd,t0,Sd,ir,sa,Uc,Fc,wi,si,Br,Ye,Oc,sr,ze,ra,kn,Vn,wd,Td,aa,kc,gi,Jn,rn,zc,Bc,rr,Ed,Ad,Rd,Cd,ai,$i,is,Hc,Gc,Es,Vc,Wc,Wo,Xo,qo,Yo,Xc,qc,Yc,$c,Kc,Jc,jc,Zc,Qc,$o,th,eh,nh,ih,sh,rh,ah,oh,lh,ch,hh,uh,dh,fh,ph,mh,gh,xh,_h,vh,Ko,yh,Ws,Xs,ec,rd,ad,od,ld,e0,Pd,Jo,oa,n0,jo,i0,jn,Re,Nn,Ja,ye,nc,s0,r0,a0,o0,Id,l0,c0,Ld,Nd,Dd,Ud,ri,Hr,Hp,Vr,f0,Ti,Sn,Gp,qa,qs,Pe,Xd,at,gn,qd,L,Iu,Vp,Yd,ee,Lu,Wp,Xp,re,Sr,cc,A_,Wr,R_,Du,$e,$d,Ae,hc,Ke,Za,uc,Ic,Jt,wr,hi,C_,P_,ms,Rl,Wn,qp,Yp,qn,Qa,I_,$p,Tr,Hi,Cl,Fa,L_,N_,Kp,Jp,jp,Zp,D_,Er,Uu,Ce,Te,U_,Xr,p0,gs,Pl,ut,wn,Ki,ui,Gi,Ou,Vi,Ar,Rr,Qp,ku,zu,Bu,Hu,Gu,Vu,Ms,Yn,Wi,di,Il,Cr,Pr,Ir,xs,_s,ks,Oa,Ll,Nl,zs,Ze,Dl,F_,Qe,to,eo,ae,O_,ka,Xu,Bn,k_,ii,qu,Lr,Xn,za,mn,Ue,qr,Ln,Yr,Yu,z_,B_,fi,H_,Tn,Xi,$u,Ul,Fl,Ys,Fe,em,Bs,Ol,nm,kl,zl,Bl,Ku,Hl,im,Gl,Gt,Ba,sm,rm,V_,am,Wl,Ju,om,ju,no,$r,Ei,lm,W_,io,Dn,Nr,cm,Xl,hm,X_,Ha,Ga,pi,Hs,q_,ql,bs,um,dc,Kr,fc,pc,dm,Va,Yl,Zu,fm,$s,pm,mm,so,ro,Ss,gm,cd,Kl,Jl,Ks,ao,Un,Ji,oo,lo,$n,Hn,co,Kn,Jr,mc,_m,vm,Qu,td,ed,gc,ho,xc,uo,_c,fo,vc,po,hd,yc,mo,jr,fd,Gs,vo,xv,yo,Mo,bo,sn,js,So,wo,To,ss,yv,Mv,He,Qr,xn,Fn,Eo,Mc,bc,Ai,Sc,wc,Tc,Ec,Gn,ji,Ao,Zi,Ac,Qi,ts,ws,Ro,Si,Rc,y0,Ri,qi,pd,ta,Dr,Cc,Co,Zs,Qs,nd,Cm,Pm,ea,Ql,tc,bi,Po,vs,Im,Lm,nn,md,Io,gd,tr,mi,xd,Ci,es,id,Lo,Ur,Fr,na,Pc,No,Gd,Cv,Vd,Pv,Iv,Lv,Nv,Dv,Uv,Fv,_d,De,tT,Do,Kd,vd,Jd=Ne(()=>{Nm=0,yd=1,Dm=2,Uo=1,Lc=2,ia=3,Pi=0,yn=1,En=2,ns=0,Ts=1,On=2,Md=3,bd=4,Nc=5,er=100,Um=101,Fm=102,Om=103,km=104,zm=200,Bm=201,Hm=202,Gm=203,Fo=204,Oo=205,Vm=206,Wm=207,Xm=208,qm=209,Ym=210,$m=211,Km=212,Jm=213,jm=214,ic=0,sc=1,rc=2,kr=3,ac=4,oc=5,zr=6,lc=7,Dc=0,Zm=1,Qm=2,Ii=0,ko=1,zo=2,Bo=3,Ho=4,Go=5,nr=6,Vo=7,sd="attached",t0="detached",Sd=300,ir=301,sa=302,Uc=303,Fc=304,wi=1e3,si=1001,Br=1002,Ye=1003,Oc=1004,sr=1005,ze=1006,ra=1007,kn=1008,Vn=1009,wd=1010,Td=1011,aa=1012,kc=1013,gi=1014,Jn=1015,rn=1016,zc=1017,Bc=1018,rr=1020,Ed=35902,Ad=35899,Rd=1021,Cd=1022,ai=1023,$i=1026,is=1027,Hc=1028,Gc=1029,Es=1030,Vc=1031,Wc=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,Xc=35840,qc=35841,Yc=35842,$c=35843,Kc=36196,Jc=37492,jc=37496,Zc=37488,Qc=37489,$o=37490,th=37491,eh=37808,nh=37809,ih=37810,sh=37811,rh=37812,ah=37813,oh=37814,lh=37815,ch=37816,hh=37817,uh=37818,dh=37819,fh=37820,ph=37821,mh=36492,gh=36494,xh=36495,_h=36283,vh=36284,Ko=36285,yh=36286,Ws=2300,Xs=2301,ec=2302,rd=2303,ad=2400,od=2401,ld=2402,e0=2500,Pd=0,Jo=1,oa=2,n0=3200,jo=0,i0=1,jn="",Re="srgb",Nn="srgb-linear",Ja="linear",ye="srgb",nc=7680,s0=519,r0=512,a0=513,o0=514,Id=515,l0=516,c0=517,Ld=518,Nd=519,Dd=35044,Ud="300 es",ri=2e3,Hr=2001;Hp={},Vr=null;f0={[ic]:ic,[rc]:zr,[ac]:ac,[kr]:oc,[sc]:sc,[zr]:rc,[lc]:lc,[oc]:kr},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gp=1234567,qa=Math.PI/180,qs=180/Math.PI;Pe={DEG2RAD:qa,RAD2DEG:qs,generateUUID:xi,clamp:le,euclideanModulo:Fd,mapLinear:u_,inverseLerp:d_,lerp:Ya,damp:f_,pingpong:p_,smoothstep:m_,smootherstep:g_,randInt:x_,randFloat:__,randFloatSpread:v_,seededRandom:y_,degToRad:M_,radToDeg:b_,isPowerOfTwo:S_,ceilPowerOfTwo:w_,floorPowerOfTwo:Od,setQuaternionFromProperEuler:T_,normalize:zd,denormalize:kd},Xd=class Xd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xd.prototype.isVector2=!0;at=Xd,gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],h=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||c!==f||l!==h||u!==p){let m=c*f+l*h+u*p+d*x;m<0&&(f=-f,h=-h,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,c=c*g+f*o,l=l*g+h*o,u=u*g+p*o,d=d*g+x*o}else{c=c*g+f*o,l=l*g+h*o,u=u*g+p*o,d=d*g+x*o;let _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],f=r[a+1],h=r[a+2],p=r[a+3];return t[e]=o*p+u*d+c*h-l*f,t[e+1]=c*p+u*f+l*d-o*h,t[e+2]=l*p+u*h+o*f-c*d,t[e+3]=u*p-o*d-c*f-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),f=c(n/2),h=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d+f*h*p;break;case"YZX":this._x=f*u*d+l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d-f*h*p;break;case"XZY":this._x=f*u*d-l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d+f*h*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(a-s)*h}else if(n>o&&n>d){let h=2*Math.sqrt(1+n-o-d);this._w=(u-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+l)/h}else if(o>d){let h=2*Math.sqrt(1+o-n-d);this._w=(r-l)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-n-o);this._w=(a-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qd=class qd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Iu.copy(this).projectOnVector(t),this.sub(Iu)}reflect(t){return this.sub(Iu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qd.prototype.isVector3=!0;L=qd,Iu=new L,Vp=new gn,Yd=class Yd{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],h=n[5],p=n[8],x=s[0],m=s[3],g=s[6],_=s[1],M=s[4],y=s[7],E=s[2],T=s[5],v=s[8];return r[0]=a*x+o*_+c*E,r[3]=a*m+o*M+c*T,r[6]=a*g+o*y+c*v,r[1]=l*x+u*_+d*E,r[4]=l*m+u*M+d*T,r[7]=l*g+u*y+d*v,r[2]=f*x+h*_+p*E,r[5]=f*m+h*M+p*T,r[8]=f*g+h*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,f=o*c-u*r,h=l*r-a*c,p=e*d+n*f+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*l-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=h*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lu.makeScale(t,e)),this}rotate(t){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lu.makeRotation(-t)),this}translate(t,e){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Yd.prototype.isMatrix3=!0;ee=Yd,Lu=new ee,Wp=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xp=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re=E_();cc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Sr===void 0&&(Sr=Gr("canvas")),Sr.width=t.width,Sr.height=t.height;let s=Sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A_=0,Wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nu(s[a].image)):r.push(Nu(s[a]))}else r=Nu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};R_=0,Du=new L,$e=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=si,s=si,r=ze,a=kn,o=ai,c=Vn,l=i.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R_++}),this.uuid=xi(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Du).x}get height(){return this.source.getSize(Du).y}get depth(){return this.source.getSize(Du).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Sd;$e.DEFAULT_ANISOTROPY=1;$d=class $d{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(h+1)/2,E=(g+1)/2,T=(u+f)/4,v=(d+x)/4,w=(p+m)/4;return M>y&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=v/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$d.prototype.isVector4=!0;Ae=$d,hc=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends hc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Za=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},uc=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ic=class Ic{constructor(t,e,n,s,r,a,o,c,l,u,d,f,h,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,d,f,h,p,x,m)}set(t,e,n,s,r,a,o,c,l,u,d,f,h,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ic().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),a=1/wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,h=a*d,p=o*u,x=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=h+p*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=p+h*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,h=c*d,p=l*u,x=l*d;e[0]=f+x*o,e[4]=p*o-h,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=h*o-p,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,h=c*d,p=l*u,x=l*d;e[0]=f-x*o,e[4]=-a*d,e[8]=p+h*o,e[1]=h+p*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,h=a*d,p=o*u,x=o*d;e[0]=c*u,e[4]=p*l-h,e[8]=f*l+x,e[1]=c*d,e[5]=x*l+f,e[9]=h*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,h=a*l,p=o*c,x=o*l;e[0]=c*u,e[4]=x-f*d,e[8]=p*d+h,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=h*d+p,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*c,h=a*l,p=o*c,x=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+x,e[5]=a*u,e[9]=h*d-p,e[2]=p*d-h,e[6]=o*u,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C_,t,P_)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ms.crossVectors(n,Wn),ms.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ms.crossVectors(n,Wn)),ms.normalize(),Rl.crossVectors(Wn,ms),s[0]=ms.x,s[4]=Rl.x,s[8]=Wn.x,s[1]=ms.y,s[5]=Rl.y,s[9]=Wn.y,s[2]=ms.z,s[6]=Rl.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],h=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],M=n[7],y=n[11],E=n[15],T=s[0],v=s[4],w=s[8],I=s[12],C=s[1],P=s[5],k=s[9],V=s[13],D=s[2],W=s[6],$=s[10],G=s[14],lt=s[3],K=s[7],tt=s[11],rt=s[15];return r[0]=a*T+o*C+c*D+l*lt,r[4]=a*v+o*P+c*W+l*K,r[8]=a*w+o*k+c*$+l*tt,r[12]=a*I+o*V+c*G+l*rt,r[1]=u*T+d*C+f*D+h*lt,r[5]=u*v+d*P+f*W+h*K,r[9]=u*w+d*k+f*$+h*tt,r[13]=u*I+d*V+f*G+h*rt,r[2]=p*T+x*C+m*D+g*lt,r[6]=p*v+x*P+m*W+g*K,r[10]=p*w+x*k+m*$+g*tt,r[14]=p*I+x*V+m*G+g*rt,r[3]=_*T+M*C+y*D+E*lt,r[7]=_*v+M*P+y*W+E*K,r[11]=_*w+M*k+y*$+E*tt,r[15]=_*I+M*V+y*G+E*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],h=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=c*h-l*f,M=o*h-l*d,y=o*f-c*d,E=a*h-l*u,T=a*f-c*u,v=a*d-o*u;return e*(x*_-m*M+g*y)-n*(p*_-m*E+g*T)+s*(p*M-x*E+g*v)-r*(p*y-x*T+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],h=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-n*a,M=e*c-s*a,y=e*l-r*a,E=n*c-s*o,T=n*l-r*o,v=s*l-r*c,w=u*x-d*p,I=u*m-f*p,C=u*g-h*p,P=d*m-f*x,k=d*g-h*x,V=f*g-h*m,D=_*V-M*k+y*P+E*C-T*I+v*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return t[0]=(o*V-c*k+l*P)*W,t[1]=(s*k-n*V-r*P)*W,t[2]=(x*v-m*T+g*E)*W,t[3]=(f*T-d*v-h*E)*W,t[4]=(c*C-a*V-l*I)*W,t[5]=(e*V-s*C+r*I)*W,t[6]=(m*y-p*v-g*M)*W,t[7]=(u*v-f*y+h*M)*W,t[8]=(a*k-o*C+l*w)*W,t[9]=(n*C-e*k-r*w)*W,t[10]=(p*T-x*y+g*_)*W,t[11]=(d*y-u*T-h*_)*W,t[12]=(o*I-a*P-c*w)*W,t[13]=(e*P-n*I+s*w)*W,t[14]=(x*M-p*E-m*_)*W,t[15]=(u*E-d*M+f*_)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,f=r*l,h=r*u,p=r*d,x=a*u,m=a*d,g=o*d,_=c*l,M=c*u,y=c*d,E=n.x,T=n.y,v=n.z;return s[0]=(1-(x+g))*E,s[1]=(h+y)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(h-y)*T,s[5]=(1-(f+g))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(p+M)*v,s[9]=(m-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),c=wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let l=1/a,u=1/o,d=1/c;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,e.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=ri,c=!1){let l=this.elements,u=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===ri)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Hr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ri,c=!1){let l=this.elements,u=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),h=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===ri)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Hr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ic.prototype.isMatrix4=!0;Jt=Ic,wr=new L,hi=new Jt,C_=new L(0,0,0),P_=new L(1,1,1),ms=new L,Rl=new L,Wn=new L,qp=new Jt,Yp=new gn,qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yp.setFromEuler(this),this.setFromQuaternion(Yp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";Qa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I_=0,$p=new L,Tr=new gn,Hi=new Jt,Cl=new L,Fa=new L,L_=new L,N_=new gn,Kp=new L(1,0,0),Jp=new L(0,1,0),jp=new L(0,0,1),Zp={type:"added"},D_={type:"removed"},Er={type:"childadded",child:null},Uu={type:"childremoved",child:null},Ce=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new qn,n=new gn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new ee}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(Kp,t)}rotateY(t){return this.rotateOnAxis(Jp,t)}rotateZ(t){return this.rotateOnAxis(jp,t)}translateOnAxis(t,e){return $p.copy(t).applyQuaternion(this.quaternion),this.position.add($p.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kp,t)}translateY(t){return this.translateOnAxis(Jp,t)}translateZ(t){return this.translateOnAxis(jp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cl.copy(t):Cl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Fa,Cl,this.up):Hi.lookAt(Cl,Fa,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(Hi),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zp),Er.child=t,this.dispatchEvent(Er),Er.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(D_),Uu.child=t,this.dispatchEvent(Uu),Uu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zp),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,t,L_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,N_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),h=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new L(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Te=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},U_={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;l.inputState.pinching&&f>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},p0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Pl={h:0,s:0,l:0};ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Fd(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fu(a,r,t+1/3),this.g=Fu(a,r,t),this.b=Fu(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=p0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return re.workingToColorSpace(wn.copy(this),t),Math.round(le(wn.r*255,0,255))*65536+Math.round(le(wn.g*255,0,255))*256+Math.round(le(wn.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Re){re.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(Pl);let n=Ya(gs.h,Pl.h,e),s=Ya(gs.s,Pl.s,e),r=Ya(gs.l,Pl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new ut;ut.NAMES=p0;Ki=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new L,Gi=new L,Ou=new L,Vi=new L,Ar=new L,Rr=new L,Qp=new L,ku=new L,zu=new L,Bu=new L,Hu=new Ae,Gu=new Ae,Vu=new Ae,Ms=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),Gi.subVectors(n,e),Ou.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(Gi),c=ui.dot(Ou),l=Gi.dot(Gi),u=Gi.dot(Ou),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(l*c-o*u)*f,p=(a*u-o*c)*f;return r.set(1-h-p,p,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(a,Vi.y),c.addScaledVector(o,Vi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hu.setScalar(0),Gu.setScalar(0),Vu.setScalar(0),Hu.fromBufferAttribute(t,e),Gu.fromBufferAttribute(t,n),Vu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hu,r.x),a.addScaledVector(Gu,r.y),a.addScaledVector(Vu,r.z),a}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),Gi.subVectors(t,e),ui.cross(Gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ui.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,n),Rr.subVectors(r,n),ku.subVectors(t,n);let c=Ar.dot(ku),l=Rr.dot(ku);if(c<=0&&l<=0)return e.copy(n);zu.subVectors(t,s);let u=Ar.dot(zu),d=Rr.dot(zu);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(Ar,a);Bu.subVectors(t,r);let h=Ar.dot(Bu),p=Rr.dot(Bu);if(p>=0&&h<=p)return e.copy(r);let x=h*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Rr,o);let m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return Qp.subVectors(r,s),o=(d-u)/(d-u+(h-p)),e.copy(s).addScaledVector(Qp,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Ar,a).addScaledVector(Rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Il.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Il.copy(n.boundingBox)),Il.applyMatrix4(t.matrixWorld),this.union(Il)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oa),Ll.subVectors(this.max,Oa),Cr.subVectors(t.a,Oa),Pr.subVectors(t.b,Oa),Ir.subVectors(t.c,Oa),xs.subVectors(Pr,Cr),_s.subVectors(Ir,Pr),ks.subVectors(Cr,Ir);let e=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-ks.z,ks.y,xs.z,0,-xs.x,_s.z,0,-_s.x,ks.z,0,-ks.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-ks.y,ks.x,0];return!Wu(e,Cr,Pr,Ir,Ll)||(e=[1,0,0,0,1,0,0,0,1],!Wu(e,Cr,Pr,Ir,Ll))?!1:(Nl.crossVectors(xs,_s),e=[Nl.x,Nl.y,Nl.z],Wu(e,Cr,Pr,Ir,Ll))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new L,new L,new L,new L,new L,new L,new L,new L],di=new L,Il=new Yn,Cr=new L,Pr=new L,Ir=new L,xs=new L,_s=new L,ks=new L,Oa=new L,Ll=new L,Nl=new L,zs=new L;Ze=new L,Dl=new at,F_=0,Qe=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dd,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?Mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dl.fromBufferAttribute(this,e),Dl.applyMatrix3(t),this.setXY(e,Dl.x,Dl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zd(t,this.array)}},to=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},eo=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ae=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},O_=new Yn,ka=new L,Xu=new L,Bn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):O_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);let e=ka.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ka,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(Xu)),this.expandByPoint(ka.copy(t.center).sub(Xu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},k_=0,ii=new Jt,qu=new Ce,Lr=new L,Xn=new Yn,za=new Yn,mn=new L,Ue=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(c_(t)?eo:to)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return qu.lookAt(t),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];za.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(Xn.min,za.min),Xn.expandByPoint(mn),mn.addVectors(Xn.max,za.max),Xn.expandByPoint(mn)):(Xn.expandByPoint(za.min),Xn.expandByPoint(za.max))}Xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)mn.fromBufferAttribute(o,l),c&&(Lr.fromBufferAttribute(t,l),mn.add(Lr)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new L,c[I]=new L;let u=new L,d=new L,f=new L,h=new at,p=new at,x=new at,m=new L,g=new L;function _(I,C,P){l[I]=l[C]=l[P]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),f.fromBufferAttribute(n,P),h.fromBufferAttribute(r,I),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,P),d.sub(u),f.sub(u),p.sub(h),x.sub(h);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(k),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(k),o[I].add(m),o[C].add(m),o[P].add(m),c[I].add(g),c[C].add(g),c[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,C=M.length;I<C;++I){let P=M[I],k=P.start,V=P.count;for(let D=k,W=k+V;D<W;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new L,E=new L,T=new L,v=new L;function w(I){T.fromBufferAttribute(s,I),v.copy(T);let C=o[I];y.copy(C),y.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(v,C);let k=E.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,k)}for(let I=0,C=n.count;I<C;++I)l[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,d=new L;if(t)for(let f=0,h=t.count;f<h;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),h=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?h=c[x]*o.data.stride+o.offset:h=c[x]*u;for(let g=0;g<u;g++)f[p++]=l[h++]}return new Qe(f,u,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],h=t(f,n);c.push(h)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];u.push(h.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dd,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=tm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=tm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Ln=new L,Yr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Mh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zd(t,this.data.array)}},Yu=new L,z_=new L,B_=new ee,fi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yu.subVectors(n,e).cross(z_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Yu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||B_.getNormalMatrix(t),s=this.coplanarPoint(Yu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},H_=0,Tn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Ts,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Oo,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=s0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nc,this.stencilZFail=nc,this.stencilZPass=nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xi=new L,$u=new L,Ul=new L,Fl=new L,Ys=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$u.copy(t).add(e).multiplyScalar(.5),Ul.copy(e).sub(t).normalize(),Fl.copy(this.origin).sub($u);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ul),o=Fl.dot(this.direction),c=-Fl.dot(Ul),l=Fl.lengthSq(),u=Math.abs(1-a*a),d,f,h,p;if(u>0)if(d=a*c-o,f=a*o-c,p=r*u,d>=0)if(f>=-p)if(f<=p){let x=1/u;d*=x,f*=x,h=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($u).addScaledVector(Ul,f),h}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,h=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(c),E=Math.abs(l),T=Math.abs(u),v,w,I,C,P,k,V,D,W,$,G,lt;if(y>=E&&y>=T?(I=c,k=d,W=p,lt=g,c>=0?(v=l,w=u,C=f,P=h,V=x,D=m,$=_,G=M):(v=u,w=l,C=h,P=f,V=m,D=x,$=M,G=_)):E>=T?(I=l,k=f,W=x,lt=_,l>=0?(v=u,w=c,C=h,P=d,V=m,D=p,$=M,G=g):(v=c,w=u,C=d,P=h,V=p,D=m,$=g,G=M)):(I=u,k=h,W=m,lt=M,u>=0?(v=c,w=l,C=d,P=f,V=p,D=x,$=g,G=_):(v=l,w=c,C=f,P=d,V=x,D=p,$=_,G=g)),I===0)return null;let K=v/I,tt=w/I,rt=1/I,Dt=C-K*k,Ct=P-tt*k,Y=V-K*W,ft=D-tt*W,Rt=$-K*lt,kt=G-tt*lt,_t=Rt*ft-kt*Y,Vt=Dt*kt-Ct*Rt,xe=Y*Ct-ft*Dt;if(s){if(_t<0||Vt<0||xe<0)return null}else if((_t<0||Vt<0||xe<0)&&(_t>0||Vt>0||xe>0))return null;let it=_t+Vt+xe;if(it===0)return null;let yt=rt*(_t*k+Vt*W+xe*lt);return(it>0?yt<0:yt>0)?null:this.at(yt/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class extends Tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},em=new Jt,Bs=new Ys,Ol=new Bn,nm=new L,kl=new L,zl=new L,Bl=new L,Ku=new L,Hl=new L,im=new L,Gl=new L,Gt=class extends Ce{constructor(t=new Ue,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Hl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Ku.fromBufferAttribute(d,t),a?Hl.addScaledVector(Ku,u):Hl.addScaledVector(Ku.sub(e),u))}e.add(Hl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(Ol.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Ol,nm)===null||Bs.origin.distanceToSquared(nm)>(t.far-t.near)**2))&&(em.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(em),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,h.start),M=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=_,E=M;y<E;y+=3){let T=o.getX(y),v=o.getX(y+1),w=o.getX(y+2);s=Vl(this,g,t,n,l,u,d,T,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Vl(this,a,t,n,l,u,d,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,h.start),M=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let y=_,E=M;y<E;y+=3){let T=y,v=y+1,w=y+2;s=Vl(this,g,t,n,l,u,d,T,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let m=p,g=x;m<g;m+=3){let _=m,M=m+1,y=m+2;s=Vl(this,a,t,n,l,u,d,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Ba=new Ae,sm=new Ae,rm=new Ae,V_=new Ae,am=new Jt,Wl=new L,Ju=new Bn,om=new Jt,ju=new Ys,no=class extends Gt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sd,this.bindMatrix=new Jt,this.bindMatrixInverse=new Jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wl),this.boundingBox.expandByPoint(Wl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wl),this.boundingSphere.expandByPoint(Wl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ju.copy(this.boundingSphere),Ju.applyMatrix4(s),t.ray.intersectsSphere(Ju)!==!1&&(om.copy(s).invert(),ju.copy(t.ray).applyMatrix4(om),!(this.boundingBox!==null&&ju.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ju)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===sd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===t0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;sm.fromBufferAttribute(s.attributes.skinIndex,t),rm.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ba.copy(e),e.set(0,0,0,0)):(Ba.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ba.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=rm.getComponent(r);if(a!==0){let o=sm.getComponent(r);am.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(V_.copy(Ba).applyMatrix4(am),a)}}return e.isVector4&&(e.w=Ba.w),e.applyMatrix4(this.bindMatrixInverse)}},$r=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ei=class extends $e{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ye,u=Ye,d,f){super(null,a,o,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lm=new Jt,W_=new Jt,io=class i{constructor(t=[],e=[]){this.uuid=xi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Xt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:W_;lm.multiplyMatrices(o,e[r]),lm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ei(e,t,t,ai,Jn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Xt("Skeleton: No bone found with UUID:",r),a=new $r),this.bones.push(a),this.boneInverses.push(new Jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Dn=class extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nr=new Jt,cm=new Jt,Xl=[],hm=new Yn,X_=new Jt,Ha=new Gt,Ga=new Bn,pi=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,X_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),hm.copy(t.boundingBox).applyMatrix4(Nr),this.boundingBox.union(hm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),Ga.copy(t.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(n),t.ray.intersectsSphere(Ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),cm.multiplyMatrices(n,Nr),Ha.matrixWorld=cm,Ha.raycast(t,Xl);for(let a=0,o=Xl.length;a<o;a++){let c=Xl[a];c.instanceId=r,c.object=this,e.push(c)}Xl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ei(new Float32Array(s*this.count),s,this.count,Hc,Jn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hs=new Bn,q_=new at(.5,.5),ql=new L,bs=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],h=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-a,h-u,g-p,E-_).normalize(),s[1].setComponents(l+a,h+u,g+p,E+_).normalize(),s[2].setComponents(l+o,h+d,g+x,E+M).normalize(),s[3].setComponents(l-o,h-d,g-x,E-M).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,h-f,g-m,E-y).normalize();else if(s[4].setComponents(l-c,h-f,g-m,E-y).normalize(),e===ri)s[5].setComponents(l+c,h+f,g+m,E+y).normalize();else if(e===Hr)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=q_.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ql.x=s.normal.x>0?t.max.x:t.min.x,ql.y=s.normal.y>0?t.max.y:t.min.y,ql.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},um=new Jt,dc=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];um.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(um,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Kr=class extends Tn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fc=new L,pc=new L,dm=new Jt,Va=new Ys,Yl=new Bn,Zu=new L,fm=new L,$s=class extends Ce{constructor(t=new Ue,e=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)fc.fromBufferAttribute(e,s-1),pc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=fc.distanceTo(pc);t.setAttribute("lineDistance",new ae(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(s),Yl.radius+=r,t.ray.intersectsSphere(Yl)===!1)return;dm.copy(s).invert(),Va.copy(t.ray).applyMatrix4(dm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=h,m=p-1;x<m;x+=l){let g=u.getX(x),_=u.getX(x+1),M=$l(this,t,Va,c,g,_,x);M&&e.push(M)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(h),g=$l(this,t,Va,c,x,m,p-1);g&&e.push(g)}}else{let h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=h,m=p-1;x<m;x+=l){let g=$l(this,t,Va,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=$l(this,t,Va,c,p-1,h,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};pm=new L,mm=new L,so=class extends $s{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)pm.fromBufferAttribute(e,s),mm.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pm.distanceTo(mm);t.setAttribute("lineDistance",new ae(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ro=class extends $s{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ss=class extends Tn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gm=new Jt,cd=new Ys,Kl=new Bn,Jl=new L,Ks=class extends Ce{constructor(t=new Ue,e=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kl.copy(n.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,t.ray.intersectsSphere(Kl)===!1)return;gm.copy(s).invert(),cd.copy(t.ray).applyMatrix4(gm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),h=Math.min(l.count,a.start+a.count);for(let p=f,x=h;p<x;p++){let m=l.getX(p);Jl.fromBufferAttribute(d,m),xm(Jl,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let p=f,x=h;p<x;p++)Jl.fromBufferAttribute(d,p),xm(Jl,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};ao=class extends $e{constructor(t=[],e=ir,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Un=class extends $e{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ji=class extends $e{constructor(t,e,n=gi,s,r,a,o=Ye,c=Ye,l,u=$i,d=1){if(u!==$i&&u!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oo=class extends Ji{constructor(t,e=gi,n=ir,s,r,a=Ye,o=Ye,c,l=$i){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},lo=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$n=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function p(x,m,g,_,M,y,E,T,v,w,I){let C=y/v,P=E/w,k=y/2,V=E/2,D=T/2,W=v+1,$=w+1,G=0,lt=0,K=new L;for(let tt=0;tt<$;tt++){let rt=tt*P-V;for(let Dt=0;Dt<W;Dt++){let Ct=Dt*C-k;K[x]=Ct*_,K[m]=rt*M,K[g]=D,l.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[g]=T>0?1:-1,u.push(K.x,K.y,K.z),d.push(Dt/v),d.push(1-tt/w),G+=1}}for(let tt=0;tt<w;tt++)for(let rt=0;rt<v;rt++){let Dt=f+rt+W*tt,Ct=f+rt+W*(tt+1),Y=f+(rt+1)+W*(tt+1),ft=f+(rt+1)+W*tt;c.push(Dt,Ct,ft),c.push(Ct,Y,ft),lt+=6}o.addGroup(h,lt,I),h+=lt,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Hn=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],h=[],p=0,x=[],m=n/2,g=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(h,2));function _(){let y=new L,E=new L,T=0,v=(e-t)/n;for(let w=0;w<=r;w++){let I=[],C=w/r,P=C*(e-t)+t;for(let k=0;k<=s;k++){let V=k/s,D=V*c+o,W=Math.sin(D),$=Math.cos(D);E.x=P*W,E.y=-C*n+m,E.z=P*$,d.push(E.x,E.y,E.z),y.set(W,v,$).normalize(),f.push(y.x,y.y,y.z),h.push(V,1-C),I.push(p++)}x.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let C=x[I][w],P=x[I+1][w],k=x[I+1][w+1],V=x[I][w+1];(t>0||I!==0)&&(u.push(C,P,V),T+=3),(e>0||I!==r-1)&&(u.push(P,k,V),T+=3)}l.addGroup(g,T,0),g+=T}function M(y){let E=p,T=new at,v=new L,w=0,I=y===!0?t:e,C=y===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*C,0),f.push(0,C,0),h.push(.5,.5),p++;let P=p;for(let k=0;k<=s;k++){let D=k/s*c+o,W=Math.cos(D),$=Math.sin(D);v.x=I*$,v.y=m*C,v.z=I*W,d.push(v.x,v.y,v.z),f.push(0,C,0),T.x=W*.5+.5,T.y=$*.5*C+.5,h.push(T.x,T.y),p++}for(let k=0;k<s;k++){let V=E+k,D=P+k;y===!0?u.push(D,D+1,V):u.push(D+1,D,V),w+=3}l.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},co=class i extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new L,y=new L,E=new L;for(let T=0;T<e.length;T+=3)h(e[T+0],M),h(e[T+1],y),h(e[T+2],E),c(M,y,E,_)}function c(_,M,y,E){let T=E+1,v=[];for(let w=0;w<=T;w++){v[w]=[];let I=_.clone().lerp(y,w/T),C=M.clone().lerp(y,w/T),P=T-w;for(let k=0;k<=P;k++)k===0&&w===T?v[w][k]=I:v[w][k]=I.clone().lerp(C,k/P)}for(let w=0;w<T;w++)for(let I=0;I<2*(T-w)-1;I++){let C=Math.floor(I/2);I%2===0?(f(v[w][C+1]),f(v[w+1][C]),f(v[w][C])):(f(v[w][C+1]),f(v[w+1][C+1]),f(v[w+1][C]))}}function l(_){let M=new L;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let _=new L;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;a.push(y,1-E)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],E=a[_+4],T=Math.max(M,y,E),v=Math.min(M,y,E);T>.9&&v<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function h(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let _=new L,M=new L,y=new L,E=new L,T=new at,v=new at,w=new at;for(let I=0,C=0;I<r.length;I+=9,C+=6){_.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),T.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),E.copy(_).add(M).add(y).divideScalar(3);let P=m(E);x(T,C+0,_,P),x(v,C+2,M,P),x(w,C+4,y,P)}}function x(_,M,y,E){E<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,h=(a-u)/f;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new at:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,c=new Jt;for(let h=0;h<=t;h++){let p=h/t;s[h]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(le(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(o,p))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(le(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],h*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Jr=class extends Kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,h=l-this.aY;c=f*u-h*d+this.aX,l=f*d+h*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mc=class extends Jr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};_m=new L,vm=new L,Qu=new Bd,td=new Bd,ed=new Bd,gc=class extends Kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(vm.subVectors(s[0],s[1]).add(s[0]),l=vm);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(_m.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=_m),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Qu.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,p,x,m),td.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,p,x,m),ed.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Qu.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),td.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),ed.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Qu.calc(c),td.calc(c),ed.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};ho=class extends Kn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ka(t,s.x,r.x,a.x,o.x),Ka(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xc=class extends Kn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ka(t,s.x,r.x,a.x,o.x),Ka(t,s.y,r.y,a.y,o.y),Ka(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends Kn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends Kn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Kn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($a(t,s.x,r.x,a.x),$a(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vc=class extends Kn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($a(t,s.x,r.x,a.x),$a(t,s.y,r.y,a.y),$a(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ym(o,c.x,l.x,u.x,d.x),ym(o,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},hd=Object.freeze({__proto__:null,ArcCurve:mc,CatmullRomCurve3:gc,CubicBezierCurve:ho,CubicBezierCurve3:xc,EllipseCurve:Jr,LineCurve:uo,LineCurve3:_c,QuadraticBezierCurve:fo,QuadraticBezierCurve3:vc,SplineCurve:po}),yc=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new hd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},mo=class extends yc{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new uo(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fo(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ho(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new po(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Jr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},jr=class extends mo{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new mo().fromJSON(s))}return this}};fd=class{static triangulate(t,e,n=2){return tv(t,e,n)}},Gs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bm(t),Sm(n,t);let a=t.length;e.forEach(bm);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Sm(n,e[c]);let o=fd.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};vo=class i extends Ue{constructor(t=new jr([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:xv,M,y=!1,E,T,v,w;if(g){M=g.getSpacedPoints(u),y=!0,f=!1;let H=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,H),T=new L,v=new L,w=new L}f||(m=0,h=0,p=0,x=0);let I=o.extractPoints(l),C=I.shape,P=I.holes;if(!Gs.isClockWise(C)){C=C.reverse();for(let H=0,ot=P.length;H<ot;H++){let ht=P[H];Gs.isClockWise(ht)&&(P[H]=ht.reverse())}}function V(H){let ht=10000000000000001e-36,dt=H[0];for(let mt=1;mt<=H.length;mt++){let Zt=mt%H.length,Ft=H[Zt],jt=Ft.x-dt.x,Yt=Ft.y-dt.y,ge=jt*jt+Yt*Yt,O=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(dt.x),Math.abs(dt.y)),Ve=ht*O*O;if(ge<=Ve){H.splice(Zt,1),mt--;continue}dt=Ft}}V(C),P.forEach(V);let D=P.length,W=C;for(let H=0;H<D;H++){let ot=P[H];C=C.concat(ot)}function $(H,ot,ht){return ot||Qt("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(ot,ht)}let G=C.length;function lt(H,ot,ht){let dt,mt,Zt,Ft=H.x-ot.x,jt=H.y-ot.y,Yt=ht.x-H.x,ge=ht.y-H.y,O=Ft*Ft+jt*jt,Ve=Ft*ge-jt*Yt;if(Math.abs(Ve)>Number.EPSILON){let ie=Math.sqrt(O),we=Math.sqrt(Yt*Yt+ge*ge),Mt=ot.x-jt/ie,Be=ot.y+Ft/ie,q=ht.x-ge/we,ct=ht.y+Yt/we,R=((q-Mt)*ge-(ct-Be)*Yt)/(Ft*ge-jt*Yt);dt=Mt+Ft*R-H.x,mt=Be+jt*R-H.y;let S=dt*dt+mt*mt;if(S<=2)return new at(dt,mt);Zt=Math.sqrt(S/2)}else{let ie=!1;Ft>Number.EPSILON?Yt>Number.EPSILON&&(ie=!0):Ft<-Number.EPSILON?Yt<-Number.EPSILON&&(ie=!0):Math.sign(jt)===Math.sign(ge)&&(ie=!0),ie?(dt=-jt,mt=Ft,Zt=Math.sqrt(O)):(dt=Ft,mt=jt,Zt=Math.sqrt(O/2))}return new at(dt/Zt,mt/Zt)}let K=[];for(let H=0,ot=W.length,ht=ot-1,dt=H+1;H<ot;H++,ht++,dt++)ht===ot&&(ht=0),dt===ot&&(dt=0),K[H]=lt(W[H],W[ht],W[dt]);let tt=[],rt,Dt=K.concat();for(let H=0,ot=D;H<ot;H++){let ht=P[H];rt=[];for(let dt=0,mt=ht.length,Zt=mt-1,Ft=dt+1;dt<mt;dt++,Zt++,Ft++)Zt===mt&&(Zt=0),Ft===mt&&(Ft=0),rt[dt]=lt(ht[dt],ht[Zt],ht[Ft]);tt.push(rt),Dt=Dt.concat(rt)}let Ct;if(m===0)Ct=Gs.triangulateShape(W,P);else{let H=[],ot=[];for(let ht=0;ht<m;ht++){let dt=ht/m,mt=h*Math.cos(dt*Math.PI/2),Zt=p*Math.sin(dt*Math.PI/2)+x;for(let Ft=0,jt=W.length;Ft<jt;Ft++){let Yt=$(W[Ft],K[Ft],Zt);Vt(Yt.x,Yt.y,-mt),dt===0&&H.push(Yt)}for(let Ft=0,jt=D;Ft<jt;Ft++){let Yt=P[Ft];rt=tt[Ft];let ge=[];for(let O=0,Ve=Yt.length;O<Ve;O++){let ie=$(Yt[O],rt[O],Zt);Vt(ie.x,ie.y,-mt),dt===0&&ge.push(ie)}dt===0&&ot.push(ge)}}Ct=Gs.triangulateShape(H,ot)}let Y=Ct.length,ft=p+x;for(let H=0;H<G;H++){let ot=f?$(C[H],Dt[H],ft):C[H];y?(v.copy(E.normals[0]).multiplyScalar(ot.x),T.copy(E.binormals[0]).multiplyScalar(ot.y),w.copy(M[0]).add(v).add(T),Vt(w.x,w.y,w.z)):Vt(ot.x,ot.y,0)}for(let H=1;H<=u;H++)for(let ot=0;ot<G;ot++){let ht=f?$(C[ot],Dt[ot],ft):C[ot];y?(v.copy(E.normals[H]).multiplyScalar(ht.x),T.copy(E.binormals[H]).multiplyScalar(ht.y),w.copy(M[H]).add(v).add(T),Vt(w.x,w.y,w.z)):Vt(ht.x,ht.y,d/u*H)}for(let H=m-1;H>=0;H--){let ot=H/m,ht=h*Math.cos(ot*Math.PI/2),dt=p*Math.sin(ot*Math.PI/2)+x;for(let mt=0,Zt=W.length;mt<Zt;mt++){let Ft=$(W[mt],K[mt],dt);Vt(Ft.x,Ft.y,d+ht)}for(let mt=0,Zt=P.length;mt<Zt;mt++){let Ft=P[mt];rt=tt[mt];for(let jt=0,Yt=Ft.length;jt<Yt;jt++){let ge=$(Ft[jt],rt[jt],dt);y?Vt(ge.x,ge.y+M[u-1].y,M[u-1].x+ht):Vt(ge.x,ge.y,d+ht)}}}Rt(),kt();function Rt(){let H=s.length/3;if(f){let ot=0,ht=G*ot;for(let dt=0;dt<Y;dt++){let mt=Ct[dt];xe(mt[2]+ht,mt[1]+ht,mt[0]+ht)}ot=u+m*2,ht=G*ot;for(let dt=0;dt<Y;dt++){let mt=Ct[dt];xe(mt[0]+ht,mt[1]+ht,mt[2]+ht)}}else{for(let ot=0;ot<Y;ot++){let ht=Ct[ot];xe(ht[2],ht[1],ht[0])}for(let ot=0;ot<Y;ot++){let ht=Ct[ot];xe(ht[0]+G*u,ht[1]+G*u,ht[2]+G*u)}}n.addGroup(H,s.length/3-H,0)}function kt(){let H=s.length/3,ot=0;_t(W,ot),ot+=W.length;for(let ht=0,dt=P.length;ht<dt;ht++){let mt=P[ht];_t(mt,ot),ot+=mt.length}n.addGroup(H,s.length/3-H,1)}function _t(H,ot){let ht=H.length;for(;--ht>=0;){let dt=ht,mt=ht-1;mt<0&&(mt=H.length-1);for(let Zt=0,Ft=u+m*2;Zt<Ft;Zt++){let jt=G*Zt,Yt=G*(Zt+1),ge=ot+dt+jt,O=ot+mt+jt,Ve=ot+mt+Yt,ie=ot+dt+Yt;it(ge,O,Ve,ie)}}}function Vt(H,ot,ht){c.push(H),c.push(ot),c.push(ht)}function xe(H,ot,ht){yt(H),yt(ot),yt(ht);let dt=s.length/3,mt=_.generateTopUV(n,s,dt-3,dt-2,dt-1);Ht(mt[0]),Ht(mt[1]),Ht(mt[2])}function it(H,ot,ht,dt){yt(H),yt(ot),yt(dt),yt(ot),yt(ht),yt(dt);let mt=s.length/3,Zt=_.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);Ht(Zt[0]),Ht(Zt[1]),Ht(Zt[3]),Ht(Zt[1]),Ht(Zt[2]),Ht(Zt[3])}function yt(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function Ht(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _v(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hd[s.type]().fromJSON(s)),new i(n,t.options)}},xv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new at(r,a),new at(o,c),new at(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[s*3],h=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new at(a,1-c),new at(l,1-d),new at(f,1-p),new at(x,1-g)]:[new at(o,1-c),new at(u,1-d),new at(h,1-p),new at(m,1-g)]}};yo=class i extends co{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Mo=class i extends Ue{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/e,d=new L,f=new at,h=new L,p=new L,x=new L,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,h.x=g*1,h.y=-m,h.z=g*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,h.x=g*1,h.y=-m,h.z=g*0,p.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(p)}for(let _=0;_<=e;_++){let M=n+_*u*s,y=Math.sin(M),E=Math.cos(M);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*y,d.y=t[T].y,d.z=t[T].x*E,a.push(d.x,d.y,d.z),f.x=_/e,f.y=T/(t.length-1),o.push(f.x,f.y);let v=c[3*T+0]*y,w=c[3*T+1],I=c[3*T+0]*E;l.push(v,w,I)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,E=y,T=y+t.length,v=y+t.length+1,w=y+1;r.push(E,T,w),r.push(v,w,T)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},bo=class i extends co{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},sn=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=t/o,f=e/c,h=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*f-a;for(let M=0;M<l;M++){let y=M*d-r;p.push(y,-_,0),x.push(0,0,1),m.push(M/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let M=_+l*g,y=_+l*(g+1),E=_+1+l*(g+1),T=_+1+l*g;h.push(M,y,T),h.push(y,E,T)}this.setIndex(h),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},js=class i extends Ue{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],d=t,f=(e-t)/s,h=new L,p=new at;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;h.x=d*Math.cos(g),h.y=d*Math.sin(g),c.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(h.x/e+1)/2,p.y=(h.y/e+1)/2,u.push(p.x,p.y)}d+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,M=_,y=_+n+1,E=_+n+2,T=_+1;o.push(M,y,T),o.push(y,E,T)}}this.setIndex(o),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},So=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new L,f=new L,h=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=a+M*o,E=t*Math.cos(y),T=Math.sqrt(t*t-E*E),v=0;g===0&&a===0?v=.5/e:g===n&&c===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let I=w/e,C=s+I*r;d.x=-T*Math.cos(C),d.y=E,d.z=T*Math.sin(C),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(I+v,1-M),_.push(l++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=u[g][_+1],y=u[g][_],E=u[g+1][_],T=u[g+1][_+1];(g!==0||a>0)&&h.push(M,y,T),(g!==n-1||c<Math.PI)&&h.push(y,E,T)}this.setIndex(h),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wo=class i extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],d=[],f=new L,h=new L,p=new L;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let _=g/s*r;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),l.push(h.x,h.y,h.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,y=(s+1)*x+m;c.push(g,_,y),c.push(_,M,y)}this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},To=class extends Tn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ut(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};ss={clone:ar,merge:An},yv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yv,this.fragmentShader=Mv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=vv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qr=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xn=class extends Tn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fn=class extends xn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Eo=class extends Tn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mc=class extends Tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bc=class extends Tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sc=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ad,endingEnd:ad}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case od:r=t,o=2*e-n;break;case ld:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case od:a=t,c=2*n-e;break;case ld:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-h)*m+(1.5+h)*x+.5*p,y=h*m-h*x;for(let E=0;E!==o;++E)r[E]=g*a[u+E]+_*a[l+E]+M*a[c+E]+y*a[d+E];return r}},wc=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*u;return r}},Tc=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ec=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let f=o*2,h=t-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=h*f+p*2,_=d[g],M=d[g+1],y=t*f+p*2,E=u[y],T=u[y+1],v=Tv(n,e,_,E,s);r[p]=v0(v,x,M,T,m)}return r}};Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Xa(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ec(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ws:e=this.InterpolantFactoryMethodDiscrete;break;case Xs:e=this.InterpolantFactoryMethodLinear;break;case ec:e=this.InterpolantFactoryMethodSmooth;break;case rd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return ec;case this.InterpolantFactoryMethodBezier:return rd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Xa(this.settings)&&(Em(this.settings.inTangents,t),Em(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Xa(this.settings)&&(Am(this.settings.inTangents,t),Am(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Qt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&h_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ec,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,h=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[f+p]||x!==e[h+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let h=0;h!==n;++h)e[f+h]=e[d+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Xs;ji=class extends Gn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Ws;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;Ao=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Ao.prototype.ValueTypeName="color";Zi=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Zi.prototype.ValueTypeName="number";Ac=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)gn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Qi=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ac(this.times,this.values,this.getValueSize(),t)}};Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;ts=class extends Gn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ws;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;ws=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};ws.prototype.ValueTypeName="vector";Ro=class{constructor(t="",e=-1,n=[],s=e0){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Av(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=bv(c);c=Tm(c,1,u),l=Tm(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Zi(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){let l=t[o],u=l.name.match(r);if(u&&u.length>1){let d=u[1],f=s[d];f||(s[d]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};Si={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Rm(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Rm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Rc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],p=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},y0=new Rc,Ri=class{constructor(t){this.manager=t!==void 0?t:y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";qi={},pd=class extends Error{constructor(t,e){super(t),this.response=e}},ta=class extends Ri{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Si.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(qi[t]!==void 0){qi[t].push({onLoad:e,onProgress:n,onError:s});return}qi[t]=[],qi[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Xt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=qi[t],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),h=f?parseInt(f):0,p=h!==0,x=0,m=new ReadableStream({start(g){_();function _(){d.read().then(({done:M,value:y})=>{if(M)g.close();else{x+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:h});for(let T=0,v=u.length;T<v;T++){let w=u[T];w.onProgress&&w.onProgress(E)}g.enqueue(y),_()}},M=>{g.error(M)})}}});return new Response(m)}else throw new pd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,h=new TextDecoder(f);return l.arrayBuffer().then(p=>h.decode(p))}}}).then(l=>{Si.add(`file:${t}`,l);let u=qi[t];delete qi[t];for(let d=0,f=u.length;d<f;d++){let h=u[d];h.onLoad&&h.onLoad(l)}}).catch(l=>{let u=qi[t];if(u===void 0)throw this.manager.itemError(t),l;delete qi[t];for(let d=0,f=u.length;d<f;d++){let h=u[d];h.onError&&h.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Dr=new WeakMap,Cc=class extends Ri{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Si.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Dr.get(a);d===void 0&&(d=[],Dr.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Gr("img");function c(){u(),e&&e(this);let d=Dr.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}Dr.delete(this),r.manager.itemEnd(t)}function l(d){u(),s&&s(d),Si.remove(`image:${t}`);let f=Dr.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onError&&p.onError(d)}Dr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Si.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Co=class extends Ri{constructor(t){super(t)}load(t,e,n,s){let r=new $e,a=new Cc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Zs=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qs=class extends Zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nd=new Jt,Cm=new L,Pm=new L,ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cm),Pm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){nd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(nd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ql=new L,tc=new gn,bi=new L,Po=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ql,tc,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,tc,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ql,tc,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,tc,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vs=new L,Im=new at,Lm=new at,nn=class extends Po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,Im,Lm),e.subVectors(Lm,Im)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},md=class extends ea{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=qs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Io=class extends Zs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new md}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},gd=class extends ea{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},tr=class extends Zs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},mi=class extends Po{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xd=class extends ea{constructor(){super(new mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ci=class extends Zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new xd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},es=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},id=new WeakMap,Lo=class extends Ri{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Si.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{id.has(a)===!0?(s&&s(id.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(l),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Si.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),id.set(c,l),Si.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Si.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ur=-90,Fr=1,na=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Ur,Fr,t,e);s.layers=this.layers,this.add(s);let r=new nn(Ur,Fr,t,e);r.layers=this.layers,this.add(r);let a=new nn(Ur,Fr,t,e);a.layers=this.layers,this.add(a);let o=new nn(Ur,Fr,t,e);o.layers=this.layers,this.add(o);let c=new nn(Ur,Fr,t,e);c.layers=this.layers,this.add(c);let l=new nn(Ur,Fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Pc=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},No=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Rv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Gd="\\[\\]\\.:\\/",Cv=new RegExp("["+Gd+"]","g"),Vd="[^"+Gd+"]",Pv="[^"+Gd.replace("\\.","")+"]",Iv=/((?:WC+[\/:])*)/.source.replace("WC",Vd),Lv=/(WCOD+)?/.source.replace("WCOD",Pv),Nv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vd),Dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vd),Uv=new RegExp("^"+Iv+Lv+Nv+Dv+"$"),Fv=["material","materials","bones","map"],_d=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cv,"")}static parseTrackName(t){let e=Uv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=_d;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];tT=new Float32Array(1),Do=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Xt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Kd=class Kd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Kd.prototype.isMatrix2=!0;vd=Kd;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function G0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zv(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){let p=d[f],x=d[h];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,d[f]=x)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){let x=d[h];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function yb(i,t,e,n,s,r){let a=new ut(0),o=s===!0?0:1,c,l,u=null,d=0,f=null;function h(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=t.get(M,y)}return M}function p(_){let M=!1,y=h(_);y===null?m(a,o):y&&y.isColor&&(m(y,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,M){let y=h(M);y&&y.isCubeTexture?(l===void 0&&(l=new Gt(new $n(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:ar(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vb.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(V0),l.material.toneMapped=re.getTransfer(y.colorSpace)!==ye,(u!==y||d!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Gt(new sn(2,2),new He({name:"BackgroundMaterial",uniforms:ar(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=re.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,M){_.getRGB(bh,Hd(i)),e.buffers.color.setClear(bh.r,bh.g,bh.b,M,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:x,dispose:g}}function Mb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,k,V,D,W){let $=!1,G=d(P,D,V,k);r!==G&&(r=G,l(r.object)),$=h(P,D,V,W),$&&p(P,D,V,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(P,k,V,D),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,k,V,D){let W=D.wireframe===!0,$=n[k.id];$===void 0&&($={},n[k.id]=$);let G=P.isInstancedMesh===!0?P.id:0,lt=$[G];lt===void 0&&(lt={},$[G]=lt);let K=lt[V.id];K===void 0&&(K={},lt[V.id]=K);let tt=K[W];return tt===void 0&&(tt=f(c()),K[W]=tt),tt}function f(P){let k=[],V=[],D=[];for(let W=0;W<e;W++)k[W]=0,V[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:D,object:P,attributes:{},index:null}}function h(P,k,V,D){let W=r.attributes,$=k.attributes,G=0,lt=V.getAttributes();for(let K in lt)if(lt[K].location>=0){let rt=W[K],Dt=$[K];if(Dt===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(Dt=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(Dt=P.instanceColor)),rt===void 0||rt.attribute!==Dt||Dt&&rt.data!==Dt.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function p(P,k,V,D){let W={},$=k.attributes,G=0,lt=V.getAttributes();for(let K in lt)if(lt[K].location>=0){let rt=$[K];rt===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor));let Dt={};Dt.attribute=rt,rt&&rt.data&&(Dt.data=rt.data),W[K]=Dt,G++}r.attributes=W,r.attributesNum=G,r.index=D}function x(){let P=r.newAttributes;for(let k=0,V=P.length;k<V;k++)P[k]=0}function m(P){g(P,0)}function g(P,k){let V=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;V[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),W[P]!==k&&(i.vertexAttribDivisor(P,k),W[P]=k)}function _(){let P=r.newAttributes,k=r.enabledAttributes;for(let V=0,D=k.length;V<D;V++)k[V]!==P[V]&&(i.disableVertexAttribArray(V),k[V]=0)}function M(P,k,V,D,W,$,G){G===!0?i.vertexAttribIPointer(P,k,V,W,$):i.vertexAttribPointer(P,k,V,D,W,$)}function y(P,k,V,D){x();let W=D.attributes,$=V.getAttributes(),G=k.defaultAttributeValues;for(let lt in $){let K=$[lt];if(K.location>=0){let tt=W[lt];if(tt===void 0&&(lt==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),lt==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),tt!==void 0){let rt=tt.normalized,Dt=tt.itemSize,Ct=t.get(tt);if(Ct===void 0)continue;let Y=Ct.buffer,ft=Ct.type,Rt=Ct.bytesPerElement,kt=ft===i.INT||ft===i.UNSIGNED_INT||tt.gpuType===kc;if(tt.isInterleavedBufferAttribute){let _t=tt.data,Vt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,xe=tt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let it=0;it<K.locationSize;it++)g(K.location+it,_t.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let it=0;it<K.locationSize;it++)m(K.location+it);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let it=0;it<K.locationSize;it++)M(K.location+it,Dt/K.locationSize,ft,rt,Vt*Rt,(xe+Dt/K.locationSize*it)*Rt,kt)}else{if(tt.isInstancedBufferAttribute){for(let _t=0;_t<K.locationSize;_t++)g(K.location+_t,tt.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let _t=0;_t<K.locationSize;_t++)m(K.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let _t=0;_t<K.locationSize;_t++)M(K.location+_t,Dt/K.locationSize,ft,rt,Dt*Rt,Dt/K.locationSize*_t*Rt,kt)}}else if(G!==void 0){let rt=G[lt];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(K.location,rt);break;case 3:i.vertexAttrib3fv(K.location,rt);break;case 4:i.vertexAttrib4fv(K.location,rt);break;default:i.vertexAttrib1fv(K.location,rt)}}}}_()}function E(){I();for(let P in n){let k=n[P];for(let V in k){let D=k[V];for(let W in D){let $=D[W];for(let G in $)u($[G].object),delete $[G];delete D[W]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;let k=n[P.id];for(let V in k){let D=k[V];for(let W in D){let $=D[W];for(let G in $)u($[G].object),delete $[G];delete D[W]}}delete n[P.id]}function v(P){for(let k in n){let V=n[k];for(let D in V){let W=V[D];if(W[P.id]===void 0)continue;let $=W[P.id];for(let G in $)u($[G].object),delete $[G];delete W[P.id]}}}function w(P){for(let k in n){let V=n[k],D=P.isInstancedMesh===!0?P.id:0,W=V[D];if(W!==void 0){for(let $ in W){let G=W[$];for(let lt in G)u(G[lt].object),delete G[lt];delete W[$]}delete V[D],Object.keys(V).length===0&&delete n[k]}}}function I(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function bb(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let h=0;h<u;h++)f+=l[h];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sb(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ai&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Vn&&v!==Jn&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Xt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:T}}function wb(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||s;return s=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,M=_*4,y=g.clippingState||null;c.value=y,y=u(p,f,M,h);for(let E=0;E!==M;++E)y[E]=e[E];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,h,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=h+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=h;M!==x;++M,y+=4)a.copy(d[M]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function b0(i,t,e){return new tl(i,{minFilter:kn,generateMipmaps:t,type:rn,colorSpace:Nn,depthBuffer:e})}function el(i,t,e){return new He({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:yn,blending:ns,depthTest:!1,depthWrite:!1})}function Pb(){return el("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${W0}u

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
	`)}function Ib(){return el("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:X0}},`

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
	`)}function Lb(){return el("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eb}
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
	`)}function S0(){return el("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function w0(){return el("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nb(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,h=!1){return f==null?null:h?a(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===Uc||h===Fc)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new tl(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===Uc||h===Fc,x=h===ir||h===sa;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ca(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new ca(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,h){return h===Uc?f.mapping=ir:h===Fc&&(f.mapping=sa),f}function c(f){let h=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&h++;return h===p}function l(f){let h=f.target;h.removeEventListener("dispose",l);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Db(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vs("WebGLRenderer: "+n+" extension not supported."),s}}}function Ub(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?eo:to,y=new M(Math.ceil(_/3)*6,1),E=y.array;if(x!==null){let v=x.array;g=x.version;for(let w=0,I=0;w<_;w+=3){let C=v[w+0],P=v[w+1],k=v[w+2];E[I++]=C,E[I++]=P,E[I++]=P,E[I++]=k,E[I++]=k,E[I++]=C}}else{g=m.version;for(let v=0,w=0;v<_;v+=3){let I=v+0,C=v+1,P=v+2;E[w++]=I,E[w++]=C,E[w++]=C,E[w++]=P,E[w++]=P,E[w++]=I}}y.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,y)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function h(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:h}}function Fb(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,h){h!==0&&(i.drawElementsInstanced(n,f,r,d*a,h),e.update(f,n,h))}function u(d,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,h);let x=0;for(let m=0;m<h;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ob(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kb(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let I=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;h===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*E*4*d),v=new Za(T,y,E,d);v.type=Jn,v.needsUpdate=!0;let w=M*4;for(let C=0;C<d;C++){let P=m[C],k=g[C],V=_[C],D=y*E*4*C;for(let W=0;W<P.count;W++){let $=W*w;h===!0&&(s.fromBufferAttribute(P,W),T[D+$+0]=s.x,T[D+$+1]=s.y,T[D+$+2]=s.z,T[D+$+3]=0),p===!0&&(s.fromBufferAttribute(k,W),T[D+$+4]=s.x,T[D+$+5]=s.y,T[D+$+6]=s.z,T[D+$+7]=0),x===!0&&(s.fromBufferAttribute(V,W),T[D+$+8]=s.x,T[D+$+9]=s.y,T[D+$+10]=s.z,T[D+$+11]=V.itemSize===4?s.w:1)}}f={count:d,texture:v,size:new at(y,E)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let p=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function zb(i,t,e,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,f=t.get(l,d);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}function Hb(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Ue;u.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ae([0,2,0,0,2,0],2));let d=new Qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Gt(u,d),h=new mi(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,M=[],y=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),c!==null&&c.setSize(E,T);for(let v=0;v<M.length;v++){let w=M[v];w.setSize&&w.setSize(E,T)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;let T=a.width,v=a.height;M.length>0&&o===null&&(o=new Ke(T,v,{type:rn,depthBuffer:!1,stencilBuffer:!1}),c=new Ke(T,v,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(I=>I.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Ji(T,v),r===!0&&(l.format=is,l.type=rr)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let I=0;I<M.length;I++){let C=M[I];C.setSize&&C.setSize(T,v),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(E,T){if(m||E.toneMapping===Ii&&M.length===0)return!1;if(_=T,T!==null){let v=T.width,w=T.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return y===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Ii,!0},this.hasRenderPass=function(){return y},this.end=function(E,T){E.toneMapping=g,m=!0;let v=a,w=o;for(let I=0;I<M.length;I++){let C=M[I];C.enabled!==!1&&(C.render(E,w,v,T),C.needsSwap!==!1&&(v=w,w=w===o?c:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,d.defines={},re.getTransfer(p)===ye&&(d.defines.SRGB_TRANSFER="");let I=Bb[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(_),E.render(f,h),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}function ha(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=T0[s];if(r===void 0&&(r=new Float32Array(s),T0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Th(i,t){let e=E0[t];e===void 0&&(e=new Int32Array(t),E0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function Wb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function Xb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function qb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;C0.set(n),i.uniformMatrix2fv(this.addr,!1,C0),on(e,n)}}function Yb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;R0.set(n),i.uniformMatrix3fv(this.addr,!1,R0),on(e,n)}}function $b(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;A0.set(n),i.uniformMatrix4fv(this.addr,!1,A0),on(e,n)}}function Kb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function jb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function Zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function Qb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function Eh(i){return i.version===0&&(i.compareFunction=Nd,i.needsUpdate=!0),i}function i1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Eh(Y0):r=q0,e.setTexture2D(t||r,s)}function s1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||J0,s)}function r1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Eh($0):r=j0,e.setTextureCube(t||r,s)}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||K0,s)}function o1(i){switch(i){case 5126:return Gb;case 35664:return Vb;case 35665:return Wb;case 35666:return Xb;case 35674:return qb;case 35675:return Yb;case 35676:return $b;case 5124:case 35670:return Kb;case 35667:case 35671:return Jb;case 35668:case 35672:return jb;case 35669:case 35673:return Zb;case 5125:return Qb;case 36294:return t1;case 36295:return e1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return a1}}function l1(i,t){i.uniform1fv(this.addr,t)}function c1(i,t){let e=ha(t,this.size,2);i.uniform2fv(this.addr,e)}function h1(i,t){let e=ha(t,this.size,3);i.uniform3fv(this.addr,e)}function u1(i,t){let e=ha(t,this.size,4);i.uniform4fv(this.addr,e)}function d1(i,t){let e=ha(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function f1(i,t){let e=ha(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p1(i,t){let e=ha(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m1(i,t){i.uniform1iv(this.addr,t)}function g1(i,t){i.uniform2iv(this.addr,t)}function x1(i,t){i.uniform3iv(this.addr,t)}function _1(i,t){i.uniform4iv(this.addr,t)}function v1(i,t){i.uniform1uiv(this.addr,t)}function y1(i,t){i.uniform2uiv(this.addr,t)}function M1(i,t){i.uniform3uiv(this.addr,t)}function b1(i,t){i.uniform4uiv(this.addr,t)}function S1(i,t,e){let n=this.cache,s=t.length,r=Th(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Eh(Y0):a=q0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function w1(i,t,e){let n=this.cache,s=t.length,r=Th(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||J0,r[a])}function T1(i,t,e){let n=this.cache,s=t.length,r=Th(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Eh($0):a=j0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function E1(i,t,e){let n=this.cache,s=t.length,r=Th(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||K0,r[a])}function A1(i){switch(i){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return x1;case 35669:case 35673:return _1;case 5125:return v1;case 36294:return y1;case 36295:return M1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}function P0(i,t){i.seq.push(t),i.map[t.id]=t}function R1(i,t,e){let n=i.name,s=n.length;for(jd.lastIndex=0;;){let r=jd.exec(n),a=jd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){P0(e,l===void 0?new Qd(o,i,t):new tf(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new ef(o),P0(e,d)),e=d}}}function I0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function I1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function L1(i){re._getMatrix(L0,re.workingColorSpace,i);let t=`mat3( ${L0.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Ja:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function N0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+I1(i.getShaderSource(t),o)}else return r}function N1(i,t){let e=L1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function U1(i,t){let e=D1[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function F1(){re.getLuminanceCoefficients(Sh);let i=Sh.x.toFixed(4),t=Sh.y.toFixed(4),e=Sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function k1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function z1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Qo(i){return i!==""}function D0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function U0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function nf(i){return i.replace(B1,H1)}function H1(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nf(e)}function F0(i){return i.replace(G1,V1)}function V1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function O0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function X1(i){return W1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Y1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":q1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function K1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$1[i.combine]||"ENVMAP_BLENDING_NONE"}function J1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=X1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Y1(e),d=K1(e),f=O1(e),h=k1(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Qo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Qo).join(`
`),m.length>0&&(m+=`
`)):(x=[O0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),m=[O0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ii?U1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,N1("linearToOutputTexel",e.outputColorSpace),F1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qo).join(`
`)),a=nf(a),a=D0(a,e),a=U0(a,e),o=nf(o),o=D0(o,e),o=U0(o,e),a=F0(a),o=F0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,M=g+m+o,y=I0(s,s.VERTEX_SHADER,_),E=I0(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(y)||"",V=s.getShaderInfoLog(E)||"",D=P.trim(),W=k.trim(),$=V.trim(),G=!0,lt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,E);else{let K=N0(s,y,"vertex"),tt=N0(s,E,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+K+`
`+tt)}else D!==""?Xt("WebGLProgram: Program Info Log:",D):(W===""||$==="")&&(lt=!1);lt&&(C.diagnostics={runnable:G,programLog:D,vertexShader:{log:W,prefix:x},fragmentShader:{log:$,prefix:m}})}s.deleteShader(y),s.deleteShader(E),v=new la(s,p),w=z1(s,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,C1)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}function Z1(i){return i===Es||i===$o||i===Ko}function Q1(i,t,e,n,s,r){let a=new Qa,o=new sf,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,w,I,C,P,k){let V=C.fog,D=P.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||W,$),lt=f[v.type],K=n.precision;v.precision!==null&&(K=n.getMaxPrecision(v.precision),K!==v.precision&&Xt("WebGLProgram.getParameters:",v.precision,"not supported, using",K,"instead."));let tt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=tt!==void 0?tt.length:0,Dt=0;D.morphAttributes.position!==void 0&&(Dt=1),D.morphAttributes.normal!==void 0&&(Dt=2),D.morphAttributes.color!==void 0&&(Dt=3);let Ct,Y,ft,Rt;if(lt){let It=Ni[lt];Ct=It.vertexShader,Y=It.fragmentShader}else{Ct=v.vertexShader,Y=v.fragmentShader;let It=o.getVertexShaderStage(v),Ee=o.getFragmentShaderStage(v);o.update(v,It,Ee),ft=It.id,Rt=Ee.id}let kt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Vt=P.isInstancedMesh===!0,xe=P.isBatchedMesh===!0,it=!!v.map,yt=!!v.matcap,Ht=!!G,H=Ht&&G.isPMREMTexture===!0,ot=!!v.aoMap,ht=!!v.lightMap,dt=!!v.bumpMap&&v.wireframe===!1,mt=!!v.normalMap,Zt=!!v.displacementMap,Ft=!!v.emissiveMap,jt=!!v.metalnessMap,Yt=!!v.roughnessMap,ge=v.anisotropy>0,O=v.clearcoat>0,Ve=v.diffuseRoughness>0,ie=v.dispersion>0,we=v.retroreflectivity>0,Mt=v.iridescence>0,Be=v.sheen>0,q=v.transmission>0,ct=ge&&!!v.anisotropyMap,R=O&&!!v.clearcoatMap,S=O&&!!v.clearcoatNormalMap,z=O&&!!v.clearcoatRoughnessMap,st=Ve&&!!v.diffuseRoughnessMap,Q=Mt&&!!v.iridescenceMap,vt=Mt&&!!v.iridescenceThicknessMap,Et=Be&&!!v.sheenColorMap,Z=Be&&!!v.sheenRoughnessMap,et=!!v.specularMap,St=!!v.specularColorMap,U=!!v.specularIntensityMap,nt=q&&!!v.transmissionMap,j=q&&!!v.thicknessMap,wt=!!v.gradientMap,xt=!!v.alphaMap,bt=v.alphaTest>0,qt=!!v.alphaHash,oe=!!v.extensions,gt=Ii;v.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let $t=H?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,se={shaderID:lt,shaderType:v.type,shaderName:v.name,vertexShader:Ct,fragmentShader:Y,defines:v.defines,customVertexShaderID:ft,customFragmentShaderID:Rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:K,batching:xe,batchingColor:xe&&P._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&P.instanceColor!==null,instancingMorph:Vt&&P.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:it,matcap:yt,envMap:Ht,envMapMode:Ht&&G.mapping,envMapPMREM:H,envMapMaxLod:H?$t.length-1:null,envMapSize:H?$t[0].width:null,aoMap:ot,lightMap:ht,bumpMap:dt,normalMap:mt,displacementMap:Zt,emissiveMap:Ft,normalMapObjectSpace:mt&&v.normalMapType===i0,normalMapTangentSpace:mt&&v.normalMapType===jo,packedNormalMap:mt&&v.normalMapType===jo&&Z1(v.normalMap.format),metalnessMap:jt,roughnessMap:Yt,anisotropy:ge,anisotropyMap:ct,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Ve,diffuseRoughnessMap:st,dispersion:ie,retroreflection:we,iridescence:Mt,iridescenceMap:Q,iridescenceThicknessMap:vt,sheen:Be,sheenColorMap:Et,sheenRoughnessMap:Z,specularMap:et,specularColorMap:St,specularIntensityMap:U,transmission:q,transmissionMap:nt,thicknessMap:j,gradientMap:wt,opaque:v.transparent===!1&&v.blending===Ts&&v.alphaToCoverage===!1,alphaMap:xt,alphaTest:bt,alphaHash:qt,combine:v.combine,mapUv:it&&h(v.map.channel),aoMapUv:ot&&h(v.aoMap.channel),lightMapUv:ht&&h(v.lightMap.channel),bumpMapUv:dt&&h(v.bumpMap.channel),normalMapUv:mt&&h(v.normalMap.channel),displacementMapUv:Zt&&h(v.displacementMap.channel),emissiveMapUv:Ft&&h(v.emissiveMap.channel),metalnessMapUv:jt&&h(v.metalnessMap.channel),roughnessMapUv:Yt&&h(v.roughnessMap.channel),anisotropyMapUv:ct&&h(v.anisotropyMap.channel),clearcoatMapUv:R&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&h(v.sheenRoughnessMap.channel),specularMapUv:et&&h(v.specularMap.channel),specularColorMapUv:St&&h(v.specularColorMap.channel),specularIntensityMapUv:U&&h(v.specularIntensityMap.channel),transmissionMapUv:nt&&h(v.transmissionMap.channel),thicknessMapUv:j&&h(v.thicknessMap.channel),alphaMapUv:xt&&h(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(mt||ge),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(it||xt),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Dt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:it&&v.map.isVideoTexture===!0&&re.getTransfer(v.map.colorSpace)===ye,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&re.getTransfer(v.emissiveMap.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===En,flipSided:v.side===yn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:oe&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&v.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)w.push(I),w.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(w,v),g(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let w=f[v.type],I;if(w){let C=Ni[w];I=ss.clone(C.uniforms)}else I=v.uniforms;return I}function M(v,w){let I=u.get(w);return I!==void 0?++I.usedTimes:(I=new J1(i,w,v,s),l.push(I),u.set(w,I)),I}function y(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:T}}function tS(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function eS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function k0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function z0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,p,x,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:h,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=h,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function c(f,h,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=o(f,h,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function l(f,h,p,x,m,g){let _=o(f,h,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,h){e.length>1&&e.sort(f||eS),n.length>1&&n.sort(h||k0),s.length>1&&s.sort(h||k0)}function d(){for(let f=t,h=i.length;f<h;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function nS(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new z0,i.set(n,[a])):s>=r.length?(a=new z0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function iS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new ut};break;case"SpotLight":e={position:new L,direction:new L,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function sS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function aS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function oS(i){let t=new iS,e=sS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new Jt,a=new Jt;function o(l){let u=0,d=0,f=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let h=0,p=0,x=0,m=0,g=0,_=0,M=0,y=0,E=0,T=0,v=0,w=0,I=0,C=0;l.sort(aS);for(let k=0,V=l.length;k<V;k++){let D=l[k],W=D.color,$=D.intensity,G=D.distance,lt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Es?lt=D.shadow.map.texture:lt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=W.r*$,d+=W.g*$,f+=W.b*$;else if(D.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(D.sh.coefficients[K],$);C++}else if(D.isSunLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=lt;let Dt=tt.getViewportCount();for(let Ct=0;Ct<Dt;Ct++)n.sunShadowMatrix[x+Ct]=tt.getMatrix(Ct),n.sunShadowCascade[x+Ct]=tt._cascadeData[Ct];x+=Dt,p++}n.sun[h]=K,h++}else if(D.isDirectionalLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=lt,n.directionalShadowMatrix[m]=D.shadow.matrix,E++}n.directional[m]=K,m++}else if(D.isSpotLight){let K=t.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(W).multiplyScalar($),K.distance=G,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[_]=K;let tt=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,tt.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[_]=tt.matrix,D.castShadow){let rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,n.spotShadow[_]=rt,n.spotShadowMap[_]=lt,v++}_++}else if(D.isRectAreaLight){let K=t.get(D);K.color.copy(W).multiplyScalar($),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=K,M++}else if(D.isPointLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let tt=D.shadow,rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,rt.shadowCameraNear=tt.camera.near,rt.shadowCameraFar=tt.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=lt,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=K,g++}else if(D.isHemisphereLight){let K=t.get(D);K.skyColor.copy(D.color).multiplyScalar($),K.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[y]=K,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.sunLength!==h||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==M||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==E||P.numPointShadows!==T||P.numSpotShadows!==v||P.numSpotMaps!==w||P.numLightProbes!==C)&&(n.sun.length=h,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,P.sunLength=h,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=M,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=E,P.numPointShadows=T,P.numSpotShadows=v,P.numSpotMaps=w,P.numLightProbes=C,n.version=rS++)}function c(l,u){let d=0,f=0,h=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){let y=l[_];if(y.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(y.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let E=n.point[h];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function B0(i){let t=new oS(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function lS(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new B0(i),t.set(s,[o])):r>=a.length?(o=new B0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function fS(i,t,e){let n=new bs,s=new at,r=new at,a=new Ae,o=new Mc,c=new bc,l={},u=e.maxTextureSize,d={[Pi]:yn,[yn]:Pi,[En]:En},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:cS,fragmentShader:hS}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new Ue;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Gt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uo;let g=this.type;this.render=function(T,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Lc&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uo);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ns),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=g!==this.type;V&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=T.length;D<W;D++){let $=T[D],G=$.shadow;if(G===void 0){Xt("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let lt=G.getFrameExtents();s.multiply(lt),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/lt.x),s.x=r.x*lt.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/lt.y),s.y=r.y*lt.y,G.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||V===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ia){if($.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ke(s.x,s.y,{format:Es,type:rn,minFilter:ze,magFilter:ze,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new Ji(s.x,s.y,Jn),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=$i,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye}else $.isPointLight?(G.map=new tl(s.x),G.map.depthTexture=new oo(s.x,gi)):(G.map=new Ke(s.x,s.y),G.map.depthTexture=new Ji(s.x,s.y,gi)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=$i,this.type===Uo?(G.map.depthTexture.compareFunction=K?Ld:Id,G.map.depthTexture.minFilter=ze,G.map.depthTexture.magFilter=ze):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,w);let rt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Dt=0;Dt<tt;Dt++){let Ct=G.getCamera(Dt);if($.isPointLight){let Y=G.camera,ft=G.matrix,Rt=$.distance||Y.far;Rt!==Y.far&&(Y.far=Rt,Y.updateProjectionMatrix()),Zo.setFromMatrixPosition($.matrixWorld),Y.position.copy(Zo),Zd.copy(Y.position),Zd.add(uS[Dt]),Y.up.copy(dS[Dt]),Y.lookAt(Zd),Y.updateMatrixWorld(),ft.makeTranslation(-Zo.x,-Zo.y,-Zo.z),H0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(H0,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Dt),i.clear();else{Dt===0&&(i.setRenderTarget(G.map),i.clear());let Y=G.getViewport(Dt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),k.viewport(a)}n=G.getFrustum(Dt),y(v,w,Ct,$,rt,this.type)}G.isPointLightShadow!==!0&&this.type===ia&&_(G,w),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,P)};function _(T,v){let w=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ke(s.x,s.y,{format:Es,type:rn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,w,f,x,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,w,h,x,null)}function M(T,v,w,I){let C=null,P=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)C=P;else if(C=w.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=C.uuid,V=v.uuid,D=l[k];D===void 0&&(D={},l[k]=D);let W=D[V];W===void 0&&(W=C.clone(),D[V]=W,v.addEventListener("dispose",E)),C=W}if(C.visible=v.visible,C.wireframe=v.wireframe,I===ia?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=w}return C}function y(T,v,w,I,C,P){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===ia)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let D=t.update(T),W=T.material;if(Array.isArray(W)){let $=D.groups;for(let G=0,lt=$.length;G<lt;G++){let K=$[G],tt=W[K.materialIndex];if(tt&&tt.visible){let rt=M(T,tt,I,P);T.onBeforeShadow(i,T,v,w,D,rt,K),i.renderBufferDirect(w,null,D,rt,T,K),T.onAfterShadow(i,T,v,w,D,rt,K)}}}else if(W.visible){let $=M(T,W,I,P);T.onBeforeShadow(i,T,v,w,D,$,null),i.renderBufferDirect(w,null,D,$,T,null),T.onAfterShadow(i,T,v,w,D,$,null)}}let V=T.children;for(let D=0,W=V.length;D<W;D++)y(V[D],v,w,I,C,P)}function E(T){T.target.removeEventListener("dispose",E);for(let w in l){let I=l[w],C=T.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function pS(i,t){function e(){let U=!1,nt=new Ae,j=null,wt=new Ae(0,0,0,0);return{setMask:function(xt){j!==xt&&!U&&(i.colorMask(xt,xt,xt,xt),j=xt)},setLocked:function(xt){U=xt},setClear:function(xt,bt,qt,oe,gt){gt===!0&&(xt*=oe,bt*=oe,qt*=oe),nt.set(xt,bt,qt,oe),wt.equals(nt)===!1&&(i.clearColor(xt,bt,qt,oe),wt.copy(nt))},reset:function(){U=!1,j=null,wt.set(-1,0,0,0)}}}function n(){let U=!1,nt=!1,j=null,wt=null,xt=null;return{setReversed:function(bt){if(nt!==bt){let qt=t.get("EXT_clip_control");bt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),nt=bt;let oe=xt;xt=null,this.setClear(oe)}},getReversed:function(){return nt},setTest:function(bt){bt?_t(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(bt){j!==bt&&!U&&(i.depthMask(bt),j=bt)},setFunc:function(bt){if(nt&&(bt=f0[bt]),wt!==bt){switch(bt){case ic:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case ac:i.depthFunc(i.EQUAL);break;case oc:i.depthFunc(i.GEQUAL);break;case zr:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=bt}},setLocked:function(bt){U=bt},setClear:function(bt){xt!==bt&&(xt=bt,nt&&(bt=1-bt),i.clearDepth(bt))},reset:function(){U=!1,j=null,wt=null,xt=null,nt=!1}}}function s(){let U=!1,nt=null,j=null,wt=null,xt=null,bt=null,qt=null,oe=null,gt=null;return{setTest:function($t){U||($t?_t(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function($t){nt!==$t&&!U&&(i.stencilMask($t),nt=$t)},setFunc:function($t,se,It){(j!==$t||wt!==se||xt!==It)&&(i.stencilFunc($t,se,It),j=$t,wt=se,xt=It)},setOp:function($t,se,It){(bt!==$t||qt!==se||oe!==It)&&(i.stencilOp($t,se,It),bt=$t,qt=se,oe=It)},setLocked:function($t){U=$t},setClear:function($t){gt!==$t&&(i.clearStencil($t),gt=$t)},reset:function(){U=!1,nt=null,j=null,wt=null,xt=null,bt=null,qt=null,oe=null,gt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,y=null,E=null,T=null,v=null,w=new ut(0,0,0),I=0,C=!1,P=null,k=null,V=null,D=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,lt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=lt>=1):K.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=lt>=2);let tt=null,rt={},Dt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),Y=new Ae().fromArray(Dt),ft=new Ae().fromArray(Ct);function Rt(U,nt,j,wt){let xt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(U,bt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<j;qt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(nt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return bt}let kt={};kt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(kr),dt(!1),mt(yd),_t(i.CULL_FACE),ot(ns);function _t(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Vt(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function xe(U,nt){return f[U]!==nt?(i.bindFramebuffer(U,nt),f[U]=nt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=nt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function it(U,nt){let j=p,wt=!1;if(U){j=h.get(nt),j===void 0&&(j=[],h.set(nt,j));let xt=U.textures;if(j.length!==xt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,qt=xt.length;bt<qt;bt++)j[bt]=i.COLOR_ATTACHMENT0+bt;j.length=xt.length,wt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,wt=!0);wt&&i.drawBuffers(j)}function yt(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let Ht={[er]:i.FUNC_ADD,[Um]:i.FUNC_SUBTRACT,[Fm]:i.FUNC_REVERSE_SUBTRACT};Ht[Om]=i.MIN,Ht[km]=i.MAX;let H={[zm]:i.ZERO,[Bm]:i.ONE,[Hm]:i.SRC_COLOR,[Fo]:i.SRC_ALPHA,[Ym]:i.SRC_ALPHA_SATURATE,[Xm]:i.DST_COLOR,[Vm]:i.DST_ALPHA,[Gm]:i.ONE_MINUS_SRC_COLOR,[Oo]:i.ONE_MINUS_SRC_ALPHA,[qm]:i.ONE_MINUS_DST_COLOR,[Wm]:i.ONE_MINUS_DST_ALPHA,[$m]:i.CONSTANT_COLOR,[Km]:i.ONE_MINUS_CONSTANT_COLOR,[Jm]:i.CONSTANT_ALPHA,[jm]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(U,nt,j,wt,xt,bt,qt,oe,gt,$t){if(U===ns){m===!0&&(Vt(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),U!==Nc){if(U!==g||$t!==C){if((_!==er||E!==er)&&(i.blendEquation(i.FUNC_ADD),_=er,E=er),$t)switch(U){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFunc(i.ONE,i.ONE);break;case Md:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",U);break}else switch(U){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Md:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bd:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",U);break}M=null,y=null,T=null,v=null,w.set(0,0,0),I=0,g=U,C=$t}return}xt=xt||nt,bt=bt||j,qt=qt||wt,(nt!==_||xt!==E)&&(i.blendEquationSeparate(Ht[nt],Ht[xt]),_=nt,E=xt),(j!==M||wt!==y||bt!==T||qt!==v)&&(i.blendFuncSeparate(H[j],H[wt],H[bt],H[qt]),M=j,y=wt,T=bt,v=qt),(oe.equals(w)===!1||gt!==I)&&(i.blendColor(oe.r,oe.g,oe.b,gt),w.copy(oe),I=gt),g=U,C=!1}function ht(U,nt){U.side===En?Vt(i.CULL_FACE):_t(i.CULL_FACE);let j=U.side===yn;nt&&(j=!j),dt(j),U.blending===Ts&&U.transparent===!1?ot(ns):ot(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let wt=U.stencilWrite;o.setTest(wt),wt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ft(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(U){P!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),P=U)}function mt(U){U!==Nm?(_t(i.CULL_FACE),U!==k&&(U===yd?i.cullFace(i.BACK):U===Dm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),k=U}function Zt(U){U!==V&&(G&&i.lineWidth(U),V=U)}function Ft(U,nt,j){U?(_t(i.POLYGON_OFFSET_FILL),(D!==nt||W!==j)&&(D=nt,W=j,a.getReversed()&&(nt=-nt,j=-j),i.polygonOffset(nt,j))):Vt(i.POLYGON_OFFSET_FILL)}function jt(U){U?_t(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Yt(U){U===void 0&&(U=i.TEXTURE0+$-1),tt!==U&&(i.activeTexture(U),tt=U)}function ge(U,nt,j){j===void 0&&(tt===null?j=i.TEXTURE0+$-1:j=tt);let wt=rt[j];wt===void 0&&(wt={type:void 0,texture:void 0},rt[j]=wt),(wt.type!==U||wt.texture!==nt)&&(tt!==j&&(i.activeTexture(j),tt=j),i.bindTexture(U,nt||kt[U]),wt.type=U,wt.texture=nt)}function O(){let U=rt[tt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function we(){try{i.texSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function ct(){try{i.texStorage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function S(){try{i.texImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function z(){try{i.texImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function st(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function Q(U,nt){d[U]!==nt&&(i.pixelStorei(U,nt),d[U]=nt)}function vt(U){Y.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Y.copy(U))}function Et(U){ft.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ft.copy(U))}function Z(U,nt){let j=l.get(nt);j===void 0&&(j=new WeakMap,l.set(nt,j));let wt=j.get(U);wt===void 0&&(wt=i.getUniformBlockIndex(nt,U.name),i.uniformBlockBinding(nt,wt,wt),j.set(U,wt))}function et(U,nt,j){let xt=l.get(nt).get(U);c[xt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,j),c[xt]=j)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},tt=null,rt={},f={},c={},h=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,y=null,E=null,T=null,v=null,w=new ut(0,0,0),I=0,C=!1,P=null,k=null,V=null,D=null,W=null,Y.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Vt,bindFramebuffer:xe,drawBuffers:it,useProgram:yt,setBlending:ot,setMaterial:ht,setFlipSided:dt,setCullFace:mt,setLineWidth:Zt,setPolygonOffset:Ft,setScissorTest:jt,activeTexture:Yt,bindTexture:ge,unbindTexture:O,compressedTexImage2D:Ve,compressedTexImage3D:ie,texImage2D:S,texImage3D:z,pixelStorei:Q,getParameter:st,updateUBOMapping:Z,uniformBlockBinding:et,texStorage2D:ct,texStorage3D:R,texSubImage2D:we,texSubImage3D:Mt,compressedTexSubImage2D:Be,compressedTexSubImage3D:q,scissor:vt,viewport:Et,reset:St}}function mS(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return m?new OffscreenCanvas(R,S):Gr("canvas")}function _(R,S,z){let st=1,Q=ct(R);if((Q.width>z||Q.height>z)&&(st=z/Math.max(Q.width,Q.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let vt=Math.floor(st*Q.width),Et=Math.floor(st*Q.height);f===void 0&&(f=g(vt,Et));let Z=S?g(vt,Et):f;return Z.width=vt,Z.height=Et,Z.getContext("2d").drawImage(R,0,0,vt,Et),Xt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+vt+"x"+Et+")."),Z}else return"data"in R&&Xt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function M(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,S,z,st,Q,vt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Et;st&&(Et=t.get("EXT_texture_norm16"),Et||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8),z===i.UNSIGNED_SHORT&&Et&&(Z=Et.R16_EXT),z===i.SHORT&&Et&&(Z=Et.R16_SNORM_EXT)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8),z===i.UNSIGNED_SHORT&&Et&&(Z=Et.RG16_EXT),z===i.SHORT&&Et&&(Z=Et.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_SHORT&&Et&&(Z=Et.RGB16_EXT),z===i.SHORT&&Et&&(Z=Et.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){let et=vt?Ja:re.getTransfer(Q);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=et===ye?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&Et&&(Z=Et.RGBA16_EXT),z===i.SHORT&&Et&&(Z=Et.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(R,S){let z;return R?S===null||S===gi||S===rr?z=i.DEPTH24_STENCIL8:S===Jn?z=i.DEPTH32F_STENCIL8:S===aa&&(z=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gi||S===rr?z=i.DEPTH_COMPONENT24:S===Jn?z=i.DEPTH_COMPONENT32F:S===aa&&(z=i.DEPTH_COMPONENT16),z}function w(R,S){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ye&&R.minFilter!==ze?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=new WeakRef(R);n.get(R).__ref=S,p.add(S),x.register(R,S,S)}function C(R){let S=n.get(R).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function P(R){V(R.target)}function k(R){D(R.target)}function V(R){R.removeEventListener("dispose",P),C(R),$(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",k),C(R),lt(R)}function W(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):V(S))}p.clear(),d.clear()}function $(R){let S=n.get(R);if(S.__webglInit===void 0)return;let z=R.source,st=h.get(z);if(st){let Q=st[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(R),Object.keys(st).length===0&&h.delete(z)}n.remove(R)}function G(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let z=R.source,st=h.get(z);delete st[S.__cacheKey],a.memory.textures--}function lt(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&V(z),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let vt=0;vt<S.__webglFramebuffer[Q].length;vt++)i.deleteFramebuffer(S.__webglFramebuffer[Q][vt]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let st=R.textures;for(let Q=0,vt=st.length;Q<vt;Q++){let Et=n.get(st[Q]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(st[Q])}n.remove(R)}let K=0;function tt(){K=0}function rt(){return K}function Dt(R){K=R}function Ct(){let R=K;return R>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,R}function Y(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ft(R,S){let z=n.get(R);if(R.isVideoTexture&&Be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let st=R.image;if(st===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(z,R,S);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function Rt(R,S){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ht(z,R,S);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function kt(R,S){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ht(z,R,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function _t(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){dt(z,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let Vt={[wi]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},xe={[Ye]:i.NEAREST,[Oc]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[ze]:i.LINEAR,[ra]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},it={[r0]:i.NEVER,[Nd]:i.ALWAYS,[a0]:i.LESS,[Id]:i.LEQUAL,[o0]:i.EQUAL,[Ld]:i.GEQUAL,[l0]:i.GREATER,[c0]:i.NOTEQUAL};function yt(R,S){if(S.type===Jn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ze||S.magFilter===ra||S.magFilter===sr||S.magFilter===kn||S.minFilter===ze||S.minFilter===ra||S.minFilter===sr||S.minFilter===kn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Vt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Vt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Vt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,xe[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,xe[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,it[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ye||S.minFilter!==sr&&S.minFilter!==kn||S.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ht(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",P),I(S));let st=S.source,Q=h.get(st);Q===void 0&&(Q={},h.set(st,Q));let vt=Y(S);if(vt!==R.__cacheKey){Q[vt]===void 0&&(Q[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[vt].usedTimes++;let Et=Q[R.__cacheKey];Et!==void 0&&(Q[R.__cacheKey].usedTimes--,Et.usedTimes===0&&G(S)),R.__cacheKey=vt,R.__webglTexture=Q[vt].texture}return z}function H(R,S,z){return Math.floor(Math.floor(R/z)/S)}function ot(R,S,z,st){let vt=R.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,st,S.data);else{vt.sort((U,nt)=>U.start-nt.start);let Et=0;for(let U=1;U<vt.length;U++){let nt=vt[Et],j=vt[U],wt=nt.start+nt.count,xt=H(j.start,S.width,4),bt=H(nt.start,S.width,4);j.start<=wt+1&&xt===bt&&H(j.start+j.count-1,S.width,4)===xt?nt.count=Math.max(nt.count,j.start+j.count-nt.start):(++Et,vt[Et]=j)}vt.length=Et+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let U=0,nt=vt.length;U<nt;U++){let j=vt[U],wt=Math.floor(j.start/4),xt=Math.ceil(j.count/4),bt=wt%S.width,qt=Math.floor(wt/S.width),oe=xt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,bt,qt,oe,gt,z,st,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function ht(R,S,z){let st=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=i.TEXTURE_3D);let Q=Ht(R,S),vt=S.source;e.bindTexture(st,R.__webglTexture,i.TEXTURE0+z);let Et=n.get(vt);if(vt.version!==Et.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let gt=re.getPrimaries(re.workingColorSpace),$t=S.colorSpace===jn?null:re.getPrimaries(S.colorSpace),se=S.colorSpace===jn||gt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let et=_(S.image,!1,s.maxTextureSize);et=q(S,et);let St=r.convert(S.format,S.colorSpace),U=r.convert(S.type),nt=T(S.internalFormat,St,U,S.normalized,S.colorSpace,S.isVideoTexture);yt(st,S);let j,wt=S.mipmaps,xt=S.isVideoTexture!==!0,bt=Et.__version===void 0||Q===!0,qt=vt.dataReady,oe=w(S,et);if(S.isDepthTexture)nt=v(S.format===is,S.type),bt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,nt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,nt,et.width,et.height,0,St,U,null));else if(S.isDataTexture)if(wt.length>0){xt&&bt&&e.texStorage2D(i.TEXTURE_2D,oe,nt,wt[0].width,wt[0].height);for(let gt=0,$t=wt.length;gt<$t;gt++)j=wt[gt],xt?qt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,St,U,j.data):e.texImage2D(i.TEXTURE_2D,gt,nt,j.width,j.height,0,St,U,j.data);S.generateMipmaps=!1}else xt?(bt&&e.texStorage2D(i.TEXTURE_2D,oe,nt,et.width,et.height),qt&&ot(S,et,St,U)):e.texImage2D(i.TEXTURE_2D,0,nt,et.width,et.height,0,St,U,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,nt,wt[0].width,wt[0].height,et.depth);for(let gt=0,$t=wt.length;gt<$t;gt++)if(j=wt[gt],S.format!==ai)if(St!==null)if(xt){if(qt)if(S.layerUpdates.size>0){let se=Wd(j.width,j.height,S.format,S.type);for(let It of S.layerUpdates){let Ee=j.data.subarray(It*se/j.data.BYTES_PER_ELEMENT,(It+1)*se/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,It,j.width,j.height,1,St,Ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,et.depth,St,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,nt,j.width,j.height,et.depth,0,j.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,et.depth,St,U,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,nt,j.width,j.height,et.depth,0,St,U,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xt&&bt&&e.texStorage2D(i.TEXTURE_2D,oe,nt,wt[0].width,wt[0].height);for(let gt=0,$t=wt.length;gt<$t;gt++)j=wt[gt],S.format!==ai?St!==null?xt?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,St,j.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,nt,j.width,j.height,0,j.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?qt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,St,U,j.data):e.texImage2D(i.TEXTURE_2D,gt,nt,j.width,j.height,0,St,U,j.data)}else if(S.isDataArrayTexture)if(xt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,nt,et.width,et.height,et.depth),qt)if(S.layerUpdates.size>0){let gt=Wd(et.width,et.height,S.format,S.type);for(let $t of S.layerUpdates){let se=et.data.subarray($t*gt/et.data.BYTES_PER_ELEMENT,($t+1)*gt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,et.width,et.height,1,St,U,se)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,St,U,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,et.width,et.height,et.depth,0,St,U,et.data);else if(S.isData3DTexture)xt?(bt&&e.texStorage3D(i.TEXTURE_3D,oe,nt,et.width,et.height,et.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,St,U,et.data)):e.texImage3D(i.TEXTURE_3D,0,nt,et.width,et.height,et.depth,0,St,U,et.data);else if(S.isFramebufferTexture){if(bt)if(xt)e.texStorage2D(i.TEXTURE_2D,oe,nt,et.width,et.height);else{let gt=et.width,$t=et.height;for(let se=0;se<oe;se++)e.texImage2D(i.TEXTURE_2D,se,nt,gt,$t,0,St,U,null),gt>>=1,$t>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let gt=i.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),et.parentNode!==gt){gt.appendChild(et),d.add(S),gt.onpaint=$t=>{let se=$t.changedElements;for(let It of d)se.includes(It.image)&&(It.needsUpdate=!0)},gt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,et);else{let se=i.RGBA,It=i.RGBA,Ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,It,Ee,et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(wt.length>0){if(xt&&bt){let gt=ct(wt[0]);e.texStorage2D(i.TEXTURE_2D,oe,nt,gt.width,gt.height)}for(let gt=0,$t=wt.length;gt<$t;gt++)j=wt[gt],xt?qt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,St,U,j):e.texImage2D(i.TEXTURE_2D,gt,nt,St,U,j);S.generateMipmaps=!1}else if(xt){if(bt){let gt=ct(et);e.texStorage2D(i.TEXTURE_2D,oe,nt,gt.width,gt.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,U,et)}else e.texImage2D(i.TEXTURE_2D,0,nt,St,U,et);M(S)&&S.mipmapsAutoUpdate===!0&&y(st),Et.__version=vt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function dt(R,S,z){if(S.image.length!==6)return;let st=Ht(R,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let vt=n.get(Q);if(Q.version!==vt.__version||st===!0){e.activeTexture(i.TEXTURE0+z);let Et=re.getPrimaries(re.workingColorSpace),Z=S.colorSpace===jn?null:re.getPrimaries(S.colorSpace),et=S.colorSpace===jn||Et===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let St=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,nt=[];for(let It=0;It<6;It++)!St&&!U?nt[It]=_(S.image[It],!0,s.maxCubemapSize):nt[It]=U?S.image[It].image:S.image[It],nt[It]=q(S,nt[It]);let j=nt[0],wt=r.convert(S.format,S.colorSpace),xt=r.convert(S.type),bt=T(S.internalFormat,wt,xt,S.normalized,S.colorSpace),qt=S.isVideoTexture!==!0,oe=vt.__version===void 0||st===!0,gt=Q.dataReady,$t=w(S,j);yt(i.TEXTURE_CUBE_MAP,S);let se;if(S.isDepthTexture){if(bt=v(S.format===is,S.type),oe)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,j.width,j.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,bt,j.width,j.height,0,wt,xt,null)}else if(St){qt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,bt,j.width,j.height);for(let It=0;It<6;It++){se=nt[It].mipmaps;for(let Ee=0;Ee<se.length;Ee++){let fn=se[Ee];S.format!==ai?wt!==null?qt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee,0,0,fn.width,fn.height,wt,fn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee,bt,fn.width,fn.height,0,fn.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee,0,0,fn.width,fn.height,wt,xt,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee,bt,fn.width,fn.height,0,wt,xt,fn.data)}}}else{if(se=S.mipmaps,qt&&oe){se.length>0&&$t++;let It=ct(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,bt,It.width,It.height)}for(let It=0;It<6;It++)if(U){qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,nt[It].width,nt[It].height,wt,xt,nt[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,bt,nt[It].width,nt[It].height,0,wt,xt,nt[It].data);for(let Ee=0;Ee<se.length;Ee++){let fs=se[Ee].image[It].image;qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee+1,0,0,fs.width,fs.height,wt,xt,fs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee+1,bt,fs.width,fs.height,0,wt,xt,fs.data)}}else{qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,wt,xt,nt[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,bt,wt,xt,nt[It]);for(let Ee=0;Ee<se.length;Ee++){let fn=se[Ee];qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee+1,0,0,wt,xt,fn.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee+1,bt,wt,xt,fn.image[It])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),vt.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function mt(R,S,z,st,Q,vt){let Et=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),et=T(z.internalFormat,Et,Z,z.normalized,z.colorSpace),St=n.get(S),U=n.get(z);if(U.__renderTarget=S,!St.__hasExternalTextures){let nt=Math.max(1,S.width>>vt),j=Math.max(1,S.height>>vt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,vt,et,nt,j,S.depth,0,Et,Z,null):e.texImage2D(Q,vt,et,nt,j,0,Et,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Q,U.__webglTexture,0,we(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,Q,U.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(R,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let st=S.depthTexture,Q=st&&st.isDepthTexture?st.type:null,vt=v(S.stencilBuffer,Q),Et=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(S),vt,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(S),vt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,vt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,R)}else{let st=S.textures;for(let Q=0;Q<st.length;Q++){let vt=st[Q],Et=r.convert(vt.format,vt.colorSpace),Z=r.convert(vt.type),et=T(vt.internalFormat,Et,Z,vt.normalized,vt.colorSpace);Mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(S),et,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(S),et,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,et,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(R,S,z){let st=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(S.depthTexture);Q.__renderTarget=S;let vt=st?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||vt.width!==S.width||vt.height!==S.height)&&(vt.width=S.width,vt.height=S.height,S.depthTexture.needsUpdate=!0),st?_t(S.depthTexture,0):ft(S.depthTexture,0);let Et=Q.__webglTexture,Z=we(S),et=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,St=S.depthTexture.format===is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===$i)Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,et,Et,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,St,et,Et,0);else if(S.depthTexture.format===is)Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,et,Et,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,St,et,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(R){let S=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",Q)};st.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=st}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let st=0;st<6;st++)Ft(S.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?Ft(S.__webglFramebuffer[0],R,0):Ft(S.__webglFramebuffer,R,0);else if(z){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=i.createRenderbuffer(),Zt(S.__webglDepthbuffer[st],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=S.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,vt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Zt(S.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(R,S,z){let st=n.get(R);S!==void 0&&mt(st.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&jt(R)}function ge(R){let S=R.texture,z=n.get(R),st=n.get(S);R.addEventListener("dispose",k),I(R);let Q=R.textures,vt=R.isWebGLCubeRenderTarget===!0,Et=Q.length>1;if(Et||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=S.version,a.memory.textures++),vt){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let et=0;et<S.mipmaps.length;et++)z.__webglFramebuffer[Z][et]=i.createFramebuffer()}else z.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)z.__webglFramebuffer[Z]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Et)for(let Z=0,et=Q.length;Z<et;Z++){let St=n.get(Q[Z]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Mt(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let et=Q[Z];z.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let St=r.convert(et.format,et.colorSpace),U=r.convert(et.type),nt=T(et.internalFormat,St,U,et.normalized,et.colorSpace,R.isXRRenderTarget===!0),j=we(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,nt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),yt(i.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)mt(z.__webglFramebuffer[Z][et],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,et);else mt(z.__webglFramebuffer[Z],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let Z=0,et=Q.length;Z<et;Z++){let St=Q[Z],U=n.get(St),nt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,U.__webglTexture),yt(nt,St),mt(z.__webglFramebuffer,R,St,i.COLOR_ATTACHMENT0+Z,nt,0),M(St)&&y(nt)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,st.__webglTexture),yt(Z,S),S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)mt(z.__webglFramebuffer[et],R,S,i.COLOR_ATTACHMENT0,Z,et);else mt(z.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,Z,0);M(S)?y(Z):S.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&jt(R)}function O(R){let S=R.textures;for(let z=0,st=S.length;z<st;z++){let Q=S[z];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let vt=E(R),Et=n.get(Q).__webglTexture;e.bindTexture(vt,Et),y(vt),e.unbindTexture()}}}let Ve=[];function ie(R){if(R.samples>0){if(Mt(R)===!1){let S=R.textures,z=R.width,st=R.height,Q=i.COLOR_BUFFER_BIT,vt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(R),Z=S.length>1;if(Z)for(let St=0;St<S.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let St=0;St<S.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let U=n.get(S[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,z,st,0,0,z,st,Q,i.NEAREST),c===!0&&(Ve.length=0,Ve.push(i.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ve.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let St=0;St<S.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let U=n.get(S[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function we(R){return Math.min(s.maxSamples,R.samples)}function Mt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Be(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function q(R,S){let z=R.colorSpace,st=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Nn&&z!==jn&&(re.getTransfer(z)===ye?(st!==ai||Q!==Vn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",z)),S}function ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ct,this.resetTextureUnits=tt,this.getTextureUnits=rt,this.setTextureUnits=Dt,this.setTexture2D=ft,this.setTexture2DArray=Rt,this.setTexture3D=kt,this.setTextureCube=_t,this.rebindTextures=Yt,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Mt,this.dispose=W}function gS(i,t){function e(n,s=jn){let r,a=re.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ed)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ad)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wd)return i.BYTE;if(n===Td)return i.SHORT;if(n===aa)return i.UNSIGNED_SHORT;if(n===kc)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===Rd)return i.ALPHA;if(n===Cd)return i.RGB;if(n===ai)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Gc)return i.RED_INTEGER;if(n===Es)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Wc)return i.RGBA_INTEGER;if(n===Wo||n===Xo||n===qo||n===Yo)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===qc||n===Yc||n===$c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===Jc||n===jc||n===Zc||n===Qc||n===$o||n===th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===Jc)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zc)return r.COMPRESSED_R11_EAC;if(n===Qc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$o)return r.COMPRESSED_RG11_EAC;if(n===th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===eh||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===hh||n===uh||n===dh||n===fh||n===ph)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===eh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ih)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ah)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ch)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ph)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mh||n===gh||n===xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mh)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===vh||n===Ko||n===yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function yS(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Hd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,_,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(vS.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Z0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function MS(i,t,e,n){let s={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(p(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(_,E);let T=t.render.frame;r[_.id]!==T&&(l(_),r[_.id]=T)}function c(_){let M=i.createBuffer(),y=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(_){let M=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,v=y.length;T<v;T++){let w=y[T];if(Array.isArray(w))for(let I=0,C=w.length;I<C;I++)u(w[I],T,I,E);else u(w,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,y,E){if(f(_,M,y,E)===!0){let T=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let I=0;I<v.length;I++){let C=v[I],P=x(C,!0);d(C,_.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function d(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function f(_,M,y,E){let T=_.value,v=M+"_"+y;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);let w=E[v],I=!1;for(let C=0;C<T.length;C++)h(T[C],w,C)===!0&&(I=!0);return I}return h(T,E,v)}function h(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let E=M[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let M=_.uniforms,y=0,E=16;for(let v=0,w=M.length;v<w;v++){let I=Array.isArray(M[v])?M[v]:[M[v]];for(let C=0,P=I.length;C<P;C++){let k=I[C],V=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(M[v])||Array.isArray(k.value),W=y;for(let G=0,lt=V.length;G<lt;G++){let K=V[G],tt=x(K,D),rt=y%E,Dt=rt%tt.boundary,Ct=rt+Dt;y+=Dt,Ct!==0&&E-Ct<tt.storage&&(y+=E-Ct),G===0&&(W=y),y+=tt.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((y-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let T=y%E;return T>0&&(y+=E-T),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}function SS(){return Li===null&&(Li=new Ei(bS,16,16,Es,rn),Li.name="DFG_LUT",Li.minFilter=ze,Li.magFilter=ze,Li.wrapS=si,Li.wrapT=si,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Bv,Hv,Gv,Vv,Wv,Xv,qv,Yv,$v,Kv,Jv,jv,Zv,Qv,ty,ey,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,xy,_y,vy,yy,My,by,Sy,wy,Ty,Ey,Ay,Ry,Cy,Py,Iy,Ly,Ny,Dy,Uy,Fy,Oy,ky,zy,By,Hy,Gy,Vy,Wy,Xy,qy,Yy,$y,Ky,Jy,jy,Zy,Qy,tM,eM,nM,iM,sM,rM,aM,oM,lM,cM,hM,uM,dM,fM,pM,mM,gM,xM,_M,vM,yM,MM,bM,SM,wM,TM,EM,AM,RM,CM,PM,IM,LM,NM,DM,UM,FM,OM,kM,zM,BM,HM,GM,VM,WM,XM,qM,YM,$M,KM,JM,jM,ZM,QM,tb,eb,nb,ib,sb,rb,ab,ob,lb,cb,hb,ub,db,fb,pb,mb,gb,xb,_b,ce,Lt,Ni,bh,vb,V0,tl,M0,Tb,Eb,W0,X0,Ab,Rb,Cb,ca,Bb,q0,Y0,$0,K0,J0,j0,T0,E0,A0,R0,C0,Qd,tf,ef,jd,la,C1,P1,L0,D1,Sh,B1,G1,W1,q1,$1,j1,sf,rf,rS,cS,hS,uS,dS,H0,Zo,Zd,xS,_S,af,of,vS,Z0,bS,Li,wh,ln=Ne(()=>{Jd();Jd();Bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hv=`#ifdef USE_ALPHAHASH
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
#endif`,Gv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qv=`#ifdef USE_AOMAP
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
#endif`,Yv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$v=`#ifdef USE_BATCHING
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
#endif`,Kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qv=`#ifdef USE_IRIDESCENCE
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
#endif`,ty=`#ifdef USE_BUMPMAP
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
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cy=`#define PI 3.141592653589793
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
} // validated`,hy=`vec3 transformedNormal = objectNormal;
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
#endif`,uy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,my="gl_FragColor = linearToOutputTexel( gl_FragColor );",gy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ey=`#ifdef USE_GRADIENTMAP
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
}`,Ay=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ry=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Py=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Iy=`#ifdef USE_ENVMAP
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
#endif`,Ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fy=`PhysicalMaterial material;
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
#endif`,Oy=`uniform sampler2D dfgLUT;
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
}`,ky=`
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
#endif`,zy=`#if defined( RE_IndirectDiffuse )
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
#endif`,By=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ky=`#if defined( USE_POINTS_UV )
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
#endif`,Jy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qy=`#if defined( USE_MORPHCOLORS )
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
#endif`,tM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eM=`#ifdef USE_MORPHTARGETS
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
#endif`,nM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lM=`#ifdef USE_NORMALMAP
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
#endif`,cM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_M=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,MM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wM=`float getShadowMask() {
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
}`,TM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,EM=`#ifdef USE_SKINNING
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
#endif`,AM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RM=`#ifdef USE_SKINNING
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
#endif`,CM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,PM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,IM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,NM=`#ifdef USE_TRANSMISSION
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
#endif`,DM=`#ifdef USE_TRANSMISSION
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
#endif`,UM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,BM=`uniform sampler2D t2D;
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
}`,HM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GM=`uniform float backgroundBlurriness;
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
}`,VM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XM=`#include <common>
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
}`,qM=`#if DEPTH_PACKING == 3200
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
}`,YM=`#define DISTANCE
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
}`,$M=`#define DISTANCE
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
}`,KM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,JM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jM=`uniform float scale;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,QM=`#include <common>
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
}`,tb=`uniform vec3 diffuse;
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
}`,eb=`#define LAMBERT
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
}`,nb=`#define LAMBERT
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
}`,ib=`#define MATCAP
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
}`,sb=`#define MATCAP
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
}`,rb=`#define NORMAL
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
}`,ab=`#define NORMAL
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
}`,ob=`#define PHONG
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
}`,lb=`#define PHONG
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
}`,cb=`#define STANDARD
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
}`,hb=`#define STANDARD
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
}`,ub=`#define TOON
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
}`,db=`#define TOON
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
}`,fb=`uniform float size;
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
}`,pb=`uniform vec3 diffuse;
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
}`,mb=`#include <common>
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
}`,gb=`uniform vec3 color;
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
}`,xb=`uniform float rotation;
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
}`,_b=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Bv,alphahash_pars_fragment:Hv,alphamap_fragment:Gv,alphamap_pars_fragment:Vv,alphatest_fragment:Wv,alphatest_pars_fragment:Xv,aomap_fragment:qv,aomap_pars_fragment:Yv,batching_pars_vertex:$v,batching_vertex:Kv,begin_vertex:Jv,beginnormal_vertex:jv,bsdfs:Zv,iridescence_fragment:Qv,bumpmap_pars_fragment:ty,clipping_planes_fragment:ey,clipping_planes_pars_fragment:ny,clipping_planes_pars_vertex:iy,clipping_planes_vertex:sy,color_fragment:ry,color_pars_fragment:ay,color_pars_vertex:oy,color_vertex:ly,common:cy,defaultnormal_vertex:hy,displacementmap_pars_vertex:uy,displacementmap_vertex:dy,emissivemap_fragment:fy,emissivemap_pars_fragment:py,colorspace_fragment:my,colorspace_pars_fragment:gy,envmap_fragment:xy,envmap_common_pars_fragment:_y,envmap_pars_fragment:vy,envmap_pars_vertex:yy,envmap_physical_pars_fragment:Iy,envmap_vertex:My,fog_vertex:by,fog_pars_vertex:Sy,fog_fragment:wy,fog_pars_fragment:Ty,gradientmap_pars_fragment:Ey,lightmap_pars_fragment:Ay,lights_lambert_fragment:Ry,lights_lambert_pars_fragment:Cy,lights_pars_begin:Py,lights_toon_fragment:Ly,lights_toon_pars_fragment:Ny,lights_phong_fragment:Dy,lights_phong_pars_fragment:Uy,lights_physical_fragment:Fy,lights_physical_pars_fragment:Oy,lights_fragment_begin:ky,lights_fragment_maps:zy,lights_fragment_end:By,lightprobes_pars_fragment:Hy,logdepthbuf_fragment:Gy,logdepthbuf_pars_fragment:Vy,logdepthbuf_pars_vertex:Wy,logdepthbuf_vertex:Xy,map_fragment:qy,map_pars_fragment:Yy,map_particle_fragment:$y,map_particle_pars_fragment:Ky,metalnessmap_fragment:Jy,metalnessmap_pars_fragment:jy,morphinstance_vertex:Zy,morphcolor_vertex:Qy,morphnormal_vertex:tM,morphtarget_pars_vertex:eM,morphtarget_vertex:nM,normal_fragment_begin:iM,normal_fragment_maps:sM,normal_pars_fragment:rM,normal_pars_vertex:aM,normal_vertex:oM,normalmap_pars_fragment:lM,clearcoat_normal_fragment_begin:cM,clearcoat_normal_fragment_maps:hM,clearcoat_pars_fragment:uM,iridescence_pars_fragment:dM,opaque_fragment:fM,packing:pM,premultiplied_alpha_fragment:mM,project_vertex:gM,dithering_fragment:xM,dithering_pars_fragment:_M,roughnessmap_fragment:vM,roughnessmap_pars_fragment:yM,shadowmap_pars_fragment:MM,shadowmap_pars_vertex:bM,shadowmap_vertex:SM,shadowmask_pars_fragment:wM,skinbase_vertex:TM,skinning_pars_vertex:EM,skinning_vertex:AM,skinnormal_vertex:RM,specularmap_fragment:CM,specularmap_pars_fragment:PM,tonemapping_fragment:IM,tonemapping_pars_fragment:LM,transmission_fragment:NM,transmission_pars_fragment:DM,uv_pars_fragment:UM,uv_pars_vertex:FM,uv_vertex:OM,worldpos_vertex:kM,background_vert:zM,background_frag:BM,backgroundCube_vert:HM,backgroundCube_frag:GM,cube_vert:VM,cube_frag:WM,depth_vert:XM,depth_frag:qM,distance_vert:YM,distance_frag:$M,equirect_vert:KM,equirect_frag:JM,linedashed_vert:jM,linedashed_frag:ZM,meshbasic_vert:QM,meshbasic_frag:tb,meshlambert_vert:eb,meshlambert_frag:nb,meshmatcap_vert:ib,meshmatcap_frag:sb,meshnormal_vert:rb,meshnormal_frag:ab,meshphong_vert:ob,meshphong_frag:lb,meshphysical_vert:cb,meshphysical_frag:hb,meshtoon_vert:ub,meshtoon_frag:db,points_vert:fb,points_frag:pb,shadow_vert:mb,shadow_frag:gb,sprite_vert:xb,sprite_frag:_b},Lt={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ni={basic:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:An([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:An([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ut(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:An([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:An([Lt.points,Lt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:An([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:An([Lt.common,Lt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:An([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:An([Lt.sprite,Lt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:An([Lt.common,Lt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:An([Lt.lights,Lt.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ni.physical={uniforms:An([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};bh={r:0,b:0,g:0},vb=new Jt,V0=new ee;V0.set(-1,0,0,0,1,0,0,0,1);tl=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:ns});r.uniforms.tEquirect.value=e;let a=new Gt(s,r),o=e.minFilter;return e.minFilter===kn&&(e.minFilter=ze),new na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},M0=256,Tb=3,Eb=20,W0=256,X0=16,Ab=3,Rb=new L,Cb=new ut,ca=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new na(1,10,null),this._boxMesh=new Gt(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Rb}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,h=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Cb));let m=new na(n,s,u);return m.position.copy(o),m.update(c,t),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=h,c.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(M0,Od(t))}_fromTexture(t,e){t.mapping===ir||t.mapping===sa?this._setSize(t.image.length===0?M0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=b0(t,!1,!1),n=Math.log2(t)-Tb;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=b0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ir||t.mapping===sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=S0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pb(),this._integrationMaterial=Ib());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/X0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ab)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(W0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};Bb={[ko]:"LINEAR_TONE_MAPPING",[zo]:"REINHARD_TONE_MAPPING",[Bo]:"CINEON_TONE_MAPPING",[Ho]:"ACES_FILMIC_TONE_MAPPING",[nr]:"AGX_TONE_MAPPING",[Vo]:"NEUTRAL_TONE_MAPPING",[Go]:"CUSTOM_TONE_MAPPING"};q0=new $e,Y0=new Ji(1,1),$0=new oo(1),K0=new Za,J0=new uc,j0=new ao,T0=[],E0=[],A0=new Float32Array(16),R0=new Float32Array(9),C0=new Float32Array(4);Qd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o1(e.type)}},tf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A1(e.type)}},ef=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},jd=/(\w+)(\])?(\[|\.)?/g;la=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);R1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};C1=37297,P1=0;L0=new ee;D1={[ko]:"Linear",[zo]:"Reinhard",[Bo]:"Cineon",[Ho]:"ACESFilmic",[nr]:"AgX",[Vo]:"Neutral",[Go]:"Custom"};Sh=new L;B1=/^[ \t]*#include +<([\w\d./]+)>/gm;G1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;W1={[Uo]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};q1={[sa]:"ENVMAP_MODE_REFRACTION"};$1={[Dc]:"ENVMAP_BLENDING_MULTIPLY",[Zm]:"ENVMAP_BLENDING_MIX",[Qm]:"ENVMAP_BLENDING_ADD"};j1=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rf(t),e.set(t,n)),n}},rf=class{constructor(t){this.id=j1++,this.code=t,this.usedTimes=0}};rS=0;cS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hS=`uniform sampler2D shadow_pass;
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
}`,uS=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],dS=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],H0=new Jt,Zo=new L,Zd=new L;xS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_S=`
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

}`,af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new lo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:xS,fragmentShader:_S,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},of=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,p=null,x=typeof XRWebGLBinding<"u",m=new af,g={},_=e.getContextAttributes(),M=null,y=null,E=[],T=[],v=new at,w=null,I=null,C=new nn;C.viewport=new Ae;let P=new nn;P.viewport=new Ae;let k=[C,P],V=new Pc,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ft=E[Y];return ft===void 0&&(ft=new Xr,E[Y]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Y){let ft=E[Y];return ft===void 0&&(ft=new Xr,E[Y]=ft),ft.getGripSpace()},this.getHand=function(Y){let ft=E[Y];return ft===void 0&&(ft=new Xr,E[Y]=ft),ft.getHandSpace()};function $(Y){let ft=T.indexOf(Y.inputSource);if(ft===-1)return;let Rt=E[ft];Rt!==void 0&&(Rt.update(Y.inputSource,Y.frame,l||a),Rt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",lt);for(let Y=0;Y<E.length;Y++){let ft=T[Y];ft!==null&&(T[Y]=null,E[Y].disconnect(ft))}D=null,W=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),h=null,f=null,d=null,s=null,y=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",G),s.addEventListener("inputsourceschange",lt),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,kt=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=_.stencil?is:$i,kt=_.stencil?rr:gi);let Vt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ke(f.textureWidth,f.textureHeight,{format:ai,type:Vn,depthTexture:new Ji(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ke(h.framebufferWidth,h.framebufferHeight,{format:ai,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function lt(Y){for(let ft=0;ft<Y.removed.length;ft++){let Rt=Y.removed[ft],kt=T.indexOf(Rt);kt>=0&&(T[kt]=null,E[kt].disconnect(Rt))}for(let ft=0;ft<Y.added.length;ft++){let Rt=Y.added[ft],kt=T.indexOf(Rt);if(kt===-1){for(let Vt=0;Vt<E.length;Vt++)if(Vt>=T.length){T.push(Rt),kt=Vt;break}else if(T[Vt]===null){T[Vt]=Rt,kt=Vt;break}if(kt===-1)break}let _t=E[kt];_t&&_t.connect(Rt)}}function K(Y,ft){ft===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ft.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ft=Y.near,Rt=Y.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),V.near=P.near=C.near=ft,V.far=P.far=C.far=Rt,(D!==V.near||W!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,W=V.far),V.layers.mask=Y.layers.mask|6,C.layers.mask=V.layers.mask&-5,P.layers.mask=V.layers.mask&-3;let kt=Y.parent,_t=V.cameras;K(V,kt);for(let Vt=0;Vt<_t.length;Vt++)K(_t[Vt],kt);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,V,kt)};function tt(Y,ft,Rt){Rt===null?Y.matrix.copy(ft.matrixWorld):(Y.matrix.copy(Rt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ft.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ft.projectionMatrix),Y.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=qs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Y){return g[Y]};let rt=null;function Dt(Y,ft){if(u=ft.getViewerPose(l||a),p=ft,u!==null){let Rt=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let kt=!1;Rt.length!==V.cameras.length&&(V.cameras.length=0,kt=!0);for(let it=0;it<Rt.length;it++){let yt=Rt[it],Ht=null;if(h!==null)Ht=h.getViewport(yt);else{let ot=d.getViewSubImage(f,yt);Ht=ot.viewport,it===0&&(t.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(y))}let H=k[it];H===void 0&&(H=new nn,H.layers.enable(it),H.viewport=new Ae,k[it]=H),H.matrix.fromArray(yt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(yt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),it===0&&(V.matrix.copy(H.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),kt===!0&&V.cameras.push(H)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let it=d.getDepthInformation(Rt[0]);it&&it.isValid&&it.texture&&m.init(it,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let it=0;it<Rt.length;it++){let yt=Rt[it].camera;if(yt){let Ht=g[yt];Ht||(Ht=new lo,g[yt]=Ht);let H=d.getCameraImage(yt);Ht.sourceTexture=H}}}}for(let Rt=0;Rt<E.length;Rt++){let kt=T[Rt],_t=E[Rt];kt!==null&&_t!==void 0&&_t.update(kt,ft,l||a)}rt&&rt(Y,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Ct=new G0;Ct.setAnimationLoop(Dt),this.setAnimationLoop=function(Y){rt=Y},this.dispose=function(){}}},vS=new Jt,Z0=new ee;Z0.set(-1,0,0,0,1,0,0,0,1);bS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;wh=class{constructor(t={}){let{canvas:e=h0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Vn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=h,m=new Set([Wc,Vc,Gc]),g=new Set([Vn,gi,aa,rr,zc,Bc]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,T=null,v=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,k=null,V=null,D=null,W=null;this._outputColorSpace=Re;let $=0,G=0,lt=null,K=-1,tt=null,rt=new Ae,Dt=new Ae,Ct=null,Y=new ut(0),ft=0,Rt=e.width,kt=e.height,_t=1,Vt=null,xe=null,it=new Ae(0,0,Rt,kt),yt=new Ae(0,0,Rt,kt),Ht=!1,H=new bs,ot=new dc,ht=!1,dt=!1,mt=new Jt,Zt=new L,Ft=new Ae,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function ge(){return lt===null?_t:1}let O=n;function Ve(A,F){return e.getContext(A,F)}let ie,we,Mt,Be,q,ct,R,S,z,st,Q,vt,Et,Z,et,St,U,nt,j,wt,xt,bt,qt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",It,!1),O===null){let F="webgl2";if(O=Ve(F,A),O===null)throw Ve(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(A){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Qt("WebGLRenderer: "+A.message),A}function oe(){ie=new Db(O),ie.init(),xt=new gS(O,ie),we=new Sb(O,ie,t,xt),Mt=new pS(O,ie),we.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),V=O.createFramebuffer(),D=O.createFramebuffer(),W=O.createFramebuffer(),Be=new Ob(O),q=new tS,ct=new mS(O,ie,Mt,q,we,xt,Be),R=new Nb(C),S=new zv(O),bt=new Mb(O,S),z=new Ub(O,S,Be,bt),st=new zb(O,z,S,bt,Be),nt=new kb(O,we,ct),et=new wb(q),Q=new Q1(C,R,ie,we,bt,et),vt=new yS(C,q),Et=new nS,Z=new lS(ie),U=new yb(C,R,Mt,st,p,c),St=new fS(C,st,we),qt=new MS(O,Be,we,Mt),j=new bb(O,ie,Be),wt=new Fb(O,ie,Be),Be.programs=Q.programs,C.capabilities=we,C.extensions=ie,C.properties=q,C.renderLists=Et,C.shadowMap=St,C.state=Mt,C.info=Be}x!==Vn&&(I=new Hb(x,e.width,e.height,o,s,r));let gt=new of(C,O);this.xr=gt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=ie.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ie.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(A){A!==void 0&&(_t=A,this.setSize(Rt,kt,!1))},this.getSize=function(A){return A.set(Rt,kt)},this.setSize=function(A,F,J=!0){if(gt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=A,kt=F,e.width=Math.floor(A*_t),e.height=Math.floor(F*_t),J===!0&&(e.style.width=A+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Rt*_t,kt*_t).floor()},this.setDrawingBufferSize=function(A,F,J){Rt=A,kt=F,_t=J,e.width=Math.floor(A*J),e.height=Math.floor(F*J),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(x===Vn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(it)},this.setViewport=function(A,F,J,B){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,F,J,B),Mt.viewport(rt.copy(it).multiplyScalar(ge()).round())},this.getScissor=function(A){return A.copy(yt)},this.setScissor=function(A,F,J,B){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,F,J,B),Mt.scissor(Dt.copy(yt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(A){Mt.setScissorTest(Ht=A)},this.setOpaqueSort=function(A){Vt=A},this.setTransparentSort=function(A){xe=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,J=!0){let B=0;if(A){let X=!1;if(lt!==null){let At=lt.texture.format;X=m.has(At)}if(X){let At=lt.texture.type,Ot=g.has(At),Tt=U.getClearColor(),Nt=U.getClearAlpha(),Wt=Tt.r,ne=Tt.g,de=Tt.b;Ot?(_[0]=Wt,_[1]=ne,_[2]=de,_[3]=Nt,O.clearBufferuiv(O.COLOR,0,_)):(M[0]=Wt,M[1]=ne,M[2]=de,M[3]=Nt,O.clearBufferiv(O.COLOR,0,M))}else B|=O.COLOR_BUFFER_BIT}F&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",It,!1),U.dispose(),Et.dispose(),Z.dispose(),ct.dispose(),q.dispose(),R.dispose(),st.dispose(),z.dispose(),bt.dispose(),qt.dispose(),Q.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Ip),gt.removeEventListener("sessionend",Lp),Us.stop()};function $t(A){A.preventDefault(),ja("WebGLRenderer: Context Lost."),P=!0}function se(){ja("WebGLRenderer: Context Restored."),P=!1;let A=Be.autoReset,F=St.enabled,J=St.autoUpdate,B=St.needsUpdate,X=St.type;oe(),Be.autoReset=A,St.enabled=F,St.autoUpdate=J,St.needsUpdate=B,St.type=X}function It(A){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ee(A){let F=A.target;F.removeEventListener("dispose",Ee),fn(F)}function fn(A){fs(A),q.remove(A)}function fs(A){let F=q.get(A).programs;F!==void 0&&(F.forEach(function(J){Q.releaseProgram(J)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,J,B,X,At){F===null&&(F=jt);let Ot=X.isMesh&&X.matrixWorld.determinantAffine()<0,Tt=i_(A,F,J,B,X);Mt.setMaterial(B,Ot);let Nt=J.index,Wt=1;if(B.wireframe===!0){if(Nt=z.getWireframeAttribute(J),Nt===void 0)return;Wt=2}let ne=J.drawRange,de=J.attributes.position,zt=ne.start*Wt,fe=(ne.start+ne.count)*Wt;At!==null&&(zt=Math.max(zt,At.start*Wt),fe=Math.min(fe,(At.start+At.count)*Wt)),Nt!==null?(zt=Math.max(zt,0),fe=Math.min(fe,Nt.count)):de!=null&&(zt=Math.max(zt,0),fe=Math.min(fe,de.count));let je=fe-zt;if(je<0||je===1/0)return;bt.setup(X,B,Tt,J,Nt);let ke,Le=j;if(Nt!==null&&(ke=S.get(Nt),Le=wt,Le.setIndex(ke)),X.isMesh)B.wireframe===!0?(Mt.setLineWidth(B.wireframeLinewidth*ge()),Le.setMode(O.LINES)):Le.setMode(O.TRIANGLES);else if(X.isLine){let Mn=B.linewidth;Mn===void 0&&(Mn=1),Mt.setLineWidth(Mn*ge()),X.isLineSegments?Le.setMode(O.LINES):X.isLineLoop?Le.setMode(O.LINE_LOOP):Le.setMode(O.LINE_STRIP)}else X.isPoints?Le.setMode(O.POINTS):X.isSprite&&Le.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Mn=X._multiDrawStarts,Bt=X._multiDrawCounts,In=X._multiDrawCount,be=Nt?S.get(Nt).bytesPerElement:1,Fs=q.get(B).currentProgram.getUniforms();for(let bn=0;bn<In;bn++)Fs.setValue(O,"_gl_DrawID",bn),Le.render(Mn[bn]/be,Bt[bn])}else if(X.isInstancedMesh)Le.renderInstances(zt,je,X.count);else if(J.isInstancedBufferGeometry){let Mn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Bt=Math.min(J.instanceCount,Mn);Le.renderInstances(zt,je,Bt)}else Le.render(zt,je)};function Pp(A,F,J,B){k!==null&&A.isNodeMaterial&&k.setObject(B,A),ht===!0&&et.setState(A,J,!1),A.transparent===!0&&A.side===En&&A.forceSinglePass===!1?(A.side=yn,A.needsUpdate=!0,Ua(A,F,B),A.side=Pi,A.needsUpdate=!0,Ua(A,F,B),A.side=En):Ua(A,F,B)}this.compile=function(A,F,J=null){J===null&&(J=A),k!==null&&k.renderStart(A,F,J),T=Z.get(J),T.init(F),w.push(T),J.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),A!==J&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),dt=this.localClippingEnabled,ht=et.init(this.clippingPlanes,dt),ht===!0&&et.setGlobalState(this.clippingPlanes,F),k!==null&&St.render(T.state.shadowsArray,J,F);let B=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let At=X.material;if(At)if(Array.isArray(At))for(let Ot=0;Ot<At.length;Ot++){let Tt=At[Ot];Pp(Tt,J,F,X),B.add(Tt)}else Pp(At,J,F,X),B.add(At)}),T=w.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(A,F,J=null){let B=this.compile(A,F,J);return new Promise(X=>{function At(){if(B.forEach(function(Ot){let Nt=q.get(Ot).currentProgram;(Nt===void 0||Nt.isReady())&&B.delete(Ot)}),B.size===0){X(A);return}setTimeout(At,10)}ie.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Cu=null;function e_(A){Cu&&Cu(A)}function Ip(){Us.stop()}function Lp(){Us.start()}let Us=new G0;Us.setAnimationLoop(e_),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(A){Cu=A,gt.setAnimationLoop(A),A===null?Us.stop():Us.start()},gt.addEventListener("sessionstart",Ip),gt.addEventListener("sessionend",Lp),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;k!==null&&k.renderStart(A,F);let J=gt.enabled===!0&&gt.isPresenting===!0,B=I!==null&&(lt===null||J)&&I.begin(C,lt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(F),F=gt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,F,lt),T=Z.get(A,w.length),T.init(F),T.state.textureUnits=ct.getTextureUnits(),w.push(T),mt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ot.setFromArrayCamera(F):H.setFromProjectionMatrix(mt,ri,F.reversedDepth),dt=this.localClippingEnabled,ht=et.init(this.clippingPlanes,dt),E=Et.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ot=C.xr.getDepthSensingMesh();Ot!==null&&Pu(Ot,F,-1/0,C.sortObjects)}Pu(A,F,0,C.sortObjects),E.finish(),k!==null&&k.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(Vt,xe),Yt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Yt&&U.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ht===!0&&et.beginShadows();let X=T.state.shadowsArray;if(St.render(X,A,F),ht===!0&&et.endShadows(),(B&&I.hasRenderPass())===!1){let Ot=E.opaque,Tt=E.transmissive;if(T.setupLights(),F.isArrayCamera){let Nt=F.cameras;if(Tt.length>0)for(let Wt=0,ne=Nt.length;Wt<ne;Wt++){let de=Nt[Wt];Dp(Ot,Tt,A,de)}Yt&&U.render(A);for(let Wt=0,ne=Nt.length;Wt<ne;Wt++){let de=Nt[Wt];Np(E,A,de,de.viewport)}}else Tt.length>0&&Dp(Ot,Tt,A,F),Yt&&U.render(A),Np(E,A,F)}lt!==null&&G===0&&(ct.updateMultisampleRenderTarget(lt),ct.updateRenderTargetMipmap(lt)),B&&I.end(C),A.isScene===!0&&A.onAfterRender(C,A,F),bt.resetDefaultState(),K=-1,tt=null,w.pop(),w.length>0?(T=w[w.length-1],ct.setTextureUnits(T.state.textureUnits),ht===!0&&et.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,k!==null&&k.renderEnd()};function Pu(A,F,J,B){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let Ot=F.isArrayCamera?ot:H;if(!A.frustumCulled||A.intersectsFrustum(Ot)){B&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(mt);let Tt=st.update(A),Nt=A.material;Nt.visible&&E.push(A,Tt,Nt,J,Ft.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Ot=F.isArrayCamera?ot:H;if(!A.frustumCulled||A.intersectsFrustum(Ot)){let Tt=st.update(A),Nt=A.material;if(B&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ft.copy(Tt.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(mt)),Array.isArray(Nt)){let Wt=Tt.groups;for(let ne=0,de=Wt.length;ne<de;ne++){let zt=Wt[ne],fe=Nt[zt.materialIndex];fe&&fe.visible&&E.push(A,Tt,fe,J,Ft.z,zt,F)}}else Nt.visible&&E.push(A,Tt,Nt,J,Ft.z,null,F)}}}let At=A.children;for(let Ot=0,Tt=At.length;Ot<Tt;Ot++)Pu(At[Ot],F,J,B)}function Np(A,F,J,B){let{opaque:X,transmissive:At,transparent:Ot}=A;T.setupLightsView(J),ht===!0&&et.setGlobalState(C.clippingPlanes,J),B&&Mt.viewport(rt.copy(B)),X.length>0&&El(X,F,J),At.length>0&&El(At,F,J),Ot.length>0&&El(Ot,F,J),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Dp(A,F,J,B){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let zt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new Ke(1,1,{generateMipmaps:!0,type:zt?rn:Vn,minFilter:kn,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let At=T.state.transmissionRenderTarget[B.id],Ot=B.viewport||rt;At.setSize(Ot.z*C.transmissionResolutionScale,Ot.w*C.transmissionResolutionScale);let Tt=C.getRenderTarget(),Nt=C.getActiveCubeFace(),Wt=C.getActiveMipmapLevel();C.setRenderTarget(At),C.getClearColor(Y),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),Yt&&U.render(J);let ne=C.toneMapping;C.toneMapping=Ii;let de=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),ht===!0&&et.setGlobalState(C.clippingPlanes,B),El(A,J,B),ct.updateMultisampleRenderTarget(At),ct.updateRenderTargetMipmap(At),ie.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let fe=0,je=F.length;fe<je;fe++){let ke=F[fe],{object:Le,geometry:Mn,material:Bt,group:In}=ke;if(Bt.side===En&&Le.layers.test(B.layers)){let be=Bt.side;Bt.side=yn,Bt.needsUpdate=!0,Up(Le,J,B,Mn,Bt,In),Bt.side=be,Bt.needsUpdate=!0,zt=!0}}zt===!0&&(ct.updateMultisampleRenderTarget(At),ct.updateRenderTargetMipmap(At))}C.setRenderTarget(Tt,Nt,Wt),C.setClearColor(Y,ft),de!==void 0&&(B.viewport=de),C.toneMapping=ne}function El(A,F,J){let B=F.isScene===!0?F.overrideMaterial:null;for(let X=0,At=A.length;X<At;X++){let Ot=A[X],{object:Tt,geometry:Nt,group:Wt}=Ot,ne=Ot.material;ne.allowOverride===!0&&B!==null&&(ne=B),Tt.layers.test(J.layers)&&Up(Tt,F,J,Nt,ne,Wt)}}function Up(A,F,J,B,X,At){k!==null&&X.isNodeMaterial&&k.setObject(A,X),A.onBeforeRender(C,F,J,B,X,At),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(C,F,J,B,A,At),X.transparent===!0&&X.side===En&&X.forceSinglePass===!1?(X.side=yn,X.needsUpdate=!0,C.renderBufferDirect(J,F,B,X,A,At),X.side=Pi,X.needsUpdate=!0,C.renderBufferDirect(J,F,B,X,A,At),X.side=En):C.renderBufferDirect(J,F,B,X,A,At),A.onAfterRender(C,F,J,B,X,At)}function Fp(A){let F=0;for(let J of A)J.texture!==null&&F++;return F}function Ua(A,F,J){F.isScene!==!0&&(F=jt);let B=q.get(A),X=T.state.lights,At=T.state.shadowsArray,Ot=X.state.version,Tt=Q.getParameters(A,X.state,At,F,J,T.state.lightProbeGridArray),Nt=Q.getProgramCacheKey(Tt),Wt=B.programs;B.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,B.fog=F.fog;let ne=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;B.envMap=R.get(A.envMap||B.environment,ne),B.envMapRotation=B.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",Ee),Wt=new Map,B.programs=Wt,B.programVariants=new Map);let de=Wt.get(Nt);if(de!==void 0){if(B.currentProgram===de&&B.lightsStateVersion===Ot)return kp(A,Tt),de}else Tt.uniforms=Q.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,J,Tt),A.onBeforeCompile(Tt,C),de=Q.acquireProgram(Tt,Nt),Wt.set(Nt,de),B.uniforms=Tt.uniforms;let zt=B.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(zt.clippingPlanes=et.uniform),kp(A,Tt),B.needsLights=r_(A),B.lightsStateVersion=Ot,B.needsLights&&(zt.ambientLightColor.value=X.state.ambient,zt.lightProbe.value=X.state.probe,zt.sunLights.value=X.state.sun,zt.sunLightShadows.value=X.state.sunShadow,zt.directionalLights.value=X.state.directional,zt.directionalLightShadows.value=X.state.directionalShadow,zt.spotLights.value=X.state.spot,zt.spotLightShadows.value=X.state.spotShadow,zt.rectAreaLights.value=X.state.rectArea,zt.ltc_1.value=X.state.rectAreaLTC1,zt.ltc_2.value=X.state.rectAreaLTC2,zt.pointLights.value=X.state.point,zt.pointLightShadows.value=X.state.pointShadow,zt.hemisphereLights.value=X.state.hemi,zt.sunShadowMatrix.value=X.state.sunShadowMatrix,zt.sunShadowCascade.value=X.state.sunShadowCascade,zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,zt.spotLightMatrix.value=X.state.spotLightMatrix,zt.spotLightMap.value=X.state.spotLightMap,zt.pointShadowMatrix.value=X.state.pointShadowMatrix),B.numLightProbeGrids=Fp(T.state.lightProbeGridArray),B.currentProgram=de,B.uniformsList=null,de}function n_(A,F,J,B,X){let At=q.get(A),Ot=At.currentProgram.id+","+B+","+X,Tt=At.programVariants.get(Ot);return Tt===void 0?(Tt=Ua(A,F,J),At.programVariants.set(Ot,Tt)):(At.currentProgram=Tt,At.uniformsList=null,At.outputColorSpace=B,At.toneMapping=X),Tt}function Op(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=la.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function kp(A,F){let J=q.get(A);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function i_(A,F,J,B,X){F.isScene!==!0&&(F=jt),ct.resetTextureUnits();let At=F.fog,Ot=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?F.environment:null,Tt=lt===null?C.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:re.workingColorSpace,Nt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Wt=R.get(B.envMap||Ot,Nt),ne=B.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,de=!!J.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),zt=!!J.morphAttributes.position,fe=!!J.morphAttributes.normal,je=!!J.morphAttributes.color,ke=Ii;B.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ke=C.toneMapping);let Le=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Mn=Le!==void 0?Le.length:0,Bt=q.get(B),In=T.state.lights;if(ht===!0&&(dt===!0||A!==tt)){let We=A===tt&&B.id===K;et.setState(B,A,We)}let be=!1,Fs=!1;B.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==In.state.version||X.isBatchedMesh&&Bt.batching===!1||!X.isBatchedMesh&&Bt.batching===!0||X.isBatchedMesh&&Bt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Bt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Bt.instancing===!1||!X.isInstancedMesh&&Bt.instancing===!0||X.isSkinnedMesh&&Bt.skinning===!1||!X.isSkinnedMesh&&Bt.skinning===!0||X.isInstancedMesh&&Bt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Bt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Bt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Bt.instancingMorph===!1&&X.morphTexture!==null||Bt.envMap!==Wt||B.fog===!0&&Bt.fog!==At||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==et.numPlanes||Bt.numIntersection!==et.numIntersection)||Bt.vertexAlphas!==ne||Bt.vertexTangents!==de||Bt.morphTargets!==zt||Bt.morphNormals!==fe||Bt.morphColors!==je||Bt.morphTargetsCount!==Mn||Bt.numLightProbeGrids!==Fp(T.state.lightProbeGridArray)?be=!0:(Bt.outputColorSpace!==Tt||Bt.toneMapping!==ke)&&(Fs=!0):(be=!0,Bt.__version=B.version);let bn=Bt.currentProgram;(be===!0||Fs===!0)&&(bn=Fs===!0?n_(B,F,X,Tt,ke):Ua(B,F,X),k&&B.isNodeMaterial&&k.onUpdateProgram(B,bn,Bt));let Al=!1,ps=!1,Os=!1,_e=bn.getUniforms(),vn=Bt.uniforms;if(Mt.useProgram(bn.program)&&(Al=!0,ps=!0,Os=!0),B.id!==K&&(K=B.id,ps=!0),Al||tt!==A){Mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_e.setValue(O,"projectionMatrix",A.projectionMatrix),_e.setValue(O,"viewMatrix",A.matrixWorldInverse);let pn=_e.map.cameraPosition;pn!==void 0&&pn.setValue(O,Zt.setFromMatrixPosition(A.matrixWorld)),we.logarithmicDepthBuffer&&_e.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&_e.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,ps=!0,Os=!0)}if(Bt.needsLights&&(In.state.sunShadowMap.length>0&&_e.setValue(O,"sunShadowMap",In.state.sunShadowMap,ct),In.state.directionalShadowMap.length>0&&_e.setValue(O,"directionalShadowMap",In.state.directionalShadowMap,ct),In.state.spotShadowMap.length>0&&_e.setValue(O,"spotShadowMap",In.state.spotShadowMap,ct),In.state.pointShadowMap.length>0&&_e.setValue(O,"pointShadowMap",In.state.pointShadowMap,ct)),X.isSkinnedMesh){_e.setOptional(O,X,"bindMatrix"),_e.setOptional(O,X,"bindMatrixInverse");let We=X.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),_e.setValue(O,"boneTexture",We.boneTexture,ct))}X.isBatchedMesh&&(_e.setOptional(O,X,"batchingTexture"),_e.setValue(O,"batchingTexture",X._matricesTexture,ct),_e.setOptional(O,X,"batchingIdTexture"),_e.setValue(O,"batchingIdTexture",X._indirectTexture,ct),_e.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&_e.setValue(O,"batchingColorTexture",X._colorsTexture,ct));let ci=J.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&nt.update(X,J,bn),(ps||Bt.receiveShadow!==X.receiveShadow)&&(Bt.receiveShadow=X.receiveShadow,_e.setValue(O,"receiveShadow",X.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&F.environment!==null&&(vn.envMapIntensity.value=F.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=SS()),ps){if(_e.setValue(O,"toneMappingExposure",C.toneMappingExposure),Bt.needsLights&&s_(vn,Os),At&&B.fog===!0&&vt.refreshFogUniforms(vn,At),vt.refreshMaterialUniforms(vn,B,_t,kt,T.state.transmissionRenderTarget[A.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let We=y,pn=0;for(let Bi of T.state.lightProbeGridArray)Bi.texture!==null&&(We.textures[pn]=Bi.texture,We.min[pn]=Bi.boundingBox.min,We.max[pn]=Bi.boundingBox.max,We.resolution[pn]=Bi.resolution,pn++);for(let Bi in We)We[Bi].length=pn;vn.probesSH.value=We.textures,vn.probesMin.value=We.min,vn.probesMax.value=We.max,vn.probesResolution.value=We.resolution}la.upload(O,Op(Bt),vn,ct)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(la.upload(O,Op(Bt),vn,ct),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&_e.setValue(O,"center",X.center),_e.setValue(O,"modelViewMatrix",X.modelViewMatrix),_e.setValue(O,"normalMatrix",X.normalMatrix),_e.setValue(O,"modelMatrix",X.matrixWorld),B.uniformsGroups!==void 0){let We=B.uniformsGroups;for(let pn=0,Bi=We.length;pn<Bi;pn++){let Bp=We[pn];qt.update(Bp,bn),qt.bind(Bp,bn)}}return bn}function s_(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function r_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(A,F,J){let B=q.get(A);B.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),q.get(A.texture).__webglTexture=F,q.get(A.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:J,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let J=q.get(A);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,J=0){lt=A,$=F,G=J;let B=null,X=!1,At=!1;if(A){let Tt=q.get(A);if(Tt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(O.FRAMEBUFFER,Tt.__webglFramebuffer),rt.copy(A.viewport),Dt.copy(A.scissor),Ct=A.scissorTest,Mt.viewport(rt),Mt.scissor(Dt),Mt.setScissorTest(Ct),K=-1;return}else if(Tt.__webglFramebuffer===void 0)ct.setupRenderTarget(A);else if(Tt.__hasExternalTextures)ct.rebindTextures(A,q.get(A.texture).__webglTexture,q.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ne=A.depthTexture;if(Tt.__boundDepthTexture!==ne){if(ne!==null&&q.has(ne)&&(A.width!==ne.image.width||A.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(A)}}let Nt=A.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(At=!0);let Wt=q.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Wt[F])?B=Wt[F][J]:B=Wt[F],X=!0):A.samples>0&&ct.useMultisampledRTT(A)===!1?B=q.get(A).__webglMultisampledFramebuffer:Array.isArray(Wt)?B=Wt[J]:B=Wt,rt.copy(A.viewport),Dt.copy(A.scissor),Ct=A.scissorTest}else rt.copy(it).multiplyScalar(_t).floor(),Dt.copy(yt).multiplyScalar(_t).floor(),Ct=Ht;if(J!==0&&(B=V),Mt.bindFramebuffer(O.FRAMEBUFFER,B)&&Mt.drawBuffers(A,B),Mt.viewport(rt),Mt.scissor(Dt),Mt.setScissorTest(Ct),X){let Tt=q.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,J)}else if(At){let Tt=F;for(let Nt=0;Nt<A.textures.length;Nt++){let Wt=q.get(A.textures[Nt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Nt,Wt.__webglTexture,J,Tt)}}else if(A!==null&&J!==0){let Tt=q.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tt.__webglTexture,J)}K=-1};function zp(A){let F=q.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=we.textureFormatReadable(A.format),F.__typeReadable=we.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,J,B,X,At,Ot,Tt=0){if(!(A&&A.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=q.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){Mt.bindFramebuffer(O.FRAMEBUFFER,Nt);try{let Wt=A.textures[Tt],ne=Wt.format,de=Wt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Tt);let zt=zp(Wt);if(zt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-B&&J>=0&&J<=A.height-X&&O.readPixels(F,J,B,X,xt.convert(ne),xt.convert(de),At)}finally{let Wt=lt!==null?q.get(lt).__webglFramebuffer:null;Mt.bindFramebuffer(O.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,F,J,B,X,At,Ot,Tt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=q.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(F>=0&&F<=A.width-B&&J>=0&&J<=A.height-X){Mt.bindFramebuffer(O.FRAMEBUFFER,Nt);let Wt=A.textures[Tt],ne=Wt.format,de=Wt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Tt);let zt=zp(Wt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,fe),O.bufferData(O.PIXEL_PACK_BUFFER,At.byteLength,O.STREAM_READ),O.readPixels(F,J,B,X,xt.convert(ne),xt.convert(de),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let je=lt!==null?q.get(lt).__webglFramebuffer:null;Mt.bindFramebuffer(O.FRAMEBUFFER,je);let ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await d0(O,ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,fe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,At),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(fe),O.deleteSync(ke),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,J=0){let B=Math.pow(2,-J),X=Math.floor(A.image.width*B),At=Math.floor(A.image.height*B),Ot=F!==null?F.x:0,Tt=F!==null?F.y:0;ct.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Ot,Tt,X,At),Mt.unbindTexture()},this.copyTextureToTexture=function(A,F,J=null,B=null,X=0,At=0){let Ot,Tt,Nt,Wt,ne,de,zt,fe,je,ke=A.isCompressedTexture?A.mipmaps[At]:A.image;if(J!==null)Ot=J.max.x-J.min.x,Tt=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,Wt=J.min.x,ne=J.min.y,de=J.isBox3?J.min.z:0;else{let _e=Math.pow(2,-X);Ot=Math.floor(ke.width*_e),Tt=Math.floor(ke.height*_e),A.isDataArrayTexture?Nt=ke.depth:A.isData3DTexture?Nt=Math.floor(ke.depth*_e):Nt=1,Wt=0,ne=0,de=0}B!==null?(zt=B.x,fe=B.y,je=B.z):(zt=0,fe=0,je=0);let Le=xt.convert(F.format),Mn=xt.convert(F.type),Bt;F.isData3DTexture?(ct.setTexture3D(F,0),Bt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ct.setTexture2DArray(F,0),Bt=O.TEXTURE_2D_ARRAY):(ct.setTexture2D(F,0),Bt=O.TEXTURE_2D),Mt.activeTexture(O.TEXTURE0),Mt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),Mt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Mt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let In=Mt.getParameter(O.UNPACK_ROW_LENGTH),be=Mt.getParameter(O.UNPACK_IMAGE_HEIGHT),Fs=Mt.getParameter(O.UNPACK_SKIP_PIXELS),bn=Mt.getParameter(O.UNPACK_SKIP_ROWS),Al=Mt.getParameter(O.UNPACK_SKIP_IMAGES);Mt.pixelStorei(O.UNPACK_ROW_LENGTH,ke.width),Mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ke.height),Mt.pixelStorei(O.UNPACK_SKIP_PIXELS,Wt),Mt.pixelStorei(O.UNPACK_SKIP_ROWS,ne),Mt.pixelStorei(O.UNPACK_SKIP_IMAGES,de);let ps=A.isDataArrayTexture||A.isData3DTexture,Os=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let _e=q.get(A),vn=q.get(F),ci=q.get(_e.__renderTarget),We=q.get(vn.__renderTarget);Mt.bindFramebuffer(O.READ_FRAMEBUFFER,ci.__webglFramebuffer),Mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let pn=0;pn<Nt;pn++)ps&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,q.get(A).__webglTexture,X,de+pn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,q.get(F).__webglTexture,At,je+pn)),O.blitFramebuffer(Wt,ne,Wt+Ot,ne+Tt,zt,fe,zt+Ot,fe+Tt,O.DEPTH_BUFFER_BIT,O.NEAREST);Mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||q.has(A)){let _e=q.get(A),vn=q.get(F);Mt.bindFramebuffer(O.READ_FRAMEBUFFER,D),Mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let ci=0;ci<Nt;ci++)ps?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.__webglTexture,X,de+ci):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,X),Os?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vn.__webglTexture,At,je+ci):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vn.__webglTexture,At),X!==0?O.blitFramebuffer(Wt,ne,Wt+Ot,ne+Tt,zt,fe,zt+Ot,fe+Tt,O.COLOR_BUFFER_BIT,O.NEAREST):Os?O.copyTexSubImage3D(Bt,At,zt,fe,je+ci,Wt,ne,Ot,Tt):O.copyTexSubImage2D(Bt,At,zt,fe,Wt,ne,Ot,Tt);Mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Os?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Bt,At,zt,fe,je,Ot,Tt,Nt,Le,Mn,ke.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Bt,At,zt,fe,je,Ot,Tt,Nt,Le,ke.data):O.texSubImage3D(Bt,At,zt,fe,je,Ot,Tt,Nt,Le,Mn,ke):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,At,zt,fe,Ot,Tt,Le,Mn,ke.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,At,zt,fe,ke.width,ke.height,Le,ke.data):O.texSubImage2D(O.TEXTURE_2D,At,zt,fe,Ot,Tt,Le,Mn,ke);Mt.pixelStorei(O.UNPACK_ROW_LENGTH,In),Mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,be),Mt.pixelStorei(O.UNPACK_SKIP_PIXELS,Fs),Mt.pixelStorei(O.UNPACK_SKIP_ROWS,bn),Mt.pixelStorei(O.UNPACK_SKIP_IMAGES,Al),At===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Bt),Mt.unbindTexture()},this.initRenderTarget=function(A){q.get(A).__webglFramebuffer===void 0&&ct.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ct.setTextureCube(A,0):A.isData3DTexture?ct.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ct.setTexture2DArray(A,0):ct.setTexture2D(A,0),Mt.unbindTexture()},this.resetState=function(){$=0,G=0,lt=null,Mt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}});function lf(i,t){if(t===Pd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===oa||t===Jo){let e=i.getIndex();if(e===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===oa)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var Q0=Ne(()=>{ln()});function tg(i){let t=new Map,e=new Map,n=i.clone();return eg(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function eg(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)eg(i.children[n],t.children[n],e)}var ng=Ne(()=>{});function wS(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function qe(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}function AS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new xn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),i.DefaultMaterial}function or(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Di(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function RS(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,u=t.length;l<u;l++){let d=t[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=t.length;l<u;l++){let d=t[l];if(n){let f=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):i.attributes.position;a.push(f)}if(s){let f=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function CS(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function PS(i){let t,e=i.extensions&&i.extensions[he.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+uf(e.attributes):t=i.indices+":"+uf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+uf(i.targets[n]);return t}function uf(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Ff(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function IS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function NS(i,t,e){let n=t.attributes,s=new Yn;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let u=Ff(ua[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let f=e.json.accessors[d.POSITION],h=f.min,p=f.max;if(h!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(h[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(h[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(h[2]),Math.abs(p[2]))),f.normalized){let x=Ff(ua[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Bn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function ag(i,t,e){let n=t.attributes,s=[];function r(a,o){return e.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Uf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(t.indices!==void 0&&!i.index){let a=e.getDependency("accessor",t.indices).then(function(o){i.setIndex(o)});s.push(a)}return re.workingColorSpace!==Nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${re.workingColorSpace}" not supported.`),Di(i,t),NS(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?RS(i,t.targets,e):i})}var Ah,he,df,ff,pf,mf,gf,xf,_f,vf,yf,Mf,bf,Sf,wf,Tf,Ef,Af,Rf,Rh,Cf,og,nl,ig,Pf,If,Lf,Nf,Ch,TS,Df,oi,ua,sg,rg,cf,Uf,Rs,ES,hf,LS,Of,lg=Ne(()=>{ln();Q0();ng();Ah=class extends Ri{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new mf(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new Ef(e)}),this.register(function(e){return new Af(e)}),this.register(function(e){return new Rf(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new bf(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new _f(e)}),this.register(function(e){return new Tf(e)}),this.register(function(e){return new wf(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new Rh(e,he.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Rh(e,he.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Cf(e)})}load(t,e,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=es.extractUrlBase(t);a=es.resolveURL(l,this.path)}else a=es.extractUrlBase(t);this.manager.itemStart(t);let o=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new ta(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,a,function(u){e(u),r.manager.itemEnd(t)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,a={},o={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===og){try{a[he.KHR_BINARY_GLTF]=new Pf(t)}catch(d){s&&s(d);return}r=JSON.parse(a[he.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Of(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case he.KHR_MATERIALS_UNLIT:a[d]=new ff;break;case he.KHR_DRACO_MESH_COMPRESSION:a[d]=new If(r,this.dracoLoader);break;case he.KHR_TEXTURE_TRANSFORM:a[d]=new Lf;break;case he.KHR_MESH_QUANTIZATION:a[d]=new Nf;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};he={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},df=class{constructor(t){this.parser=t,this.name=he.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,u=new ut(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Nn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ci(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new tr(u),l.distance=d;break;case"spot":l=new Io(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Di(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}},ff=class{constructor(){this.name=he.KHR_MATERIALS_UNLIT}getMaterialType(){return Fe}extendParams(t,e,n){let s=[];t.color=new ut(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Nn),t.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Re))}return Promise.all(s)}},pf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=qe(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},mf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return qe(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let n=qe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new at(r,r)}return Promise.all(s)}},gf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return qe(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let n=qe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},xf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_DISPERSION}getMaterialType(t){return qe(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let n=qe(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},_f=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return qe(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let n=qe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},vf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_SHEEN}getMaterialType(t){return qe(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let n=qe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new ut(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],Nn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Re)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},yf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return qe(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let n=qe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Mf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_VOLUME}getMaterialType(t){return qe(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let n=qe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new ut().setRGB(r[0],r[1],r[2],Nn),Promise.all(s)}},bf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_IOR}getMaterialType(t){return qe(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let n=qe(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},Sf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_SPECULAR}getMaterialType(t){return qe(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let n=qe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new ut().setRGB(r[0],r[1],r[2],Nn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Re)),Promise.all(s)}},wf=class{constructor(t){this.parser=t,this.name=he.EXT_MATERIALS_BUMP}getMaterialType(t){return qe(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let n=qe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},Tf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return qe(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let n=qe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ef=class{constructor(t){this.parser=t,this.name=he.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},Af=class{constructor(t){this.parser=t,this.name=he.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}},Rf=class{constructor(t){this.parser=t,this.name=he.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}},Rh=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,f,s.mode,s.filter).then(function(h){return h.buffer}):a.ready.then(function(){let h=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(h),u,d,f,s.mode,s.filter),h})})}else return null}},Cf=class{constructor(t){this.name=he.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==oi.TRIANGLES&&l.mode!==oi.TRIANGLE_STRIP&&l.mode!==oi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],f=l[0].count,h=[];for(let p of d){let x=new Jt,m=new L,g=new gn,_=new L(1,1,1),M=new pi(p.geometry,p.material,f);for(let E=0;E<f;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,E),c.SCALE&&_.fromBufferAttribute(c.SCALE,E),M.setMatrixAt(E,x.compose(m,g,_));let y=null;for(let E in c)if(E==="_COLOR_0"){let T=c[E];M.instanceColor=new Dn(T.array,T.itemSize,T.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(y===null){let v=M.geometry;y=new Ue,y.name=v.name;for(let w in v.attributes)y.setAttribute(w,v.attributes[w]);for(let w in v.morphAttributes)y.morphAttributes[w]=v.morphAttributes[w];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(let w of v.groups)y.addGroup(w.start,w.count,w.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),M.geometry=y}let T=c[E];y.setAttribute(E,new Dn(T.array,T.itemSize,T.normalized))}Ce.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),h.push(M)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}},og="glTF",nl=12,ig={JSON:1313821514,BIN:5130562},Pf=class{constructor(t){this.name=he.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,nl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==og)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-nl,r=new DataView(t,nl),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===ig.JSON){let l=new Uint8Array(t,nl+a,o);this.content=n.decode(l)}else if(c===ig.BIN){let l=nl+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},If=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=he.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let d=Uf[u]||u.toLowerCase();o[d]=a[u]}for(let u in t.attributes){let d=Uf[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[t.attributes[u]],h=ua[f.componentType];l[d]=h.name,c[d]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){s.decodeDracoFile(u,function(h){for(let p in h.attributes){let x=h.attributes[p],m=c[p];m!==void 0&&(x.normalized=m)}d(h)},o,l,Nn,f)})})}},Lf=class{constructor(){this.name=he.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Nf=class{constructor(){this.name=he.KHR_MESH_QUANTIZATION}},Ch=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let a=0;a!==s;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-e,d=(n-e)/u,f=d*d,h=f*d,p=t*l,x=p-l,m=-2*h+3*f,g=h-f,_=1-m,M=g-f+d;for(let y=0;y!==o;y++){let E=a[x+y+o],T=a[x+y+c]*u,v=a[p+y+o],w=a[p+y]*u;r[y]=_*E+M*T+m*v+g*w}return r}},TS=new gn,Df=class extends Ch{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return TS.fromArray(r).normalize().toArray(r),r}},oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ua={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sg={9728:Ye,9729:ze,9984:Oc,9985:ra,9986:sr,9987:kn},rg={33071:si,33648:Br,10497:wi},cf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ES={CUBICSPLINE:void 0,LINEAR:Xs,STEP:Ws},hf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};LS=new Jt,Of=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new wS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Co(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Lo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ta(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return or(r,o,s),Di(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let a=e[s].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[he.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(es.resolveURL(e.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=cf[s.type],o=ua[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Qe(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=cf[s.type],l=ua[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,f=s.byteOffset||0,h=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(h&&h!==d){let g=Math.floor(f/h),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,M=e.cache.get(_);M||(x=new l(o,g*h,s.count*h/u),M=new qr(x,h/u),e.cache.add(_,M)),m=new Yr(M,c,f%h/u,p)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),m=new Qe(x,c,p);if(s.sparse!==void 0){let g=cf.SCALAR,_=ua[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new _(a[1],M,s.sparse.count*g),T=new l(a[2],y,s.sparse.count*c);o!==null&&(m=new Qe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,w=E.length;v<w;v++){let I=E[v];if(m.setX(I,T[v*c]),c>=2&&m.setY(I,T[v*c+1]),c>=3&&m.setZ(I,T[v*c+2]),c>=4&&m.setW(I,T[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){let s=this,r=this.json,a=r.textures[t],o=r.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=sg[f.magFilter]||ze,u.minFilter=sg[f.minFilter]||kn,u.wrapS=rg[f.wrapS]||wi,u.wrapT=rg[f.wrapT]||wi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ye&&u.minFilter!==ze,s.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let a=s.images[t],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(h,p){e.parse(f,h,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let h=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(h,p){let x=h;e.isImageBitmapLoader===!0&&(x=function(m){let g=new $e(m);g.needsUpdate=!0,h(g)}),e.load(es.resolveURL(f,r.path),x,void 0,p)})})}let d=u.then(function(f){return l===!0&&o.revokeObjectURL(c),Di(f,a),f.userData.mimeType=a.mimeType||IS(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[t]=d,d}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[he.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[he.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[he.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ss,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Kr,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return xn}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],a,o={},c=r.extensions||{},l=[];if(c[he.KHR_MATERIALS_UNLIT]){let d=s[he.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,e))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new ut(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Nn),o.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",d.baseColorTexture,Re)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=En);let u=r.alphaMode||hf.OPAQUE;if(u===hf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===hf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Fe&&(l.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new at(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Fe&&(l.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Fe){let d=r.emissiveFactor;o.emissive=new ut().setRGB(d[0],d[1],d[2],Nn)}return r.emissiveTexture!==void 0&&a!==Fe&&l.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,Re)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Di(d,r),e.associations.set(d,{materials:t}),r.extensions&&or(s,d,r),d})}createUniqueName(t){let e=De.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[he.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return ag(c,o,e)})}let a=[];for(let o=0,c=t.length;o<c;o++){let l=t[o],u=PS(l),d=s[u];if(d)a.push(d.promise);else{let f;l.extensions&&l.extensions[he.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=ag(new Ue,l,e),l.mode===oi.TRIANGLE_STRIP?f=f.then(h=>lf(h,Jo)):l.mode===oi.TRIANGLE_FAN&&(f=f.then(h=>lf(h,oa))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?AS(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let h=0,p=u.length;h<p;h++){let x=u[h],m=a[h],g,_=l[h];if(m.mode===oi.TRIANGLES||m.mode===oi.TRIANGLE_STRIP||m.mode===oi.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&y?new no(x,_):new Gt(x,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===oi.LINES)g=new so(x,_);else if(m.mode===oi.LINE_STRIP)g=new $s(x,_);else if(m.mode===oi.LINE_LOOP)g=new ro(x,_);else if(m.mode===oi.POINTS)g=new Ks(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&CS(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),Di(g,r),m.extensions&&or(s,g,m),e.assignFinalMaterial(g),d.push(g)}for(let h=0,p=d.length;h<p;h++)e.associations.set(d[h],{meshes:t,primitives:h});if(d.length===1)return r.extensions&&or(s,d[0],r),d[0];let f=new Te;r.extensions&&or(s,f,r),e.associations.set(f,{meshes:t});for(let h=0,p=d.length;h<p;h++)f.add(d[h]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new nn(Pe.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new mi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Di(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){o.push(d);let f=new Jt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new io(o,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,a=[],o=[],c=[],l=[],u=[];for(let d=0,f=s.channels.length;d<f;d++){let h=s.channels[d],p=s.samplers[h.sampler],x=h.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let f=d[0],h=d[1],p=d[2],x=d[3],m=d[4],g=[];for(let M=0,y=f.length;M<y;M++){let E=f[M],T=h[M],v=p[M],w=x[M],I=m[M];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let C=n._createAnimationTracks(E,T,v,w,I);if(C)for(let P=0;P<C.length;P++)g.push(C[P])}let _=new Ro(r,void 0,g);return Di(_,s),_})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],d=l[1],f=l[2];f!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(f,LS)});for(let h=0,p=d.length;h<p;h++)u.add(d[h]);if(u.userData.pivot!==void 0&&d.length>0){let h=u.userData.pivot,p=d[0];u.pivot=new L().fromArray(h),u.position.x-=h[0],u.position.y-=h[1],u.position.z-=h[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new $r:l.length>1?u=new Te:l.length===1?u=l[0]:u=new Ce,u!==l[0])for(let d=0,f=l.length;d<f;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Di(u,r),r.extensions&&or(n,u,r),r.matrix!==void 0){let d=new Jt;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new Te;n.name&&(r.name=s.createUniqueName(n.name)),Di(r,n),n.extensions&&or(e,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,d=c.length;u<d;u++){let f=c[u];f.parent!==null?r.add(tg(f)):r.add(f)}let l=u=>{let d=new Map;for(let[f,h]of s.associations)(f instanceof Tn||f instanceof $e)&&d.set(f,h);return u.traverse(f=>{let h=s.associations.get(f);h!=null&&d.set(f,h)}),d};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let a=[],o=t.name?t.name:t.uuid,c=[];function l(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}Rs[r.path]===Rs.weights?(l(t),t.isGroup&&t.children.forEach(l)):c.push(o);let u;switch(Rs[r.path]){case Rs.weights:u=Zi;break;case Rs.rotation:u=Qi;break;case Rs.translation:case Rs.scale:u=ws;break;default:n.itemSize===1?u=Zi:u=ws;break}let d=s.interpolation!==void 0?ES[s.interpolation]:Xs,f=this._getArrayFromAccessor(n);for(let h=0,p=c.length;h<p;h++){let x=new u(c[h]+"."+Rs[r.path],e.array,f,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Ff(e.constructor),s=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Qi?Df:Ch;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var da,kf=Ne(()=>{da={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Zn,DS,zf,US,Cs,fa=Ne(()=>{ln();Zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},DS=new mi(-1,1,1,-1,0,1),zf=class extends Ue{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}},US=new zf,Cs=class{constructor(t){this._mesh=new Gt(US,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,DS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var Ph,cg=Ne(()=>{ln();fa();Ph=class extends Zn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ss.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Cs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var il,Ih,hg=Ne(()=>{fa();il=class extends Zn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ih=class extends Zn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var Lh,ug=Ne(()=>{ln();kf();cg();hg();Lh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new at);this._width=n.width,this._height=n.height,e=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ph(da),this.copyPass.material.blending=ns,this.timer=new No}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}il!==void 0&&(a instanceof il?n=!0:a instanceof Ih&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Nh,dg=Ne(()=>{ln();fa();Nh=class extends Zn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}});var fg,pg=Ne(()=>{ln();fg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var pa,mg=Ne(()=>{ln();fa();kf();pg();pa=class i extends Zn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(r,a,{type:rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ke(r,a,{type:rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Ke(r,a,{type:rn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=fg;this.highPassUniforms=ss.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new at(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ss.clone(da.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:da.vertexShader,fragmentShader:da.fragmentShader,premultipliedAlpha:!0,blending:On,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ut,this._oldClearAlpha=1,this._basic=new Fe,this._fsQuad=new Cs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new at(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],c=a+1<t?e[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new He({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new He({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};pa.BlurDirectionX=new at(1,0);pa.BlurDirectionY=new at(0,1)});var sl,gg=Ne(()=>{sl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Dh,xg=Ne(()=>{ln();fa();gg();Dh=class extends Zn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ss.clone(sl.uniforms),this.material=new Qr({name:sl.name,uniforms:this.uniforms,vertexShader:sl.vertexShader,fragmentShader:sl.fragmentShader}),this._fsQuad=new Cs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ko?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===nr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Go&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function ma(i){return new Eo({color:0,emissive:16777215,emissiveIntensity:i})}var Uh,_g=Ne(()=>{ln();Uh=class extends Ki{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new $n;t.deleteAttribute("uv");let e=new xn({side:yn}),n=new xn,s=new tr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Gt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new pi(t,n,6),o=new Ce;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Gt(t,ma(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Gt(t,ma(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Gt(t,ma(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new Gt(t,ma(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new Gt(t,ma(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let h=new Gt(t,ma(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});async function xa(i,t){let e=await fetch(i,{cache:"no-cache"});if(!e.ok)throw new Error(`Could not load ${i} (${e.status})`);if(!e.body||!t)return new Uint8Array(await e.arrayBuffer());let n=e.body.getReader(),s=[],r=0;for(;;){let{done:c,value:l}=await n.read();if(c)break;s.push(l),r+=l.length,t(l.length)}let a=new Uint8Array(r),o=0;for(let c of s)a.set(c,o),o+=c.length;return a}function OS(i){let t=JSON.parse(new TextDecoder().decode(i)),e=t.buffers[0].uri,n=atob(e.slice(e.indexOf(",")+1)),s=new Uint8Array(n.length);for(let f=0;f<n.length;f++)s[f]=n.charCodeAt(f);delete t.buffers[0].uri;let r=new TextEncoder().encode(JSON.stringify(t)),a=(4-r.length%4)%4,o=(4-s.length%4)%4,c=20+r.length+a+8+s.length+o,l=new Uint8Array(c),u=new DataView(l.buffer);u.setUint32(0,1179937895,!0),u.setUint32(4,2,!0),u.setUint32(8,c,!0),u.setUint32(12,r.length+a,!0),u.setUint32(16,1313821514,!0),l.set(r,20),l.fill(32,20+r.length,20+r.length+a);let d=20+r.length+a;return u.setUint32(d,s.length+o,!0),u.setUint32(d+4,5130562,!0),l.set(s,d+8),l.buffer}async function kh(i,t){let e=await xa(i,t),n=i.endsWith(".json")?OS(e):e.buffer;return new Promise((s,r)=>FS.parse(n,"",s,r))}async function kS(i,t){let e=new Blob([i],{type:t});return createImageBitmap(e,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"})}async function zh(i,t,{srgb:e=!0,mips:n=!0}={}){let s=await xa(i,t),r=await kS(s,i.endsWith(".png")?"image/png":"image/webp"),a=new $e(r);return a.flipY=!1,a.colorSpace=e?Re:jn,a.generateMipmaps=n,a.minFilter=n?kn:ze,a.magFilter=ze,a.anisotropy=8,a.needsUpdate=!0,a.userData.bitmap=r,a}function yg(i,{samples:t=4}={}){let e=new wh({canvas:i,antialias:!1,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.outputColorSpace=Re,e.toneMapping=nr,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Lc;let n=new Ki,s=new mi(-1,1,1,-1,.1,120),a=new ca(e).fromScene(new Uh,.04).texture,o=new at;e.getDrawingBufferSize(o);let c=new Ke(o.x,o.y,{type:rn,samples:t}),l=new Lh(e,c);l.addPass(new Nh(n,s));let u=new pa(new at(o.x,o.y),.16,.5,1.3);return l.addPass(u),l.addPass(new Dh),{renderer:e,scene:n,camera:s,composer:l,bloom:u,envTex:a}}function Mg(i,t,e,n,s,r={top:96,bottom:56,side:24}){let{W:a,D:o,H:c}=t,l=Oh,u=new L().crossVectors(vg,l).normalize(),d=1e9,f=-1e9,h=1e9,p=-1e9;for(let w of[-rl,a])for(let I of[-.32,c])for(let C of[-rl,o]){Hf.set(w,I,C);let P=Hf.dot(l),k=Hf.dot(u);d=Math.min(d,P),f=Math.max(f,P),h=Math.min(h,k),p=Math.max(p,k)}let x=e-r.side*2,m=n-r.top-r.bottom,g=Math.min(x/(f-d),m/(p-h)),_=r.minPPM||78,M=(d+f)/2,y=(h+p)/2,E=!1;if(g<_&&s){g=_,E=!0;let w=s.dot(l),I=s.dot(u),C=x/2/g,P=m/2/g;C*2<f-d&&(M=Pe.clamp(w,d+C,f-C)),P*2<p-h&&(y=Pe.clamp(I,h+P,p-P))}let T=(r.top-r.bottom)/2/g;y+=T;let v=l.clone().multiplyScalar(M).addScaledVector(u,y);return i.left=-e/2/g,i.right=e/2/g,i.top=n/2/g,i.bottom=-n/2/g,i.position.copy(v).addScaledVector(vg,40),i.up.set(0,1,0),i.lookAt(v),i.updateProjectionMatrix(),{ppm:g,zoomed:E}}function bg(i=128){let t=new Uint8Array(i*i*4),e=16,n=[];for(let a=0;a<e*e;a++)n.push(Math.random());let s=(a,o)=>n[(o%e+e)%e*e+(a%e+e)%e];for(let a=0;a<i;a++)for(let o=0;o<i;o++){let c=0,l=.5,u=0;for(let f=0;f<3;f++){let h=e*(1<<f)/i,p=o*h,x=a*h,m=Math.floor(p),g=Math.floor(x),_=p-m,M=x-g,y=_*_*(3-2*_),E=M*M*(3-2*M),T=s(m,g),v=s(m+1,g),w=s(m,g+1),I=s(m+1,g+1);c+=l*((T*(1-y)+v*y)*(1-E)+(w*(1-y)+I*y)*E),u+=l,l*=.5}c=c/u;let d=(a*i+o)*4;t[d]=t[d+1]=t[d+2]=Math.round(c*255),t[d+3]=255}let r=new Ei(t,i,i);return r.wrapS=r.wrapT=wi,r.magFilter=ze,r.minFilter=kn,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Sg({floorTex:i,lightTex:t,dirtTex:e,grainTex:n,sFloor:s,sLight:r,W:a,D:o}){return new He({uniforms:{tFloor:{value:i},tLight:{value:t},tDirt:{value:e},tGrain:{value:n},sFloor:{value:s},sLight:{value:r},room:{value:new at(a,o)},dustCol:{value:new ut(.56,.53,.49)},glow:{value:0}},vertexShader:`
      varying vec2 vXZ;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vXZ = wp.xz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform sampler2D tFloor, tLight, tDirt, tGrain;
      uniform float sFloor, sLight, glow;
      uniform vec2 room;
      uniform vec3 dustCol;
      varying vec2 vXZ;
      void main() {
        vec2 uv = vXZ / room;
        vec3 base = texture2D(tFloor, uv).rgb * sFloor;
        vec3 light = texture2D(tLight, uv).rgb * sLight;
        float d = texture2D(tDirt, uv).r;
        float g1 = texture2D(tGrain, vXZ * 2.3).r;
        float g2 = texture2D(tGrain, vXZ * 9.0 + 0.37).r;
        float g3 = texture2D(tGrain, vXZ * 31.0 + 0.71).r;
        float grain = g1 * 0.45 + g2 * 0.35 + g3 * 0.2;
        float dust = smoothstep(0.03, 0.85, d * (0.55 + grain * 0.8));
        // fluffy light specks and darker crumbs, only where it is dusty
        float speck = step(0.78, g3) * smoothstep(0.1, 0.4, d);
        float crumb = step(g3, 0.16) * smoothstep(0.2, 0.6, d);
        vec3 dcol = dustCol * (0.75 + 0.5 * g2) * light;
        vec3 col = mix(base, dcol, clamp(dust * 0.74, 0.0, 0.8));
        col = mix(col, dustCol * 1.35 * light, speck * 0.45);
        col *= 1.0 - crumb * 0.35;
        col += glow * light * 0.12;
        gl_FragColor = vec4(col, 1.0);
      }`})}function wg(i,t){return new He({uniforms:{col:{value:new ut(...i)},time:{value:0},rain:{value:t?1:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`
      uniform vec3 col; uniform float time, rain; varying vec2 vUv;
      float h(float n){ return fract(sin(n) * 43758.5453); }
      void main(){
        vec3 c = col * mix(0.75, 1.25, vUv.y);
        // hint of a hedge/garden at the bottom
        float hedge = smoothstep(0.32, 0.28, vUv.y + 0.03 * sin(vUv.x * 23.0) + 0.02 * sin(vUv.x * 61.0));
        c = mix(c, col * vec3(0.55, 0.75, 0.5) * 0.7, hedge * 0.8);
        if (rain > 0.5) {
          float lane = floor(vUv.x * 70.0);
          float sp = 1.2 + h(lane) * 1.5;
          float y = fract(vUv.y * 1.5 + time * sp + h(lane * 7.1));
          float streak = smoothstep(0.0, 0.02, y) * smoothstep(0.14, 0.0, y) * step(0.55, h(lane * 3.3));
          c += vec3(0.25, 0.3, 0.4) * streak * 0.6;
          // drops on the glass
          vec2 g = vUv * vec2(18.0, 14.0);
          vec2 id = floor(g); vec2 f = fract(g) - 0.5;
          float drop = smoothstep(0.12, 0.05, length(f - vec2(h(id.x + id.y * 7.0) - 0.5, h(id.y + 3.1) - 0.5) * 0.6));
          c += vec3(0.3, 0.35, 0.45) * drop * step(0.6, h(id.x * 1.7 + id.y));
        }
        gl_FragColor = vec4(c, 1.0);
      }`})}function Tg(i,t,e,n){let s=new L(...t).normalize(),{pos:r,w:a,h:o}=i,c=i.sill||0,l=.04,u;i.wall==="north"?u=[[r-a/2+l,c+l,0],[r+a/2-l,c+l,0],[r+a/2-l,c+o-l,0],[r-a/2+l,c+o-l,0]]:u=[[0,c+l,r-a/2+l],[0,c+l,r+a/2-l],[0,c+o-l,r+a/2-l],[0,c+o-l,r-a/2+l]];let d=u.map(_=>new L(..._)),f=d.map(_=>_.clone().addScaledVector(s,_.y/-s.y)),h=[],p=[];for(let _=0;_<4;_++){let M=d[_],y=d[(_+1)%4],E=f[(_+1)%4],T=f[_];for(let[v,w]of[[M,0],[y,0],[E,1],[M,0],[E,1],[T,1]])h.push(v.x,v.y,v.z),p.push(w)}let x=new Ue;x.setAttribute("position",new ae(h,3)),x.setAttribute("aT",new ae(p,1));let m=new He({uniforms:{col:{value:new ut(1,.82,.6)},k:{value:.03},room:{value:new at(e,n)}},vertexShader:"attribute float aT; varying float vT; varying vec3 vW; void main(){ vT = aT; vec4 wp = modelMatrix*vec4(position,1.); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }",fragmentShader:`uniform vec3 col; uniform float k; uniform vec2 room; varying float vT; varying vec3 vW;
      void main(){
        float inside = step(0.0, vW.x) * step(vW.x, room.x) * step(0.0, vW.z) * step(vW.z, room.y);
        float a = k * (1.0 - vT * 0.65) * smoothstep(0.0, 0.08, vT + 0.02) * inside;
        gl_FragColor = vec4(col * a, 1.0);
      }`,transparent:!0,depthWrite:!1,blending:On,side:En}),g=new Gt(x,m);return g.renderOrder=5,g.userData={top:d,d:s,bot:f},g}function Bh(i=64,t=0){let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d"),s=n.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(Math.max(.01,t),"rgba(255,255,255,0.9)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,i,i),new Un(e)}function al(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return n.addColorStop(0,"rgba(0,0,0,0.85)"),n.addColorStop(.55,"rgba(0,0,0,0.5)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new Un(t)}function Eg(){return new He({uniforms:{time:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
      uniform float time; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){
        vec2 p = vUv;
        float t = time * 1.6;
        float f = n(vec2(p.x * 6.0, p.y * 4.0 - t * 2.2)) * 0.6 + n(vec2(p.x * 12.0, p.y * 9.0 - t * 3.5)) * 0.4;
        float shape = (1.0 - abs(p.x - 0.5) * 2.2) - p.y * 1.15 + f * 0.75 - 0.15;
        float a = smoothstep(0.0, 0.35, shape);
        vec3 c = mix(vec3(1.0, 0.25, 0.03), vec3(1.0, 0.75, 0.3), smoothstep(0.2, 0.9, shape));
        gl_FragColor = vec4(c * a * 2.4, 1.0);
      }`,transparent:!0,depthWrite:!1,blending:On})}function Ag(i,t){i.onBeforeCompile=e=>{e.uniforms.uLocal=t,e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform vec3 uLocal;
void main() {`).replace("vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;","vec3 outgoingLight = (totalDiffuse + totalSpecular) * uLocal + totalEmissiveRadiance;")},i.customProgramCacheKey=()=>"localLit",i.needsUpdate=!0}var rl,Bf,ga,vg,Oh,Gf,FS,Hf,Fh,ol=Ne(()=>{ln();lg();ug();dg();mg();xg();_g();rl=.15,Bf=Pe.degToRad(40),ga=Pe.degToRad(45),vg=new L(Math.cos(Bf)*Math.sin(ga),Math.sin(Bf),Math.cos(Bf)*Math.cos(ga)),Oh=new L(Math.cos(ga),0,-Math.sin(ga)),Gf=new L(-Math.sin(ga),0,-Math.cos(ga)),FS=new Ah;Hf=new L;Fh=class{constructor(t,e,n,s){let r=document.createElement("canvas");r.width=t.width,r.height=t.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(t,0,0);let o=a.getImageData(0,0,r.width,r.height).data;this.w=r.width,this.h=r.height,this.W=n,this.D=s,this.lin=new Float32Array(this.w*this.h*3);let c=new Float32Array(256);for(let l=0;l<256;l++){let u=l/255;c[l]=u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)}for(let l=0;l<this.w*this.h;l++)this.lin[l*3]=c[o[l*4]]*e,this.lin[l*3+1]=c[o[l*4+1]]*e,this.lin[l*3+2]=c[o[l*4+2]]*e}sample(t,e,n){let s=Pe.clamp(t/this.W,0,.9999)*(this.w-1),r=Pe.clamp(e/this.D,0,.9999)*(this.h-1),a=Math.floor(s),o=Math.floor(r),c=s-a,l=r-o,u=(o*this.w+a)*3,d=u+3,f=u+this.w*3,h=f+3,p=this.lin;for(let x=0;x<3;x++){let m=p[u+x]*(1-c)+p[d+x]*c,g=p[f+x]*(1-c)+p[h+x]*c;n[x]=m*(1-l)+g*l}return n}average(t,e,n,s){let r=[0,0,0];s[0]=s[1]=s[2]=0;let a=[[0,0],[n,0],[-n,0],[0,n],[0,-n]];for(let[o,c]of a)this.sample(t+o,e+c,r),s[0]+=r[0],s[1]+=r[1],s[2]+=r[2];return s[0]/=5,s[1]/=5,s[2]/=5,s}}});function Rg(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function zS(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0}function lr(i,t,e,n,s,r){return i.setValueAtTime(0,t),i.linearRampToValueAtTime(n,t+e),s>0&&i.setValueAtTime(n,t+e+s),i.setTargetAtTime(0,t+e+s,r),t+e+s+r*7}function cn(...i){for(let t=0;t<i.length-1;t++)i[t].connect(i[t+1]);return i[i.length-1]}function BS(i){let t=/^([A-G][b#]?)(.*)$/.exec(i)||["","C",""],e=Ng[t[1]]||0,n=Cg[t[2]]||Cg[""];return{name:i,root:e,iv:n,pcs:n.map(s=>(e+s)%12)}}function Vf(i,t){let e=i.iv.length>=4?i.iv.filter(s=>s!==0):i.iv,n=t-6;return e.map(s=>n+(((i.root+s)%12-n)%12+12)%12).sort((s,r)=>s-r)}function Lg(i,t,e){let n=i.sampleRate,s=Math.floor(n*e),r=Math.floor(n*.08),a=new Float32Array(s+r),o=0,c=0,l=0,u=0,d=0;for(let m=0;m<a.length;m++){let g=Math.random()*2-1;t==="brown"?(u=(u+.02*g)/1.02,a[m]=u):(o=.99765*o+g*.099046,c=.963*c+g*.2965164,l=.57*l+g*1.0526913,a[m]=o+c+l+g*.1848),d+=a[m]}d/=a.length;let f=i.createBuffer(1,s,n),h=f.getChannelData(0),p=0;for(let m=0;m<s;m++){let g=a[m]-d;if(m<r){let _=m/r;g=g*Math.sqrt(_)+(a[s+m]-d)*Math.sqrt(1-_)}h[m]=g,p+=g*g}let x=.3/Math.sqrt(p/s||1);for(let m=0;m<s;m++)h[m]*=x;return f}function $S(i){let t=i.sampleRate,e=1.5,n=Math.floor(t*e),s=Math.floor(t*.012),r=i.createBuffer(2,n,t);for(let a=0;a<2;a++){let o=r.getChannelData(a),c=0,l=0;for(let d=s;d<n;d++){let f=(d-s)/t,h=.5-.38*Math.min(1,f/.8);c+=(Math.random()*2-1-c)*h;let p=Math.min(1,f/.008),x=Math.min(1,(n-d)/(t*.1));o[d]=c*Math.exp(-f*6.2)*p*x}for(let[d,f]of[[.009,.5],[.017,.38],[.026,.3],[.037,.22]]){let h=s+Math.floor((d+a*.0031)*t);h<n&&(o[h]+=f*.25)}for(let d=0;d<n;d++)l+=o[d]*o[d];let u=1/Math.sqrt(l||1);for(let d=0;d<n;d++)o[d]*=u}return r}function KS(){let t=new Float32Array(2049);for(let e=0;e<2049;e++){let n=e/2048*2-1,s=Math.abs(n),r=s<.6?s:.6+.35*Math.tanh((s-.6)/.35);t[e]=n<0?-r:r}return t}var _a,Ui,rs,ue,va,Ng,Cg,Pg,HS,Gh,Ig,GS,VS,WS,XS,qS,YS,Hh,JS,Vh,ya,Dg=Ne(()=>{_a=i=>440*Math.pow(2,(i-69)/12),Ui=(i,t,e)=>i<t?t:i>e?e:i,rs=(i,t)=>typeof i=="number"&&isFinite(i)?i:t,ue=(i,t)=>i+Math.random()*(t-i),va=i=>i*i;Ng={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11},Cg={"":[0,4,7],m:[0,3,7],maj7:[0,4,7,11],maj9:[0,4,7,11,14],m7:[0,3,7,10],m9:[0,3,7,10,14],m6:[0,3,7,9],7:[0,4,7,10],9:[0,4,7,10,14],13:[0,4,10,14,21],"9sus":[0,5,7,10,14],add9:[0,4,7,14],6:[0,4,7,9],69:[0,4,7,9,14],dim7:[0,3,6,9]};Pg=i=>38+((i-38)%12+12)%12,HS=[0,2,4,7,9],Gh={menu:{bpm:82,key:"F",sw8:0,sw16:.12,center:64,strum:.024,epLP:2600,epBright:.8,level:1,prog:["Fmaj9","Fmaj9","Am7","Am7","Bbmaj9","Bbmaj9","C9sus","C9sus","Dm9","Dm9","Am7","Am7","Bbmaj9","Gm9","C9sus","C9sus"],compA:[[0,15,.6]],compB:[[0,9,.56],[10,6,.36]],bass:[[0,"R",10,.66],[10,"5",6,.4]],pad:.55,kick:[[0,.3]],snare:[[8,.28]],snareKind:"brush",shaker:[0,0,.2,0,0,0,.12,0,0,0,.2,0,0,0,.12,0],drumsIn:4,fill:!1,mel:{inst:"kal",bars:[4,5,6,7,12,13,14,15],lo:67,hi:81,vel:.5,len:1.5,rhythms:[[[0,4],[6,2],[8,6]],[[0,6],[8,4],[12,4]],[[2,2],[4,4],[10,6]],[[0,8],[12,4]]],cadence:[[0,4],[4,12]]},arp:"kal"},morning:{bpm:98,key:"D",sw8:0,sw16:.08,center:67,strum:.012,epLP:3400,epBright:1,level:.95,prog:["Dadd9","A6","Bm7","Gmaj9","Dadd9","F#m7","Gmaj9","A9sus","Gmaj9","A6","F#m7","Bm7","Em9","A9sus","D69","D69"],compA:[[0,5,.58],[6,2,.4],[10,2,.38],[12,4,.48]],compB:[[0,3,.56],[3,3,.38],[8,3,.52],[11,2,.36],[14,2,.38]],bass:[[0,"R",3,.78],[6,"8",2,.48],[8,"5",3,.66],[11,"R",2,.44],[14,"A",2,.52]],pad:0,kick:[[0,.7],[8,.55],[10,.28]],snare:[[4,.5],[12,.5]],snareKind:"snap",shaker:[.2,0,.38,0,.2,0,.38,0,.2,0,.38,0,.2,0,.38,.14],drumsIn:1,fill:!0,mel:{inst:"mar",bars:[2,3,6,7,8,9,10,11,14,15],lo:69,hi:83,vel:.55,len:.9,rhythms:[[[0,2],[2,2],[4,2],[8,4],[12,2],[14,2]],[[0,3],[3,3],[6,2],[8,6]],[[0,2],[4,2],[6,2],[10,2],[12,4]],[[2,2],[4,4],[8,2],[10,2],[12,4]]],cadence:[[0,2],[2,2],[4,8]]},arp:"mar"},midday:{bpm:92,key:"F",sw8:.62,sw16:0,center:65,strum:.01,epLP:3200,epBright:.95,level:.95,prog:["Fmaj7","D9","Gm7","C9","Am7","D9","Gm9","C13","Bbmaj7","Bdim7","Am7","D9","Gm9","C13","Fmaj7","Gm7 C9"],compA:[[0,3,.56],[6,3,.46]],compB:[[0,2,.54],[6,2,.44],[10,2,.34],[14,2,.4]],bass:[[0,"R",4,.72],[4,"W1",4,.58],[8,"W2",4,.64],[12,"A",4,.58]],pad:0,kick:[[0,.5],[8,.36]],snare:[[4,.45],[12,.45]],snareKind:"rim",shaker:[.3,0,0,0,.2,0,.17,0,.3,0,0,0,.2,0,.17,0],drumsIn:1,fill:!0,mel:{inst:"mar",bars:[4,5,6,7,12,13,14,15],lo:69,hi:82,vel:.55,len:.45,rhythms:[[[0,2],[2,2],[6,2],[10,2],[12,4]],[[2,2],[4,2],[6,2],[8,4],[14,2]],[[0,2],[4,2],[6,2],[8,6]],[[0,2],[2,2],[4,2],[6,4],[12,2]]],cadence:[[0,2],[2,2],[4,8]]},arp:"mar"},evening:{bpm:80,key:"Eb",sw8:0,sw16:.3,center:64,strum:.02,epLP:2400,epBright:.85,level:1,prog:["Ebmaj9","Cm9","Fm9","Bb13","Gm7","Cm9","Fm9","Bb9sus","Abmaj9","Gm7","Fm9","Bb13","Abmaj9","Abm6","Ebmaj9","Bb9sus"],compA:[[0,10,.58],[11,5,.38]],compB:[[0,6,.54],[6,10,.42]],bass:[[0,"R",7,.72],[7,"R",2,.34],[10,"5",6,.52]],pad:.4,kick:[[0,.58],[7,.26],[10,.42]],snare:[[4,.42],[12,.42]],snareKind:"brush",shaker:[.13,.06,.16,.06,.13,.06,.16,.06,.13,.06,.16,.06,.13,.06,.16,.09],drumsIn:2,fill:!0,mel:{inst:"ep",bars:[4,5,6,7,12,13,14,15],lo:67,hi:80,vel:.5,len:1,rhythms:[[[0,6],[6,2],[8,8]],[[2,4],[6,4],[12,4]],[[0,10],[12,4]],[[4,4],[8,8]]],cadence:[[0,4],[4,12]]},arp:"kal"}};for(let i in Gh){let t=Gh[i];t.name=i,t._chords=t.prog.map(e=>e.split(" ").map(BS)),t._keyPc=Ng[t.key]||0,t._scale=HS.map(e=>(t._keyPc+e)%12),t._seed=zS(i)}Ig=.9,GS=1,VS=.4,WS=.28,XS=.32,qS=.2,YS=.5,Hh={collect:-.5,coin:0,bump:-4.5,dock:0,undock:0,meow:-4.5,mrrp:-2.5,woof:-6,splat:-4.5,rattle:5.5,pop:-3,whoosh:6,ready:-3,win:-4.5,fail:-3.5,star:-.5,levelUp:-5.5,sticker:-1.5,powerup:0,"powerup:battery":-2.5,"powerup:magnet":-.5,"powerup:mega":-3.5,"powerup:bolt":3.5,"powerup:treat":1.5,"powerup:star":1,powerupEnd:-1.5,treasure:-5,turboOn:3.5,turboOff:3,tangle:-6.5,slip:.5,eat:-4,beep:0,"beep:chirp":2,"beep:honk":-6,"beep:kazoo":-1,"beep:robot":1,"beep:meow":-2.5,ui:0,"ui:back":-1,"ui:buy":1,"ui:equip":-4,"ui:error":-4.5,fx:-3,"fx:smash":-4,"fx:rumble":-2,"fx:thunk":-5,"fx:print":-4,"fx:rustle":-6,"fx:drip":-4,"fx:choo":-5};JS=typeof navigator<"u"&&(/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),Vh=class{constructor(){this.el=null,this.on=!1}_silence(){let n=new DataView(new ArrayBuffer(16044)),s=(r,a)=>{for(let o=0;o<4;o++)n.setUint8(r+o,a.charCodeAt(o))};return s(0,"RIFF"),n.setUint32(4,36+8e3*2,!0),s(8,"WAVE"),s(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,8e3,!0),n.setUint32(28,8e3*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),s(36,"data"),n.setUint32(40,8e3*2,!0),URL.createObjectURL(new Blob([n],{type:"audio/wav"}))}set(t,e=JS){this.on=!!t;try{let n=navigator.audioSession;n&&n.type!==(this.on?"playback":"auto")&&(n.type=this.on?"playback":"auto")}catch{}e&&this.sync()}sync(){try{let t=this.on&&!document.hidden;if(t&&!this.el){let e=this.el=new Audio;e.loop=!0,e.preload="auto",e.disableRemotePlayback=!0,e.setAttribute("playsinline",""),e.setAttribute("x-webkit-airplay","deny"),e.src=this._silence()}if(!this.el)return;if(t&&this.el.paused){let e=this.el.play();e&&e.catch&&e.catch(()=>{})}else!t&&!this.el.paused&&this.el.pause()}catch{}}get playing(){return!!this.el&&!this.el.paused}},ya=class{constructor(){this.ctx=null,this._muted=!1,this._paused=!1,this._musicVol=.6,this._sfxVol=.8,this._mood=null,this._songs=[],this._int=0,this._intTarget=0,this._lastPump=0,this._combo=0,this._comboT=0,this._coinN=0,this._gates=Object.create(null),this._humState={on:!1,s:-1,tb:!1},this._timer=null,this._warned=!1,this._setKey(0)}start(){try{if(this.ctx){this._resume();return}let t=typeof window<"u"?window:globalThis,e=t.AudioContext||t.webkitAudioContext;if(!e)return;let n;try{n=new e({latencyHint:"interactive"})}catch{n=new e}this.ctx=n;try{this._build()}catch(s){this.ctx=null;try{n.close()}catch{}this._err(s);return}this._resume(),this._lastPump=n.currentTime,this._mood&&this._switchSong(this._mood),this._timer=setInterval(()=>this._pump(),25)}catch(t){this._err(t)}}_resume(){try{let t=this.ctx;if(t&&t.state!=="running"&&t.resume){let e=t.resume();e&&e.catch&&e.catch(()=>{})}}catch{}}_build(){let t=this.ctx,e=f=>{let h=t.createGain();return h.gain.value=f,h},n=(f,h,p)=>{let x=t.createBiquadFilter();return x.type=f,x.frequency.value=h,p!=null&&(x.Q.value=p),x};this._g=e,this._bq=n,this._hasPan=typeof t.createStereoPanner=="function",this._pinkBuf=Lg(t,"pink",2.5),this._brownBuf=Lg(t,"brown",3);let s=f=>t.createPeriodicWave(new Float32Array(f.map(()=>0)),new Float32Array(f));this._waves={warm:s([0,1,.28,.1,.04]),soft:s([0,1,.5,.33,.24,.18,.13,.09,.06]),reed:s([0,1,.12,.34,.06,.18,.03,.1,0,.05])},this.out=e(this._muted?0:Ig);let r=n("lowpass",7500,.5),a=n("highshelf",3500);a.gain.value=-4;let o=n("highpass",30,.7),c=t.createDynamicsCompressor();c.threshold.value=-20,c.knee.value=12,c.ratio.value=2.5,c.attack.value=.006,c.release.value=.25;let l=t.createDynamicsCompressor();l.threshold.value=-6,l.knee.value=2,l.ratio.value=20,l.attack.value=.002,l.release.value=.15;let u=t.createWaveShaper();u.curve=KS(),u.oversample="2x",this.mix=e(1),cn(this.mix,r,a,o,c,l,u,this.out,t.destination);let d=t.createConvolver();d.normalize=!1,d.buffer=$S(t),this.revIn=e(1),cn(this.revIn,n("highpass",220,.7),d,n("lowpass",3200,.6),e(YS),this.mix),this.musicIn=e(1),this.musicTone=n("lowpass",18e3,.5),this.musicVolG=e(va(this._musicVol)),this.musicDuck=e(this._paused?.2:1),this._paused&&(this.musicTone.frequency.value=650),cn(this.musicIn,this.musicTone,this.musicVolG,this.musicDuck,this.mix),cn(this.musicDuck,e(XS),this.revIn),this.sfxIn=e(GS),this._out=this.sfxIn,this.sfxVolG=e(va(this._sfxVol)),cn(this.sfxIn,this.sfxVolG,this.mix),cn(this.sfxVolG,e(qS),this.revIn),this.sfxDryVol=e(va(this._sfxVol)),cn(this.sfxDryVol,this.mix),this._buildHum()}_buildHum(){let t=this.ctx,e=this._g,n=this._bq;this.humBus=e(WS),cn(this.humBus,this.sfxDryVol);let s=t.createBufferSource();s.buffer=this._pinkBuf,s.loop=!0,this._hLP=n("lowpass",300,.5),this._hNoise=e(0),cn(s,this._hLP,n("lowpass",1100,.5),this._hNoise,this.humBus),this._hBP=n("bandpass",900,.8),this._hTurbo=e(0),cn(s,this._hBP,n("lowpass",2600,.5),this._hTurbo,this.humBus),this._hOsc=t.createOscillator(),this._hOsc.frequency.value=100;let r=t.createOscillator();r.frequency.value=200;let a=e(.45),o=e(.8),c=t.createOscillator(),l=e(.2);c.frequency.value=4.2,cn(c,l,o.gain),this._hTone=e(0),this._hOsc.connect(o),cn(r,a,o),cn(o,this._hTone,this.humBus),this._hO2=r,s.start(),this._hOsc.start(),r.start(),c.start()}setVolumes(t){try{if(!t||typeof t!="object"||(t.music!=null&&(this._musicVol=Ui(rs(+t.music,this._musicVol),0,1)),t.sfx!=null&&(this._sfxVol=Ui(rs(+t.sfx,this._sfxVol),0,1)),!this.ctx))return;let e=this.ctx.currentTime;this.musicVolG.gain.setTargetAtTime(va(this._musicVol),e,.05),this.sfxVolG.gain.setTargetAtTime(va(this._sfxVol),e,.05),this.sfxDryVol.gain.setTargetAtTime(va(this._sfxVol),e,.05)}catch(e){this._err(e)}}get musicVolume(){return this._musicVol}get sfxVolume(){return this._sfxVol}setMuted(t){try{if(t=!!t,t===this._muted||(this._muted=t,!this.ctx))return;this.out.gain.setTargetAtTime(t?0:Ig,this.ctx.currentTime,.04),t||this._resume()}catch(e){this._err(e)}}get muted(){return this._muted}set muted(t){this.setMuted(t)}setPaused(t){try{if(t=!!t,t===this._paused||(this._paused=t,!this.ctx))return;let e=this.ctx.currentTime;this.musicDuck.gain.setTargetAtTime(t?.2:1,e,t?.15:.35),this.musicTone.frequency.setTargetAtTime(t?650:18e3,e,t?.12:.35),t&&this._setHum(!1,0,!1)}catch(e){this._err(e)}}setIntensity(t){this._intTarget=Ui(rs(+t,0),0,1)}tick(t){t=rs(t,0),this._comboT>0&&(this._comboT-=t,this._comboT<=0&&(this._combo=0))}hum(t,e,n){if(this.ctx)try{this._setHum(!!n&&!this._paused,Ui(rs(+t,0),0,1),!!e)}catch(s){this._err(s)}}_setHum(t,e,n){let s=this._humState;if(n=n&&t,t===s.on&&n===s.tb&&Math.abs(e-s.s)<.02)return;let r=this.ctx.currentTime,a=t!==s.on?.18:n!==s.tb?.25:.12;s.on=t,s.tb=n,s.s=e;let o=t?e:0;this._hNoise.gain.setTargetAtTime(t?.05+.07*o+(n?.03:0):0,r,a),this._hLP.frequency.setTargetAtTime(260+380*o+(n?380:0),r,a),this._hTone.gain.setTargetAtTime(t?.012+.008*o+(n?.004:0):0,r,a);let c=92+36*o+(n?22:0);this._hOsc.frequency.setTargetAtTime(c,r,a),this._hO2.frequency.setTargetAtTime(c*2,r,a),this._hTurbo.gain.setTargetAtTime(n?.13:0,r,n?.2:.3),this._hBP.frequency.setTargetAtTime(n?1100+500*o:700,r,.3)}music(t){try{let e=t&&Object.prototype.hasOwnProperty.call(Gh,t)?t:null;if(e===this._mood)return;this._mood=e,this.ctx&&this._switchSong(e)}catch(e){this._err(e)}}_switchSong(t){let e=this.ctx.currentTime;for(let s of this._songs)s.stopAt==null&&(s.out.gain.cancelScheduledValues(e),s.out.gain.setTargetAtTime(0,e,.45),s.stopAt=e+1.4,s.killAt=e+6);for(;this._songs.length>3;)this._dispose(this._songs.shift());if(!t)return;let n=this._makeSong(t,e+(this._songs.length?.3:.1));this._songs.push(n),this._setKey(n.def._keyPc)}_makeSong(t,e){let n=this.ctx,s=this._g,r=this._bq,a=Gh[t],o=s(0);o.gain.setValueAtTime(0,n.currentTime),o.gain.setTargetAtTime(a.level*VS,e,.6),o.connect(this.musicIn);let c=r("highpass",90,.6),l=r("lowpass",a.epLP,.6);cn(c,l,o);let u=r("lowpass",3400,.5);u.connect(o);let d=r("lowpass",650,.6);d.connect(o);let f=r("lowpass",1400,.5);cn(f,s(1),o);let h=r("lowpass",6500,.5);cn(h,s(.9),o);let p=s(.8);return p.connect(u),{def:a,out:o,bus:{ep:c,pluck:u,bass:d,pad:f,perc:h,arp:p},step:0,bar:0,loop:0,nextTime:e,stepDur:60/a.bpm/4,stopAt:null,killAt:null,padChord:null,padLeft:0,arpI:0,melPrev:null,melBar:null}}_dispose(t){try{t.out.disconnect()}catch{}}_pump(){try{let t=this.ctx;if(!t)return;let e=t.currentTime,n=Ui(e-this._lastPump,0,.5);this._lastPump=e,this._int+=(this._intTarget-this._int)*(1-Math.exp(-n/.7));let s=typeof document<"u"&&document.hidden;this._scheduleUntil(e+(s?1.3:.16)),this._songs.length&&(this._songs=this._songs.filter(r=>r.killAt!=null&&e>=r.killAt?(this._dispose(r),!1):!0))}catch(t){this._err(t)}}_scheduleUntil(t){let e=this.ctx.currentTime;for(let n of this._songs){n.nextTime<e-.2&&(n.nextTime=e+.03);let s=0;for(;n.nextTime<t&&s++<512&&!(n.stopAt!=null&&n.nextTime>=n.stopAt);)this._muted||this._playStep(n,n.nextTime),n.nextTime+=n.stepDur,++n.step>=16&&(n.step=0,++n.bar>=n.def._chords.length&&(n.bar=0,n.loop++))}}_chordAt(t,e,n){let s=t.def._chords[e%t.def._chords.length];return s.length>1&&n>=8?s[1]:s[0]}_span(t,e,n){let s=this._chordAt(t,e,n),r=0,a=e,o=n;for(;r<64&&(r++,++o>=16&&(o=0,a=(a+1)%t.def._chords.length),this._chordAt(t,a,o).name===s.name););return r}_playStep(t,e){let n=t.def,s=t.step,r=t.bar,a=t.bus,o=t.stepDur,c=this._int,l=e+((s%4===2?n.sw8:0)+(s%2===1?n.sw16:0))*o+ue(-.003,.003),u=this._chordAt(t,r,s),d=t.loop%2===1;if(n.pad&&(t.padLeft--,u.name!==t.padChord||t.padLeft<=0)){let h=Math.min(32,this._span(t,r,s));for(let p of Vf(u,n.center-5))this._padNote(a.pad,p,e,n.pad,h*o);t.padChord=u.name,t.padLeft=h}for(let[h,p,x]of d?n.compB:n.compA){if(h!==s)continue;let m=Vf(u,n.center),g=Math.random()<.75;m.forEach((_,M)=>this._ep(a.ep,_,l+(g?M:m.length-1-M)*n.strum+ue(0,.004),x*ue(.85,1.05),p*o*.95,n.epBright))}for(let[h,p,x,m]of n.bass){if(h!==s)continue;let g=Pg(u.root),_=u.iv.includes(7)||!u.iv.includes(6)?7:6,M=g;if(s>0&&this._chordAt(t,r,s-1).name!==u.name)M=g;else if(p==="5"||p==="W2")M=g+_;else if(p==="8")M=g+12;else if(p==="W1")M=g+(u.iv.includes(3)?3:u.iv.includes(4)?4:5);else if(p==="A"){let y=this._chordAt(t,(r+1)%n._chords.length,0),E=Pg(y.root);M=E===g?g+7:E+(Math.random()<.7?-1:1)}this._bassNote(a.bass,M,l,m*ue(.9,1.05),x*o*.92)}if(!(t.loop===0&&r<(n.drumsIn||0))&&!(t.loop%3===2&&r<2)){let h=n.fill&&r%8===7;for(let[x,m]of n.kick)x===s&&this._kick(a.perc,l,m);c>.6&&(s===6||s===14)&&this._kick(a.perc,l,.15+.3*(c-.6));for(let[x,m]of n.snare)x===s&&!(h&&s>=12)&&this._snare(a.perc,l,m,n.snareKind);h&&(s===12||s===14)&&this._tom(a.perc,l,.42,s===12?200:165);let p=n.shaker[s]||0;p?this._shaker(a.perc,l,p*ue(.8,1.1)):c>.3&&s%2===1&&this._shaker(a.perc,l,.22*(c-.3)/.7)}if(s===0&&(t.melBar=n.mel.bars.includes(r)&&!(t.loop===0&&r<2)?this._genBar(t,r):null),t.melBar)for(let h of t.melBar){if(h.step!==s)continue;let p=h.len*o*n.mel.len;n.mel.inst==="ep"?this._ep(a.ep,h.m,l,h.vel*1.1,p,n.epBright*1.2):this._pluck(a.pluck,h.m,l,h.vel*1.4,{len:Math.max(.5,Math.min(1.6,p*2.5)),kind:n.mel.inst})}if(c>.15&&s%(c>.55?2:4)===0){let h=Vf(u,n.center+12),p=h.concat(h.slice(1,-1).reverse()),x=p[t.arpI++%p.length];this._pluck(a.arp,x,l,.2+.35*c,{len:.5,kind:n.arp})}}_genBar(t,e){let n=t.def,s=n.mel,r=s.bars.indexOf(e),a=Math.floor(r/4),o=r%4,c=Rg(n._seed+a*7919+t.loop*104729),l=Math.floor(c()*s.rhythms.length),u=Math.floor(c()*s.rhythms.length),d=o===3?s.cadence:o%2===0?s.rhythms[l]:s.rhythms[u],f=Rg((n._seed^Math.imul(e+1,2654435761)^Math.imul(t.loop+1,40503))>>>0),h=(s.lo+s.hi)/2,p=t.melPrev==null?Math.round(h):t.melPrev,x=[];return d.forEach(([m,g],_)=>{let M=this._chordAt(t,e,m),y=o===3&&_===d.length-1,E;y?E=[M.pcs[0],M.pcs[1],M.pcs[2]]:m%4===0?E=M.pcs:E=n._scale.filter(I=>!M.pcs.some(C=>(I-C+12)%12===1)).concat(M.pcs);let T=p+(f()-.5)*7+(h-p)*.25,v=p,w=1e9;for(let I=s.lo;I<=s.hi;I++){if(!E.includes(I%12))continue;let C=Math.abs(I-T)+(I===p?1.5:0)+f()*1.2;C<w&&(w=C,v=I)}p=v,x.push({step:m,len:g,m:v,vel:s.vel*(m%4===0?1:.85)*(.9+f()*.15)})}),t.melPrev=p,x}_now(){return this.ctx.currentTime+.01}_route(t,e,n){if(e&&this._hasPan){let s=this.ctx.createStereoPanner();s.pan.value=Ui(e,-1,1),t.connect(s),s.connect(n)}else t.connect(n)}_tone(t){let e=this.ctx,n=t.t==null?this._now():t.t,s=Math.max(.004,t.a==null?.006:t.a),r=t.hold||0,a=t.d==null?.1:t.d,o=n+s+r+a*7,c=e.createOscillator();if(t.wave&&this._waves[t.wave]?c.setPeriodicWave(this._waves[t.wave]):c.type=t.type||"sine",c.frequency.setValueAtTime(Math.max(20,t.f),n),t.path)for(let[d,f,h]of t.path)h?c.frequency.linearRampToValueAtTime(Math.max(20,f),n+d):c.frequency.exponentialRampToValueAtTime(Math.max(20,f),n+d);if(t.det&&c.detune.setValueAtTime(t.det,n),t.vib){let[d,f,h=0]=t.vib,p=e.createOscillator(),x=e.createGain();p.frequency.value=d,x.gain.setValueAtTime(0,n),x.gain.setValueAtTime(0,n+h),x.gain.linearRampToValueAtTime(f,n+h+.08),p.connect(x),x.connect(c.detune),p.start(n),p.stop(o)}let l=c;if(t.lp){let d=e.createBiquadFilter();if(d.type=t.ft||"lowpass",d.Q.value=t.q==null?.7:t.q,d.frequency.setValueAtTime(t.lp,n),t.lpPath)for(let[f,h]of t.lpPath)d.frequency.exponentialRampToValueAtTime(Math.max(30,h),n+f);c.connect(d),l=d}let u=e.createGain();return lr(u.gain,n,s,t.vol==null?.2:t.vol,r,a),l.connect(u),this._route(u,t.pan,t.dest||this._out),c.start(n),c.stop(o),o}_noise(t){let e=this.ctx,n=t.t==null?this._now():t.t,s=Math.max(.004,t.a==null?.008:t.a),r=t.hold||0,a=t.d==null?.08:t.d,o=n+s+r+a*7,c=e.createBufferSource();c.buffer=t.brown?this._brownBuf:this._pinkBuf,c.loop=!0;let l=e.createBiquadFilter();if(l.type=t.type||"bandpass",l.Q.value=t.q==null?1:t.q,l.frequency.setValueAtTime(t.f||1e3,n),t.path)for(let[h,p]of t.path)l.frequency.exponentialRampToValueAtTime(Math.max(30,p),n+h);c.connect(l);let u=l,d=this._bq("lowpass",t.lp2||4e3,.5);u.connect(d),u=d;let f=e.createGain();return lr(f.gain,n,s,t.vol==null?.1:t.vol,r,a),u.connect(f),this._route(f,t.pan,t.dest||this._out),c.start(n,Math.random()*2),c.stop(o),o}_pluck(t,e,n,s,r={}){let a=this.ctx,o=_a(e),c=Ui(.3*Math.sqrt(440/o),.08,.45)*(r.len||1),l=.22*s,u=a.createGain(),d=lr(u.gain,n,.005,l,0,c),f=a.createOscillator();f.frequency.value=o,r.det&&(f.detune.value=r.det),f.connect(u);let h=r.kind==="kal",p=o*(h?5.4:4);p>3800&&(p=o*(h?2.76:2));let x=a.createOscillator();x.frequency.value=p;let m=a.createGain(),g=lr(m.gain,n,.004,l*(r.click==null?h?.22:.3:r.click),0,Math.min(.07,c*.35));x.connect(m),m.connect(u);let _=a.createOscillator(),M=a.createGain();_.frequency.value=o*2;let y=lr(M.gain,n,.005,l*.18,0,c*.4);return _.connect(M),M.connect(u),this._route(u,r.pan,t),f.start(n),x.start(n),_.start(n),f.stop(d),x.stop(g),_.stop(y),d}_bell(t,e,n,s,r=.3,a=0){let o=this.ctx,c=o.createGain();this._route(c,a,t);let l=n;for(let[u,d,f]of[[1,1,1],[2.756,.2,.35],[5.404,.06,.18]]){let h=e*u;if(h>4200)continue;let p=o.createOscillator(),x=o.createGain();p.frequency.value=h;let m=lr(x.gain,n,.005,.2*s*d,0,r*f);p.connect(x),x.connect(c),p.start(n),p.stop(m),l=Math.max(l,m)}return l}_ep(t,e,n,s,r,a=.8,o=0){let c=this.ctx,l=_a(e),u=c.createOscillator(),d=c.createOscillator(),f=c.createGain(),h=c.createGain();u.frequency.value=l,d.frequency.value=l;let p=l*(1+1.5*s)*a;f.gain.setValueAtTime(p,n),f.gain.setTargetAtTime(p*.55,n,.3),d.connect(f),f.connect(u.frequency);let x=.15*s;h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(x,n+.006),r>.3?(h.gain.setTargetAtTime(x*.45,n+.006,.12),h.gain.setTargetAtTime(0,n+.25,1.3)):h.gain.setTargetAtTime(x*.3,n+.006,.25),h.gain.setTargetAtTime(0,n+Math.max(.03,r),.11),u.connect(h);let m=l*7>3600?l*3:l*7,g=c.createOscillator(),_=c.createGain();g.frequency.value=m;let M=lr(_.gain,n,.004,x*.07*a,0,.035);g.connect(_),_.connect(h),this._route(h,o,t);let y=n+Math.max(.03,r)+.85;return u.start(n),d.start(n),g.start(n),u.stop(y),d.stop(y),g.stop(M),y}_bassNote(t,e,n,s,r){let a=this.ctx,o=_a(e),c=.16*s,l=a.createGain();l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(c,n+.012),l.gain.setTargetAtTime(c*.55,n+.012,.25),l.gain.setTargetAtTime(0,n+Math.max(.05,r),.06);let u=a.createOscillator(),d=a.createOscillator(),f=a.createGain();u.frequency.value=o,d.frequency.value=o*2,f.gain.value=.45,u.connect(l),cn(d,f,l),l.connect(t);let h=n+Math.max(.05,r)+.45;u.start(n),d.start(n),u.stop(h),d.stop(h)}_padNote(t,e,n,s,r){let a=this.ctx,o=_a(e),c=.045*s,l=a.createGain(),u=Math.min(.9,r*.4);l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(c,n+u),l.gain.setValueAtTime(c,n+r),l.gain.setTargetAtTime(0,n+r,.45),l.connect(t);let d=n+r+3.2;for(let f of[-7,7]){let h=a.createOscillator();h.type="triangle",h.frequency.value=o,h.detune.value=f,h.connect(l),h.start(n),h.stop(d)}}_kick(t,e,n){this._tone({dest:t,t:e,f:150,path:[[.09,52]],a:.004,hold:.02,d:.075,vol:.5*n}),this._tone({dest:t,t:e,f:300,path:[[.05,110]],a:.004,d:.02,vol:.06*n})}_snare(t,e,n,s){s==="brush"?this._noise({dest:t,t:e,f:2300,path:[[.12,1500]],q:.7,a:.018,d:.06,vol:.13*n,lp2:4500}):s==="rim"?(this._tone({dest:t,t:e,f:840,path:[[.03,780]],a:.004,d:.022,vol:.13*n}),this._tone({dest:t,t:e,f:1930,a:.004,d:.01,vol:.035*n}),this._noise({dest:t,t:e,f:2400,q:1.2,a:.004,d:.02,vol:.06*n})):(this._noise({dest:t,t:e,f:1900,q:1,a:.004,d:.035,vol:.2*n,lp2:4200}),this._tone({dest:t,t:e,f:210,path:[[.05,170]],a:.004,d:.03,vol:.1*n}))}_shaker(t,e,n){this._noise({dest:t,t:e,f:3400,q:1.2,a:.006,hold:.006,d:.022,vol:.42*n,lp2:5500,pan:.25})}_tom(t,e,n,s){this._tone({dest:t,t:e,f:s,path:[[.12,s*.7]],a:.005,d:.09,vol:.22*n,wave:"warm"})}_setKey(t){this._jb=64+((t-64)%12+12)%12,this._cb=57+((t-57)%12+12)%12}_J(t){return _a(this._jb+t)}_gate(t,e){let n=this.ctx.currentTime,s=this._gates[t];return s!=null&&n>=s&&n-s<e?!1:(this._gates[t]=n,!0)}_err(t){if(!this._warned){this._warned=!0;try{console.warn("[audio]",t)}catch{}}}collect(t){let e=Math.round(rs(t,NaN));if(e>=1||(this._combo=Math.min(this._combo+1,20),this._comboT=1.2,e=this._combo),e=Ui(e,1,99),!this._gate("collect",.03))return;let n=[0,2,4,7,9,12,14,16,19,21],s=e<=10?e-1:5+(e-11)%5,r=this._cb+n[s]+ue(-.1,.1),a=this._now(),o=ue(.85,1),c=ue(-.2,.2),l=_a(r);this._tone({t:a,f:l*.72,path:[[.028,l]],a:.005,d:.03,vol:.07*o,pan:c}),this._pluck(this._out,r,a+.01,.42*o,{len:.42,kind:"mar",click:.12,pan:c}),e>10&&this._bell(this._out,l*2,a+.02,.18*o*Math.min(1,(e-9)/6),.1,-c)}coin(){if(!this._gate("coin",.05))return;this._coinN=(this._coinN+1)%2;let t=this._now();this._bell(this._out,this._J(this._coinN?7:12)*Math.pow(2,ue(-.008,.008)),t,.42,.08,ue(-.25,.25))}bump(t){let e=Ui(rs(+t,.5),0,1.5);if(e<.03||!this._gate("bump",.07))return;let n=.35+.45*Math.min(1,e),s=ue(200,222)*(1.1-.15*Math.min(1,e)),r=this._now();this._tone({t:r,f:s,path:[[.05,s*.62],[.15,s*.56]],a:.005,hold:.012,d:.05,vol:.34*n,wave:"warm"}),this._tone({t:r,f:s*2.02,path:[[.06,s*1.25]],a:.005,d:.025,vol:.06*n})}dock(){let t=this._now();this._tone({t,f:190,path:[[.08,125]],a:.005,d:.05,vol:.16,wave:"warm"}),this._pluck(this._out,this._jb+7,t+.06,.5,{kind:"mar"}),this._pluck(this._out,this._jb+12,t+.17,.55,{kind:"mar",len:1.4}),this._bell(this._out,this._J(19),t+.27,.22,.25,.2)}undock(){let t=this._now();this._pluck(this._out,this._jb+12,t,.36,{kind:"mar"}),this._pluck(this._out,this._jb+7,t+.09,.34,{kind:"mar"}),this._noise({t,f:700,path:[[.12,1400]],q:.9,a:.03,d:.05,vol:.035})}_cat(t,e,n,s,r=1){this._tone({t,f:e,wave:"soft",a:.03,hold:n*.55,d:n*.14,vol:s,path:[[n*.3,e*1.45],[n*.95,e*1.04]],vib:[7,22,n*.3],lp:650,q:3.5,lpPath:[[n*.3,2300*r],[n,950]]})}meow(){this._gate("meow",.2)&&this._cat(this._now(),ue(540,610),ue(.38,.46),.2)}mrrp(){if(!this._gate("mrrp",.15))return;let t=this.ctx,e=this._now(),n=t.createGain();n.gain.value=.62;let s=t.createOscillator(),r=t.createGain();s.frequency.value=27,r.gain.setValueAtTime(.38,e),r.gain.setValueAtTime(.38,e+.11),r.gain.linearRampToValueAtTime(0,e+.17),cn(s,r,n.gain),n.connect(this._out);let a=ue(400,440),o=this._tone({dest:n,t:e,f:a,wave:"soft",a:.015,hold:.13,d:.05,vol:.18,path:[[.1,a*1.3],[.22,a*1.7]],lp:800,q:2,lpPath:[[.2,2100]]});s.start(e),s.stop(o)}_bark(t,e,n){this._tone({t,f:e,wave:"soft",a:.008,hold:.05,d:.045,vol:n,path:[[.03,e*1.15],[.16,e*.7]],lp:600,q:2.5,lpPath:[[.03,1800],[.16,450]]}),this._tone({t,f:e/2,path:[[.12,e*.38]],a:.006,d:.05,vol:n*.35}),this._noise({t,f:800,q:.8,a:.006,d:.04,vol:n*.22})}woof(){if(!this._gate("woof",.3))return;let t=this._now(),e=ue(255,300);this._bark(t,e,.24),this._bark(t+.19,e*.94,.18)}splat(){if(!this._gate("splat",.08))return;let t=this._now();this._tone({t,f:150,path:[[.1,70]],a:.005,d:.06,vol:.24}),this._noise({t,type:"lowpass",f:900,path:[[.15,240]],q:.8,a:.006,d:.07,vol:.2,brown:!0}),this._tone({t:t+.045,f:280,path:[[.04,640]],a:.005,d:.03,vol:.08}),this._tone({t:t+.1,f:340,path:[[.035,760]],a:.005,d:.025,vol:.05})}rattle(){if(!this._gate("rattle",.12))return;let e=this._now(),n=9+Math.floor(Math.random()*4);for(let s=0;s<n;s++){let r=ue(850,2e3),a=(1-s/(n+2))*ue(.6,1);this._tone({t:e,f:r,a:.004,d:ue(.012,.02),vol:.07*a,pan:ue(-.4,.4)}),this._tone({t:e,f:Math.min(r*2.3,3800),a:.004,d:.008,vol:.018*a}),s%3===0&&this._noise({t:e,f:2200,q:2,a:.004,d:.01,vol:.03*a}),e+=ue(.02,.05)*(1+s*.06)}}pop(){if(!this._gate("pop",.1))return;let t=this._now();this._tone({t,f:520,path:[[.05,140]],a:.004,d:.035,vol:.28,wave:"warm"}),this._noise({t,f:1400,path:[[.08,700]],q:.8,a:.004,d:.04,vol:.14});let e=[0,4,7,9,12,14,16,19];for(let n=0;n<9;n++){let s=t+.06+n*.055+ue(0,.03);this._bell(this._out,this._J(e[Math.floor(Math.random()*e.length)]),s,.38*(1-n/12),.08,ue(-.6,.6))}}whoosh(){if(!this._gate("whoosh",.15))return;let t=this.ctx,e=this._now(),n=this._hasPan?t.createStereoPanner():null,s=this._g(1);n?(n.pan.setValueAtTime(-.6,e),n.pan.linearRampToValueAtTime(.6,e+.8),cn(s,n,this._out)):s.connect(this._out),this._noise({dest:s,t:e,f:350,path:[[.35,1300],[.8,500]],q:.9,a:.2,hold:.15,d:.16,vol:.18})}ready(){let t=this._now();[0,4,7,12].forEach((e,n)=>this._pluck(this._out,this._jb+e,t+n*.08,.5+n*.05,{kind:"mar",len:n===3?1.6:.8})),this._bell(this._out,this._J(12),t+.25,.3,.35,-.2),this._bell(this._out,this._J(16),t+.3,.22,.3,.2)}win(){let t=this._now(),e=this._jb,n=[[0,-5,.5],[.11,0,.52],[.22,4,.55],[.33,7,.62,1.4],[.6,5,.5],[.71,9,.55],[.84,12,.65,2]];for(let[s,r,a,o]of n)this._pluck(this._out,e+r,t+s,a,{kind:"mar",len:o||.8}),this._ep(this._out,e+r,t+s,a*.55,o?.3:.1,.6);for(let s of[0,4,7,11,14])this._ep(this._out,e-12+s,t+.84+s*.002,.4,.7,.5);this._bassNote(this._out,e-24,t,.5,.3),this._bassNote(this._out,e-24,t+.84,.6,.6),this._bell(this._out,this._J(16),t+.92,.2,.3,.3),this._bell(this._out,this._J(19),t+1,.16,.3,-.3)}fail(){let t=this._now(),e=this._jb;this._tone({t,f:520,path:[[.9,170]],a:.02,hold:.4,d:.25,vol:.07,lp:1200,lpPath:[[.9,380]],vib:[5,15,.2]}),[[0,7],[.28,3],[.56,0]].forEach(([n,s])=>this._ep(this._out,e+s,t+n,.55,.26,.5));for(let n of[0,3,7,10])this._ep(this._out,e-12+n,t+.86+n*.004,.42,.75,.4);this._bassNote(this._out,e-24,t+.86,.45,.7)}star(t){let e=Ui(Math.round(rs(+t,0)),0,2),n=this._now(),s=[7,12,16][e];if(this._bell(this._out,this._J(s),n,.5,.4,(e-1)*.3),this._pluck(this._out,this._jb+s-12,n,.35,{kind:"mar",len:1.2}),e===2){[12,16,19].forEach((r,a)=>this._bell(this._out,this._J(r),n+.1+a*.07,.16,.2,.4-a*.4));for(let r of[0,4,7,11])this._ep(this._out,this._jb-12+r,n+.05,.35,.5,.5)}}levelUp(){let t=this._now(),e=this._jb;[[0,0,.45],[.1,0,.45],[.2,0,.5],[.32,7,.6,1.2],[.72,5,.5],[.83,9,.55],[.95,12,.66,2]].forEach(([n,s,r,a])=>{this._pluck(this._out,e+s,t+n,r,{kind:"mar",len:a||.7}),this._ep(this._out,e+s,t+n,r*.6,a?.35:.08,.8)});for(let n of[0,4,7])this._ep(this._out,e-12+n,t+.32,.35,.35,.5);for(let n of[0,4,7,11,14])this._ep(this._out,e-12+n,t+.95+n*.002,.42,.8,.55);this._bassNote(this._out,e-24,t+.32,.5,.35),this._bassNote(this._out,e-24,t+.95,.6,.7),this._kick(this._out,t+.95,.4),[16,19,12,16].forEach((n,s)=>this._bell(this._out,this._J(n),t+1.02+s*.07,.18-s*.03,.25,s%2?.35:-.35))}sticker(){let t=this._now();[0,2,4,7,9,12].forEach((e,n)=>this._bell(this._out,this._J(e),t+n*.035,.18+n*.03,.12,-.5+n*.2)),this._pluck(this._out,this._jb+7,t+.26,.45,{kind:"mar",len:1.2}),this._bell(this._out,this._J(12),t+.26,.38,.35),this._bell(this._out,this._J(16),t+.3,.26,.3,.3);for(let e=0;e<3;e++)this._bell(this._out,this._J([19,16,21][e]),t+.42+e*.09,.1,.12,ue(-.5,.5))}powerup(t){let e=this._now(),n=this._jb;switch(t){case"magnet":this._tone({t:e,f:this._J(-5),path:[[.4,this._J(7)]],wave:"warm",a:.02,hold:.25,d:.08,vol:.12,vib:[9,55],lp:1600}),this._pluck(this._out,n+7,e+.36,.42,{kind:"mar"}),this._pluck(this._out,n+12,e+.45,.46,{kind:"mar",len:1.3});break;case"mega":this._tone({t:e,f:120,path:[[.25,58]],a:.006,hold:.04,d:.12,vol:.26}),this._tone({t:e,f:240,path:[[.25,116]],a:.006,d:.08,vol:.06}),[-5,0,4,7,12].forEach((s,r)=>this._pluck(this._out,n+s,e+.04+r*.05,.42+r*.03,{kind:"mar"}));for(let s of[0,4,7,11,14])this._ep(this._out,n-12+s,e+.28,.38,.5,.6);this._bell(this._out,this._J(12),e+.3,.26,.3,-.3),this._bell(this._out,this._J(19),e+.36,.16,.25,.3);break;case"bolt":this._tone({t:e,f:380,path:[[.14,1500]],a:.006,hold:.05,d:.04,vol:.09,lp:2500}),this._bell(this._out,this._J(12),e+.12,.3,.15,-.2),this._bell(this._out,this._J(19),e+.18,.24,.2,.2);break;case"treat":this._tone({t:e,f:300,path:[[.05,650]],a:.005,d:.03,vol:.13}),this._tone({t:e+.09,f:380,path:[[.05,800]],a:.005,d:.03,vol:.12}),this._pluck(this._out,n+9,e+.18,.42,{kind:"kal"}),this._pluck(this._out,n+12,e+.26,.48,{kind:"kal",len:1.3});break;case"star":[0,4,7,12,16,19,16,21].forEach((s,r)=>this._bell(this._out,this._J(s),e+r*.045,.24,.14,Math.sin(r*1.3)*.5)),this._pluck(this._out,n,e,.4,{kind:"mar",len:1.3});break;default:this._tone({t:e,f:this._J(-12),path:[[.3,this._J(0)]],wave:"warm",a:.02,hold:.2,d:.06,vol:.1,lp:1500}),[0,4,7].forEach((s,r)=>this._pluck(this._out,n+s,e+.12+r*.06,.42+r*.04,{kind:"mar"})),this._bell(this._out,this._J(12),e+.32,.34,.3)}}powerupEnd(){let t=this._now();this._tone({t,f:this._J(7),path:[[.3,this._J(0)]],wave:"warm",a:.01,hold:.12,d:.08,vol:.08,lp:1400}),this._pluck(this._out,this._jb+7,t,.34,{kind:"mar"}),this._pluck(this._out,this._jb,t+.14,.3,{kind:"mar"})}treasure(){let t=this._now(),e=this._jb;[-12,-8,-5,-1,2,4,7,11,14].forEach((n,s)=>this._pluck(this._out,e+n,t+s*.05,.3+s*.02,{kind:"kal",len:1.2,pan:-.4+s*.1}));for(let n of[0,4,7,11])this._bell(this._out,this._J(n),t+.48+n*.004,.22,.5,(n-5)/12);for(let n of[0,4,7,11,14])this._padNote(this._out,e-12+n,t+.3,1.6,.8);for(let n=0;n<4;n++)this._bell(this._out,this._J([12,16,19,14][n]),t+.65+n*.16,.1,.16,ue(-.5,.5))}turboOn(){if(!this._gate("turbo",.12))return;let t=this._now();this._noise({t,f:400,path:[[.45,2e3]],q:1.1,a:.12,hold:.2,d:.15,vol:.12}),this._tone({t,f:220,path:[[.45,560]],a:.04,hold:.25,d:.08,vol:.05}),this._bell(this._out,this._J(12),t+.38,.2,.15)}turboOff(){if(!this._gate("turbo",.12))return;let t=this._now();this._noise({t,f:1600,path:[[.3,400]],q:1,a:.02,hold:.1,d:.12,vol:.08}),this._tone({t,f:480,path:[[.3,200]],a:.02,hold:.1,d:.06,vol:.045})}tangle(){if(!this._gate("tangle",.2))return;let t=this._now();this._tone({t,f:330,path:[[.06,360],[.42,118]],wave:"soft",a:.01,hold:.28,d:.08,vol:.22,vib:[11,90],lp:500,q:3,lpPath:[[.06,1700],[.42,340]]}),this._tone({t,f:165,path:[[.42,60]],a:.01,hold:.25,d:.08,vol:.1})}slip(){if(!this._gate("slip",.2))return;let t=this._now(),e=[[.25,1150],[.55,720]];this._tone({t,f:520,path:e,a:.03,hold:.42,d:.07,vol:.12,vib:[6,35,.1]}),this._noise({t,f:520,path:e,q:6,a:.03,hold:.42,d:.07,vol:.05})}eat(){if(!this._gate("eat",.25))return;let t=this._now();for(let e=0;e<3;e++){let n=t+e*.17+ue(-.015,.015),s=ue(165,200);this._tone({t:n,f:s,path:[[.07,s*.78]],wave:"soft",a:.006,hold:.03,d:.04,vol:.2,lp:700}),this._noise({t:n,f:1300,q:1.4,a:.004,d:.025,vol:.08}),this._noise({t:n+.035,f:1600,q:1.4,a:.004,d:.02,vol:.05})}this._tone({t:t+.54,f:260,path:[[.12,345]],wave:"warm",a:.02,hold:.06,d:.06,vol:.1,lp:1e3})}fx(t){if(!this._gate("fx:"+t,t==="clatter"||t==="clank"?.09:.18))return;let e=this._now();switch(t){case"clatter":{let n=e;for(let s=0;s<5;s++){let r=ue(520,980),a=1-s/6;this._tone({t:n,f:r,path:[[.04,r*.8]],wave:"warm",a:.002,d:.035,vol:.13*a,pan:ue(-.3,.3)}),this._noise({t:n,f:1800,q:1.5,a:.002,d:.015,vol:.04*a}),n+=ue(.035,.08)}break}case"clank":{let n=e;for(let s=0;s<4;s++)this._bell(this._out,ue(1300,2100),n,.16*(1-s/5),.05,ue(-.4,.4)),this._tone({t:n,f:ue(300,420),a:.002,d:.03,vol:.08}),n+=ue(.05,.1);break}case"smash":{this._noise({t:e,f:3200,q:.7,a:.002,d:.12,vol:.12});for(let n=0;n<6;n++)this._bell(this._out,ue(1800,3400),e+n*.03+ue(0,.02),.11*(1-n/7),.06,ue(-.5,.5));this._tone({t:e+.05,f:180,path:[[.12,90]],a:.004,d:.06,vol:.12}),this._noise({t:e+.06,type:"lowpass",f:900,path:[[.2,300]],q:.8,a:.01,d:.1,vol:.1,brown:!0});break}case"wobble":this._tone({t:e,f:700,path:[[.08,760],[.16,690]],a:.004,d:.06,vol:.06,vib:[18,40]});break;case"launch":this._tone({t:e,f:240,path:[[.22,560]],wave:"soft",a:.01,hold:.06,d:.08,vol:.16,vib:[10,12,.06]}),this._noise({t:e,f:600,path:[[.3,1600]],q:.9,a:.04,d:.1,vol:.06});break;case"land":this._tone({t:e,f:140,path:[[.08,70]],wave:"warm",a:.003,d:.06,vol:.2}),this._noise({t:e,type:"lowpass",f:700,q:.7,a:.003,d:.05,vol:.08,brown:!0});break;case"strike":[0,4,7,12,16].forEach((n,s)=>this._pluck(this._out,this._jb+n,e+s*.07,.5,{kind:"mar",len:s===4?1.4:.6})),this._bell(this._out,this._J(24),e+.36,.2,.3,.2);break;case"wheee":[0,4,7].forEach((n,s)=>this._pluck(this._out,this._jb+12+n,e+s*.06,.32,{kind:"mar"})),this._tone({t:e,f:420,path:[[.25,880],[.5,640]],wave:"soft",a:.03,hold:.3,d:.1,vol:.06,vib:[6,20]});break;case"zip":this._tone({t:e,f:900,path:[[.12,300]],a:.004,d:.05,vol:.09}),this._noise({t:e,f:2200,path:[[.12,800]],q:2,a:.004,d:.05,vol:.04});break;case"choo":for(let n of[740,932])this._tone({t:e,f:n,path:[[.05,n*1.02]],wave:"soft",a:.03,hold:.22,d:.12,vol:.05,lp:1800,vib:[5,8]});this._noise({t:e,f:2400,q:3,a:.03,hold:.2,d:.1,vol:.02});break;case"thunk":this._tone({t:e,f:85,path:[[.08,55]],wave:"warm",a:.004,d:.07,vol:.18});break;case"rumble":this._noise({t:e,type:"lowpass",f:220,q:.7,a:.2,hold:.6,d:.4,vol:.12,brown:!0}),this._tone({t:e,f:60,path:[[.6,75]],a:.2,hold:.4,d:.3,vol:.08});break;case"ding":this._bell(this._out,this._J(12),e,.22,.4,0),this._bell(this._out,this._J(7),e+.18,.2,.5,0);break;case"print":{let n=e;for(let s=0;s<10;s++)this._noise({t:n,f:1700,q:5,a:.004,d:.02,vol:.035}),n+=.07;this._tone({t:e,f:180,a:.04,hold:.6,d:.08,vol:.03});break}case"rustle":this._noise({t:e,f:3200,q:1.2,a:.01,d:.06,vol:.05});break;case"drip":this._tone({t:e,f:1250,path:[[.04,2100]],a:.002,d:.05,vol:.07});break;default:this._tone({t:e,f:600,a:.003,d:.04,vol:.06})}}beep(t){if(!this._gate("beep",.12))return;let e=this._now();switch(t){case"chirp":this._tone({t:e,f:this._J(7),path:[[.07,this._J(19)]],a:.005,hold:.02,d:.02,vol:.12}),this._tone({t:e+.11,f:this._J(9),path:[[.07,this._J(21)]],a:.005,hold:.02,d:.025,vol:.12});break;case"honk":for(let n of[0,.27]){let s=e+n;this._tone({t:s,f:290,path:[[.18,268]],wave:"reed",a:.015,hold:.14,d:.05,vol:.2,lp:1300,q:1.5,lpPath:[[.18,850]],vib:[5,18]}),this._tone({t:s,f:365,path:[[.18,338]],wave:"reed",a:.015,hold:.14,d:.05,vol:.1,lp:1200,q:1.2})}break;case"kazoo":[[0,-5,.15],[.18,0,.22]].forEach(([n,s,r])=>{let a=this._J(s)*.5;this._tone({t:e+n,f:a*.94,path:[[.04,a]],wave:"soft",a:.012,hold:r,d:.04,vol:.2,ft:"bandpass",lp:1150,q:1.4,vib:[6,30,.05]}),this._tone({t:e+n,f:a*.94,path:[[.04,a]],wave:"soft",a:.012,hold:r,d:.04,vol:.07,lp:500})});break;case"robot":[7,14,4,12].forEach((n,s)=>{let r=this._J(n-12);this._tone({t:e+s*.065,f:r,path:[[.05,r*(s%2?.8:1.25)]],wave:"warm",a:.005,hold:.03,d:.015,vol:.12,lp:2200})});break;case"meow":this._cat(e,ue(680,720),.26,.17,1.1);break;default:this._tone({t:e,f:this._J(7)*.5,wave:"warm",a:.008,hold:.07,d:.03,vol:.15,lp:2400}),this._tone({t:e+.14,f:this._J(7)*.5,wave:"warm",a:.008,hold:.09,d:.035,vol:.16,lp:2400})}}ui(t){if(!this._gate("ui",.03))return;let e=this._now(),n=this._jb;switch(t){case"back":this._tone({t:e,f:this._J(7),a:.004,d:.03,vol:.07}),this._tone({t:e+.06,f:this._J(0),a:.004,d:.035,vol:.065});break;case"buy":this._noise({t:e,f:2500,q:1,a:.004,d:.025,vol:.03}),this._bell(this._out,this._J(7),e,.34,.1,-.2),this._bell(this._out,this._J(12),e+.06,.38,.18,.2),this._pluck(this._out,n+16,e+.12,.25,{kind:"mar"});break;case"equip":this._tone({t:e,f:1200,path:[[.02,700]],a:.004,d:.012,vol:.05}),this._pluck(this._out,n,e+.03,.38,{kind:"mar"}),this._pluck(this._out,n+7,e+.09,.4,{kind:"mar"});break;case"error":this._tone({t:e,f:220,wave:"warm",a:.006,hold:.05,d:.03,vol:.12,lp:900}),this._tone({t:e+.13,f:196,wave:"warm",a:.006,hold:.06,d:.035,vol:.12,lp:900});break;case"open":this._noise({t:e,f:500,path:[[.12,1400]],q:.9,a:.02,d:.04,vol:.04}),this._pluck(this._out,n+7,e+.04,.34,{kind:"mar"});break;default:this._tone({t:e,f:this._J(12)*.8,path:[[.02,this._J(12)]],a:.004,d:.025,vol:.06})}}};for(let i of["collect","coin","bump","dock","undock","meow","mrrp","woof","splat","rattle","pop","whoosh","ready","win","fail","star","levelUp","sticker","powerup","powerupEnd","treasure","turboOn","turboOff","tangle","slip","eat","beep","ui","fx"]){let t=ya.prototype[i];ya.prototype[i]=function(...e){if(!this.ctx||this._muted){i==="collect"&&!(rs(e[0],0)>=1)&&(this._combo=Math.min(this._combo+1,20),this._comboT=1.2);return}let n=typeof e[0]=="string"?i+":"+e[0]:i,s=Hh[n]!=null?Hh[n]:Hh[i]!=null?Hh[i]:0;try{this._out=this.ctx.createGain(),this._out.gain.value=Math.pow(10,s/20),this._out.connect(this.sfxIn),t.apply(this,e)}catch(r){this._err(r)}this._out=this.sfxIn}}});var hl={};l_(hl,{COSMETICS:()=>cr,COSMETIC_TABS:()=>Xf,MAX_LEVEL:()=>ba,STICKERS:()=>hr,UPGRADES:()=>Wh,UPGRADE_COST:()=>Ug,UPGRADE_MAX:()=>Fg,addXP:()=>Yf,award:()=>_n,bump:()=>li,buy:()=>$f,buyUpgrade:()=>Kf,equip:()=>Xh,item:()=>as,owns:()=>ll,persist:()=>hn,resetSave:()=>qf,save:()=>Pt,stageRecord:()=>_i,starCount:()=>ur,stats:()=>Jf,takeAwards:()=>jf,totalStars:()=>Zf,upgradeCost:()=>cl,xpToNext:()=>Fi});function hn(){try{localStorage.setItem(Wf,JSON.stringify(Pt))}catch{}}function qf(){return Pt=Ma(),hn(),Pt}function Yf(i){let t=[];for(Pt.xp+=Math.round(i);Pt.level<ba&&Pt.xp>=Fi(Pt.level);){Pt.xp-=Fi(Pt.level),Pt.level++;let e=[];for(let[n,s]of Object.entries(cr))for(let r of s)r.level===Pt.level&&e.push({cat:n,item:r});t.push({level:Pt.level,unlocks:e})}return Pt.level>=ba&&(Pt.xp=Math.min(Pt.xp,Fi(Pt.level))),t}function ll(i,t){return!!(t.free||t.level&&Pt.level>=t.level||(Pt.owned[i]||[]).includes(t.id))}function $f(i,t){return ll(i,t)||!t.price||Pt.coins<t.price?!1:(Pt.coins-=t.price,(Pt.owned[i]=Pt.owned[i]||[]).push(t.id),hn(),!0)}function Xh(i,t){Pt.equip[i]=t,hn()}function cl(i){let t=Pt.upgrades[i];return t>=Fg?null:Ug[t]}function Kf(i){let t=cl(i);return t==null||Pt.coins<t?!1:(Pt.coins-=t,Pt.upgrades[i]++,hn(),!0)}function Jf(){let i=Pt.upgrades;return{battery:1+.12*i.battery,suctionR:1+.06*i.suction,suctionP:1+.18*i.suction,speed:1+.06*i.speed,turboCap:1+.2*i.turbo,turboFill:1+.15*i.turbo,magnet:[0,.18,.28,.38,.5,.62][i.magnet]}}function li(i,t=1){Pt.stats[i]=(Pt.stats[i]||0)+t;for(let e of hr)e.stat===i&&!Pt.stickers[e.id]&&Pt.stats[i]>=e.goal&&_n(e.id)}function _n(i){if(Pt.stickers[i])return;let t=hr.find(e=>e.id===i);t&&(Pt.stickers[i]=Date.now(),Pt.coins+=t.coins,Og.push(t))}function jf(){return Og.splice(0)}function _i(i){return Pt.stages[i]||null}function Zf(){return Object.values(Pt.stages).reduce((i,t)=>i+ur(t.stars||0),0)}var Wf,cr,Xf,Wh,Ug,Fg,hr,Ma,Pt,ba,Fi,as,Og,ur,qh=Ne(()=>{Wf="pip-clean-sweep-v2"+(/[?&]test\b/.test(location.search)?"-test":""),cr={paint:[{id:"classic",name:"Classic",body:"#e8e7e2",accent:"#16181c",free:!0},{id:"midnight",name:"Midnight",body:"#30364a",accent:"#0b0d12",level:2},{id:"mint",name:"Mint",body:"#96dcc4",accent:"#173a30",level:3},{id:"coral",name:"Coral",body:"#ff8c76",accent:"#3a1611",price:150},{id:"sunflower",name:"Sunflower",body:"#ffcf45",accent:"#3a2905",level:5},{id:"lilac",name:"Lilac",body:"#c6b2f2",accent:"#271c44",price:200},{id:"sky",name:"Sky",body:"#8cc8f4",accent:"#0e2940",level:7},{id:"racing",name:"Racing Red",body:"#e3362c",accent:"#121212",price:300},{id:"bubblegum",name:"Bubblegum",body:"#ff9ccd",accent:"#48142e",level:9},{id:"forest",name:"Forest",body:"#4d8e59",accent:"#12251a",price:300},{id:"gold",name:"Gold",body:"#e8b448",accent:"#382507",metal:.85,level:15},{id:"chrome",name:"Chrome",body:"#dfe3e8",accent:"#17191d",metal:1,price:800},{id:"galaxy",name:"Galaxy",body:"#43308a",accent:"#120a2e",metal:.4,price:1200}],glow:[{id:"cyan",name:"Cyan",color:[.25,.85,1],free:!0},{id:"lime",name:"Lime",color:[.55,1,.3],level:2},{id:"pink",name:"Pink",color:[1,.38,.72],level:4},{id:"amber",name:"Amber",color:[1,.62,.18],price:120},{id:"violet",name:"Violet",color:[.68,.45,1],level:6},{id:"white",name:"Moon",color:[.92,.95,1],price:180},{id:"ruby",name:"Ruby",color:[1,.25,.25],level:11},{id:"rainbow",name:"Rainbow",color:[1,1,1],rainbow:!0,level:18}],face:[{id:"classic",name:"Classic",free:!0},{id:"happy",name:"Happy",level:2},{id:"sparkly",name:"Sparkly",level:4},{id:"hearts",name:"Hearts",price:250},{id:"shades",name:"Shades",level:6},{id:"kitty",name:"Kitty",price:300},{id:"pixel",name:"Pixel",level:8},{id:"starry",name:"Starry",price:400},{id:"sleepy",name:"Sleepy",price:200},{id:"cyclops",name:"Cyclops",level:12}],hat:[{id:"none",name:"No hat",free:!0},{id:"Party",name:"Party Hat",level:2},{id:"Chef",name:"Chef",level:3},{id:"Bow",name:"Big Bow",price:200},{id:"Flower",name:"Daisy",level:5},{id:"Propeller",name:"Propeller",price:350},{id:"CatEars",name:"Cat Ears",level:7},{id:"TopHat",name:"Top Hat",price:400},{id:"Cowboy",name:"Cowboy",level:10},{id:"Antenna",name:"Antenna",price:450},{id:"Viking",name:"Viking",level:13},{id:"Crown",name:"Crown",level:20},{id:"Halo",name:"Halo",price:1500}],trail:[{id:"none",name:"None",free:!0},{id:"sparkle",name:"Sparkles",level:3},{id:"bubbles",name:"Bubbles",price:200},{id:"hearts",name:"Hearts",level:6},{id:"stars",name:"Stars",price:350},{id:"leaves",name:"Leaves",level:11},{id:"confetti",name:"Confetti",price:500},{id:"rainbow",name:"Rainbow",level:16}],horn:[{id:"classic",name:"Beep beep",free:!0},{id:"chirp",name:"Chirp",level:2},{id:"robot",name:"Robot",level:5},{id:"honk",name:"Honk",price:150},{id:"kazoo",name:"Kazoo",price:250},{id:"meow",name:"Meow",level:9}]},Xf=[{id:"paint",name:"Paint"},{id:"face",name:"Face"},{id:"hat",name:"Hat"},{id:"glow",name:"Glow"},{id:"trail",name:"Trail"},{id:"horn",name:"Horn"}],Wh=[{id:"battery",name:"Bigger Battery",icon:"\u{1F50B}",desc:"Lasts 12% longer per level"},{id:"suction",name:"Super Suction",icon:"\u{1F300}",desc:"Wider brushes that clean faster"},{id:"speed",name:"Zippy Wheels",icon:"\u{1F6DE}",desc:"6% faster per level"},{id:"turbo",name:"Turbo Tank",icon:"\u26A1",desc:"Turbo lasts longer, refills faster"},{id:"magnet",name:"Bit Magnet",icon:"\u{1F9F2}",desc:"Pulls nearby bits into the brushes"}],Ug=[80,170,300,480,750],Fg=5,hr=[{id:"first",icon:"\u{1F9F9}",name:"First Sweep",desc:"Finish any stage",coins:50},{id:"threeStar",icon:"\u{1F31F}",name:"Spotless",desc:"Get all 3 stars on a stage",coins:100},{id:"combo10",icon:"\u{1F525}",name:"On a Roll",desc:"Make a combo of 10 bits",coins:80},{id:"combo25",icon:"\u2604\uFE0F",name:"Unstoppable",desc:"Make a combo of 25 bits",coins:200},{id:"treasure",icon:"\u{1F48E}",name:"Finders Keepers",desc:"Find a hidden treasure",coins:60},{id:"treasure15",icon:"\u{1F3F4}\u200D\u2620\uFE0F",name:"Treasure Hunter",desc:"Find 15 treasures",stat:"treasures",goal:15,coins:250},{id:"mud",icon:"\u{1F43E}",name:"Mud Buster",desc:"Clean up 60 muddy paw prints",stat:"mud",goal:60,coins:150},{id:"fur",icon:"\u{1F9F6}",name:"Fur Real",desc:"Collect 80 tufts of cat fur",stat:"fur",goal:80,coins:150},{id:"cereal",icon:"\u{1F963}",name:"Breakfast Club",desc:"Collect 150 cereal hoops",stat:"cereal",goal:150,coins:150},{id:"turbo",icon:"\u26A1",name:"Need for Speed",desc:"Use turbo for 90 seconds in total",stat:"turbo",goal:90,coins:120},{id:"beep",icon:"\u{1F4E3}",name:"Beep Beep",desc:"Beep your horn 40 times",stat:"beeps",goal:40,coins:100},{id:"shoo",icon:"\u{1F640}",name:"Shoo!",desc:"Beep Mochi away from a mess 5 times",stat:"shoo",goal:5,coins:150},{id:"treat",icon:"\u{1F9B4}",name:"Good Boy",desc:"Give a pet a treat",coins:80},{id:"socks",icon:"\u{1F9E6}",name:"Sock Gobbler",desc:"Turbo-suck 10 socks",stat:"socks",goal:10,coins:150},{id:"powerups",icon:"\u{1F381}",name:"Power Hungry",desc:"Grab 30 power-ups",stat:"powerups",goal:30,coins:150},{id:"closeCall",icon:"\u{1F605}",name:"Close Call",desc:"Dock with under 5% battery",coins:120},{id:"gentle",icon:"\u{1FAB6}",name:"Gentle Touch",desc:"Finish a stage without bumping anything",coins:200},{id:"speedy",icon:"\u23F1\uFE0F",name:"Speed Demon",desc:"Finish a stage in under 60% of the target time",coins:200},{id:"fashion",icon:"\u{1F3A9}",name:"Fashionista",desc:"Wear a hat",coins:40},{id:"strike",icon:"\u{1F3B3}",name:"Strike!",desc:"Knock down all ten skittles at once",coins:120},{id:"aircoins",icon:"\u{1FA99}",name:"Frequent Flyer",desc:"Grab 5 air coins off a ramp jump",stat:"aircoins",goal:5,coins:150},{id:"flips",icon:"\u{1F3CE}\uFE0F",name:"Flip Out",desc:"Flip the RC car 5 times",stat:"flips",goal:5,coins:150},{id:"rooms",icon:"\u{1F3E0}",name:"Homebody",desc:"Clean every room in the house",coins:200},{id:"level10",icon:"\u{1F3C5}",name:"Seasoned Sweeper",desc:"Reach level 10",coins:300},{id:"perfect",icon:"\u{1F451}",name:"Perfectionist",desc:"Get every star in the house",coins:1e3}],Ma=()=>({v:2,xp:0,level:1,coins:0,name:"Pip",stages:{},upgrades:{battery:0,suction:0,speed:0,turbo:0,magnet:0},owned:{},equip:{paint:"classic",glow:"cyan",face:"classic",hat:"none",trail:"none",horn:"classic"},stats:{},stickers:{},seen:{},settings:{music:.6,sfx:.8,haptics:!0,quality:"auto",hand:"right"}}),Pt=Ma();try{let i=JSON.parse(localStorage.getItem(Wf)||"null");i&&i.v===2&&(Pt=Object.assign(Ma(),i,{upgrades:Object.assign(Ma().upgrades,i.upgrades),equip:Object.assign(Ma().equip,i.equip),settings:Object.assign(Ma().settings,i.settings)}))}catch{}{let i={lr:"living",k:"kitchen",d:"den"},t=!1;for(let e of Object.keys(Pt.stages)){let n=/^(lr|k|d)[1-4]$/.exec(e);if(!n)continue;let s=i[n[1]],r=Pt.stages[e],a=Pt.stages[s];Pt.stages[s]={stars:(a?a.stars:0)|1,best:a?a.best:1e9,hi:Math.max(a?a.hi:0,r.hi||0)},delete Pt.stages[e],t=!0}if(t)try{localStorage.setItem(Wf,JSON.stringify(Pt))}catch{}}ba=40,Fi=i=>140+90*(i-1);as=(i,t)=>cr[i].find(e=>e.id===t)||cr[i][0];Og=[];ur=i=>(i&1)+(i>>1&1)+(i>>2&1)});function Rn(i,t,e,n,s,r,a){let o=i,c=t,l=!1;for(let u of n)if(u.kind==="circle"){let d=o-u.x,f=c-u.z,h=e+u.r,p=d*d+f*f;if(p<h*h){let x=Math.sqrt(p)||1e-4;o=u.x+d/x*h,c=u.z+f/x*h,l=!0}}else{let d=u.w/2,f=u.d/2,h=Math.max(u.x-d,Math.min(o,u.x+d)),p=Math.max(u.z-f,Math.min(c,u.z+f)),x=o-h,m=c-p,g=x*x+m*m;if(g<e*e)if(l=!0,g>1e-10){let _=Math.sqrt(g);o=h+x/_*e,c=p+m/_*e}else{let _=o-(u.x-d),M=u.x+d-o,y=c-(u.z-f),E=u.z+f-c,T=Math.min(_,M,y,E);T===_?o=u.x-d-e:T===M?o=u.x+d+e:T===y?c=u.z-f-e:c=u.z+f+e}}return o<e&&(o=e,l=!0),o>s-e&&(o=s-e,l=!0),c<e&&(c=e,l=!0),c>r-e&&(c=r-e,l=!0),a.x=o,a.z=c,a.hit=l,a}function Qf(i,t,e,n,s,r){if(i<e||i>s-e||t<e||t>r-e)return!0;for(let a of n)if(a.kind==="circle"){let o=i-a.x,c=t-a.z,l=e+a.r;if(o*o+c*c<l*l)return!0}else{let o=Math.max(a.x-a.w/2,Math.min(i,a.x+a.w/2)),c=Math.max(a.z-a.d/2,Math.min(t,a.z+a.d/2)),l=i-o,u=t-c;if(l*l+u*u<e*e)return!0}return!1}function jS(){let i=document.createElement("canvas");i.width=384,i.height=128;let t=i.getContext("2d");t.fillStyle="#fff";let e=(s,r,a,o,c=0)=>{t.beginPath(),t.ellipse(s,r,a,o,c,0,Math.PI*2),t.fill()};e(64,80,26,22),e(30,46,11,14,-.4),e(52,30,11,14,-.1),e(76,30,11,14,.1),e(98,46,11,14,.4),t.save(),t.translate(192,64),e(0,0,34,30,.3);for(let s=0;s<11;s++){let r=s*.57+Math.sin(s)*.3,a=34+s%3*8;e(Math.cos(r)*a,Math.sin(r)*a*.9,6+s%4*2,5+s%3*2,r),t.beginPath(),t.moveTo(0,0),t.lineTo(Math.cos(r-.08)*a,Math.sin(r-.08)*a*.9),t.lineTo(Math.cos(r+.08)*a,Math.sin(r+.08)*a*.9),t.fill()}t.restore(),t.save(),t.translate(320,64),t.fillStyle="rgb(150,150,150)",e(0,0,44,36,.2),e(-26,14,24,20),e(24,-16,22,18),e(18,22,16,14),e(-20,-22,14,12),t.fillStyle="#fff",e(-14,-12,16,5,-.5),e(8,-24,6,3,-.4),t.restore();let n=new Un(i);return n.colorSpace=jn,n}var pe,Yh,ul,ZS,kg,$h,Kh=Ne(()=>{ln();pe=.2;Yh=class{constructor(t,e,n,s,r=.025){this.W=t,this.D=e,this.cell=r,this.gw=Math.ceil(t/r),this.gh=Math.ceil(e/r);let a=this.gw*this.gh;this.dust=new Float32Array(a),this.reach=new Uint8Array(a),this.data=new Uint8Array(a*4),this.tex=new Ei(this.data,this.gw,this.gh),this.tex.magFilter=ze,this.tex.minFilter=ze,this.tex.needsUpdate=!0,this.computeReach(n,s),this.dirty=!0}idx(t,e){let n=Math.floor(t/this.cell),s=Math.floor(e/this.cell);return n<0||s<0||n>=this.gw||s>=this.gh?-1:s*this.gw+n}computeReach(t,e){let{gw:n,gh:s,cell:r}=this,a=new Uint8Array(n*s);for(let h=0;h<s;h++)for(let p=0;p<n;p++)a[h*n+p]=Qf((p+.5)*r,(h+.5)*r,pe,t,this.W,this.D)?0:1;let o=new Uint8Array(n*s),c=this.idx(e.x,e.z),l=[c];for(o[c]=1;l.length;){let h=l.pop(),p=h%n,x=h/n|0;for(let[m,g]of[[1,0],[-1,0],[0,1],[0,-1]]){let _=p+m,M=x+g;if(_<0||M<0||_>=n||M>=s)continue;let y=M*n+_;!o[y]&&a[y]&&(o[y]=1,l.push(y))}}this.free=o;let u=Math.floor((pe-.01)/r),d=0;for(let h=0;h<s;h++)for(let p=0;p<n;p++)if(o[h*n+p])for(let x=-u;x<=u;x++)for(let m=-u;m<=u;m++){if(m*m+x*x>u*u)continue;let g=p+m,_=h+x;g<0||_<0||g>=n||_>=s||(this.reach[_*n+g]=1)}for(let h=0;h<n*s;h++)d+=this.reach[h];this.reachCount=d,this.edge=new Float32Array(n*s).fill(99);let f=[];for(let h=0;h<n*s;h++)this.reach[h]||(this.edge[h]=0,f.push(h));for(let h=0;h<f.length;h++){let p=f[h],x=p%n,m=p/n|0;for(let[g,_]of[[1,0],[-1,0],[0,1],[0,-1]]){let M=x+g,y=m+_;if(M<0||y<0||M>=n||y>=s)continue;let E=y*n+M;this.edge[E]>this.edge[p]+1&&(this.edge[E]=this.edge[p]+1,f.push(E))}}this.setupTiles()}setupTiles(t=.5){let{gw:e,gh:n}=this,s=this.tn=Math.round(t/this.cell);this.tw=Math.ceil(e/s),this.th=Math.ceil(n/s);let r=this.tw*this.th;this.tCells=new Int32Array(r),this.tClean=new Int32Array(r),this.tSx=new Float32Array(r),this.tSz=new Float32Array(r),this.tDirty=new Int32Array(r),this.tDone=new Uint8Array(r),this.tileOf=new Int32Array(e*n).fill(-1);for(let a=0;a<n;a++)for(let o=0;o<e;o++){let c=a*e+o;if(!this.reach[c])continue;let l=Math.floor(a/s)*this.tw+Math.floor(o/s);this.tileOf[c]=l,this.tCells[l]++}}tileNeed(t){return this.tCells[t]<80?.5:.8}progress(t,e=.12){let{gw:n,dust:s,tileOf:r,tClean:a,tSx:o,tSz:c,tDirty:l,tCells:u,tDone:d,cell:f}=this;a.fill(0),o.fill(0),c.fill(0),l.fill(0);for(let x=0;x<s.length;x++){let m=r[x];m<0||(s[x]<=e?a[m]++:(l[m]++,o[m]+=x%n,c[m]+=x/n|0))}let h=0,p=0;for(let x=0;x<u.length;x++){let m=u[x];if(!m)continue;if(p+=m,d[x]){h+=m;continue}let g=this.tileNeed(x),_=a[x]/m;if(_>=g){d[x]=1,h+=m;let M=(o[x]/Math.max(1,l[x])+.5)*f,y=(c[x]/Math.max(1,l[x])+.5)*f;this.clearTile(x),t&&l[x]&&t(M,y,l[x])}else h+=m*(_/g)}return p?h/p:1}clearTile(t){let{gw:e,gh:n,tn:s,tw:r}=this,a=t%r*s,o=Math.floor(t/r)*s;for(let c=o;c<Math.min(n,o+s);c++)for(let l=a;l<Math.min(e,a+s);l++){let u=c*e+l;this.tileOf[u]===t&&(this.dust[u]=0)}this.dirty=!0}remainingTiles(){let t=[];for(let e=0;e<this.tCells.length;e++)!this.tCells[e]||this.tDone[e]||!this.tDirty[e]||t.push({x:(this.tSx[e]/this.tDirty[e]+.5)*this.cell,z:(this.tSz[e]/this.tDirty[e]+.5)*this.cell,n:this.tDirty[e]});return t}fade(t){let e=Math.max(0,1-t*5),n=this.dust;for(let s=0;s<n.length;s++)n[s]>0&&(n[s]=n[s]<.01?0:n[s]*e);this.dirty=!0}seed(t=1){let{gw:e,gh:n}=this,s=(o,c)=>{let l=Math.ceil(e/o)+2,u=Math.ceil(n/o)+2,d=new Float32Array(l*u).map((f,h)=>Math.abs(Math.sin((h+c)*12.9898)*43758.5453)%1);return(f,h)=>{let p=f/o,x=h/o,m=Math.floor(p),g=Math.floor(x),_=p-m,M=x-g,y=_*_*(3-2*_),E=M*M*(3-2*M),T=d[g*l+m],v=d[g*l+m+1],w=d[(g+1)*l+m],I=d[(g+1)*l+m+1];return(T*(1-y)+v*y)*(1-E)+(w*(1-y)+I*y)*E}},r=s(28,Math.random()*1e3),a=s(9,Math.random()*1e3);for(let o=0;o<n;o++)for(let c=0;c<e;c++){let l=o*e+c;if(!this.reach[l]){this.dust[l]=0;continue}let u=this.edge[l],d=u<8?(8-u)/8*.45:0,f=.18+r(c,o)*.75+a(c,o)*.3+d;r(c+300,o+300)<.18&&(f*=.25),this.dust[l]=Math.min(1,f*t)}this.dirty=!0}erase(t,e,n,s,r,a=0){let{cell:o,gw:c,gh:l}=this,u=n+a,d=Math.max(0,Math.floor((t-u)/o)),f=Math.min(c-1,Math.floor((t+u)/o)),h=Math.max(0,Math.floor((e-u)/o)),p=Math.min(l-1,Math.floor((e+u)/o)),x=0;for(let m=h;m<=p;m++)for(let g=d;g<=f;g++){let _=m*c+g,M=this.dust[_];if(M<=0)continue;let y=(g+.5)*o-t,E=(m+.5)*o-e,T=y*y+E*E,v=a&&this.edge[_]<10?u:n,w=v*v;if(T>w)continue;let I=1-.45*T/w,C=Math.max(0,M-s*I*r);x+=M-C,this.dust[_]=C}return x>0&&(this.dirty=!0),x}add(t,e,n,s){let{cell:r,gw:a,gh:o}=this,c=Math.max(0,Math.floor((t-n)/r)),l=Math.min(a-1,Math.floor((t+n)/r)),u=Math.max(0,Math.floor((e-n)/r)),d=Math.min(o-1,Math.floor((e+n)/r));for(let f=u;f<=d;f++)for(let h=c;h<=l;h++){let p=f*a+h;if(!this.reach[p])continue;let x=(h+.5)*r-t,m=(f+.5)*r-e,g=Math.sqrt(x*x+m*m)/n;g>1||(this.dust[p]=Math.min(1,this.dust[p]+s*(1-g*g)),this.tileOf&&this.tileOf[p]>=0&&(this.tDone[this.tileOf[p]]=0))}this.dirty=!0}dirtyCount(t=.12){let e=0;for(let n=0;n<this.dust.length;n++)this.reach[n]&&this.dust[n]>t&&e++;return e}remainingSpots(t=6,e=.12){let{gw:n,gh:s,cell:r}=this,a=6,o=[];for(let l=0;l<s;l+=a)for(let u=0;u<n;u+=a){let d=0;for(let f=0;f<a&&l+f<s;f++)for(let h=0;h<a&&u+h<n;h++){let p=(l+f)*n+u+h;this.reach[p]&&this.dust[p]>e&&d++}d>3&&o.push({x:(u+a/2)*r,z:(l+a/2)*r,n:d})}o.sort((l,u)=>u.n-l.n);let c=[];for(let l of o)if(c.every(u=>Math.hypot(u.x-l.x,u.z-l.z)>.7)&&c.push(l),c.length>=t)break;return c}upload(){if(!this.dirty)return;let{dust:t,data:e}=this;for(let n=0;n<t.length;n++)e[n*4]=t[n]*255;this.tex.needsUpdate=!0,this.dirty=!1}};ul={mud:{col:[.17,.105,.055],alpha:.92,rate:1},flour:{col:[.96,.94,.9],alpha:.85,rate:1.2},juice:{col:[.95,.48,.05],alpha:.8,rate:.3,sticky:!0},soil:{col:[.15,.095,.055],alpha:.95,rate:1},water:{col:[.55,.68,.82],alpha:.55,rate:.55,slip:!0},oil:{col:[.05,.045,.04],alpha:.88,rate:.4,slip:!0},foam:{col:[.93,.96,1],alpha:.82,rate:1.3,slip:!0},sawdust:{col:[.8,.64,.42],alpha:.9,rate:1.4}},ZS=[18,70,140],kg=[4,12,30],$h=class{constructor(t=420){this.max=t,this.items=[];let e=new sn(1,1);e.rotateX(-Math.PI/2);let n=new Float32Array(t),s=new Float32Array(t),r=new Float32Array(t*3);this.aTile=new Dn(n,1),this.aAlpha=new Dn(s,1),this.aCol=new Dn(r,3),e.setAttribute("aTile",this.aTile),e.setAttribute("aAlpha",this.aAlpha),e.setAttribute("aCol",this.aCol);let a=new He({uniforms:{atlas:{value:jS()}},vertexShader:`
        attribute float aTile; attribute float aAlpha; attribute vec3 aCol;
        varying vec2 vUv; varying float vA; varying vec3 vC; varying float vT;
        #include <common>
        void main(){
          vUv = vec2(uv.x / 3.0 + aTile / 3.0, uv.y);
          vA = aAlpha; vC = aCol; vT = aTile;
          #include <begin_vertex>
          #include <project_vertex>
        }`,fragmentShader:`
        uniform sampler2D atlas; varying vec2 vUv; varying float vA; varying vec3 vC; varying float vT;
        void main(){
          vec4 tx = texture2D(atlas, vUv);
          float a = tx.a * vA;
          if (a < 0.01) discard;
          vec3 c = vC;
          if (vT > 1.5) c += vec3(smoothstep(0.75, 1.0, tx.r)) * 0.5 * (0.6 + vC);
          gl_FragColor = vec4(c, a);
        }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.mesh=new pi(e,a,t),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this._m=new Jt,this._q=new gn,this._s=new L,this._p=new L}add(t,e,n,s,r,a,o="mud",c=1){this.items.length>=this.max&&this.items.shift(),this.items.push({x:t,z:e,tile:n,size:s,rot:r,a:c,kind:o,cells:ZS[n],light:a.slice(),grow:0}),this.changed=!0}erase(t,e,n,s,r,a,o){let c=0;for(let l of this.items){let u=l.x-t,d=l.z-e,f=n+l.size*(l.tile===2?.25:.3);if(u*u+d*d<f*f&&l.a>0){let h=ul[l.kind]||ul.mud;l.a=Math.max(0,l.a-s*(a?Math.max(1,h.rate):h.rate)*r),c++,this.changed=!0,l.a<=.02&&o&&o(l)}}return c&&(this.items=this.items.filter(l=>l.a>.02)),c}surface(t,e,n){n.slip=0,n.sticky=0;for(let s of this.items){if(s.tile!==2)continue;let r=ul[s.kind],a=s.x-t,o=s.z-e,c=s.size*.42;a*a+o*o<c*c&&(r.slip&&(n.slip=Math.max(n.slip,Math.min(1,s.a*1.3))),r.sticky&&(n.sticky=Math.max(n.sticky,Math.min(1,s.a*1.3))))}return n}weight(){let t=0;for(let e of this.items)t+=e.a*e.cells;return t}update(t){for(let e of this.items)e.grow<1&&(e.grow=Math.min(1,e.grow+t*7),this.changed=!0);this.changed&&(this.changed=!1,this.items.forEach((e,n)=>{let s=ul[e.kind]||ul.mud,r=e.size*(.6+.4*e.grow);this._q.setFromAxisAngle(Ce.DEFAULT_UP,e.rot),this._m.compose(this._p.set(e.x,.003+(e.tile===2?.001:0),e.z),this._q,this._s.set(r,1,r)),this.mesh.setMatrixAt(n,this._m),this.aTile.array[n]=e.tile,this.aAlpha.array[n]=e.a*s.alpha,this.aCol.array[n*3]=s.col[0]*e.light[0],this.aCol.array[n*3+1]=s.col[1]*e.light[1],this.aCol.array[n*3+2]=s.col[2]*e.light[2]}),this.mesh.count=this.items.length,this.mesh.instanceMatrix.needsUpdate=!0,this.aTile.needsUpdate=this.aAlpha.needsUpdate=this.aCol.needsUpdate=!0)}clear(){this.items=[],this.changed=!0,this.mesh.count=0}}});function fl(i,t,e,n,s,r){i.lineWidth=r,i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}function Jh(i,t,e,n,s,r,a){i.lineWidth=a,i.beginPath(),i.arc(t,e,n,s,r),i.stroke()}function Bg(i,t,e,n,s,r,a){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath(),a?i.fill():i.stroke()}function ep(i,t,e,n){i.beginPath(),i.moveTo(t,e+n*.55),i.bezierCurveTo(t-n*1.1,e-n*.1,t-n*.55,e-n*.95,t,e-n*.4),i.bezierCurveTo(t+n*.55,e-n*.95,t+n*1.1,e-n*.1,t,e+n*.55),i.fill()}function np(i,t,e,n,s){i.beginPath();for(let r=0;r<s*2;r++){let a=-Math.PI/2+r*Math.PI/s,o=r%2?n*.45:n;i.lineTo(t+Math.cos(a)*o,e+Math.sin(a)*o)}i.closePath(),i.fill()}function jh(i){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d");switch(n.fillStyle="#fff",n.strokeStyle="#fff",i){case"heart":ep(n,32,34,24);break;case"star":np(n,32,34,26,5);break;case"sparkle":np(n,32,32,28,4);break;case"bubble":n.lineWidth=5,n.beginPath(),n.arc(32,32,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(24,24,5,0,Math.PI*2),n.fill();break;case"leaf":n.beginPath(),n.ellipse(32,32,12,26,.6,0,Math.PI*2),n.fill();break;case"square":n.fillRect(14,20,36,24);break;case"ring":n.lineWidth=6,n.beginPath(),n.arc(32,32,26,0,Math.PI*2),n.stroke();break;default:{let r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.2,"rgba(255,255,255,0.9)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,64,64)}}return new Un(e)}var dl,tp,zg,Sa,pl=Ne(()=>{ln();dl=256,tp=128,zg=50,Sa=class{constructor(){this.canvas=document.createElement("canvas"),this.canvas.width=dl,this.canvas.height=tp,this.g=this.canvas.getContext("2d"),this.tex=new Un(this.canvas),this.tex.colorSpace=Re,this.key=""}draw(t,e,n,s){let r=Math.round(n*4)/4,a=`${t}|${e}|${r}|${s.map(h=>Math.round(h*20)).join(",")}`;if(a===this.key)return;this.key=a;let o=this.g;o.clearRect(0,0,dl,tp);let c=`rgb(${s.map(h=>Math.round(Math.min(1,h)*255)).join(",")})`;o.fillStyle=c,o.strokeStyle=c,o.shadowColor=c,o.shadowBlur=10,o.lineCap="round",o.lineJoin="round";let l=dl/2+r*14,u=tp/2+4,d=t==="cyclops"?[l]:[l-zg,l+zg],f=t==="cyclops"?1.6:1;if(e==="blink"&&t!=="shades"){d.forEach(h=>fl(o,h-18*f,u,h+18*f,u,9)),this.tex.needsUpdate=!0;return}if(e==="sleep"){d.forEach(h=>Jh(o,h,u-8,18*f,.15*Math.PI,.85*Math.PI,8)),o.font="bold 30px sans-serif",o.fillText("z",dl-40,34),o.font="bold 20px sans-serif",o.fillText("z",dl-22,18),this.tex.needsUpdate=!0;return}if(e==="ouch"){d.forEach((h,p)=>{let x=d.length===1||p===0?1:-1;o.lineWidth=9,o.beginPath(),o.moveTo(h-16*x,u-16),o.lineTo(h+12*x,u),o.lineTo(h-16*x,u+16),o.stroke()}),this.tex.needsUpdate=!0;return}if(e==="love"||e==="joy"&&t==="hearts"){d.forEach(h=>ep(o,h,u,30*f)),this.tex.needsUpdate=!0;return}if(e==="joy"&&t!=="starry"){d.forEach(h=>Jh(o,h,u+10,20*f,1.12*Math.PI,1.88*Math.PI,10)),this.tex.needsUpdate=!0;return}switch(t){case"happy":d.forEach(h=>Jh(o,h,u+12,20,1.15*Math.PI,1.85*Math.PI,10));break;case"sparkly":d.forEach(h=>{o.beginPath(),o.ellipse(h,u,22,27,0,0,Math.PI*2),o.fill(),o.save(),o.shadowBlur=0,o.globalCompositeOperation="destination-out",o.beginPath(),o.arc(h-7,u-9,7,0,Math.PI*2),o.fill(),o.beginPath(),o.arc(h+8,u+9,3.5,0,Math.PI*2),o.fill(),o.restore()});break;case"hearts":d.forEach(h=>ep(o,h,u,24));break;case"shades":o.save(),o.shadowBlur=0,o.fillStyle="#05070a",d.forEach(h=>Bg(o,h-34,u-20,68,38,12,!0)),o.fillRect(l-18,u-14,36,7),o.restore(),o.lineWidth=5,d.forEach(h=>{o.beginPath(),o.moveTo(h-20,u-8),o.lineTo(h-6,u-14),o.stroke()});break;case"kitty":d.forEach(h=>Jh(o,h,u+8,17,1.12*Math.PI,1.88*Math.PI,9)),o.lineWidth=6,o.beginPath(),o.moveTo(l-10,u+22),o.quadraticCurveTo(l-5,u+30,l,u+22),o.quadraticCurveTo(l+5,u+30,l+10,u+22),o.stroke();for(let h of[-1,1])for(let p of[-6,6])fl(o,l+h*92,u+12+p,l+h*122,u+8+p*1.6,4);break;case"pixel":o.shadowBlur=4,d.forEach(h=>{for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++)Math.abs(p)+Math.abs(x)<2&&o.fillRect(h+p*13-6,u+x*13-6,12,12)});break;case"starry":d.forEach(h=>np(o,h,u,e==="joy"?30:24,5));break;case"sleepy":d.forEach(h=>{o.beginPath(),o.ellipse(h,u+6,18,14,0,0,Math.PI),o.fill(),fl(o,h-22,u+4,h+22,u+4,7)});break;case"cyclops":o.beginPath(),o.ellipse(l,u,30,34,0,0,Math.PI*2),o.fill(),o.save(),o.shadowBlur=0,o.globalCompositeOperation="destination-out",o.beginPath(),o.arc(l+r*8,u+4,12,0,Math.PI*2),o.fill(),o.restore();break;default:d.forEach(h=>Bg(o,h-13,u-24,26,48,13,!0))}e==="turbo"&&t!=="shades"&&(o.lineWidth=8,d.forEach((h,p)=>{let x=d.length===1?0:p===0?1:-1;fl(o,h-22,u-34+x*6,h+22,u-34-x*6,8)})),e==="worried"&&t!=="shades"&&d.forEach((h,p)=>{let x=d.length===1?0:p===0?1:-1;fl(o,h-20,u-32-x*6,h+20,u-32+x*6,7)}),this.tex.needsUpdate=!0}}});function Oi(i,t,{silhouette:e=null,cast:n=!0}={}){let s=new Map,r=[];return i.traverse(a=>{a.isMesh&&r.push(a)}),r.forEach(a=>{a.castShadow=n,a.renderOrder=2;let o=s.get(a.material);if(o||(o=a.material.clone(),o.envMapIntensity=.55,Ag(o,t),s.set(a.material,o)),a.material=o,e){let c=new Gt(a.geometry,e);c.renderOrder=1,c.castShadow=!1,a.add(c)}}),s}function Vg(i,t,e=.75){let n=new Gt(new sn(1,1).rotateX(-Math.PI/2),new Fe({map:i,transparent:!0,depthWrite:!1,color:0,opacity:e}));return n.scale.setScalar(t),n.renderOrder=3,n}var dr,ti,N,Qn,Zh,Gg,QS,Qh,wa,eu,tw,ew,nw,vi,iw,ip,Hg,ml,tu,nu,sw,os,iu,ei,su=Ne(()=>{ln();Kh();ol();pl();dr=Math.PI*2,ti=(i,t)=>{let e=(t-i)%dr;return e>Math.PI&&(e-=dr),e<-Math.PI&&(e+=dr),e},N=(i,t)=>i+Math.random()*(t-i),Qn={x:0,z:0,hit:!1},Zh={x:0,z:0},Gg={depthFunc:zr,depthWrite:!1,transparent:!1,blending:Nc,blendSrc:Fo,blendDst:Oo};QS=new L(0,.115,-.075),Qh=new ut,wa=class{constructor(t,e,n){this.props=n,this.root=t.clone(!0),this.root.position.set(0,0,0),this.local={value:new ut(1,1,1)},this.sil=new Fe({color:new ut(.35,.85,1).multiplyScalar(.9),...Gg,opacity:.6}),this.mats=Oi(this.root,this.local,{silhouette:this.sil}),this.byName={};for(let r of this.mats.values())this.byName[r.name]=r;this.brushL=this.root.getObjectByName("VacBrushL"),this.brushR=this.root.getObjectByName("VacBrushR");let s=this.root.getObjectByName("VacStatus");this.ledMat=s.material.clone(),s.material=this.ledMat;for(let r of["VacEyeL","VacEyeR"]){let a=this.root.getObjectByName(r);a&&(a.visible=!1)}for(this.face=new Sa,this.faceMat=new Fe({map:this.face.tex,transparent:!0,depthWrite:!1,color:new ut(1.7,1.7,1.7)}),this.faceMesh=new Gt(new sn(.21,.105).rotateX(-Math.PI/2),this.faceMat),this.faceMesh.position.set(0,.0905,.072),this.faceMesh.renderOrder=3,this.body=new Te;this.root.children.length;)this.body.add(this.root.children[0]);this.root.add(this.body),this.body.add(this.faceMesh),this.hat=null,this.spin=null,this.shadow=Vg(e,.62,.8),this.look={paint:null,glow:[.25,.85,1],rainbow:!1,face:"classic"},this.configure({speed:1}),this.reset({x:1,z:1,rot:0})}dress({paint:t,glow:e,face:n,hat:s}){let r=this.byName.VacWhite,a=this.byName.VacDark;if(t&&r&&(r.color.set(t.body),r.metalness=t.metal||0,r.roughness=t.metal?.22:.32,a&&a.color.set(t.accent)),e&&(this.look.glow=e.color,this.look.rainbow=!!e.rainbow),n&&(this.look.face=n),s!==void 0){this.hat&&(this.body.remove(this.hat),this.hat=null,this.spin=null);let o=s&&s!=="none"&&this.props?this.props.getObjectByName("Hat_"+s):null;o&&(this.hat=o.clone(!0),this.hat.position.copy(QS),this.hat.rotation.set(0,0,0),this.hat.scale.setScalar(1),Oi(this.hat,this.local,{silhouette:this.sil}),this.spin=this.hat.getObjectByName("Hat_Propeller_Spin"),this.body.add(this.hat))}}configure(t){this.maxSpeed=1.3*(t.speed||1)}reset(t){this.x=t.x,this.z=t.z,this.heading=Pe.degToRad(t.rot||0),this.speed=0,this.angVel=0,this.vx=0,this.vz=0,this.battery=100,this.docked=!1,this.undockT=2,this.bumpT=0,this.blinkT=2,this.blink=0,this.squash=0,this.stuck=0,this.grip=1,this.y=0,this.pitch=0,this.air=null,this.ramp=null,this.mood="happy",this.moodT=0,this.turboOn=!1}setInput(t,e){this.undockT+=e;let n=Math.min(1,Math.hypot(t.x,t.y)),s=0;if(this.docked)if(n>.3&&this.battery>1)this.docked=!1,this.undockT=0;else{this.speed=0,this.vx=0,this.vz=0;return}if(n>.12&&this.battery>0&&this.stuck<=0){let a=Oh.x*t.x+Gf.x*t.y,o=Oh.z*t.x+Gf.z*t.y,c=Math.atan2(a,o),l=ti(this.heading,c),u=(t.turbo?9:7.5)*(.45+.55*this.grip),d=Math.sign(l)*Math.min(Math.abs(l),u*e);this.heading+=d,this.angVel=d/Math.max(e,.001);let f=Math.max(0,Math.cos(l));s=this.maxSpeed*(t.turbo?1.45:1)*n*f*f}else this.angVel*=.8;let r=(s>this.speed?t.turbo?6:3.5:6)*(.35+.65*this.grip);this.speed+=Pe.clamp(s-this.speed,-r*e,r*e)}move(t,e,n,s,r,a=null){if(this.docked)return;this.stuck>0&&(this.stuck-=t,this.speed=0);let o=1-Math.exp(-t*(2.2+58*this.grip*this.grip));this.vx+=(Math.sin(this.heading)*this.speed-this.vx)*o,this.vz+=(Math.cos(this.heading)*this.speed-this.vz)*o,a&&(this.vx+=a.x*t,this.vz+=a.z*t);let c=this.x+this.vx*t,l=this.z+this.vz*t;Rn(c,l,pe,e,n,s,Qn);let u=Math.hypot(Qn.x-c,Qn.z-l);this.x=Qn.x,this.z=Qn.z,this.bumpT-=t;let d=Math.hypot(this.vx,this.vz);Qn.hit&&u>.004&&(d>.55&&this.bumpT<=0&&(this.bumpT=.35,r.push({type:"bump",strength:d}),this.speed*=.25,this.squash=1,this.mood="ouch",this.moodT=.7),this.vx*=.5,this.vz*=.5)}tryDock(t){if(this.docked||this.undockT<1.2)return!1;let e=this.x-t.sx,n=this.z-t.sz;return e*e+n*n<.17*.17&&this.speed<1?(this.docked=!0,this.speed=0,this.vx=0,this.vz=0,!0):!1}visuals(t,e,n,s){this.docked&&s.dock&&(this.x+=(s.dock.sx-this.x)*Math.min(1,t*8),this.z+=(s.dock.sz-this.z)*Math.min(1,t*8),this.heading+=ti(this.heading,s.dock.heading)*Math.min(1,t*6)),this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(-this.pitch,this.heading,0,"YXZ"),this.shadow.position.set(this.x,.004,this.z),this.shadow.scale.setScalar(.62*(1-Math.min(.45,this.y*.9))),this.shadow.material.opacity=.8*(1-Math.min(.6,this.y*1.4));let r=(this.speed>.05||n?n?48:22:3)*t;this.brushL&&(this.brushL.rotation.y+=r),this.brushR&&(this.brushR.rotation.y-=r),this.spin&&(this.spin.rotation.y+=t*(6+this.speed*14+(n?20:0))),this.squash=Math.max(0,this.squash-t*4);let a=this.speed>.05?Math.sin(e*90)*.0012:0;this.body.position.y=a+(n?Math.sin(e*140)*.0015:0);let o=Math.sin(this.squash*Math.PI)*.12;this.body.scale.set(1+o*.5,1-o,1+o*.5);let c=this.stuck>0?Math.sin(e*40)*.08:0;this.body.rotation.z=Pe.clamp(-this.angVel*.012,-.05,.05)+c,this.body.rotation.x=Pe.clamp(this.speed*.02,0,.04)+(n?.02:0);let l=this.look.glow;this.look.rainbow&&(Qh.setHSL(e*.15%1,.85,.6),l=[Qh.r,Qh.g,Qh.b]);let u=this.battery,d=u>50?l:u>20?[1,.65,.15]:[1,.18,.12],f=this.docked?.55+.45*Math.sin(e*3):u<=20?.4+.6*(Math.sin(e*9)>0?1:0):1;this.ledMat.emissive.setRGB(d[0],d[1],d[2]),this.ledMat.emissiveIntensity=6*f,this.sil.color.setRGB(l[0]*.8,l[1]*.8,l[2]*.8),this.blinkT-=t,this.blinkT<0&&(this.blink=.13,this.blinkT=N(2,5)),this.blink=Math.max(0,this.blink-t),this.moodT-=t;let h="normal";this.docked&&s.sleepy?h="sleep":this.moodT>0?h=this.mood==="ouch"?"ouch":this.mood==="love"?"love":this.mood==="joy"?"joy":"normal":this.stuck>0?h="ouch":n?h="turbo":u<=20&&(h="worried"),(h==="normal"||h==="worried"||h==="turbo")&&this.blink>0&&(h="blink");let p=u>20?l:[1,.45,.35];this.face.draw(this.look.face,h,Pe.clamp(this.angVel*.25,-1,1),p)}},eu=class{constructor(t,e,n,s=.2,r=.1){this.W=t,this.D=e,this.cell=r,this.gw=Math.ceil(t/r),this.gh=Math.ceil(e/r),this.block=new Uint8Array(this.gw*this.gh);for(let a=0;a<this.gh;a++)for(let o=0;o<this.gw;o++)this.block[a*this.gw+o]=Qf((o+.5)*r,(a+.5)*r,s,n,t,e)?1:0}ok(t,e){let n=Math.floor(t/this.cell),s=Math.floor(e/this.cell);return n>=0&&s>=0&&n<this.gw&&s<this.gh&&!this.block[s*this.gw+n]}randomFree(t=null,e=99,n=0){for(let s=0;s<200;s++){let r=N(.3,this.W-.3),a=N(.3,this.D-.3);if(this.ok(r,a)){if(t){let o=Math.hypot(r-t.x,a-t.z);if(o>e||o<n)continue}return{x:r,z:a}}}return null}nearestFree(t,e){if(this.ok(t,e))return{x:t,z:e};for(let n=.1;n<2;n+=.1)for(let s=0;s<dr;s+=.4){let r=t+Math.cos(s)*n,a=e+Math.sin(s)*n;if(this.ok(r,a))return{x:r,z:a}}return{x:t,z:e}}los(t,e){let n=Math.hypot(e.x-t.x,e.z-t.z),s=Math.ceil(n/(this.cell*.5));for(let r=1;r<s;r++){let a=r/s;if(!this.ok(t.x+(e.x-t.x)*a,t.z+(e.z-t.z)*a))return!1}return!0}path(t,e){let{gw:n,gh:s,cell:r}=this,a=Math.floor(t.z/r)*n+Math.floor(t.x/r),o=Math.floor(e.z/r)*n+Math.floor(e.x/r);if(a<0||o<0||a>=n*s||o>=n*s||this.block[o])return null;let c=new Float32Array(n*s).fill(1/0),l=new Int32Array(n*s).fill(-1),u=[[0,a]];c[a]=0;let d=o%n,f=o/n|0,h=T=>{u.push(T);let v=u.length-1;for(;v>0;){let w=v-1>>1;if(u[w][0]<=u[v][0])break;[u[w],u[v]]=[u[v],u[w]],v=w}},p=()=>{let T=u[0],v=u.pop();if(u.length){u[0]=v;let w=0;for(;;){let I=w*2+1,C=I+1,P=w;if(I<u.length&&u[I][0]<u[P][0]&&(P=I),C<u.length&&u[C][0]<u[P][0]&&(P=C),P===w)break;[u[P],u[w]]=[u[w],u[P]],w=P}}return T},x=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],m=!1,g=0;for(;u.length&&g++<2e4;){let[,T]=p();if(T===o){m=!0;break}let v=T%n,w=T/n|0;for(let[I,C,P]of x){let k=v+I,V=w+C;if(k<0||V<0||k>=n||V>=s)continue;let D=V*n+k;if(this.block[D]||I&&C&&(this.block[w*n+k]||this.block[V*n+v]))continue;let W=c[T]+P;W<c[D]&&(c[D]=W,l[D]=T,h([W+Math.hypot(k-d,V-f),D]))}}if(!m)return null;let _=[];for(let T=o;T!==-1&&T!==a;T=l[T])_.push({x:(T%n+.5)*r,z:((T/n|0)+.5)*r});_.reverse(),_[_.length-1]={x:e.x,z:e.z};let M=[],y=t,E=0;for(;E<_.length;){let T=_.length-1;for(;T>E&&!this.los(y,_[T]);)T--;M.push(_[T]),y=_[T],E=T+1}return M}},tw={cat:{prefix:"Cat",r:.19,walk:.55,run:1.9,legSwing:.7,stride:9,height:1,drop:.07},dog:{prefix:"Dog",r:.24,walk:.85,run:1.75,legSwing:.65,stride:7.5,height:1,drop:.11}},ew=[[.25,.75,0,.5],[0,.5,.5,0],[0,.12,.55,.67]],nw={cat:[["groom",3.2,3],["look",1.8,2],["stretch",2,1],["flick",.9,2]],dog:[["scratch",1.7,2],["sniff",2.2,3],["look",1.6,2]]},vi=(i,t,e)=>Math.max(t,Math.min(e,i)),iw=(i,t,e=.25)=>vi(Math.min(i/e,(t-i)/e),0,1),ip=new gn,Hg=new qn(0,0,0,"YXZ"),ml=new L,tu=new L,nu=class{constructor(t,e,n,s,r){this.kind=t,this.cfg=tw[t],this.root=e.clone(!0),this.local={value:new ut(1,1,1)};let a=new Fe({color:new ut(1,.7,.35).multiplyScalar(.7),...Gg,opacity:.5}),o=Oi(this.root,this.local,{silhouette:a});this.mudMats=[...o.values()].filter(u=>u.name==="DogMud"),this.mudCol=new ut(.2,.11,.05),this.cleanCol=new ut(.6,.36,.16);let c=this.cfg.prefix;for(this.legs=["FL","FR","BL","BR"].map(u=>this.root.getObjectByName(c+"Leg"+u)),this.head=this.root.getObjectByName(c+"Head"),this.tail=this.root.getObjectByName(c+"Tail"),this.body=new Te;this.root.children.length;)this.body.add(this.root.children[0]);this.root.add(this.body),this.shadowSize=t==="dog"?.85:.6,this.shadow=Vg(n,this.shadowSize,.6),this.nav=s,this.level=r,this.x=0,this.z=0,this.heading=0,this.speed=0,this.path=null,this.state="idle",this.stateT=1,this.phase=0,this.shedT=N(3,6),this.muddy=0,this.lastStep=0,this.visible=!0,this.mess=0,this.calm=!1,this.headLook=0,this.swat=0,this.shake=0,this.sit=0,this.torso=this.root.getObjectByName(c+"Body"),this.ears=["L","R"].map(u=>this.root.getObjectByName(c+"Ear"+u)||null),this.tailSegs=[this.tail,this.root.getObjectByName(c+"Tail2"),this.root.getObjectByName(c+"Tail3")].filter(Boolean),this.tailMeshes=this.tailSegs.map(u=>u.children.find(d=>d.isMesh)||null);for(let u of[this.head,this.body,...this.tailSegs,...this.ears])u&&(u.rotation.order="YXZ");let l=u=>this.legs[u]?this.legs[u].position:new L;this.hip={fz:l(0).z,bz:l(2).z,by:l(2).y},this.prevHeading=0,this.turn=0,this.lean=0,this.lie=0,this.stepAmp=0,this.prevSpeed=0,this.acc=0,this.bodyY=0,this.bodyVY=0,this.bodyAY=0,this.curious=0,this.tiltSide=1,this.act=null,this.actT=N(2,5),this.look={y:0,x:0},this.lookT=N(1,3),this.tailPh=N(0,dr),this.flick=9,this.flickT=N(2,5),this.earSp=[{x:0,vx:0,z:0,vz:0},{x:0,vx:0,z:0,vz:0}],this.twitch=[9,9],this.twitchT=N(1,4)}perk(){this.curious=1,this.tiltSide=Math.random()<.5?-1:1,this.act=null}place(t,e,n=0){this.x=t,this.z=e,this.heading=n}goTo(t,e){let n=this.inside(t)?this.nav.nearestFree(t.x,t.z):t,s=this.inside(this)?this.nav.path(this,n):[n];return!s||!s.length?!1:(this.path=s,this.moveSpeed=e,!0)}inside(t){return t.z>.05}followPath(t,e){if(!this.path||!this.path.length)return this.speed*=Math.max(0,1-t*6),!0;let n=this.path[0],s=n.x-this.x,r=n.z-this.z;if(Math.hypot(s,r)<.08)return this.path.shift(),!this.path.length;let o=Math.atan2(s,r),c=ti(this.heading,o);this.heading+=Math.sign(c)*Math.min(Math.abs(c),6*t);let l=Math.max(.15,Math.cos(c));return this.speed+=(this.moveSpeed*l-this.speed)*Math.min(1,t*5),this.x+=Math.sin(this.heading)*this.speed*t,this.z+=Math.cos(this.heading)*this.speed*t,!1}animate(t,e){let n=this.cfg,s=this.kind==="dog",r=this.state,a=it=>Math.min(1,t*it),o=t>1e-4?1/t:0,c=ti(this.prevHeading,this.heading);this.prevHeading=this.heading,this.turn+=(vi(c*o,-12,12)-this.turn)*a(8),this.acc+=(vi((this.speed-this.prevSpeed)*o,-8,8)-this.acc)*a(6),this.prevSpeed=this.speed;let l=this.speed/n.walk,u=this.speed>.05,d=vi((l-1.5)/.6,0,1),f=vi((l-1.05)/.35,0,1)*(1-d),h=1-d-f,p=u||Math.abs(this.turn)>.7;this.stepAmp+=((p?1:0)-this.stepAmp)*a(7),this.phase+=t*(n.stride*(l<1?Math.max(l,u?.35:0):Math.min(2.2,1+(l-1)*.5))+(u?0:Math.abs(this.turn)*1.6));let x=n.legSwing*Math.min(1,Math.max(l,.4))*(1+.3*d)*this.stepAmp;this.lie+=((this.sleep?1:0)-this.lie)*a(2.5);let m=this.lie,g=this.sit*(1-m);this.curious=Math.max(0,this.curious-t*.7);let _=["aim","shake","shakeWarn","flee","enter","exitOut","outside"].includes(r)||this.sleep||!this.visible||this.swat>0;if(this.act){this.act.a+=t;let it=this.act;(it.a>=it.dur||_||u&&!(it.name==="sniff"&&l<1.2)||it.name==="stretch"&&u)&&(this.act=null)}else if(!_&&(!u||s&&l<1.2)&&(this.actT-=t,this.actT<=0)){this.actT=N(2.5,6);let it=nw[this.kind].filter(([H])=>H==="groom"||H==="scratch"?this.sit>.6:H==="sniff"?!0:!u),yt=it.reduce((H,ot)=>H+ot[2],0),Ht=Math.random()*yt;for(let H of it)if(Ht-=H[2],Ht<=0){this.act={name:H[0],dur:H[1],a:0,side:Math.random()<.5?-1:1};break}this.act&&this.act.name==="look"&&(this.look.y=N(.45,.85)*this.act.side,this.look.x=N(-.2,.15),this.lookT=this.act.dur),this.act&&this.act.name==="flick"&&(this.flick=0)}let M=this.act,y=M?iw(M.a,M.dur):0,E=M?M.name:"",T=E==="stretch"?y:0,[v,w,I,C]=this.legs,P=r==="shake"?Math.min(1,this.shake*2.5):0,k=r==="shakeWarn"?1:0,V=-.42*g*(1-T),D=Math.sin(-V)*(this.hip.fz-this.hip.bz)*.95;for(let it=0;it<4;it++){let yt=this.legs[it];if(!yt)continue;let Ht=it>=2,H=0,ot=0,ht=[h,f,d];for(let jt=0;jt<3;jt++){if(ht[jt]<.001)continue;let Yt=this.phase+ew[jt][it]*dr;H-=ht[jt]*Math.sin(Yt),ot+=ht[jt]*Math.max(0,Math.cos(Yt))}H*=x,ot*=this.stepAmp*Math.min(1,l+.3)*(1-m);let dt;Ht?dt=-1.15*g*(1-T)-1.35*m:dt=-V-1.45*m-1.25*T;let mt=(it%2?1:-1)*.12*k;it===1&&this.swat>0&&(dt=-1.6*Math.sin(Math.min(1,this.swat)*Math.PI),H=0),it===1&&E==="groom"&&(dt+=y*(-1.55+.12*Math.sin(e*10)-dt),H*=1-y),it===3&&E==="scratch"&&(dt+=y*(-1.5+.38*Math.sin(e*30)-dt),H*=1-y,mt+=.25*y);let Zt=dt+H;yt.rotation.x+=(Zt-yt.rotation.x)*a(22),yt.rotation.z+=(mt-yt.rotation.z)*a(10);let Ft=(1-.16*ot)*(1-.18*m)*(Ht?1-.2*g:1);yt.scale.y+=(Ft-yt.scale.y)*a(20)}let W=d*Math.min(1,l/2),$=u?(1-Math.cos(2*this.phase))*.5*.011*(h+f)*Math.min(1,l):0;$+=(.5+.5*Math.sin(this.phase))*.022*W;let G=V+Math.sin(this.phase+.6)*.13*W+vi(-this.acc*.025,-.12,.12),lt=Math.sin(this.phase)*.035*h*Math.min(1,l)*this.stepAmp,K=0;this.lean+=(vi(-this.turn*Math.min(this.speed,1.6)*.09,-.28,.28)-this.lean)*a(6),lt+=this.lean;let tt=0;if(r==="aim"){$-=.018,G+=.09;let it=Math.min(1,Math.max(0,this.stateT<.8?1:0));K+=Math.sin(e*22)*.07*it,tt=1}r==="flee"&&($-=.012),k&&($-=.016,G+=.05),s&&r==="happy"&&(K+=Math.sin(e*15)*.08*(1-g*.6),tt=1),P&&(lt+=Math.sin(e*46)*.34*P,K+=Math.sin(e*46+1.3)*.07*P),G+=.32*T,G*=1-m,$-=m*n.drop+D*(1-m);let rt=($-this.bodyY)*o;this.bodyAY+=(vi((rt-this.bodyVY)*o,-60,60)-this.bodyAY)*a(20),this.bodyVY=rt,this.bodyY=$;let Dt=Math.max(g,T);if(ml.set(0,this.hip.by*Dt,this.hip.bz*Dt+this.hip.fz*tt*(1-Dt)),Hg.set(G,K,lt,"YXZ"),ip.setFromEuler(Hg),this.body.quaternion.copy(ip),tu.copy(ml).applyQuaternion(ip),this.body.position.set(ml.x-tu.x,ml.y-tu.y+$,ml.z-tu.z),this.torso){let it=this.sleep?Math.sin(e*1.4)*.026:(!s&&r==="happy"?Math.sin(e*30)*.006:0)+Math.sin(e*(u?4:2.3))*.012;this.torso.scale.set(1+it*.6,1+it,1)}if(this.head){this.lookT-=t,this.lookT<=0&&(this.lookT=N(1.2,3.5),Math.random()<.4?(this.look.y=0,this.look.x=0):(this.look.y=u?N(-.25,.25):N(-.6,.6),this.look.x=N(-.15,.2)));let it=Math.abs(this.headLook)>.01?this.headLook:this.look.y,yt=this.look.x*(u?.5:1)-G*.75,Ht=this.curious*.38*this.tiltSide;it+=vi(this.turn*.1,-.35,.35),this.sleep&&(yt=.5*m+.04*Math.sin(e*1.4),it=.3*m,Ht=.12*m),r==="aim"&&(yt=.12,it=0,Ht=0),k&&(yt=.22,it=0),s&&r==="happy"&&(yt=-.18-G*.5,Ht+=Math.sin(e*1.6)*.12),r==="flee"&&(yt=.08),E==="sniff"&&(yt+=y*(.5+.05*Math.sin(e*18)-yt),it+=y*(.35*Math.sin(e*1.8)-it)),E==="groom"&&(yt+=y*(.38+.07*Math.sin(e*10)-yt),Ht+=y*(.22-Ht),it+=y*(.15-it)),E==="scratch"&&(Ht+=y*(-.42-Ht),it+=y*(.2-it),yt+=y*(.08-yt)),E==="stretch"&&(yt+=y*(-.35-yt));let H=a(this.swat>0?14:7);this.head.rotation.y+=(it-this.head.rotation.y)*H,this.head.rotation.x+=(yt-this.head.rotation.x)*H,this.head.rotation.z+=(Ht-this.head.rotation.z)*H,P&&(this.head.rotation.z+=Math.sin(e*46+.9)*.45*P,this.head.rotation.y+=Math.sin(e*46+2.2)*.12*P)}let Ct,Y,ft,Rt=0,kt=0,_t=1;s?(this.sleep?(Ct=-1,Y=.04,ft=1,Rt=.55):r==="happy"?(Ct=.12,Y=.85,ft=17):P?(Ct=-.3,Y=0,ft=0):k?(Ct=-.65,Y=.04,ft=4):g>.5?(Ct=-.95,Y=.55,ft=9):u&&l>1.5?(Ct=-.6,Y=.22,ft=13):u?(Ct=-.25,Y=.42,ft=10):(Ct=-.35,Y=.32,ft=6),this.curious>.5&&(Y*=.2,Ct-=.15)):(this.sleep?(Ct=-1.25,Y=.03,ft=.8,Rt=.75):r==="flee"?(Ct=.05,Y=.05,ft=6,_t=1.4):r==="aim"?(Ct=-1.15,Y=.06,ft=3,kt=.55):r==="happy"?(Ct=.08,Y=.12,ft=2,kt=0):u?(Ct=-.05,Y=.12,ft=2.6):g>.5?(Ct=-1.2,Y=.32,ft=1.6,Rt=.3):(Ct=-.55,Y=.28,ft=1.8),E==="stretch"&&(Ct+=y*(.1-Ct))),this.tailPh+=t*ft,this.flickT-=t,this.flickT<=0&&(this.flickT=N(2.5,6),!u&&!this.sleep&&(this.flick=0)),this.flick+=t;let Vt=this.flick<.6?Math.sin(this.flick*26)*Math.exp(-this.flick*6)*.7:0,xe=this.tailSegs.length;for(let it=0;it<xe;it++){let yt=this.tailSegs[it],Ht=it===xe-1,H,ot;xe===1?(H=Y*Math.sin(this.tailPh)+Rt+Vt*.5+(P?Math.sin(e*46+2.5)*.7*P:0),ot=Ct+(r==="aim"?Math.sin(e*11)*.06:0)):(H=Y*Math.sin(this.tailPh-it*.9)*(.55+.35*it)+Rt*(it?.6:.4)+(Ht?Vt+kt*Math.sin(e*11)*.5:0)+(P?Math.sin(e*46+2.5-it)*.6*P:0),ot=it===0?Ct:(r==="happy"&&Ht?.5:0)+(this.sleep?-.25:0));let ht=a(ft>8?30:10);yt.rotation.y+=(H-yt.rotation.y)*ht,yt.rotation.x+=(ot-yt.rotation.x)*a(6);let dt=this.tailMeshes[it];if(dt){let mt=dt.scale.x+(_t-dt.scale.x)*a(8);dt.scale.set(mt,1,1+(mt-1)*.6)}}if(this.ears[0]||this.ears[1]){this.twitchT-=t,this.twitchT<=0&&(this.twitchT=N(1.5,5),!s&&!u&&(this.twitch[Math.random()<.5?0:1]=0));for(let it=0;it<2;it++){let yt=this.ears[it];if(!yt)continue;let Ht=it?1:-1;if(this.twitch[it]+=t,s){let H=this.earSp[it],ot=this.curious,ht=.45*Math.min(1,this.speed/n.run)+.15*m-.35*ot,dt=.08+.2*ot;H.vx+=(-70*(H.x-ht)-7*H.vx-this.bodyAY*.25+this.acc*.6)*t,H.x+=H.vx*t,H.vz+=(-70*(H.z-dt)-7*H.vz+this.turn*Ht*.8+this.bodyAY*.12)*t,H.z+=H.vz*t;let mt=H.z+(P?(.5+.5*Math.sin(e*46+it*Math.PI))*.9*P:0);yt.rotation.x=vi(H.x,-.6,.9),yt.rotation.z=Ht*vi(mt,-.3,1.1)}else{let H=.08*this.curious,ot=0,ht=this.headLook*.3;(r==="flee"||P)&&(H=-.7,ot=.5),r==="aim"&&(H=.18),this.sleep&&(H=-.15,ot=.25),r==="happy"&&(H=-.1,ot=.15);let dt=this.twitch[it]<.35?Math.sin(this.twitch[it]*18)*.5:0,mt=a(12);yt.rotation.x+=(H-yt.rotation.x)*mt,yt.rotation.y+=(ht-yt.rotation.y)*mt,yt.rotation.z+=(-Ht*(ot+dt)-yt.rotation.z)*mt}}}if(this.mudMats.length){let it=Math.min(1,this.muddy*1.4);for(let yt of this.mudMats)yt.color.copy(this.cleanCol).lerp(this.mudCol,it)}this.root.position.set(this.x,0,this.z),this.root.rotation.y=this.heading,this.root.visible=this.visible,this.shadow.visible=this.visible&&this.z>0,this.shadow.position.set(this.x,.004,this.z),this.shadow.scale.setScalar(this.shadowSize*(1+m*.15))}},sw={dustbunny:"DustBunny",cereal:"Cereal",fur:"Fur",leaf:"Leaf",sock:"Sock",popcorn:"Popcorn",confetti:"Confetti",soil:"Soil",tennisball:"TennisBall",crumb:"Crumb",tp:"TPSheet",brick:"Brick",paper:"Paper",bolt:"Bolt"},os={dustbunny:{pts:10},cereal:{pts:10},fur:{pts:10},leaf:{pts:10},popcorn:{pts:10},confetti:{pts:5},soil:{pts:10},crumb:{pts:8},tennisball:{pts:40,big:!0},sock:{pts:60,turbo:!0,big:!0},tp:{pts:8,flutter:!0},brick:{pts:12},paper:{pts:10,flutter:!0},bolt:{pts:12}},iu=class{constructor(t,e=120){this.items=[],this.meshes={},this._m=new Jt,this._q=new gn,this._e=new qn,this._s=new L,this._p=new L;for(let[n,s]of Object.entries(sw)){let r=t.getObjectByName(s);if(!r)continue;r.updateMatrixWorld(!0);let a,o,c=new Jt().copy(r.matrixWorld).invert();if(r.traverse(u=>{u.isMesh&&!a&&(a=u.geometry.clone().applyMatrix4(new Jt().multiplyMatrices(c,u.matrixWorld)),o=u.material.clone())}),!a)continue;o.envMapIntensity=.3;let l=new pi(a,o,e);l.count=0,l.castShadow=!0,l.frustumCulled=!1,l.renderOrder=2,l.instanceColor=new Dn(new Float32Array(e*3).fill(1),3),this.meshes[n]=l}this.group=new Te,Object.values(this.meshes).forEach(n=>this.group.add(n))}has(t){return!!this.meshes[t]}add(t,e,n,s={}){this.meshes[t]||(t="dustbunny");let r={type:t,x:e,z:n,y:s.y||0,vx:s.vx||0,vy:s.vy||0,vz:s.vz||0,rot:N(0,dr),tilt:t==="sock"||t==="tennisball"?0:N(-.3,.3),s:s.s||N(.85,1.2),state:s.vy||s.y?"fall":"rest",t:0,light:[1,1,1],tint:s.tint||null,pop:s.pop?0:1,touchCD:0};this.items.push(r),r.state==="rest"&&this.fixSpot&&this.fixSpot(r)}get remaining(){return this.items.filter(t=>t.state!=="gone"&&t.state!=="suck").length}update(t,e){let{vac:n,colliders:s,W:r,D:a}=e,o=e.reach,c=o+(e.magnet||0);for(let l of this.items){if(l.pop<1&&(l.pop=Math.min(1,l.pop+t*5)),l.touchCD-=t,(e.wind||e.windAt)&&l.state!=="suck"&&l.type!=="sock"&&l.type!=="tennisball"&&l.type!=="bolt"){let u=e.wind;e.windAt&&(Zh.x=u?u.x:0,Zh.z=u?u.z:0,e.windAt(l.x,l.z,Zh),u=Zh);let d=os[l.type]&&os[l.type].flutter?2.2:l.type==="brick"?.3:1.4;(u.x||u.z)&&(l.vx+=u.x*t*d,l.vz+=u.z*t*d),l.state==="rest"&&Math.hypot(u.x,u.z)*d>.42&&(l.state="slide")}if(l.state==="fall")os[l.type]&&os[l.type].flutter?(l.vy=Math.max(-.45,l.vy-3*t),l.ft=(l.ft||Math.random()*6)+t,l.vx+=Math.cos(l.ft*5)*t*1.6,l.vz+=Math.sin(l.ft*3.7)*t*.8,l.vx*=1-t*1.2,l.vz*=1-t*1.2,l.tilt=Math.sin(l.ft*5)*.5):l.vy-=9.8*t,l.x+=l.vx*t,l.z+=l.vz*t,l.y+=l.vy*t,l.rot+=t*8,l.y<=0&&(l.y=0,Math.abs(l.vy)>1.2?(l.vy*=-.3,l.vx*=.5,l.vz*=.5):(l.state="slide",l.vy=0,os[l.type]&&os[l.type].flutter&&(l.tilt=0))),Rn(l.x,l.z,.04,s,r,a,Qn),l.y<1&&(l.x=Qn.x,l.z=Qn.z);else if(l.state==="slide"){l.x+=l.vx*t,l.z+=l.vz*t;let u=l.type==="tennisball"?1.2:l.type==="bolt"||l.type==="brick"?4:6;l.vx*=Math.max(0,1-t*u),l.vz*=Math.max(0,1-t*u),l.type==="tennisball"&&(l.rot+=Math.hypot(l.vx,l.vz)*t*20),Rn(l.x,l.z,.05,s,r,a,Qn),Qn.hit&&l.type==="tennisball"&&(l.vx*=-.6,l.vz*=-.6),l.x=Qn.x,l.z=Qn.z,Math.hypot(l.vx,l.vz)<.02&&(l.state="rest",this.fixSpot&&this.fixSpot(l))}if((l.state==="rest"||l.state==="slide")&&n&&e.canCollect&&!n.docked){let u=l.x-n.x,d=l.z-n.z,f=u*u+d*d,h=os[l.type]||{},p=h.turbo&&!e.turbo;if(f<o*o)if(p){l.touchCD<=0&&(l.touchCD=1.2,e.onTouch&&e.onTouch(l));let x=Math.sqrt(f)||1;l.vx=u/x*.6,l.vz=d/x*.6,l.state="slide"}else l.state="suck",l.t=0,l.sx=l.x,l.sz=l.z,e.onCollect&&e.onCollect(l);else if(!p&&c>o&&f<c*c&&!h.big){let x=Math.sqrt(f),m=1.8+(c-x)*2;l.x-=u/x*m*t,l.z-=d/x*m*t,l.rot+=t*6}}l.state==="suck"&&(l.t+=t/.16,l.x=l.sx+(n.x-l.sx)*l.t,l.z=l.sz+(n.z-l.sz)*l.t,l.y=Math.sin(l.t*Math.PI)*.03,l.t>=1&&(l.state="gone")),e.probe&&e.probe.sample(l.x,l.z,l.light)}this.items=this.items.filter(l=>l.state!=="gone"),this.render()}render(){let t={};for(let e in this.meshes)t[e]=0;for(let e of this.items){let n=this.meshes[e.type];if(!n)continue;let s=t[e.type]++;if(s>=n.instanceMatrix.count)continue;let r=e.s*(e.state==="suck"?1-e.t:1)*(.3+.7*e.pop);this._e.set(e.tilt,e.rot,e.state==="fall"?e.rot*.7:0),this._q.setFromEuler(this._e),this._m.compose(this._p.set(e.x,e.y,e.z),this._q,this._s.set(r,r,r)),n.setMatrixAt(s,this._m);let a=e.tint||[1,1,1];n.instanceColor.setXYZ(s,e.light[0]*a[0],e.light[1]*a[1],e.light[2]*a[2])}for(let e in this.meshes){let n=this.meshes[e];n.count=Math.min(t[e],n.instanceMatrix.count),n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0}}clear(){this.items=[]}},ei=class{constructor(t,e=600,{additive:n=!1,size:s=6,color:r=[1,1,1],gravity:a=.3}={}){this.max=e,this.gravity=a,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.p=[];let o=new Ue;o.setAttribute("position",new Qe(this.pos,3)),o.setAttribute("color",new Qe(this.col,4)),this.mat=new Ss({size:s,sizeAttenuation:!1,map:t,transparent:!0,depthWrite:!1,vertexColors:!0,blending:n?On:Ts,color:new ut(...r)}),this.points=new Ks(o,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=6,o.setDrawRange(0,0)}emit(t,e,n,s,r,a,o,c=[1,1,1],l=null,u=1){this.p.length>=this.max&&this.p.shift(),this.p.push({x:t,y:e,z:n,vx:s,vy:r,vz:a,life:o,age:0,c,target:l,a:u})}update(t){let e=0;for(let s of this.p)if(s.age+=t,s.target){let r=Math.min(1,t*9);s.x+=(s.target.x-s.x)*r,s.z+=(s.target.z-s.z)*r,s.y+=(.06-s.y)*r}else s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.vy-=this.gravity*t;this.p=this.p.filter(s=>s.age<s.life);for(let s of this.p){let r=1-s.age/s.life;this.pos[e*3]=s.x,this.pos[e*3+1]=s.y,this.pos[e*3+2]=s.z,this.col[e*4]=s.c[0],this.col[e*4+1]=s.c[1],this.col[e*4+2]=s.c[2],this.col[e*4+3]=r*(s.a??1),e++}let n=this.points.geometry;n.attributes.position.needsUpdate=!0,n.attributes.color.needsUpdate=!0,n.setDrawRange(0,e)}clear(){this.p=[]}}});function rp(i,t,e=14){return new Gt(new Mo(i.map(([n,s])=>new at(n,s)),e),t)}function un(i,t,e,n,s=0,r=0,a=0){let o=new Gt(new $n(i,t,e),n);return o.position.set(s,r+t/2,a),o}function Je(i,...t){let e=new Te;return e.name=i,t.forEach(n=>e.add(n)),e}function Wg(i){let t=new jr([new at(-.35,0),new at(.35,0),new at(.35,.16)]),e=new vo(t,{depth:.5,bevelEnabled:!1}).translate(0,0,-.25).rotateY(-Cn);return new Gt(e,ve(i,.6))}function fr(i,t){let e=i.getObjectByName(t),n;return e?(n=e.clone(!0),n.position.set(0,0,0),n.rotation.set(0,0,0),n.scale.set(1,1,1)):n=(ow[t]||(()=>un(.1,.1,.1,ve(16711935))))(),n}var zn,ki,Cn,rw,Oe,Me,Ta,aw,pr,sp,ve,ow,Ps,lw,ru,Xg=Ne(()=>{ln();Kh();su();zn=Math.PI*2,ki=Math.PI/180,Cn=Math.PI/2,rw=6.5,Oe={x:0,z:0,hit:!1},Me=[0,0,0],Ta=[[.95,.3,.3],[.25,.55,.95],[1,.8,.2],[.35,.8,.4],[.75,.45,.95],[1,.55,.2]],aw=[[1,.55,.7],[1,.85,.35],[.95,.45,.5]],pr=i=>i[Math.random()*i.length|0],sp=Pe.clamp,ve=(i,t=.5,e=0)=>new xn({color:i,roughness:t,metalness:e});ow={Skittle:()=>rp([[0,0],[.026,0],[.034,.05],[.03,.08],[.016,.105],[.019,.135],[.012,.16],[0,.16]],ve(15921128,.25)),Can:()=>Je("",new Gt(new Hn(.0375,.0375,.11,16).translate(0,.055,0),ve(pr([14240314,3832793,4173402]),.35,.3))),TPRoll:()=>new Gt(new Hn(.055,.055,.1,16).rotateZ(Cn).translate(0,.055,0),ve(16513782,.9)),Basket:()=>Je("",un(.5,.3,.35,ve(7315416,.6)),un(.44,.08,.3,ve(15392976,.9),0,.28,0)),Toolbox:()=>Je("",un(.45,.18,.2,ve(13119530,.35,.4)),un(.2,.04,.02,ve(2236962,.4,.5),0,.18,0)),VaseStand:()=>{let i=Je("VaseStand_Base",rp([[0,0],[.12,0],[.12,.02],[.04,.04],[.035,.42],[.12,.43],[.12,.45],[0,.45]],ve(9067061,.6))),t=Je("VaseStand_Vase",rp([[0,0],[.05,0],[.07,.07],[.04,.16],[.05,.2],[0,.2]],ve(3897520,.2))),e=new Gt(new So(.07,10,8).translate(0,.25,0),ve(15764136,.7));return t.add(e),t.position.y=.45,Je("",i,t)},OfficeChair:()=>{let i=Je("OfficeChair_Base",un(.56,.06,.08,ve(2236962,.4)),un(.08,.06,.56,ve(2236962,.4))),t=Je("OfficeChair_Top",new Gt(new Hn(.025,.025,.4,8).translate(0,.25,0),ve(8947848,.3,.7)),un(.46,.08,.44,ve(2965079,.7),0,.44,0),un(.44,.42,.06,ve(2965079,.7),0,.52,-.21));return Je("",i,t)},Fan:()=>{let i=Je("Fan_Head",new Gt(new Hn(.17,.17,.08,18).rotateX(Cn),ve(15262940,.4))),t=Je("Fan_Blades",un(.28,.04,.01,ve(9421800,.3),0,-.02,.05));return i.add(t),i.position.y=.95,Je("",new Gt(new Hn(.15,.17,.04,18).translate(0,.02,0),ve(15262940,.4)),new Gt(new Hn(.015,.015,.95,8).translate(0,.475,0),ve(12303291,.3,.6)),i)},Washer:()=>{let i=Je("Washer_Drum",new Gt(new Hn(.16,.16,.02,18).rotateX(Cn),ve(6979481,.3,.3)));return i.position.set(0,.42,.3),Je("",un(.6,.85,.6,ve(16053490,.35)),i)},Ramp:()=>Wg(15887162),RampWood:()=>Wg(13215339),TrainLoco:()=>{let i=Je("TrainLoco_Wheels",un(.08,.03,.16,ve(2236962,.6)));return Je("",un(.09,.07,.2,ve(14172986,.5),0,.02,0),un(.08,.05,.07,ve(2777023,.5),0,.09,-.06),i)},TrainWagon:()=>{let i=Je("TrainWagon_Wheels",un(.08,.03,.16,ve(2236962,.6))),t=Je("TrainWagon_Load",un(.07,.04,.14,ve(15909690,.6),0,.08,0));return Je("",un(.09,.06,.18,ve(4173402,.5),0,.02,0),i,t)},RCCar:()=>{let i=Je("RCCar_Wheels",un(.18,.05,.22,ve(2236962,.7)));return Je("",un(.14,.05,.26,ve(2792948,.35),0,.04,0),i)},TR_Coin:()=>new Gt(new Hn(.03,.03,.008,18).rotateX(Cn).translate(0,.03,0),ve(16763194,.2,.9))};Ps=(i,t)=>i.getObjectByName(t)||null,lw={pin:{model:"Skittle",scale:1.35,r:.047,h:.216,m:.18,fr:6,roll:1.3,tipV:.3,rDown:.075,lie:.04,round:!0,bounce:.4},can:{model:"Can",r:.0375,h:.11,m:.25,fr:6,roll:1.1,rDown:.05,lie:.0375,round:!0,bounce:.35},block:{model:null,r:.045,h:.075,m:.2,fr:7,roll:7,bounce:.25},tproll:{model:"TPRoll",r:.06,h:.11,m:.25,fr:.8,roll:.8,bounce:.45},basket:{model:"Basket",r:.22,h:.3,m:1.4,fr:7,roll:9,tipV:.45,rDown:.24,lie:.17,bounce:.2},toolbox:{model:"Toolbox",r:.2,h:.22,m:2.6,fr:8,roll:9,tipV:.72,rDown:.21,lie:.1,bounce:.15},chair:{model:"OfficeChair",r:.28,h:.95,m:2,fr:1.3,bounce:.4},vase:{model:"VaseStand",r:.13,h:.45,m:6,fr:14,bounce:.1}},ru=class{constructor(t,e){this.env=e,this.bodies=[],this.groups=[],this.ramps=[],this.movers=[],this.fans=[],this.printers=[],this.drips=[],this.coins=[],this.static=[],this.dirtOnly=[],this.calm=!0,this.t=0;for(let n of t||[]){let s=this["make_"+n.type];s&&s.call(this,n)}for(let n of this.movers)n.type==="train"&&this.update_train(n,0);this.render(0)}addBody(t,e,n,s={}){let r=lw[t],a=new Te,o=new Te,c=new Te,l;s.mesh?l=s.mesh:r.model?l=fr(this.env.props,r.model):l=new Gt(new $n(.075,.075,.075).translate(0,.0375,0),ve(new ut(...s.color||pr(Ta)),.45)),r.scale&&l.scale.setScalar(r.scale),c.add(l),o.add(c),a.add(o);let u={value:new ut(1,1,1)};Oi(a,u),this.env.scene.add(a);let d={kind:t,K:r,x:e,z:n,y:s.y||0,vx:0,vz:0,vy:0,yaw:s.yaw??N(0,zn),face:0,spin:0,state:s.y?"stack":"stand",a:0,av:0,tx:0,tz:0,roll:0,r:r.r,m:r.m,holder:a,tilter:o,pivot:c,mesh:l,local:u,group:s.group||null,hitCD:0,...s.extra};return d.face=d.yaw,this.bodies.push(d),d}make_skittles(t){let e={kind:"skittles",bodies:[],fallen:0,t:-1,done:!1},n=t.rows||4,s=.125,r=(t.rot||0)*ki,a=Math.sin(r),o=Math.cos(r);for(let c=0;c<n;c++)for(let l=0;l<=c;l++){let u=(l-c/2)*s,d=c*s*.87,f=t.x+o*u+a*d,h=t.z-a*u+o*d;e.bodies.push(this.addBody("pin",f,h,{group:e,yaw:N(0,zn)}))}this.groups.push(e)}make_cans(t){let e={kind:"cans",bodies:[],done:!1},n=(t.rot||0)*ki,s=Math.cos(n),r=-Math.sin(n),a=t.rows||3,o=.078,c=.112;for(let l=0;l<a;l++)for(let u=0;u<a-l;u++){let d=(u-(a-l-1)/2)*o;e.bodies.push(this.addBody("can",t.x+s*d,t.z+r*d,{group:e,y:l*c,yaw:N(0,zn)}))}for(let l of e.bodies)l.y===0&&(l.state="stand");this.groups.push(e)}make_tower(t){let e={kind:"tower",bodies:[],done:!1,bricks:t.bricks??4},n=t.levels||6;for(let s=0;s<n;s++){let r=s%2===0,a=r?0:Cn;for(let o=0;o<2;o++){let c=(o-.5)*.08,l=t.x+(r?c:0),u=t.z+(r?0:c);e.bodies.push(this.addBody("block",l,u,{group:e,y:s*.075,yaw:a,color:Ta[(s*2+o)%Ta.length]}))}}for(let s of e.bodies)s.y===0&&(s.state="stand");this.groups.push(e)}make_vase(t){let e=this.addBody("vase",t.x,t.z,{yaw:N(0,zn)});e.vase=Ps(e.mesh,"VaseStand_Vase"),e.wob=0,e.wobV=0,e.wobDir=0,e.broken=!1}make_tproll(t){let e=this.addBody("tproll",t.x,t.z,{yaw:(t.rot||0)*ki});e.pivot.position.y=.055,e.mesh.position.y=-.055,e.sheets=t.sheets??14,e.sheets0=e.sheets,e.dist=0,e.told=!1}make_basket(t){let e=this.addBody("basket",t.x,t.z,{yaw:(t.rot||0)*ki});e.spill="laundry"}make_toolbox(t){let e=this.addBody("toolbox",t.x,t.z,{yaw:(t.rot||0)*ki});e.spill="bolts"}make_chair(t){let e=this.addBody("chair",t.x,t.z,{yaw:0});e.top=Ps(e.mesh,"OfficeChair_Top"),e.topYaw=(t.rot||0)*ki,e.topSpin=0,e.wheeCD=0}make_ramp(t){let e=fr(this.env.props,t.model||"Ramp"),n=new Te;n.add(e);let s=(t.rot||0)*ki;n.position.set(t.x,0,t.z),n.rotation.y=s;let r={value:new ut(1,1,1)};Oi(n,r),e.traverse(l=>{l.isMesh&&(l.receiveShadow=!0)}),this.env.probe.average(t.x,t.z,.3,Me),r.value.setRGB(Me[0],Me[1],Me[2]),this.env.scene.add(n);let a={x:t.x,z:t.z,yaw:s,fx:Math.sin(s),fz:Math.cos(s),L:.35,Wd:.25,H:.16};this.ramps.push(a);let o=Math.abs(Math.cos(s)),c=Math.abs(Math.sin(s));this.dirtOnly.push({kind:"rect",x:t.x,z:t.z,w:.5*o+.7*c-.04,d:.5*c+.7*o-.04}),t.coin&&this.addCoin(t.x+a.fx*(.35+(t.coin.d??.85)),t.coin.y??.42,t.z+a.fz*(.35+(t.coin.d??.85)))}addCoin(t,e,n){let s=fr(this.env.props,"TR_Coin");s.scale.setScalar(2.6);let r=new Te;r.add(s),r.position.set(t,e,n),s.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),c.material.emissive=new ut(.9,.6,.1),c.material.emissiveIntensity=.6,c.castShadow=!0)});let a=new Fe({color:new ut(1.6,1.2,.4),transparent:!0,opacity:.35,depthWrite:!1,side:En,blending:On}),o=new Gt(new js(.075,.1,24),a);r.add(o),this.env.scene.add(r),this.coins.push({x:t,y:e,z:n,holder:r,halo:o,live:!0,t:0})}make_train(t){let n=[],s=0;for(let a=0;a<=160;a++){let o=a/160*zn,c=t.cx+Math.cos(o)*t.rx,l=t.cz+Math.sin(o)*t.rz;a&&(s+=Math.hypot(c-n[a-1].x,l-n[a-1].z)),n.push({x:c,z:l,s})}let r=[];for(let a=0;a<=(t.cars??2);a++){let o=a===0?"TrainLoco":"TrainWagon",c=fr(this.env.props,o),l=new Te;l.add(c);let u={value:new ut(1,1,1)};Oi(l,u),this.env.scene.add(l),r.push({holder:l,obj:c,local:u,wheels:Ps(c,o+"_Wheels"),load:Ps(c,"TrainWagon_Load"),loaded:a>0,reload:0,x:0,z:0,yaw:0,wagon:a>0})}this.movers.push({type:"train",pts:n,len:s,s:N(0,s),speed:t.speed??.42,cars:r,gap:.23,dropT:N(12,18),tootCD:0,stall:0})}make_rc(t){let e=fr(this.env.props,"RCCar"),n=new Te;n.add(e);let s={value:new ut(1,1,1)};Oi(n,s),this.env.scene.add(n),this.movers.push({type:"rc",cx:t.cx,cz:t.cz,a:t.a??1.2,b:t.b??.85,th:N(0,zn),speed:t.speed??1.05,holder:n,obj:e,local:s,wheels:Ps(e,"RCCar_Wheels"),x:t.cx,z:t.cz,yaw:0,flipped:0,flipA:0,hop:0,trail:0,flips:0,hitCD:0});let r=this.movers[this.movers.length-1];r.x=r.cx+Math.sin(r.th)*r.a,r.z=r.cz+Math.sin(r.th)*Math.cos(r.th)*r.b,r.yaw=Math.atan2(Math.cos(r.th)*r.a,Math.cos(2*r.th)*r.b)}make_washer(t){let e=fr(this.env.props,"Washer"),n=new Te;n.add(e);let s={value:new ut(1,1,1)};Oi(n,s),this.env.scene.add(n),n.position.set(t.x,0,t.z),this.dirtOnly.push({kind:"rect",x:t.x,z:t.z,w:.6,d:.6}),this.movers.push({type:"washer",home:{x:t.x,z:t.z},area:t.area,x:t.x,z:t.z,yaw:0,holder:n,obj:e,local:s,drum:Ps(e,"Washer_Drum"),state:"idle",stateT:t.first??N(7,10),target:null,foamT:0,drumV:1,shake:0,cycles:0})}make_printer(t){this.printers.push({...t,t:t.first??N(6,9),queue:0,qT:0})}make_fan(t){let e=fr(this.env.props,"Fan"),n=new Te;n.add(e),n.position.set(t.x,0,t.z);let s={value:new ut(1,1,1)};Oi(n,s),this.env.probe.average(t.x,t.z,.2,Me),s.value.setRGB(Me[0],Me[1],Me[2]),this.env.scene.add(n),this.static.push({kind:"circle",x:t.x,z:t.z,r:.17}),this.fans.push({...t,holder:n,head:Ps(e,"Fan_Head"),blades:Ps(e,"Fan_Blades"),yaw:(t.rot||0)*ki,sweep:(t.sweep??45)*ki,range:t.range??2.4,power:1,bladeV:0,cur:(t.rot||0)*ki})}make_drip(t){this.drips.push({...t,t:t.first??N(4,7)})}settle(t){let e=(n,s,r)=>{let{cell:a,gw:o,gh:c}=t,l=Math.max(0,Math.floor((n-r)/a)),u=Math.min(o-1,Math.floor((n+r)/a)),d=Math.max(0,Math.floor((s-r)/a)),f=Math.min(c-1,Math.floor((s+r)/a));for(let h=d;h<=f;h++)for(let p=l;p<=u;p++){let x=(p+.5)*a-n,m=(h+.5)*a-s;x*x+m*m<r*r&&(t.dust[h*o+p]=0)}};for(let n of this.bodies)n.kind!=="block"&&n.kind!=="pin"&&n.kind!=="can"&&e(n.x,n.z,n.r+.03);t.dirty=!0}center(t,e){let n=Math.sin(t.a),s=t.K.rDown?t.K.h/2*n:0;return e.x=t.x+Math.sin(t.yaw)*s,e.z=t.z+Math.cos(t.yaw)*s,e.r=t.K.rDown?t.K.r+(t.K.rDown-t.K.r)*n:t.r,e}windAt(t,e,n){for(let s of this.fans){if(s.power<.05)continue;let r=t-s.x,a=e-s.z,o=Math.hypot(r,a);if(o<.2||o>s.range)continue;let c=Math.sin(s.cur),l=Math.cos(s.cur),u=(r*c+a*l)/o;if(u<.9)continue;let d=s.power*(1-o/s.range)*Math.min(1,(u-.9)/.06)*(s.force??2.6);n.x+=c*d,n.z+=l*d}return n}fly(t,e,n,s,r){let a=e.air;a.t+=t,e.x+=e.vx*t,e.z+=e.vz*t,e.vx*=1-t*.15,e.vz*=1-t*.15,a.vy-=rw*t,e.y+=a.vy*t,e.pitch=sp(Math.atan2(a.vy,Math.max(.3,Math.hypot(e.vx,e.vz)))*.55,-.35,.4),Rn(e.x,e.z,pe,n,s,r,Oe),Oe.hit&&(e.vx*=.4,e.vz*=.4),e.x=Oe.x,e.z=Oe.z;for(let o of this.coins){if(!o.live)continue;let c=e.x-o.x,l=e.y+.06-o.y,u=e.z-o.z;if(c*c+l*l+u*u<.24*.24){o.live=!1,o.t=9,this.env.score(120,o.x,o.z,"Air coin! +120","treasure"),this.env.bump("aircoins"),this.env.sound.treasure(),this.env.haptic(30);for(let d=0;d<18;d++){let f=N(0,zn);this.env.sparks.emit(o.x,o.y,o.z,Math.cos(f)*1.2,N(.2,1.2),Math.sin(f)*1.2,.6,[2.2,1.6,.5],null,1)}}}if(e.y<=0){e.y=0,e.pitch=0,e.squash=1;let o=a.t;e.air=null,this.env.sound.fx("land"),this.env.haptic(o>.5?35:15);for(let c=0;c<10;c++){let l=N(0,zn);this.env.dust.emit(e.x+Math.cos(l)*.2,.02,e.z+Math.sin(l)*.2,Math.cos(l)*.4,.2,Math.sin(l)*.4,.5,[.75,.72,.68],null,.6)}if(o>.32){let c=Math.round(o*160);this.env.score(c,e.x,e.z,o>.6?`Big air! +${c}`:`Jump! +${c}`,"stunt"),e.mood="joy",e.moodT=1}}}afterMove(t,e,n,s,r,a){if(e.docked)return;let o=this.env,c=this.windAt(e.x,e.z,{x:0,z:0});if((c.x||c.z)&&(e.x+=c.x*t*.12,e.z+=c.z*t*.12),!e.air)for(let d of this.ramps){let f=e.x-d.x,h=e.z-d.z,p=f*d.fx+h*d.fz,x=f*d.fz-h*d.fx,m=e.vx*d.fx+e.vz*d.fz;if(e.ramp===d){if(Math.abs(x)>d.Wd+.06){e.ramp=null,e.air={vy:0,t:0};continue}if(p<-d.L-.04){e.ramp=null,e.y=0,e.pitch=0;continue}if(p>d.L){e.ramp=null;let I=Math.max(0,m);e.air={vy:I>.45?.75+I*.68:.2,t:0},e.y=d.H,I>.45&&(o.sound.fx("launch"),o.haptic(20));continue}e.y=d.H*(p+d.L)/(2*d.L),e.pitch=Math.atan2(d.H,2*d.L);let T=Math.min(1,t*3)*x;e.x-=d.fz*T,e.z+=d.fx*T;let v=d.yaw,w=ti(e.heading,v);Math.abs(w)<.9&&(e.heading+=w*Math.min(1,t*2.5));continue}if(e.y<.01&&Math.abs(x)<d.Wd-.02&&p>-d.L-pe&&p<-d.L+.12&&m>.15){e.ramp=d;continue}let g=sp(x,-d.Wd,d.Wd),_=sp(p,-d.L,d.L),M=x-g,y=p-_,E=M*M+y*y;if(E<pe*pe){let T,v,w;if(E>1e-8){let k=Math.sqrt(E);T=M/k,v=y/k,w=pe-k}else T=Math.sign(x)||1,v=0,w=pe+d.Wd-Math.abs(x);let I=T*d.fz+v*d.fx,C=-T*d.fx+v*d.fz;e.x+=I*w,e.z+=C*w;let P=e.vx*I+e.vz*C;P<0&&(e.vx-=P*I,e.vz-=P*C)}}if(e.y>.12)return;let l=n?2.6:1.5,u={x:0,z:0,r:0};for(let d of this.bodies){if(d.state==="fly"||d.state==="stack"||d.state==="carried")continue;this.center(d,u);let f=u.x-e.x,h=u.z-e.z,p=pe+u.r,x=f*f+h*h;if(x>=p*p||x<1e-8)continue;let m=Math.sqrt(x),g=f/m,_=h/m,M=(e.vx-d.vx)*g+(e.vz-d.vz)*_,y=p-m,E=l/(l+d.m);if(d.x+=g*y*E,d.z+=_*y*E,e.x-=g*y*(1-E),e.z-=_*y*(1-E),M>0){let T=(1+d.K.bounce)*M/(1/l+1/d.m);d.vx+=T/d.m*g,d.vz+=T/d.m*_,e.vx-=T/l*g,e.vz-=T/l*_,d.m>1&&(e.speed*=1-Math.min(.6,d.m/(d.m+l)*.6));let v=e.vx*-_+e.vz*g;this.hit(d,T/d.m,g,_,v,!0)}}for(let d of this.movers)this.moverVsPip(d,e,n,s,r,a);Rn(e.x,e.z,pe,s,r,a,Oe),e.x=Oe.x,e.z=Oe.z}moverVsPip(t,e,n,s,r,a){let o=this.env;if(t.type==="train")for(let c of t.cars){let l=e.x-c.x,u=e.z-c.z,d=pe+.1,f=l*l+u*u;if(f>=d*d)continue;let h=Math.sqrt(f)||1e-4,p=l/h,x=u/h;e.x+=p*(d-h),e.z+=x*(d-h);let m=e.vx*p+e.vz*x;m<0&&(e.vx-=m*1.4*p,e.vz-=m*1.4*x),c.wagon&&c.loaded&&-m>.55?this.spillWagon(t,c,-m):!c.wagon&&t.tootCD<=0&&(t.tootCD=3,o.sound.fx("choo"),t.stall=.8)}else if(t.type==="rc"){if(t.flipped>0){let m=e.x-t.x,g=e.z-t.z,_=pe+.12,M=m*m+g*g;if(M<_*_){let y=Math.sqrt(M)||1e-4;e.x+=m/y*(_-y),e.z+=g/y*(_-y)}return}let c=e.x-t.x,l=e.z-t.z,u=pe+.13,d=c*c+l*l;if(d>=u*u||t.hitCD>0)return;let f=Math.sqrt(d)||1e-4,h=c/f,p=l/f,x=(e.vx-t.vx)*-h+(e.vz-t.vz)*-p;t.hitCD=.5,x>.35||n?(t.flipped=9,t.flipA=0,t.hop=.6,t.flips++,o.bump("flips"),o.score(60,t.x,t.z,"Flipped it! +60","stunt"),o.sound.fx("zip"),o.haptic(30),t.flips===1&&o.toast("Ha! Flip the RC car over to stop it making tracks","tip",3.5)):(e.vx+=h*1.1,e.vz+=p*1.1,e.speed*=.4,e.mood="ouch",e.moodT=.6,e.squash=1,o.sound.bump(.6),o.haptic(20))}else if(t.type==="washer"){let c=.3+pe,l=.3+pe,u=e.x-t.x,d=e.z-t.z;if(Math.abs(u)>=c||Math.abs(d)>=l)return;let f={kind:"rect",x:t.x,z:t.z,w:.6,d:.6};Rn(e.x,e.z,pe,[f],r,a,Oe),e.x=Oe.x,e.z=Oe.z,t.state==="spin"&&(e.squash=Math.max(e.squash,.4))}}hit(t,e,n,s,r=0,a=!1){let o=this.env;if(t.hitCD=.2,t.group&&(t.group.kind==="cans"||t.group.kind==="tower")&&!t.group.done&&e>.25){this.collapse(t.group,n,s);return}if(t.kind==="vase"){t.wobV+=e*9,t.wobDir=Math.atan2(n,s),e>.12&&o.sound.fx("wobble");return}if(t.kind==="chair"){t.topSpin+=r*9+Math.sign(r||1)*e*6,t.spin+=r*2;return}t.kind!=="tproll"&&(t.state==="stand"&&t.K.tipV&&e>t.K.tipV?(t.state="tip",t.a=.02,t.av=1.5+e*2,t.yaw=Math.atan2(n,s)+N(-.25,.25),t.group&&t.group.kind==="skittles"&&t.group.t<0&&(t.group.t=2.4)):e>.6&&t.state==="down"&&(t.spin+=N(-6,6)))}collapse(t,e,n){t.done=!0;let s=this.env,r=0,a=0;for(let o of t.bodies)r+=o.x,a+=o.z;r/=t.bodies.length,a/=t.bodies.length;for(let o of t.bodies){let c=o.x-r+N(-.03,.03),l=o.z-a+N(-.03,.03),u=N(.5,1.3);o.state="fly",o.vx=e*u*.9+c*4,o.vz=n*u*.9+l*4,o.vy=N(.3,1.1)+o.y*2,o.tw=N(-9,9),o.tv=N(-9,9),o.spin=N(-5,5)}if(t.kind==="cans")s.score(120,r,a,"Can crash! +120","stunt"),s.sound.fx("clank"),t.leak=pr(t.bodies);else{s.score(120,r,a,"Timber! +120","stunt"),s.sound.fx("clatter");for(let o=0;o<t.bricks;o++){let c=N(0,zn),l=N(.4,1.2);s.debris.add("brick",r,a,{y:.35,vy:N(.6,1.4),vx:Math.cos(c)*l,vz:Math.sin(c)*l,tint:pr(Ta),pop:!0})}}s.haptic(30)}spillWagon(t,e,n){let s=this.env;e.loaded=!1,e.reload=22,e.load&&(e.load.visible=!1);let r=n>0?7:2;for(let a=0;a<r;a++){let o=N(0,zn),c=N(.3,1)+(n>0?.3:0);s.debris.add("brick",e.x,e.z,{y:.1,vy:N(.6,1.3),vx:Math.cos(o)*c,vz:Math.sin(o)*c,tint:pr(Ta),pop:!0})}n>0&&(s.score(40,e.x,e.z,"Cargo spill! +40","stunt"),s.sound.fx("clatter"),s.haptic(20))}fallen(t){let e=this.env;if(e.sound.fx(t.kind==="pin"?"clatter":"thunk"),t.group&&t.group.kind==="skittles"&&(t.group.fallen++,t.group.t<0&&e.score(10,t.x,t.z,"Pin! +10","stunt")),t.spill==="laundry"){t.spill=null;let n=Math.sin(t.yaw),s=Math.cos(t.yaw);for(let r=0;r<2;r++)e.debris.add("sock",t.x+n*.35+N(-.15,.15),t.z+s*.35+N(-.15,.15),{y:.15,vy:.5,vx:n*.6,vz:s*.6,pop:!0});for(let r=0;r<4;r++)e.debris.add("dustbunny",t.x+n*.3+N(-.25,.25),t.z+s*.3+N(-.25,.25),{y:.1,vy:.4,vx:n*N(.2,.8),vz:s*N(.2,.8),pop:!0});e.score(40,t.x,t.z,"Laundry avalanche! +40","stunt"),e.haptic(30)}else if(t.spill==="bolts"){t.spill=null;let n=Math.sin(t.yaw),s=Math.cos(t.yaw);for(let r=0;r<7;r++){let a=Math.atan2(n,s)+N(-1,1),o=N(.4,1.3);e.debris.add("bolt",t.x+n*.2,t.z+s*.2,{y:.12,vy:N(.4,1),vx:Math.sin(a)*o,vz:Math.cos(a)*o,pop:!0})}e.score(40,t.x,t.z,"Bolts everywhere! +40","stunt"),e.sound.fx("clank"),e.haptic(30)}}smashVase(t){let e=this.env;t.broken=!0;let n=Math.sin(t.wobDir),s=Math.cos(t.wobDir),r=t.x+n*.42,a=t.z+s*.42;t.vase&&(t.vase.visible=!1),e.sound.fx("smash"),e.haptic([20,30,20]),e.probe.sample(r,a,Me),e.ok(r,a)&&e.decals.add(r,a,2,N(.55,.7),N(0,zn),Me,"water");for(let o=0;o<6;o++){let c=t.wobDir+N(-1.2,1.2),l=N(.3,1);e.debris.add("leaf",r,a,{y:.2,vy:N(.5,1.2),vx:Math.sin(c)*l,vz:Math.cos(c)*l,tint:pr(aw),pop:!0})}for(let o=0;o<14;o++){let c=N(0,zn);e.sparks.emit(r,.05,a,Math.cos(c)*.8,N(.5,1.4),Math.sin(c)*.8,.5,[.6,.9,1.4],null,.8)}e.pop(r,.4,a,"Whoops!","warn"),this.toldVase||(this.toldVase=!0,e.toast("Crash! The vase went over. Mop up the water and petals","warn",3.5))}update(t,e,n){this.t+=t,this.calm=n.calm;let s=this.env,{colliders:r,W:a,D:o}=s,c={x:0,z:0,r:0},l={x:0,z:0,r:0},u={x:0,z:0};for(let h of this.groups)if(h.kind==="skittles"&&h.t>0&&(h.t-=t,h.t<=0)){h.t=0;let p=h.bodies.filter(m=>m.state!=="stand").length,x=h.bodies[0];p===h.bodies.length?(s.score(300,x.x,x.z,"STRIKE! +300","combo"),s.sound.fx("strike"),s.haptic([30,40,30]),s.award("strike")):p>=h.bodies.length-1?s.score(150,x.x,x.z,`Spare-ish! ${p} pins +150`,"stunt"):p>1?s.score(p*15,x.x,x.z,`${p} pins! +${p*15}`,"stunt"):s.score(10,x.x,x.z,"Pin! +10","stunt"),h.t=-2}for(let h of this.bodies){if(h.hitCD-=t,h.state==="stack")continue;if(h.state==="fly"){if(h.vy-=9.8*t,h.x+=h.vx*t,h.z+=h.vz*t,h.y+=h.vy*t,h.tx+=h.tw*t,h.tz+=h.tv*t,h.yaw+=h.spin*t,h.face+=h.spin*t,Rn(h.x,h.z,h.r,r,a,o,Oe),Oe.hit&&h.y<.9&&(h.vx*=-.4,h.vz*=-.4,h.x=Oe.x,h.z=Oe.z),h.y<=0){if(h.y=0,h.vy<-1.4){h.vy*=-.3,h.vx*=.6,h.vz*=.6;continue}h.vy=0,h.tw=h.tv=0,h.kind==="block"?(h.tx=Math.round(h.tx/Cn)*Cn,h.tz=Math.round(h.tz/Cn)*Cn,h.state="stand"):(h.tx=0,h.tz=0,h.state="down",h.a=Cn,h.x-=Math.sin(h.yaw)*h.K.h/2,h.z-=Math.cos(h.yaw)*h.K.h/2),h.group&&h.group.leak===h&&(h.group.leak=null,s.probe.sample(h.x,h.z,Me),s.ok(h.x,h.z)&&s.decals.add(h.x,h.z,2,.5,N(0,zn),Me,"juice"),s.pop(h.x,.3,h.z,"Fizz!","warn")),Math.random()<.5&&s.sound.fx(h.kind==="can"?"clank":"clatter")}continue}if(h.state==="tip"){h.av+=(6+30*Math.sin(h.a))*t,h.a+=h.av*t,h.vx*=1-t*6,h.vz*=1-t*6;let g=h.K.h*Math.sin(h.a),_=h.x+Math.sin(h.yaw)*g,M=h.z+Math.cos(h.yaw)*g;for(let y of this.bodies){if(y===h||y.state!=="stand"||!y.K.tipV)continue;let E=y.x-_,T=y.z-M;E*E+T*T<(y.r+.015)**2&&this.hit(y,y.K.tipV+.2,Math.sin(h.yaw),Math.cos(h.yaw))}h.a>=Cn&&(h.a=Cn,h.state="down",this.fallen(h))}h.x+=h.vx*t,h.z+=h.vz*t,h.yaw+=h.spin*t,h.face+=h.spin*t,h.spin*=Math.max(0,1-t*3);let p=Math.hypot(h.vx,h.vz),x=h.state==="down"?h.K.roll:h.K.fr;if(h.kind==="tproll"){if(p>.08){let g=Math.atan2(h.vx,h.vz),_=ti(h.yaw,g);Math.abs(_)>Cn&&(_=ti(h.yaw,g+Math.PI)),h.yaw+=_*Math.min(1,t*8),h.roll+=p/.055*t*Math.sign(h.vx*Math.sin(h.yaw)+h.vz*Math.cos(h.yaw)||1),this.unroll(h,p*t)}}else if(h.state==="down"&&h.K.rDown&&p>.02){let g=Math.sin(h.yaw),_=Math.cos(h.yaw),M=h.vx*g+h.vz*_;h.vx-=g*M*Math.min(1,t*5),h.vz-=_*M*Math.min(1,t*5),h.roll+=(h.vx*_-h.vz*g)/h.K.r*t}h.kind==="chair"&&(h.topSpin*=Math.max(0,1-t*.9),h.topYaw+=h.topSpin*t,h.wheeCD-=t,Math.abs(h.topSpin)>7&&h.wheeCD<=0&&(h.wheeCD=3,s.score(30,h.x,h.z,"Wheee! +30","stunt"),s.sound.fx("wheee"))),h.m<.5&&this.fans.length&&(u.x=0,u.z=0,this.windAt(h.x,h.z,u),h.vx+=u.x*t*.5,h.vz+=u.z*t*.5);let m=Math.max(0,1-t*x);if(h.vx*=m,h.vz*=m,p<.004&&(h.vx=0,h.vz=0),this.center(h,c),Rn(c.x,c.z,c.r,r,a,o,Oe),Oe.hit){let g=Oe.x-c.x,_=Oe.z-c.z,M=Math.hypot(g,_);if(h.x+=g,h.z+=_,M>1e-5){let y=g/M,E=_/M,T=h.vx*y+h.vz*E;T<0&&(h.vx-=(1+h.K.bounce)*T*y,h.vz-=(1+h.K.bounce)*T*E)}}h.kind==="vase"&&!h.broken&&(h.wobV+=-h.wob*70*t,h.wobV*=Math.max(0,1-t*3.5),h.wob+=h.wobV*t,Math.abs(h.wob)>.42&&this.smashVase(h))}let d=this.bodies.length,f=this.impactors(n.pet);for(let h=0;h<d;h++){let p=this.bodies[h];if(!(p.state==="fly"||p.state==="stack")){this.center(p,c);for(let x=h+1;x<d;x++){let m=this.bodies[x];if(m.state==="fly"||m.state==="stack")continue;this.center(m,l);let g=l.x-c.x,_=l.z-c.z,M=c.r+l.r,y=g*g+_*_;if(y>=M*M||y<1e-9)continue;let E=Math.sqrt(y),T=g/E,v=_/E,w=M-E,I=m.m/(p.m+m.m);p.x-=T*w*I,p.z-=v*w*I,m.x+=T*w*(1-I),m.z+=v*w*(1-I);let C=(p.vx-m.vx)*T+(p.vz-m.vz)*v;if(C>0){let P=(1+Math.min(p.K.bounce,m.K.bounce))*C/(1/p.m+1/m.m);p.vx-=P/p.m*T,p.vz-=P/p.m*v,m.vx+=P/m.m*T,m.vz+=P/m.m*v,P/m.m>.15&&this.hit(m,P/m.m,T,v),P/p.m>.15&&this.hit(p,P/p.m,-T,-v)}}for(let x of f){let m=c.x-x.x,g=c.z-x.z,_=c.r+x.r,M=m*m+g*g;if(M>=_*_||M<1e-9)continue;let y=Math.sqrt(M),E=m/y,T=g/y;p.x+=E*(_-y),p.z+=T*(_-y);let v=(x.vx-p.vx)*E+(x.vz-p.vz)*T;if(v>0){let w=(1+p.K.bounce)*v*x.m/(x.m+p.m);p.vx+=w*E,p.vz+=w*T,p.hitCD<=0&&this.hit(p,w,E,T,0,!1)}}}}for(let h of this.movers)this["update_"+h.type](h,t,e,n);for(let h of this.fans)if(h.power+=((this.calm?0:1)-h.power)*Math.min(1,t*.8),h.cur=h.yaw+Math.sin(this.t*(h.speed??.55))*h.sweep,h.head&&(h.head.rotation.y=h.cur-h.yaw),h.bladeV=28*h.power,h.blades&&(h.blades.rotation.z+=h.bladeV*t),!this.calm&&Math.random()<t*6*h.power){let p=Math.sin(h.cur),x=Math.cos(h.cur),m=N(.3,1.6);s.dust.emit(h.x+p*m+N(-.1,.1),N(.1,.8),h.z+x*m+N(-.1,.1),p*1.4,0,x*1.4,.7,[.85,.88,.92],null,.2)}for(let h of this.printers)if(!this.calm&&(h.t-=t,h.t<=0&&(h.t=N(...h.every||[15,21]),h.queue=h.n?Math.round(N(...h.n)):4,h.qT=.3,s.sound.fx("print")),h.queue>0&&(h.qT-=t,h.qT<=0))){h.qT=.45,h.queue--;let[p,x]=h.dir||[0,1];s.debris.add("paper",h.x+N(-.04,.04),h.z,{y:h.y??.45,vy:.3,vx:p*N(.5,.9)+N(-.15,.15),vz:x*N(.5,.9),pop:!1})}for(let h of this.drips)if(!this.calm&&(h.t-=t,h.t<=0)){h.t=N(...h.every||[6,9]);let p=h.x+N(-.12,.12),x=h.z+N(-.12,.12);s.sparks.emit(h.x,h.y??.5,h.z,0,-.4,0,.35,[.7,.9,1.3],null,.9),s.probe.sample(p,x,Me),s.ok(p,x)&&s.decals.add(p,x,1,N(.18,.26),N(0,zn),Me,"water"),s.sound.fx("drip")}for(let h of this.coins){h.live||(h.t-=t,h.t<=0&&(h.live=!0));let p=h.live?1:0;h.holder.visible=p>0,h.holder.rotation.y+=t*3,h.holder.position.y=h.y+Math.sin(e*3)*.02,h.halo.lookAt(h.holder.position.x+1,h.holder.position.y,h.holder.position.z)}this.render(e)}impactors(t){let e=this._imps||(this._imps=[]);e.length=0,t&&t.visible&&t.speed>.2&&e.push({x:t.x,z:t.z,r:t.cfg.r*.9,vx:Math.sin(t.heading)*t.speed,vz:Math.cos(t.heading)*t.speed,m:6});for(let n of this.movers)if(n.type==="train")for(let s of n.cars)e.push({x:s.x,z:s.z,r:.09,vx:s.vx||0,vz:s.vz||0,m:8});else n.type==="rc"&&n.flipped<=0?e.push({x:n.x,z:n.z,r:.12,vx:n.vx||0,vz:n.vz||0,m:2}):n.type==="washer"&&e.push({x:n.x,z:n.z,r:.38,vx:n.vx||0,vz:n.vz||0,m:30});return e}unroll(t,e){if(t.sheets<=0||(t.dist+=e,t.dist<.085))return;t.dist=0,t.sheets--;let n=this.env,s=Math.sin(t.yaw),r=Math.cos(t.yaw),a=Math.sign(t.vx*s+t.vz*r)||1;n.debris.add("tp",t.x-s*a*.07+N(-.02,.02),t.z-r*a*.07+N(-.02,.02),{}),Math.random()<.3&&n.sound.fx("rustle"),t.told||(t.told=!0,n.pop(t.x,.3,t.z,"Paper trail!","stunt"),n.score(20,t.x,t.z,!1)),t.sheets===0&&n.pop(t.x,.3,t.z,"All unrolled!","big")}update_train(t,e){t.tootCD-=e,t.stall-=e,t.stall<=0&&(t.s=(t.s+t.speed*e)%t.len);let n=(r,a)=>{r=(r%t.len+t.len)%t.len;let o=Math.floor(r/t.len*(t.pts.length-1));for(;o>0&&t.pts[o].s>r;)o--;for(;o<t.pts.length-2&&t.pts[o+1].s<r;)o++;let c=t.pts[o],l=t.pts[o+1],u=(r-c.s)/Math.max(1e-6,l.s-c.s);return a.x=c.x+(l.x-c.x)*u,a.z=c.z+(l.z-c.z)*u,a.yaw=Math.atan2(l.x-c.x,l.z-c.z),a},s={};if(t.cars.forEach((r,a)=>{n(t.s-a*t.gap,s),r.vx=(s.x-r.x)/Math.max(e,.001),r.vz=(s.z-r.z)/Math.max(e,.001),Math.hypot(r.vx,r.vz)>3&&(r.vx=r.vz=0),r.x=s.x,r.z=s.z,r.yaw=s.yaw,!r.loaded&&r.wagon&&(r.reload-=e,r.reload<=0&&!this.calm&&(r.loaded=!0,r.load&&(r.load.visible=!0)))}),t.dropT-=e,t.dropT<=0){t.dropT=N(13,19);let r=t.cars.find(a=>a.wagon&&a.loaded);if(r&&!this.calm){let a=r.yaw+Cn*(Math.random()<.5?1:-1);this.env.debris.add("brick",r.x,r.z,{y:.12,vy:.6,vx:Math.sin(a)*.6,vz:Math.cos(a)*.6,tint:pr(Ta),pop:!0})}}}update_rc(t,e,n){let s=this.env;if(t.hitCD-=e,t.flipped>0){t.flipped-=e,t.flipA=Math.min(Math.PI,t.flipA+e*9),t.hop=Math.max(0,t.hop-e*2),t.vx=t.vz=0,t.flipped<=.6&&(t.flipA=Math.PI*Math.max(0,t.flipped/.6)),t.flipped<=0&&(t.flipA=0,this.env.sound.fx("zip"));return}if(this.calm){t.vx=t.vz=0,t.parked=!0;return}t.parked=!1;let r=d=>({x:t.cx+Math.sin(d)*t.a,z:t.cz+Math.sin(d)*Math.cos(d)*t.b}),a=r(t.th),o=r(t.th+.01),c=Math.hypot(o.x-a.x,o.z-a.z)/.01;t.th+=t.speed*e/Math.max(.2,c);let l=r(t.th),u=r(t.th+.02);if(t.vx=(l.x-t.x)/Math.max(e,.001),t.vz=(l.z-t.z)/Math.max(e,.001),Math.hypot(t.vx,t.vz)>4&&(t.vx=t.vz=0),t.x=l.x,t.z=l.z,t.yaw=Math.atan2(u.x-l.x,u.z-l.z),t.trail+=t.speed*e,t.trail>.06){t.trail=0;let d=Math.cos(t.yaw)*.06,f=-Math.sin(t.yaw)*.06;s.dirt.add(t.x-Math.sin(t.yaw)*.1+d,t.z-Math.cos(t.yaw)*.1+f,.03,.35),s.dirt.add(t.x-Math.sin(t.yaw)*.1-d,t.z-Math.cos(t.yaw)*.1-f,.03,.35),Math.random()<.3&&s.dust.emit(t.x,.03,t.z,N(-.2,.2),.2,N(-.2,.2),.5,[.7,.66,.6],null,.5)}}update_washer(t,e,n){let s=this.env;t.stateT-=e;let r=t.x,a=t.z;if(t.state==="idle"){if(t.drumV+=(1.2-t.drumV)*e,t.shake=Math.max(0,t.shake-e*2),t.stateT<=0&&!this.calm){t.state="spin",t.stateT=N(7,9),t.cycles++;let c=t.area;t.target={x:N(c[0]+.3,c[1]-.3),z:N(c[2]+.3,c[3]-.3)},s.sound.fx("rumble"),t.cycles===1&&s.toast("Uh oh, spin cycle! The washer is on the move","warn",3.5)}}else if(t.state==="spin"){t.drumV+=(22-t.drumV)*e*2,t.shake=Math.min(1,t.shake+e*2);let c=t.target.x-t.x,l=t.target.z-t.z,u=Math.hypot(c,l),d=Math.max(0,Math.sin(n*18))**4;if(u>.05)t.x+=c/u*.32*d*e*2.2,t.z+=l/u*.32*d*e*2.2;else{let f=t.area;t.target={x:N(f[0]+.3,f[1]-.3),z:N(f[2]+.3,f[3]-.3)}}if(t.foamT-=e,t.foamT<=0&&!this.calm){t.foamT=N(1.2,1.8);let f=t.x+N(-.2,.2),h=t.z+.36+N(0,.15);s.probe.sample(f,h,Me),s.ok(f,h)&&s.decals.add(f,h,Math.random()<.35?2:1,N(.3,.45),N(0,zn),Me,"foam");for(let p=0;p<6;p++)s.sparks.emit(f,.2,h,N(-.3,.3),N(.2,.6),N(0,.4),.6,[1.4,1.5,1.6],null,.5)}Math.random()<e*3&&s.sound.fx("thunk"),(t.stateT<=0||this.calm)&&(t.state="home",s.sound.fx("ding"))}else if(t.state==="home"){t.drumV+=(1.2-t.drumV)*e,t.shake=Math.max(0,t.shake-e);let c=t.home.x-t.x,l=t.home.z-t.z,u=Math.hypot(c,l);if(u>.01){let d=Math.min(u,.25*e);t.x+=c/u*d,t.z+=l/u*d}else t.x=t.home.x,t.z=t.home.z,t.state="idle",t.stateT=N(9,14)}t.vx=(t.x-r)/Math.max(e,.001),t.vz=(t.z-a)/Math.max(e,.001),Rn(t.x,t.z,.3,s.colliders,s.W,s.D,Oe),t.x=Oe.x,t.z=Oe.z;let o=s.vac();if(o&&!o.docked){let c=o.x-t.x,l=o.z-t.z;if(Math.abs(c)<.3+pe&&Math.abs(l)<.3+pe){let u={kind:"rect",x:t.x,z:t.z,w:.6,d:.6};Rn(o.x,o.z,pe,[u],s.W,s.D,Oe);let d=Oe.x,f=Oe.z;Rn(d,f,pe,s.colliders,s.W,s.D,Oe),Math.hypot(Oe.x-d,Oe.z-f)>.01?(t.x=r,t.z=a):(o.x=d,o.z=f)}}}render(t){let e=this.env;for(let n of this.bodies){let s=n.K.lie?Math.sin(n.a)*n.K.lie:0;if(n.holder.position.set(n.x,n.y+s,n.z),n.holder.rotation.y=n.yaw,n.tilter.rotation.set(n.a+n.tx,0,n.tz),n.kind==="tproll"){let r=.5+.5*n.sheets/n.sheets0;n.pivot.rotation.x=n.roll,n.pivot.position.y=.055*r,n.pivot.scale.set(1,r,r)}else n.K.round?n.pivot.rotation.y=n.roll:n.pivot.rotation.y=n.face-n.yaw;n.kind==="chair"&&n.top&&(n.top.rotation.y=n.topYaw-n.yaw),n.kind==="vase"&&n.vase&&!n.broken&&n.vase.rotation.set(Math.cos(n.wobDir-n.yaw)*n.wob,0,-Math.sin(n.wobDir-n.yaw)*n.wob),e.probe.average(n.x,n.z,.08,Me),n.local.value.setRGB(Math.min(1.3,Me[0]),Math.min(1.3,Me[1]),Math.min(1.3,Me[2]))}for(let n of this.movers)if(n.type==="train")for(let s of n.cars)s.holder.position.set(s.x,0,s.z),s.holder.rotation.y=s.yaw,s.holder.position.y=n.stall>0?0:Math.abs(Math.sin(t*14+s.x*5))*.003,e.probe.average(s.x,s.z,.08,Me),s.local.value.setRGB(Math.min(1.3,Me[0]),Math.min(1.3,Me[1]),Math.min(1.3,Me[2]));else if(n.type==="rc")n.holder.position.set(n.x,Math.sin(n.hop*Math.PI)*.15+(n.flipA>0?Math.sin(n.flipA)*.08+(n.flipA>Cn?.11:0)*(n.flipA/Math.PI):0),n.z),n.holder.rotation.set(0,n.yaw,0),n.obj.rotation.z=n.flipA,n.wheels&&(n.wheels.position.y=n.parked||n.flipped>0?0:Math.abs(Math.sin(t*30))*.004),e.probe.average(n.x,n.z,.08,Me),n.local.value.setRGB(Math.min(1.3,Me[0]),Math.min(1.3,Me[1]),Math.min(1.3,Me[2]));else if(n.type==="washer"){let s=n.shake;n.holder.position.set(n.x+Math.sin(t*47)*.006*s,Math.max(0,Math.sin(t*18))**4*.012*s,n.z+Math.cos(t*53)*.006*s),n.holder.rotation.set(Math.sin(t*31)*.02*s,Math.sin(t*9)*.08*s,Math.cos(t*37)*.02*s),n.drum&&(n.drum.rotation.z+=n.drumV*.016),e.probe.average(n.x,n.z+.2,.15,Me),n.local.value.setRGB(Math.min(1.3,Me[0]),Math.min(1.3,Me[1]),Math.min(1.3,Me[2]))}}}});var yi,cw,mr,qg,Yg,dn,$g,au=Ne(()=>{yi=[{id:"level1",name:"The Living Room",mood:"Morning light",music:"morning"},{id:"level2",name:"The Kitchen",mood:"Bright midday",music:"midday"},{id:"bathroom",name:"The Bathroom",mood:"Fresh morning",music:"morning"},{id:"kidsroom",name:"The Kids' Room",mood:"Golden afternoon",music:"midday"},{id:"level3",name:"The Den",mood:"Rainy evening",music:"evening"},{id:"office",name:"The Study",mood:"Grey afternoon",music:"midday"},{id:"laundry",name:"The Laundry Room",mood:"Late night",music:"evening"},{id:"garage",name:"The Garage",mood:"Dusk, strip lights",music:"evening"}],cw=["battery","bolt","magnet"],mr=["battery","bolt","magnet","mega","star"],qg=[{x:2.2,z:.66,dir:[0,1]},{x:4,z:.66,dir:[0,1]},{x:2.4,z:2.9,dir:[0,1]},{x:3.6,z:1.9,dir:[0,-1]}],Yg=(i,t,e=.95)=>i.map(n=>({...n,kind:t,y:e,stand:.38})),dn=[{id:"living",room:0,name:"Strike!",icon:"\u{1F3B3}",blurb:"A gentle start. Dust bunnies everywhere, and somebody left the skittles out. Go on, bowl a strike.",fun:"Knock all ten skittles down at once for a strike.",dust:.85,debris:{dustbunny:10,crumb:6},treasures:2,par:85,powerups:{every:[14,20],kinds:cw},set:[{type:"skittles",x:4.6,z:1.55,rot:0}],tips:!0},{id:"kitchen",room:1,name:"Breakfast Rush",icon:"\u{1F96B}",blurb:"Mochi is swatting cereal off the counters, there is juice on the floor, and a pyramid of tins is just asking to be toppled.",fun:"Ram the tin pyramid. Beep to shoo Mochi off the counters.",dust:1,debris:{cereal:10,crumb:6,dustbunny:4},puddles:1,treasures:3,par:125,pet:"cat",petCfg:{swat:[12,17],shed:[4,7],firstSwat:10},spills:[...Yg(qg.slice(0,3),"cereal"),...Yg(qg.slice(3),"juice")],set:[{type:"cans",x:5.2,z:1.7,rot:0}],powerups:{every:[13,19],kinds:[...mr,"treat"]}},{id:"bathroom",room:2,name:"Splish Splash",icon:"\u{1F6C1}",blurb:"Slippery puddles by the tub, a leaky pipe under the basin, and a loo roll that unspools if you bump it.",fun:"Bump the loo roll and chase the paper trail. Rubber ducks are hiding.",dust:1,debris:{dustbunny:9},treasures:3,treasureNames:["TR_Duck"],par:100,stains:[{kind:"water",n:3,zone:[.5,2,1,1.8],tile:2,size:[.55,.75]}],set:[{type:"tproll",x:2.85,z:1.05,rot:0,sheets:16},{type:"drip",x:.68,z:2.6,y:.35,every:[6,9]}],powerups:{every:[13,19],kinds:mr}},{id:"kids",room:3,name:"Playtime",icon:"\u{1F682}",blurb:"Toys everywhere. Jump the ramp, topple the block tower, and keep out of the way of the toy train.",fun:"Hit the ramp with turbo to grab the air coin. Ram a train wagon to spill its bricks.",dust:1,debris:{crumb:8,dustbunny:6,brick:5},treasures:3,par:130,set:[{type:"ramp",model:"Ramp",x:2.55,z:3.95,rot:90,coin:{d:.85,y:.42}},{type:"tower",x:1.7,z:2.5,levels:6,bricks:4},{type:"train",cx:4.35,cz:2.15,rx:.95,rz:.6,cars:2,speed:.42}],powerups:{every:[12,18],kinds:mr}},{id:"den",room:4,name:"Muddy Paws",icon:"\u{1F43E}",blurb:"Rover is in from the garden with muddy paws and a mouthful of tennis balls. Keep him away from the vase.",fun:"Beep to stop Rover shaking. A treat calms him down.",dust:1,debris:{dustbunny:6,leaf:6,tennisball:2},treasures:3,par:150,pet:"dog",petCfg:{outside:[12,16],zooms:[3,4],shake:[6,9],balls:!0,chase:.6},set:[{type:"vase",x:5,z:1.6}],powerups:{every:[12,17],kinds:[...mr,"treat"]}},{id:"study",room:5,name:"Paper Chase",icon:"\u{1F4C4}",blurb:"The printer will not stop, the fan blows paper everywhere, and that office chair is just begging for a spin.",fun:"Clip the chair from the side to send it spinning.",dust:1,debris:{dustbunny:8,crumb:6},treasures:3,par:125,set:[{type:"chair",x:2.5,z:1.15,rot:180},{type:"fan",x:1.25,z:2.75,rot:90,sweep:50,range:2.6},{type:"printer",x:4.165,y:.75,z:.48,dir:[0,1],every:[13,19],n:[3,5],first:5}],powerups:{every:[13,18],kinds:mr}},{id:"laundry",room:6,name:"Spin Cycle",icon:"\u{1F9FA}",blurb:"The washing machine walks about when it spins and leaves slippery suds behind. That laundry basket looks wobbly too.",fun:"Turbo into the basket for a laundry avalanche. Socks need turbo to swallow.",dust:1,debris:{dustbunny:8,sock:2},treasures:3,par:110,set:[{type:"washer",x:.5,z:.33,area:[.15,2.2,.7,2],first:8},{type:"basket",x:2.6,z:2.7,rot:15}],powerups:{every:[12,17],kinds:mr}},{id:"garage",room:7,name:"Big Jump",icon:"\u{1F6DE}",blurb:"Clear the oil slick with a turbo jump, flip the runaway RC car, and watch for leaves blowing in under the door.",fun:"Ram the RC car to flip it. Turbo-ram the toolbox and the bolts go everywhere.",dust:1,debris:{leaf:6,dustbunny:8},treasures:4,par:165,stains:[{kind:"oil",n:1,at:[3.75,3.85],tile:2,size:[.9,.9]},{kind:"oil",n:1,at:[4.2,4],tile:2,size:[.7,.75]},{kind:"sawdust",n:3,zone:[.7,2.4,.8,1.15],tile:1,size:[.3,.4]}],events:[{type:"gust",every:[18,26]}],set:[{type:"ramp",model:"RampWood",x:2.7,z:3.9,rot:90,coin:{d:.85,y:.42}},{type:"rc",cx:4.6,cz:1.9,a:1.1,b:1.6,speed:1},{type:"toolbox",x:1.4,z:1.5,rot:10}],powerups:{every:[11,16],kinds:mr}}],$g=i=>dn.findIndex(t=>t.id===i)});function Zg(i){pt=i,jg=bg(),gr=Bh(64,.15),cu=al();for(let t of["heart","star","sparkle","bubble","leaf","square","ring","dot"])hu[t]=jh(t)}function op(i,t){let e=i.id+(pt.lowTex?"-lo":"");return Ls[e]?Promise.resolve(Ls[e]):(ou[e]||(ou[e]=hw(i,e,t).finally(()=>{delete ou[e]})),ou[e])}async function hw(i,t,e){let n=`assets/${i.id}/`,[s,r,a,o,c]=await Promise.all([xa(n+"meta.json",e),kh(n+"static.gltf.json",e),zh(n+(pt.lowTex?"static_2k.webp":"static.webp"),e),zh(n+"floor.webp",e),zh(n+"floorlight.png",e,{mips:!1})]),l=JSON.parse(new TextDecoder().decode(s)),u=Object.keys(Ls);if(pt.lowTex&&u.length>=2){let d=Ls[u[0]];for(let f of[d.staticTex,d.floorTex,d.lightTex])f.dispose();delete Ls[u[0]]}return Ls[t]={meta:l,gltf:r,staticTex:a,floorTex:o,lightTex:c},Ls[t]}function uw(i,t){let e=document.createElement("canvas");e.width=4,e.height=256;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,i),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,4,256);let r=new Un(e);return r.colorSpace=Re,r}function dw(i,t,e,n,s,r,a){let o=(Math.round(e)%360+360)%360,c=o*Ea,l=n*Math.cos(c)+s*Math.sin(c),u=-n*Math.sin(c)+s*Math.cos(c);return(o===90||o===270)&&([r,a]=[a,r]),{kind:"rect",x:i+l,z:t+u,w:r,d:a}}function Aa(i,t,e,n=4){let s=new Gt(new js(i,t,64).rotateX(-Math.PI/2),new Fe({color:e,transparent:!0,opacity:0,blending:On,depthWrite:!1}));return s.renderOrder=n,s}function xl(){let i=Pt.equip;return{paint:as("paint",i.paint),glow:as("glow",i.glow),face:i.face,hat:i.hat}}async function tx(i,t){let e=yi[i.room],n=pt.levels.find(q=>q.id===e.id),s=await op(e,t),{meta:r}=s,{scene:a,renderer:o}=pt,[c,l]=n.size,u=n.wallHeight,d=n.lighting;a.clear(),a.environment=pt.envTex,a.background=uw(d.bg[0],d.bg[1]),o.toneMappingExposure=d.gameExposure??1;let f=s.gltf.scene;f.traverse(q=>{q.isMesh&&(q.material&&q.material.isMeshBasicMaterial&&q.material.dispose(),q.material=new Fe({map:s.staticTex,color:new ut().setScalar(r.scales.static)}),q.renderOrder=0)}),a.add(f);let h=n.dock,p=r.colliders.slice();p.push(dw(h.x,h.z,h.rot,0,-.03,.38,.16));let x={sx:h.x+Math.sin(h.rot*Ea)*.34,sz:h.z+Math.cos(h.rot*Ea)*.34,heading:h.rot*Ea},m=new Fh(s.lightTex.userData.bitmap,r.scales.light,c,l),g={scene:a,props:pt.props,probe:m,colliders:p,W:c,D:l,sound:pt.sound,pop:pt.pop,toast:pt.toast,haptic:pt.haptic,score:(q,ct,R,S,z)=>cs(q,"fun",ct,R,S,z),vac:()=>b&&b.vac,award:q=>_n(q),bump:(q,ct)=>li(q,ct)},_=new ru(i.set,g);p.push(..._.static);let M=new Yh(c,l,p.concat(_.dirtOnly),{x:x.sx,z:x.sz});M.seed(i.dust??1),_.settle(M),g.dirt=M;let y=Sg({floorTex:s.floorTex,lightTex:s.lightTex,dirtTex:M.tex,grainTex:jg,sFloor:r.scales.floor,sLight:r.scales.light,W:c,D:l}),E={oak:[.5,.47,.43],tile:[.4,.38,.35],walnut:[.27,.24,.21],concrete:[.58,.55,.5],bathtile:[.36,.34,.31],vinyl:[.42,.4,.36],herringbone:[.52,.49,.45]};y.uniforms.dustCol.value.setRGB(...E[n.palette.floor]||E.oak);let T=new Gt(new sn(c,l).rotateX(-Math.PI/2),y);T.position.set(c/2,0,l/2),a.add(T);let v=new Gt(new sn(c,l).rotateX(-Math.PI/2),new To({opacity:n.id==="level3"?.22:.3,depthWrite:!1}));v.position.set(c/2,.0015,l/2),v.receiveShadow=!0,v.renderOrder=3,a.add(v);let w=wg(d.outside,n.id==="level3");for(let q of[...n.windows,...n.doors]){let ct=q.sill||0,R=new Gt(new sn(q.w+.6,q.h+.6),w);q.wall==="north"?R.position.set(q.pos,ct+q.h/2,-rl-.08):(R.position.set(-rl-.08,ct+q.h/2,q.pos),R.rotation.y=Math.PI/2),a.add(R)}let I=[],C=new ei(gr,220,{additive:!0,size:3.2}),P=d.sun;if(P.strength>2){let q=new L(...P.dir).normalize();for(let ct of n.windows){let R=ct.wall==="north"?new L(0,0,1):new L(1,0,0);if(q.dot(R)<.3)continue;let S=Tg(ct,P.dir,c,l);S.material.uniforms.col.value.setRGB(...P.color),a.add(S),I.push(S)}a.add(C.points)}C.mat.color.setRGB(P.color[0]*2.2,P.color[1]*2.2,P.color[2]*2.2);let k=d.rig;a.add(new Qs(new ut(...k.hemiSky),new ut(...k.hemiGround),1.7));let V=new Ci(new ut(...k.key),1.9),D=n.id==="level3"?new L(.85,-.55,.1):new L(...P.dir);D.normalize();let W=new L(c/2,0,l/2);V.position.copy(W).addScaledVector(D,-10),V.target.position.copy(W);let $=V.shadow.camera;$.left=-c,$.right=c,$.top=l,$.bottom=-l,$.near=1,$.far=25,V.castShadow=pt.shadowSize>0,pt.shadowSize>0&&V.shadow.mapSize.set(pt.shadowSize,pt.shadowSize),V.shadow.radius=4,V.shadow.bias=-6e-4,V.shadow.normalBias=.01,a.add(V,V.target);let G=[];for(let q of r.fires||[]){let ct=Eg(),R=[];for(let z=0;z<3;z++){let st=new Gt(new sn(.42,.5),ct);st.position.set(q.x-.22+z*.02,.32,q.z+(z-1)*.2),st.renderOrder=4,R.push(st),a.add(st)}let S=new Gt(new sn(2.6,2.6).rotateX(-Math.PI/2),new Fe({map:gr,color:new ut(1,.42,.12),transparent:!0,opacity:.12,blending:On,depthWrite:!1}));S.position.set(q.x+.6,.006,q.z),S.renderOrder=3,a.add(S),G.push({...q,flames:R,flameMat:ct,glow:S})}let lt=new ei(gr,80,{additive:!0,size:2.6});G.length&&a.add(lt.points);let K=null;if(i.pet==="dog")for(let q of n.doors){let ct=new $n(.33,.37,.012).translate(0,-.185,0);K=new Gt(ct,new xn({color:2760728,roughness:.4,transparent:!0,opacity:.85})),K.position.set(q.pos,.41,-.07),a.add(K)}let tt=pt.props.getObjectByName("Dock").clone(!0);tt.position.set(h.x,0,h.z),tt.rotation.y=h.rot*Ea;let rt={value:new ut(1,1,1)},Dt=null;tt.traverse(q=>{if(q.isMesh){if(q.material=q.material.clone(),q.material.name==="DockLED")Dt=q.material;else{q.material.envMapIntensity=.5;let ct=rt;q.material.onBeforeCompile=R=>{R.uniforms.uLocal=ct,R.fragmentShader=R.fragmentShader.replace("void main() {",`uniform vec3 uLocal;
void main() {`).replace("vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;","vec3 outgoingLight = (totalDiffuse + totalSpecular) * uLocal + totalEmissiveRadiance;")},q.material.customProgramCacheKey=()=>"localLit"}q.castShadow=!0}}),m.average(h.x,h.z+.15,.15,Ie),rt.value.setRGB(Ie[0],Ie[1],Ie[2]),a.add(tt);let Ct=Aa(.24,.3,new ut(.3,1.2,1.6));Ct.position.set(x.sx,.008,x.sz),a.add(Ct);let Y=new Gt(new sn(.62,.42).rotateX(-Math.PI/2),new Fe({map:cu,transparent:!0,depthWrite:!1,color:0,opacity:.6}));Y.position.set(h.x,.004,h.z),Y.rotation.y=h.rot*Ea,Y.renderOrder=3,a.add(Y);let ft=Jf(),Rt=new wa(pt.props.getObjectByName("Vacuum"),cu,pt.props);Rt.configure(ft),Rt.dress(xl()),Rt.reset({x:x.sx,z:x.sz,rot:h.rot}),Rt.docked=!0,Rt.undockT=0,a.add(Rt.root,Rt.shadow);let kt=new iu(pt.props);kt.fixSpot=q=>Sw(M,q),a.add(kt.group);let _t=new $h;a.add(_t.mesh);let Vt=new ei(gr,500,{size:4}),xe=new ei(gr,260,{additive:!0,size:4});Object.assign(g,{debris:kt,decals:_t,dust:Vt,sparks:xe});let it=new ei(hu.sparkle,40,{additive:!0,size:26,gravity:0});it.mat.depthTest=!1;let yt=new ei(hu.heart,60,{size:14,gravity:-.25}),Ht=new ei(gr,160,{size:10,gravity:-.05});a.add(Vt.points,xe.points,it.points,yt.points,Ht.points);let H=fw(Pt.equip.trail);H&&a.add(H.sys.points);let ot=new eu(c,l,p.concat([{kind:"circle",x:x.sx,z:x.sz,r:.3}]),.17),ht=(q,ct)=>{let R=M.idx(q,ct);return R>=0&&M.reach[R]};g.ok=ht;let dt=(q=.6,ct=99,R=0)=>{for(let S=0;S<4e3;S++){let z=N(.15,c-.15),st=N(.15,l-.15),Q=M.idx(z,st);if(!(Q<0||!M.reach[Q])&&!(M.edge[Q]>ct||M.edge[Q]<R)&&!(Math.hypot(z-x.sx,st-x.sz)<q))return{x:z,z:st}}return{x:c/2,z:l/2}},mt=n.mess.door||{x:c/2,z:0};for(let[q,ct]of Object.entries(i.debris||{}))for(let R=0;R<ct;R++){let S;if(i.zones&&i.zones[q]&&Math.random()<.8)S=Zt(i.zones[q],()=>dt());else if(q==="dustbunny")S=Math.random()<.8?dt(.6,9):dt();else if(q==="leaf"&&n.mess.door)S={x:mt.x+N(-1.6,.4),z:mt.z+N(.5,2.2)},ht(S.x,S.z)||(S=dt());else if(q==="soil"&&i.spills){let z=ls(i.spills.filter(st=>st.kind==="soil"))||i.spills[0];S={x:z.x+z.dir[0]*N(.3,.9)+N(-.2,.2),z:z.z+z.dir[1]*N(.3,.9)+N(-.2,.2)},ht(S.x,S.z)||(S=dt())}else if(q==="popcorn"||q==="crumb"){let z=dt(.8);S={x:z.x+N(-.3,.3),z:z.z+N(-.3,.3)},ht(S.x,S.z)||(S=z)}else S=dt(q==="sock"?1.2:.6);kt.add(q,S.x,S.z,q==="confetti"?{tint:ls(uu)}:{})}let Zt=(q,ct)=>{if(q)for(let R=0;R<200;R++){let S=N(q[0],q[1]),z=N(q[2],q[3]);if(ht(S,z))return{x:S,z}}return ct()};for(let q=0;q<(i.puddles||0);q++){let ct=dt(1.2,99,4);m.sample(ct.x,ct.z,Ie),_t.add(ct.x,ct.z,2,N(.5,.7),N(0,Pn),Ie,i.puddleKind||(n.id==="level2"?"juice":"water"))}for(let q of i.stains||[])for(let ct=0;ct<q.n;ct++){let R=q.at?{x:q.at[0],z:q.at[1]}:Zt(q.zone,()=>dt(1,99,3));m.sample(R.x,R.z,Ie),_t.add(R.x,R.z,q.tile??2,N(...q.size||[.5,.7]),N(0,Pn),Ie,q.kind)}for(let q=0;q<(i.flour||0);q++){let ct=dt(1,99,3);m.sample(ct.x,ct.z,Ie),_t.add(ct.x,ct.z,1,N(.32,.45),N(0,Pn),Ie,"flour");for(let R=0;R<4;R++)_t.add(ct.x+N(-.5,.5),ct.z+N(-.5,.5),0,.09,N(0,Pn),Ie,"flour",.8)}let Ft=[],jt=(i.treasureNames||["TR_Coin","TR_Ring","TR_Car","TR_Key","TR_Duck","TR_Marble"]).filter(q=>pt.props.getObjectByName(q));for(let q=0;q<(i.treasures||0);q++){let ct=null;for(let st=0;st<60&&!ct;st++){let Q=dt(1.6,6,2);Ft.every(vt=>Math.hypot(vt.x-Q.x,vt.z-Q.z)>1.3)&&(ct=Q)}ct=ct||dt(1.6);let R=jt.length?jt[(q+(Math.random()*jt.length|0))%jt.length]:null,S;R?(S=pt.props.getObjectByName(R).clone(!0),S.scale.setScalar(1.9),S.traverse(st=>{st.isMesh&&(st.castShadow=!0,st.material=st.material.clone(),st.material.envMapIntensity=1.2)})):(S=new Gt(new bo(.04),new xn({color:6737151,metalness:.3,roughness:.1})),S.position.y=.04);let z=new Te;z.add(S),S.position.set(0,S.position.y,0),z.position.set(ct.x,0,ct.z),z.rotation.y=N(0,Pn),a.add(z),Ft.push({x:ct.x,z:ct.z,obj:z,glintT:N(.5,3),found:!1,name:R})}let Yt=null,ge=n.furniture.find(q=>q.type==="pet_bed");if(i.pet){Yt=new nu(i.pet,pt.props.getObjectByName(i.pet==="cat"?"Cat":"Dog"),cu,ot,n),a.add(Yt.root,Yt.shadow);let q=i.petCfg||{};if(Yt.cfgS=q,Yt.kind==="cat"){let ct=ot.randomFree({x:c*.3,z:l*.65},1.8)||ot.randomFree();Yt.place(ct.x,ct.z,1.2),Yt.state="idle",Yt.stateT=2,Yt.swatT=q.firstSwat??N(9,13),Yt.fleeCD=0,Yt.floury=0}else Yt.place(mt.x,-.8,0),Yt.visible=!1,Yt.state="outside",Yt.stateT=N(5,8)}let O=[];for(let q=0;q<6;q++){let ct=Aa(.1,.13,new ut(1.4,.9,.3));ct.visible=!1,a.add(ct),O.push(ct)}let Ve=new ut(...xl().glow.color),ie=Aa(.9,1,Ve.clone().multiplyScalar(1.4)),we=Aa(.96,1,new ut(1.4,.5,.5)),Mt=Aa(.85,1,Ve.clone().multiplyScalar(1.6),5);a.add(ie,we,Mt);let Be=100*ft.turboCap;return b={stage:i,room:e,def:n,W:c,D:l,H:u,colliders:p,dirt:M,floorMat:y,probe:m,vac:Rt,dock:tt,dockSpot:x,dockLed:Dt,dockRing:Ct,debris:kt,decals:_t,sp:_,dust:Vt,sparks:xe,glints:it,hearts:yt,flourPuff:Ht,trail:H,motes:C,beams:I,fires:G,embers:lt,flap:K,flapA:0,flapV:0,pet:Yt,nav:ot,bed:ge,markers:O,key:V,outsideMat:w,treasures:Ft,suckRing:ie,magRing:we,beepRing:Mt,glowCol:Ve,freeSpot:dt,ok:ht,st:ft,time:0,complete:!1,endgame:!1,goal:.97,finale:0,seek:null,collected:0,clean:0,maxClean:0,statT:0,markerT:0,events:[],started:!1,failT:0,toastT:0,bits:0,score:0,parts:{clean:0,bits:0,stains:0,treasure:0,powerups:0,pets:0,fun:0},combo:0,comboT:0,bestCombo:0,mult:1,turbo:Be*.6,turboCap:Be,turboOn:!1,turboHintT:0,pu:{magnet:0,mega:0,star:0,bolt:0},treat:!1,powerups:[],puT:N(6,9),found:0,treasureTotal:Ft.length,evs:(i.events||[]).map(q=>({...q,t:N(...q.every)*.7})),wind:{x:0,z:0},beepCD:0,beepT:0,bumps:0,tipT:0,tips:i.tips?0:-1,trailT:0},ox(),b}function fw(i){let t={sparkle:{tex:"sparkle",add:!0,size:12,g:-.1},bubbles:{tex:"bubble",add:!1,size:13,g:-.35},hearts:{tex:"heart",add:!1,size:12,g:-.3},stars:{tex:"star",add:!0,size:13,g:-.15},leaves:{tex:"leaf",add:!1,size:12,g:.4},confetti:{tex:"square",add:!1,size:8,g:.6},rainbow:{tex:"dot",add:!0,size:11,g:0}}[i];return t?{id:i,sys:new ei(hu[t.tex],140,{additive:t.add,size:t.size,gravity:t.g})}:null}function pw(i,t){let e=b.trail,n=b.vac;if(e){if(b.trailT-=i,b.trailT<=0&&n.speed>.25&&!n.docked){b.trailT=.07/Math.min(1.5,n.speed);let s=n.x-Math.sin(n.heading)*.2+N(-.06,.06),r=n.z-Math.cos(n.heading)*.2+N(-.06,.06),a=[1,1,1];switch(e.id){case"sparkle":a=b.glowCol.toArray();break;case"bubbles":a=[.8,.92,1];break;case"hearts":a=ls([[1,.35,.5],[1,.55,.7]]);break;case"stars":a=[1.4,1.1,.4];break;case"leaves":a=ls([[.45,.7,.25],[.85,.5,.15],[.7,.75,.2]]);break;case"confetti":a=ls(uu);break;case"rainbow":lu.setHSL(t*.6%1,.9,.6),a=[lu.r*1.6,lu.g*1.6,lu.b*1.6];break}let o=e.id==="leaves"||e.id==="confetti"?.5:.12;e.sys.emit(s,.06,r,N(-.1,.1),N(.05,.25)+o*.5,N(-.1,.1),e.id==="rainbow"?.7:1.1,a,null,.95)}e.sys.update(i)}}function cs(i,t,e,n,s,r){let a=Math.round(i*(b.pu.star>0?2:1));return b.score+=a,t&&(b.parts[t]+=a),s!==!1&&e!=null&&pt.pop(e,.25,n,s||`+${a}`,r),a}function mw(i){let t=b.vac;b.collected++,b.combo=b.comboT>0?b.combo+1:1,b.comboT=2.2,b.bestCombo=Math.max(b.bestCombo,b.combo);let e=Math.min(5,1+Math.floor(b.combo/5));e>b.mult&&(pt.pop(t.x,.45,t.z,`Combo \xD7${e}!`,"combo"),pt.haptic(15)),b.mult=e,b.combo===10&&_n("combo10"),b.combo===25&&_n("combo25");let n=os[i.type]||{pts:10};cs(n.pts*e,"bits",i.x,i.z),b.turbo=Math.min(b.turboCap,b.turbo+(n.big?18:6)*b.st.turboFill),pt.sound.collect(b.combo),i.type==="fur"&&li("fur"),i.type==="cereal"&&li("cereal"),i.type==="sock"&&(li("socks"),pt.pop(i.x,.4,i.z,"Sock gobbled!","big")),i.type==="tennisball"&&b.pet&&b.pet.kind==="dog"&&b.pet.visible&&(b.pet.wantBall=1.5),t.mood="joy",t.moodT=.3;for(let s=0;s<5;s++)b.sparks.emit(i.x,.05,i.z,N(-.3,.3),N(.3,.8),N(-.3,.3),.45,[1.4,1.3,.9],null,.9)}function gw(){let i=(b.stage.powerups?.kinds||[]).filter(l=>l!=="treat"||b.pet&&!b.treat);if(!i.length)return;let t=ls(i),e=b.vac,n=null;for(let l=0;l<40&&!n;l++){let u=b.freeSpot(.8,99,4);Math.hypot(u.x-e.x,u.z-e.z)>1.2&&(n=u)}if(!n)return;let s=pt.props.getObjectByName(gl[t].model),r;s?(r=s.clone(!0),r.position.set(0,0,0),r.scale.setScalar(1.35),r.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.material=l.material.clone(),l.material.envMapIntensity=1.3)})):r=new Gt(new yo(.07,1),new xn({color:new ut(...gl[t].color).multiplyScalar(.6),roughness:.2}));let a=new Te,o=new Te;o.add(r),a.add(o);let c=Aa(.13,.19,new ut(...gl[t].color));c.position.y=.006,a.add(c),a.position.set(n.x,0,n.z),pt.scene.add(a),b.powerups.push({kind:t,x:n.x,z:n.z,g:a,spin:o,ring:c,life:15,age:0}),b.tips>=0&&!b.tipPU&&(b.tipPU=!0,pt.toast("A power-up appeared! Drive over it","tip"))}function xw(i){let t=b.vac,e=gl[i.kind];pt.sound.powerup(i.kind),pt.haptic(25),li("powerups"),cs(25,"powerups",i.x,i.z,!1),pt.pop(i.x,.45,i.z,e.label,"big");for(let n=0;n<16;n++){let s=N(0,Pn);b.sparks.emit(i.x,.15,i.z,Math.cos(s)*.8,N(.2,1),Math.sin(s)*.8,.6,e.color,null,1)}switch(i.kind){case"battery":t.battery=Math.min(100,t.battery+35);break;case"bolt":b.turbo=b.turboCap,b.pu.bolt=e.time;break;case"treat":b.treat=!0,pt.toast(`Drive into ${b.pet.kind==="cat"?"Mochi":"Rover"} to give the treat`,"tip");break;default:b.pu[i.kind]=e.time}t.mood="joy",t.moodT=.6}function _w(i,t,e){let n=b.vac;for(let s in b.pu)b.pu[s]>0&&(b.pu[s]-=i,b.pu[s]<=0&&(b.pu[s]=0,pt.sound.powerupEnd()));e&&b.started&&!b.complete&&b.stage.powerups&&(b.puT-=i,b.puT<=0&&(b.puT=N(...b.stage.powerups.every),b.powerups.length<2&&gw()));for(let s of b.powerups){s.age+=i;let r=Math.min(1,s.age*4);s.spin.position.y=.16+Math.sin(t*3+s.x)*.03,s.spin.rotation.y+=i*2,s.spin.scale.setScalar(r*(1+.06*Math.sin(t*6)));let a=s.life-s.age<4?Math.sin(t*18)>0?1:.2:1;s.g.visible=a>.5||s.life-s.age>4,s.ring.material.opacity=.55+.3*Math.sin(t*5),s.ring.scale.setScalar(1+.12*Math.sin(t*5)),e&&!n.docked&&Math.hypot(s.x-n.x,s.z-n.z)<pe+.1&&(s.dead=!0,xw(s)),s.age>s.life&&(s.dead=!0)}b.powerups=b.powerups.filter(s=>(s.dead&&pt.scene.remove(s.g),!s.dead))}function vw(i,t,e){let n=b.vac;for(let s of b.treasures){if(s.found){s.rise+=i,s.obj.position.y=Math.min(.5,s.rise*1.2),s.obj.rotation.y+=i*10,s.obj.scale.setScalar(Math.max(0,1.4-s.rise*1.6)),s.rise>.9&&(s.obj.visible=!1);continue}if(s.glintT-=i,s.glintT<=0&&(s.glintT=N(1.6,3.5),b.glints.emit(s.x+N(-.03,.03),.06,s.z,0,.02,0,.55,[1.6,1.5,1.1],null,1)),e&&!n.docked&&Math.hypot(s.x-n.x,s.z-n.z)<pe+.04){s.found=!0,s.rise=0,b.found++,li("treasures"),_n("treasure"),pt.sound.treasure(),pt.haptic([20,40,20]),cs(300,"treasure",s.x,s.z,!1),pt.pop(s.x,.5,s.z,`Treasure! ${b.found}/${b.treasureTotal}`,"treasure");for(let r=0;r<24;r++){let a=N(0,Pn);b.sparks.emit(s.x,.1,s.z,Math.cos(a)*.9,N(.5,1.4),Math.sin(a)*.9,.8,[1.6,1.3,.5],null,1)}}}}function nx(){if(!b||b.beepCD>0)return!1;let i=b.vac;b.beepCD=1.6,b.beepT=.001,pt.sound.beep(Pt.equip.horn),li("beeps"),i.mood="joy",i.moodT=.4;let t=b.pet;return t&&t.visible&&Math.hypot(t.x-i.x,t.z-i.z)<2.4&&yw(t),!0}function yw(i){let t=b.vac;i.state==="happy"||i.state==="nap"||i.state==="toBed"||(i.perk(),i.kind==="cat"?((i.state==="toSpill"||i.state==="aim")&&(li("shoo"),cs(60,"pets",i.x,i.z,"+60 Shoo!","big"),i.swatT=N(...i.cfgS.swat||[12,18])*.7),sx(i,1)):i.z>.1&&["zoom","play","shake","enter","chase"].includes(i.state)&&(i.state==="shake"&&cs(80,"pets",i.x,i.z,"+80 No shaking!","big"),i.state="sit",i.stateT=2.4,i.path=null,i.shake=0,i.sit=1,pt.sound.woof()),i.headLook=Pe.clamp(ti(i.heading,Math.atan2(t.x-i.x,t.z-i.z)),-.9,.9))}function ix(i){b.treat=!1,_n("treat"),pt.sound.eat(),setTimeout(()=>i.kind==="cat"?pt.sound.mrrp():pt.sound.woof(),500),pt.pop(i.x,.55,i.z,i.kind==="cat"?"Mochi is purring":"Good boy, Rover!","big"),cs(100,"pets",null,null,!1),i.state="happy",i.stateT=16,i.path=null,i.shake=0,i.muddy=0,b.vac.mood="love",b.vac.moodT=1.2;for(let t=0;t<10;t++)b.hearts.emit(i.x+N(-.15,.15),.4,i.z+N(-.15,.15),N(-.1,.1),N(.2,.4),N(-.1,.1),1.6,[1,.4,.55],null,1)}function sx(i,t){let e=b.vac;i.state="flee",i.fleeCD=4,pt.sound.meow();for(let s=0;s<t;s++)ax(i,N(-.15,.15),N(-.15,.15),!0);let n=null;for(let s=0;s<10;s++){let r=b.nav.randomFree(i,3.5,1.4);r&&(!n||Math.hypot(r.x-e.x,r.z-e.z)>Math.hypot(n.x-e.x,n.z-e.z))&&(n=r)}n&&i.goTo(n,i.cfg.run),i.sit=0}function rx(i,t,e,n){let s=Math.floor(i.phase/Math.PI);if(s===i.lastStep)return!1;i.lastStep=s;let r=s%2?1:-1,a=Math.sin(i.heading),o=Math.cos(i.heading),c=i.kind==="cat"?.06:.085,l=i.x+o*r*c-a*.05,u=i.z-a*r*c-o*.05;return b.ok(l,u)&&(b.probe.sample(l,u,Ie),b.decals.add(l,u,0,e,i.heading+Math.PI,Ie,t,n)),!0}function Mw(i,t){let e=b.vac,n=i.cfgS,s=Math.hypot(e.x-i.x,e.z-i.z);if(i.fleeCD-=t,i.swat=Math.max(0,i.swat-t*2.5),i.headLook=s<1.6?Pe.clamp(ti(i.heading,Math.atan2(e.x-i.x,e.z-i.z)),-.9,.9):0,i.floury>.05&&i.speed>.12&&rx(i,"flour",.085,Math.min(1,.4+i.floury))&&(i.floury=Math.max(0,i.floury-.02)),b.treat&&s<pe+i.cfg.r+.12&&!["nap","toBed","happy"].includes(i.state)&&ix(i),(b.complete||b.endgame)&&i.state!=="nap"&&i.state!=="toBed"){i.state="toBed";let r=b.bed?{x:b.bed.x,z:b.bed.z}:b.nav.randomFree({x:b.W/2,z:b.D/2},2);i.napAt=r,r&&i.goTo(r,i.cfg.walk)}if(i.state==="toBed"){i.sit=Math.max(0,i.sit-t*3),(i.followPath(t)||!i.path)&&(i.state="nap");return}if(i.state==="nap"){i.sit=Math.min(1,i.sit+t),i.sleep=!0,i.napAt&&(i.x+=(i.napAt.x-i.x)*t*2,i.z+=(i.napAt.z-i.z)*t*2),Math.random()<t*.8&&b.sparks.emit(i.x+.1,.4,i.z,.05,.25,0,1.6,[.7,.8,1.2]);return}if(i.state==="happy"){if(i.stateT-=t,Math.random()<t*1.2&&b.hearts.emit(i.x,.42,i.z,N(-.05,.05),.25,N(-.05,.05),1.3,[1,.45,.6],null,.9),s>.9&&(!i.path||!i.path.length)){let r=b.nav.nearestFree(e.x,e.z);i.goTo(r,i.cfg.walk*1.4)}s<.6?(i.path=null,i.sit=Math.min(1,i.sit+t*2)):i.sit=Math.max(0,i.sit-t*3),i.followPath(t),i.stateT<=0&&(i.state="idle",i.stateT=1,i.swatT=Math.max(i.swatT,5));return}switch(s<(e.turboOn?1:.75)&&e.speed>.35&&i.fleeCD<=0&&i.state!=="flee"&&(sx(i,3),pt.toast("Mochi is startled and sheds everywhere","cat")),i.shedT-=t,i.shedT<=0&&i.speed>.1&&(ax(i,0,-.18),i.shedT=i.state==="flee"?N(.4,.8):N(...n.shed||[4,7])),i.swatT-=t,i.state){case"idle":if(i.sit=Math.min(1,i.sit+t*2),i.stateT-=t,i.stateT<=0){if(i.swatT<=0&&b.stage.spills){let a=ls(b.stage.spills);i.spill=a;let o={x:a.x+a.dir[0]*a.stand,z:a.z+a.dir[1]*a.stand};if(i.goTo(o,i.cfg.walk*1.25)){i.state="toSpill",i.sit=0;break}i.swatT=3}let r=b.nav.randomFree(i,2.8,.8);r&&i.goTo(r,i.cfg.walk)?(i.state="wander",i.sit=0):i.stateT=1}break;case"wander":case"flee":i.followPath(t)&&(i.state="idle",i.stateT=N(1.2,3));break;case"toSpill":i.followPath(t)&&(i.state="aim",i.stateT=1.1,b.aimWarn=!0,pt.toast("Mochi is eyeing something\u2026 beep!","cat"));break;case"aim":{let r=Math.atan2(-i.spill.dir[0],-i.spill.dir[1]);i.heading+=ti(i.heading,r)*Math.min(1,t*8),i.stateT-=t,i.sit=Math.min(.6,i.sit+t*2),i.stateT<=0&&(i.swat=1,i.state="idle",i.stateT=1.6,i.swatT=N(...n.swat||[13,19]),ww(i,i.spill));break}}}function bw(i,t,e,n=1.2){let s=i.cell,r=Math.ceil(n/s),a=Math.floor(t/s),o=Math.floor(e/s),c=null,l=r*r+1;for(let u=-r;u<=r;u++)for(let d=-r;d<=r;d++){let f=d*d+u*u;if(f>=l)continue;let h=a+d,p=o+u;if(h<0||p<0||h>=i.gw||p>=i.gh)continue;let x=p*i.gw+h;i.reach[x]&&i.edge[x]>=2&&(l=f,c={x:(h+.5)*s,z:(p+.5)*s})}return c}function Sw(i,t){let e=i.idx(t.x,t.z);if(e>=0&&i.reach[e])return;let n=bw(i,t.x,t.z);if(n){if(t.fix=(t.fix||0)+1,t.fix>2){t.x=n.x,t.z=n.z;return}t.vx=(n.x-t.x)*7,t.vz=(n.z-t.z)*7,t.state="slide"}}function ax(i,t,e,n=!1){let s=Math.sin(i.heading),r=Math.cos(i.heading),a=i.x+s*e+r*t,o=i.z+r*e-s*t;b.debris.add("fur",a,o,n?{y:.25,vy:N(.4,1),vx:N(-.8,.8),vz:N(-.8,.8),pop:!0}:{pop:!0})}function ap(i,t){let e=i.x+i.dir[0]*t,n=i.z+i.dir[1]*t;for(let s=0;s<8&&!b.ok(e,n);s++)e+=i.dir[0]*.1,n+=i.dir[1]*.1;return{x:e,z:n}}function ww(i,t){let e=Ie;switch(t.kind){case"cereal":{let n=7+(Math.random()*5|0);for(let s=0;s<n;s++){let r=N(.6,1.5);b.debris.add("cereal",t.x+N(-.15,.15),t.z+t.dir[1]*-.05,{y:t.y,vy:N(.2,1.1),vx:N(-.7,.7)+t.dir[0]*r,vz:t.dir[1]*r,pop:!0})}pt.sound.rattle(),pt.toast("Mochi swatted the cereal off the counter!","cat");break}case"flour":{let n=ap(t,.55);b.probe.sample(n.x,n.z,e),b.decals.add(n.x,n.z,1,N(.42,.55),N(0,Pn),e,"flour");for(let s=0;s<30;s++)b.flourPuff.emit(n.x+N(-.2,.2),N(.05,.5),n.z+N(-.2,.2),N(-.3,.3),N(.05,.3),N(-.3,.3),N(1.2,2.2),[.95*e[0],.93*e[1],.9*e[2]],null,.6);i.floury=1,pt.sound.splat(),pt.toast("Poof! Flour everywhere, and now Mochi has floury paws","cat");break}case"juice":case"water":{let n=ap(t,.5);b.probe.sample(n.x,n.z,e),b.decals.add(n.x,n.z,2,N(.5,.65),N(0,Pn),e,t.kind),pt.sound.splat(),pt.toast(t.kind==="juice"?"Splash! Sticky juice on the floor":"The vase tipped over. Slippery!","cat");break}case"soil":{let n=ap(t,.45);b.probe.sample(n.x,n.z,e),b.decals.add(n.x,n.z,1,N(.35,.45),N(0,Pn),e,"soil");for(let s=0;s<6;s++)b.debris.add("soil",t.x+t.dir[0]*.2,t.z+t.dir[1]*.2,{y:t.y,vy:N(.2,.9),vx:t.dir[0]*N(.5,1.3)+N(-.4,.4),vz:t.dir[1]*N(.5,1.3)+N(-.4,.4),pop:!0});b.debris.add("leaf",t.x,t.z,{y:t.y+.3,vy:.5,vx:t.dir[0],vz:t.dir[1],pop:!0}),pt.sound.splat(),pt.toast("Crash! Mochi knocked a plant over","cat");break}}setTimeout(()=>pt.sound.meow(),250)}function Tw(i,t){let e=b.vac,n=b.def.mess.door,s=i.cfgS,r=i.z>.1;i.shake=Math.max(0,i.shake-t),i.state!=="sit"&&i.state!=="happy"&&(i.sit=Math.max(0,i.sit-t*2));let a=Math.hypot(e.x-i.x,e.z-i.z);switch(i.headLook=a<1.8?Pe.clamp(ti(i.heading,Math.atan2(e.x-i.x,e.z-i.z)),-.8,.8):0,r&&i.muddy>.08&&i.speed>.15&&rx(i,"mud",.13*(.85+.3*Math.min(1,i.muddy)),Math.min(1,.6+i.muddy))&&(i.muddy=Math.max(0,i.muddy-.024)),b.treat&&r&&i.visible&&a<pe+i.cfg.r+.12&&!["nap","toBed","happy","outside","exitOut"].includes(i.state)&&ix(i),(b.complete||b.endgame)&&!["toBed","nap","outside","exitOut"].includes(i.state)&&(i.state="toBed",b.bed&&i.goTo({x:b.bed.x,z:b.bed.z},i.cfg.walk),i.muddy=0),i.state){case"outside":if(i.visible=!1,b.complete||b.endgame||!b.started)return;if(i.stateT-=t,i.stateT<=0){i.visible=!0,i.place(n.x,-.75,0),i.path=[{x:n.x,z:.75}],i.moveSpeed=i.cfg.walk*1.4,i.state="enter",i.visits=(i.visits||0)+1,i.muddy=(s.muddy||1)*Math.max(.4,1.15-.15*i.visits),pt.sound.woof(),pt.toast("Rover is back from the garden, with muddy paws","dog");for(let o=0;o<3;o++)b.debris.add("leaf",n.x+N(-.2,.2),.15,{y:.4,vy:N(.2,.6),vx:N(-.6,.6),vz:N(.6,1.6),pop:!0});s.balls&&Math.random()<.7&&b.debris.add("tennisball",n.x,.3,{y:.35,vy:.5,vx:N(-.5,.5),vz:N(1.5,2.5),pop:!0}),b.stage.debris?.sock&&Math.random()<.45&&b.debris.add("sock",n.x,.35,{y:.3,vy:.3,vx:N(-.4,.4),vz:N(.6,1.2),pop:!0})}break;case"enter":i.followPath(t)&&(i.state="zoom",i.zooms=Math.round(N(...s.zooms||[3,4])));break;case"zoom":if(!i.path||!i.path.length){if(i.zooms--<=0){i.state="shakeWarn",i.stateT=.9;break}let o=b.nav.randomFree(i,3.2,1.2);o&&i.goTo(o,i.cfg.run)}i.followPath(t);break;case"shakeWarn":i.speed*=Math.max(0,1-t*8),i.sit=Math.min(.5,i.sit+t*3),i.stateT-=t,i.stateT<=0&&(i.state="shake",i.stateT=1.3,i.shake=1.3,pt.toast("Rover is about to shake! Beep!","dog"));break;case"shake":if(i.speed*=Math.max(0,1-t*8),i.stateT-=t,i.stateT<=0){let o=Math.round(6+4*Math.random()*(s.muddy||1));for(let c=0;c<o;c++){let l=N(0,Pn),u=N(.25,.75),d=i.x+Math.cos(l)*u,f=i.z+Math.sin(l)*u;b.ok(d,f)&&(b.probe.sample(d,f,Ie),b.decals.add(d,f,1,N(.12,.22),N(0,Pn),Ie,"mud"))}pt.sound.splat(),pt.toast("Shake! Mud everywhere","dog"),i.muddy*=.5,i.state="play",i.stateT=N(...s.shake||[5,8])}break;case"sit":i.speed*=Math.max(0,1-t*8),i.sit=Math.min(1,i.sit+t*4),i.stateT-=t,i.stateT<=0&&(i.state="play",i.stateT=N(3,5));break;case"play":if(i.stateT-=t,!i.path||!i.path.length){let o=Math.random()<(s.chase??.45)&&a<3.5,c=o?b.nav.nearestFree(e.x,e.z):b.nav.randomFree(i,2.2,.6);c&&i.goTo(c,o?i.cfg.run*.8:i.cfg.walk)}i.followPath(t),i.stateT<=0&&(i.state="toDoor",i.goTo({x:n.x,z:.7},i.cfg.walk));break;case"happy":i.stateT-=t,Math.random()<t*1.2&&b.hearts.emit(i.x,.55,i.z,N(-.05,.05),.25,N(-.05,.05),1.3,[1,.45,.6],null,.9),a>.95&&(!i.path||!i.path.length)&&i.goTo(b.nav.nearestFree(e.x,e.z),i.cfg.walk*1.5),a<.7?(i.path=null,i.sit=Math.min(1,i.sit+t*2)):i.sit=Math.max(0,i.sit-t*3),i.followPath(t),i.stateT<=0&&(i.state="toDoor",i.goTo({x:n.x,z:.7},i.cfg.walk));break;case"toDoor":(i.followPath(t)||!i.path)&&(i.path=[{x:n.x,z:-.8}],i.moveSpeed=i.cfg.walk,i.state="exitOut");break;case"exitOut":i.followPath(t)&&(i.state="outside",i.stateT=N(...s.outside||[9,13]),i.visible=!1);break;case"toBed":(i.followPath(t)||!i.path)&&(i.state="nap");break;case"nap":i.sit=1,i.sleep=!0,i.speed=0,Math.random()<t*.8&&b.sparks.emit(i.x+.1,.5,i.z,.05,.25,0,1.6,[.7,.8,1.2]);break}if(i.visible&&r){let o=pe+i.cfg.r,c=e.x-i.x,l=e.z-i.z,u=Math.hypot(c,l);if(u<o&&u>1e-4){let d={x:0,z:0,hit:!1};Rn(e.x+c/u*(o-u),e.z+l/u*(o-u),pe,b.colliders,b.W,b.D,d),e.docked||(e.x=d.x,e.z=d.z),(!i.bumpCD||i.bumpCD<0)&&(i.state!=="happy"&&pt.sound.woof(),i.bumpCD=2.5,e.squash=1,e.mood="ouch",e.moodT=.6)}i.bumpCD=(i.bumpCD||0)-t}}function Ew(i){let t=b.vac;for(let e of b.evs)if(e.t-=i,!(e.t>0)){if(e.t=N(...e.every),e.type==="confetti"){let n=null;for(let s=0;s<30&&!n;s++){let r=b.freeSpot(1,99,3);Math.hypot(r.x-t.x,r.z-t.z)>1.4&&(n=r)}if(!n)continue;for(let s=0;s<18;s++){let r=N(0,Pn),a=N(.6,1.8);b.debris.add("confetti",n.x,n.z,{y:.5,vy:N(1.2,2.4),vx:Math.cos(r)*a,vz:Math.sin(r)*a,tint:ls(uu),pop:!0})}for(let s=0;s<24;s++){let r=N(0,Pn);b.sparks.emit(n.x,.4,n.z,Math.cos(r),N(.8,1.8),Math.sin(r),.7,ls(uu).map(a=>a*1.5),null,1)}pt.sound.pop(),pt.pop(n.x,.6,n.z,"Pop!","big")}else if(e.type==="gust"){let n=b.def.mess.door;b.windT=2.8,b.flapV+=30;for(let s=0;s<9;s++)b.debris.add("leaf",n.x+N(-.25,.25),.15,{y:N(.2,.6),vy:N(.2,.8),vx:N(-1.2,.8),vz:N(1.2,2.6),pop:!0});pt.sound.whoosh(),pt.toast("Whoosh! A gust blows leaves in","dog")}}if(b.windT>0){b.windT-=i;let e=Math.max(0,b.windT/2.8),n=b.def.mess.door,s=t.x-n.x,r=t.z-n.z,a=Math.max(.6,Math.hypot(s,r)),o=2.2*e/Math.max(1,a*.6);b.wind.x=s/a*o*.6,b.wind.z=r/a*o,Math.random()<i*30&&b.dust.emit(n.x+N(-.3,.3),N(.05,.4),.2,N(-.5,.5),0,N(1,2.5),.8,[.8,.8,.8],null,.35)}else b.wind.x=0,b.wind.z=0}function ox(){let i=b.dirt.progress(b.started?lx:null),t=b.decals.weight();if(b.clean=Math.max(0,Math.min(1,i-t/b.dirt.reachCount)),b.clean>b.maxClean){let e=b.clean-b.maxClean;b.maxClean=b.clean,b.started&&(cs(e*1500,"clean",null,null,!1),b.turbo=Math.min(b.turboCap,b.turbo+e*120*b.st.turboFill))}if(b.bits=b.debris.remaining,!b.endgame&&b.started&&b.clean>=b.goal*.9){b.endgame=!0;let e=b.pet?b.pet.kind==="dog"?"Rover":"Mochi":null;pt.toast(e?`Final stretch! ${e} is off for a nap, and Pip's suction is boosted`:"Final stretch! Pip's suction is boosted","good",4),pt.sound.powerup("mega")}}function lx(i,t,e){let n=b.glowCol,s=Math.min(6,2+e/20|0);for(let r=0;r<s;r++)b.sparks.emit(i+N(-.18,.18),.02,t+N(-.18,.18),0,N(.15,.4),0,N(.5,.8),[n.r*1.2+.3,n.g*1.2+.3,n.b*1.2+.3],null,.7)}function Aw(){let i=b.vac,t=[];for(let e of b.debris.items)(e.state==="rest"||e.state==="slide")&&t.push({x:e.x,z:e.z,w:0});for(let e of b.decals.items)e.a>.15&&e.tile>0&&t.push({x:e.x,z:e.z,w:.6});if(b.clean<b.goal)for(let e of b.dirt.remainingTiles())t.push({x:e.x,z:e.z,w:.8});for(let e of t)e.d=Math.hypot(e.x-i.x,e.z-i.z)+e.w;return t.sort((e,n)=>e.d-n.d),t.slice(0,b.markers.length)}function lp(i,t,e,n){if(!b)return;let s=b.vac;b.beepCD-=i;let r=e&&n.turbo&&!s.docked&&s.battery>0,a=b.pu.bolt>0,o=r&&(b.turbo>(b.turboOn?0:6)||a)&&s.stuck<=0;r&&!o&&b.turboHintT<=0&&s.stuck<=0&&(b.turboHintT=6,pt.toast("Turbo is empty. Collect bits to refill it","tip")),b.turboHintT-=i,o!==b.turboOn&&(b.turboOn=o,o?pt.sound.turboOn():pt.sound.turboOff()),s.turboOn=o,o&&(a||(b.turbo=Math.max(0,b.turbo-24*i)),li("turbo",i),b.turboUse=(b.turboUse||0)+i),s.docked&&(b.turbo=Math.min(b.turboCap,b.turbo+30*i)),b.decals.surface(s.x,s.z,Is),s.y>.03&&(Is.slip=0,Is.sticky=0),s.grip=o?Math.max(.3,1-Is.slip):1-Is.slip*.92,Is.slip>.4&&s.speed>.5&&!b.slipping&&(b.slipping=!0,pt.sound.slip()),Is.slip<.2&&(b.slipping=!1);let c=o?0:Is.sticky;if(e){!b.started&&Math.abs(n.x)+Math.abs(n.y)>.2&&(b.started=!0,pt.onStart&&pt.onStart());let x=s.maxSpeed,m=s.docked;s.maxSpeed=x*(1-.55*c),s.setInput({x:n.x,y:n.y,turbo:o},i),s.maxSpeed=x,s.air?b.sp.fly(i,s,b.colliders,b.W,b.D):s.move(i,b.colliders,b.W,b.D,b.events,b.wind),b.sp.afterMove(i,s,o,b.colliders,b.W,b.D),m&&!s.docked&&pt.sound.undock()}if(b.started&&e&&!b.complete&&(b.time+=i),e&&b.tips>=0){b.tipT+=i;let x=pt.touch?Rw:Cw;b.tips<x.length&&b.tipT>x[b.tips][0]&&(pt.toast(x[b.tips][1],"tip",4),b.tips++)}let l=b.pu.mega>0,u=b.endgame&&!b.complete,d=pe*b.st.suctionR*(l?1.75:1)*(o?1.3:1)*(u?1.25:1);if(e&&!s.docked&&s.battery>0&&s.y<.03){let x=10*b.st.suctionP*(o?2.4:1)*(l?1.4:1),m=b.dirt.erase(s.x,s.z,d+.015,x,i,.12);if(b.decals.erase(s.x,s.z,d,.85*b.st.suctionP*(o?3.2:1)*(l?1.5:1),i,o,g=>{let _=kg[g.tile];cs(_,"stains",g.x,g.z,g.tile?void 0:!1),g.kind==="mud"&&g.tile===0&&li("mud")}),m>.02&&Math.random()<Math.min(1,m*2.2))for(let g=0;g<2;g++){let _=N(0,Pn),M=d*N(.8,1.15);b.probe.sample(s.x,s.z,Ie),b.dust.emit(s.x+Math.cos(_)*M,.02,s.z+Math.sin(_)*M,0,0,0,.35,[.6*Ie[0],.56*Ie[1],.5*Ie[2]],s,.8)}if(o&&Math.random()<i*40){let g=N(0,Pn),_=d*N(1.4,2.2);b.sparks.emit(s.x+Math.cos(g)*_,N(.02,.1),s.z+Math.sin(g)*_,0,0,0,.3,b.glowCol.toArray().map(M=>M*.9),s,.7)}}b.dirt.upload();let f=b.st.magnet+(b.pu.magnet>0?1.5:0)+(o?.55:0)+(u?.5:0);if(b.debris.update(i,{vac:s,canCollect:e&&s.y<.05,turbo:o,reach:pe*b.st.suctionR*(l?1.6:1)+.035+(o?.06:0)+(u?.05:0),magnet:f,probe:b.probe,colliders:b.colliders,W:b.W,D:b.D,wind:b.windT>0?b.wind:null,windAt:b.sp.fans.length?(x,m,g)=>b.sp.windAt(x,m,g):null,onCollect:mw,onTouch:x=>{x.type==="sock"&&(s.stuck=.9,s.speed=0,s.vx*=.2,s.vz*=.2,pt.sound.tangle(),pt.haptic(40),pt.pop(s.x,.4,s.z,"Tangled!","warn"),b.sockHint||(b.sockHint=!0,pt.toast("Socks tangle the brushes. Hold turbo to gobble them","tip",4)))}}),b.comboT-=i,b.comboT<=0&&b.combo&&(b.combo=0,b.mult=1),e&&b.sp.update(i,t,{playing:e,calm:!b.started||b.endgame||b.complete,pet:b.pet}),_w(i,t,e),vw(i,t,e),e&&b.started&&!b.complete&&!b.endgame?Ew(i):(b.wind.x=0,b.wind.z=0),b.pet){let x=b.pet;if(e&&(x.kind==="cat"?Mw:Tw)(x,i),x.animate(i,t),x.kind==="cat"&&x.visible){let m=pe+x.cfg.r,g=s.x-x.x,_=s.z-x.z,M=Math.hypot(g,_);if(M<m&&M>1e-4&&!s.docked){let y={x:0,z:0};Rn(s.x+g/M*(m-M),s.z+_/M*(m-M),pe,b.colliders,b.W,b.D,y),s.x=y.x,s.z=y.z}}b.probe.average(x.x,Math.max(.05,x.z),.15,Ie),Kg(x.local.value.setRGB(Ie[0],Ie[1],Ie[2]).multiplyScalar(Jg(x.x,x.z,t)),1.3)}if(b.flap){let x=b.pet;x&&x.visible&&Math.abs(x.z)<.3&&Math.abs(x.x-b.flap.position.x)<.3&&(b.flapV+=Math.sign(x.speed)*(x.heading>-1.6&&x.heading<1.6?1:-1)*i*30),b.flapV+=-b.flapA*i*60,b.flapV*=Math.max(0,1-i*4),b.flapA+=b.flapV*i,b.flapA=Pe.clamp(b.flapA,-1.2,1.2),b.flap.rotation.x=-b.flapA}if(e&&s.tryDock(b.dockSpot)){if(pt.sound.dock(),b.complete){Iw();return}s.battery<90&&pt.toast("Docked. Charging\u2026")}if(s.docked&&e&&(s.battery=Math.min(100,s.battery+i*22)),e&&!s.docked){let x=b.def.battery,m=(.08+s.speed/s.maxSpeed*x.drain+(o?x.turbo:0))/b.st.battery;if(b.started&&(s.battery-=m*i),s.battery<=20&&!b.lowWarned&&(b.lowWarned=!0,pt.toast("Battery low. Head back to the dock to top up","warn"),pt.sound.ui("error")),s.battery>30&&(b.lowWarned=!1),s.battery<=0&&(s.battery=0,b.failT+=i,b.failT>1.2)){pt.onFail();return}}for(let x of b.events)x.type==="bump"&&(pt.sound.bump(x.strength),pt.haptic(18),b.bumps++);if(b.events.length=0,b.statT-=i,b.statT<=0){if(b.statT=.2,ox(),e&&!b.complete&&b.clean>=b.goal&&b.bits===0){b.complete=!0,b.finale=1.4,pt.sound.ready(),pt.toast("Spotless! Now drive back onto the dock","good",4);for(let x of b.powerups)x.age=Math.max(x.age,x.life-1)}if(b.markerT-=.2,b.markerT<=0){b.markerT=b.endgame?.4:1;let x=e&&b.clean>.85&&!b.complete?Aw():[];b.markers.forEach((m,g)=>{let _=x[g];m.visible=!!_,_&&m.position.set(_.x,.01,_.z)}),b.seek=b.complete?{x:b.dockSpot.sx,z:b.dockSpot.sz,dock:!0}:b.endgame&&x[0]||null}}b.markers.forEach((x,m)=>{x.visible&&(x.material.opacity=.5+.4*Math.sin(t*5+m),x.scale.setScalar(1+.15*Math.sin(t*5+m)))}),s.visuals(i,t,o,{dock:b.dockSpot,sleepy:!b.started||b.complete&&s.docked}),b.probe.average(s.x,s.z,.12,Ie),Kg(s.local.value.setRGB(Ie[0],Ie[1],Ie[2]).multiplyScalar(Jg(s.x,s.z,t)),1.45),b.dockLed&&(b.dockLed.emissiveIntensity=b.complete?3+3*Math.sin(t*6):s.docked?4:1.5+Math.sin(t*2)),b.dockRing.material.opacity=b.complete&&!s.docked?.5+.4*Math.sin(t*5):0,b.dockRing.scale.setScalar(1+.12*Math.sin(t*5));let h=(o||l)&&!s.docked;b.suckRing.position.set(s.x,.012,s.z),b.suckRing.scale.setScalar(d*1.02),b.suckRing.material.opacity+=((h?.55+.25*Math.sin(t*20):0)-b.suckRing.material.opacity)*Math.min(1,i*10);let p=(b.pu.magnet>0||u)&&!s.docked;if(b.magRing.position.set(s.x,.011,s.z),b.magRing.scale.setScalar(pe+f),b.magRing.rotation.y+=i,b.magRing.material.opacity+=((p?.25+.1*Math.sin(t*6):0)-b.magRing.material.opacity)*Math.min(1,i*8),b.beepT>0){b.beepT+=i;let x=b.beepT/.6;b.beepRing.position.set(s.x,.015,s.z),b.beepRing.scale.setScalar(.25+x*2.2),b.beepRing.material.opacity=Math.max(0,.8*(1-x)),x>=1&&(b.beepT=0)}if(pt.sound.hum(Math.min(1,s.speed/1.6),o,e&&!s.docked&&s.battery>0),pt.sound.setIntensity(Math.min(1,(o?.6:0)+Math.min(.5,b.combo/20)+(b.complete?.3:0))),pt.sound.tick(i),b.finale>0){b.finale-=i,b.dirt.fade(i);let x=Math.max(0,1-i*5);for(let m of b.decals.items)m.a*=x;if(b.decals.items=b.decals.items.filter(m=>m.a>.02),b.decals.changed=!0,Math.random()<i*25){let m=b.dirt.remainingTiles()[0]||b.freeSpot(0,99,0);lx(m.x+N(-.5,.5),m.z+N(-.5,.5),20)}}b.decals.update(i),b.dust.update(i),b.sparks.update(i),b.glints.update(i),b.hearts.update(i),b.flourPuff.update(i),pw(i,t),Pw(i,t);for(let x of b.fires)x.flameMat.uniforms.time.value=t,x.flames.forEach(m=>m.quaternion.copy(pt.camera.quaternion)),x.glow.material.opacity=.1+.05*cx(t),Math.random()<i*6&&b.embers.emit(x.x-.2+N(-.15,.15),.25,x.z+N(-.25,.25),N(-.05,.05),N(.3,.6),N(-.05,.05),1.2,[2,.8,.25]);b.fires.length&&b.embers.update(i),b.outsideMat.uniforms.time.value=t}function Kg(i,t){let e=Math.max(i.r,i.g,i.b);return e>t&&i.multiplyScalar(t/e),i}function cx(i){return Math.sin(i*11.3)*.5+Math.sin(i*17.7+1.3)*.3+Math.sin(i*4.1)*.2}function Jg(i,t,e){if(!b.fires.length)return 1;let n=b.fires[0],s=Math.hypot(i-n.x,t-n.z);return 1+.12*cx(e)*Math.max(0,1-s/2.5)}function Pw(i,t){let e=b.motes;if(b.beams.length){for(;e.p.length<60*b.beams.length;){let n=b.beams[Math.random()*b.beams.length|0].userData,s=Math.random(),r=Math.random(),a=Math.random()*.95,o=n.top[0].clone().lerp(n.top[1],s).lerp(n.top[3].clone().lerp(n.top[2],s),r),c=o.addScaledVector(n.d,a*o.y/-n.d.y);e.emit(c.x,c.y,c.z,N(-.02,.02),N(-.01,.02),N(-.02,.02),N(5,10),[1,1,1],null,N(.3,1))}for(let n of e.p)n.vx+=Math.sin(t*.7+n.y*9)*.004*i,n.vy+=.3*i;e.update(i)}}function Iw(){let i=b.stage,t=b.vac,e=b.time<=i.par,n=b.found>=b.treasureTotal,s=1|(e?2:0)|(n?4:0),r=Math.max(0,Math.round((i.par-b.time)*8)),a=Math.round(t.battery*3),o=[["Cleaning",Math.round(b.parts.clean)],["Bits and bobs",b.parts.bits],["Stains scrubbed",b.parts.stains],["Treasure",b.parts.treasure],["Pets handled",b.parts.pets],["Power-ups",b.parts.powerups],["Stunts and smashes",b.parts.fun],["Finish bonus",400],["Time bonus",r],["Battery left",a]];b.bumps===0&&o.push(["Gentle touch",200]);let c=o.reduce((_,M)=>_+M[1],0),l=_i(i.id),u=!l,d=(l?l.stars:0)|s,f=ur(d)-ur(l?l.stars:0),h=Math.round(c/22)+f*25,p=Math.round(c/6)+(u?120:0);Pt.stages[i.id]={stars:d,best:Math.min(b.time,l?l.best:1e9),hi:Math.max(c,l?l.hi:0)},Pt.coins+=h,_n("first"),s===7&&_n("threeStar"),t.battery<5&&_n("closeCall"),b.bumps===0&&_n("gentle"),b.time<i.par*.6&&_n("speedy"),new Set(Object.keys(Pt.stages).map(_=>dn.find(M=>M.id===_)?.room).filter(_=>_!=null)).size>=yi.length&&_n("rooms"),dn.every(_=>(Pt.stages[_.id]?.stars||0)===7)&&_n("perfect");let m={level:Pt.level,xp:Pt.xp},g=Yf(p);Pt.level>=10&&_n("level10"),hn(),b.state="done",pt.onFinish({stage:i,time:b.time,mask:s,newMask:d,lines:o,total:c,coins:h,xp:p,levelUps:g,before:m,first:u,found:b.found,treasureTotal:b.treasureTotal,bestCombo:b.bestCombo,best:l?l.best:null,hi:l?l.hi:0})}var Ea,Pn,b,pt,Ls,jg,gr,cu,hu,Ie,Is,ls,uu,ou,Qg,lu,gl,ex,Rw,Cw,hx=Ne(()=>{ln();ol();Kh();su();pl();Xg();au();qh();Ea=Math.PI/180,Pn=Math.PI*2,b=null,pt=null,Ls={},hu={},Ie=[0,0,0],Is={slip:0,sticky:0},ls=i=>i[Math.random()*i.length|0],uu=[[1,.35,.45],[1,.8,.2],[.35,.75,1],[.5,.95,.45],[.8,.45,1],[1,.55,.2]];ou={};Qg=i=>!!Ls[i.id+(pt.lowTex?"-lo":"")];lu=new ut;gl={battery:{model:"PU_Battery",label:"+35% battery",color:[.45,1.3,.5]},magnet:{model:"PU_Magnet",label:"Magnet!",color:[1.4,.4,.4],time:10},mega:{model:"PU_Mega",label:"Mega brush!",color:[.4,.8,1.5],time:9},bolt:{model:"PU_Bolt",label:"Turbo refill!",color:[1.5,1.2,.3],time:5},star:{model:"PU_Star",label:"Double points!",color:[1.5,1.2,.4],time:10},treat:{model:"PU_Treat",label:"Got a treat!",color:[1.3,.9,.6]}},ex=gl;Rw=[[1.2,"Drag anywhere to drive. Keep your thumb down and steer"],[8,"Push your thumb past the ring for turbo \u26A1"],[15,"Tap the screen to beep the horn"],[22,"Treasures sparkle. Find them all for a star"]],Cw=[[1.2,"Drive with WASD or the arrow keys"],[9,"Hold Space for turbo. Collecting bits refills it"],[17,"Treasures sparkle. Find them all for a star"]]});var Nw,ux,Ns,du,dx=Ne(()=>{ln();su();ol();pl();Nw={sparkle:{tex:"sparkle",add:!0,size:16},bubbles:{tex:"bubble",add:!1,size:18},hearts:{tex:"heart",add:!1,size:16},stars:{tex:"star",add:!0,size:17},leaves:{tex:"leaf",add:!1,size:16},confetti:{tex:"square",add:!1,size:11},rainbow:{tex:"dot",add:!0,size:15}},ux=[[1,.35,.45],[1,.8,.2],[.35,.75,1],[.5,.95,.45],[.8,.45,1]],Ns=new ut,du=class{constructor(t,e){let n=this.scene=new Ki;n.environment=e;let s=document.createElement("canvas");s.width=4,s.height=256;let r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,256);a.addColorStop(0,"#f7f1e7"),a.addColorStop(.55,"#efe6d8"),a.addColorStop(1,"#ded1bd"),r.fillStyle=a,r.fillRect(0,0,4,256),n.background=new Un(s),n.background.colorSpace=Re,this.camera=new nn(28,1,.05,30);let o=new Gt(new Hn(.3,.325,.06,72),new xn({color:14274495,roughness:.5,envMapIntensity:.35}));o.position.y=-.03,o.receiveShadow=!0,n.add(o),this.rim=new Gt(new wo(.302,.005,8,96).rotateX(Math.PI/2),new Fe({color:new ut(.25,.85,1).multiplyScalar(2)})),this.rim.position.y=0,n.add(this.rim);let c=new Gt(new sn(1.5,1.5).rotateX(-Math.PI/2),new Fe({map:al(),transparent:!0,depthWrite:!1,color:7035460,opacity:.35}));c.position.y=-.06,n.add(c),n.add(new Qs(16774890,10259056,.9));let l=new Ci(16773599,1.7);l.position.set(-1.2,2.2,1.6),l.castShadow=!0,l.shadow.mapSize.set(1024,1024);let u=l.shadow.camera;u.left=-.5,u.right=.5,u.top=.5,u.bottom=-.5,u.near=.5,u.far=6,l.shadow.radius=5,l.shadow.bias=-5e-4,n.add(l);let d=new Ci(13625599,1.2);d.position.set(1.4,1.2,-1.8),n.add(d),this.vac=new wa(t.getObjectByName("Vacuum"),al(),t),this.vac.reset({x:0,z:0,rot:0}),this.vac.shadow.visible=!0,n.add(this.vac.root,this.vac.shadow),this.yaw=.55,this.vel=.32,this.drag=null,this.trail=null,this.trailId="none",this.trailT=0,this.region={top:.2,bottom:.62},this.spr={}}setLook(t,e){this.vac.dress(t);let n=t.glow?.color||[.25,.85,1];if(this.rim.material.color.setRGB(n[0]*2,n[1]*2,n[2]*2),this.rainbow=!!t.glow?.rainbow,e!==void 0&&e!==this.trailId){this.trailId=e,this.trail&&(this.scene.remove(this.trail.points),this.trail=null);let s=Nw[e];if(s){let r=this.spr[s.tex]||(this.spr[s.tex]=s.tex==="dot"?Bh(64,.15):jh(s.tex));this.trail=new ei(r,160,{additive:s.add,size:s.size,gravity:e==="confetti"||e==="leaves"?.25:-.05}),this.scene.add(this.trail.points)}}}cheer(){this.vac.mood="joy",this.vac.moodT=.9,this.vel+=3}honk(){this.vac.mood="joy",this.vac.moodT=.5,this.vac.squash=1}frame(t,e,n){n&&(this.region=n);let s=this.region,r=this.camera;r.aspect=t/e;let a=(s.top+s.bottom)/2,o=s.bottom-s.top,c=Math.tan(r.fov*Math.PI/360),u=.3/Math.min(c*r.aspect,c*o)*1.08,d=.62;r.position.set(0,Math.sin(d)*u+.05,Math.cos(d)*u),r.lookAt(0,.05,0),r.setViewOffset(t,e,0,e*(.5-a),t,e),r.updateProjectionMatrix()}pointerDown(t){this.drag={x:t,t:performance.now()},this.vel=0}pointerMove(t){if(!this.drag)return;let e=t-this.drag.x,n=performance.now();this.yaw+=e*.012,this.vel=e*.012/Math.max(.008,(n-this.drag.t)/1e3),this.drag={x:t,t:n}}pointerUp(){this.drag=null,this.vel=Pe.clamp(this.vel,-8,8)}update(t,e){this.drag||(this.vel+=(.32-this.vel)*Math.min(1,t*1.2),this.yaw+=this.vel*t);let n=this.vac;if(n.heading=this.yaw,n.x=0,n.z=0,n.speed=Math.min(1,Math.abs(this.vel)*.1),n.visuals(t,e,!1,{dock:null,sleepy:!1}),this.rainbow&&(Ns.setHSL(e*.15%1,.85,.6),this.rim.material.color.setRGB(Ns.r*2,Ns.g*2,Ns.b*2)),this.trail){for(this.trailT-=t;this.trailT<=0;){this.trailT+=.06;let s=N(0,Math.PI*2),r=N(.2,.34),a=[1,1,1];switch(this.trailId){case"sparkle":a=this.vac.look.glow;break;case"bubbles":a=[.75,.9,1];break;case"hearts":a=[1,.4,.55];break;case"stars":a=[1.4,1.1,.4];break;case"leaves":a=[[.45,.7,.25],[.85,.5,.15]][Math.random()*2|0];break;case"confetti":a=ux[Math.random()*ux.length|0];break;case"rainbow":Ns.setHSL((e*.5+s/6.28)%1,.9,.6),a=[Ns.r*1.5,Ns.g*1.5,Ns.b*1.5];break}let o=this.trailId==="confetti"||this.trailId==="leaves";this.trail.emit(Math.cos(s)*r,o?.45:.02,Math.sin(s)*r,N(-.03,.03),o?-.05:N(.08,.18),N(-.03,.03),2.2,a,null,.9)}this.trail.update(t)}}}});function xx(i){te=i,document.addEventListener("click",t=>{let e=t.target.closest("[data-act]");if(!e)return;let n=e.dataset.act;e.closest(".modal")||(te.sound.ui(n==="back"?"back":"tap"),n==="back"?te.back():n==="play"?te.go("map"):n==="garage"?te.go("garage"):n==="upgrades"?te.go("upgrades"):n==="stickers"?te.go("stickers"):n==="settings"&&Bw())})}function Ca(i){let t=dn.indexOf(i);return t<=0||!!_i(dn[t-1].id)}function pu(){return dn.find(i=>Ca(i)&&!_i(i.id))||dn.find(i=>Ca(i)&&ur(_i(i.id).stars)<3)||dn[0]}function zi(i=!1){let t=Pt;me("lvlNum").textContent=t.level;let e=Fi(t.level);if(me("lvlXp").textContent=t.level>=ba?"Max level":`${ni(t.xp)} / ${ni(e)} XP`,me("lvlRing").style.strokeDashoffset=String(119.4*(1-Math.min(1,t.xp/e))),i&&fu!=null&&fu!==t.coins){let n=fu,s=t.coins,r=performance.now(),a=()=>{let o=Math.min(1,(performance.now()-r)/600);me("coinNum").textContent=ni(n+(s-n)*o),o<1&&requestAnimationFrame(a)};a(),me("coinIcon").classList.remove("bump"),me("coinIcon").offsetWidth,me("coinIcon").classList.add("bump")}else me("coinNum").textContent=ni(t.coins);fu=t.coins}function _x(){zi();let i=pu();me("homeNext").textContent=_i(i.id)?"Pick a stage":`Next: ${i.name}`;let t=Pt,e=!1;for(let[s,r]of Object.entries(cr))for(let a of r)a.free||a.level&&t.level>=a.level&&!t.seen[s+":"+a.id]&&(e=!0);me("dotGarage").classList.toggle("hide",!e),me("dotUp").classList.toggle("hide",!Wh.some(s=>{let r=cl(s.id);return r!=null&&t.coins>=r}));let n=Math.max(0,...Object.values(t.stickers));me("dotStk").classList.toggle("hide",!(n>(t.seen.stickers||0)))}function vx(){zi();let i=Zf(),t=dn.filter(n=>_i(n.id)).length;me("mapLede").textContent=`${t} of ${dn.length} rooms clean \xB7 ${i} of ${dn.length*3} \u2605`;let e=pu();me("rooms").innerHTML=dn.map((n,s)=>{let r=yi[n.room],a=_i(n.id),o=Ca(n),c=s?yi[dn[s-1].room].name.replace(/^The /,"the "):"";return`<button class="room${o?"":" locked"}${n===e&&o?" next":""}" data-stage="${n.id}"${o?"":' aria-disabled="true"'}>
      <div class="hero" style="background-image:url(assets/${r.id}/thumb.webp)"><span class="num">${s+1}</span>
        <div class="t"><div><h3>${tn(r.name)}</h3><small>${tn(r.mood)}</small></div>${o?Dw(a?.stars||0):""}</div></div>
      <div class="lv"><span class="em">${o?n.icon:"\u{1F512}"}</span><div><b>${tn(n.name)}</b><small>${o?tn(n.fun):`Clean ${tn(c)} to open`}</small></div></div>
    </button>`}).join(""),me("rooms").querySelectorAll("[data-stage]").forEach(n=>n.addEventListener("click",()=>{let s=dn.find(r=>r.id===n.dataset.stage);if(!Ca(s)){te.sound.ui("error"),te.toast("Clean the room before this one first","tip");return}te.sound.ui("open"),Fw(s)})),requestAnimationFrame(()=>{let n=me("rooms").querySelector(".room.next");n&&n.getBoundingClientRect().bottom>window.innerHeight&&n.scrollIntoView({block:"center"})})}function Pa(i,{mid:t=!1,onAct:e=null,dismiss:n=!0}={}){let s=document.createElement("div");return s.className="modal"+(t?" mid":""),s.innerHTML=`<div class="card">${i}</div>`,document.body.appendChild(s),s.addEventListener("click",r=>{if(r.target===s&&n){te.sound.ui("back"),Mi(s);return}let a=r.target.closest("[data-act]");a&&e&&e(a.dataset.act,a,s)}),s}function Mi(i){i&&i.parentNode&&i.remove()}function fx(i){let t=[];i.pet&&t.push(Uw[i.pet]);let e=i.debris||{};e.sock&&t.push("\u{1F9E6} Socks (turbo only)"),e.tennisball&&t.push("\u{1F3BE} Tennis balls"),i.puddles&&i.room===1&&t.push("\u{1F9C3} Sticky juice"),i.puddles&&i.room!==1&&t.push("\u{1F4A7} Slippery puddles"),(i.flour||i.spills?.some(s=>s.kind==="flour"))&&t.push("\u{1F33E} Flour"),i.events?.some(s=>s.type==="confetti")&&t.push("\u{1F389} Party poppers"),i.events?.some(s=>s.type==="gust")&&t.push("\u{1F342} Wind gusts"),i.spills?.some(s=>s.kind==="soil")&&t.push("\u{1FAB4} Plants");let n={skittles:"\u{1F3B3} Skittles",cans:"\u{1F96B} Tin pyramid",tproll:"\u{1F9FB} Runaway loo roll",drip:"\u{1F4A7} Leaky pipe",ramp:"\u{1F6F9} Ramp jump",tower:"\u{1F9F1} Block tower",train:"\u{1F682} Toy train",vase:"\u{1F3FA} Wobbly vase",chair:"\u{1FA91} Spinny chair",fan:"\u{1F300} Fan",printer:"\u{1F5A8}\uFE0F Runaway printer",washer:"\u{1FAE7} Walking washer",basket:"\u{1F9FA} Laundry basket",toolbox:"\u{1F9F0} Toolbox",rc:"\u{1F3CE}\uFE0F RC car"};for(let s of i.set||[])n[s.type]&&!t.includes(n[s.type])&&t.push(n[s.type]);for(let s of i.stains||[]){let r={water:"\u{1F4A7} Slippery puddles",oil:"\u{1F6E2}\uFE0F Oil slick",sawdust:"\u{1FAB5} Sawdust"}[s.kind];r&&!t.includes(r)&&t.push(r)}return t}function Fw(i){let t=_i(i.id),e=t?.stars||0,n=yi[i.room],s=`
    <div class="sheethead"><span class="em">${i.icon}</span><div><div class="sub">${tn(n.name)}</div><h2>${tn(i.name)}</h2></div></div>
    <p>${tn(i.blurb)}</p>
    ${i.fun?`<p class="funline">\u2728 ${tn(i.fun)}</p>`:""}
    <ul class="goals">
      <li class="${e&1?"on":""}"><span class="st">\u2605</span><div>Make it spotless and dock<small>Clean the floor and pick up every bit</small></div></li>
      <li class="${e&2?"on":""}"><span class="st">\u2605</span><div>Finish in under ${hs(i.par)}<small>${t?`Your best: ${hs(t.best)}`:"Turbo and combos help"}</small></div></li>
      <li class="${e&4?"on":""}"><span class="st">\u2605</span><div>Find all ${i.treasures} hidden treasures<small>Look for sparkles near walls and furniture</small></div></li>
    </ul>
    ${fx(i).length?`<div class="tags">${fx(i).map(r=>`<span class="tag">${r}</span>`).join("")}</div>`:""}
    ${t?`<p style="color:var(--soft);font-size:14px;margin-bottom:0">High score: <b>${ni(t.hi)}</b></p>`:""}
    <div class="acts"><button class="btn ghost" data-act="close">Not now</button><button class="btn led" data-act="go">Clean it!</button></div>`;Pa(s,{onAct:(r,a,o)=>{r==="close"&&(te.sound.ui("back"),Mi(o)),r==="go"&&(te.sound.ui("tap"),Mi(o),te.startStage(i))}})}function Ow(i,t){let e=i+t.join(",");if(hp[e])return hp[e];let n=new Sa;n.draw(i,"normal",0,t);let s=document.createElement("canvas");s.width=256,s.height=128;let r=s.getContext("2d");return r.fillStyle="#0c1014",r.fillRect(0,0,256,128),r.drawImage(n.canvas,0,0),hp[e]=s.toDataURL()}function kw(i,t){let e=n=>`rgb(${n.map(s=>Math.round(Math.min(1,s)*255)).join(",")})`;switch(i){case"paint":return`<span class="sw${t.metal?" metal":""}" style="background:radial-gradient(circle at 50% 50%, ${t.body} 54%, ${t.accent} 56%)"></span>`;case"glow":return t.rainbow?'<span class="sw" style="background:conic-gradient(#ff5e5e,#ffd34d,#5eff8a,#4dd2ff,#a66bff,#ff5e5e);box-shadow:0 0 14px rgba(255,255,255,.8)"></span>':`<span class="sw" style="background:${e(t.color)};box-shadow:0 0 16px ${e(t.color)},inset 0 -4px 0 rgba(0,0,0,.12)"></span>`;case"face":return`<img alt="" src="${Ow(t.id,as("glow",Pt.equip.glow).color)}">`;case"hat":return`<span class="em">${px[t.id]||"\u{1F3A9}"}</span>`;case"trail":return`<span class="em">${mx[t.id]||"\u2728"}</span>`;case"horn":return`<span class="em">${gx[t.id]||"\u{1F4E3}"}</span>`}return""}function yx(){let i={...Pt.equip,...Ra};return{look:{paint:as("paint",i.paint),glow:as("glow",i.glow),face:i.face,hat:i.hat},trail:i.trail}}function vl(i=cp){zi(),i!==cp&&(Ra={}),cp=i;let t=Pt;me("gTabs").innerHTML=Xf.map(o=>`<button role="tab" class="${o.id===i?"on":""}" data-tab="${o.id}">${o.name}</button>`).join(""),me("gTabs").querySelectorAll("[data-tab]").forEach(o=>o.addEventListener("click",()=>{te.sound.ui("tap"),vl(o.dataset.tab),te.previewLook()}));let e=Ra[i]??t.equip[i];me("gGrid").innerHTML=cr[i].map(o=>{let c=ll(i,o),l=t.equip[i]===o.id,u=c?"":o.level?`<span class="lk">\u{1F512} Lv ${o.level}</span>`:`<span class="lk"><span class="coin sm"></span>${ni(o.price)}</span>`;return c&&o.level&&(t.seen[i+":"+o.id]=1),`<button class="it${o.id===e?" sel":""}${c?"":" locked"}" data-it="${o.id}" aria-label="${tn(o.name)}">
      ${l?'<span class="ok">\u2713</span>':""}${kw(i,o)}<span class="nm">${tn(o.name)}</span>${u}</button>`}).join(""),hn(),me("gGrid").querySelectorAll("[data-it]").forEach(o=>o.addEventListener("click",()=>{Ra[i]=o.dataset.it,te.sound.ui("tap"),i==="horn"&&te.hornTest(o.dataset.it),vl(i),te.previewLook()}));let n=as(i,e),s=ll(i,n),r=t.equip[i]===n.id;me("gName").textContent=n.name;let a=me("gAct");if(a.className="btn",a.disabled=!1,r)me("gNote").textContent="Equipped",a.textContent="Equipped",a.classList.add("ghost"),a.disabled=!0;else if(s)me("gNote").textContent=i==="horn"?"Tap to hear it again":"You own this",a.textContent="Equip",a.classList.add("primary");else if(n.level)me("gNote").textContent=`Unlocks at level ${n.level}`,a.textContent=`\u{1F512} Level ${n.level}`,a.disabled=!0;else{let o=t.coins<n.price;me("gNote").textContent=o?`You need ${ni(n.price-t.coins)} more coins`:"Buy it and wear it now",a.innerHTML=`<span class="coin sm"></span> ${ni(n.price)}`,a.classList.add("gold"),a.disabled=o}a.onclick=()=>{if(!r){if(s)Xh(i,n.id),te.sound.ui("equip");else if(n.price&&$f(i,n))Xh(i,n.id),te.sound.ui("buy"),zi(!0);else{te.sound.ui("error");return}i==="hat"&&n.id!=="none"&&_n("fashion"),delete Ra[i],te.cheer(),vl(i),te.previewLook()}}}function Mx(){Ra={}}function zw(i,t){switch(i){case"battery":return t?`Now: +${t*12}% battery life`:"Now: standard battery";case"suction":return t?`Now: +${t*6}% reach, +${t*18}% power`:"Now: standard brushes";case"speed":return t?`Now: +${t*6}% top speed`:"Now: standard wheels";case"turbo":return t?`Now: +${t*20}% turbo tank`:"Now: standard tank";case"magnet":return t?`Now: pulls bits from ${Math.round([0,18,28,38,50,62][t])} cm`:"Now: no magnet"}return""}function dp(){zi();let i=Pt;me("upList").innerHTML=Wh.map(t=>{let e=i.upgrades[t.id],n=cl(t.id),s=n==null?'<button class="btn" disabled>Max</button>':`<button class="btn gold" data-up="${t.id}" ${i.coins<n?"disabled":""}><span class="coin sm"></span> ${ni(n)}</button>`;return`<div class="up"><span class="em">${t.icon}</span><div class="tx"><b>${tn(t.name)}</b><small>${tn(t.desc)}</small><small>${zw(t.id,e)}</small>
      <div class="pips">${[0,1,2,3,4].map(r=>`<i class="${r<e?"on":""}"></i>`).join("")}</div></div>${s}</div>`}).join(""),me("upList").querySelectorAll("[data-up]").forEach(t=>t.addEventListener("click",()=>{Kf(t.dataset.up)?(te.sound.ui("buy"),zi(!0),dp()):te.sound.ui("error")}))}function bx(){zi();let i=Pt,t=hr.filter(e=>i.stickers[e.id]).length;me("stkLede").textContent=`${t} of ${hr.length} collected. Each one pays out coins.`,me("stkGrid").innerHTML=hr.map(e=>{let n=!!i.stickers[e.id],s=!n&&e.stat?Math.min(1,(i.stats[e.stat]||0)/e.goal):0;return`<div class="sk${n?"":" locked"}"><span class="em">${e.icon}</span><b>${tn(e.name)}</b><small>${tn(e.desc)}</small>
      ${!n&&e.stat?`<div class="prog"><i style="width:${s*100}%"></i></div><small>${Math.floor(Math.min(e.goal,i.stats[e.stat]||0))} / ${e.goal}</small>`:""}
      <div class="rw">${n?"\u2713 Collected":`<span class="coin sm"></span> ${e.coins}`}</div></div>`}).join(""),i.seen.stickers=Date.now(),hn()}function Bw(){let i=Pt.settings,t=[["auto","Auto"],["low","Low"],["medium","Medium"],["high","High"]],e=`
    <h2>Settings</h2>
    <div class="set"><label for="sMusic">Music</label><input id="sMusic" type="range" min="0" max="1" step="0.05" value="${i.music}"></div>
    <div class="set"><label for="sSfx">Sound effects</label><input id="sSfx" type="range" min="0" max="1" step="0.05" value="${i.sfx}"></div>
    <div class="set"><label>Buttons on the</label><div class="seg">${[["left","Left"],["right","Right"]].map(([a,o])=>`<button data-act="hand" data-h="${a}" class="${(i.hand||"right")===a?"on":""}">${o}</button>`).join("")}</div></div>
    <p class="sethelp">One thumb is enough: drag to drive, push past the ring for turbo, tap to beep.</p>
    <div class="set"><label>Vibration</label><button class="tog${i.haptics?" on":""}" data-act="hap" aria-label="Vibration"></button></div>
    <div class="set"><label>Graphics</label><div class="seg">${t.map(([a,o])=>`<button data-act="q" data-q="${a}" class="${i.quality===a?"on":""}">${o}</button>`).join("")}</div></div>
    <div class="set"><label>Progress</label><button class="btn ghost" data-act="reset" style="min-height:40px;color:var(--red)">Reset</button></div>
    <div class="acts"><button class="btn primary" data-act="close">Done</button></div>`,n=Pa(e,{mid:!0,onAct:(a,o,c)=>{if(a==="close"&&(te.sound.ui("back"),Mi(c)),a==="hand"&&(i.hand=o.dataset.h,c.querySelectorAll("[data-h]").forEach(l=>l.classList.toggle("on",l===o)),hn(),te.applyHand(),te.sound.ui("tap")),a==="hap"&&(i.haptics=!i.haptics,o.classList.toggle("on",i.haptics),hn(),te.haptic(20)),a==="q"&&(i.quality=o.dataset.q,c.querySelectorAll("[data-q]").forEach(l=>l.classList.toggle("on",l===o)),hn(),te.applyQuality()),a==="reset"){if(o.dataset.sure){te.resetAll(),Mi(c);return}o.dataset.sure="1",o.textContent="Tap again to erase everything"}}}),s=n.querySelector("#sMusic"),r=n.querySelector("#sSfx");s.addEventListener("input",()=>{i.music=+s.value,te.sound.setVolumes({music:i.music}),hn()}),r.addEventListener("input",()=>{i.sfx=+r.value,te.sound.setVolumes({sfx:i.sfx}),hn()}),r.addEventListener("change",()=>te.sound.collect(3))}async function Sx(i,t){let e=yi[i.stage.room],n=["Spotless!","Squeaky clean!","Sparkling!","Tidy work!"],s=i.total>i.hi&&i.hi>0,r=`
    <div class="sub">${tn(e.name)} \xB7 ${tn(i.stage.name)}</div>
    <h2>${n[Math.random()*n.length|0]}</h2>
    <div class="rstars">
      <div class="rstar" data-i="0"><span class="s">\u2605</span><small>Cleaned up</small></div>
      <div class="rstar mid" data-i="1"><span class="s">\u2605</span><small>${hs(i.time)} of ${hs(i.stage.par)}</small></div>
      <div class="rstar" data-i="2"><span class="s">\u2605</span><small>Treasure ${i.found}/${i.treasureTotal}</small></div>
    </div>
    <ul class="lines">${i.lines.filter(p=>p[1]>0).map(p=>`<li><span>${tn(p[0])}</span><b class="num">+${ni(p[1])}</b></li>`).join("")}</ul>
    <div class="total"><span>Score${s?'<span class="newbest">NEW BEST</span>':""}</span><b class="num" id="rTotal">0</b></div>
    <div class="rew">
      <div><span class="coin"></span><span><b class="num" id="rCoins">+0</b><small>coins</small></span></div>
      <div><span style="font-size:24px">\u2728</span><span><b class="num" id="rXp">+0</b><small>XP</small></span></div>
    </div>
    <div class="xpwrap"><div class="top"><span id="rLvl">Level ${i.before.level}</span><span id="rXpTxt"></span></div><div class="xpbar"><i id="rXpBar"></i></div></div>
    <div class="acts"><button class="btn" data-act="map">Map</button><button class="btn" data-act="replay">Replay</button>${t.next?'<button class="btn led" data-act="next">Next</button>':""}</div>`,a=Pa(r,{dismiss:!1,onAct:(p,x,m)=>{te.sound.ui("tap"),Mi(m),t[p]&&t[p]()}}),o=p=>a.querySelector(p);await _l(350);for(let p=0;p<3;p++)i.mask&1<<p&&(o(`.rstar[data-i="${p}"]`).classList.add("on"),te.sound.star(p),te.haptic(25)),await _l(380);for(let p of a.querySelectorAll(".lines li"))p.classList.add("on"),await _l(90);let c=(p,x,m,g="",_=!1)=>new Promise(M=>{let y=performance.now(),E=()=>{let T=Math.min(1,(performance.now()-y)/m);p.textContent=g+ni(x*(1-Math.pow(1-T,3))),_&&te.sound.coin(),T<1&&p.isConnected?requestAnimationFrame(E):M()};E()});await c(o("#rTotal"),i.total,700),await Promise.all([c(o("#rCoins"),i.coins,700,"+",!0),c(o("#rXp"),i.xp,700,"+")]),zi(!0);let l=i.before.level,u=i.before.xp,d=o("#rXpBar"),f=p=>{d.style.width=`${Math.min(100,p*100)}%`};d.style.transition="none",f(u/Fi(l)),d.offsetWidth,d.style.transition="";let h=i.xp;for(;h>0&&a.isConnected;){let p=Fi(l)-u;h>=p&&l<ba?(f(1),await _l(550),h-=p,l++,u=0,o("#rLvl").textContent=`Level ${l}`,d.style.transition="none",f(0),d.offsetWidth,d.style.transition=""):(u+=h,h=0,f(u/Fi(l)))}o("#rXpTxt").textContent=`${ni(Pt.xp)} / ${ni(Fi(Pt.level))} XP`,i.levelUps.length&&(await _l(500),a.isConnected&&await Hw(i.levelUps))}function Hw(i){return new Promise(t=>{let e=i[i.length-1],n=i.flatMap(a=>a.unlocks),s=a=>{let o=a.item;return a.cat==="paint"?`<span class="sw" style="background:${o.body}"></span>`:a.cat==="glow"?`<span class="sw" style="background:rgb(${o.color.map(c=>Math.round(c*255)).join(",")})"></span>`:a.cat==="hat"?px[o.id]||"\u{1F3A9}":a.cat==="trail"?mx[o.id]||"\u2728":a.cat==="horn"?gx[o.id]||"\u{1F4E3}":"\u{1F600}"},r=`<div class="lvup"><div class="sub">Level up!</div><div class="big">${e.level}</div>
      ${n.length?`<p>You unlocked:</p><div class="unl">${n.map(a=>`<div>${s(a)} ${tn(a.item.name)} <small style="color:var(--soft)">${a.cat}</small></div>`).join("")}</div>`:"<p>Keep cleaning to unlock more goodies.</p>"}
      <div class="acts">${n.length?'<button class="btn" data-act="garage">Garage</button>':""}<button class="btn led" data-act="ok">Nice!</button></div></div>`;te.sound.levelUp(),te.haptic([30,60,30]),Pa(r,{mid:!0,onAct:(a,o,c)=>{te.sound.ui("tap"),Mi(c),a==="garage"&&te.toGarageFromResults(),t()}})})}function wx(i){Pa(`<div class="sub">Out of battery</div><h2>Pip ran out of juice</h2>
    <p>Keep an eye on the battery and roll back onto the dock to recharge. Turbo drains it faster.</p>
    <div class="acts"><button class="btn" data-act="map">Map</button><button class="btn led" data-act="retry">Try again</button></div>`,{mid:!0,dismiss:!1,onAct:(e,n,s)=>{te.sound.ui("tap"),Mi(s),i[e]&&i[e]()}})}function Tx(i){let t=Pt.settings,e=`<div class="sub">Paused</div><h2>${tn(i.stage.name)}</h2>
    <ul class="goals">
      <li class="${i.clean?"on":""}"><span class="st">\u2605</span><div>Make it spotless and dock</div></li>
      <li class="${i.time<=i.stage.par?"on":""}"><span class="st">\u2605</span><div>Under ${hs(i.stage.par)} <small>${hs(i.time)} so far</small></div></li>
      <li class="${i.found>=i.total?"on":""}"><span class="st">\u2605</span><div>Treasure ${i.found}/${i.total}</div></li>
    </ul>
    <div class="set"><label for="pMusic">Music</label><input id="pMusic" type="range" min="0" max="1" step="0.05" value="${t.music}"></div>
    <div class="set"><label for="pSfx">Sound effects</label><input id="pSfx" type="range" min="0" max="1" step="0.05" value="${t.sfx}"></div>
    <div class="acts col"><button class="btn led" data-act="resume">Keep cleaning</button>
    <div class="acts" style="margin:0"><button class="btn" data-act="restart">Restart</button><button class="btn" data-act="map">Quit</button></div></div>`,n=Pa(e,{mid:!0,dismiss:!1,onAct:(a,o,c)=>{te.sound.ui("tap"),Mi(c),i[a]&&i[a]()}}),s=n.querySelector("#pMusic"),r=n.querySelector("#pSfx");return s.addEventListener("input",()=>{t.music=+s.value,te.sound.setVolumes({music:t.music}),hn()}),r.addEventListener("input",()=>{t.sfx=+r.value,te.sound.setVolumes({sfx:t.sfx}),hn()}),n}function Ax(i,t,e){Ex.push([i,t,e]),up||Rx()}function Rx(){let i=Ex.shift();if(!i){up=!1;return}up=!0,me("bnEm").textContent=i[0],me("bnSm").textContent=i[1],me("bnTx").textContent=i[2],me("banner").classList.add("on"),te.sound.sticker(),setTimeout(()=>{me("banner").classList.remove("on"),setTimeout(Rx,450)},2600)}var me,te,hs,ni,tn,Dw,px,mx,gx,Uw,fu,cp,Ra,hp,_l,Ex,up,Cx=Ne(()=>{qh();au();pl();me=i=>document.getElementById(i),te=null,hs=i=>(i=Math.max(0,Math.floor(i)),`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`),ni=i=>Math.round(i).toLocaleString("en-GB"),tn=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Dw=i=>`<span class="stars">${[1,2,4].map(t=>`<s class="${i&t?"on":""}">\u2605</s>`).join("")}</span>`,px={none:"\u{1F6AB}",Party:"\u{1F973}",Chef:"\u{1F9D1}\u200D\u{1F373}",Bow:"\u{1F380}",Flower:"\u{1F33C}",Propeller:"\u{1F9E2}",CatEars:"\u{1F431}",TopHat:"\u{1F3A9}",Cowboy:"\u{1F920}",Antenna:"\u{1F4E1}",Viking:"\u{1FA96}",Crown:"\u{1F451}",Halo:"\u{1F607}"},mx={none:"\u{1F6AB}",sparkle:"\u2728",bubbles:"\u{1FAE7}",hearts:"\u{1F495}",stars:"\u2B50",leaves:"\u{1F343}",confetti:"\u{1F38A}",rainbow:"\u{1F308}"},gx={classic:"\u{1F4E3}",chirp:"\u{1F426}",robot:"\u{1F916}",honk:"\u{1FABF}",kazoo:"\u{1F3BA}",meow:"\u{1F63A}"},Uw={cat:"\u{1F431} Mochi the cat",dog:"\u{1F436} Rover the dog"};fu=null;cp="paint",Ra={},hp={};_l=i=>new Promise(t=>setTimeout(t,i));Ex=[],up=!1});var Zw=o_(()=>{ln();ol();Dg();qh();hx();au();dx();Cx();var Ut=i=>document.getElementById(i),Ds=Ut("c"),Tp=matchMedia("(pointer: coarse)").matches,Ep=Tp||Math.min(screen.width,screen.height)<700,Ux={low:{pr:1,bloom:!1,shadow:1024},medium:{pr:1.5,bloom:!0,shadow:1024},high:{pr:2,bloom:!0,shadow:2048}},Mp=()=>{let i=Pt.settings.quality;return i==="auto"?Ep?"medium":"high":i},Ml=1,{renderer:wl,scene:xu,camera:yr,composer:Tl,bloom:Fx,envTex:Ox}=yg(Ds,{samples:Ep?2:4}),Px=Tl.passes[0],kx=new ya,Ix=()=>{},bl=/[?&]test\b/.test(location.search),Ge=new Proxy(kx,{get(i,t){let e=i[t];return bl&&typeof e=="function"?Ix:typeof e=="function"?(...n)=>{try{return e.apply(i,n)}catch(s){console.warn("sound",t,s)}}:e===void 0&&typeof t=="string"?Ix:e}}),Ap=new Vh,_r={renderer:wl,scene:xu,camera:yr,envTex:Ox,sound:Ge,props:null,levels:null,touch:Tp,lowTex:Ep||Mp()==="low",shadowSize:Ux[Mp()].shadow,toast:Sp,pop:Yw,haptic:br,onFinish:Ww,onFail:Xw,onStart:Vw};function _u(){let i=Ux[Mp()],t=Pt.settings.quality==="auto",e=Math.max(.75,Math.min(window.devicePixelRatio||1,i.pr)*(t?Ml:1));wl.setPixelRatio(e),Tl.setPixelRatio(e),Zx=i.bloom&&(!t||Ml>.7),_r.shadowSize=i.shadow,Au()}var Kt="loading",en=null,vu=null,yu=null,yl=null,bp=new Do,Se={keys:new Set,joy:null,touchTurbo:!1,thumbTurbo:!1};function zx(i){yu=i,Ge.music(i)}var Su=["home","map","garage","upgrades","stickers"];function Bx(i){for(let t of Su)Ut(t).classList.toggle("hide",t!==i);Ut("top").classList.toggle("hide",!i),Ut("backBtn").classList.toggle("hide",i==="home"),Ut("backFab").classList.toggle("hide",!["map","upgrades","stickers"].includes(i)),Ut("top").classList.toggle("solidbg",["map","upgrades","stickers"].includes(i))}function wu(i){Ut("hud").classList.toggle("hide",!i),Ut("ctrl").classList.toggle("hide",!i),Ut("keys").classList.toggle("hide",!i||Tp),i||(Se.joy=null,Se.touchTurbo=!1,Se.thumbTurbo=!1,Ut("joy").classList.add("hide"),Ut("turboBtn").classList.remove("on"))}function Hx(){document.querySelectorAll(".modal").forEach(i=>i.remove()),yl=null}function ds(i){Hx(),Tu(),(Kt==="play"||Kt==="paused"||Kt==="results"||Kt==="fail")&&(Ge.hum(0,!1,!1),Ge.setPaused(!1),Ge.setIntensity(0)),Kt==="garage"&&i!=="garage"&&(Mx(),en.setLook(xl(),Pt.equip.trail)),Kt=i,wu(!1),Bx(i),yu!=="menu"&&zx("menu");let t=window.innerWidth,e=window.innerHeight;switch(i){case"home":_x(),en.setLook(xl(),Pt.equip.trail),en.frame(t,e,t>e?{top:.12,bottom:.78}:{top:.21,bottom:.64});break;case"map":vx();break;case"garage":vl(),Vx(),en.frame(t,e,t>e?{top:.12,bottom:.4}:{top:.1,bottom:.44});break;case"upgrades":dp();break;case"stickers":bx();break}}function Gx(){Su.includes(Kt)&&Kt!=="home"&&ds("home")}function Vx(){let i=yx();en.setLook(i.look,i.trail)}var fp=0;async function Na(i){Ge.start(),Hx(),Tu();let t=yi[i.room];!Qg(t)&&(fp=0,Ut("busyTxt").textContent=`Heading to ${t.name}\u2026`,Ut("busyBar").style.width="4%",Ut("busy").classList.remove("hide"));try{await tx(i,s=>{fp+=s,Ut("busyBar").style.width=`${Math.min(96,4+fp/1048576/(_r.lowTex?2.2:6)*92)}%`})}catch(s){console.error(s),Ut("busyTxt").textContent="Could not load this room. Check your connection and try again.",setTimeout(()=>Ut("busy").classList.add("hide"),2500);return}Ut("busy").classList.add("hide"),vu=i,Kt="play",Bx(null),wu(!0),Rp.reset(),Se.keys.clear(),Au(),Eu(0,!0);let n=Ut("stageTitle");Ut("stTitleRoom").textContent=t.name,Ut("stTitleName").textContent=i.name,n.classList.remove("on"),n.offsetWidth,n.classList.add("on"),zx(t.music),Ge.setPaused(!1),Ge.undock()}function Vw(){}function Ww(i){Kt="results",Tu(),wu(!1),Ut("hud").classList.remove("hide"),Ge.win(),br([30,50,30]);let t=$g(i.stage.id),e=dn[t+1],n=e&&Ca(e);setTimeout(()=>{Kt==="results"&&Sx(i,{next:n?()=>Na(e):null,replay:()=>Na(i.stage),map:()=>ds("map")})},900)}function Xw(){Kt==="play"&&(Kt="fail",Tu(),wu(!1),Ge.fail(),br(120),wx({retry:()=>Na(vu),map:()=>ds("map")}))}function Mr(i){let t=b;i&&Kt==="play"?(Kt="paused",Ge.setPaused(!0),Se.joy=null,Se.touchTurbo=!1,Se.thumbTurbo=!1,vr=null,Ut("joy").classList.add("hide"),yl=Tx({stage:vu,time:t.time,found:t.found,total:t.treasureTotal,clean:t.complete,resume:()=>Mr(!1),restart:()=>Na(vu),map:()=>ds("map")})):!i&&Kt==="paused"&&(yl&&(Mi(yl),yl=null),Kt="play",Ge.setPaused(!1))}var Lx={tip:"\u{1F4A1}",cat:"\u{1F431}",dog:"\u{1F436}",warn:"\u{1F50B}",good:"\u2728"},Mu=0,Sl=0,La=[];function Sp(i,t="",e=2.8){if(Sl>0&&t!=="good"&&t!=="warn"){La.length<2&&!La.some(n=>n[0]===i)&&La.push([i,t,e]);return}Wx(i,t,e)}function Wx(i,t,e){let n=Ut("toast");if(n.textContent="",Lx[t]){let r=document.createElement("span");r.className="em",r.textContent=Lx[t],n.appendChild(r)}let s=document.createElement("span");s.textContent=i,n.appendChild(s),n.className="on"+(t==="good"?" good":t==="warn"?" warn":""),Mu=e,Sl=t==="good"?3:1.4}function Tu(){La.length=0,Mu=0,Sl=0,Ut("toast").classList.remove("on")}function qw(i){if(Mu-=i,Sl-=i,Mu<=0&&Ut("toast").classList.remove("on"),Sl<=0&&La.length&&(Kt==="play"||Su.includes(Kt))){let[t,e,n]=La.shift();Wx(t,e,n)}}var pp=new L,mu=new L;function Yw(i,t,e,n,s=""){let r=Ut("pops");r.childElementCount>14&&r.firstElementChild.remove(),pp.set(i,t,e).project(yr);let a=document.createElement("div");a.className="popt "+s,a.textContent=n,a.style.left=`${(pp.x*.5+.5)*window.innerWidth}px`,a.style.top=`${(-pp.y*.5+.5)*window.innerHeight}px`,r.appendChild(a),setTimeout(()=>a.remove(),1050)}function br(i){if(!(!Pt.settings.haptics||!navigator.vibrate))try{navigator.vibrate(i)}catch{}}var Rp={score:0,shownMult:1,chipKey:"",reset(){let i=b;this.score=0,this.shownMult=1,this.chipKey="",Ut("score").textContent="0",Ut("combo").classList.add("hide"),Ut("parTxt").textContent=`/ ${hs(i.stage.par)}`,Ut("chips").innerHTML="",Ut("treChip").classList.toggle("hide",!i.treasureTotal)},seek(i){let t=Ut("seek"),e=i.seek,n=!1;if(e&&Kt==="play"&&!i.vac.docked){mu.set(e.x,.05,e.z).project(yr);let s=window.innerWidth,r=window.innerHeight,o=qx().top+40,c=r-(r>s?140:90),l=34,u=s-34,d=(mu.x*.5+.5)*s,f=(-mu.y*.5+.5)*r,h=mu.z>1;if(h||d<l||d>u||f<o||f>c){let p=s/2,x=(o+c)/2,m=d-p,g=f-x;h&&(m=-m,g=-g);let _=Math.min((u-p)/Math.max(.001,Math.abs(m)),(c-x)/Math.max(.001,Math.abs(g)));d=p+m*_,f=x+g*_,t.style.transform=`translate(${d-23}px, ${f-23}px)`,t.firstElementChild.style.transform=`rotate(${Math.atan2(g,m)}rad)`,t.classList.toggle("dock",!!e.dock),n=!0}}t.classList.toggle("hide",!n)},update(i){let t=b,e=t.vac,n=Math.min(1,t.clean/t.goal);Ut("cleanTxt").textContent=`${Math.floor(n*100)}%`,Ut("cleanRing").style.strokeDashoffset=String(87.96*(1-n));let s=t.endgame&&!t.complete&&t.bits>0;Ut("leftChip").classList.toggle("hide",!s),s&&(Ut("leftTxt").textContent=`${t.bits} bit${t.bits===1?"":"s"} left`),this.seek(t),Ut("timeTxt").textContent=hs(t.time),Ut("timeBox").classList.toggle("over",t.time>t.stage.par);let r=Ut("batt");if(Ut("battFill").style.width=`${Math.max(0,e.battery)}%`,r.className="batt"+(e.docked&&e.battery<99.5?" charging":e.battery<=20?" low":e.battery<=50?" mid":""),this.score<t.score){let d=this.score;if(this.score=Math.min(t.score,this.score+Math.max(1,(t.score-this.score)*Math.min(1,i*10))),Ut("score").textContent=Math.round(this.score).toLocaleString("en-GB"),t.score-d>80){let f=Ut("score");f.classList.remove("bump"),f.offsetWidth,f.classList.add("bump")}}if(t.mult!==this.shownMult){this.shownMult=t.mult;let d=Ut("combo");d.classList.toggle("hide",t.mult<=1),d.textContent=`\xD7${t.mult} combo`,d.classList.remove("bump"),d.offsetWidth,d.classList.add("bump")}Ut("treTxt").textContent=`${t.found}/${t.treasureTotal}`,Ut("treChip").classList.toggle("done",t.found>=t.treasureTotal&&t.treasureTotal>0);let a=Object.entries(t.pu).filter(([,d])=>d>0).map(([d])=>d);t.treat&&a.push("treat");let o=a.join(",");if(o!==this.chipKey){this.chipKey=o;let d={magnet:"\u{1F9F2}",mega:"\u{1F300}",star:"\u2B50",bolt:"\u26A1",treat:"\u{1F9B4}"},f={magnet:"Magnet",mega:"Mega brush",star:"Double points",bolt:"Free turbo",treat:"Treat"};Ut("chips").innerHTML=a.map(h=>`<div class="pchip" data-k="${h}"><span class="em">${d[h]}</span>${f[h]}${h==="treat"?"":"<i><b></b></i>"}</div>`).join("")}for(let d of Ut("chips").children){let f=d.dataset.k,h=d.querySelector("i b");h&&(h.style.width=`${Math.max(0,t.pu[f]/ex[f].time)*100}%`)}let c=Ut("turboBtn");Ut("turboRing").style.strokeDashoffset=String(301.6*(1-t.turbo/t.turboCap)),c.classList.toggle("on",t.turboOn),c.classList.toggle("empty",t.turbo<6&&!(t.pu.bolt>0)),c.classList.toggle("full",t.turbo>=t.turboCap-.5);let l=t.pet,u=l&&l.visible&&["toSpill","aim","shakeWarn","shake"].includes(l.state);Ut("beepBtn").classList.toggle("hot",!!u),Ut("beepBtn").classList.toggle("cool",t.beepCD>0)}},Ia=new L,gu=110,Xx=0;function qx(){let i=window.innerWidth,t=window.innerHeight;return t>i?{top:gu+6,bottom:Math.max(30,Xx-14),side:6,minPPM:Pe.clamp(i/3.4,78,150)}:t<520?{top:gu+4,bottom:10,side:10,minPPM:70}:{top:gu+10,bottom:40,side:24,minPPM:78}}function Eu(i,t=!1){let e=b;if(!e)return;let n=e.vac,s=.3*Math.min(1,n.speed/1.3),r=n.x+Math.sin(n.heading)*s,a=n.z+Math.cos(n.heading)*s;if(t)Ia.set(r,0,a);else{let o=1-Math.exp(-i*4.5);Ia.x+=(r-Ia.x)*o,Ia.z+=(a-Ia.z)*o}Mg(yr,e,window.innerWidth,window.innerHeight,Ia,qx())}function Au(){let i=window.innerWidth,t=window.innerHeight;if(wl.setSize(i,t,!1),Tl.setSize(i,t),!Ut("hud").classList.contains("hide")){gu=Ut("hud").getBoundingClientRect().bottom-30;let e=Ut("ctrl").getBoundingClientRect();Xx=e.height>0?t-e.top:0}en&&(Kt==="home"?en.frame(i,t,i>t?{top:.12,bottom:.78}:{top:.21,bottom:.64}):Kt==="garage"?en.frame(i,t,i>t?{top:.12,bottom:.4}:{top:.1,bottom:.44}):en.frame(i,t)),b&&Eu(0,!0)}window.addEventListener("resize",Au);var $w=new Set(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyA","KeyD","KeyW","KeyS","Space","ShiftLeft","ShiftRight"]);window.addEventListener("keydown",i=>{if(i.code==="Escape"||i.code==="KeyP"){if(Kt==="play"){Mr(!0);return}if(Kt==="paused"){Mr(!1);return}if(i.code==="Escape"){let t=document.querySelectorAll(".modal");if(t.length&&!["results","fail"].includes(Kt)){t[t.length-1].remove();return}Gx()}return}if(Kt==="play"){if((i.code==="KeyB"||i.code==="KeyH")&&!i.repeat){Ru();return}$w.has(i.code)&&(i.preventDefault(),Se.keys.add(i.code))}});window.addEventListener("keyup",i=>Se.keys.delete(i.code));window.addEventListener("blur",()=>{Se.keys.clear(),Se.joy=null,Se.touchTurbo=!1,Se.thumbTurbo=!1,Ut("joy").classList.add("hide")});function Yx(){let i=Se.keys,t=(i.has("KeyD")||i.has("ArrowRight")?1:0)-(i.has("KeyA")||i.has("ArrowLeft")?1:0),e=(i.has("KeyW")||i.has("ArrowUp")?1:0)-(i.has("KeyS")||i.has("ArrowDown")?1:0);Se.joy&&(t=Se.joy.x,e=Se.joy.y);let n=Math.hypot(t,e);return n>1&&(t/=n,e/=n),{x:t,y:e,turbo:Se.touchTurbo||Se.thumbTurbo||i.has("Space")||i.has("ShiftLeft")||i.has("ShiftRight")}}var vr=null,us={x:0,y:0},$x=0,bu=0,xr=56,Kw=1.38,Jw=1.18,mp=2.1,Kx=i=>{i!==Se.thumbTurbo&&(Se.thumbTurbo=i,Ut("joy").classList.toggle("turbo",i),i&&br(12))};Ds.addEventListener("pointerdown",i=>{if(Ge.start(),Kt==="home"||Kt==="garage"){en.pointerDown(i.clientX),Ds.setPointerCapture(i.pointerId),vr=i.pointerId;return}if(Kt!=="play"||vr!=null)return;vr=i.pointerId,us={x:i.clientX,y:i.clientY},$x=performance.now(),bu=0,Se.joy={x:0,y:0};let t=Ut("joy");t.style.left=`${i.clientX}px`,t.style.top=`${i.clientY}px`,t.firstElementChild.style.transform="",t.classList.remove("hide","turbo"),Ds.setPointerCapture(i.pointerId)});Ds.addEventListener("pointermove",i=>{if(i.pointerId!==vr)return;if(Kt==="home"||Kt==="garage"){en.pointerMove(i.clientX);return}if(!Se.joy)return;let t=i.clientX-us.x,e=i.clientY-us.y,n=Math.hypot(t,e);bu=Math.max(bu,n),n>xr*mp&&(us.x=i.clientX-t/n*xr*mp,us.y=i.clientY-e/n*xr*mp,Ut("joy").style.left=`${us.x}px`,Ut("joy").style.top=`${us.y}px`,t=i.clientX-us.x,e=i.clientY-us.y);let s=Math.hypot(t,e);Kx(s>xr*(Se.thumbTurbo?Jw:Kw));let r=Math.min(s,xr*(Se.thumbTurbo?1.4:1))/(s||1);Se.joy={x:Math.min(1,s/xr)*t/(s||1),y:-Math.min(1,s/xr)*e/(s||1)},Ut("joy").firstElementChild.style.transform=`translate(${t*r}px,${e*r}px)`});var Jx=i=>{i.pointerId===vr&&(vr=null,en&&en.pointerUp(),Kt==="play"&&Se.joy&&performance.now()-$x<230&&bu<14&&Ru(),Se.joy=null,Kx(!1),Ut("joy").classList.add("hide"))};Ds.addEventListener("pointerup",Jx);Ds.addEventListener("pointercancel",Jx);var Da=Ut("turboBtn");Da.addEventListener("pointerdown",i=>{i.preventDefault(),Ge.start(),Se.touchTurbo=!0,Da.setPointerCapture(i.pointerId),br(12)});var Cp=()=>{Se.touchTurbo=!1};Da.addEventListener("pointerup",Cp);Da.addEventListener("pointercancel",Cp);Da.addEventListener("lostpointercapture",Cp);Da.addEventListener("contextmenu",i=>i.preventDefault());var jx=Ut("beepBtn");jx.addEventListener("pointerdown",i=>{i.preventDefault(),Ru()});jx.addEventListener("contextmenu",i=>i.preventDefault());function Ru(){Kt==="play"&&nx()&&br(15)}Ut("pauseBtn").addEventListener("click",()=>{Ge.ui("tap"),Mr(!0)});var Nx=!1,jw=()=>{if(bl)return;let i=Pt.settings;Ap.set(i.music>0||i.sfx>0),Ge.start(),!Nx&&(Nx=!0,Ge.setVolumes({music:i.music,sfx:i.sfx}),yu&&Ge.music(yu))};for(let i of["pointerdown","pointerup","touchend","click","keydown"])window.addEventListener(i,jw,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden?(Kt==="play"&&!bl&&Mr(!0),Ge.setPaused(!0)):Kt!=="paused"&&Ge.setPaused(!1),Ap.sync()});Ds.addEventListener("contextmenu",i=>i.preventDefault());var gp=0,xp=0,_p=0,vp=0,Zx=!0;function wp(i,t,e,n=!0){Fx.enabled=Zx&&n,Px.scene=i,Px.camera=t,wl.toneMappingExposure=e,Tl.render()}function Qx(){requestAnimationFrame(Qx);let i=bp.getDelta(),t=Math.min(i,1/30),e=bp.elapsedTime;if(qw(t),vp-=t,vp<=0){vp=.5;let s=jf();for(let r of s)Ax(r.icon,`Sticker \xB7 +${r.coins} coins`,r.name);s.length&&(hn(),Su.includes(Kt)&&zi(!0))}let n=b;if(Kt==="home"||Kt==="garage")en.update(t,e),Ge.tick(t),wp(en.scene,en.camera,1,!1);else if(n&&(Kt==="play"||Kt==="results"||Kt==="fail"||Kt==="paused")){if(Kt!=="paused"?lp(t,e,Kt==="play",Yx()):Ge.tick(t),Eu(t),Kt==="play"||Kt==="paused"?Rp.update(t):Ut("seek").classList.add("hide"),wp(xu,yr,n.def.lighting.gameExposure??1),Kt==="play"&&Pt.settings.quality==="auto"&&i<.25&&(_p+=i,xp++,gp+=i,gp>3)){let s=_p/xp;gp=0,_p=0,xp=0,s>1/40&&Ml>.6&&(Ml-=.15,_u())}}else Ge.tick(t)}var yp=0;function Dx(i){yp+=i,Ut("loadTxt").textContent=`${(yp/1048576).toFixed(1)} MB loaded`,Ut("loadBar").style.width=`${Math.min(96,4+yp/1048576/2.5*92)}%`}var t_=()=>document.body.classList.toggle("lefty",Pt.settings.hand==="left");t_();xx({sound:Ge,toast:Sp,haptic:br,go:ds,back:Gx,startStage:Na,previewLook:Vx,applyQuality:_u,applyHand:t_,hornTest:i=>{Ge.beep(i),en.honk()},cheer:()=>en.cheer(),toGarageFromResults:()=>ds("garage"),resetAll:()=>{qf(),Ml=1,_u(),ds("home"),Sp("Fresh start! Progress erased","tip")}});(async function(){try{_u();let[t,e]=await Promise.all([xa("assets/levels.json",Dx),kh("assets/props.gltf.json",Dx)]);_r.levels=JSON.parse(new TextDecoder().decode(t)).levels,_r.props=e.scene,_r.props.updateMatrixWorld(!0),Zg(_r),en=new du(_r.props,Ox),Ut("loading").classList.add("hide"),ds("home"),Au(),Qx(),op(yi[pu().room],()=>{}).catch(()=>{}),window.__pip={get G(){return b},get state(){return Kt},input:Se,go:ds,startStage:Na,STAGES:dn,P:hl,scene:xu,camera:yr,renderer:wl,composer:Tl,bloom:Fx,studio:()=>en,sound:kx,media:Ap,pause:Mr},bl&&(window.__pip.beep=()=>Ru());let n=0;bl&&(window.__pip.step=(s=60,r=1/60)=>{Kt==="paused"&&(document.querySelectorAll(".modal").forEach(o=>o.remove()),Mr(!1));let a=n=Math.max(n,bp.elapsedTime);for(let o=0;o<s&&b&&Kt==="play";o++)a+=r,lp(r,a,!0,Yx());return n=a,b&&(Eu(.5),Kt==="play"&&Rp.update(r),wp(xu,yr,b.def.lighting.gameExposure??1)),Kt})}catch(t){console.error(t),Ut("loadTxt").textContent=`Something went wrong while loading: ${t.message}`}})()});Zw();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
