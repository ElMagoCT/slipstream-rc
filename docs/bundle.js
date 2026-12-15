(()=>{var x1=0,Il=1,_1=2;var Pl=1,Ia=2,$n=3,oi=0,Lt=1,Ht=2,ui=0,qi=1,Dl=2,Ll=3,Ul=4,v1=5,Ti=100,y1=101,M1=102,b1=103,S1=104,T1=200,w1=201,E1=202,A1=203,ta=204,na=205,C1=206,R1=207,I1=208,P1=209,D1=210,L1=211,U1=212,N1=213,F1=214,Pa=0,Da=1,La=2,Yi=3,Ua=4,Na=5,Fa=6,Ba=7,Nl=0,B1=1,O1=2,di=0,z1=1,k1=2,V1=3,G1=4,H1=5,W1=6,X1=7;var Fl=300,Qi=301,er=302,Hr=303,Oa=304,ts=306,Ir=1e3,Si=1001,ia=1002,on=1003,q1=1004;var ns=1005;var zn=1006,za=1007;var Ii=1008;var Vn=1009,Bl=1010,Ol=1011,Wr=1012,ka=1013,Pi=1014,Gn=1015,Di=1016,Va=1017,Ga=1018,Xr=1020,zl=35902,kl=35899,Vl=1021,Gl=1022,Cn=1023,Pr=1026,qr=1027,Ha=1028,Wa=1029,Hl=1030,Xa=1031;var qa=1033,is=33776,rs=33777,ss=33778,as=33779,Ya=35840,Za=35841,Ja=35842,$a=35843,Ka=36196,ja=37492,Qa=37496,eo=37808,to=37809,no=37810,io=37811,ro=37812,so=37813,ao=37814,oo=37815,lo=37816,co=37817,ho=37818,uo=37819,fo=37820,po=37821,mo=36492,go=36494,xo=36495,_o=36283,vo=36284,yo=36285,Mo=36286;var T0=2300,ra=2301,Qs=2302,_l=2400,vl=2401,yl=2402;var Y1=3200,Z1=3201;var Wl=0,J1=1,fi="",wt="srgb",Zi="srgb-linear",w0="linear",ht="srgb";var Wi=7680;var Ml=519,$1=512,K1=513,j1=514,Xl=515,Q1=516,eh=517,th=518,nh=519,bl=35044;var ql="300 es",On=2e3,E0=2001;var li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xo=Math.PI/180,sa=180/Math.PI;function Yr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Ru(n,e){return(n%e+e)%e}function qo(n,e,t){return(1-t)*n+t*e}function p0(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ie=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ci=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],p=s[a+0],f=s[a+1],x=s[a+2],_=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=x,e[t+3]=_;return}if(u!==_||c!==p||l!==f||h!==x){let m=1-o,d=c*p+l*f+h*x+u*_,M=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let T=Math.sqrt(S),E=Math.atan2(T,d*M);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}let g=o*M;if(c=c*m+p*g,l=l*m+f*g,h=h*m+x*g,u=u*m+_*g,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[a],p=s[a+1],f=s[a+2],x=s[a+3];return e[t]=o*x+h*u+c*f-l*p,e[t+1]=c*x+h*p+l*u-o*f,e[t+2]=l*x+h*f+o*p-c*u,e[t+3]=h*x-o*u-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(s/2),p=c(i/2),f=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=p*h*u+l*f*x,this._y=l*f*u-p*h*x,this._z=l*h*x+p*f*u,this._w=l*h*u-p*f*x;break;case"YXZ":this._x=p*h*u+l*f*x,this._y=l*f*u-p*h*x,this._z=l*h*x-p*f*u,this._w=l*h*u+p*f*x;break;case"ZXY":this._x=p*h*u-l*f*x,this._y=l*f*u+p*h*x,this._z=l*h*x+p*f*u,this._w=l*h*u-p*f*x;break;case"ZYX":this._x=p*h*u-l*f*x,this._y=l*f*u+p*h*x,this._z=l*h*x-p*f*u,this._w=l*h*u+p*f*x;break;case"YZX":this._x=p*h*u+l*f*x,this._y=l*f*u+p*h*x,this._z=l*h*x-p*f*u,this._w=l*h*u-p*f*x;break;case"XZY":this._x=p*h*u-l*f*x,this._y=l*f*u-p*h*x,this._z=l*h*x+p*f*u,this._w=l*h*u+p*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=i+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=a*u+this._w*p,this._x=i*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yo.copy(this).projectOnVector(e),this.sub(Yo)}reflect(e){return this.sub(Yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yo=new O,qc=new ci,je=class n{constructor(e,t,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],p=i[2],f=i[5],x=i[8],_=r[0],m=r[3],d=r[6],M=r[1],S=r[4],g=r[7],T=r[2],E=r[5],R=r[8];return s[0]=a*_+o*M+c*T,s[3]=a*m+o*S+c*E,s[6]=a*d+o*g+c*R,s[1]=l*_+h*M+u*T,s[4]=l*m+h*S+u*E,s[7]=l*d+h*g+u*R,s[2]=p*_+f*M+x*T,s[5]=p*m+f*S+x*E,s[8]=p*d+f*g+x*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,p=o*c-h*s,f=l*s-a*c,x=t*u+i*p+r*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=u*_,e[1]=(r*l-h*i)*_,e[2]=(o*i-r*a)*_,e[3]=p*_,e[4]=(h*t-r*c)*_,e[5]=(r*s-o*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Zo.makeScale(e,t)),this}rotate(e){return this.premultiply(Zo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zo=new je;function Yl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ih(){let n=Dr("canvas");return n.style.display="block",n}var Yc={};function Lr(n){n in Yc||(Yc[n]=!0,console.warn(n))}function rh(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Zc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iu(){let n={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ht&&(r.r=ai(r.r),r.g=ai(r.g),r.b=ai(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=Rr(r.r),r.g=Rr(r.g),r.b=Rr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fi?w0:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zi]:{primaries:e,whitePoint:i,transfer:w0,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),n}var ot=Iu();function ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mr,aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mr===void 0&&(mr=Dr("canvas")),mr.width=e.width,mr.height=e.height;let r=mr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ai(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ai(t[i]/255)*255):t[i]=ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pu=0,Ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Jo(r[a].image)):s.push(Jo(r[a]))}else s=Jo(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Jo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?aa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Du=0,$o=new O,Jt=class n extends li{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Si,r=Si,s=zn,a=Ii,o=Cn,c=Vn,l=n.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Yr(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($o).x}get height(){return this.source.getSize($o).y}get depth(){return this.source.getSize($o).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ir:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ir:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Fl;Jt.DEFAULT_ANISOTROPY=1;var mt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],f=c[5],x=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,g=(f+1)/2,T=(d+1)/2,E=(h+p)/4,R=(u+_)/4,w=(x+m)/4;return S>g&&S>T?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=E/i,s=R/i):g>T?g<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),i=E/r,s=w/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=R/s,r=w/s),this.set(i,r,s,t),this}let M=Math.sqrt((m-x)*(m-x)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-_)/M,this.z=(p-h)/M,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends li{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Jt(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends oa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},A0=class extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var la=class extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(s,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ps.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ps.copy(i.boundingBox)),Ps.applyMatrix4(e.matrixWorld),this.union(Ps)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(m0),Ds.subVectors(this.max,m0),gr.subVectors(e.a,m0),xr.subVectors(e.b,m0),_r.subVectors(e.c,m0),gi.subVectors(xr,gr),xi.subVectors(_r,xr),ki.subVectors(gr,_r);let t=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-ki.z,ki.y,gi.z,0,-gi.x,xi.z,0,-xi.x,ki.z,0,-ki.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-ki.y,ki.x,0];return!Ko(t,gr,xr,_r,Ds)||(t=[1,0,0,0,1,0,0,0,1],!Ko(t,gr,xr,_r,Ds))?!1:(Ls.crossVectors(gi,xi),t=[Ls.x,Ls.y,Ls.z],Ko(t,gr,xr,_r,Ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new O,new O,new O,new O,new O,new O,new O,new O],Nn=new O,Ps=new Yn,gr=new O,xr=new O,_r=new O,gi=new O,xi=new O,ki=new O,m0=new O,Ds=new O,Ls=new O,Vi=new O;function Ko(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Vi.fromArray(n,s);let o=r.x*Math.abs(Vi.x)+r.y*Math.abs(Vi.y)+r.z*Math.abs(Vi.z),c=e.dot(Vi),l=t.dot(Vi),h=i.dot(Vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Lu=new Yn,g0=new O,jo=new O,wi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lu.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;g0.subVectors(e,this.center);let t=g0.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(g0,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(g0.copy(e.center).add(jo)),this.expandByPoint(g0.copy(e.center).sub(jo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ni=new O,Qo=new O,Us=new O,_i=new O,el=new O,Ns=new O,tl=new O,ca=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Qo.copy(e).add(t).multiplyScalar(.5),Us.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(Qo);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Us),o=_i.dot(this.direction),c=-_i.dot(Us),l=_i.lengthSq(),h=Math.abs(1-a*a),u,p,f,x;if(h>0)if(u=a*c-o,p=a*o-c,x=s*h,u>=0)if(p>=-x)if(p<=x){let _=1/h;u*=_,p*=_,f=u*(u+a*p+2*o)+p*(a*u+p+2*c)+l}else p=s,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*c)+l;else p=-s,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*c)+l;else p<=-x?(u=Math.max(0,-(-a*s+o)),p=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+p*(p+2*c)+l):p<=x?(u=0,p=Math.min(Math.max(-s,-c),s),f=p*(p+2*c)+l):(u=Math.max(0,-(a*s+o)),p=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+p*(p+2*c)+l);else p=a>0?-s:s,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Qo).addScaledVector(Us,p),f}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let i=ni.dot(this.direction),r=ni.dot(ni)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,i,r,s){el.subVectors(t,e),Ns.subVectors(i,e),tl.crossVectors(el,Ns);let a=this.direction.dot(tl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_i.subVectors(this.origin,e);let c=o*this.direction.dot(Ns.crossVectors(_i,Ns));if(c<0)return null;let l=o*this.direction.dot(el.cross(_i));if(l<0||c+l>a)return null;let h=-o*_i.dot(tl);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class n{constructor(e,t,i,r,s,a,o,c,l,h,u,p,f,x,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,h,u,p,f,x,_,m)}set(e,t,i,r,s,a,o,c,l,h,u,p,f,x,_,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=x,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),s=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=a*h,f=a*u,x=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=p-_*l,t[9]=-o*c,t[2]=_-p*l,t[6]=x+f*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*h,f=c*u,x=l*h,_=l*u;t[0]=p+_*o,t[4]=x*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=_+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*h,f=c*u,x=l*h,_=l*u;t[0]=p-_*o,t[4]=-a*u,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=_-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*h,f=a*u,x=o*h,_=o*u;t[0]=c*h,t[4]=x*l-f,t[8]=p*l+_,t[1]=c*u,t[5]=_*l+p,t[9]=f*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,f=a*l,x=o*c,_=o*l;t[0]=c*h,t[4]=_-p*u,t[8]=x*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+x,t[10]=p-_*u}else if(e.order==="XZY"){let p=a*c,f=a*l,x=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+_,t[5]=a*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=o*h,t[10]=_*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uu,e,Nu)}lookAt(e,t,i){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),vi.crossVectors(i,gn),vi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),vi.crossVectors(i,gn)),vi.normalize(),Fs.crossVectors(gn,vi),r[0]=vi.x,r[4]=Fs.x,r[8]=gn.x,r[1]=vi.y,r[5]=Fs.y,r[9]=gn.y,r[2]=vi.z,r[6]=Fs.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],p=i[9],f=i[13],x=i[2],_=i[6],m=i[10],d=i[14],M=i[3],S=i[7],g=i[11],T=i[15],E=r[0],R=r[4],w=r[8],v=r[12],y=r[1],C=r[5],D=r[9],k=r[13],q=r[2],F=r[6],H=r[10],V=r[14],W=r[3],se=r[7],fe=r[11],pe=r[15];return s[0]=a*E+o*y+c*q+l*W,s[4]=a*R+o*C+c*F+l*se,s[8]=a*w+o*D+c*H+l*fe,s[12]=a*v+o*k+c*V+l*pe,s[1]=h*E+u*y+p*q+f*W,s[5]=h*R+u*C+p*F+f*se,s[9]=h*w+u*D+p*H+f*fe,s[13]=h*v+u*k+p*V+f*pe,s[2]=x*E+_*y+m*q+d*W,s[6]=x*R+_*C+m*F+d*se,s[10]=x*w+_*D+m*H+d*fe,s[14]=x*v+_*k+m*V+d*pe,s[3]=M*E+S*y+g*q+T*W,s[7]=M*R+S*C+g*F+T*se,s[11]=M*w+S*D+g*H+T*fe,s[15]=M*v+S*k+g*V+T*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],f=e[14],x=e[3],_=e[7],m=e[11],d=e[15];return x*(+s*c*u-r*l*u-s*o*p+i*l*p+r*o*f-i*c*f)+_*(+t*c*f-t*l*p+s*a*p-r*a*f+r*l*h-s*c*h)+m*(+t*l*u-t*o*f-s*a*u+i*a*f+s*o*h-i*l*h)+d*(-r*o*h-t*c*u+t*o*p+r*a*u-i*a*p+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],f=e[11],x=e[12],_=e[13],m=e[14],d=e[15],M=u*m*l-_*p*l+_*c*f-o*m*f-u*c*d+o*p*d,S=x*p*l-h*m*l-x*c*f+a*m*f+h*c*d-a*p*d,g=h*_*l-x*u*l+x*o*f-a*_*f-h*o*d+a*u*d,T=x*u*c-h*_*c-x*o*p+a*_*p+h*o*m-a*u*m,E=t*M+i*S+r*g+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=M*R,e[1]=(_*p*s-u*m*s-_*r*f+i*m*f+u*r*d-i*p*d)*R,e[2]=(o*m*s-_*c*s+_*r*l-i*m*l-o*r*d+i*c*d)*R,e[3]=(u*c*s-o*p*s-u*r*l+i*p*l+o*r*f-i*c*f)*R,e[4]=S*R,e[5]=(h*m*s-x*p*s+x*r*f-t*m*f-h*r*d+t*p*d)*R,e[6]=(x*c*s-a*m*s-x*r*l+t*m*l+a*r*d-t*c*d)*R,e[7]=(a*p*s-h*c*s+h*r*l-t*p*l-a*r*f+t*c*f)*R,e[8]=g*R,e[9]=(x*u*s-h*_*s-x*i*f+t*_*f+h*i*d-t*u*d)*R,e[10]=(a*_*s-x*o*s+x*i*l-t*_*l-a*i*d+t*o*d)*R,e[11]=(h*o*s-a*u*s-h*i*l+t*u*l+a*i*f-t*o*f)*R,e[12]=T*R,e[13]=(h*_*r-x*u*r+x*i*p-t*_*p-h*i*m+t*u*m)*R,e[14]=(x*o*r-a*_*r-x*i*c+t*_*c+a*i*m-t*o*m)*R,e[15]=(a*u*r-h*o*r+h*i*c-t*u*c-a*i*p+t*o*p)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,p=s*l,f=s*h,x=s*u,_=a*h,m=a*u,d=o*u,M=c*l,S=c*h,g=c*u,T=i.x,E=i.y,R=i.z;return r[0]=(1-(_+d))*T,r[1]=(f+g)*T,r[2]=(x-S)*T,r[3]=0,r[4]=(f-g)*E,r[5]=(1-(p+d))*E,r[6]=(m+M)*E,r[7]=0,r[8]=(x+S)*R,r[9]=(m-M)*R,r[10]=(1-(p+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=vr.set(r[0],r[1],r[2]).length(),a=vr.set(r[4],r[5],r[6]).length(),o=vr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Fn.copy(this);let l=1/s,h=1/a,u=1/o;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=On,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),p=(t+e)/(t-e),f=(i+r)/(i-r),x,_;if(c)x=s/(a-s),_=a*s/(a-s);else if(o===On)x=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===E0)x=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=On,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),p=-(t+e)/(t-e),f=-(i+r)/(i-r),x,_;if(c)x=1/(a-s),_=a/(a-s);else if(o===On)x=-2/(a-s),_=-(a+s)/(a-s);else if(o===E0)x=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vr=new O,Fn=new dt,Uu=new O(0,0,0),Nu=new O(1,1,1),vi=new O,Fs=new O,gn=new O,$c=new dt,Kc=new ci,kn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $c.makeRotationFromQuaternion(e),this.setFromRotationMatrix($c,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var C0=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fu=0,jc=new O,yr=new ci,ii=new dt,Bs=new O,x0=new O,Bu=new O,Ou=new ci,Qc=new O(1,0,0),e1=new O(0,1,0),t1=new O(0,0,1),n1={type:"added"},zu={type:"removed"},Mr={type:"childadded",child:null},nl={type:"childremoved",child:null},Ct=class n extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new kn,i=new ci,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new je}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new C0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Qc,e)}rotateY(e){return this.rotateOnAxis(e1,e)}rotateZ(e){return this.rotateOnAxis(t1,e)}translateOnAxis(e,t){return jc.copy(e).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qc,e)}translateY(e){return this.translateOnAxis(e1,e)}translateZ(e){return this.translateOnAxis(t1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bs.copy(e):Bs.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),x0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(x0,Bs,this.up):ii.lookAt(Bs,x0,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(ii),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(n1),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zu),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(n1),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x0,e,Bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x0,Ou,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ct.DEFAULT_UP=new O(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new O,ri=new O,il=new O,si=new O,br=new O,Sr=new O,i1=new O,rl=new O,sl=new O,al=new O,ol=new mt,ll=new mt,cl=new mt,bi=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Bn.subVectors(e,t),r.cross(Bn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Bn.subVectors(r,t),ri.subVectors(i,t),il.subVectors(e,t);let a=Bn.dot(Bn),o=Bn.dot(ri),c=Bn.dot(il),l=ri.dot(ri),h=ri.dot(il),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let p=1/u,f=(l*c-o*h)*p,x=(a*h-o*c)*p;return s.set(1-f-x,x,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return ol.setScalar(0),ll.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(e,t),ll.fromBufferAttribute(e,i),cl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ol,s.x),a.addScaledVector(ll,s.y),a.addScaledVector(cl,s.z),a}static isFrontFacing(e,t,i,r){return Bn.subVectors(i,t),ri.subVectors(e,t),Bn.cross(ri).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Bn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;br.subVectors(r,i),Sr.subVectors(s,i),rl.subVectors(e,i);let c=br.dot(rl),l=Sr.dot(rl);if(c<=0&&l<=0)return t.copy(i);sl.subVectors(e,r);let h=br.dot(sl),u=Sr.dot(sl);if(h>=0&&u<=h)return t.copy(r);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(br,a);al.subVectors(e,s);let f=br.dot(al),x=Sr.dot(al);if(x>=0&&f<=x)return t.copy(s);let _=f*l-c*x;if(_<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(Sr,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return i1.subVectors(s,r),o=(u-h)/(u-h+(f-x)),t.copy(r).addScaledVector(i1,o);let d=1/(m+_+p);return a=_*d,o=p*d,t.copy(i).addScaledVector(br,a).addScaledVector(Sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Os={h:0,s:0,l:0};function hl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=Ru(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=hl(a,s,e+1/3),this.g=hl(a,s,e),this.b=hl(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=wt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let i=sh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return ot.workingToColorSpace(Yt.copy(this),e),Math.round(rt(Yt.r*255,0,255))*65536+Math.round(rt(Yt.g*255,0,255))*256+Math.round(rt(Yt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Yt.copy(this),t);let i=Yt.r,r=Yt.g,s=Yt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=wt){ot.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,i=Yt.g,r=Yt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(Os);let i=qo(yi.h,Os.h,t),r=qo(yi.s,Os.s,t),s=qo(yi.l,Os.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ze;Ze.NAMES=sh;var ku=0,Ei=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=qi,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=na,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(i.blending=this.blending),this.side!==oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ta&&(i.blendSrc=this.blendSrc),this.blendDst!==na&&(i.blendDst=this.blendDst),this.blendEquation!==Ti&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ml&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Et=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new O,zs=new Ie,Vu=0,Zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bl,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=p0(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=p0(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=p0(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=p0(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=p0(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bl&&(e.usage=this.usage),e}};var R0=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var I0=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Gu=0,wn=new dt,ul=new Ct,Tr=new O,xn=new Yn,_0=new Yn,Bt=new O,gt=class n extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yl(e)?I0:R0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];_0.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(xn.min,_0.min),xn.expandByPoint(Bt),Bt.addVectors(xn.max,_0.max),xn.expandByPoint(Bt)):(xn.expandByPoint(_0.min),xn.expandByPoint(_0.max))}xn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Bt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Bt.fromBufferAttribute(o,l),c&&(Tr.fromBufferAttribute(e,l),Bt.add(Tr)),r=Math.max(r,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let w=0;w<i.count;w++)o[w]=new O,c[w]=new O;let l=new O,h=new O,u=new O,p=new Ie,f=new Ie,x=new Ie,_=new O,m=new O;function d(w,v,y){l.fromBufferAttribute(i,w),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,y),p.fromBufferAttribute(s,w),f.fromBufferAttribute(s,v),x.fromBufferAttribute(s,y),h.sub(l),u.sub(l),f.sub(p),x.sub(p);let C=1/(f.x*x.y-x.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(C),o[w].add(_),o[v].add(_),o[y].add(_),c[w].add(m),c[v].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,v=M.length;w<v;++w){let y=M[w],C=y.start,D=y.count;for(let k=C,q=C+D;k<q;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let S=new O,g=new O,T=new O,E=new O;function R(w){T.fromBufferAttribute(r,w),E.copy(T);let v=o[w];S.copy(v),S.sub(T.multiplyScalar(T.dot(v))).normalize(),g.crossVectors(E,v);let C=g.dot(c[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,C)}for(let w=0,v=M.length;w<v;++w){let y=M[w],C=y.start,D=y.count;for(let k=C,q=C+D;k<q;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let r=new O,s=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let p=0,f=e.count;p<f;p+=3){let x=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,p=new l.constructor(c.length*h),f=0,x=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let d=0;d<h;d++)p[x++]=l[f++]}return new Zt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let p=l[h],f=e(p,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},r1=new dt,Gi=new ca,ks=new wi,s1=new O,Vs=new O,Gs=new O,Hs=new O,dl=new O,Ws=new O,a1=new O,Xs=new O,et=class extends Ct{constructor(e=new gt,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ws.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(dl.fromBufferAttribute(u,e),a?Ws.addScaledVector(dl,h):Ws.addScaledVector(dl.sub(t),h))}t.add(Ws)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ks.copy(i.boundingSphere),ks.applyMatrix4(s),Gi.copy(e.ray).recast(e.near),!(ks.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(ks,s1)===null||Gi.origin.distanceToSquared(s1)>(e.far-e.near)**2))&&(r1.copy(s).invert(),Gi.copy(e.ray).applyMatrix4(r1),!(i.boundingBox!==null&&Gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=p.length;x<_;x++){let m=p[x],d=a[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let g=M,T=S;g<T;g+=3){let E=o.getX(g),R=o.getX(g+1),w=o.getX(g+2);r=qs(this,d,e,i,l,h,u,E,R,w),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=x,d=_;m<d;m+=3){let M=o.getX(m),S=o.getX(m+1),g=o.getX(m+2);r=qs(this,a,e,i,l,h,u,M,S,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,_=p.length;x<_;x++){let m=p[x],d=a[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let g=M,T=S;g<T;g+=3){let E=g,R=g+1,w=g+2;r=qs(this,d,e,i,l,h,u,E,R,w),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=x,d=_;m<d;m+=3){let M=m,S=m+1,g=m+2;r=qs(this,a,e,i,l,h,u,M,S,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Hu(n,e,t,i,r,s,a,o){let c;if(e.side===Lt?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===oi,o),c===null)return null;Xs.copy(o),Xs.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Xs);return l<t.near||l>t.far?null:{distance:l,point:Xs.clone(),object:n}}function qs(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Vs),n.getVertexPosition(c,Gs),n.getVertexPosition(l,Hs);let h=Hu(n,e,t,i,Vs,Gs,Hs,a1);if(h){let u=new O;bi.getBarycoord(a1,Vs,Gs,Hs,u),r&&(h.uv=bi.getInterpolatedAttribute(r,o,c,l,u,new Ie)),s&&(h.uv1=bi.getInterpolatedAttribute(s,o,c,l,u,new Ie)),a&&(h.normal=bi.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new O,materialIndex:0};bi.getNormal(Vs,Gs,Hs,p.normal),h.face=p,h.barycoord=u}return h}var bt=class n extends gt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],p=0,f=0;x("z","y","x",-1,-1,i,t,e,a,s,0),x("z","y","x",1,-1,i,t,-e,a,s,1),x("x","z","y",1,1,e,i,t,r,a,2),x("x","z","y",1,-1,e,i,-t,r,a,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function x(_,m,d,M,S,g,T,E,R,w,v){let y=g/R,C=T/w,D=g/2,k=T/2,q=E/2,F=R+1,H=w+1,V=0,W=0,se=new O;for(let fe=0;fe<H;fe++){let pe=fe*C-k;for(let _e=0;_e<F;_e++){let de=_e*y-D;se[_]=de*M,se[m]=pe*S,se[d]=q,l.push(se.x,se.y,se.z),se[_]=0,se[m]=0,se[d]=E>0?1:-1,h.push(se.x,se.y,se.z),u.push(_e/R),u.push(1-fe/w),V+=1}}for(let fe=0;fe<w;fe++)for(let pe=0;pe<R;pe++){let _e=p+pe+F*fe,de=p+pe+F*(fe+1),Ae=p+(pe+1)+F*(fe+1),Be=p+(pe+1)+F*fe;c.push(_e,de,Be),c.push(de,Ae,Be),W+=6}o.addGroup(f,W,v),f+=W,p+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function tr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function $t(n){let e={};for(let t=0;t<n.length;t++){let i=tr(n[t]);for(let r in i)e[r]=i[r]}return e}function Wu(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var bo={clone:tr,merge:$t},Xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xu,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Wu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},P0=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new O,o1=new Ie,l1=new Ie,Ot=class extends P0{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,o1,l1),t.subVectors(l1,o1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wr=-90,Er=1,ha=class extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(wr,Er,e,t);r.layers=this.layers,this.add(r);let s=new Ot(wr,Er,e,t);s.layers=this.layers,this.add(s);let a=new Ot(wr,Er,e,t);a.layers=this.layers,this.add(a);let o=new Ot(wr,Er,e,t);o.layers=this.layers,this.add(o);let c=new Ot(wr,Er,e,t);c.layers=this.layers,this.add(c);let l=new Ot(wr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===On)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===E0)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,p,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},D0=class extends Jt{constructor(e=[],t=Qi,i,r,s,a,o,c,l,h){super(e,t,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ua=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new D0(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bt(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Lt,blending:ui});s.uniforms.tEquirect.value=t;let a=new et(r,s),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=zn),new ha(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},ct=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yu={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&p>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yu)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},hi=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var L0=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var da=class extends Jt{constructor(e=null,t=1,i=1,r,s,a,o,c,l=on,h=on,u,p){super(null,a,o,c,l,h,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends Zt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new dt,c1=new dt,Ys=[],h1=new Yn,Zu=new dt,v0=new et,y0=new wi,Ji=class extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Zu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),h1.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(h1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),y0.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(y0)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(v0.geometry=this.geometry,v0.material=this.material,v0.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),y0.copy(this.boundingSphere),y0.applyMatrix4(i),e.ray.intersectsSphere(y0)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ar),c1.multiplyMatrices(i,Ar),v0.matrixWorld=c1,v0.raycast(e,Ys);for(let a=0,o=Ys.length;a<o;a++){let c=Ys[a];c.instanceId=s,c.object=this,t.push(c)}Ys.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new da(new Float32Array(r*this.count),r,this.count,Ha,Gn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fl=new O,Ju=new O,$u=new je,En=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=fl.subVectors(i,t).cross(Ju.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(fl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$u.getNormalMatrix(e),r=this.coplanarPoint(fl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new wi,Ku=new Ie(.5,.5),Zs=new O,Br=class{constructor(e=new En,t=new En,i=new En,r=new En,s=new En,a=new En){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=On,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],p=s[6],f=s[7],x=s[8],_=s[9],m=s[10],d=s[11],M=s[12],S=s[13],g=s[14],T=s[15];if(r[0].setComponents(l-a,f-h,d-x,T-M).normalize(),r[1].setComponents(l+a,f+h,d+x,T+M).normalize(),r[2].setComponents(l+o,f+u,d+_,T+S).normalize(),r[3].setComponents(l-o,f-u,d-_,T-S).normalize(),i)r[4].setComponents(c,p,m,g).normalize(),r[5].setComponents(l-c,f-p,d-m,T-g).normalize();else if(r[4].setComponents(l-c,f-p,d-m,T-g).normalize(),t===On)r[5].setComponents(l+c,f+p,d+m,T+g).normalize();else if(t===E0)r[5].setComponents(c,p,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);let t=Ku.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Zs.x=r.normal.x>0?e.max.x:e.min.x,Zs.y=r.normal.y>0?e.max.y:e.min.y,Zs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zn=class extends Jt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},U0=class extends Jt{constructor(e,t,i=Pi,r,s,a,o=on,c=on,l,h=Pr,u=1){if(h!==Pr&&h!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},N0=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var F0=class n extends gt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new O,h=new Ie;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let f=i+u/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zt=class n extends gt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],p=[],f=[],x=0,_=[],m=i/2,d=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(p,3)),this.setAttribute("uv",new Qe(f,2));function M(){let g=new O,T=new O,E=0,R=(t-e)/i;for(let w=0;w<=s;w++){let v=[],y=w/s,C=y*(t-e)+e;for(let D=0;D<=r;D++){let k=D/r,q=k*c+o,F=Math.sin(q),H=Math.cos(q);T.x=C*F,T.y=-y*i+m,T.z=C*H,u.push(T.x,T.y,T.z),g.set(F,R,H).normalize(),p.push(g.x,g.y,g.z),f.push(k,1-y),v.push(x++)}_.push(v)}for(let w=0;w<r;w++)for(let v=0;v<s;v++){let y=_[v][w],C=_[v+1][w],D=_[v+1][w+1],k=_[v][w+1];(e>0||v!==0)&&(h.push(y,C,k),E+=3),(t>0||v!==s-1)&&(h.push(C,D,k),E+=3)}l.addGroup(d,E,0),d+=E}function S(g){let T=x,E=new Ie,R=new O,w=0,v=g===!0?e:t,y=g===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,m*y,0),p.push(0,y,0),f.push(.5,.5),x++;let C=x;for(let D=0;D<=r;D++){let q=D/r*c+o,F=Math.cos(q),H=Math.sin(q);R.x=v*H,R.y=m*y,R.z=v*F,u.push(R.x,R.y,R.z),p.push(0,y,0),E.x=F*.5+.5,E.y=H*.5*y+.5,f.push(E.x,E.y),x++}for(let D=0;D<r;D++){let k=T+D,q=C+D;g===!0?h.push(q,q+1,k):h.push(q+1,q,k),w+=3}l.addGroup(d,w,g===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},B0=class n extends zt{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},O0=class n extends gt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),l(i),h(),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(s.slice(),3)),this.setAttribute("uv",new Qe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let S=new O,g=new O,T=new O;for(let E=0;E<t.length;E+=3)f(t[E+0],S),f(t[E+1],g),f(t[E+2],T),c(S,g,T,M)}function c(M,S,g,T){let E=T+1,R=[];for(let w=0;w<=E;w++){R[w]=[];let v=M.clone().lerp(g,w/E),y=S.clone().lerp(g,w/E),C=E-w;for(let D=0;D<=C;D++)D===0&&w===E?R[w][D]=v:R[w][D]=v.clone().lerp(y,D/C)}for(let w=0;w<E;w++)for(let v=0;v<2*(E-w)-1;v++){let y=Math.floor(v/2);v%2===0?(p(R[w][y+1]),p(R[w+1][y]),p(R[w][y])):(p(R[w][y+1]),p(R[w+1][y+1]),p(R[w+1][y]))}}function l(M){let S=new O;for(let g=0;g<s.length;g+=3)S.x=s[g+0],S.y=s[g+1],S.z=s[g+2],S.normalize().multiplyScalar(M),s[g+0]=S.x,s[g+1]=S.y,s[g+2]=S.z}function h(){let M=new O;for(let S=0;S<s.length;S+=3){M.x=s[S+0],M.y=s[S+1],M.z=s[S+2];let g=m(M)/2/Math.PI+.5,T=d(M)/Math.PI+.5;a.push(g,1-T)}x(),u()}function u(){for(let M=0;M<a.length;M+=6){let S=a[M+0],g=a[M+2],T=a[M+4],E=Math.max(S,g,T),R=Math.min(S,g,T);E>.9&&R<.1&&(S<.2&&(a[M+0]+=1),g<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function p(M){s.push(M.x,M.y,M.z)}function f(M,S){let g=M*3;S.x=e[g+0],S.y=e[g+1],S.z=e[g+2]}function x(){let M=new O,S=new O,g=new O,T=new O,E=new Ie,R=new Ie,w=new Ie;for(let v=0,y=0;v<s.length;v+=9,y+=6){M.set(s[v+0],s[v+1],s[v+2]),S.set(s[v+3],s[v+4],s[v+5]),g.set(s[v+6],s[v+7],s[v+8]),E.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),w.set(a[y+4],a[y+5]),T.copy(M).add(S).add(g).divideScalar(3);let C=m(T);_(E,y+0,M,C),_(R,y+2,S,C),_(w,y+4,g,C)}}function _(M,S,g,T){T<0&&M.x===1&&(a[S]=M.x-1),g.x===0&&g.z===0&&(a[S]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},z0=class n extends O0{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=i[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);let h=i[r],p=i[r+1]-h,f=(a-h)/p;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new Ie:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],s=[],a=[],o=new O,c=new dt;for(let f=0;f<=e;f++){let x=f/e;r[f]=this.getTangentAt(x,new O)}s[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(rt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,x))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(rt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let x=1;x<=e;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],f*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Or=class extends _n{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ie){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*u+this.aX,l=p*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fa=class extends Or{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jl(){let n=0,e=0,t=0,i=0;function r(s,a,o,c){n=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let p=(a-s)/l-(o-s)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;p*=h,f*=h,r(a,o,p,f)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var Js=new O,pl=new Jl,ml=new Jl,gl=new Jl,zr=class extends _n{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%s]:(Js.subVectors(r[0],r[1]).add(r[0]),l=Js);let u=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Js.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Js),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),pl.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,x,_,m),ml.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,x,_,m),gl.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,x,_,m)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),ml.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),gl.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return i.set(pl.calc(c),ml.calc(c),gl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function u1(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,c=n*o;return(2*t-2*i+s+a)*c+(-3*t+3*i-2*s-a)*o+s*n+t}function ju(n,e){let t=1-n;return t*t*e}function Qu(n,e){return 2*(1-n)*n*e}function ed(n,e){return n*n*e}function b0(n,e,t,i){return ju(n,e)+Qu(n,t)+ed(n,i)}function td(n,e){let t=1-n;return t*t*t*e}function nd(n,e){let t=1-n;return 3*t*t*n*e}function id(n,e){return 3*(1-n)*n*n*e}function rd(n,e){return n*n*n*e}function S0(n,e,t,i,r){return td(n,e)+nd(n,t)+id(n,i)+rd(n,r)}var k0=class extends _n{constructor(e=new Ie,t=new Ie,i=new Ie,r=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ie){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(S0(e,r.x,s.x,a.x,o.x),S0(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends _n{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(S0(e,r.x,s.x,a.x,o.x),S0(e,r.y,s.y,a.y,o.y),S0(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},V0=class extends _n{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends _n{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},G0=class extends _n{constructor(e=new Ie,t=new Ie,i=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ie){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(b0(e,r.x,s.x,a.x),b0(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends _n{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(b0(e,r.x,s.x,a.x),b0(e,r.y,s.y,a.y),b0(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},H0=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(u1(o,c.x,l.x,h.x,u.x),u1(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ie().fromArray(r))}return this}},Sl=Object.freeze({__proto__:null,ArcCurve:fa,CatmullRomCurve3:zr,CubicBezierCurve:k0,CubicBezierCurve3:pa,EllipseCurve:Or,LineCurve:V0,LineCurve3:ma,QuadraticBezierCurve:G0,QuadraticBezierCurve3:ga,SplineCurve:H0}),xa=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Sl[r.type]().fromJSON(r))}return this}},W0=class extends xa{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new V0(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new G0(this.currentPoint.clone(),new Ie(e,t),new Ie(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new k0(this.currentPoint.clone(),new Ie(e,t),new Ie(i,r),new Ie(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new H0(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,a,o,c),this}absellipse(e,t,i,r,s,a,o,c){let l=new Or(e,t,i,r,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},kr=class extends W0{constructor(e){super(e),this.uuid=Yr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new W0().fromJSON(r))}return this}};function sd(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=ah(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(i&&(s=hd(n,e,s,t)),n.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let p=t;p<r;p+=t){let f=n[p],x=n[p+1];f<o&&(o=f),x<c&&(c=x),f>h&&(h=f),x>u&&(u=x)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return X0(s,a,t,o,c,l,0),a}function ah(n,e,t,i,r){let s;if(r===Md(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=d1(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=d1(a/i|0,n[a],n[a+1],s);return s&&Vr(s,s.next)&&(Y0(s),s=s.next),s}function $i(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Vr(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Y0(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function X0(n,e,t,i,r,s,a){if(!n)return;!a&&s&&md(n,i,r,s);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?od(n,i,r,s):ad(n)){e.push(c.i,n.i,l.i),Y0(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=ld($i(n),e),X0(n,e,t,i,r,s,2)):a===2&&cd(n,e,t,i,r,s):X0($i(n),e,t,i,r,s,1);break}}}function ad(n){let e=n.prev,t=n,i=n.next;if(Mt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(r,s,a),u=Math.min(o,c,l),p=Math.max(r,s,a),f=Math.max(o,c,l),x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=p&&x.y>=u&&x.y<=f&&M0(r,o,s,c,a,l,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function od(n,e,t,i){let r=n.prev,s=n,a=n.next;if(Mt(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,u=s.y,p=a.y,f=Math.min(o,c,l),x=Math.min(h,u,p),_=Math.max(o,c,l),m=Math.max(h,u,p),d=Tl(f,x,e,t,i),M=Tl(_,m,e,t,i),S=n.prevZ,g=n.nextZ;for(;S&&S.z>=d&&g&&g.z<=M;){if(S.x>=f&&S.x<=_&&S.y>=x&&S.y<=m&&S!==r&&S!==a&&M0(o,h,c,u,l,p,S.x,S.y)&&Mt(S.prev,S,S.next)>=0||(S=S.prevZ,g.x>=f&&g.x<=_&&g.y>=x&&g.y<=m&&g!==r&&g!==a&&M0(o,h,c,u,l,p,g.x,g.y)&&Mt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;S&&S.z>=d;){if(S.x>=f&&S.x<=_&&S.y>=x&&S.y<=m&&S!==r&&S!==a&&M0(o,h,c,u,l,p,S.x,S.y)&&Mt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;g&&g.z<=M;){if(g.x>=f&&g.x<=_&&g.y>=x&&g.y<=m&&g!==r&&g!==a&&M0(o,h,c,u,l,p,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function ld(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Vr(i,r)&&lh(i,t,t.next,r)&&q0(i,r)&&q0(r,i)&&(e.push(i.i,t.i,r.i),Y0(t),Y0(t.next),t=n=r),t=t.next}while(t!==n);return $i(t)}function cd(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_d(a,o)){let c=ch(a,o);a=$i(a,a.next),c=$i(c,c.next),X0(a,e,t,i,r,s,0),X0(c,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function hd(n,e,t,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,c=s<a-1?e[s+1]*i:n.length,l=ah(n,o,c,i,!1);l===l.next&&(l.steiner=!0),r.push(xd(l))}r.sort(ud);for(let s=0;s<r.length;s++)t=dd(r[s],t);return t}function ud(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function dd(n,e){let t=fd(n,e);if(!t)return e;let i=ch(t,n);return $i(i,i.next),$i(t,t.next)}function fd(n,e){let t=e,i=n.x,r=n.y,s=-1/0,a;if(Vr(n,t))return t;do{if(Vr(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&oh(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);q0(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&pd(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function pd(n,e){return Mt(n.prev,n,e.prev)<0&&Mt(e.next,n,n.next)<0}function md(n,e,t,i){let r=n;do r.z===0&&(r.z=Tl(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,gd(r)}function gd(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function Tl(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function xd(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function oh(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function M0(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&oh(n,e,t,i,r,s,a,o)}function _d(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!vd(n,e)&&(q0(n,e)&&q0(e,n)&&yd(n,e)&&(Mt(n.prev,n,e.prev)||Mt(n,e.prev,e))||Vr(n,e)&&Mt(n.prev,n,n.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Vr(n,e){return n.x===e.x&&n.y===e.y}function lh(n,e,t,i){let r=Ks(Mt(n,e,t)),s=Ks(Mt(n,e,i)),a=Ks(Mt(t,i,n)),o=Ks(Mt(t,i,e));return!!(r!==s&&a!==o||r===0&&$s(n,t,e)||s===0&&$s(n,i,e)||a===0&&$s(t,n,i)||o===0&&$s(t,e,i))}function $s(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ks(n){return n>0?1:n<0?-1:0}function vd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&lh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function q0(n,e){return Mt(n.prev,n,n.next)<0?Mt(n,e,n.next)>=0&&Mt(n,n.prev,e)>=0:Mt(n,e,n.prev)<0||Mt(n,n.next,e)<0}function yd(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ch(n,e){let t=wl(n.i,n.x,n.y),i=wl(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function d1(n,e,t,i){let r=wl(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Y0(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Md(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var El=class{static triangulate(e,t,i=2){return sd(e,t,i)}},Xi=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];f1(e),p1(i,e);let a=e.length;t.forEach(f1);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,p1(i,t[c]);let o=El.triangulate(i,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function f1(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function p1(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Z0=class n extends gt{constructor(e=new kr([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Qe(r,3)),this.setAttribute("uv",new Qe(s,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:bd,S,g=!1,T,E,R,w;d&&(S=d.getSpacedPoints(h),g=!0,p=!1,T=d.computeFrenetFrames(h,!1),E=new O,R=new O,w=new O),p||(m=0,f=0,x=0,_=0);let v=o.extractPoints(l),y=v.shape,C=v.holes;if(!Xi.isClockWise(y)){y=y.reverse();for(let ne=0,ee=C.length;ne<ee;ne++){let re=C[ne];Xi.isClockWise(re)&&(C[ne]=re.reverse())}}function k(ne){let re=10000000000000001e-36,he=ne[0];for(let Se=1;Se<=ne.length;Se++){let xe=Se%ne.length,Te=ne[xe],We=Te.x-he.x,Ve=Te.y-he.y,I=We*We+Ve*Ve,b=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(he.x),Math.abs(he.y)),J=re*b*b;if(I<=J){ne.splice(xe,1),Se--;continue}he=Te}}k(y),C.forEach(k);let q=C.length,F=y;for(let ne=0;ne<q;ne++){let ee=C[ne];y=y.concat(ee)}function H(ne,ee,re){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ee,re)}let V=y.length;function W(ne,ee,re){let he,Se,xe,Te=ne.x-ee.x,We=ne.y-ee.y,Ve=re.x-ne.x,I=re.y-ne.y,b=Te*Te+We*We,J=Te*I-We*Ve;if(Math.abs(J)>Number.EPSILON){let P=Math.sqrt(b),B=Math.sqrt(Ve*Ve+I*I),N=ee.x-We/P,X=ee.y+Te/P,U=re.x-I/B,Z=re.y+Ve/B,ie=((U-N)*I-(Z-X)*Ve)/(Te*I-We*Ve);he=N+Te*ie-ne.x,Se=X+We*ie-ne.y;let ae=he*he+Se*Se;if(ae<=2)return new Ie(he,Se);xe=Math.sqrt(ae/2)}else{let P=!1;Te>Number.EPSILON?Ve>Number.EPSILON&&(P=!0):Te<-Number.EPSILON?Ve<-Number.EPSILON&&(P=!0):Math.sign(We)===Math.sign(I)&&(P=!0),P?(he=-We,Se=Te,xe=Math.sqrt(b)):(he=Te,Se=We,xe=Math.sqrt(b/2))}return new Ie(he/xe,Se/xe)}let se=[];for(let ne=0,ee=F.length,re=ee-1,he=ne+1;ne<ee;ne++,re++,he++)re===ee&&(re=0),he===ee&&(he=0),se[ne]=W(F[ne],F[re],F[he]);let fe=[],pe,_e=se.concat();for(let ne=0,ee=q;ne<ee;ne++){let re=C[ne];pe=[];for(let he=0,Se=re.length,xe=Se-1,Te=he+1;he<Se;he++,xe++,Te++)xe===Se&&(xe=0),Te===Se&&(Te=0),pe[he]=W(re[he],re[xe],re[Te]);fe.push(pe),_e=_e.concat(pe)}let de;if(m===0)de=Xi.triangulateShape(F,C);else{let ne=[],ee=[];for(let re=0;re<m;re++){let he=re/m,Se=f*Math.cos(he*Math.PI/2),xe=x*Math.sin(he*Math.PI/2)+_;for(let Te=0,We=F.length;Te<We;Te++){let Ve=H(F[Te],se[Te],xe);Re(Ve.x,Ve.y,-Se),he===0&&ne.push(Ve)}for(let Te=0,We=q;Te<We;Te++){let Ve=C[Te];pe=fe[Te];let I=[];for(let b=0,J=Ve.length;b<J;b++){let P=H(Ve[b],pe[b],xe);Re(P.x,P.y,-Se),he===0&&I.push(P)}he===0&&ee.push(I)}}de=Xi.triangulateShape(ne,ee)}let Ae=de.length,Be=x+_;for(let ne=0;ne<V;ne++){let ee=p?H(y[ne],_e[ne],Be):y[ne];g?(R.copy(T.normals[0]).multiplyScalar(ee.x),E.copy(T.binormals[0]).multiplyScalar(ee.y),w.copy(S[0]).add(R).add(E),Re(w.x,w.y,w.z)):Re(ee.x,ee.y,0)}for(let ne=1;ne<=h;ne++)for(let ee=0;ee<V;ee++){let re=p?H(y[ee],_e[ee],Be):y[ee];g?(R.copy(T.normals[ne]).multiplyScalar(re.x),E.copy(T.binormals[ne]).multiplyScalar(re.y),w.copy(S[ne]).add(R).add(E),Re(w.x,w.y,w.z)):Re(re.x,re.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){let ee=ne/m,re=f*Math.cos(ee*Math.PI/2),he=x*Math.sin(ee*Math.PI/2)+_;for(let Se=0,xe=F.length;Se<xe;Se++){let Te=H(F[Se],se[Se],he);Re(Te.x,Te.y,u+re)}for(let Se=0,xe=C.length;Se<xe;Se++){let Te=C[Se];pe=fe[Se];for(let We=0,Ve=Te.length;We<Ve;We++){let I=H(Te[We],pe[We],he);g?Re(I.x,I.y+S[h-1].y,S[h-1].x+re):Re(I.x,I.y,u+re)}}}oe(),ce();function oe(){let ne=r.length/3;if(p){let ee=0,re=V*ee;for(let he=0;he<Ae;he++){let Se=de[he];ge(Se[2]+re,Se[1]+re,Se[0]+re)}ee=h+m*2,re=V*ee;for(let he=0;he<Ae;he++){let Se=de[he];ge(Se[0]+re,Se[1]+re,Se[2]+re)}}else{for(let ee=0;ee<Ae;ee++){let re=de[ee];ge(re[2],re[1],re[0])}for(let ee=0;ee<Ae;ee++){let re=de[ee];ge(re[0]+V*h,re[1]+V*h,re[2]+V*h)}}i.addGroup(ne,r.length/3-ne,0)}function ce(){let ne=r.length/3,ee=0;Ce(F,ee),ee+=F.length;for(let re=0,he=C.length;re<he;re++){let Se=C[re];Ce(Se,ee),ee+=Se.length}i.addGroup(ne,r.length/3-ne,1)}function Ce(ne,ee){let re=ne.length;for(;--re>=0;){let he=re,Se=re-1;Se<0&&(Se=ne.length-1);for(let xe=0,Te=h+m*2;xe<Te;xe++){let We=V*xe,Ve=V*(xe+1),I=ee+he+We,b=ee+Se+We,J=ee+Se+Ve,P=ee+he+Ve;Ne(I,b,J,P)}}}function Re(ne,ee,re){c.push(ne),c.push(ee),c.push(re)}function ge(ne,ee,re){ze(ne),ze(ee),ze(re);let he=r.length/3,Se=M.generateTopUV(i,r,he-3,he-2,he-1);L(Se[0]),L(Se[1]),L(Se[2])}function Ne(ne,ee,re,he){ze(ne),ze(ee),ze(he),ze(ee),ze(re),ze(he);let Se=r.length/3,xe=M.generateSideWallUV(i,r,Se-6,Se-3,Se-2,Se-1);L(xe[0]),L(xe[1]),L(xe[3]),L(xe[1]),L(xe[2]),L(xe[3])}function ze(ne){r.push(c[ne*3+0]),r.push(c[ne*3+1]),r.push(c[ne*3+2])}function L(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Sd(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Sl[r.type]().fromJSON(r)),new n(i,e.options)}},bd={generateTopUV:function(n,e,t,i,r){let s=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new Ie(s,a),new Ie(o,c),new Ie(l,h)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],p=e[r*3],f=e[r*3+1],x=e[r*3+2],_=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Ie(a,1-c),new Ie(l,1-u),new Ie(p,1-x),new Ie(_,1-d)]:[new Ie(o,1-c),new Ie(h,1-u),new Ie(f,1-x),new Ie(m,1-d)]}};function Sd(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ki=class n extends O0{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Dt=class n extends gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,p=t/c,f=[],x=[],_=[],m=[];for(let d=0;d<h;d++){let M=d*p-a;for(let S=0;S<l;S++){let g=S*u-s;x.push(g,-M,0),_.push(0,0,1),m.push(S/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<o;M++){let S=M+l*d,g=M+l*(d+1),T=M+1+l*(d+1),E=M+1+l*d;f.push(S,g,E),f.push(g,T,E)}this.setIndex(f),this.setAttribute("position",new Qe(x,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Jn=class n extends gt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new O,p=new O,f=[],x=[],_=[],m=[];for(let d=0;d<=i;d++){let M=[],S=d/i,g=0;d===0&&a===0?g=.5/t:d===i&&c===Math.PI&&(g=-.5/t);for(let T=0;T<=t;T++){let E=T/t;u.x=-e*Math.cos(r+E*s)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(r+E*s)*Math.sin(a+S*o),x.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),m.push(E+g,1-S),M.push(l++)}h.push(M)}for(let d=0;d<i;d++)for(let M=0;M<t;M++){let S=h[d][M+1],g=h[d][M],T=h[d+1][M],E=h[d+1][M+1];(d!==0||a>0)&&f.push(S,g,E),(d!==i-1||c<Math.PI)&&f.push(g,T,E)}this.setIndex(f),this.setAttribute("position",new Qe(x,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ai=class n extends gt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new O,u=new O,p=new O;for(let f=0;f<=i;f++)for(let x=0;x<=r;x++){let _=x/r*s,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(x/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=r;x++){let _=(r+1)*f+x-1,m=(r+1)*(f-1)+x-1,d=(r+1)*(f-1)+x,M=(r+1)*f+x;a.push(_,m,M),a.push(m,d,M)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Tt=class extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _a=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},va=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function js(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Td(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ji=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ya=class extends ji{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_l,endingEnd:_l}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case vl:s=e,o=2*t-i;break;case yl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vl:a=e,c=2*i-t;break;case yl:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,x=(i-t)/(r-t),_=x*x,m=_*x,d=-p*m+2*p*_-p*x,M=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*x+1,S=(-1-f)*m+(1.5+f)*_+.5*x,g=f*m-f*_;for(let T=0;T!==o;++T)s[T]=d*a[h+T]+M*a[l+T]+S*a[c+T]+g*a[u+T];return s}},Ma=class extends ji{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),u=1-h;for(let p=0;p!==o;++p)s[p]=a[l+p]*u+a[c+p]*h;return s}},ba=class extends ji{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ya(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case T0:t=this.InterpolantFactoryMethodDiscrete;break;case ra:t=this.InterpolantFactoryMethodLinear;break;case Qs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return T0;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return Qs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Td(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Qs,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*i,p=u-i,f=u+i;for(let x=0;x!==i;++x){let _=t[u+x];if(_!==t[p+x]||_!==t[f+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,p=a*i;for(let f=0;f!==i;++f)t[p+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=ra;var Ci=class extends vn{constructor(e,t,i){super(e,t,i)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=T0;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends vn{constructor(e,t,i,r){super(e,t,i,r)}};Sa.prototype.ValueTypeName="color";var Ta=class extends vn{constructor(e,t,i,r){super(e,t,i,r)}};Ta.prototype.ValueTypeName="number";var wa=class extends ji{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)ci.slerpFlat(s,0,a,l-o,a,l,c);return s}},J0=class extends vn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}};J0.prototype.ValueTypeName="quaternion";J0.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends vn{constructor(e,t,i){super(e,t,i)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=T0;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends vn{constructor(e,t,i,r){super(e,t,i,r)}};Ea.prototype.ValueTypeName="vector";var ea={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Aa=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hh=new Aa,Gr=class{constructor(e){this.manager=e!==void 0?e:hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=new WeakMap,Ca=class extends Gr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ea.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Cr.get(a);u===void 0&&(u=[],Cr.set(a,u)),u.push({onLoad:t,onError:r})}return a}let o=Dr("img");function c(){h(),t&&t(this);let u=Cr.get(this)||[];for(let p=0;p<u.length;p++){let f=u[p];f.onLoad&&f.onLoad(this)}Cr.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),ea.remove(`image:${e}`);let p=Cr.get(this)||[];for(let f=0;f<p.length;f++){let x=p[f];x.onError&&x.onError(u)}Cr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ea.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var $0=class extends Gr{constructor(e){super(e)}load(e,t,i,r){let s=new Jt,a=new Ca(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},K0=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},j0=class extends K0{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xl=new dt,m1=new O,g1=new O,Al=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;m1.setFromMatrixPosition(e.matrixWorld),t.position.copy(m1),g1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(g1),t.updateMatrixWorld(),xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Q0=class extends P0{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cl=class extends Al{constructor(){super(new Q0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends K0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ra=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $l="\\[\\]\\.:\\/",wd=new RegExp("["+$l+"]","g"),Kl="[^"+$l+"]",Ed="[^"+$l.replace("\\.","")+"]",Ad=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Cd=/(WCOD+)?/.source.replace("WCOD",Ed),Rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),Id=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),Pd=new RegExp("^"+Ad+Cd+Rd+Id+"$"),Dd=["material","materials","bones","map"],Rl=class{constructor(e,t,i){let r=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wd,"")}static parseTrackName(e){let t=Pd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Dd.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Rl;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rm=new Float32Array(1);function jl(n,e,t,i){let r=Ld(i);switch(t){case Vl:return n*e;case Ha:return n*e/r.components*r.byteLength;case Wa:return n*e/r.components*r.byteLength;case Hl:return n*e*2/r.components*r.byteLength;case Xa:return n*e*2/r.components*r.byteLength;case Gl:return n*e*3/r.components*r.byteLength;case Cn:return n*e*4/r.components*r.byteLength;case qa:return n*e*4/r.components*r.byteLength;case is:case rs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ss:case as:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Za:case $a:return Math.max(n,16)*Math.max(e,8)/4;case Ya:case Ja:return Math.max(n,8)*Math.max(e,8)/2;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case no:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case io:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ro:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case so:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ao:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case oo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case co:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ho:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case po:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mo:case go:case xo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _o:case vo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yo:case Mo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ld(n){switch(n){case Vn:case Bl:return{byteLength:1,components:1};case Wr:case Ol:case Di:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case Pi:case ka:case Gn:return{byteLength:4,components:1};case zl:case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Uh(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function kd(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let p=0;for(let f=1;f<u.length;f++){let x=u[p],_=u[f];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++p,u[p]=_)}u.length=p+1;for(let f=0,x=u.length;f<x;f++){let _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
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
#endif`,Zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ef=`#ifdef USE_IRIDESCENCE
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
#endif`,tf=`#ifdef USE_BUMPMAP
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uf=`#define PI 3.141592653589793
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
} // validated`,df=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ff=`vec3 transformedNormal = objectNormal;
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
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rf=`#ifdef USE_GRADIENTMAP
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
}`,If=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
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
#endif`,kf=`struct PhysicalMaterial {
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
}`,Vf=`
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kf=`#if defined( USE_POINTS_UV )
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
#endif`,jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i2=`#ifdef USE_MORPHTARGETS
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
#endif`,r2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h2=`#ifdef USE_NORMALMAP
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
#endif`,u2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,T2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E2=`float getShadowMask() {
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
}`,A2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C2=`#ifdef USE_SKINNING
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
#endif`,R2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I2=`#ifdef USE_SKINNING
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
#endif`,P2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N2=`#ifdef USE_TRANSMISSION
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
#endif`,F2=`#ifdef USE_TRANSMISSION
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
#endif`,B2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G2=`uniform sampler2D t2D;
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
}`,H2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y2=`#include <common>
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
}`,Z2=`#if DEPTH_PACKING == 3200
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
}`,J2=`#define DISTANCE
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
}`,$2=`#define DISTANCE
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
}`,K2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q2=`uniform float scale;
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
}`,ep=`uniform vec3 diffuse;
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
}`,tp=`#include <common>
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#define LAMBERT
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
}`,rp=`#define LAMBERT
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
}`,sp=`#define MATCAP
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
}`,ap=`#define MATCAP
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
}`,op=`#define NORMAL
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
}`,lp=`#define NORMAL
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
}`,cp=`#define PHONG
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
}`,hp=`#define PHONG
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
}`,up=`#define STANDARD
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
}`,dp=`#define STANDARD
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
}`,fp=`#define TOON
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
}`,pp=`#define TOON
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
}`,mp=`uniform float size;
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
}`,gp=`uniform vec3 diffuse;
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
}`,xp=`#include <common>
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
}`,_p=`uniform vec3 color;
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
}`,vp=`uniform float rotation;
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
}`,yp=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Vd,alphahash_pars_fragment:Gd,alphamap_fragment:Hd,alphamap_pars_fragment:Wd,alphatest_fragment:Xd,alphatest_pars_fragment:qd,aomap_fragment:Yd,aomap_pars_fragment:Zd,batching_pars_vertex:Jd,batching_vertex:$d,begin_vertex:Kd,beginnormal_vertex:jd,bsdfs:Qd,iridescence_fragment:ef,bumpmap_pars_fragment:tf,clipping_planes_fragment:nf,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:sf,clipping_planes_vertex:af,color_fragment:of,color_pars_fragment:lf,color_pars_vertex:cf,color_vertex:hf,common:uf,cube_uv_reflection_fragment:df,defaultnormal_vertex:ff,displacementmap_pars_vertex:pf,displacementmap_vertex:mf,emissivemap_fragment:gf,emissivemap_pars_fragment:xf,colorspace_fragment:_f,colorspace_pars_fragment:vf,envmap_fragment:yf,envmap_common_pars_fragment:Mf,envmap_pars_fragment:bf,envmap_pars_vertex:Sf,envmap_physical_pars_fragment:Uf,envmap_vertex:Tf,fog_vertex:wf,fog_pars_vertex:Ef,fog_fragment:Af,fog_pars_fragment:Cf,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:If,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:Df,lights_pars_begin:Lf,lights_toon_fragment:Nf,lights_toon_pars_fragment:Ff,lights_phong_fragment:Bf,lights_phong_pars_fragment:Of,lights_physical_fragment:zf,lights_physical_pars_fragment:kf,lights_fragment_begin:Vf,lights_fragment_maps:Gf,lights_fragment_end:Hf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:Yf,map_fragment:Zf,map_pars_fragment:Jf,map_particle_fragment:$f,map_particle_pars_fragment:Kf,metalnessmap_fragment:jf,metalnessmap_pars_fragment:Qf,morphinstance_vertex:e2,morphcolor_vertex:t2,morphnormal_vertex:n2,morphtarget_pars_vertex:i2,morphtarget_vertex:r2,normal_fragment_begin:s2,normal_fragment_maps:a2,normal_pars_fragment:o2,normal_pars_vertex:l2,normal_vertex:c2,normalmap_pars_fragment:h2,clearcoat_normal_fragment_begin:u2,clearcoat_normal_fragment_maps:d2,clearcoat_pars_fragment:f2,iridescence_pars_fragment:p2,opaque_fragment:m2,packing:g2,premultiplied_alpha_fragment:x2,project_vertex:_2,dithering_fragment:v2,dithering_pars_fragment:y2,roughnessmap_fragment:M2,roughnessmap_pars_fragment:b2,shadowmap_pars_fragment:S2,shadowmap_pars_vertex:T2,shadowmap_vertex:w2,shadowmask_pars_fragment:E2,skinbase_vertex:A2,skinning_pars_vertex:C2,skinning_vertex:R2,skinnormal_vertex:I2,specularmap_fragment:P2,specularmap_pars_fragment:D2,tonemapping_fragment:L2,tonemapping_pars_fragment:U2,transmission_fragment:N2,transmission_pars_fragment:F2,uv_pars_fragment:B2,uv_pars_vertex:O2,uv_vertex:z2,worldpos_vertex:k2,background_vert:V2,background_frag:G2,backgroundCube_vert:H2,backgroundCube_frag:W2,cube_vert:X2,cube_frag:q2,depth_vert:Y2,depth_frag:Z2,distanceRGBA_vert:J2,distanceRGBA_frag:$2,equirect_vert:K2,equirect_frag:j2,linedashed_vert:Q2,linedashed_frag:ep,meshbasic_vert:tp,meshbasic_frag:np,meshlambert_vert:ip,meshlambert_frag:rp,meshmatcap_vert:sp,meshmatcap_frag:ap,meshnormal_vert:op,meshnormal_frag:lp,meshphong_vert:cp,meshphong_frag:hp,meshphysical_vert:up,meshphysical_frag:dp,meshtoon_vert:fp,meshtoon_frag:pp,points_vert:mp,points_frag:gp,shadow_vert:xp,shadow_frag:_p,sprite_vert:vp,sprite_frag:yp},De={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Kn={basic:{uniforms:$t([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:$t([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ze(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:$t([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:$t([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:$t([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ze(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:$t([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:$t([De.points,De.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:$t([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:$t([De.common,De.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:$t([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:$t([De.sprite,De.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:$t([De.common,De.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:$t([De.lights,De.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Kn.physical={uniforms:$t([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var So={r:0,b:0,g:0},nr=new kn,Mp=new dt;function bp(n,e,t,i,r,s,a){let o=new Ze(0),c=s===!0?0:1,l,h,u=null,p=0,f=null;function x(S){let g=S.isScene===!0?S.background:null;return g&&g.isTexture&&(g=(S.backgroundBlurriness>0?t:e).get(g)),g}function _(S){let g=!1,T=x(S);T===null?d(o,c):T&&T.isColor&&(d(T,1),g=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,g){let T=x(g);T&&(T.isCubeTexture||T.mapping===ts)?(h===void 0&&(h=new et(new bt(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:tr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),nr.copy(g.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mp.makeRotationFromEuler(nr)),h.material.toneMapped=ot.getTransfer(T.colorSpace)!==ht,(u!==T||p!==T.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,p=T.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new et(new Dt(2,2),new en({name:"BackgroundMaterial",uniforms:tr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=ot.getTransfer(T.colorSpace)!==ht,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||p!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,p=T.version,f=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function d(S,g){S.getRGB(So,Zl(n)),i.buffers.color.setClear(So.r,So.g,So.b,g,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,g=1){o.set(S),c=g,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,d(o,c)},render:_,addToRenderList:m,dispose:M}}function Sp(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,a=!1;function o(y,C,D,k,q){let F=!1,H=u(k,D,C);s!==H&&(s=H,l(s.object)),F=f(y,k,D,q),F&&x(y,k,D,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,g(y,C,D,k),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,C,D){let k=D.wireframe===!0,q=i[y.id];q===void 0&&(q={},i[y.id]=q);let F=q[C.id];F===void 0&&(F={},q[C.id]=F);let H=F[k];return H===void 0&&(H=p(c()),F[k]=H),H}function p(y){let C=[],D=[],k=[];for(let q=0;q<t;q++)C[q]=0,D[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:k,object:y,attributes:{},index:null}}function f(y,C,D,k){let q=s.attributes,F=C.attributes,H=0,V=D.getAttributes();for(let W in V)if(V[W].location>=0){let fe=q[W],pe=F[W];if(pe===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(pe=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(pe=y.instanceColor)),fe===void 0||fe.attribute!==pe||pe&&fe.data!==pe.data)return!0;H++}return s.attributesNum!==H||s.index!==k}function x(y,C,D,k){let q={},F=C.attributes,H=0,V=D.getAttributes();for(let W in V)if(V[W].location>=0){let fe=F[W];fe===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(fe=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(fe=y.instanceColor));let pe={};pe.attribute=fe,fe&&fe.data&&(pe.data=fe.data),q[W]=pe,H++}s.attributes=q,s.attributesNum=H,s.index=k}function _(){let y=s.newAttributes;for(let C=0,D=y.length;C<D;C++)y[C]=0}function m(y){d(y,0)}function d(y,C){let D=s.newAttributes,k=s.enabledAttributes,q=s.attributeDivisors;D[y]=1,k[y]===0&&(n.enableVertexAttribArray(y),k[y]=1),q[y]!==C&&(n.vertexAttribDivisor(y,C),q[y]=C)}function M(){let y=s.newAttributes,C=s.enabledAttributes;for(let D=0,k=C.length;D<k;D++)C[D]!==y[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function S(y,C,D,k,q,F,H){H===!0?n.vertexAttribIPointer(y,C,D,q,F):n.vertexAttribPointer(y,C,D,k,q,F)}function g(y,C,D,k){_();let q=k.attributes,F=D.getAttributes(),H=C.defaultAttributeValues;for(let V in F){let W=F[V];if(W.location>=0){let se=q[V];if(se===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(se=y.instanceColor)),se!==void 0){let fe=se.normalized,pe=se.itemSize,_e=e.get(se);if(_e===void 0)continue;let de=_e.buffer,Ae=_e.type,Be=_e.bytesPerElement,oe=Ae===n.INT||Ae===n.UNSIGNED_INT||se.gpuType===ka;if(se.isInterleavedBufferAttribute){let ce=se.data,Ce=ce.stride,Re=se.offset;if(ce.isInstancedInterleavedBuffer){for(let ge=0;ge<W.locationSize;ge++)d(W.location+ge,ce.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ge=0;ge<W.locationSize;ge++)m(W.location+ge);n.bindBuffer(n.ARRAY_BUFFER,de);for(let ge=0;ge<W.locationSize;ge++)S(W.location+ge,pe/W.locationSize,Ae,fe,Ce*Be,(Re+pe/W.locationSize*ge)*Be,oe)}else{if(se.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)d(W.location+ce,se.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce);n.bindBuffer(n.ARRAY_BUFFER,de);for(let ce=0;ce<W.locationSize;ce++)S(W.location+ce,pe/W.locationSize,Ae,fe,pe*Be,pe/W.locationSize*ce*Be,oe)}}else if(H!==void 0){let fe=H[V];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(W.location,fe);break;case 3:n.vertexAttrib3fv(W.location,fe);break;case 4:n.vertexAttrib4fv(W.location,fe);break;default:n.vertexAttrib1fv(W.location,fe)}}}}M()}function T(){w();for(let y in i){let C=i[y];for(let D in C){let k=C[D];for(let q in k)h(k[q].object),delete k[q];delete C[D]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let C=i[y.id];for(let D in C){let k=C[D];for(let q in k)h(k[q].object),delete k[q];delete C[D]}delete i[y.id]}function R(y){for(let C in i){let D=i[C];if(D[y.id]===void 0)continue;let k=D[y.id];for(let q in k)h(k[q].object),delete k[q];delete D[y.id]}}function w(){v(),a=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:v,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Tp(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,i,1)}function c(l,h,u,p){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)a(l[x],h[x],p[x]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,u);let x=0;for(let _=0;_<u;_++)x+=h[_]*p[_];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function wp(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==Cn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let w=R===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Vn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Gn&&!w)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:g,vertexTextures:T,maxSamples:E}}function Ep(n){let e=this,t=null,i=0,r=!1,s=!1,a=new En,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||i!==0||r;return r=p,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,f){let x=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!r||x===null||x.length===0||s&&!m)s?h(null):l();else{let M=s?0:i,S=M*4,g=d.clippingState||null;c.value=g,g=h(x,p,S,f);for(let T=0;T!==S;++T)g[T]=t[T];d.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,p,f,x){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,x!==!0||m===null){let d=f+_*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,g=f;S!==_;++S,g+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(m,g),m[g+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Ap(n){let e=new WeakMap;function t(a,o){return o===Hr?a.mapping=Qi:o===Oa&&(a.mapping=er),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hr||o===Oa)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ua(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Jr=4,uh=[.125,.215,.35,.446,.526,.582],sr=20,Ql=new Q0,dh=new Ze,ec=null,tc=0,nc=0,ic=!1,rr=(1+Math.sqrt(5))/2,Zr=1/rr,fh=[new O(-rr,Zr,0),new O(rr,Zr,0),new O(-Zr,0,rr),new O(Zr,0,rr),new O(0,rr,-Zr),new O(0,rr,Zr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Cp=new O,Eo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=Cp}=s;ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ec,tc,nc),this._renderer.xr.enabled=ic,e.scissorTest=!1,To(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Di,format:Cn,colorSpace:Zi,depthBuffer:!1},r=ph(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rp(s)),this._blurMaterial=Ip(s,e,t)}return r}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,Ql)}_sceneToCubeUV(e,t,i,r,s){let c=new Ot(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(dh),u.toneMapping=di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let _=new Et({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),m=new et(new bt,_),d=!1,M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,d=!0):(_.color.copy(dh),d=!0);for(let S=0;S<6;S++){let g=S%3;g===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[S],s.y,s.z)):g===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[S]));let T=this._cubeSize;To(r,g*T,S>2?T:0,T,T),u.setRenderTarget(r),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=p,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Qi||e.mapping===er;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mh());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new et(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;To(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Ql)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=fh[(r-s-1)%fh.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new et(this._lodPlanes[r],l),p=l.uniforms,f=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*sr-1),_=s/x,m=isFinite(s)?1+Math.floor(h*_):sr;m>sr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${sr}`);let d=[],M=0;for(let R=0;R<sr;++R){let w=R/_,v=Math.exp(-w*w/2);d.push(v),R===0?M+=v:R<m&&(M+=2*v)}for(let R=0;R<d.length;R++)d[R]=d[R]/M;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:S}=this;p.dTheta.value=x,p.mipInt.value=S-i;let g=this._sizeLods[r],T=3*g*(r>S-Jr?r-S+Jr:0),E=4*(this._cubeSize-g);To(t,T,E,3*g,2*g),c.setRenderTarget(t),c.render(u,Ql)}};function Rp(n){let e=[],t=[],i=[],r=n,s=n-Jr+1+uh.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Jr?c=uh[a-n+Jr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,_=3,m=2,d=1,M=new Float32Array(_*x*f),S=new Float32Array(m*x*f),g=new Float32Array(d*x*f);for(let E=0;E<f;E++){let R=E%3*2/3-1,w=E>2?0:-1,v=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];M.set(v,_*x*E),S.set(p,m*x*E);let y=[E,E,E,E,E,E];g.set(y,d*x*E)}let T=new gt;T.setAttribute("position",new Zt(M,_)),T.setAttribute("uv",new Zt(S,m)),T.setAttribute("faceIndex",new Zt(g,d)),e.push(T),r>Jr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ph(n,e,t){let i=new An(n,e,t);return i.texture.mapping=ts,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function To(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ip(n,e,t){let i=new Float32Array(sr),r=new O(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:fc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function mh(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function gh(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function fc(){return`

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
	`}function Pp(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Hr||c===Oa,h=c===Qi||c===er;if(l||h){let u=e.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Eo(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Eo(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Dp(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Lr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Lp(n,e,t,i){let r={},s=new WeakMap;function a(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete r[p.id];let f=s.get(p);f&&(e.remove(f),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let f in p)e.update(p[f],n.ARRAY_BUFFER)}function l(u){let p=[],f=u.index,x=u.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let S=0,g=M.length;S<g;S+=3){let T=M[S+0],E=M[S+1],R=M[S+2];p.push(T,E,E,R,R,T)}}else if(x!==void 0){let M=x.array;_=x.version;for(let S=0,g=M.length/3-1;S<g;S+=3){let T=S+0,E=S+1,R=S+2;p.push(T,E,E,R,R,T)}}else return;let m=new(Yl(p)?I0:R0)(p,1);m.version=_;let d=s.get(u);d&&e.remove(d),s.set(u,m)}function h(u){let p=s.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Up(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,f){n.drawElements(i,f,s,p*a),t.update(f,i,1)}function l(p,f,x){x!==0&&(n.drawElementsInstanced(i,f,s,p*a,x),t.update(f,i,x))}function h(p,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,x);let m=0;for(let d=0;d<x;d++)m+=f[d];t.update(m,i,1)}function u(p,f,x,_){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/a,f[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,p,0,_,0,x);let d=0;for(let M=0;M<x;M++)d+=f[M]*_[M];t.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Np(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Fp(n,e,t){let i=new WeakMap,r=new mt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==u){let v=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",v)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;f===!0&&(S=1),x===!0&&(S=2),_===!0&&(S=3);let g=o.attributes.position.count*S,T=1;g>e.maxTextureSize&&(T=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let E=new Float32Array(g*T*4*u),R=new A0(E,g,T,u);R.type=Gn,R.needsUpdate=!0;let w=S*4;for(let y=0;y<u;y++){let C=m[y],D=d[y],k=M[y],q=g*T*4*y;for(let F=0;F<C.count;F++){let H=F*w;f===!0&&(r.fromBufferAttribute(C,F),E[q+H+0]=r.x,E[q+H+1]=r.y,E[q+H+2]=r.z,E[q+H+3]=0),x===!0&&(r.fromBufferAttribute(D,F),E[q+H+4]=r.x,E[q+H+5]=r.y,E[q+H+6]=r.z,E[q+H+7]=0),_===!0&&(r.fromBufferAttribute(k,F),E[q+H+8]=r.x,E[q+H+9]=r.y,E[q+H+10]=r.z,E[q+H+11]=k.itemSize===4?r.w:1)}}p={count:u,texture:R,size:new Ie(g,T)},i.set(o,p),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let x=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function Bp(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return u}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Nh=new Jt,xh=new U0(1,1),Fh=new A0,Bh=new la,Oh=new D0,_h=[],vh=[],yh=new Float32Array(16),Mh=new Float32Array(9),bh=new Float32Array(4);function Kr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=_h[r];if(s===void 0&&(s=new Float32Array(r),_h[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Co(n,e){let t=vh[e];t===void 0&&(t=new Int32Array(e),vh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Op(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function zp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function kp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function Vp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function Gp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;bh.set(i),n.uniformMatrix2fv(this.addr,!1,bh),Nt(t,i)}}function Hp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;Mh.set(i),n.uniformMatrix3fv(this.addr,!1,Mh),Nt(t,i)}}function Wp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;yh.set(i),n.uniformMatrix4fv(this.addr,!1,yh),Nt(t,i)}}function Xp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function qp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function Yp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function Zp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function Jp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function $p(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function Kp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function jp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function Qp(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(xh.compareFunction=Xl,s=xh):s=Nh,t.setTexture2D(e||s,r)}function e3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Bh,r)}function t3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Oh,r)}function n3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Fh,r)}function i3(n){switch(n){case 5126:return Op;case 35664:return zp;case 35665:return kp;case 35666:return Vp;case 35674:return Gp;case 35675:return Hp;case 35676:return Wp;case 5124:case 35670:return Xp;case 35667:case 35671:return qp;case 35668:case 35672:return Yp;case 35669:case 35673:return Zp;case 5125:return Jp;case 36294:return $p;case 36295:return Kp;case 36296:return jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Qp;case 35679:case 36299:case 36307:return e3;case 35680:case 36300:case 36308:case 36293:return t3;case 36289:case 36303:case 36311:case 36292:return n3}}function r3(n,e){n.uniform1fv(this.addr,e)}function s3(n,e){let t=Kr(e,this.size,2);n.uniform2fv(this.addr,t)}function a3(n,e){let t=Kr(e,this.size,3);n.uniform3fv(this.addr,t)}function o3(n,e){let t=Kr(e,this.size,4);n.uniform4fv(this.addr,t)}function l3(n,e){let t=Kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function c3(n,e){let t=Kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function h3(n,e){let t=Kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function u3(n,e){n.uniform1iv(this.addr,e)}function d3(n,e){n.uniform2iv(this.addr,e)}function f3(n,e){n.uniform3iv(this.addr,e)}function p3(n,e){n.uniform4iv(this.addr,e)}function m3(n,e){n.uniform1uiv(this.addr,e)}function g3(n,e){n.uniform2uiv(this.addr,e)}function x3(n,e){n.uniform3uiv(this.addr,e)}function _3(n,e){n.uniform4uiv(this.addr,e)}function v3(n,e,t){let i=this.cache,r=e.length,s=Co(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Nh,s[a])}function y3(n,e,t){let i=this.cache,r=e.length,s=Co(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Bh,s[a])}function M3(n,e,t){let i=this.cache,r=e.length,s=Co(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Oh,s[a])}function b3(n,e,t){let i=this.cache,r=e.length,s=Co(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Fh,s[a])}function S3(n){switch(n){case 5126:return r3;case 35664:return s3;case 35665:return a3;case 35666:return o3;case 35674:return l3;case 35675:return c3;case 35676:return h3;case 5124:case 35670:return u3;case 35667:case 35671:return d3;case 35668:case 35672:return f3;case 35669:case 35673:return p3;case 5125:return m3;case 36294:return g3;case 36295:return x3;case 36296:return _3;case 35678:case 36198:case 36298:case 36306:case 35682:return v3;case 35679:case 36299:case 36307:return y3;case 35680:case 36300:case 36308:case 36293:return M3;case 36289:case 36303:case 36311:case 36292:return b3}}var sc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=i3(t.type)}},ac=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S3(t.type)}},oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},rc=/(\w+)(\])?(\[|\.)?/g;function Sh(n,e){n.seq.push(e),n.map[e.id]=e}function T3(n,e,t){let i=n.name,r=i.length;for(rc.lastIndex=0;;){let s=rc.exec(i),a=rc.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Sh(t,l===void 0?new sc(o,n,e):new ac(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new oc(o),Sh(t,u)),t=u}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);T3(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Th(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var w3=37297,E3=0;function A3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var wh=new je;function C3(n){ot._getMatrix(wh,ot.workingColorSpace,n);let e=`mat3( ${wh.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case w0:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Eh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+A3(n.getShaderSource(e),o)}else return s}function R3(n,e){let t=C3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function I3(n,e){let t;switch(e){case z1:t="Linear";break;case k1:t="Reinhard";break;case V1:t="Cineon";break;case G1:t="ACESFilmic";break;case W1:t="AgX";break;case X1:t="Neutral";break;case H1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wo=new O;function P3(){ot.getLuminanceCoefficients(wo);let n=wo.x.toFixed(4),e=wo.y.toFixed(4),t=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function L3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function U3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function os(n){return n!==""}function Ah(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ch(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N3=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(n){return n.replace(N3,B3)}var F3=new Map;function B3(n,e){let t=tt[e];if(t===void 0){let i=F3.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return lc(t)}var O3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(n){return n.replace(O3,z3)}function z3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ih(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function k3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ia?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function V3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qi:case er:e="ENVMAP_TYPE_CUBE";break;case ts:e="ENVMAP_TYPE_CUBE_UV";break}return e}function G3(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===er&&(e="ENVMAP_MODE_REFRACTION"),e}function H3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nl:e="ENVMAP_BLENDING_MULTIPLY";break;case B1:e="ENVMAP_BLENDING_MIX";break;case O1:e="ENVMAP_BLENDING_ADD";break}return e}function W3(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function X3(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=k3(t),l=V3(t),h=G3(t),u=H3(t),p=W3(t),f=D3(t),x=L3(s),_=r.createProgram(),m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(os).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(os).join(`
`),d.length>0&&(d+=`
`)):(m=[Ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),d=[Ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?tt.tonemapping_pars_fragment:"",t.toneMapping!==di?I3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,R3("linearToOutputTexel",t.outputColorSpace),P3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),a=lc(a),a=Ah(a,t),a=Ch(a,t),o=lc(o),o=Ah(o,t),o=Ch(o,t),a=Rh(a),o=Rh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=M+m+a,g=M+d+o,T=Th(r,r.VERTEX_SHADER,S),E=Th(r,r.FRAGMENT_SHADER,g);r.attachShader(_,T),r.attachShader(_,E),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(C){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(_)||"",k=r.getShaderInfoLog(T)||"",q=r.getShaderInfoLog(E)||"",F=D.trim(),H=k.trim(),V=q.trim(),W=!0,se=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,T,E);else{let fe=Eh(r,T,"vertex"),pe=Eh(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+fe+`
`+pe)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(H===""||V==="")&&(se=!1);se&&(C.diagnostics={runnable:W,programLog:F,vertexShader:{log:H,prefix:m},fragmentShader:{log:V,prefix:d}})}r.deleteShader(T),r.deleteShader(E),w=new $r(r,_),v=U3(r,_)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,w3)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=E3++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}var q3=0,cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new hc(e),t.set(e,i)),i}},hc=class{constructor(e){this.id=q3++,this.code=e,this.usedTimes=0}};function Y3(n,e,t,i,r,s,a){let o=new C0,c=new cc,l=new Set,h=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,f=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,y,C,D,k){let q=D.fog,F=k.geometry,H=v.isMeshStandardMaterial?D.environment:null,V=(v.isMeshStandardMaterial?t:e).get(v.envMap||H),W=V&&V.mapping===ts?V.image.height:null,se=x[v.type];v.precision!==null&&(f=r.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let fe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pe=fe!==void 0?fe.length:0,_e=0;F.morphAttributes.position!==void 0&&(_e=1),F.morphAttributes.normal!==void 0&&(_e=2),F.morphAttributes.color!==void 0&&(_e=3);let de,Ae,Be,oe;if(se){let $e=Kn[se];de=$e.vertexShader,Ae=$e.fragmentShader}else de=v.vertexShader,Ae=v.fragmentShader,c.update(v),Be=c.getVertexShaderID(v),oe=c.getFragmentShaderID(v);let ce=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Re=k.isInstancedMesh===!0,ge=k.isBatchedMesh===!0,Ne=!!v.map,ze=!!v.matcap,L=!!V,ne=!!v.aoMap,ee=!!v.lightMap,re=!!v.bumpMap,he=!!v.normalMap,Se=!!v.displacementMap,xe=!!v.emissiveMap,Te=!!v.metalnessMap,We=!!v.roughnessMap,Ve=v.anisotropy>0,I=v.clearcoat>0,b=v.dispersion>0,J=v.iridescence>0,P=v.sheen>0,B=v.transmission>0,N=Ve&&!!v.anisotropyMap,X=I&&!!v.clearcoatMap,U=I&&!!v.clearcoatNormalMap,Z=I&&!!v.clearcoatRoughnessMap,ie=J&&!!v.iridescenceMap,ae=J&&!!v.iridescenceThicknessMap,le=P&&!!v.sheenColorMap,Ee=P&&!!v.sheenRoughnessMap,we=!!v.specularMap,Me=!!v.specularColorMap,ke=!!v.specularIntensityMap,G=B&&!!v.transmissionMap,me=B&&!!v.thicknessMap,ye=!!v.gradientMap,Le=!!v.alphaMap,ve=v.alphaTest>0,j=!!v.alphaHash,Pe=!!v.extensions,Ge=di;v.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let it={shaderID:se,shaderType:v.type,shaderName:v.name,vertexShader:de,fragmentShader:Ae,defines:v.defines,customVertexShaderID:Be,customFragmentShaderID:oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:ge,batchingColor:ge&&k._colorsTexture!==null,instancing:Re,instancingColor:Re&&k.instanceColor!==null,instancingMorph:Re&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Zi,alphaToCoverage:!!v.alphaToCoverage,map:Ne,matcap:ze,envMap:L,envMapMode:L&&V.mapping,envMapCubeUVHeight:W,aoMap:ne,lightMap:ee,bumpMap:re,normalMap:he,displacementMap:p&&Se,emissiveMap:xe,normalMapObjectSpace:he&&v.normalMapType===J1,normalMapTangentSpace:he&&v.normalMapType===Wl,metalnessMap:Te,roughnessMap:We,anisotropy:Ve,anisotropyMap:N,clearcoat:I,clearcoatMap:X,clearcoatNormalMap:U,clearcoatRoughnessMap:Z,dispersion:b,iridescence:J,iridescenceMap:ie,iridescenceThicknessMap:ae,sheen:P,sheenColorMap:le,sheenRoughnessMap:Ee,specularMap:we,specularColorMap:Me,specularIntensityMap:ke,transmission:B,transmissionMap:G,thicknessMap:me,gradientMap:ye,opaque:v.transparent===!1&&v.blending===qi&&v.alphaToCoverage===!1,alphaMap:Le,alphaTest:ve,alphaHash:j,combine:v.combine,mapUv:Ne&&_(v.map.channel),aoMapUv:ne&&_(v.aoMap.channel),lightMapUv:ee&&_(v.lightMap.channel),bumpMapUv:re&&_(v.bumpMap.channel),normalMapUv:he&&_(v.normalMap.channel),displacementMapUv:Se&&_(v.displacementMap.channel),emissiveMapUv:xe&&_(v.emissiveMap.channel),metalnessMapUv:Te&&_(v.metalnessMap.channel),roughnessMapUv:We&&_(v.roughnessMap.channel),anisotropyMapUv:N&&_(v.anisotropyMap.channel),clearcoatMapUv:X&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:U&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&_(v.sheenRoughnessMap.channel),specularMapUv:we&&_(v.specularMap.channel),specularColorMapUv:Me&&_(v.specularColorMap.channel),specularIntensityMapUv:ke&&_(v.specularIntensityMap.channel),transmissionMapUv:G&&_(v.transmissionMap.channel),thicknessMapUv:me&&_(v.thicknessMap.channel),alphaMapUv:Le&&_(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(he||Ve),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(Ne||Le),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:k.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:_e,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Ne&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===ht,decodeVideoTextureEmissive:xe&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ht,flipSided:v.side===Lt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Pe&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&v.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function d(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)y.push(C),y.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(M(y,v),S(y,v),y.push(n.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function M(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function S(v,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),v.push(o.mask)}function g(v){let y=x[v.type],C;if(y){let D=Kn[y];C=bo.clone(D.uniforms)}else C=v.uniforms;return C}function T(v,y){let C;for(let D=0,k=h.length;D<k;D++){let q=h[D];if(q.cacheKey===y){C=q,++C.usedTimes;break}}return C===void 0&&(C=new X3(n,y,v,s),h.push(C)),C}function E(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function R(v){c.remove(v)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:g,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:w}}function Z3(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function J3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ph(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dh(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,p,f,x,_,m){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:x,renderOrder:u.renderOrder,z:_,group:m},n[e]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=_,d.group=m),e++,d}function o(u,p,f,x,_,m){let d=a(u,p,f,x,_,m);f.transmission>0?i.push(d):f.transparent===!0?r.push(d):t.push(d)}function c(u,p,f,x,_,m){let d=a(u,p,f,x,_,m);f.transmission>0?i.unshift(d):f.transparent===!0?r.unshift(d):t.unshift(d)}function l(u,p){t.length>1&&t.sort(u||J3),i.length>1&&i.sort(p||Ph),r.length>1&&r.sort(p||Ph)}function h(){for(let u=e,p=n.length;u<p;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function $3(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Dh,n.set(i,[a])):r>=s.length?(a=new Dh,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function K3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ze};break;case"SpotLight":t={position:new O,direction:new O,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function j3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Q3=0;function em(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tm(n){let e=new K3,t=j3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let r=new O,s=new dt,a=new dt;function o(l){let h=0,u=0,p=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let f=0,x=0,_=0,m=0,d=0,M=0,S=0,g=0,T=0,E=0,R=0;l.sort(em);for(let v=0,y=l.length;v<y;v++){let C=l[v],D=C.color,k=C.intensity,q=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*k,u+=D.g*k,p+=D.b*k;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],k);R++}else if(C.isDirectionalLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,W=t.get(C);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=C.shadow.matrix,M++}i.directional[f]=H,f++}else if(C.isSpotLight){let H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(D).multiplyScalar(k),H.distance=q,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[_]=H;let V=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,V.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[_]=V.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=F,g++}_++}else if(C.isRectAreaLight){let H=e.get(C);H.color.copy(D).multiplyScalar(k),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=H,m++}else if(C.isPointLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let V=C.shadow,W=t.get(C);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,i.pointShadow[x]=W,i.pointShadowMap[x]=F,i.pointShadowMatrix[x]=C.shadow.matrix,S++}i.point[x]=H,x++}else if(C.isHemisphereLight){let H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(k),H.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[d]=H,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let w=i.hash;(w.directionalLength!==f||w.pointLength!==x||w.spotLength!==_||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==M||w.numPointShadows!==S||w.numSpotShadows!==g||w.numSpotMaps!==T||w.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=g+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,w.directionalLength=f,w.pointLength=x,w.spotLength=_,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=M,w.numPointShadows=S,w.numSpotShadows=g,w.numSpotMaps=T,w.numLightProbes=R,i.version=Q3++)}function c(l,h){let u=0,p=0,f=0,x=0,_=0,m=h.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){let S=l[d];if(S.isDirectionalLight){let g=i.directional[u];g.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),u++}else if(S.isSpotLight){let g=i.spot[f];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let g=i.rectArea[x];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),g.halfWidth.set(S.width*.5,0,0),g.halfHeight.set(0,S.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let g=i.point[p];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let g=i.hemi[_];g.direction.setFromMatrixPosition(S.matrixWorld),g.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:i}}function Lh(n){let e=new tm(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function nm(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Lh(n),e.set(r,[o])):s>=a.length?(o=new Lh(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var im=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rm=`uniform sampler2D shadow_pass;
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
}`;function sm(n,e,t){let i=new Br,r=new Ie,s=new Ie,a=new mt,o=new _a({depthPacking:Z1}),c=new va,l={},h=t.maxTextureSize,u={[oi]:Lt,[Lt]:oi,[Ht]:Ht},p=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:im,fragmentShader:rm}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let x=new gt;x.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new et(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pl;let d=this.type;this.render=function(E,R,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let v=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ui),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=d!==$n&&this.type===$n,q=d===$n&&this.type!==$n;for(let F=0,H=E.length;F<H;F++){let V=E[F],W=V.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let se=W.getFrameExtents();if(r.multiply(se),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/se.x),r.x=s.x*se.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/se.y),r.y=s.y*se.y,W.mapSize.y=s.y)),W.map===null||k===!0||q===!0){let pe=this.type!==$n?{minFilter:on,magFilter:on}:{};W.map!==null&&W.map.dispose(),W.map=new An(r.x,r.y,pe),W.map.texture.name=V.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let fe=W.getViewportCount();for(let pe=0;pe<fe;pe++){let _e=W.getViewport(pe);a.set(s.x*_e.x,s.y*_e.y,s.x*_e.z,s.y*_e.w),D.viewport(a),W.updateMatrices(V,pe),i=W.getFrustum(),g(R,w,W.camera,V,this.type)}W.isPointLightShadow!==!0&&this.type===$n&&M(W,w),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(v,y,C)};function M(E,R){let w=e.update(_);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new An(r.x,r.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,w,p,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,w,f,_,null)}function S(E,R,w,v){let y=null,C=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)y=C;else if(y=w.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=y.uuid,k=R.uuid,q=l[D];q===void 0&&(q={},l[D]=q);let F=q[k];F===void 0&&(F=y.clone(),q[k]=F,R.addEventListener("dispose",T)),y=F}if(y.visible=R.visible,y.wireframe=R.wireframe,v===$n?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=n.properties.get(y);D.light=w}return y}function g(E,R,w,v,y){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===$n)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let k=e.update(E),q=E.material;if(Array.isArray(q)){let F=k.groups;for(let H=0,V=F.length;H<V;H++){let W=F[H],se=q[W.materialIndex];if(se&&se.visible){let fe=S(E,se,v,y);E.onBeforeShadow(n,E,R,w,k,fe,W),n.renderBufferDirect(w,null,k,fe,E,W),E.onAfterShadow(n,E,R,w,k,fe,W)}}}else if(q.visible){let F=S(E,q,v,y);E.onBeforeShadow(n,E,R,w,k,F,null),n.renderBufferDirect(w,null,k,F,E,null),E.onAfterShadow(n,E,R,w,k,F,null)}}let D=E.children;for(let k=0,q=D.length;k<q;k++)g(D[k],R,w,v,y)}function T(E){E.target.removeEventListener("dispose",T);for(let w in l){let v=l[w],y=E.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var am={[Pa]:Da,[La]:Fa,[Ua]:Ba,[Yi]:Na,[Da]:Pa,[Fa]:La,[Ba]:Ua,[Na]:Yi};function om(n,e){function t(){let G=!1,me=new mt,ye=null,Le=new mt(0,0,0,0);return{setMask:function(ve){ye!==ve&&!G&&(n.colorMask(ve,ve,ve,ve),ye=ve)},setLocked:function(ve){G=ve},setClear:function(ve,j,Pe,Ge,it){it===!0&&(ve*=Ge,j*=Ge,Pe*=Ge),me.set(ve,j,Pe,Ge),Le.equals(me)===!1&&(n.clearColor(ve,j,Pe,Ge),Le.copy(me))},reset:function(){G=!1,ye=null,Le.set(-1,0,0,0)}}}function i(){let G=!1,me=!1,ye=null,Le=null,ve=null;return{setReversed:function(j){if(me!==j){let Pe=e.get("EXT_clip_control");j?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),me=j;let Ge=ve;ve=null,this.setClear(Ge)}},getReversed:function(){return me},setTest:function(j){j?ce(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(j){ye!==j&&!G&&(n.depthMask(j),ye=j)},setFunc:function(j){if(me&&(j=am[j]),Le!==j){switch(j){case Pa:n.depthFunc(n.NEVER);break;case Da:n.depthFunc(n.ALWAYS);break;case La:n.depthFunc(n.LESS);break;case Yi:n.depthFunc(n.LEQUAL);break;case Ua:n.depthFunc(n.EQUAL);break;case Na:n.depthFunc(n.GEQUAL);break;case Fa:n.depthFunc(n.GREATER);break;case Ba:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=j}},setLocked:function(j){G=j},setClear:function(j){ve!==j&&(me&&(j=1-j),n.clearDepth(j),ve=j)},reset:function(){G=!1,ye=null,Le=null,ve=null,me=!1}}}function r(){let G=!1,me=null,ye=null,Le=null,ve=null,j=null,Pe=null,Ge=null,it=null;return{setTest:function($e){G||($e?ce(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function($e){me!==$e&&!G&&(n.stencilMask($e),me=$e)},setFunc:function($e,Pt,Xt){(ye!==$e||Le!==Pt||ve!==Xt)&&(n.stencilFunc($e,Pt,Xt),ye=$e,Le=Pt,ve=Xt)},setOp:function($e,Pt,Xt){(j!==$e||Pe!==Pt||Ge!==Xt)&&(n.stencilOp($e,Pt,Xt),j=$e,Pe=Pt,Ge=Xt)},setLocked:function($e){G=$e},setClear:function($e){it!==$e&&(n.clearStencil($e),it=$e)},reset:function(){G=!1,me=null,ye=null,Le=null,ve=null,j=null,Pe=null,Ge=null,it=null}}}let s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,f=[],x=null,_=!1,m=null,d=null,M=null,S=null,g=null,T=null,E=null,R=new Ze(0,0,0),w=0,v=!1,y=null,C=null,D=null,k=null,q=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,V=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=V>=2);let se=null,fe={},pe=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),de=new mt().fromArray(pe),Ae=new mt().fromArray(_e);function Be(G,me,ye,Le){let ve=new Uint8Array(4),j=n.createTexture();n.bindTexture(G,j),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<ye;Pe++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(me+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return j}let oe={};oe[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),oe[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),oe[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(Yi),re(!1),he(Il),ce(n.CULL_FACE),ne(ui);function ce(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function Ce(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function Re(G,me){return u[G]!==me?(n.bindFramebuffer(G,me),u[G]=me,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me),!0):!1}function ge(G,me){let ye=f,Le=!1;if(G){ye=p.get(me),ye===void 0&&(ye=[],p.set(me,ye));let ve=G.textures;if(ye.length!==ve.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let j=0,Pe=ve.length;j<Pe;j++)ye[j]=n.COLOR_ATTACHMENT0+j;ye.length=ve.length,Le=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,Le=!0);Le&&n.drawBuffers(ye)}function Ne(G){return x!==G?(n.useProgram(G),x=G,!0):!1}let ze={[Ti]:n.FUNC_ADD,[y1]:n.FUNC_SUBTRACT,[M1]:n.FUNC_REVERSE_SUBTRACT};ze[b1]=n.MIN,ze[S1]=n.MAX;let L={[T1]:n.ZERO,[w1]:n.ONE,[E1]:n.SRC_COLOR,[ta]:n.SRC_ALPHA,[D1]:n.SRC_ALPHA_SATURATE,[I1]:n.DST_COLOR,[C1]:n.DST_ALPHA,[A1]:n.ONE_MINUS_SRC_COLOR,[na]:n.ONE_MINUS_SRC_ALPHA,[P1]:n.ONE_MINUS_DST_COLOR,[R1]:n.ONE_MINUS_DST_ALPHA,[L1]:n.CONSTANT_COLOR,[U1]:n.ONE_MINUS_CONSTANT_COLOR,[N1]:n.CONSTANT_ALPHA,[F1]:n.ONE_MINUS_CONSTANT_ALPHA};function ne(G,me,ye,Le,ve,j,Pe,Ge,it,$e){if(G===ui){_===!0&&(Ce(n.BLEND),_=!1);return}if(_===!1&&(ce(n.BLEND),_=!0),G!==v1){if(G!==m||$e!==v){if((d!==Ti||g!==Ti)&&(n.blendEquation(n.FUNC_ADD),d=Ti,g=Ti),$e)switch(G){case qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dl:n.blendFunc(n.ONE,n.ONE);break;case Ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ul:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ll:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,S=null,T=null,E=null,R.set(0,0,0),w=0,m=G,v=$e}return}ve=ve||me,j=j||ye,Pe=Pe||Le,(me!==d||ve!==g)&&(n.blendEquationSeparate(ze[me],ze[ve]),d=me,g=ve),(ye!==M||Le!==S||j!==T||Pe!==E)&&(n.blendFuncSeparate(L[ye],L[Le],L[j],L[Pe]),M=ye,S=Le,T=j,E=Pe),(Ge.equals(R)===!1||it!==w)&&(n.blendColor(Ge.r,Ge.g,Ge.b,it),R.copy(Ge),w=it),m=G,v=!1}function ee(G,me){G.side===Ht?Ce(n.CULL_FACE):ce(n.CULL_FACE);let ye=G.side===Lt;me&&(ye=!ye),re(ye),G.blending===qi&&G.transparent===!1?ne(ui):ne(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);let Le=G.stencilWrite;o.setTest(Le),Le&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),xe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(G){y!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),y=G)}function he(G){G!==x1?(ce(n.CULL_FACE),G!==C&&(G===Il?n.cullFace(n.BACK):G===_1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),C=G}function Se(G){G!==D&&(H&&n.lineWidth(G),D=G)}function xe(G,me,ye){G?(ce(n.POLYGON_OFFSET_FILL),(k!==me||q!==ye)&&(n.polygonOffset(me,ye),k=me,q=ye)):Ce(n.POLYGON_OFFSET_FILL)}function Te(G){G?ce(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function We(G){G===void 0&&(G=n.TEXTURE0+F-1),se!==G&&(n.activeTexture(G),se=G)}function Ve(G,me,ye){ye===void 0&&(se===null?ye=n.TEXTURE0+F-1:ye=se);let Le=fe[ye];Le===void 0&&(Le={type:void 0,texture:void 0},fe[ye]=Le),(Le.type!==G||Le.texture!==me)&&(se!==ye&&(n.activeTexture(ye),se=ye),n.bindTexture(G,me||oe[G]),Le.type=G,Le.texture=me)}function I(){let G=fe[se];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function P(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function B(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function N(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function U(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ie(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(G){de.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),de.copy(G))}function Ee(G){Ae.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),Ae.copy(G))}function we(G,me){let ye=l.get(me);ye===void 0&&(ye=new WeakMap,l.set(me,ye));let Le=ye.get(G);Le===void 0&&(Le=n.getUniformBlockIndex(me,G.name),ye.set(G,Le))}function Me(G,me){let Le=l.get(me).get(G);c.get(me)!==Le&&(n.uniformBlockBinding(me,Le,G.__bindingPointIndex),c.set(me,Le))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},se=null,fe={},u={},p=new WeakMap,f=[],x=null,_=!1,m=null,d=null,M=null,S=null,g=null,T=null,E=null,R=new Ze(0,0,0),w=0,v=!1,y=null,C=null,D=null,k=null,q=null,de.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ce,disable:Ce,bindFramebuffer:Re,drawBuffers:ge,useProgram:Ne,setBlending:ne,setMaterial:ee,setFlipSided:re,setCullFace:he,setLineWidth:Se,setPolygonOffset:xe,setScissorTest:Te,activeTexture:We,bindTexture:Ve,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:J,texImage2D:ie,texImage3D:ae,updateUBOMapping:we,uniformBlockBinding:Me,texStorage2D:U,texStorage3D:Z,texSubImage2D:P,texSubImage3D:B,compressedTexSubImage2D:N,compressedTexSubImage3D:X,scissor:le,viewport:Ee,reset:ke}}function lm(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,b){return f?new OffscreenCanvas(I,b):Dr("canvas")}function _(I,b,J){let P=1,B=Ve(I);if((B.width>J||B.height>J)&&(P=J/Math.max(B.width,B.height)),P<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let N=Math.floor(P*B.width),X=Math.floor(P*B.height);u===void 0&&(u=x(N,X));let U=b?x(N,X):u;return U.width=N,U.height=X,U.getContext("2d").drawImage(I,0,0,N,X),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+N+"x"+X+")."),U}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,b,J,P,B=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let N=b;if(b===n.RED&&(J===n.FLOAT&&(N=n.R32F),J===n.HALF_FLOAT&&(N=n.R16F),J===n.UNSIGNED_BYTE&&(N=n.R8)),b===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(N=n.R8UI),J===n.UNSIGNED_SHORT&&(N=n.R16UI),J===n.UNSIGNED_INT&&(N=n.R32UI),J===n.BYTE&&(N=n.R8I),J===n.SHORT&&(N=n.R16I),J===n.INT&&(N=n.R32I)),b===n.RG&&(J===n.FLOAT&&(N=n.RG32F),J===n.HALF_FLOAT&&(N=n.RG16F),J===n.UNSIGNED_BYTE&&(N=n.RG8)),b===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(N=n.RG8UI),J===n.UNSIGNED_SHORT&&(N=n.RG16UI),J===n.UNSIGNED_INT&&(N=n.RG32UI),J===n.BYTE&&(N=n.RG8I),J===n.SHORT&&(N=n.RG16I),J===n.INT&&(N=n.RG32I)),b===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(N=n.RGB8UI),J===n.UNSIGNED_SHORT&&(N=n.RGB16UI),J===n.UNSIGNED_INT&&(N=n.RGB32UI),J===n.BYTE&&(N=n.RGB8I),J===n.SHORT&&(N=n.RGB16I),J===n.INT&&(N=n.RGB32I)),b===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(N=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(N=n.RGBA16UI),J===n.UNSIGNED_INT&&(N=n.RGBA32UI),J===n.BYTE&&(N=n.RGBA8I),J===n.SHORT&&(N=n.RGBA16I),J===n.INT&&(N=n.RGBA32I)),b===n.RGB&&(J===n.UNSIGNED_INT_5_9_9_9_REV&&(N=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(N=n.R11F_G11F_B10F)),b===n.RGBA){let X=B?w0:ot.getTransfer(P);J===n.FLOAT&&(N=n.RGBA32F),J===n.HALF_FLOAT&&(N=n.RGBA16F),J===n.UNSIGNED_BYTE&&(N=X===ht?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(N=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(N=n.RGB5_A1)}return(N===n.R16F||N===n.R32F||N===n.RG16F||N===n.RG32F||N===n.RGBA16F||N===n.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function g(I,b){let J;return I?b===null||b===Pi||b===Xr?J=n.DEPTH24_STENCIL8:b===Gn?J=n.DEPTH32F_STENCIL8:b===Wr&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Pi||b===Xr?J=n.DEPTH_COMPONENT24:b===Gn?J=n.DEPTH_COMPONENT32F:b===Wr&&(J=n.DEPTH_COMPONENT16),J}function T(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==on&&I.minFilter!==zn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function E(I){let b=I.target;b.removeEventListener("dispose",E),w(b),b.isVideoTexture&&h.delete(b)}function R(I){let b=I.target;b.removeEventListener("dispose",R),y(b)}function w(I){let b=i.get(I);if(b.__webglInit===void 0)return;let J=I.source,P=p.get(J);if(P){let B=P[b.__cacheKey];B.usedTimes--,B.usedTimes===0&&v(I),Object.keys(P).length===0&&p.delete(J)}i.remove(I)}function v(I){let b=i.get(I);n.deleteTexture(b.__webglTexture);let J=I.source,P=p.get(J);delete P[b.__cacheKey],a.memory.textures--}function y(I){let b=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(b.__webglFramebuffer[P]))for(let B=0;B<b.__webglFramebuffer[P].length;B++)n.deleteFramebuffer(b.__webglFramebuffer[P][B]);else n.deleteFramebuffer(b.__webglFramebuffer[P]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[P])}else{if(Array.isArray(b.__webglFramebuffer))for(let P=0;P<b.__webglFramebuffer.length;P++)n.deleteFramebuffer(b.__webglFramebuffer[P]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let P=0;P<b.__webglColorRenderbuffer.length;P++)b.__webglColorRenderbuffer[P]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[P]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let J=I.textures;for(let P=0,B=J.length;P<B;P++){let N=i.get(J[P]);N.__webglTexture&&(n.deleteTexture(N.__webglTexture),a.memory.textures--),i.remove(J[P])}i.remove(I)}let C=0;function D(){C=0}function k(){let I=C;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),C+=1,I}function q(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function F(I,b){let J=i.get(I);if(I.isVideoTexture&&Te(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){let P=I.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(J,I,b);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+b)}function H(I,b){let J=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){oe(J,I,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+b)}function V(I,b){let J=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){oe(J,I,b);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+b)}function W(I,b){let J=i.get(I);if(I.version>0&&J.__version!==I.version){ce(J,I,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+b)}let se={[Ir]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[ia]:n.MIRRORED_REPEAT},fe={[on]:n.NEAREST,[q1]:n.NEAREST_MIPMAP_NEAREST,[ns]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[za]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},pe={[$1]:n.NEVER,[nh]:n.ALWAYS,[K1]:n.LESS,[Xl]:n.LEQUAL,[j1]:n.EQUAL,[th]:n.GEQUAL,[Q1]:n.GREATER,[eh]:n.NOTEQUAL};function _e(I,b){if(b.type===Gn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===zn||b.magFilter===za||b.magFilter===ns||b.magFilter===Ii||b.minFilter===zn||b.minFilter===za||b.minFilter===ns||b.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,se[b.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,se[b.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,se[b.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,fe[b.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,fe[b.minFilter]),b.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===on||b.minFilter!==ns&&b.minFilter!==Ii||b.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function de(I,b){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",E));let P=b.source,B=p.get(P);B===void 0&&(B={},p.set(P,B));let N=q(b);if(N!==I.__cacheKey){B[N]===void 0&&(B[N]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),B[N].usedTimes++;let X=B[I.__cacheKey];X!==void 0&&(B[I.__cacheKey].usedTimes--,X.usedTimes===0&&v(b)),I.__cacheKey=N,I.__webglTexture=B[N].texture}return J}function Ae(I,b,J){return Math.floor(Math.floor(I/J)/b)}function Be(I,b,J,P){let N=I.updateRanges;if(N.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,J,P,b.data);else{N.sort((ae,le)=>ae.start-le.start);let X=0;for(let ae=1;ae<N.length;ae++){let le=N[X],Ee=N[ae],we=le.start+le.count,Me=Ae(Ee.start,b.width,4),ke=Ae(le.start,b.width,4);Ee.start<=we+1&&Me===ke&&Ae(Ee.start+Ee.count-1,b.width,4)===Me?le.count=Math.max(le.count,Ee.start+Ee.count-le.start):(++X,N[X]=Ee)}N.length=X+1;let U=n.getParameter(n.UNPACK_ROW_LENGTH),Z=n.getParameter(n.UNPACK_SKIP_PIXELS),ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ae=0,le=N.length;ae<le;ae++){let Ee=N[ae],we=Math.floor(Ee.start/4),Me=Math.ceil(Ee.count/4),ke=we%b.width,G=Math.floor(we/b.width),me=Me,ye=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,ke,G,me,ye,J,P,b.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,U),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(n.UNPACK_SKIP_ROWS,ie)}}function oe(I,b,J){let P=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(P=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(P=n.TEXTURE_3D);let B=de(I,b),N=b.source;t.bindTexture(P,I.__webglTexture,n.TEXTURE0+J);let X=i.get(N);if(N.version!==X.__version||B===!0){t.activeTexture(n.TEXTURE0+J);let U=ot.getPrimaries(ot.workingColorSpace),Z=b.colorSpace===fi?null:ot.getPrimaries(b.colorSpace),ie=b.colorSpace===fi||U===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ae=_(b.image,!1,r.maxTextureSize);ae=We(b,ae);let le=s.convert(b.format,b.colorSpace),Ee=s.convert(b.type),we=S(b.internalFormat,le,Ee,b.colorSpace,b.isVideoTexture);_e(P,b);let Me,ke=b.mipmaps,G=b.isVideoTexture!==!0,me=X.__version===void 0||B===!0,ye=N.dataReady,Le=T(b,ae);if(b.isDepthTexture)we=g(b.format===qr,b.type),me&&(G?t.texStorage2D(n.TEXTURE_2D,1,we,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,we,ae.width,ae.height,0,le,Ee,null));else if(b.isDataTexture)if(ke.length>0){G&&me&&t.texStorage2D(n.TEXTURE_2D,Le,we,ke[0].width,ke[0].height);for(let ve=0,j=ke.length;ve<j;ve++)Me=ke[ve],G?ye&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Me.width,Me.height,le,Ee,Me.data):t.texImage2D(n.TEXTURE_2D,ve,we,Me.width,Me.height,0,le,Ee,Me.data);b.generateMipmaps=!1}else G?(me&&t.texStorage2D(n.TEXTURE_2D,Le,we,ae.width,ae.height),ye&&Be(b,ae,le,Ee)):t.texImage2D(n.TEXTURE_2D,0,we,ae.width,ae.height,0,le,Ee,ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){G&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,we,ke[0].width,ke[0].height,ae.depth);for(let ve=0,j=ke.length;ve<j;ve++)if(Me=ke[ve],b.format!==Cn)if(le!==null)if(G){if(ye)if(b.layerUpdates.size>0){let Pe=jl(Me.width,Me.height,b.format,b.type);for(let Ge of b.layerUpdates){let it=Me.data.subarray(Ge*Pe/Me.data.BYTES_PER_ELEMENT,(Ge+1)*Pe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,Ge,Me.width,Me.height,1,le,it)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,Me.width,Me.height,ae.depth,le,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,we,Me.width,Me.height,ae.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,Me.width,Me.height,ae.depth,le,Ee,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,we,Me.width,Me.height,ae.depth,0,le,Ee,Me.data)}else{G&&me&&t.texStorage2D(n.TEXTURE_2D,Le,we,ke[0].width,ke[0].height);for(let ve=0,j=ke.length;ve<j;ve++)Me=ke[ve],b.format!==Cn?le!==null?G?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,Me.width,Me.height,le,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,we,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?ye&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Me.width,Me.height,le,Ee,Me.data):t.texImage2D(n.TEXTURE_2D,ve,we,Me.width,Me.height,0,le,Ee,Me.data)}else if(b.isDataArrayTexture)if(G){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,we,ae.width,ae.height,ae.depth),ye)if(b.layerUpdates.size>0){let ve=jl(ae.width,ae.height,b.format,b.type);for(let j of b.layerUpdates){let Pe=ae.data.subarray(j*ve/ae.data.BYTES_PER_ELEMENT,(j+1)*ve/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ae.width,ae.height,1,le,Ee,Pe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,le,Ee,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,we,ae.width,ae.height,ae.depth,0,le,Ee,ae.data);else if(b.isData3DTexture)G?(me&&t.texStorage3D(n.TEXTURE_3D,Le,we,ae.width,ae.height,ae.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,le,Ee,ae.data)):t.texImage3D(n.TEXTURE_3D,0,we,ae.width,ae.height,ae.depth,0,le,Ee,ae.data);else if(b.isFramebufferTexture){if(me)if(G)t.texStorage2D(n.TEXTURE_2D,Le,we,ae.width,ae.height);else{let ve=ae.width,j=ae.height;for(let Pe=0;Pe<Le;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,we,ve,j,0,le,Ee,null),ve>>=1,j>>=1}}else if(ke.length>0){if(G&&me){let ve=Ve(ke[0]);t.texStorage2D(n.TEXTURE_2D,Le,we,ve.width,ve.height)}for(let ve=0,j=ke.length;ve<j;ve++)Me=ke[ve],G?ye&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,le,Ee,Me):t.texImage2D(n.TEXTURE_2D,ve,we,le,Ee,Me);b.generateMipmaps=!1}else if(G){if(me){let ve=Ve(ae);t.texStorage2D(n.TEXTURE_2D,Le,we,ve.width,ve.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Ee,ae)}else t.texImage2D(n.TEXTURE_2D,0,we,le,Ee,ae);m(b)&&d(P),X.__version=N.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ce(I,b,J){if(b.image.length!==6)return;let P=de(I,b),B=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+J);let N=i.get(B);if(B.version!==N.__version||P===!0){t.activeTexture(n.TEXTURE0+J);let X=ot.getPrimaries(ot.workingColorSpace),U=b.colorSpace===fi?null:ot.getPrimaries(b.colorSpace),Z=b.colorSpace===fi||X===U?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ie=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,le=[];for(let j=0;j<6;j++)!ie&&!ae?le[j]=_(b.image[j],!0,r.maxCubemapSize):le[j]=ae?b.image[j].image:b.image[j],le[j]=We(b,le[j]);let Ee=le[0],we=s.convert(b.format,b.colorSpace),Me=s.convert(b.type),ke=S(b.internalFormat,we,Me,b.colorSpace),G=b.isVideoTexture!==!0,me=N.__version===void 0||P===!0,ye=B.dataReady,Le=T(b,Ee);_e(n.TEXTURE_CUBE_MAP,b);let ve;if(ie){G&&me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,ke,Ee.width,Ee.height);for(let j=0;j<6;j++){ve=le[j].mipmaps;for(let Pe=0;Pe<ve.length;Pe++){let Ge=ve[Pe];b.format!==Cn?we!==null?G?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Pe,0,0,Ge.width,Ge.height,we,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Pe,ke,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Pe,0,0,Ge.width,Ge.height,we,Me,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Pe,ke,Ge.width,Ge.height,0,we,Me,Ge.data)}}}else{if(ve=b.mipmaps,G&&me){ve.length>0&&Le++;let j=Ve(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,ke,j.width,j.height)}for(let j=0;j<6;j++)if(ae){G?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,le[j].width,le[j].height,we,Me,le[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ke,le[j].width,le[j].height,0,we,Me,le[j].data);for(let Pe=0;Pe<ve.length;Pe++){let it=ve[Pe].image[j].image;G?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Pe+1,0,0,it.width,it.height,we,Me,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Pe+1,ke,it.width,it.height,0,we,Me,it.data)}}else{G?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,we,Me,le[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ke,we,Me,le[j]);for(let Pe=0;Pe<ve.length;Pe++){let Ge=ve[Pe];G?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Pe+1,0,0,we,Me,Ge.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Pe+1,ke,we,Me,Ge.image[j])}}}m(b)&&d(n.TEXTURE_CUBE_MAP),N.__version=B.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Ce(I,b,J,P,B,N){let X=s.convert(J.format,J.colorSpace),U=s.convert(J.type),Z=S(J.internalFormat,X,U,J.colorSpace),ie=i.get(b),ae=i.get(J);if(ae.__renderTarget=b,!ie.__hasExternalTextures){let le=Math.max(1,b.width>>N),Ee=Math.max(1,b.height>>N);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?t.texImage3D(B,N,Z,le,Ee,b.depth,0,X,U,null):t.texImage2D(B,N,Z,le,Ee,0,X,U,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),xe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,P,B,ae.__webglTexture,0,Se(b)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,P,B,ae.__webglTexture,N),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(I,b,J){if(n.bindRenderbuffer(n.RENDERBUFFER,I),b.depthBuffer){let P=b.depthTexture,B=P&&P.isDepthTexture?P.type:null,N=g(b.stencilBuffer,B),X=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=Se(b);xe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,U,N,b.width,b.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,U,N,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,N,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,I)}else{let P=b.textures;for(let B=0;B<P.length;B++){let N=P[B],X=s.convert(N.format,N.colorSpace),U=s.convert(N.type),Z=S(N.internalFormat,X,U,N.colorSpace),ie=Se(b);J&&xe(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Z,b.width,b.height):xe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,Z,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Z,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let P=i.get(b.depthTexture);P.__renderTarget=b,(!P.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),F(b.depthTexture,0);let B=P.__webglTexture,N=Se(b);if(b.depthTexture.format===Pr)xe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,B,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,B,0);else if(b.depthTexture.format===qr)xe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,B,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function Ne(I){let b=i.get(I),J=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let P=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),P){let B=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,P.removeEventListener("dispose",B)};P.addEventListener("dispose",B),b.__depthDisposeCallback=B}b.__boundDepthTexture=P}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let P=I.texture.mipmaps;P&&P.length>0?ge(b.__webglFramebuffer[0],I):ge(b.__webglFramebuffer,I)}else if(J){b.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[P]),b.__webglDepthbuffer[P]===void 0)b.__webglDepthbuffer[P]=n.createRenderbuffer(),Re(b.__webglDepthbuffer[P],I,!1);else{let B=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=b.__webglDepthbuffer[P];n.bindRenderbuffer(n.RENDERBUFFER,N),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,N)}}else{let P=I.texture.mipmaps;if(P&&P.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Re(b.__webglDepthbuffer,I,!1);else{let B=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,N),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,N)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(I,b,J){let P=i.get(I);b!==void 0&&Ce(P.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Ne(I)}function L(I){let b=I.texture,J=i.get(I),P=i.get(b);I.addEventListener("dispose",R);let B=I.textures,N=I.isWebGLCubeRenderTarget===!0,X=B.length>1;if(X||(P.__webglTexture===void 0&&(P.__webglTexture=n.createTexture()),P.__version=b.version,a.memory.textures++),N){J.__webglFramebuffer=[];for(let U=0;U<6;U++)if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer[U]=[];for(let Z=0;Z<b.mipmaps.length;Z++)J.__webglFramebuffer[U][Z]=n.createFramebuffer()}else J.__webglFramebuffer[U]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer=[];for(let U=0;U<b.mipmaps.length;U++)J.__webglFramebuffer[U]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(X)for(let U=0,Z=B.length;U<Z;U++){let ie=i.get(B[U]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&xe(I)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let U=0;U<B.length;U++){let Z=B[U];J.__webglColorRenderbuffer[U]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[U]);let ie=s.convert(Z.format,Z.colorSpace),ae=s.convert(Z.type),le=S(Z.internalFormat,ie,ae,Z.colorSpace,I.isXRRenderTarget===!0),Ee=Se(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,le,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+U,n.RENDERBUFFER,J.__webglColorRenderbuffer[U])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Re(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(N){t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture),_e(n.TEXTURE_CUBE_MAP,b);for(let U=0;U<6;U++)if(b.mipmaps&&b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Ce(J.__webglFramebuffer[U][Z],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+U,Z);else Ce(J.__webglFramebuffer[U],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);m(b)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(X){for(let U=0,Z=B.length;U<Z;U++){let ie=B[U],ae=i.get(ie),le=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,ae.__webglTexture),_e(le,ie),Ce(J.__webglFramebuffer,I,ie,n.COLOR_ATTACHMENT0+U,le,0),m(ie)&&d(le)}t.unbindTexture()}else{let U=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,P.__webglTexture),_e(U,b),b.mipmaps&&b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Ce(J.__webglFramebuffer[Z],I,b,n.COLOR_ATTACHMENT0,U,Z);else Ce(J.__webglFramebuffer,I,b,n.COLOR_ATTACHMENT0,U,0);m(b)&&d(U),t.unbindTexture()}I.depthBuffer&&Ne(I)}function ne(I){let b=I.textures;for(let J=0,P=b.length;J<P;J++){let B=b[J];if(m(B)){let N=M(I),X=i.get(B).__webglTexture;t.bindTexture(N,X),d(N),t.unbindTexture()}}}let ee=[],re=[];function he(I){if(I.samples>0){if(xe(I)===!1){let b=I.textures,J=I.width,P=I.height,B=n.COLOR_BUFFER_BIT,N=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=i.get(I),U=b.length>1;if(U)for(let ie=0;ie<b.length;ie++)t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,X.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer);let Z=I.texture.mipmaps;Z&&Z.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let ie=0;ie<b.length;ie++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),U){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);let ae=i.get(b[ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,J,P,0,0,J,P,B,n.NEAREST),c===!0&&(ee.length=0,re.length=0,ee.push(n.COLOR_ATTACHMENT0+ie),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ee.push(N),re.push(N),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),U)for(let ie=0;ie<b.length;ie++){t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);let ae=i.get(b[ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,X.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let b=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Se(I){return Math.min(r.maxSamples,I.samples)}function xe(I){let b=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Te(I){let b=a.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function We(I,b){let J=I.colorSpace,P=I.format,B=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Zi&&J!==fi&&(ot.getTransfer(J)===ht?(P!==Cn||B!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),b}function Ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=H,this.setTexture3D=V,this.setTextureCube=W,this.rebindTextures=ze,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=xe}function cm(n,e){function t(i,r=fi){let s,a=ot.getTransfer(r);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Va)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ga)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bl)return n.BYTE;if(i===Ol)return n.SHORT;if(i===Wr)return n.UNSIGNED_SHORT;if(i===ka)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===Di)return n.HALF_FLOAT;if(i===Vl)return n.ALPHA;if(i===Gl)return n.RGB;if(i===Cn)return n.RGBA;if(i===Pr)return n.DEPTH_COMPONENT;if(i===qr)return n.DEPTH_STENCIL;if(i===Ha)return n.RED;if(i===Wa)return n.RED_INTEGER;if(i===Hl)return n.RG;if(i===Xa)return n.RG_INTEGER;if(i===qa)return n.RGBA_INTEGER;if(i===is||i===rs||i===ss||i===as)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===is)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ss)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===as)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===is)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ss)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===as)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ya||i===Za||i===Ja||i===$a)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ja)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$a)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ka||i===ja||i===Qa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ka||i===ja)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Qa)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===eo||i===to||i===no||i===io||i===ro||i===so||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===eo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===to)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===no)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===io)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ro)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===so)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ao)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===co)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ho)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fo)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===po)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mo||i===go||i===xo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===mo)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===go)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_o||i===vo||i===yo||i===Mo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===_o)return s.COMPRESSED_RED_RGTC1_EXT;if(i===vo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var hm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,um=`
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

}`,uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new N0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new en({vertexShader:hm,fragmentShader:um,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Dt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dc=class extends li{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,p=null,f=null,x=null,_=typeof XRWebGLBinding<"u",m=new uc,d={},M=t.getContextAttributes(),S=null,g=null,T=[],E=[],R=new Ie,w=null,v=new Ot;v.viewport=new mt;let y=new Ot;y.viewport=new mt;let C=[v,y],D=new Ra,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ce=T[oe];return ce===void 0&&(ce=new Nr,T[oe]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(oe){let ce=T[oe];return ce===void 0&&(ce=new Nr,T[oe]=ce),ce.getGripSpace()},this.getHand=function(oe){let ce=T[oe];return ce===void 0&&(ce=new Nr,T[oe]=ce),ce.getHandSpace()};function F(oe){let ce=E.indexOf(oe.inputSource);if(ce===-1)return;let Ce=T[ce];Ce!==void 0&&(Ce.update(oe.inputSource,oe.frame,l||a),Ce.dispatchEvent({type:oe.type,data:oe.inputSource}))}function H(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",V);for(let oe=0;oe<T.length;oe++){let ce=E[oe];ce!==null&&(E[oe]=null,T[oe].disconnect(ce))}k=null,q=null,m.reset();for(let oe in d)delete d[oe];e.setRenderTarget(S),f=null,p=null,u=null,r=null,g=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){s=oe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(oe){if(r=oe,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",H),r.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Re=null,ge=null;M.depth&&(ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=M.stencil?qr:Pr,Re=M.stencil?Xr:Pi);let Ne={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(Ne),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),g=new An(p.textureWidth,p.textureHeight,{format:Cn,type:Vn,depthTexture:new U0(p.textureWidth,p.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Ce={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Ce),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new An(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Be.setContext(r),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(oe){for(let ce=0;ce<oe.removed.length;ce++){let Ce=oe.removed[ce],Re=E.indexOf(Ce);Re>=0&&(E[Re]=null,T[Re].disconnect(Ce))}for(let ce=0;ce<oe.added.length;ce++){let Ce=oe.added[ce],Re=E.indexOf(Ce);if(Re===-1){for(let Ne=0;Ne<T.length;Ne++)if(Ne>=E.length){E.push(Ce),Re=Ne;break}else if(E[Ne]===null){E[Ne]=Ce,Re=Ne;break}if(Re===-1)break}let ge=T[Re];ge&&ge.connect(Ce)}}let W=new O,se=new O;function fe(oe,ce,Ce){W.setFromMatrixPosition(ce.matrixWorld),se.setFromMatrixPosition(Ce.matrixWorld);let Re=W.distanceTo(se),ge=ce.projectionMatrix.elements,Ne=Ce.projectionMatrix.elements,ze=ge[14]/(ge[10]-1),L=ge[14]/(ge[10]+1),ne=(ge[9]+1)/ge[5],ee=(ge[9]-1)/ge[5],re=(ge[8]-1)/ge[0],he=(Ne[8]+1)/Ne[0],Se=ze*re,xe=ze*he,Te=Re/(-re+he),We=Te*-re;if(ce.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(We),oe.translateZ(Te),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),ge[10]===-1)oe.projectionMatrix.copy(ce.projectionMatrix),oe.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let Ve=ze+Te,I=L+Te,b=Se-We,J=xe+(Re-We),P=ne*L/I*Ve,B=ee*L/I*Ve;oe.projectionMatrix.makePerspective(b,J,P,B,Ve,I),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function pe(oe,ce){ce===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ce.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(r===null)return;let ce=oe.near,Ce=oe.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),D.near=y.near=v.near=ce,D.far=y.far=v.far=Ce,(k!==D.near||q!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,q=D.far),D.layers.mask=oe.layers.mask|6,v.layers.mask=D.layers.mask&3,y.layers.mask=D.layers.mask&5;let Re=oe.parent,ge=D.cameras;pe(D,Re);for(let Ne=0;Ne<ge.length;Ne++)pe(ge[Ne],Re);ge.length===2?fe(D,v,y):D.projectionMatrix.copy(v.projectionMatrix),_e(oe,D,Re)};function _e(oe,ce,Ce){Ce===null?oe.matrix.copy(ce.matrixWorld):(oe.matrix.copy(Ce.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ce.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ce.projectionMatrix),oe.projectionMatrixInverse.copy(ce.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=sa*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(oe){c=oe,p!==null&&(p.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(oe){return d[oe]};let de=null;function Ae(oe,ce){if(h=ce.getViewerPose(l||a),x=ce,h!==null){let Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let Re=!1;Ce.length!==D.cameras.length&&(D.cameras.length=0,Re=!0);for(let L=0;L<Ce.length;L++){let ne=Ce[L],ee=null;if(f!==null)ee=f.getViewport(ne);else{let he=u.getViewSubImage(p,ne);ee=he.viewport,L===0&&(e.setRenderTargetTextures(g,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(g))}let re=C[L];re===void 0&&(re=new Ot,re.layers.enable(L),re.viewport=new mt,C[L]=re),re.matrix.fromArray(ne.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ne.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ee.x,ee.y,ee.width,ee.height),L===0&&(D.matrix.copy(re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Re===!0&&D.cameras.push(re)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let L=u.getDepthInformation(Ce[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(ge&&ge.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let L=0;L<Ce.length;L++){let ne=Ce[L].camera;if(ne){let ee=d[ne];ee||(ee=new N0,d[ne]=ee);let re=u.getCameraImage(ne);ee.sourceTexture=re}}}}for(let Ce=0;Ce<T.length;Ce++){let Re=E[Ce],ge=T[Ce];Re!==null&&ge!==void 0&&ge.update(Re,ce,l||a)}de&&de(oe,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),x=null}let Be=new Uh;Be.setAnimationLoop(Ae),this.setAnimationLoop=function(oe){de=oe},this.dispose=function(){}}},ir=new kn,dm=new dt;function fm(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Zl(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,M,S,g){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,g)):d.isMeshMatcapMaterial?(s(m,d),x(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),_(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,M,S):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Lt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Lt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=e.get(d),S=M.envMap,g=M.envMapRotation;S&&(m.envMap.value=S,ir.copy(g),ir.x*=-1,ir.y*=-1,ir.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),m.envMapRotation.value.setFromMatrix4(dm.makeRotationFromEuler(ir)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Lt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pm(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){let g=S.program;i.uniformBlockBinding(M,g)}function l(M,S){let g=r[M.id];g===void 0&&(x(M),g=h(M),r[M.id]=g,M.addEventListener("dispose",m));let T=S.program;i.updateUBOMapping(M,T);let E=e.render.frame;s[M.id]!==E&&(p(M),s[M.id]=E)}function h(M){let S=u();M.__bindingPointIndex=S;let g=n.createBuffer(),T=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,g),g}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let S=r[M.id],g=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let E=0,R=g.length;E<R;E++){let w=Array.isArray(g[E])?g[E]:[g[E]];for(let v=0,y=w.length;v<y;v++){let C=w[v];if(f(C,E,v,T)===!0){let D=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],q=0;for(let F=0;F<k.length;F++){let H=k[F],V=_(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,D+q,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,q),q+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,S,g,T){let E=M.value,R=S+"_"+g;if(T[R]===void 0)return typeof E=="number"||typeof E=="boolean"?T[R]=E:T[R]=E.clone(),!0;{let w=T[R];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return T[R]=E,!0}else if(w.equals(E)===!1)return w.copy(E),!0}return!1}function x(M){let S=M.uniforms,g=0,T=16;for(let R=0,w=S.length;R<w;R++){let v=Array.isArray(S[R])?S[R]:[S[R]];for(let y=0,C=v.length;y<C;y++){let D=v[y],k=Array.isArray(D.value)?D.value:[D.value];for(let q=0,F=k.length;q<F;q++){let H=k[q],V=_(H),W=g%T,se=W%V.boundary,fe=W+se;g+=se,fe!==0&&T-fe<V.storage&&(g+=T-fe),D.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=g,g+=V.storage}}}let E=g%T;return E>0&&(g+=T-E),M.__size=g,M.__cache={},this}function _(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let g=a.indexOf(S.__bindingPointIndex);a.splice(g,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function d(){for(let M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}var Ao=class{constructor(e={}){let{canvas:t=ih(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,T=!1;this._outputColorSpace=wt;let E=0,R=0,w=null,v=-1,y=null,C=new mt,D=new mt,k=null,q=new Ze(0),F=0,H=t.width,V=t.height,W=1,se=null,fe=null,pe=new mt(0,0,H,V),_e=new mt(0,0,H,V),de=!1,Ae=new Br,Be=!1,oe=!1,ce=new dt,Ce=new O,Re=new mt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function ze(){return w===null?W:1}let L=i;function ne(A,$){return t.getContext(A,$)}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ve,!1),L===null){let $="webgl2";if(L=ne($,A),L===null)throw ne($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ee,re,he,Se,xe,Te,We,Ve,I,b,J,P,B,N,X,U,Z,ie,ae,le,Ee,we,Me,ke;function G(){ee=new Dp(L),ee.init(),we=new cm(L,ee),re=new wp(L,ee,e,we),he=new om(L,ee),re.reversedDepthBuffer&&p&&he.buffers.depth.setReversed(!0),Se=new Np(L),xe=new Z3,Te=new lm(L,ee,he,xe,re,we,Se),We=new Ap(g),Ve=new Pp(g),I=new kd(L),Me=new Sp(L,I),b=new Lp(L,I,Se,Me),J=new Bp(L,b,I,Se),ae=new Fp(L,re,Te),U=new Ep(xe),P=new Y3(g,We,Ve,ee,re,Me,U),B=new fm(g,xe),N=new $3,X=new nm(ee),ie=new bp(g,We,Ve,he,J,f,c),Z=new sm(g,J,re),ke=new pm(L,Se,re,he),le=new Tp(L,ee,Se),Ee=new Up(L,ee,Se),Se.programs=P.programs,g.capabilities=re,g.extensions=ee,g.properties=xe,g.renderLists=N,g.shadowMap=Z,g.state=he,g.info=Se}G();let me=new dc(g,L);this.xr=me,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(H,V,!1))},this.getSize=function(A){return A.set(H,V)},this.setSize=function(A,$,Q=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,V=$,t.width=Math.floor(A*W),t.height=Math.floor($*W),Q===!0&&(t.style.width=A+"px",t.style.height=$+"px"),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(H*W,V*W).floor()},this.setDrawingBufferSize=function(A,$,Q){H=A,V=$,W=Q,t.width=Math.floor(A*Q),t.height=Math.floor($*Q),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,$,Q,te){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,$,Q,te),he.viewport(C.copy(pe).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(_e)},this.setScissor=function(A,$,Q,te){A.isVector4?_e.set(A.x,A.y,A.z,A.w):_e.set(A,$,Q,te),he.scissor(D.copy(_e).multiplyScalar(W).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){he.setScissorTest(de=A)},this.setOpaqueSort=function(A){se=A},this.setTransparentSort=function(A){fe=A},this.getClearColor=function(A){return A.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,Q=!0){let te=0;if(A){let K=!1;if(w!==null){let be=w.texture.format;K=be===qa||be===Xa||be===Wa}if(K){let be=w.texture.type,Ue=be===Vn||be===Pi||be===Wr||be===Xr||be===Va||be===Ga,Oe=ie.getClearColor(),Fe=ie.getClearAlpha(),qe=Oe.r,Ye=Oe.g,He=Oe.b;Ue?(x[0]=qe,x[1]=Ye,x[2]=He,x[3]=Fe,L.clearBufferuiv(L.COLOR,0,x)):(_[0]=qe,_[1]=Ye,_[2]=He,_[3]=Fe,L.clearBufferiv(L.COLOR,0,_))}else te|=L.COLOR_BUFFER_BIT}$&&(te|=L.DEPTH_BUFFER_BIT),Q&&(te|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),ie.dispose(),N.dispose(),X.dispose(),xe.dispose(),We.dispose(),Ve.dispose(),J.dispose(),Me.dispose(),ke.dispose(),P.dispose(),me.dispose(),me.removeEventListener("sessionstart",Xt),me.removeEventListener("sessionend",fn),Un.stop()};function ye(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=Se.autoReset,$=Z.enabled,Q=Z.autoUpdate,te=Z.needsUpdate,K=Z.type;G(),Se.autoReset=A,Z.enabled=$,Z.autoUpdate=Q,Z.needsUpdate=te,Z.type=K}function ve(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function j(A){let $=A.target;$.removeEventListener("dispose",j),Pe($)}function Pe(A){Ge(A),xe.remove(A)}function Ge(A){let $=xe.get(A).programs;$!==void 0&&($.forEach(function(Q){P.releaseProgram(Q)}),A.isShaderMaterial&&P.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,Q,te,K,be){$===null&&($=ge);let Ue=K.isMesh&&K.matrixWorld.determinant()<0,Oe=Su(A,$,Q,te,K);he.setMaterial(te,Ue);let Fe=Q.index,qe=1;if(te.wireframe===!0){if(Fe=b.getWireframeAttribute(Q),Fe===void 0)return;qe=2}let Ye=Q.drawRange,He=Q.attributes.position,st=Ye.start*qe,ut=(Ye.start+Ye.count)*qe;be!==null&&(st=Math.max(st,be.start*qe),ut=Math.min(ut,(be.start+be.count)*qe)),Fe!==null?(st=Math.max(st,0),ut=Math.min(ut,Fe.count)):He!=null&&(st=Math.max(st,0),ut=Math.min(ut,He.count));let St=ut-st;if(St<0||St===1/0)return;Me.setup(K,te,Oe,Q,Fe);let xt,pt=le;if(Fe!==null&&(xt=I.get(Fe),pt=Ee,pt.setIndex(xt)),K.isMesh)te.wireframe===!0?(he.setLineWidth(te.wireframeLinewidth*ze()),pt.setMode(L.LINES)):pt.setMode(L.TRIANGLES);else if(K.isLine){let Xe=te.linewidth;Xe===void 0&&(Xe=1),he.setLineWidth(Xe*ze()),K.isLineSegments?pt.setMode(L.LINES):K.isLineLoop?pt.setMode(L.LINE_LOOP):pt.setMode(L.LINE_STRIP)}else K.isPoints?pt.setMode(L.POINTS):K.isSprite&&pt.setMode(L.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))pt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Xe=K._multiDrawStarts,vt=K._multiDrawCounts,lt=K._multiDrawCount,pn=Fe?I.get(Fe).bytesPerElement:1,pr=xe.get(te).currentProgram.getUniforms();for(let mn=0;mn<lt;mn++)pr.setValue(L,"_gl_DrawID",mn),pt.render(Xe[mn]/pn,vt[mn])}else if(K.isInstancedMesh)pt.renderInstances(st,St,K.count);else if(Q.isInstancedBufferGeometry){let Xe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,vt=Math.min(Q.instanceCount,Xe);pt.renderInstances(st,St,vt)}else pt.render(st,St)};function it(A,$,Q){A.transparent===!0&&A.side===Ht&&A.forceSinglePass===!1?(A.side=Lt,A.needsUpdate=!0,Is(A,$,Q),A.side=oi,A.needsUpdate=!0,Is(A,$,Q),A.side=Ht):Is(A,$,Q)}this.compile=function(A,$,Q=null){Q===null&&(Q=A),d=X.get(Q),d.init($),S.push(d),Q.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(d.pushLight(K),K.castShadow&&d.pushShadow(K))}),A!==Q&&A.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(d.pushLight(K),K.castShadow&&d.pushShadow(K))}),d.setupLights();let te=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let be=K.material;if(be)if(Array.isArray(be))for(let Ue=0;Ue<be.length;Ue++){let Oe=be[Ue];it(Oe,Q,K),te.add(Oe)}else it(be,Q,K),te.add(be)}),d=S.pop(),te},this.compileAsync=function(A,$,Q=null){let te=this.compile(A,$,Q);return new Promise(K=>{function be(){if(te.forEach(function(Ue){xe.get(Ue).currentProgram.isReady()&&te.delete(Ue)}),te.size===0){K(A);return}setTimeout(be,10)}ee.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let $e=null;function Pt(A){$e&&$e(A)}function Xt(){Un.stop()}function fn(){Un.start()}let Un=new Uh;Un.setAnimationLoop(Pt),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(A){$e=A,me.setAnimationLoop(A),A===null?Un.stop():Un.start()},me.addEventListener("sessionstart",Xt),me.addEventListener("sessionend",fn),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera($),$=me.getCamera()),A.isScene===!0&&A.onBeforeRender(g,A,$,w),d=X.get(A,S.length),d.init($),S.push(d),ce.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Ae.setFromProjectionMatrix(ce,On,$.reversedDepth),oe=this.localClippingEnabled,Be=U.init(this.clippingPlanes,oe),m=N.get(A,M.length),m.init(),M.push(m),me.enabled===!0&&me.isPresenting===!0){let be=g.xr.getDepthSensingMesh();be!==null&&ei(be,$,-1/0,g.sortObjects)}ei(A,$,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(se,fe),Ne=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ne&&ie.addToRenderList(m,A),this.info.render.frame++,Be===!0&&U.beginShadows();let Q=d.state.shadowsArray;Z.render(Q,A,$),Be===!0&&U.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,K=m.transmissive;if(d.setupLights(),$.isArrayCamera){let be=$.cameras;if(K.length>0)for(let Ue=0,Oe=be.length;Ue<Oe;Ue++){let Fe=be[Ue];Cs(te,K,A,Fe)}Ne&&ie.render(A);for(let Ue=0,Oe=be.length;Ue<Oe;Ue++){let Fe=be[Ue];fr(m,A,Fe,Fe.viewport)}}else K.length>0&&Cs(te,K,A,$),Ne&&ie.render(A),fr(m,A,$);w!==null&&R===0&&(Te.updateMultisampleRenderTarget(w),Te.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(g,A,$),Me.resetDefaultState(),v=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],Be===!0&&U.setGlobalState(g.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ei(A,$,Q,te){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ae.intersectsSprite(A)){te&&Re.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ce);let Ue=J.update(A),Oe=A.material;Oe.visible&&m.push(A,Ue,Oe,Q,Re.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ae.intersectsObject(A))){let Ue=J.update(A),Oe=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Re.copy(A.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Re.copy(Ue.boundingSphere.center)),Re.applyMatrix4(A.matrixWorld).applyMatrix4(ce)),Array.isArray(Oe)){let Fe=Ue.groups;for(let qe=0,Ye=Fe.length;qe<Ye;qe++){let He=Fe[qe],st=Oe[He.materialIndex];st&&st.visible&&m.push(A,Ue,st,Q,Re.z,He)}}else Oe.visible&&m.push(A,Ue,Oe,Q,Re.z,null)}}let be=A.children;for(let Ue=0,Oe=be.length;Ue<Oe;Ue++)ei(be[Ue],$,Q,te)}function fr(A,$,Q,te){let K=A.opaque,be=A.transmissive,Ue=A.transparent;d.setupLightsView(Q),Be===!0&&U.setGlobalState(g.clippingPlanes,Q),te&&he.viewport(C.copy(te)),K.length>0&&Rs(K,$,Q),be.length>0&&Rs(be,$,Q),Ue.length>0&&Rs(Ue,$,Q),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Cs(A,$,Q,te){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[te.id]===void 0&&(d.state.transmissionRenderTarget[te.id]=new An(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?Di:Vn,minFilter:Ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let be=d.state.transmissionRenderTarget[te.id],Ue=te.viewport||C;be.setSize(Ue.z*g.transmissionResolutionScale,Ue.w*g.transmissionResolutionScale);let Oe=g.getRenderTarget(),Fe=g.getActiveCubeFace(),qe=g.getActiveMipmapLevel();g.setRenderTarget(be),g.getClearColor(q),F=g.getClearAlpha(),F<1&&g.setClearColor(16777215,.5),g.clear(),Ne&&ie.render(Q);let Ye=g.toneMapping;g.toneMapping=di;let He=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),d.setupLightsView(te),Be===!0&&U.setGlobalState(g.clippingPlanes,te),Rs(A,Q,te),Te.updateMultisampleRenderTarget(be),Te.updateRenderTargetMipmap(be),ee.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let ut=0,St=$.length;ut<St;ut++){let xt=$[ut],pt=xt.object,Xe=xt.geometry,vt=xt.material,lt=xt.group;if(vt.side===Ht&&pt.layers.test(te.layers)){let pn=vt.side;vt.side=Lt,vt.needsUpdate=!0,Hc(pt,Q,te,Xe,vt,lt),vt.side=pn,vt.needsUpdate=!0,st=!0}}st===!0&&(Te.updateMultisampleRenderTarget(be),Te.updateRenderTargetMipmap(be))}g.setRenderTarget(Oe,Fe,qe),g.setClearColor(q,F),He!==void 0&&(te.viewport=He),g.toneMapping=Ye}function Rs(A,$,Q){let te=$.isScene===!0?$.overrideMaterial:null;for(let K=0,be=A.length;K<be;K++){let Ue=A[K],Oe=Ue.object,Fe=Ue.geometry,qe=Ue.group,Ye=Ue.material;Ye.allowOverride===!0&&te!==null&&(Ye=te),Oe.layers.test(Q.layers)&&Hc(Oe,$,Q,Fe,Ye,qe)}}function Hc(A,$,Q,te,K,be){A.onBeforeRender(g,$,Q,te,K,be),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(g,$,Q,te,A,be),K.transparent===!0&&K.side===Ht&&K.forceSinglePass===!1?(K.side=Lt,K.needsUpdate=!0,g.renderBufferDirect(Q,$,te,K,A,be),K.side=oi,K.needsUpdate=!0,g.renderBufferDirect(Q,$,te,K,A,be),K.side=Ht):g.renderBufferDirect(Q,$,te,K,A,be),A.onAfterRender(g,$,Q,te,K,be)}function Is(A,$,Q){$.isScene!==!0&&($=ge);let te=xe.get(A),K=d.state.lights,be=d.state.shadowsArray,Ue=K.state.version,Oe=P.getParameters(A,K.state,be,$,Q),Fe=P.getProgramCacheKey(Oe),qe=te.programs;te.environment=A.isMeshStandardMaterial?$.environment:null,te.fog=$.fog,te.envMap=(A.isMeshStandardMaterial?Ve:We).get(A.envMap||te.environment),te.envMapRotation=te.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",j),qe=new Map,te.programs=qe);let Ye=qe.get(Fe);if(Ye!==void 0){if(te.currentProgram===Ye&&te.lightsStateVersion===Ue)return Xc(A,Oe),Ye}else Oe.uniforms=P.getUniforms(A),A.onBeforeCompile(Oe,g),Ye=P.acquireProgram(Oe,Fe),qe.set(Fe,Ye),te.uniforms=Oe.uniforms;let He=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=U.uniform),Xc(A,Oe),te.needsLights=wu(A),te.lightsStateVersion=Ue,te.needsLights&&(He.ambientLightColor.value=K.state.ambient,He.lightProbe.value=K.state.probe,He.directionalLights.value=K.state.directional,He.directionalLightShadows.value=K.state.directionalShadow,He.spotLights.value=K.state.spot,He.spotLightShadows.value=K.state.spotShadow,He.rectAreaLights.value=K.state.rectArea,He.ltc_1.value=K.state.rectAreaLTC1,He.ltc_2.value=K.state.rectAreaLTC2,He.pointLights.value=K.state.point,He.pointLightShadows.value=K.state.pointShadow,He.hemisphereLights.value=K.state.hemi,He.directionalShadowMap.value=K.state.directionalShadowMap,He.directionalShadowMatrix.value=K.state.directionalShadowMatrix,He.spotShadowMap.value=K.state.spotShadowMap,He.spotLightMatrix.value=K.state.spotLightMatrix,He.spotLightMap.value=K.state.spotLightMap,He.pointShadowMap.value=K.state.pointShadowMap,He.pointShadowMatrix.value=K.state.pointShadowMatrix),te.currentProgram=Ye,te.uniformsList=null,Ye}function Wc(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=$r.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function Xc(A,$){let Q=xe.get(A);Q.outputColorSpace=$.outputColorSpace,Q.batching=$.batching,Q.batchingColor=$.batchingColor,Q.instancing=$.instancing,Q.instancingColor=$.instancingColor,Q.instancingMorph=$.instancingMorph,Q.skinning=$.skinning,Q.morphTargets=$.morphTargets,Q.morphNormals=$.morphNormals,Q.morphColors=$.morphColors,Q.morphTargetsCount=$.morphTargetsCount,Q.numClippingPlanes=$.numClippingPlanes,Q.numIntersection=$.numClipIntersection,Q.vertexAlphas=$.vertexAlphas,Q.vertexTangents=$.vertexTangents,Q.toneMapping=$.toneMapping}function Su(A,$,Q,te,K){$.isScene!==!0&&($=ge),Te.resetTextureUnits();let be=$.fog,Ue=te.isMeshStandardMaterial?$.environment:null,Oe=w===null?g.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Zi,Fe=(te.isMeshStandardMaterial?Ve:We).get(te.envMap||Ue),qe=te.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ye=!!Q.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),He=!!Q.morphAttributes.position,st=!!Q.morphAttributes.normal,ut=!!Q.morphAttributes.color,St=di;te.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(St=g.toneMapping);let xt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,pt=xt!==void 0?xt.length:0,Xe=xe.get(te),vt=d.state.lights;if(Be===!0&&(oe===!0||A!==y)){let Qt=A===y&&te.id===v;U.setState(te,A,Qt)}let lt=!1;te.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==vt.state.version||Xe.outputColorSpace!==Oe||K.isBatchedMesh&&Xe.batching===!1||!K.isBatchedMesh&&Xe.batching===!0||K.isBatchedMesh&&Xe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Xe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Xe.instancing===!1||!K.isInstancedMesh&&Xe.instancing===!0||K.isSkinnedMesh&&Xe.skinning===!1||!K.isSkinnedMesh&&Xe.skinning===!0||K.isInstancedMesh&&Xe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Xe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Xe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Xe.instancingMorph===!1&&K.morphTexture!==null||Xe.envMap!==Fe||te.fog===!0&&Xe.fog!==be||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==U.numPlanes||Xe.numIntersection!==U.numIntersection)||Xe.vertexAlphas!==qe||Xe.vertexTangents!==Ye||Xe.morphTargets!==He||Xe.morphNormals!==st||Xe.morphColors!==ut||Xe.toneMapping!==St||Xe.morphTargetsCount!==pt)&&(lt=!0):(lt=!0,Xe.__version=te.version);let pn=Xe.currentProgram;lt===!0&&(pn=Is(te,$,K));let pr=!1,mn=!1,f0=!1,yt=pn.getUniforms(),Sn=Xe.uniforms;if(he.useProgram(pn.program)&&(pr=!0,mn=!0,f0=!0),te.id!==v&&(v=te.id,mn=!0),pr||y!==A){he.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),yt.setValue(L,"projectionMatrix",A.projectionMatrix),yt.setValue(L,"viewMatrix",A.matrixWorldInverse);let sn=yt.map.cameraPosition;sn!==void 0&&sn.setValue(L,Ce.setFromMatrixPosition(A.matrixWorld)),re.logarithmicDepthBuffer&&yt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&yt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,mn=!0,f0=!0)}if(K.isSkinnedMesh){yt.setOptional(L,K,"bindMatrix"),yt.setOptional(L,K,"bindMatrixInverse");let Qt=K.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),yt.setValue(L,"boneTexture",Qt.boneTexture,Te))}K.isBatchedMesh&&(yt.setOptional(L,K,"batchingTexture"),yt.setValue(L,"batchingTexture",K._matricesTexture,Te),yt.setOptional(L,K,"batchingIdTexture"),yt.setValue(L,"batchingIdTexture",K._indirectTexture,Te),yt.setOptional(L,K,"batchingColorTexture"),K._colorsTexture!==null&&yt.setValue(L,"batchingColorTexture",K._colorsTexture,Te));let Tn=Q.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&ae.update(K,Q,pn),(mn||Xe.receiveShadow!==K.receiveShadow)&&(Xe.receiveShadow=K.receiveShadow,yt.setValue(L,"receiveShadow",K.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Sn.envMap.value=Fe,Sn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&$.environment!==null&&(Sn.envMapIntensity.value=$.environmentIntensity),mn&&(yt.setValue(L,"toneMappingExposure",g.toneMappingExposure),Xe.needsLights&&Tu(Sn,f0),be&&te.fog===!0&&B.refreshFogUniforms(Sn,be),B.refreshMaterialUniforms(Sn,te,W,V,d.state.transmissionRenderTarget[A.id]),$r.upload(L,Wc(Xe),Sn,Te)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&($r.upload(L,Wc(Xe),Sn,Te),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&yt.setValue(L,"center",K.center),yt.setValue(L,"modelViewMatrix",K.modelViewMatrix),yt.setValue(L,"normalMatrix",K.normalMatrix),yt.setValue(L,"modelMatrix",K.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Qt=te.uniformsGroups;for(let sn=0,Wo=Qt.length;sn<Wo;sn++){let zi=Qt[sn];ke.update(zi,pn),ke.bind(zi,pn)}}return pn}function Tu(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function wu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,$,Q){let te=xe.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),xe.get(A.texture).__webglTexture=$,xe.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:Q,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){let Q=xe.get(A);Q.__webglFramebuffer=$,Q.__useDefaultFramebuffer=$===void 0};let Eu=L.createFramebuffer();this.setRenderTarget=function(A,$=0,Q=0){w=A,E=$,R=Q;let te=!0,K=null,be=!1,Ue=!1;if(A){let Fe=xe.get(A);if(Fe.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(L.FRAMEBUFFER,null),te=!1;else if(Fe.__webglFramebuffer===void 0)Te.setupRenderTarget(A);else if(Fe.__hasExternalTextures)Te.rebindTextures(A,xe.get(A.texture).__webglTexture,xe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(Fe.__boundDepthTexture!==He){if(He!==null&&xe.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(A)}}let qe=A.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ue=!0);let Ye=xe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[$])?K=Ye[$][Q]:K=Ye[$],be=!0):A.samples>0&&Te.useMultisampledRTT(A)===!1?K=xe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?K=Ye[Q]:K=Ye,C.copy(A.viewport),D.copy(A.scissor),k=A.scissorTest}else C.copy(pe).multiplyScalar(W).floor(),D.copy(_e).multiplyScalar(W).floor(),k=de;if(Q!==0&&(K=Eu),he.bindFramebuffer(L.FRAMEBUFFER,K)&&te&&he.drawBuffers(A,K),he.viewport(C),he.scissor(D),he.setScissorTest(k),be){let Fe=xe.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+$,Fe.__webglTexture,Q)}else if(Ue){let Fe=$;for(let qe=0;qe<A.textures.length;qe++){let Ye=xe.get(A.textures[qe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+qe,Ye.__webglTexture,Q,Fe)}}else if(A!==null&&Q!==0){let Fe=xe.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,Q)}v=-1},this.readRenderTargetPixels=function(A,$,Q,te,K,be,Ue,Oe=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Fe=Fe[Ue]),Fe){he.bindFramebuffer(L.FRAMEBUFFER,Fe);try{let qe=A.textures[Oe],Ye=qe.format,He=qe.type;if(!re.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-te&&Q>=0&&Q<=A.height-K&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Oe),L.readPixels($,Q,te,K,we.convert(Ye),we.convert(He),be))}finally{let qe=w!==null?xe.get(w).__webglFramebuffer:null;he.bindFramebuffer(L.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,$,Q,te,K,be,Ue,Oe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Fe=Fe[Ue]),Fe)if($>=0&&$<=A.width-te&&Q>=0&&Q<=A.height-K){he.bindFramebuffer(L.FRAMEBUFFER,Fe);let qe=A.textures[Oe],Ye=qe.format,He=qe.type;if(!re.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.bufferData(L.PIXEL_PACK_BUFFER,be.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Oe),L.readPixels($,Q,te,K,we.convert(Ye),we.convert(He),0);let ut=w!==null?xe.get(w).__webglFramebuffer:null;he.bindFramebuffer(L.FRAMEBUFFER,ut);let St=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await rh(L,St,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,be),L.deleteBuffer(st),L.deleteSync(St),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,$=null,Q=0){let te=Math.pow(2,-Q),K=Math.floor(A.image.width*te),be=Math.floor(A.image.height*te),Ue=$!==null?$.x:0,Oe=$!==null?$.y:0;Te.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,Q,0,0,Ue,Oe,K,be),he.unbindTexture()};let Au=L.createFramebuffer(),Cu=L.createFramebuffer();this.copyTextureToTexture=function(A,$,Q=null,te=null,K=0,be=null){be===null&&(K!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=K,K=0):be=0);let Ue,Oe,Fe,qe,Ye,He,st,ut,St,xt=A.isCompressedTexture?A.mipmaps[be]:A.image;if(Q!==null)Ue=Q.max.x-Q.min.x,Oe=Q.max.y-Q.min.y,Fe=Q.isBox3?Q.max.z-Q.min.z:1,qe=Q.min.x,Ye=Q.min.y,He=Q.isBox3?Q.min.z:0;else{let Tn=Math.pow(2,-K);Ue=Math.floor(xt.width*Tn),Oe=Math.floor(xt.height*Tn),A.isDataArrayTexture?Fe=xt.depth:A.isData3DTexture?Fe=Math.floor(xt.depth*Tn):Fe=1,qe=0,Ye=0,He=0}te!==null?(st=te.x,ut=te.y,St=te.z):(st=0,ut=0,St=0);let pt=we.convert($.format),Xe=we.convert($.type),vt;$.isData3DTexture?(Te.setTexture3D($,0),vt=L.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Te.setTexture2DArray($,0),vt=L.TEXTURE_2D_ARRAY):(Te.setTexture2D($,0),vt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let lt=L.getParameter(L.UNPACK_ROW_LENGTH),pn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),pr=L.getParameter(L.UNPACK_SKIP_PIXELS),mn=L.getParameter(L.UNPACK_SKIP_ROWS),f0=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,xt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ye),L.pixelStorei(L.UNPACK_SKIP_IMAGES,He);let yt=A.isDataArrayTexture||A.isData3DTexture,Sn=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let Tn=xe.get(A),Qt=xe.get($),sn=xe.get(Tn.__renderTarget),Wo=xe.get(Qt.__renderTarget);he.bindFramebuffer(L.READ_FRAMEBUFFER,sn.__webglFramebuffer),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,Wo.__webglFramebuffer);for(let zi=0;zi<Fe;zi++)yt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(A).__webglTexture,K,He+zi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get($).__webglTexture,be,St+zi)),L.blitFramebuffer(qe,Ye,Ue,Oe,st,ut,Ue,Oe,L.DEPTH_BUFFER_BIT,L.NEAREST);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||xe.has(A)){let Tn=xe.get(A),Qt=xe.get($);he.bindFramebuffer(L.READ_FRAMEBUFFER,Au),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,Cu);for(let sn=0;sn<Fe;sn++)yt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tn.__webglTexture,K,He+sn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Tn.__webglTexture,K),Sn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qt.__webglTexture,be,St+sn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qt.__webglTexture,be),K!==0?L.blitFramebuffer(qe,Ye,Ue,Oe,st,ut,Ue,Oe,L.COLOR_BUFFER_BIT,L.NEAREST):Sn?L.copyTexSubImage3D(vt,be,st,ut,St+sn,qe,Ye,Ue,Oe):L.copyTexSubImage2D(vt,be,st,ut,qe,Ye,Ue,Oe);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Sn?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(vt,be,st,ut,St,Ue,Oe,Fe,pt,Xe,xt.data):$.isCompressedArrayTexture?L.compressedTexSubImage3D(vt,be,st,ut,St,Ue,Oe,Fe,pt,xt.data):L.texSubImage3D(vt,be,st,ut,St,Ue,Oe,Fe,pt,Xe,xt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,be,st,ut,Ue,Oe,pt,Xe,xt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,be,st,ut,xt.width,xt.height,pt,xt.data):L.texSubImage2D(L.TEXTURE_2D,be,st,ut,Ue,Oe,pt,Xe,xt);L.pixelStorei(L.UNPACK_ROW_LENGTH,lt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,pr),L.pixelStorei(L.UNPACK_SKIP_ROWS,mn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,f0),be===0&&$.generateMipmaps&&L.generateMipmap(vt),he.unbindTexture()},this.initRenderTarget=function(A){xe.get(A).__webglFramebuffer===void 0&&Te.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Te.setTextureCube(A,0):A.isData3DTexture?Te.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Te.setTexture2DArray(A,0):Te.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){E=0,R=0,w=null,he.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var ls=new O;function Rn(n,e,t,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;ls.copy(e),ls[i]=0,ls.normalize();let l=.5*a/(a+o),h=1-ls.angleTo(n)/c;return Math.sign(ls[t])===1?h*l:o/(a+o)+l+l*(1-h)}var jr=class n extends bt{constructor(e=1,t=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new O,l=new O,h=new O(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,_=new O,m=.5/a;for(let d=0,M=0;d<u.length;d+=3,M+=2)switch(c.fromArray(u,d),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[d+0]=h.x*Math.sign(c.x)+l.x*s,u[d+1]=h.y*Math.sign(c.y)+l.y*s,u[d+2]=h.z*Math.sign(c.z)+l.z*s,p[d+0]=l.x,p[d+1]=l.y,p[d+2]=l.z,Math.floor(d/x)){case 0:_.set(1,0,0),f[M+0]=Rn(_,l,"z","y",s,i),f[M+1]=1-Rn(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),f[M+0]=1-Rn(_,l,"z","y",s,i),f[M+1]=1-Rn(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),f[M+0]=1-Rn(_,l,"x","z",s,e),f[M+1]=Rn(_,l,"z","x",s,i);break;case 3:_.set(0,-1,0),f[M+0]=1-Rn(_,l,"x","z",s,e),f[M+1]=1-Rn(_,l,"z","x",s,i);break;case 4:_.set(0,0,1),f[M+0]=1-Rn(_,l,"x","y",s,e),f[M+1]=1-Rn(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),f[M+0]=Rn(_,l,"x","y",s,e),f[M+1]=1-Rn(_,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var mm=n=>Math.max(0,Math.min(1,n)),pi=n=>{let e=mm(n);return e*e*(3-2*e)},jn={5:{name:"Brophy \xB7 Front Lawn",label:"Campus grass",width:2.45,count:26,extent:1,stand:[-13,1.7,3],bounds:[-70,20,-52,71],sky:2,path:[[-46,2],[-28,2],[-19,-4],[-20,-27],[-28,-42],[-50,-42],[-62,-33],[-55,-18],[-34,-17],[-32,-7],[-54,-6],[-63,4],[-63,27],[-49,39],[-28,35],[-22,24],[-31,15],[-53,20],[-58,9]]},6:{name:"Brophy \xB7 Chapel Garden",label:"Arcade sprint",width:1.15,count:20,extent:1,stand:[3.6,1.7,-3],bounds:[-70,20,-52,71],sky:2,path:[[-8,0],[0,0],[5,0],[7,-7],[6,-15],[12,-19],[17,-15],[17,-5],[15,3],[17,15],[12,19],[6,16],[6,10],[3,8.8],[0,8.8],[-5,8.8],[-10,6]]},7:{name:"Saguaro Ridge",label:"Hill climb",width:4.15,count:42,extent:1.75,stand:[-18,2,46],bounds:[-120,120,-107,107],sky:2,path:[[-30,57],[17,65],[66,66],[96,42],[84,15],[52,10],[15,23],[-3,7],[18,-9],[73,-26],[86,-62],[48,-83],[7,-80],[-32,-58],[-69,-68],[-98,-42],[-71,-21],[-38,-16],[-43,8],[-90,30],[-86,65],[-57,72]]},8:{name:"Night Shift",label:"Indoor parking",width:1.9,count:28,extent:1,stand:[-14,1.85,6],bounds:[-39,39,-23,23],sky:1,path:[[-25,16],[-6,16],[12,16],[27,16],[34,8],[33,-11],[24,-17],[5,-17],[-18,-17],[-31,-16],[-34,-6],[-25,0],[-13,-4],[-7,1],[-13,7],[-29,6],[-35,11]]}};function Rt(n,e,t,i=1){if(n===5||n===6){if(e>2.8){let s=Math.min(e-3,18-e,20-Math.abs(t),Math.abs(t)-1.28,Math.abs(e-11.5)-1.16,Math.hypot(e-11.5,t-2)-5.25,e<9?Math.abs(t-8.8)-1.2:10);return pi(s/.65)*(-.065+.023*Math.cos(e*1.5)*Math.sin(t*.8))}return pi((-e-13)/4)*pi((e+71)/5)*pi((52-Math.abs(t))/6)*(-.39+.105*Math.cos(e*.21+t*.09)+.055*Math.cos(t*.34)-.14*Math.exp(-(((e+40)/7)**2)))*(.055+.945*pi((Math.abs(t-2)-1.1)/3.3))}return n===7?8+6*Math.sin(.033*e+.018*t)+4.8*Math.cos(.055*t-.012*e)+2.2*Math.cos(.082*e-.064*t)+.56*Math.sin(.17*e+.11*t)+.15*Math.cos(.52*t+.18*e):n===8?3.85*pi((e+5)/22):n===4||n==null?0:(e/=i,t/=i,i*pi((Math.abs(t)-5)/16)*pi((65-Math.abs(e))/14)*pi((65-Math.abs(t))/14)*(.76*Math.sin(.115*e+n)+.43*Math.cos(.15*t+.04*e)+.65))}function pc(n,e){return e>49||n>-13&&n<-4||n<-70||e<-51?2:n<-13?Math.abs(e-2)<1.24||Math.abs(n+15)<1.5||Math.abs(e)>47?1:0:n<3||n>18||Math.abs(e)>20||Math.abs(e)<1.28||Math.abs(e-8.8)<1.2&&n<9||Math.abs(n-11.5)<1.16||Math.hypot(n-11.5,e-2)<5.25?1:0}function zh(n,e,t){return n.layout===8?2:n.layout===7?n.off?3:4:pc(e,t)}function mc(n){let e=[],t=(r,s,a,o)=>e.push({x:r,z:s,a:a/2,b:o/2}),i=(r,s,a)=>e.push({x:r,z:s,r:a});if(n===5||n===6){for(let r=-5;r<=6;r++)for(let s of[-1,1])t(s*1.48,(r-.5)*4.4,.62,.66);i(11.5,2,2.22);for(let r of[-1,1]){t(28,r*35,57,21.6);for(let s of[4,18.8])for(let a of[5.4,20.65])i(s,r*a,.5)}for(let r of[-2,6])for(let s=0;s<6;s++)i(-66+s*7.25,r,.31);for(let r of[-39,-26,-12,14,28,40])i(-15,r,.68);for(let r of[-64,-57,-50,-43,-36,-29,-22])i(r,45,.33);for(let r of[-58,-39,-20])t(r,64,.42,.42);for(let r of[-1,1])for(let s of[-11,12])t(11.5+r*7.86,s,.64,2.6);t(28,0,16,49)}if(n===8){for(let r of[-38,-23,-12,0,12,23,38])for(let s of[-10,10])r===-34&&s===10||t(r,s,.68,.68);for(let r of[-29,-21,-15,20,27])t(r,-21,1.92,4.1);for(let r of[22,28,-18,-24])t(r,21,2,4.15)}return e}function cs(n,e,t,i){let r=!1,s=e.spec.track*.54;for(let a of e.objects||[]){if(Math.abs(n.x-a.x)>(a.r||a.a)+s||Math.abs(n.z-a.z)>(a.r||a.b)+s)continue;let o=n.x-a.x,c=n.z-a.z;if(a.r){let l=Math.hypot(o,c);if(l>=a.r+s)continue;n.x=a.x+o/Math.max(1e-4,l)*(a.r+s),n.z=a.z+c/Math.max(1e-4,l)*(a.r+s)}else{let l=a.a+s-Math.abs(o),h=a.b+s-Math.abs(c);if(l<=0||h<=0)continue;l<h?n.x=a.x+Math.sign(t-a.x||1)*(a.a+s):n.z=a.z+Math.sign(i-a.z||1)*(a.b+s)}r=!0}return r}var Qr=[[-6.9,4.5],[-4.7,4.5],[-2.5,4.5],[0,4.5],[2.6,4.5],[5.2,4.5],[7.5,4.5],[9,3],[7.5,1.5],[5,1.5],[2.5,1.5],[0,1.5],[-2.5,1.5],[-5,1.5],[-6.7,0],[-5,-1.5],[-2.5,-1.5],[0,-1.5],[2.5,-1.5],[5,-1.5],[7.5,-1.5],[9,-3],[7.5,-4.5],[5,-4.5],[2.5,-4.5],[0,-4.5],[-2.5,-4.5],[-5,-4.5],[-7.8,-4.5],[-9.5,-3],[-9.5,0],[-9.5,3],[-8.4,4.4]],hs=n=>Math.max(0,Math.min(1,n));function In(n,e){return Math.abs(e-4.5)<.59&&Math.abs(n)<5.7?Math.min(.54,(5.7-Math.abs(n))*.32)+.007*Math.cos(36*n):Math.abs(e-1.5)<.79&&Math.abs(n)<4.8?.085*(1+Math.cos(Math.PI*n/.41))*.5*hs((4.8-Math.abs(n))*3):Math.abs(e+1.5)<.91&&Math.abs(n)<5.3?(.37+.34*(e+1.5)*Math.sin(n*1.42))*hs((5.3-Math.abs(n))*.9)*hs((.91-Math.abs(e+1.5))*4):Math.abs(e+4.5)<1.06&&Math.abs(n)<5.8?(.12+.095*Math.cos(n*2.4)+.04*Math.sin(3*n+5*e))*hs((5.8-Math.abs(n))*2)*hs((1.06-Math.abs(e+4.5))*4):0}function gm(n,e){let t=475+e*31,i=()=>(t=t*16807%2147483647)/2147483647,r=[];for(let s=0;s<(n?28:62);s++)for(let a=-2;a<=2;a++){let o=(s-(n?13.5:30.5))*(n?.365:.63)+i()*.12,c=(n?-4.5:0)+a*(n?.36:.52)+(i()-.5)*.2;if(!a&&s%3===0)continue;let l=(.115+.118*i())*(n?.85:1),h=l*(.24+i()*(a===0?.14:.61));r.push({x:o,z:c,r:l,h,t:i()*6.28})}return r}function xm(n,e,t){let i=(e-n.x)/n.r,r=(t-n.z)/n.r;return n.y+n.h*(1-Math.max(0,(Math.max(Math.abs(i),Math.abs(r)*1.16,(Math.abs(i)+Math.abs(r)*1.16)*.715)-.24)/.76))}function kh(n,e,t){let i=gm(n,e),r=new Map;for(let a of i){a.y=t(a.x,a.z);for(let o=Math.floor(a.x-a.r);o<=Math.floor(a.x+a.r);o++)for(let c=Math.floor(a.z-a.r);c<=Math.floor(a.z+a.r);c++){let l=o*100+c;r.has(l)||r.set(l,[]),r.get(l).push(a)}}function s(a,o,c){let l=r.get(Math.floor(a)*100+Math.floor(o));if(!l)return c;for(let h of l)Math.abs(a-h.x)<h.r&&Math.abs(o-h.z)<h.r&&(c=Math.max(c,xm(h,a,o)));return c}return{items:i,surface:s}}var gc=["1/16","1/10","1/8"],xc=[2,3,4,6],_c=["Rift","Vela","Canyon","Vector"];function us(n,e,t){let i=n===3,r=n===2,s=[.51,.82,1.08][e],a=xc[t],o=[3,2.4,3.7,2.8][n]*s**2.55*(.91+.03*a),c=[11,14,1.85,9][n]*[1,1.34,1.68,2.14][t]*(.72+.32*s),l=[13,12,9,7][n]*[1,1.42,1.86,2.48][t]*s**2.25*[3,2.4,3.7,2.8][n];return{k:n,size:e,pack:t,boat:i,crawl:r,scale:s,cells:a,mass:o,top:c,drive:l/o,cg:[.126,.077,.163,.08][n]*s,wb:.394*s,track:[.302,.332,.285,.3][n]*s}}function ar(n,e,t){let i=Math.atan2(e,n);return Math.hypot(n,e*1.08)-(80+5*Math.sin(3*i+t)+3*Math.cos(7*i-2*t)+1.6*Math.sin(12*i))}function ds(n,e,t){let i=Math.abs(e),r=Math.max(0,Math.min(1,(3-i)*.48,(21-Math.abs(n))*.6));if(!r)return 0;let s=n+18;return r=r*r*(3-2*r),r*(.13+.11*Math.sin(s*2.3)+.033*Math.sin(s*6+e*3)+.014*Math.cos(s*9-e*5)+.6*Math.exp(-((n+11)**2)/3)+1.5*Math.exp(-((n+4)**2)/5)+(.6+.35*Math.sin(e*1.5+t))*Math.exp(-((n-3)**2)/9)+1.8*Math.exp(-(((n-12)/2.65)**2))+.022*Math.sin(e*10+n))}function _m(n,e,t){let i=0;for(let r of n.jumps){let s=e-r.x,a=t-r.z;if(Math.abs(s)>6||Math.abs(a)>6)continue;let o=s*Math.cos(r.angle)-a*Math.sin(r.angle),c=a*Math.cos(r.angle)+s*Math.sin(r.angle);Math.abs(c)<r.width&&Math.abs(o)<r.len&&(i=Math.max(i,r.h*(1-Math.abs(o)/r.len)))}return i}function Ui(n,e,t,i){let r=n.extent||1;if(n.site)return Rt(n.layout,e,t);let s=n.indoor?In(e,t):n.boat?Math.max(0,ar(e/r,t/r,n.layout)*r*.22):ds(e/r,t/r,n.layout);return n.stones&&(s=n.stones.surface(e,t,s)),(i?s:Math.max(s,_m(n,e,t)))+(!n.boat&&n.relief?Rt(n.layout,e,t,r):0)}var mi=O,vm=new mi(0,1,0),e0=(n,e,t)=>Math.min(t,Math.max(e,n));function Vh(n){let e=new ct,t=new ct,i=new ct,r=new ct;e.add(t),t.add(i,r),n.add(e),e.visible=!1;let s=V=>new Tt({color:V,roughness:.87}),a=s(9836334),o=s(5837098),c=s(15985627),l=s(11298887),h=s(1448739),u=s(2306630),p=s(1382434),f=s(2562327),x=s(6780290);function _(V,W,se,fe,pe,_e){let de=new et(W,se);return V.add(de),de.position.set(fe,pe,_e),de.castShadow=!0,de.receiveShadow=!0,de}function m(V,W,se,fe,pe,_e,de,Ae,Be=.012){return _(V,new jr(_e,de,Ae,2,Be),W,se,fe,pe)}function d(V,W,se,fe,pe,_e,de,Ae){let Be=_(V,new Jn(1,18,13),W,se,fe,pe);return Be.scale.set(_e,de,Ae),Be}function M(V,W,se,fe,pe,_e){let de=new mi(...se),Ae=new mi(...fe),Be=_(V,new zt(_e,pe,1,14),W,0,0,0);return S(Be,de,Ae),Be}function S(V,W,se){let fe=se.clone().sub(W);V.position.lerpVectors(W,se,.5),V.scale.y=fe.length(),V.quaternion.setFromUnitVectors(vm,fe.normalize())}let g=[[.859,.18,.129],[.88,.185,.13],[.94,.178,.125],[1.04,.165,.12],[1.26,.193,.132],[1.385,.216,.12],[1.42,.187,.108],[1.457,.094,.078]],T=[],E=[];for(let[V,[W,se,fe]]of g.entries())for(let pe=0;pe<32;pe++){let _e=pe*Math.PI/16;if(T.push(se*Math.sin(_e),W,fe*Math.cos(_e)),V){let de=V*32+pe,Ae=V*32+(pe+1)%32;E.push(de-32,Ae-32,de,de,Ae-32,Ae)}}let R=new gt;R.setAttribute("position",new Qe(T,3)),R.setIndex(E),R.computeVertexNormals(),_(t,R,a,0,0,0),m(t,u,0,.865,0,.345,.166,.24,.071),M(t,l,[0,1.405,0],[0,1.546,-.017],.07,.061),M(t,o,[0,1.431,0],[0,1.465,0],.104,.087),M(t,c,[0,1.46,0],[0,1.468,0],.09,.087);let w=document.createElement("canvas");w.width=512,w.height=512;let v=w.getContext("2d");v.textAlign="center",v.fillStyle="#fff6e7",v.font="900 92px Arial",v.fillText("BROPHY",256,108,490),v.font="italic 900 232px Arial",v.fillText("RC",243,322,440),v.font="700 64px Arial",v.fillText("C L U B",256,419),v.fillStyle="#ffb277",v.fillRect(45,449,422,9);let y=new Zn(w);y.colorSpace=wt,y.anisotropy=8;let C=new Dt(.281,.285,20,8),D=C.attributes.position;for(let V=0;V<D.count;V++){let W=D.getX(V),se=D.getY(V);D.setZ(V,.136*Math.sqrt(1-(W/(.194+se*.12))**2))}let k=_(t,C,new Et({map:y,transparent:!0,depthWrite:!1}),0,1.245,.004);k.castShadow=!1,i.position.set(0,1.61,-.022),d(i,l,0,-.016,-.016,.107,.135,.113),d(i,f,0,.026,.02,.117,.123,.117),d(i,f,0,-.035,.063,.095,.084,.068);for(let V of[-1,1])d(i,l,.105*V,-.015,-.008,.019,.033,.019),d(i,h,.045*V,-.012,-.12,.054,.028,.015);d(i,a,0,.075,0,.127,.092,.14),d(i,o,0,.039,0,.13,.024,.142),d(i,a,0,.049,-.136,.127,.014,.109),d(i,c,0,.166,0,.013,.009,.013),m(i,c,0,.066,.137,.078,.013,.009,.004);for(let V of[-1,1]){let W=[V*.21,1.357,0],se=[V*.256,1.099,-.112],fe=[V*.095,1.175,-.343];d(t,a,...W,.083,.082,.086),M(t,l,W,se,.066,.055),M(t,a,W,[V*.241,1.183,-.078],.084,.079),M(t,c,[V*.241,1.19,-.074],[V*.243,1.178,-.08],.08,.081),d(t,l,...se,.055,.053,.055),M(t,l,se,fe,.056,.035),d(t,l,...fe,.051,.054,.062),M(t,h,[V*.071,1.45,-.071],[V*.04,1.227,-.36],.009,.009)}r.position.set(0,1.19,-.37),r.rotation.x=-.18,m(r,h,0,.038,0,.13,.097,.093),m(r,h,0,-.046,0,.061,.116,.059),m(r,x,0,.093,0,.102,.014,.071),m(r,h,0,.107,0,.05,.015,.041),M(r,h,[-.044,.06,-.01],[-.059,.218,-.044],.008,.005);let q=_(r,new Ai(.044,.012,8,26),h,.074,.033,0);q.rotation.y=Math.PI/2;for(let V=0;V<3;V++)M(q,x,[0,0,0],[.042*Math.cos(V*2.094),.042*Math.sin(V*2.094),0],.004,.004);let F=[-1,1].map(V=>{let W=M(e,u,[0,0,0],[0,1,0],.093,.067),se=M(e,u,[0,0,0],[0,1,0],.067,.055),fe=d(e,u,0,0,0,.068,.071,.071),pe=new ct;return e.add(pe),m(pe,p,0,.068,-.042,.126,.108,.262,.045),m(pe,c,0,.022,-.049,.134,.042,.268,.019),m(pe,a,V*.062,.071,-.024,.012,.016,.145,.005).rotation.x=-.25,m(pe,c,0,.106,-.085,.09,.016,.05),{d:V,thigh:W,shin:se,knee:fe,foot:pe}});function H(V,W,se,fe,pe){e.position.copy(V.feet),e.rotation.y=Math.atan2(-W.x,-W.z);let _e=(.015*Math.cos(V.phase*2)-.018)*V.amount;t.position.y=_e,t.rotation.y=.045*Math.sin(V.phase)*V.amount,i.rotation.x=e0(pe,-.49,.34),q.rotation.z=-se*1.15,r.rotation.z=.035*fe;for(let{d:de,thigh:Ae,shin:Be,knee:oe,foot:ce}of F){let Ce=V.phase+(de===1?0:Math.PI),Re=Math.cos(Ce)*V.amount,ge=Math.max(0,Math.sin(Ce))*V.amount,Ne=new mi(.093*de,.873+_e,0),ze=new mi(.122*de+Re*.18*V.right,.093+ge*.124,de*.056-Re*.278*V.forward),L=Ne.clone().lerp(ze,.51),ne=ze.clone().sub(Ne),ee=ne.length();ne.normalize();let re=new mi(0,0,-1);re.addScaledVector(ne,-re.dot(ne)).normalize(),L.addScaledVector(re,Math.sqrt(Math.max(0,.411**2-ee**2*.25))),S(Ae,Ne,L),S(Be,L,ze),oe.position.copy(L),ce.position.copy(ze),ce.position.y-=.093,ce.rotation.set(.22*ge,-de*.09,0)}}return{root:e,pose:H}}function vc(n,e,t,i){return n.boat?.22:Ui(n,e,t,i)}function Ro(n,e,t,i=!1){let r=new mi,s=n.gates[0].p;if(n.boat)r.set(s.x,.22,s.z+4.1);else{let a=n.indoor?2.1:n.layout===6?2.75:4.25;for(let o=0;o<16;o++){let c=e.yaw+Math.PI*(o*.125-.125),l=e.x+a*Math.sin(c),h=e.z+a*Math.cos(c),u={x:l,z:h};if(!(!Gh(n,u,e)||cs(u,n,.01+l,h))){r.set(l,vc(n,l,h,t),h);break}}}return{feet:r,phase:0,amount:0,forward:0,right:0,heading:null,walking:!1,follow:i}}function Gh(n,e,t){let i=n.extent||1;if(n.boat)return Math.abs(e.x-n.gates[0].p.x)<4.65&&Math.abs(e.z-n.gates[0].p.z-4.1)<.91;let[r,s,a,o]=n.site?.bounds||(n.indoor?[-12,12,-6.8,6.8]:[-71*i,71*i,-69*i,69*i]);return e.x>r+.4&&e.x<s-.4&&e.z>a+.4&&e.z<o-.4&&Math.hypot(e.x-t.x,e.z-t.z)>.63}function Hh(n,e,t,i,r,s,a){let o=Math.max(1,Math.hypot(i,r));i/=o,r/=o;let c=!!(i||r);c&&!n.walking&&(n.heading=Math.atan2(t.x-n.feet.x,t.z-n.feet.z)),n.walking=c;let l=n.feet.x,h=n.feet.z,u=Math.sin(n.heading),p=Math.cos(n.heading),f=u*i-p*r,x=p*i+u*r,_=Math.min(s,.16)*2.42,m=Math.ceil(_/.055);if(c)for(let M=0;M<m;M++){let S={x:n.feet.x+f*_/m,z:n.feet.z+x*_/m};if(cs(S,e,n.feet.x,n.feet.z),!Gh(e,S,t))break;let g=vc(e,S.x,S.z,a);if(Math.abs(g-n.feet.y)>.2)break;n.feet.set(S.x,g,S.z)}let d=Math.hypot(l-n.feet.x,h-n.feet.z);n.phase+=d*4.85,n.amount+=(+(d>1e-5)-n.amount)*(1-Math.exp(-s*15)),c&&(n.forward=i,n.right=r)}function Wh(n,e,t,i,r,s,a,o,c,l){let h=new mi(i.x-n.feet.x,0,i.z-n.feet.z),u=h.length();u<.01?h.set(0,0,-1):h.normalize();let p=new mi(-h.z,0,h.x),f=c.cam===4;e.root.visible=f,e.pose(n,h,l[0],l[1],Math.atan2(i.height-n.feet.y-1.6,u));let x=c.fixedStand?1:e0(10/Math.max(u,1),.04,1),_=e0((f?52:c.fov)*x/a,1.2,100),m=Math.tan(_*Math.PI/360)*o;if(f){let d=2.68,M=e0(2.05*Math.min(1,o/1.68),.97,2.05);r.copy(n.feet).addScaledVector(h,-d).addScaledVector(p,M),r.y+=1.68+.014*n.amount*Math.cos(n.phase*2),t.boat||(r.y=Math.max(r.y,vc(t,r.x,r.z,c.timed)+.51));let S=r.distanceTo(s);s.addScaledVector(p,-S*m*.065),s.y+=t.spec.scale*.11+(Math.min(.19,u*.065)-e0(r.y-n.feet.y-1.68,0,1.8)*1.45)*Math.min(1,_/35),u<6&&a<=1.1&&(s.y=Math.min(s.y,n.feet.y+.24+Math.max(0,r.y-n.feet.y-1.68)*.12));for(let g of t.objects||[]){let T=r.x-n.feet.x,E=r.z-n.feet.z,R=e0(((g.x-n.feet.x)*T+(g.z-n.feet.z)*E)/(T*T+E*E+.001),0,1);if(R>0&&Math.hypot(n.feet.x+T*R-g.x,n.feet.z+E*R-g.z)<(g.r||Math.min(g.a,g.b))+.18){r.copy(n.feet).addScaledVector(p,.29),r.y+=1.68,e.root.visible=!1,s.set(i.x,i.height+.1*t.spec.scale,i.z);break}}}else r.copy(n.feet),r.y+=1.625+n.amount*.013*Math.cos(n.phase*2),s.y+=.11*t.spec.scale;return _}function Xh(n,e){let t=new ct;n.add(t);let i=new bt(.235,.14,2.4),r=new Tt({color:9921346}),s=new Tt({color:2567733});for(let a=0;a<40;a++){let o=new et(i,a%10===0?s:r);o.position.set((a-19.5)*.246,.15,0),o.receiveShadow=!0,t.add(o)}return t.position.set(e.x,0,e.z+4.1),t}var yc={5:[["Front lawn",[-87,23,20],[3,8,-3]],["Palm walk",[-60,1.5,2],[-1,5,0]],["Chapel arcade",[-16,2.4,-3],[12,8,-6]],["Garden fountain",[6.6,1.38,7.7],[14,3,-6]],["South parking",[-44,8,69],[-15,3,19]]],6:[["Chapel garden",[5,4,21],[13,4,-4]],["Belfry",[3,2.5,16],[23,18,-18]],["Fountain",[16,1.48,7],[4,2,-5]],["Arcade",[0,1.42,19],[0,2.44,-14]],["Front lawn",[7,3.7,0],[-58,1.8,2]]],7:[["Ridge panorama",[-121,73,123],[7,8,-2]],["Long climb",[-2,8,32],[50,1,14]],["North switchback",[87,16,-77],[25,0,-70]]],8:[["Lower bays",[-35,2.4,14],[-9,1.2,15]],["Up ramp",[-6,1.7,16],[24,1.1,16]],["Top deck",[30,1.65,-14],[10,1.1,-16]]]};function qh(n,e,t,i,r){let[,s,a]=yc[n][e];return t.set(...s),i.set(...a),n>=7&&(t.y+=Rt(n,t.x,t.z),i.y+=Rt(n,i.x,i.z)),t.z+=Math.sin(r*.32)*.26,n===6&&e===1?63:n===5&&e===0?54:61}var ln=[],Mc=0;function Yh(){ln.length=0,Mc=0}function Zh(n,e){if(!n.started||n.t+1e-6<Mc)return;let{trace:t,splits:i,...r}=n;ln.push({...r,travel:n.travel.slice(),input:e.slice()}),ln.length>1201&&ln.shift(),Mc=n.t+1/40}var Hn=n=>document.getElementById(n),t0=document.createElement("section");t0.id="playback";t0.hidden=!0;document.body.append(t0);function Jh(n,e){let t=ln.at(-1).t-ln[0].t,i=Math.max(0,t-7),r=!0,s=.5;t0.hidden=!1,t0.innerHTML='<div class="row between"><div><small>Replay\u3000/\u3000Last '+t.toFixed(1)+' s</small><strong id="status"></strong></div><div class=row><button id="playPause">Pause</button><select aria-label="Playback speed" id="rate"><option value="0.25">0.25\xD7</option><option selected value="0.5">0.5\xD7</option><option value="1">1\xD7</option></select><button id="view">Camera</button><button id="return">Back\u3000Esc</button></div></div><div class="row between"><span id="data"></span><span><i>Throttle</i>\u3000<b>Steer</b>\u3000<em>Slip</em></span></div><canvas id="graph" width="1100" height="74"></canvas><input aria-label="Replay time" id="seek" type="range" min="0" step=".002" max="'+t+'">';let a=Hn("graph").getContext("2d");a.strokeStyle="#58717d",a.beginPath(),a.moveTo(0,37),a.lineTo(1100,37),a.stroke();for(let p=0;p<3;p++)a.strokeStyle=["#ff9358","#76e1ee","#e7e7a2"][p],a.lineWidth=2,a.beginPath(),ln.forEach((f,x)=>{let _=x*1100/(ln.length-1),m=37-34*(p===2?f.slip:f.input[1-p]);a.lineTo(_,m)}),a.stroke();function o(){i>=t?(i=0,r=!0):r=!r}function c(p){r=!1,i=Math.max(0,Math.min(t,p))}Hn("rate").onchange=p=>s=+p.target.value,Hn("seek").oninput=p=>c(+p.target.value),Hn("playPause").onclick=o,Hn("view").onclick=e;function l(){t0.hidden=!0,n()}Hn("return").onclick=l;function h(p){p.preventDefault(),p.code==="Escape"&&l(),p.code==="KeyC"&&e(),p.code==="Space"&&o(),p.code==="ArrowLeft"&&c(i-.025),p.code==="ArrowRight"&&c(i+.025)}function u(p){r&&(i=Math.min(t,i+p*s)),i===t&&(r=!1);let f=i/t*(ln.length-1),x=Math.floor(f),_=ln[x],m=ln[x+1]||_,d={..._};for(let S of["x","z","v","side","pitch","yaw","roll","height","steer","spin","t","compression","extraSpin"])d[S]=_[S]+(m[S]-_[S])*(f-x);Hn("seek").value=i,Hn("playPause").textContent=r?"Pause":i===t?"Replay":"Play",Hn("status").textContent=d.t.toFixed(2)+" s\u3000 "+Math.round(Math.hypot(d.v,d.side)*3.6)+" km/h\u3000 "+(_.crash||(_.air?"Airborne":_.gear==="Brake"?"Braking":_.stunt?"Wheelie":"")),Hn("data").textContent="Pitch "+Math.round(_.pitch*57.296)+"\xB0\u3000 Roll "+Math.round(_.roll*57.296)+"\xB0\u3000 THR "+Math.round(_.input[1]*100)+"%\u3000 STR "+Math.round(_.input[0]*100)+"%";let M=f/(ln.length-1)*100;return Hn("graph").style.background="linear-gradient(90deg, transparent "+Math.max(0,M-.15)+"%, #fff "+M+"%, transparent "+(M+.15)+"%)",d}return{key:h,update:u,exit:l}}var fs=[{name:"MT14R",brand:"Jyscend / JIUSI",label:"Brophy club \u2022 1/14 4WD",cells:3,mass:1.13,wb:.195,track:.183,radius:.045,cg:.058,front:.43,drive:22,top:24.95,color:"#ff4731",width:.229},{name:"Mini-B",brand:"Losi",label:"1/16 \u2022 2WD",cells:2,mass:.52,wb:.191,track:.15,radius:.03,cg:.038,front:.39,drive:15,top:15.8,color:"#117bff",width:.178,rwd:!0},{name:"SCX24",brand:"Axial Deadbolt",label:"1/24 \u2022 4WD",cells:2,mass:.16,wb:.1335,track:.079,radius:.027,cg:.042,front:.53,drive:9.5,top:1.21,color:"#c94427",width:.099}];function Io(n,e){let t=e?fs[n.k]:null;return{...n,front:[.387,.45,.54][n.k],radius:n.scale*(n.crawl?.09:.079),...t?{...t,scale:t.wb/.394,real:!0}:{}}}function ps(n,e,t,i){let r=e<-.075,s=Math.abs(e)<.04;return n.reverseWindow=Math.max(0,(n.reverseWindow||0)-i),e>.05&&(n.gear="D",n.reverseWindow=0),s&&n.gear==="D"&&(n.gear="N"),s&&n.pull&&(n.gear==="Brake"&&(n.reverseWindow=.82),n.gear="N",n.pull=!1),r&&!n.pull&&(n.gear=t||n.reverseWindow>0?"R":"Brake",n.reverseWindow=0,n.pull=!0),!r&&!s&&e>=0&&(n.pull=!1),r&&n.gear==="Brake"}var Po=[{id:"bj24",name:"Blackjack 24",brand:"Pro Boat",shape:"cat",length:609,beam:222.2,drive:12.8,top:16.5,cells:3,color:"#ff5727",turn:.9,bank:.145},{id:"bj24v2",name:"Blackjack 24 V2",brand:"Pro Boat",shape:"cat",length:603.25,beam:213.74,drive:15,top:22.65,cells:4,color:"#00cbd6",turn:.93,bank:.16},{id:"bj42",name:"Blackjack 42",brand:"Pro Boat",shape:"cat",length:1086,beam:387,drive:15.8,top:26.2,cells:8,color:"#ffb31b",turn:.82,bank:.13},{id:"recoil",name:"Recoil 2 18",brand:"Pro Boat",shape:"vee",length:454,beam:123,drive:9.4,top:10.7,cells:3,color:"#b0ef23",turn:1.06,bank:.29,auto:!0},{id:"de128",name:"DE128",brand:"DEERC",shape:"sport",length:350,beam:88,drive:7.6,top:10.12,cells:2,color:"#1dbaff",turn:1.14,bank:.265,auto:!0},{id:"d2008",name:"2008",brand:"DEERC",shape:"sport",length:356,beam:98,estimated:!0,drive:8,top:10.2,cells:2,color:"#37e464",turn:1.1,bank:.25,auto:!0},{id:"custom",name:"Vector",brand:"Slipstream",shape:"vee",turn:1,bank:.27}];function Do(n,e){let t=Po[e];if(!t.length)return{...n,...t,length:n.scale*920,beam:n.scale*304};let i=t.length/920;return{...n,...t,scale:i,mass:[1.35,1.48,5.2,.67,.39,.43][e],track:t.beam/1e3,wb:t.length*66e-5,cg:i*.068}}function $h(n,e,t,i,r){if(!t||n.beach||n.height>.04)return n.rescue=0,!1;if(!n.rescue&&Math.abs(r)>.12||(n.rescue=(n.rescue||0)+i,n.rescue<1.25))return!1;let s=n.tip==="pitch"?"pitch":"roll",a=Math.min(1,(n.rescue-1.25)/1.05);return n[s]=n.sign*Math.PI*(1-a*a*(3-2*a)),n[s==="pitch"?"roll":"pitch"]*=.92,a===1&&Object.assign(n,{tip:null,crash:null,rescue:0,roll:0,pitch:0,v:0,side:0,vy:0,rr:0,pr:0,rate:0,air:!1,hang:0,steer:0}),!0}function Kh(n,{speed:e,wb:t,track:i,front:r,frontLoad:s,limit:a,force:o,braking:c,rwd:l,slide:h,angle:u,wheelie:p,h:f}){let x=t*(1-r),_=t*r,m=Math.max(1.45,e),d=Math.min(.86,Math.max(.13,r+.66*(s-r))),M=c?Math.min(.8,d+.055):l?0:.5;function S(F,H){let V=a*F,W=Math.min(1,Math.abs(o*H)/V);return V*Math.sqrt(Math.max(.024,1-W*W))}let g=S(d,M)*(1-.95*p),T=S(1-d,1-M)*(h?.18:1),E=-n.rate,R=u/(1+.008*e*e),w=R-Math.atan2(n.side+x*E,m),v=-Math.atan2(n.side-_*E,m),y=g*Math.tanh(5.6*w),C=T*Math.tanh(7.15*v),D=.325*t*t+.092*i*i,k=(x*y*Math.cos(R)-_*C)/D,q=Math.max(-7,Math.min(7,E+f*(k-(2.8+.17*e)*E)));return n.frontSlip=w,n.rearSlip=v,{rate:-q,ay:y*Math.cos(R)+C,loss:Math.max(0,y*Math.sin(R))}}var Ke=(n,e=-1,t=1)=>Math.max(e,Math.min(t,n)),tn=(n,e,t)=>n+(e-n)*t;function or(n){let{p:e,a:t}=n.gates[0];return{height:n.site||n.relief?Ui(n,e.x,e.z,!0):0,extraSpin:0,gear:"N",pull:!1,reverseWindow:0,slip:0,ax:0,low:!!n.indoor,penalty:0,rescue:0,overload:0,support:n.site||n.relief?Ui(n,e.x,e.z,!0):0,vy:0,bounce:0,compression:0,x:e.x,z:e.z,yaw:t,v:0,side:0,steer:0,rate:0,roll:0,pitch:0,t:0,next:1,spin:0,trace:[],splits:[],started:!1,finish:!1,off:!1,impact:0,bank:0,grade:0,pr:0,rr:0,peak:0,air:!1,travel:[0,0,0,0],hang:0,meters:0}}function jh(n,e){let t=or(e);n.beach&&(n.x=n.wetX??0,n.z=n.wetZ??0,n.yaw+=Math.PI),Object.assign(n,{...t,low:n.low,penalty:n.penalty,x:n.x,z:n.z,yaw:n.yaw,t:n.t,started:!0,meters:n.meters,peak:n.peak,trace:n.trace,next:n.next,splits:n.splits,crash:null,beach:!1,tip:null,stunt:0,air:!1}),n.height=n.support=Qh(n,e,!1),n.pitch=n.grade,n.roll=n.bank}function Qh(n,e,t){let{wb:i,track:r}=e.spec,s=Math.sin(n.yaw),a=Math.cos(n.yaw),o=[];e.boat||(i*=Math.cos(n.grade),r*=Math.cos(n.bank));let c=e.spec.radius||(e.spec.crawl?.09:.079)*e.spec.scale;function l(f,x){let _=Ui(e,f,x,t);if(e.boat||!e.indoor&&(Math.abs(f)>23*(e.extent||1)||Math.abs(x)>4*(e.extent||1)))return _;for(let m of[-.8,-.42,.42,.8]){let d=c*m;_=Math.max(_,Ui(e,f+d*s,x+d*a,t)-c*(1-Math.sqrt(1-m*m)))}return _}for(let f of[-1,1])for(let x of[1,-1])o.push(l(n.x+(f*r*a-x*i*s)*.5,n.z-(f*r*s+x*i*a)*.5,t));let h=(o[0]+o[1]+o[2]+o[3])*.25,u=(o[0]+o[2]-o[1]-o[3])*.25,p=(o[2]+o[3]-o[0]-o[1])*.25;n.grade=Math.atan2(2*u,Math.max(.08,i)),n.bank=Math.atan2(2*p,Math.max(.07,r));for(let f=0;f<4;f++)n.travel[f]=Ke(o[f]-h-(f%2?-u:u)-(f<2?-p:p),-.035,.035);return h}function Lo(n,e,t,i,r,s,a){if(n.finish)return;let[o,c,l]=r;if(!n.started){if(Math.abs(c)<.03)return;n.started=!0}a&&n.trace.length<18001&&n.t>=n.trace.length*.05&&n.trace.push([n.x,n.z,n.yaw,n.height,n.pitch,n.roll].map(j=>+j.toFixed(4))),n.t+=s;let{scale:h,drive:u,top:p,crawl:f,cg:x,track:_,wb:m,k:d,front:M=.387,mass:S=1,rwd:g=!1}=e.spec,T=e.extent||1,E=!t&&n.low,R=!t&&ps(n,c,i.immediate,s);if(!t){M=(i.balance??M*100)/100;let j=1+(i.ballast||0)/100;S*=j,u/=j,x/=Math.sqrt(j)}let w=t?((i.trim??50)-50)/50:0,v=t?(i.chop??20)/100:0,y=t?Ke((Math.abs(n.v)-1.2)/4,0,1):0,C=t?Math.sin(2.1*n.x+1.1*n.z+n.t*3.2)+.56*Math.sin(1.5*n.z-1.3*n.x-n.t*2.7):0;if(t){let j=1+(i.ballast||0)/100;u/=j,p/=Math.pow(j,.21)}let D=c;E&&(p=Math.min(p,1.55*h**.25),u=Math.min(12,u*1.2)),!t&&c<0&&c>-.075&&(c=0),R&&n.v<=.05&&(c=0);let k=Math.sin(n.yaw),q=Math.cos(n.yaw),F=Math.abs(n.v),H=n.v,V=n.x,W=n.z,se=t?T*ar(V/T,W/T,e.layout):-100;if(n.beach=se>-.28,t&&se<-2&&(n.wetX=V,n.wetZ=W),n.crash){if(t&&$h(n,e,i.auto,s,c))return;let j=n.tip==="pitch"?"pitch":"roll",Pe=n.sign;n[j]=tn(n[j],Pe*Math.PI,1-Math.exp(-s*6)),n.v*=Math.exp(-s*5),n.side*=Math.exp(-s*5),n.height=Math.max(Ui(e,V,W,a),n.height+(n.vy-=9.81*s)*s),n.x+=(-k*n.v+q*n.side)*s,n.z+=(-q*n.v-k*n.side)*s;return}n.steer=tn(n.steer,o,1-Math.exp(-s*(t?7:14)));let fe=1/0;if(!t)for(let{p:j}of e.road)fe=Math.min(fe,(j.x-V)**2+(j.z-W)**2);n.off=!t&&fe>e.width**2,e.site&&(n.surface=zh({...e,off:n.off},V,W),n.off=n.surface===0||n.surface===3);let pe=i.grip*.01,_e=!e.site&&!t&&(e.indoor||Math.abs(V)<21*T&&Math.abs(W)<3*T),de=_e&&(e.indoor?W<-3.35:Math.abs(V/T+10)<3.4||Math.abs(V/T-11)<3),Ae=Ke(1-(Math.max(...n.travel)-Math.min(...n.travel))/(h*.21),.52,1),Be=Ke(M-(n.ax/9.81+Math.sin(n.grade))*x/m,.03,.97),oe=9.81*S*Math.max(.28,Math.cos(n.grade)*Math.cos(n.bank)),ce=pe*(t?18:_e?14:n.off?12:18.9),Ce=i.power*.01;e.site&&(ce=pe*[10.6,16.2,18.6,9.5,13.8][n.surface]),_e&&!n.air&&(ce=pe*(de?1.08:e.indoor?1.38:1.22)*(f?1.25:1)*oe*Ae/S);let Re=R||c*n.v<0&&F>.12,ge=c*(Re?i.brake*.16:u*Ce*(c<0?.46:1)),Ne=u*(n.v/p)*Math.abs(n.v/p);t&&(Ne*=1+.29*Math.sin(y*Math.PI)+.095*Math.max(0,-w)+.078*v*v+.12*Math.abs(n.steer)*y,Re||(ge*=1-.15*v*Math.max(0,C-.55)*y));let ze=ce*(g&&!Re?1-Be:1),L=t||n.air||Re?0:Math.max(0,(Math.abs(ge)-ze)/Math.max(1,ze));n.slip=tn(n.slip,Ke(L*1.3,0,1),1-Math.exp(-s*(L>0?11:6)));let ne=Ke(ge,-ze,ze)*(_e?1-(de?.28:.18)*n.slip:1);!t&&F>p&&(Ne=Math.sign(n.v)*Math.min(20,Math.abs(Ne)));let ee=9.81*Math.sin(n.grade),re=ne-Ne-(t?.16:n.off&&!_e?.32:.055)*n.v-ee;_e&&!n.air&&(re-=n.v*(f?.12:.34),E&&c&&!Re&&(re+=Ke(ee,-2,2)*Math.abs(c)*(1-n.slip))),l&&!t&&(re-=n.v*2.4),n.beach&&((V*(-k*n.v+q*n.side)+W*(-q*n.v-k*n.side))/Math.max(1,Math.hypot(V,W))>=0&&se>0&&c*n.v>=0?re=-n.v*14:re-=n.v*2,n.side*=Math.exp(-s*11)),n.air&&(re=-.035*n.v),n.v=Ke(n.v+re*s,-p*.44,p*1.25),R&&!n.air&&Math.abs(ee)<ce&&(H>=0&&n.v<0||Math.abs(n.v)<.065?n.v=0:H<0&&(n.v=Math.min(0,n.v+s*i.brake*.16))),!c&&!n.air&&(n.v=Math.sign(n.v)*Math.max(0,Math.abs(n.v)-s*(f||E?Math.min(ce,10):t?.25:.71)));let he=Ke((n.pitch-n.grade)*2,0,1),Se=n.steer*i.lock*.005*(f?1.5:1),xe=t?-n.v*Se*(e.spec.turn||1)*(1-.08*w)*(.84+.16*Math.abs(c))/(.85*h+.018*F*F):-n.v*Math.tan(Se)/(m+.017*F*F),Te=t?1:(1-he*.89)*Ke(1+(Be-M)*.43,.68,1.25)*(1-n.slip*(_e?.46:.08)),We=!t&&!n.air&&n.v>1.8?Ke((n.v-1.8)/2.3,0,1):0,Ve=We?Kh(n,{speed:F,wb:m,track:_,front:M,frontLoad:Be,limit:ce,force:ne,braking:Re,rwd:g,slide:l,angle:Se,wheelie:he,h:s}):null;n.air||(n.rate=tn(n.rate,Ke(xe,-5.2,5.2)*Te*(l&&!t?1.28:1),1-Math.exp(-s*(t?e.spec.shape==="cat"?3.5:4.3:14)*pe))),Ve&&(n.rate=tn(n.rate,Ve.rate,We),n.v-=Ve.loss*s*We);let I=n.rate*s;n.yaw+=I;let b=n.side*Math.cos(I)+n.v*Math.sin(I);n.v=n.v*Math.cos(I)-n.side*Math.sin(I);let J=ce*Math.sqrt(Math.max(.18,1-(ne/ce)**2))*(l&&!t?.32:1)*(_e?1-.56*n.slip:1),P=n.air?0:Ke(-b*(t?5.4:23)*pe,-J,J);if(Ve&&(P=tn(P,Ve.ay,We)),n.side=b+(P-(n.air?0:9.81*Math.sin(n.bank)))*s,n.extraSpin=(n.extraSpin||0)-n.slip*Math.sign(c)*Math.min(5,p)*s/(e.spec.radius||.079*h),n.spin-=(n.v+n.slip*Math.sign(c)*Math.min(5,p))*s/(e.spec.radius||.079*h),!n.air&&!t&&_e){let j=Math.abs(Math.sin(n.bank));j*9.81<J&&Math.abs(n.side)<.65&&(n.side*=Math.exp(-s*(f?75:24))),(f||E)&&!c&&!n.v&&j*9.81<J&&(n.side=0)}let B=n.v*(t||n.air?1:Math.cos(n.grade)),N=n.side*(t||n.air?1:Math.cos(n.bank));n.x+=(-k*B+q*N)*s,n.z+=(-q*B-k*N)*s,n.meters+=Math.hypot(n.x-V,n.z-W),n.peak=Math.max(n.peak,F);let X=e.site?cs(n,e,V,W):!1;if(a||!t)for(let j of e.gates)for(let Pe of[-1,1]){let Ge=n.x-j.p.x-Pe*e.width*j.r.x,it=n.z-j.p.z-Pe*e.width*j.r.z,$e=(t?.21:.02)+_*.55,Pt=Math.hypot(Ge,it);Pt<$e&&Pt>1e-4&&(e.indoor||n.height-Rt(e.layout,j.p.x,j.p.z,T)<.5)&&(n.x+=Ge*($e/Pt-1),n.z+=it*($e/Pt-1),X=!0)}X&&n.impact<n.t&&e.indoor&&(n.penalty+=2,n.impact=n.t+.8,n.v*=.45),X&&n.impact<n.t&&(n.rr+=Ke(n.side+H*.55,-10,10),n.v*=-.18,n.side*=.15,n.impact=n.t+.3),t&&se>0&&T*ar(n.x/T,n.z/T,e.layout)>se&&se>1.8&&(n.x=V,n.z=W,n.v*=.5,n.side=0);let U=e.indoor?12.22:71*T,Z=e.indoor?6.86:69*T;if(e.site){let[j,Pe,Ge,it]=e.site.bounds;(n.x<j||n.x>Pe||n.z<Ge||n.z>it)&&(n.x=Ke(n.x,j,Pe),n.z=Ke(n.z,Ge,it),n.v*=.08,n.side=0)}else!t&&(Math.abs(n.x)>U||Math.abs(n.z)>Z)&&(n.x=Ke(n.x,-U,U),n.z=Ke(n.z,-Z,Z),n.v=0,n.side=0);let ie=n.grade,ae=n.bank,le=Qh(n,e,a),Ee=n.air;if(t)n.vy-=9.81*s,n.height+=n.vy*s,n.air=n.height>le+.0015,n.air||(Ee&&(n.rr+=Math.sin(n.roll-n.bank)*Math.abs(n.vy)*1.3),n.height=le,n.vy=Ke(Math.tan(n.grade)*n.v+Math.tan(n.bank)*n.side,-8,9));else{let j=(f?.048:.033)*h,Pe=(f?31:38)/Math.sqrt(h),Ge=Ke((le-n.support)/s,-9,9);n.support=le;let it=n.height-le,$e=Ge-n.vy,Pt=it>j?0:Ke(9.81-it*Pe*Pe+$e*Pe*1.36*(i.damping||100)/100,0,145);if(n.vy+=(Pt-9.81)*s,n.height+=n.vy*s,n.height<le-j&&(n.height=le-j,n.vy=Ge+Math.max(0,$e)*.055),Ee||(n.freeSpin=Ke(F/p,0,1)),n.air=Pt===0&&n.height>le+j*.6,n.air)n.grade=ie,n.bank=ae;else{Ee&&(n.bounce=-Math.min(.85,Math.max(0,$e)*.13),n.rr+=Math.sin(n.roll-n.bank)*Math.max(0,$e)*1.1,n.v*=1-Ke(Math.abs(n.pitch-n.grade)*Math.max(0,$e)*.018,0,.22));let Xt=1-Math.exp(-s*(f?38:28));n.grade=tn(ie,n.grade,Xt),n.bank=tn(ae,n.bank,Xt),Ee||(n.pitch+=n.grade-ie,n.roll+=n.bank-ae);for(let fn=0;fn<4;fn++){let Un=fn%2?-1:1,ei=fn<2?-1:1,fr=Un*m*.5*(Math.tan(n.grade)-Math.tan(n.pitch)),Cs=ei*_*.5*(Math.tan(n.bank)-Math.tan(n.roll));n.travel[fn]=Ke(n.travel[fn]+le-n.height+fr+Cs,-j,j)}}}n.hang=n.air?n.hang+s:0;let we=(n.v-H)/s,Me=we/9.81*x/(m*M),ke=t?P/((e.spec.shape==="cat"?18.6:15.9)*h**.08):P*x/(9.81*_*.5);n.ax=tn(n.ax,Ke(re+ee,-28,28),1-Math.exp(-s*18));let G=n.pitch-n.grade,me=n.roll-n.bank;if(n.air){if(t)n.pr+=s*(c-n.pr*1.4-2);else{let Pe=((c>0?c:c<0?0:n.freeSpin)-n.freeSpin)*(1-Math.exp(-s*8));n.freeSpin+=Pe,n.pr+=Pe*2.15-s*(n.pr*.65+.28)}n.rr*=Math.exp(-s*.35)}else{let j=t?(e.spec.shape==="cat"?.067:.119)*y+.055*Math.sin(y*Math.PI)+.065*w*y+.065*v*C*(.3+y)+.02*Math.abs(c):0,Pe=!t&&Me>1.16?Math.max(0,Me-1.16)*Ke(3.3*u*Ce,28,126):0,Ge=Re&&!t&&H>0?Math.max(0,-n.ax)*x/(9.81*m*(1-M)):0,it=Ke((F-5)/7,0,1)*Ke(-D,0,1),$e=t?0:Math.max(0,Ge-.46)*it*130;!t&&G<-.48&&n.pr<0&&($e+=Math.max(0,-G-.48)*80);let Pt=j+n.grade+Ke(Me,-1,1)*.046;n.pr+=s*((Pt-n.pitch)*(Math.abs(G)>.12&&!t?50:220)-$e+Pe-n.pr*(Math.abs(G)>.12?6:21));let Xt=e.spec.shape==="cat",fn=t&&F>(Xt?13:10)&&Math.abs(n.steer)>.83&&!n.beach?Math.abs(ke)*Math.min(1.46,F/(Xt?16:13))*Math.max(1,Math.abs(Se)/.5)*(1+.17*w+.16*v*Math.max(0,C)):0;n.overload=tn(n.overload,fn,1-Math.exp(-s*(fn>n.overload?4.6:8)));let Un=t?0:Math.abs(n.side)*Math.abs(P)*x/(_*9.81)*(_e?1.1:.29);t||(ke+=Math.sign(P)*Math.min(1.6,Un));let ei=t?n.overload>1.03&&fn>1.03:Math.abs(ke)>1&&F>3,fr=n.bank+Ke(ke)*(t?-(e.spec.bank||.27):.115)+(t?(.012+.045*v)*Math.sin(n.t*5+V)+v*.058*C*Math.sin(n.yaw)+.017*c*(1-y):0);n.rr+=s*((fr-n.roll)*(ei?35:170)+(ei?Math.sign(ke)*(t?(n.overload-1)*125:(Math.abs(ke)-1)*155):0)-n.rr*(ei?5:t?21:16))}if(n.roll+=n.rr*s,n.pitch+=n.pr*s,(Math.abs(n.roll)>1.33||Math.abs(n.pitch)>1.46)&&(n.tip=Math.abs(n.roll)>1.33?"roll":"pitch",n.sign=Math.sign(n[n.tip]),n.crash=t?"Capsized":n.tip==="roll"?"Rolled over":"Flipped"),n.stunt=!t&&!n.air&&n.pitch-n.grade>.16?(n.stunt||0)+s:0,n.bounce+=(-n.compression*640-n.bounce*25)*s,n.compression=Ke(n.compression+n.bounce*s,-.035,.026),!a&&!e.indoor)return;let ye=e.gates[n.next%e.gates.length],Le=n.x-ye.p.x,ve=n.z-ye.p.z;(V-ye.p.x)*ye.d.x+(W-ye.p.z)*ye.d.z<0&&Le*ye.d.x+ve*ye.d.z>=0&&Math.abs(Le*ye.r.x+ve*ye.r.z)<e.width&&(n.splits.push(n.t),n.next===e.gates.length?a?n.finish=!0:(n.next=1,n.laps=(n.laps||0)+1,n.splits=[]):n.next++)}function bc(n,e={power:100,grip:100,lock:82,brake:88}){let t={boat:n.boat,spec:n,layout:0,width:10,extent:12,jumps:[],road:[{p:{x:0,z:120}}],gates:[{p:{x:0,z:120},a:-Math.PI/2,r:{x:0,z:1}}]},i=or(t),r=1/120;function s(d,M){t.road[0].p.x=i.x,t.road[0].p.z=i.z,Lo(i,t,t.boat,e,[d,M,!1],r,!1)}let a,o,c=0,l=[0];for(let d=0;d<1440;d++)s(0,1),d%6===5&&l.push(Math.abs(i.v)*3.6),!a&&i.v>=20/3.6&&(a=i.t),!o&&i.meters>=10&&(o=i.t),c=Math.max(c,i.pitch);let h=i.peak,u=i.crash;i=or(t),i.started=!0,i.v=Math.min(n.top*.64,10);let p=i.v;for(let d=0;d<960&&i.v>.07&&!i.crash;d++)s(0,-1);let f=i.meters,x=i.crash;i=or(t),i.started=!0,i.v=Math.min(6,n.top*.45);let _=0,m=0;for(let d=0;d<240;d++)s(.45,.38),_=Math.max(_,Math.abs(i.roll)),m=Math.max(m,Math.abs(i.side));return{samples:l,turnCrash:i.crash,name:n.name,kmh:h*3.6,mph:h*2.236936,seconds20:a,seconds10m:o,lift:c*180/Math.PI,launchCrash:u,brakingFrom:p*3.6,stopping:f,stopCrash:x,roll:_*180/Math.PI,drift:m,yaw:(-i.yaw-Math.PI/2)*180/Math.PI}}var j6=[0,1,2].map(n=>Io(us(n,1,1),!0)).concat([0,1,2,3,4,5,6].map(n=>Do(us(3,1,1),n)));function eu(n,e){let t=bc(n),i=bc(n,e),r=Math.max(1,Math.ceil(Math.max(t.kmh,i.kmh)/10)*10),s=(c,l,h)=>'<polyline fill="none" stroke="'+l+'" stroke-width="2.7" stroke-dasharray="'+h+'" points="'+c.samples.map((u,p)=>(32+374*p/(c.samples.length-1)).toFixed(1)+","+(119-u*101/r).toFixed(1)).join(" ")+'"/>',a=(c,l,h)=>c.launchCrash&&["kmh","mph","seconds20","seconds10m","lift"].includes(l)?c.launchCrash:c.stopCrash&&l==="stopping"?c.stopCrash:c.turnCrash&&l==="roll"?c.turnCrash:c[l]==null?"\u2014":c[l].toFixed(h===" s"||h===" m"?2:1)+h,o=[["Peak speed","kmh"," km/h"],["Peak speed","mph"," mph"],["First 10 m","seconds10m"," s"],["0\u201320 km/h","seconds20"," s"],["Launch pitch","lift","\xB0"],["Stop from "+t.brakingFrom.toFixed(1)+" km/h","stopping"," m"],["Corner roll","roll","\xB0"]];return'<div id="compare"><div class="row between"><small>Garage\u3000/\u3000Simulated tests</small><button id="editSetup">Edit setup</button></div><h2>Setup comparison</h2><p>Full throttle\u3000\xB7\u300012 seconds\u3000\xB7\u3000km/h</p><svg viewBox="0 0 420 148" role="img" aria-label="Accelerating from rest for twelve seconds"><g stroke="#34444f" stroke-width="1"><path d="M32 18H406M32 68H406M32 119H406M32 18V119M219 18V119M406 18V119"/></g><g fill="#c3d3dc" font-size="12"><text x="2" y="22">'+r+'</text><text x="8" y="72">'+r/2+'</text><text x="15" y="121">0</text><text x="29" y="137">0</text><text x="212" y="137">6</text><text x="383" y="137">12 s</text></g>'+s(i,"#ff853e","none")+s(t,"#75e1ec","6 5")+"</svg><table><thead><tr><th>Test</th><th>Stock</th><th>Current</th></tr></thead><tbody>"+o.map(([c,l,h])=>"<tr><td>"+c+"</td><td>"+a(t,l,h)+"</td><td>"+a(i,l,h)+"</td></tr>").join("")+"</tbody></table><p>Runs use "+(n.boat?"open water at the selected chop level for the current setup and 20% for stock":"level, high-grip ground")+". The turn test holds 45% steering and 38% throttle for two seconds. A dash means the run missed the target.</p></div>"}var ms=[{t:40.34999999999835,trace:[[0,30,-1.6715,0,0,0],[.0365,30.0037,-1.6715,0,.0422,0],[.1182,30.0119,-1.6714,0,.0896,0],[.2457,30.0248,-1.6711,0,.1208,0],[.4178,30.0421,-1.6707,0,.1578,-1e-4],[.6329,30.0637,-1.6702,0,.2066,-2e-4],[.8438,30.0848,-1.6698,0,.245,-2e-4],[1.1331,30.1135,-1.6693,0,.2779,-4e-4],[1.4577,30.1456,-1.6689,0,.2872,-4e-4],[1.796,30.1789,-1.6684,0,.2656,-5e-4],[2.1364,30.2123,-1.668,0,.221,-6e-4],[2.4771,30.2456,-1.6675,0,.1642,-6e-4],[2.8179,30.2787,-1.6668,0,.1043,-7e-4],[3.1587,30.3116,-1.6659,0,.0513,-7e-4],[3.5564,30.3496,-1.6647,0,.0132,-9e-4],[3.8973,30.3818,-1.6635,0,-.0011,-.0011],[4.2382,30.4136,-1.6622,0,-.0052,-.0014],[4.5792,30.445,-1.6608,0,-.0047,-.0016],[4.9202,30.4759,-1.6593,0,-.003,-.0018],[5.2612,30.5063,-1.6578,0,-.0014,-.0019],[5.6024,30.5362,-1.6563,0,-4e-4,-.002],[5.9435,30.5655,-1.6547,0,0,-.002],[6.2847,30.5944,-1.6532,0,2e-4,-.0021],[6.6259,30.6227,-1.6516,0,1e-4,-.0021],[6.9672,30.6505,-1.65,0,1e-4,-.0021],[7.3085,30.6778,-1.6485,0,0,-.0021],[7.6499,30.7045,-1.6469,0,0,-.0021],[7.9913,30.7307,-1.6452,0,0,-.0021],[8.3328,30.7563,-1.6436,0,0,-.0021],[8.6742,30.7813,-1.6419,0,0,-.0022],[9.0158,30.8058,-1.6402,0,0,-.0022],[9.3574,30.8297,-1.6384,0,0,-.0023],[9.699,30.8531,-1.6366,0,0,-.0023],[10.0406,30.8758,-1.6348,0,0,-.0023],[10.3823,30.8978,-1.6329,0,0,-.0024],[10.7241,30.9193,-1.631,0,0,-.0025],[11.0658,30.9401,-1.629,0,0,-.0025],[11.4077,30.9601,-1.6269,0,0,-.0026],[11.7495,30.9795,-1.6248,0,0,-.0027],[12.0914,30.9982,-1.6226,0,0,-.0027],[12.4334,31.0162,-1.6204,0,0,-.0028],[12.7753,31.0334,-1.6181,0,0,-.0029],[13.1173,31.0498,-1.6158,0,0,-.003],[13.4594,31.0654,-1.6134,0,0,-.0031],[13.8015,31.0802,-1.6109,0,0,-.0031],[14.1436,31.0942,-1.6084,0,0,-.0032],[14.4858,31.1074,-1.6058,0,0,-.0033],[14.828,31.1196,-1.6031,0,0,-.0034],[15.1702,31.1309,-1.6004,0,0,-.0035],[15.5124,31.1413,-1.5976,0,0,-.0036],[15.8547,31.1508,-1.5948,0,0,-.0037],[16.197,31.1592,-1.5918,0,0,-.0037],[16.5393,31.1667,-1.5888,0,0,-.0038],[16.8817,31.1732,-1.5857,0,0,-.0039],[17.2241,31.1786,-1.5825,0,0,-.004],[17.5664,31.1829,-1.5793,0,0,-.0041],[17.9088,31.1862,-1.576,0,0,-.0042],[18.2512,31.1883,-1.5726,0,0,-.0043],[18.5936,31.1892,-1.5692,0,0,-.0044],[18.9361,31.189,-1.5657,0,0,-.0045],[19.2785,31.1876,-1.562,0,0,-.0046],[19.6209,31.1849,-1.5584,0,0,-.0047],[19.9632,31.181,-1.5546,0,0,-.0048],[20.3056,31.1758,-1.5507,0,0,-.005],[20.648,31.1693,-1.5467,0,0,-.0051],[20.9903,31.1615,-1.5426,0,0,-.0052],[21.3326,31.1522,-1.5384,0,0,-.0053],[21.6748,31.1415,-1.5341,0,0,-.0055],[22.017,31.1294,-1.5297,0,0,-.0056],[22.3591,31.1157,-1.5252,0,0,-.0058],[22.7012,31.1005,-1.5206,0,0,-.0059],[23.0432,31.0838,-1.5158,0,0,-.006],[23.3851,31.0654,-1.5109,0,0,-.0062],[23.7269,31.0454,-1.5059,0,0,-.0064],[24.0687,31.0237,-1.5008,0,0,-.0065],[24.4103,31.0002,-1.4955,0,0,-.0067],[24.7517,30.975,-1.4901,0,0,-.0069],[25.0931,30.9479,-1.4845,0,0,-.0071],[25.4342,30.9189,-1.4788,0,0,-.0072],[25.7753,30.888,-1.473,0,0,-.0074],[26.1161,30.8551,-1.4669,0,0,-.0076],[26.4567,30.8202,-1.4608,0,0,-.0078],[26.7971,30.7832,-1.4543,0,0,-.0081],[27.1373,30.744,-1.4477,0,0,-.0083],[27.4772,30.7026,-1.4409,0,0,-.0086],[27.7602,30.6664,-1.4351,0,0,-.0088],[28.0995,30.6208,-1.428,0,0,-.009],[28.4385,30.5727,-1.4206,0,0,-.0093],[28.7772,30.5222,-1.413,0,0,-.0096],[29.1155,30.4691,-1.4051,0,0,-.0099],[29.4533,30.4134,-1.397,0,0,-.0102],[29.7907,30.3549,-1.3886,0,0,-.0105],[30.1276,30.2937,-1.38,0,0,-.0109],[30.4639,30.2296,-1.3711,0,0,-.0112],[30.7997,30.1625,-1.3618,0,0,-.0116],[31.1348,30.0923,-1.3524,0,0,-.0119],[31.4693,30.019,-1.3426,0,0,-.0123],[31.803,29.9425,-1.3325,0,0,-.0127],[32.136,29.8626,-1.3219,0,0,-.0131],[32.4681,29.7793,-1.3111,0,0,-.0136],[32.7993,29.6923,-1.2997,0,0,-.0141],[33.1294,29.6017,-1.288,0,0,-.0146],[33.4586,29.5073,-1.2759,0,0,-.0151],[33.7865,29.4089,-1.2633,0,0,-.0157],[34.1132,29.3064,-1.2503,0,0,-.0162],[34.4386,29.1997,-1.2368,0,0,-.0168],[34.7625,29.0887,-1.2227,0,0,-.0175],[35.0848,28.9732,-1.208,0,0,-.0181],[35.4054,28.853,-1.1929,0,0,-.0188],[35.7241,28.728,-1.1772,0,0,-.0196],[36.0409,28.5981,-1.1609,0,0,-.0203],[36.3556,28.4631,-1.144,0,0,-.021],[36.6679,28.3229,-1.1265,0,0,-.0218],[36.9778,28.1773,-1.1086,0,0,-.0226],[37.285,28.0261,-1.0901,0,0,-.0234],[37.5894,27.8694,-1.0712,0,0,-.0241],[37.8908,27.707,-1.0518,0,0,-.0247],[38.189,27.5388,-1.0322,0,0,-.0253],[38.4839,27.3648,-1.0123,0,0,-.0259],[38.7753,27.1851,-.9924,0,0,-.0263],[39.063,26.9995,-.9726,0,0,-.0266],[39.347,26.8083,-.9529,0,0,-.0267],[39.6272,26.6116,-.9333,0,0,-.0266],[39.9035,26.4093,-.914,0,0,-.0265],[40.1758,26.2018,-.8952,0,0,-.0262],[40.4441,25.9892,-.8767,0,0,-.0258],[40.7085,25.7716,-.8587,0,0,-.0253],[40.9688,25.5492,-.8411,0,0,-.0248],[41.2252,25.3222,-.824,0,0,-.0242],[41.4776,25.0909,-.8074,0,0,-.0236],[41.7261,24.8554,-.7913,0,0,-.0229],[41.9707,24.6159,-.7757,0,0,-.0223],[42.2116,24.3725,-.7606,0,0,-.0216],[42.4487,24.1255,-.746,0,0,-.0209],[42.6821,23.875,-.7319,0,0,-.0202],[42.912,23.6213,-.7183,0,0,-.0196],[43.1384,23.3644,-.705,0,0,-.0189],[43.3612,23.1045,-.6923,0,0,-.0183],[43.5808,22.8417,-.6798,0,0,-.0177],[43.797,22.5762,-.6677,0,0,-.0172],[44.0099,22.3081,-.6558,0,0,-.0167],[44.2196,22.0374,-.6442,0,0,-.0162],[44.4262,21.7644,-.633,0,0,-.0158],[44.6296,21.4889,-.6219,0,0,-.0155],[44.83,21.2113,-.6111,0,0,-.0151],[45.0273,20.9315,-.6004,0,0,-.0148],[45.2216,20.6495,-.5899,0,0,-.0145],[45.4129,20.3656,-.5795,0,0,-.0143],[45.6013,20.0796,-.5694,0,0,-.014],[45.7867,19.7918,-.5593,0,0,-.0138],[45.9692,19.5021,-.5493,0,0,-.0137],[46.1488,19.2106,-.5393,0,0,-.0135],[46.3255,18.9173,-.5294,0,0,-.0134],[46.4993,18.6223,-.5197,0,0,-.0133],[46.6702,18.3255,-.5099,0,0,-.0132],[46.8381,18.0272,-.5003,0,0,-.0131],[47.0032,17.7272,-.4906,0,0,-.013],[47.1654,17.4256,-.481,0,0,-.013],[47.3246,17.1225,-.4714,0,0,-.0129],[47.481,16.8179,-.4618,0,0,-.0129],[47.6344,16.5118,-.4523,0,0,-.0129],[47.7848,16.2042,-.4427,0,0,-.0128],[47.9324,15.8952,-.4332,0,0,-.0128],[48.077,15.5849,-.4237,0,0,-.0128],[48.2186,15.2731,-.4142,0,0,-.0128],[48.3572,14.96,-.4047,0,0,-.0127],[48.4929,14.6457,-.3952,0,0,-.0127],[48.6256,14.33,-.3856,0,0,-.0127],[48.7553,14.0131,-.376,0,0,-.0128],[48.8819,13.695,-.3663,0,0,-.0128],[49.0054,13.3756,-.3566,0,0,-.0129],[49.1258,13.0551,-.3469,0,0,-.0129],[49.2431,12.7334,-.337,0,0,-.013],[49.3572,12.4106,-.3272,0,0,-.0131],[49.4682,12.0867,-.3171,0,0,-.0132],[49.5759,11.7617,-.3071,0,0,-.0133],[49.6803,11.4356,-.2969,0,0,-.0134],[49.7815,11.1085,-.2867,0,0,-.0135],[49.8793,10.7803,-.2763,0,0,-.0136],[49.9736,10.4512,-.2658,0,0,-.0137],[50.0646,10.1211,-.2551,0,0,-.0139],[50.152,9.79,-.2442,0,0,-.0141],[50.2358,9.458,-.2332,0,0,-.0143],[50.3159,9.1252,-.2219,0,0,-.0146],[50.3924,8.7914,-.2105,0,0,-.0148],[50.465,8.4568,-.1989,0,0,-.015],[50.5338,8.1214,-.187,0,0,-.0153],[50.5986,7.7852,-.1748,0,0,-.0156],[50.6593,7.4482,-.1623,0,0,-.0159],[50.7158,7.1105,-.1497,0,0,-.0163],[50.7681,6.7721,-.1366,0,0,-.0167],[50.816,6.4331,-.1233,0,0,-.017],[50.8594,6.0934,-.1096,0,0,-.0174],[50.8981,5.7533,-.0956,0,0,-.0179],[50.9322,5.4126,-.0812,0,0,-.0183],[50.9613,5.0714,-.0664,0,0,-.0188],[50.9855,4.7299,-.0512,0,0,-.0193],[51.0045,4.388,-.0356,0,0,-.0198],[51.0182,4.0459,-.0196,0,0,-.0204],[51.0264,3.7036,-.0033,0,0,-.0209],[51.0291,3.3612,.0131,0,0,-.0214],[51.0262,3.0189,.0297,0,0,-.0217],[51.0177,2.6766,.0462,0,0,-.022],[51.0035,2.3345,.0627,0,0,-.0221],[50.9837,1.9927,.079,0,0,-.0222],[50.9583,1.6513,.0951,0,0,-.0221],[50.9273,1.3103,.1109,0,0,-.0219],[50.891,.9698,.1262,0,0,-.0216],[50.8494,.63,.1412,0,0,-.0212],[50.8027,.2908,.1556,0,0,-.0206],[50.751,-.0477,.1696,0,0,-.0201],[50.6946,-.3854,.1831,0,0,-.0194],[50.6336,-.7223,.196,0,0,-.0187],[50.5682,-1.0584,.2083,0,0,-.018],[50.4986,-1.3937,.2202,0,0,-.0173],[50.425,-1.728,.2316,0,0,-.0166],[50.3475,-2.0616,.2425,0,0,-.0159],[50.2663,-2.3942,.253,0,0,-.0153],[50.1816,-2.726,.263,0,0,-.0146],[50.0936,-3.0569,.2726,0,0,-.014],[50.0024,-3.3869,.2818,0,0,-.0134],[49.908,-3.716,.2908,0,0,-.0129],[49.8107,-4.0443,.2994,0,0,-.0124],[49.7105,-4.3717,.3077,0,0,-.0119],[49.6076,-4.6983,.3158,0,0,-.0115],[49.502,-5.024,.3237,0,0,-.0112],[49.3756,-5.4029,.3327,0,0,-.0108],[49.2645,-5.7268,.3403,0,0,-.0105],[49.1509,-6.0498,.3478,0,0,-.0103],[49.0349,-6.372,.3551,0,0,-.0101],[48.9165,-6.6933,.3624,0,0,-.01],[48.7958,-7.0137,.3696,0,0,-.0098],[48.6728,-7.3333,.3767,0,0,-.0097],[48.5475,-7.6519,.3838,0,0,-.0096],[48.4199,-7.9697,.3909,0,0,-.0096],[48.2901,-8.2865,.3979,0,0,-.0095],[48.1581,-8.6024,.405,0,0,-.0095],[48.0238,-8.9174,.412,0,0,-.0094],[47.8873,-9.2314,.4191,0,0,-.0094],[47.7486,-9.5445,.4262,0,0,-.0095],[47.6077,-9.8566,.4333,0,0,-.0095],[47.4646,-10.1676,.4405,0,0,-.0095],[47.3192,-10.4776,.4476,0,0,-.0095],[47.1717,-10.7866,.4548,0,0,-.0096],[47.0219,-11.0945,.462,0,0,-.0096],[46.8699,-11.4013,.4693,0,0,-.0096],[46.7156,-11.707,.4766,0,0,-.0097],[46.5592,-12.0116,.484,0,0,-.0097],[46.4005,-12.315,.4914,0,0,-.0098],[46.2396,-12.6173,.4989,0,0,-.0099],[46.0764,-12.9183,.5065,0,0,-.01],[45.9109,-13.218,.5142,0,0,-.0101],[45.7432,-13.5165,.5219,0,0,-.0102],[45.5731,-13.8137,.5297,0,0,-.0103],[45.4008,-14.1096,.5377,0,0,-.0104],[45.2261,-14.4041,.5457,0,0,-.0105],[45.0491,-14.6972,.5539,0,0,-.0106],[44.8696,-14.9888,.5622,0,0,-.0108],[44.6878,-15.2789,.5706,0,0,-.0109],[44.5036,-15.5675,.5791,0,0,-.0111],[44.3169,-15.8546,.5878,0,0,-.0113],[44.1277,-16.14,.5967,0,0,-.0115],[43.936,-16.4237,.6057,0,0,-.0117],[43.7418,-16.7057,.6149,0,0,-.0119],[43.545,-16.9859,.6243,0,0,-.0121],[43.3456,-17.2642,.6339,0,0,-.0123],[43.1435,-17.5406,.6438,0,0,-.0126],[42.9388,-17.8151,.654,0,0,-.0129],[42.7312,-18.0874,.6645,0,0,-.0132],[42.5209,-18.3576,.6752,0,0,-.0136],[42.3077,-18.6255,.6862,0,0,-.014],[42.0916,-18.8911,.6975,0,0,-.0144],[41.8725,-19.1542,.7093,0,0,-.0148],[41.6503,-19.4148,.7214,0,0,-.0152],[41.4251,-19.6726,.7341,0,0,-.0157],[41.1966,-19.9277,.747,0,0,-.0163],[40.9649,-20.1797,.7605,0,0,-.0168],[40.7298,-20.4287,.7744,0,0,-.0174],[40.4914,-20.6744,.7889,0,0,-.018],[40.2494,-20.9166,.8041,0,0,-.0187],[40.0038,-21.1552,.8197,0,0,-.0194],[39.7546,-21.39,.836,0,0,-.0202],[39.5016,-21.6207,.853,0,0,-.021],[39.2448,-21.8471,.8709,0,0,-.0219],[38.984,-22.069,.8895,0,0,-.0228],[38.7192,-22.286,.9093,0,0,-.0239],[38.4502,-22.4978,.93,0,0,-.0251],[38.177,-22.7041,.9518,0,0,-.0264],[37.8993,-22.9044,.975,0,0,-.0278],[37.6172,-23.0983,.9996,0,0,-.0293],[37.3305,-23.2854,1.0261,0,0,-.0311],[37.039,-23.4649,1.0538,0,0,-.033],[36.7427,-23.6364,1.0834,0,0,-.0351],[36.4416,-23.7992,1.1143,0,0,-.0372],[36.1356,-23.9528,1.1469,0,0,-.0394],[35.8249,-24.0964,1.1807,0,0,-.0415],[35.5096,-24.2296,1.2156,0,0,-.0434],[35.1898,-24.3518,1.2514,0,0,-.0452],[34.866,-24.4626,1.2875,0,0,-.0467],[34.5383,-24.5616,1.3238,0,0,-.0478],[34.2073,-24.6487,1.3599,0,0,-.0484],[33.8733,-24.7238,1.3958,0,0,-.0487],[33.5369,-24.7869,1.4309,0,0,-.0485],[33.1985,-24.838,1.4651,0,0,-.048],[32.8584,-24.8775,1.4981,0,0,-.0471],[32.5173,-24.9057,1.5299,0,0,-.0459],[32.1754,-24.9228,1.5604,0,0,-.0444],[31.8332,-24.9294,1.5892,0,0,-.0427],[31.4908,-24.926,1.6166,0,0,-.0408],[31.1487,-24.9131,1.6422,0,0,-.0388],[30.8071,-24.8912,1.6663,0,0,-.0367],[30.4661,-24.861,1.6887,0,0,-.0345],[30.1258,-24.823,1.7095,0,0,-.0323],[29.7865,-24.7778,1.7287,0,0,-.0301],[29.448,-24.7258,1.7464,0,0,-.0279],[29.1106,-24.6678,1.7627,0,0,-.0258],[28.7742,-24.6041,1.7777,0,0,-.0238],[28.4388,-24.5353,1.7914,0,0,-.0218],[28.1044,-24.4617,1.8038,0,0,-.02],[27.771,-24.3839,1.8152,0,0,-.0183],[27.4385,-24.3022,1.8256,0,0,-.0167],[27.1069,-24.2169,1.835,0,0,-.0152],[26.7761,-24.1284,1.8436,0,0,-.0139],[26.4461,-24.037,1.8514,0,0,-.0126],[26.1169,-23.943,1.8585,0,0,-.0115],[25.7883,-23.8465,1.8649,0,0,-.0104],[25.4604,-23.7479,1.8708,0,0,-.0095],[25.1332,-23.6473,1.8762,0,0,-.0086],[24.8064,-23.5449,1.8811,0,0,-.0079],[24.4802,-23.4408,1.8856,0,0,-.0072],[24.1545,-23.3352,1.8897,0,0,-.0066],[23.8292,-23.2283,1.8934,0,0,-.006],[23.5043,-23.1201,1.8968,0,0,-.0055],[23.1798,-23.0108,1.8999,0,0,-.005],[22.8557,-22.9004,1.9027,0,0,-.0045],[22.5319,-22.7891,1.9052,0,0,-.0041],[22.2084,-22.677,1.9075,0,0,-.0037],[21.8851,-22.5641,1.9095,0,0,-.0034],[21.5621,-22.4505,1.9113,0,0,-.003],[21.2393,-22.3363,1.9128,0,0,-.0027],[20.9166,-22.2217,1.914,0,0,-.0023],[20.5941,-22.1066,1.9151,0,0,-.002],[20.2718,-21.9911,1.9158,0,0,-.0017],[19.9495,-21.8754,1.9164,0,0,-.0014],[19.6273,-21.7594,1.9167,0,0,-.001],[19.3052,-21.6434,1.9167,0,0,-7e-4],[18.9831,-21.5273,1.9165,0,0,-4e-4],[18.6609,-21.4113,1.916,0,0,0],[18.3387,-21.2954,1.9153,0,0,3e-4],[18.0164,-21.1797,1.9143,0,0,6e-4],[17.6941,-21.0643,1.913,0,0,.001],[17.3715,-20.9493,1.9115,0,0,.0013],[17.0489,-20.8348,1.9096,0,0,.0017],[16.726,-20.7208,1.9076,0,0,.0021],[16.4029,-20.6075,1.9052,0,0,.0024],[16.0795,-20.4949,1.9025,0,0,.0028],[15.7558,-20.3831,1.8996,0,0,.0032],[15.4319,-20.2723,1.8963,0,0,.0036],[15.1075,-20.1625,1.8928,0,0,.004],[14.7828,-20.0538,1.8889,0,0,.0043],[14.4577,-19.9464,1.8848,0,0,.0047],[14.1322,-19.8402,1.8804,0,0,.0051],[13.8062,-19.7355,1.8756,0,0,.0056],[13.4797,-19.6323,1.8705,0,0,.006],[13.1527,-19.5308,1.8651,0,0,.0064],[12.8251,-19.4309,1.8594,0,0,.0068],[12.497,-19.333,1.8532,0,0,.0072],[12.1684,-19.237,1.8468,0,0,.0077],[11.8391,-19.1431,1.8398,0,0,.0082],[11.5092,-19.0514,1.8326,0,0,.0087],[11.1786,-18.9622,1.8249,0,0,.0092],[10.8474,-18.8754,1.8169,0,0,.0097],[10.5155,-18.7912,1.8084,0,0,.0103],[10.1829,-18.7098,1.7995,0,0,.0108],[9.8496,-18.6314,1.79,0,0,.0114],[9.5156,-18.556,1.7801,0,0,.012],[9.1809,-18.4839,1.7698,0,0,.0126],[8.8454,-18.4153,1.7589,0,0,.0133],[8.5093,-18.3503,1.7475,0,0,.0139],[8.1724,-18.289,1.7355,0,0,.0146],[7.8348,-18.2317,1.7231,0,0,.0153],[7.4966,-18.1786,1.71,0,0,.016],[7.1577,-18.1298,1.6964,0,0,.0167],[6.8181,-18.0856,1.6821,0,0,.0175],[6.478,-18.0462,1.6672,0,0,.0183],[6.1374,-18.0119,1.6515,0,0,.0191],[5.7962,-17.9828,1.6351,0,0,.02],[5.4546,-17.9592,1.6181,0,0,.021],[5.1127,-17.9414,1.6005,0,0,.0219],[4.7706,-17.9295,1.5823,0,0,.0228],[4.4282,-17.9238,1.5635,0,0,.0236],[4.0858,-17.9245,1.5444,0,0,.0244],[3.7435,-17.9317,1.5248,0,0,.0251],[3.4014,-17.9455,1.505,0,0,.0257],[3.0597,-17.9661,1.4851,0,0,.0262],[2.7184,-17.9935,1.4653,0,0,.0265],[2.3777,-18.0276,1.4456,0,0,.0266],[2.0378,-18.0684,1.4261,0,0,.0266],[1.6988,-18.1159,1.4069,0,0,.0265],[1.3607,-18.1699,1.3882,0,0,.0261],[1.0236,-18.2302,1.37,0,0,.0257],[.6878,-18.2968,1.3523,0,0,.0251],[.3532,-18.3693,1.3352,0,0,.0245],[.0199,-18.4475,1.3187,0,0,.0237],[-.3121,-18.5313,1.3029,0,0,.023],[-.6427,-18.6204,1.2878,0,0,.0221],[-.9719,-18.7146,1.2733,0,0,.0212],[-1.2997,-18.8136,1.2597,0,0,.0203],[-1.626,-18.9171,1.2467,0,0,.0193],[-1.951,-19.0249,1.2344,0,0,.0184],[-2.2746,-19.1368,1.2227,0,0,.0174],[-2.5969,-19.2525,1.2118,0,0,.0165],[-2.9178,-19.3717,1.2015,0,0,.0156],[-3.2375,-19.4944,1.1917,0,0,.0147],[-3.556,-19.6202,1.1825,0,0,.0138],[-3.8732,-19.7489,1.1739,0,0,.0131],[-4.1894,-19.8805,1.1657,0,0,.0123],[-4.5044,-20.0147,1.1581,0,0,.0116],[-4.8183,-20.1513,1.1509,0,0,.0109],[-5.1313,-20.2902,1.1441,0,0,.0103],[-5.4433,-20.4313,1.1377,0,0,.0096],[-5.7543,-20.5744,1.1317,0,0,.0091],[-6.0645,-20.7195,1.1261,0,0,.0085],[-6.3739,-20.8662,1.1208,0,0,.008],[-6.6824,-21.0147,1.1158,0,0,.0075],[-6.9902,-21.1647,1.1111,0,0,.0071],[-7.2973,-21.3162,1.1067,0,0,.0067],[-7.6037,-21.4691,1.1025,0,0,.0063],[-7.9094,-21.6232,1.0987,0,0,.0059],[-8.2145,-21.7786,1.0951,0,0,.0055],[-8.5191,-21.9351,1.0917,0,0,.0052],[-8.8231,-22.0927,1.0886,0,0,.0048],[-9.1266,-22.2512,1.0857,0,0,.0045],[-9.4297,-22.4106,1.083,0,0,.0042],[-9.7323,-22.5708,1.0806,0,0,.0039],[-10.0345,-22.7318,1.0784,0,0,.0035],[-10.3363,-22.8935,1.0765,0,0,.0032],[-10.6378,-23.0557,1.0747,0,0,.0029],[-10.939,-23.2186,1.0732,0,0,.0026],[-11.24,-23.3819,1.072,0,0,.0023],[-11.5408,-23.5455,1.0709,0,0,.002],[-11.8413,-23.7096,1.0701,0,0,.0017],[-12.1417,-23.8739,1.0695,0,0,.0014],[-12.4421,-24.0384,1.0692,0,0,.0011],[-12.7423,-24.203,1.0691,0,0,8e-4],[-13.0425,-24.3676,1.0692,0,0,5e-4],[-13.3428,-24.5322,1.0696,0,0,1e-4],[-13.643,-24.6968,1.0702,0,0,-2e-4],[-13.9434,-24.8612,1.0711,0,0,-5e-4],[-14.2439,-25.0253,1.0723,0,0,-8e-4],[-14.5446,-25.1891,1.0737,0,0,-.0012],[-14.8455,-25.3525,1.0753,0,0,-.0015],[-15.1467,-25.5154,1.0772,0,0,-.0019],[-15.4481,-25.6778,1.0794,0,0,-.0022],[-15.7499,-25.8396,1.0819,0,0,-.0026],[-16.0521,-26.0006,1.0847,0,0,-.003],[-16.3548,-26.1608,1.0878,0,0,-.0033],[-16.6579,-26.32,1.0912,0,0,-.0037],[-16.9615,-26.4783,1.0949,0,0,-.0041],[-17.2657,-26.6355,1.0989,0,0,-.0045],[-17.5705,-26.7915,1.1033,0,0,-.005],[-17.876,-26.9461,1.108,0,0,-.0054],[-18.1822,-27.0994,1.1132,0,0,-.0059],[-18.4892,-27.2511,1.1186,0,0,-.0063],[-18.7969,-27.4012,1.1245,0,0,-.0068],[-19.1055,-27.5495,1.1307,0,0,-.0073],[-19.4151,-27.6959,1.1374,0,0,-.0078],[-19.7256,-27.8403,1.1445,0,0,-.0084],[-20.0371,-27.9824,1.1521,0,0,-.0089],[-20.3496,-28.1223,1.1602,0,0,-.0095],[-20.6632,-28.2597,1.1687,0,0,-.0101],[-20.978,-28.3944,1.1779,0,0,-.0108],[-21.294,-28.5263,1.1876,0,0,-.0115],[-21.6112,-28.6552,1.198,0,0,-.0122],[-21.9297,-28.7809,1.2089,0,0,-.013],[-22.2496,-28.9031,1.2206,0,0,-.0138],[-22.5708,-29.0216,1.2328,0,0,-.0147],[-22.8934,-29.1362,1.246,0,0,-.0156],[-23.2175,-29.2467,1.2598,0,0,-.0165],[-23.5431,-29.3527,1.2746,0,0,-.0175],[-23.8701,-29.454,1.2902,0,0,-.0186],[-24.1987,-29.5502,1.3067,0,0,-.0197],[-24.5288,-29.6411,1.3242,0,0,-.0209],[-24.8604,-29.7264,1.3425,0,0,-.0221],[-25.1935,-29.8055,1.3621,0,0,-.0234],[-25.5281,-29.8783,1.3826,0,0,-.0247],[-25.864,-29.9443,1.4043,0,0,-.0261],[-26.2013,-30.0031,1.4271,0,0,-.0275],[-26.5398,-30.0543,1.4512,0,0,-.029],[-26.8794,-30.0974,1.4765,0,0,-.0306],[-27.22,-30.1321,1.5031,0,0,-.0322],[-27.5614,-30.1578,1.5308,0,0,-.0339],[-27.9033,-30.1741,1.5591,0,0,-.0354],[-28.2456,-30.1809,1.588,0,0,-.0368],[-28.5879,-30.1778,1.6172,0,0,-.0379],[-28.93,-30.1648,1.6464,0,0,-.0387],[-29.2716,-30.1418,1.6753,0,0,-.0391],[-29.6123,-30.1089,1.7037,0,0,-.0392],[-29.952,-30.0663,1.7315,0,0,-.0388],[-30.2904,-30.0142,1.7583,0,0,-.0382],[-30.6272,-29.953,1.7842,0,0,-.0373],[-30.9623,-29.883,1.8091,0,0,-.0361],[-31.2956,-29.8046,1.8328,0,0,-.0348],[-31.6268,-29.7182,1.8552,0,0,-.0334],[-31.9561,-29.6243,1.8765,0,0,-.0318],[-32.2832,-29.5233,1.8965,0,0,-.0302],[-32.6082,-29.4157,1.9153,0,0,-.0285],[-32.9311,-29.3019,1.933,0,0,-.0269],[-33.2519,-29.1822,1.9496,0,0,-.0253],[-33.5706,-29.0572,1.9652,0,0,-.0237],[-33.8873,-28.927,1.9799,0,0,-.0223],[-34.2021,-28.7922,1.9937,0,0,-.0209],[-34.5148,-28.653,2.0068,0,0,-.0197],[-34.8258,-28.5095,2.0192,0,0,-.0185],[-35.1348,-28.3622,2.031,0,0,-.0175],[-35.4421,-28.2112,2.0423,0,0,-.0166],[-35.7477,-28.0567,2.0532,0,0,-.0158],[-36.0515,-27.8988,2.0637,0,0,-.0151],[-36.3536,-27.7377,2.074,0,0,-.0145],[-36.6541,-27.5735,2.0839,0,0,-.0141],[-36.9529,-27.4063,2.0936,0,0,-.0136],[-37.25,-27.2362,2.1031,0,0,-.0133],[-37.5455,-27.0632,2.1126,0,0,-.013],[-37.8394,-26.8874,2.1219,0,0,-.0128],[-38.1316,-26.7089,2.1311,0,0,-.0126],[-38.4221,-26.5277,2.1402,0,0,-.0124],[-38.711,-26.3439,2.1493,0,0,-.0123],[-38.9981,-26.1574,2.1584,0,0,-.0122],[-39.2836,-25.9684,2.1675,0,0,-.0122],[-39.5673,-25.7767,2.1766,0,0,-.0122],[-39.8493,-25.5825,2.1856,0,0,-.0122],[-40.1295,-25.3857,2.1947,0,0,-.0122],[-40.4079,-25.1864,2.2038,0,0,-.0122],[-40.6845,-24.9845,2.2129,0,0,-.0122],[-40.9593,-24.7802,2.222,0,0,-.0122],[-41.2322,-24.5734,2.2311,0,0,-.0122],[-41.5031,-24.3641,2.2403,0,0,-.0122],[-41.7722,-24.1523,2.2494,0,0,-.0122],[-42.0393,-23.938,2.2586,0,0,-.0122],[-42.3044,-23.7214,2.2677,0,0,-.0123],[-42.5676,-23.5023,2.2769,0,0,-.0123],[-42.8287,-23.2808,2.2861,0,0,-.0123],[-43.0877,-23.0569,2.2954,0,0,-.0123],[-43.3447,-22.8306,2.3046,0,0,-.0123],[-43.5996,-22.602,2.314,0,0,-.0124],[-43.8523,-22.371,2.3233,0,0,-.0124],[-44.1029,-22.1376,2.3328,0,0,-.0125],[-44.3512,-21.9019,2.3424,0,0,-.0126],[-44.5973,-21.6638,2.352,0,0,-.0127],[-44.8411,-21.4234,2.3618,0,0,-.0128],[-45.0825,-21.1806,2.3716,0,0,-.0129],[-45.3216,-20.9354,2.3816,0,0,-.013],[-45.5581,-20.6879,2.3917,0,0,-.0132],[-45.7922,-20.438,2.4019,0,0,-.0133],[-46.0238,-20.1858,2.4122,0,0,-.0135],[-46.2527,-19.9312,2.4228,0,0,-.0137],[-46.4789,-19.6742,2.4336,0,0,-.0139],[-46.7024,-19.4147,2.4446,0,0,-.0141],[-46.923,-19.1529,2.4559,0,0,-.0144],[-47.1407,-18.8886,2.4673,0,0,-.0147],[-47.3553,-18.6218,2.4791,0,0,-.0151],[-47.5668,-18.3525,2.4911,0,0,-.0154],[-47.7751,-18.0808,2.5035,0,0,-.0157],[-47.98,-17.8065,2.5161,0,0,-.0161],[-48.1815,-17.5296,2.5293,0,0,-.0165],[-48.3793,-17.2502,2.5428,0,0,-.017],[-48.5734,-16.9681,2.5566,0,0,-.0175],[-48.7635,-16.6834,2.571,0,0,-.0181],[-48.9496,-16.396,2.5857,0,0,-.0186],[-49.1315,-16.1059,2.6011,0,0,-.0192],[-49.309,-15.8131,2.6169,0,0,-.0198],[-49.4818,-15.5175,2.6333,0,0,-.0205],[-49.6498,-15.2192,2.6503,0,0,-.0212],[-49.8128,-14.9181,2.6681,0,0,-.022],[-49.9704,-14.6141,2.6866,0,0,-.0228],[-50.1225,-14.3074,2.7059,0,0,-.0238],[-50.2687,-13.9978,2.7261,0,0,-.0248],[-50.4086,-13.6853,2.7468,0,0,-.0258],[-50.5422,-13.3701,2.7682,0,0,-.0268],[-50.669,-13.052,2.7901,0,0,-.0278],[-50.7888,-12.7313,2.8126,0,0,-.0286],[-50.9015,-12.4081,2.8352,0,0,-.0294],[-51.0069,-12.0823,2.8581,0,0,-.03],[-51.1048,-11.7542,2.8809,0,0,-.0304],[-51.1952,-11.424,2.9037,0,0,-.0306],[-51.278,-11.0919,2.9262,0,0,-.0306],[-51.3534,-10.7579,2.9485,0,0,-.0305],[-51.4212,-10.4223,2.9703,0,0,-.0303],[-51.4817,-10.0853,2.9915,0,0,-.0298],[-51.535,-9.7471,3.0121,0,0,-.0292],[-51.5812,-9.4079,3.0319,0,0,-.0285],[-51.6206,-9.0678,3.0511,0,0,-.0276],[-51.6535,-8.727,3.0695,0,0,-.0267],[-51.68,-8.3857,3.087,0,0,-.0257],[-51.7004,-8.0439,3.1037,0,0,-.0246],[-51.7151,-7.7018,3.1197,0,0,-.0235],[-51.7241,-7.3595,3.1349,0,0,-.0225],[-51.7279,-7.0172,3.1495,0,0,-.0214],[-51.7267,-6.6748,3.1633,0,0,-.0204],[-51.7207,-6.3325,3.1765,0,0,-.0195],[-51.71,-5.9902,3.1891,0,0,-.0185],[-51.695,-5.6482,3.201,0,0,-.0177],[-51.6759,-5.3063,3.2125,0,0,-.0168],[-51.6528,-4.9647,3.2235,0,0,-.0161],[-51.6258,-4.6233,3.2341,0,0,-.0154],[-51.5952,-4.2823,3.2443,0,0,-.0147],[-51.5612,-3.9416,3.2541,0,0,-.0141],[-51.5237,-3.6013,3.2637,0,0,-.0136],[-51.4829,-3.2613,3.273,0,0,-.0132],[-51.439,-2.9217,3.2821,0,0,-.0128],[-51.3919,-2.5826,3.291,0,0,-.0125],[-51.3418,-2.2439,3.2998,0,0,-.0122],[-51.2887,-1.9056,3.3083,0,0,-.0119],[-51.2327,-1.5678,3.3168,0,0,-.0117],[-51.1739,-1.2305,3.3251,0,0,-.0115],[-51.1122,-.8937,3.3333,0,0,-.0113],[-51.0477,-.5574,3.3415,0,0,-.0112],[-50.9805,-.2217,3.3496,0,0,-.011],[-50.9106,.1135,3.3576,0,0,-.0109],[-50.838,.4481,3.3656,0,0,-.0108],[-50.7627,.7822,3.3736,0,0,-.0108],[-50.6847,1.1156,3.3815,0,0,-.0107],[-50.6041,1.4483,3.3894,0,0,-.0107],[-50.5209,1.7805,3.3973,0,0,-.0106],[-50.435,2.1119,3.4051,0,0,-.0106],[-50.3466,2.4427,3.413,0,0,-.0105],[-50.2555,2.7728,3.4207,0,0,-.0105],[-50.1619,3.1022,3.4285,0,0,-.0105],[-50.0657,3.4308,3.4362,0,0,-.0104],[-49.967,3.7586,3.444,0,0,-.0104],[-49.8658,4.0857,3.4518,0,0,-.0104],[-49.762,4.412,3.4596,0,0,-.0104],[-49.6557,4.7375,3.4673,0,0,-.0104],[-49.5468,5.0622,3.4751,0,0,-.0104],[-49.4355,5.3859,3.4829,0,0,-.0104],[-49.3216,5.7089,3.4907,0,0,-.0104],[-49.2052,6.0309,3.4985,0,0,-.0104],[-49.0862,6.352,3.5064,0,0,-.0105],[-48.9648,6.6721,3.5143,0,0,-.0105],[-48.8408,6.9913,3.5223,0,0,-.0105],[-48.7143,7.3095,3.5303,0,0,-.0106],[-48.5853,7.6266,3.5383,0,0,-.0106],[-48.4537,7.9427,3.5463,0,0,-.0107],[-48.3196,8.2578,3.5545,0,0,-.0108],[-48.183,8.5717,3.5627,0,0,-.0108],[-48.0437,8.8846,3.5709,0,0,-.0109],[-47.9019,9.1962,3.5793,0,0,-.011],[-47.7576,9.5067,3.5877,0,0,-.0111],[-47.6106,9.8159,3.5963,0,0,-.0112],[-47.4609,10.1239,3.605,0,0,-.0113],[-47.3086,10.4306,3.6138,0,0,-.0115],[-47.1536,10.7359,3.6228,0,0,-.0116],[-46.9959,11.0398,3.6319,0,0,-.0118],[-46.8355,11.3423,3.6411,0,0,-.012],[-46.6723,11.6433,3.6505,0,0,-.0122],[-46.5062,11.9427,3.6601,0,0,-.0124],[-46.3374,12.2406,3.6699,0,0,-.0126],[-46.1656,12.5368,3.6798,0,0,-.0128],[-45.9909,12.8313,3.69,0,0,-.0131],[-45.8133,13.124,3.7003,0,0,-.0133],[-45.6326,13.4149,3.7109,0,0,-.0136],[-45.4489,13.7038,3.7218,0,0,-.0139],[-45.2621,13.9907,3.7328,0,0,-.0142],[-45.0721,14.2756,3.7442,0,0,-.0145],[-44.879,14.5583,3.7558,0,0,-.0148],[-44.6826,14.8388,3.7677,0,0,-.0152],[-44.4828,15.1169,3.78,0,0,-.0156],[-44.2798,15.3926,3.7928,0,0,-.016],[-44.0732,15.6657,3.8058,0,0,-.0165],[-43.8631,15.936,3.8192,0,0,-.017],[-43.6495,16.2036,3.8331,0,0,-.0175],[-43.4322,16.4682,3.8474,0,0,-.018],[-43.2111,16.7297,3.8622,0,0,-.0186],[-42.9863,16.9879,3.8774,0,0,-.0192],[-42.7576,17.2427,3.8932,0,0,-.0198],[-42.5249,17.4939,3.9092,0,0,-.0204],[-42.2883,17.7413,3.9258,0,0,-.021],[-42.0476,17.9848,3.9426,0,0,-.0216],[-41.8029,18.2243,3.9598,0,0,-.0221],[-41.5541,18.4595,3.977,0,0,-.0226],[-41.3013,18.6905,3.9943,0,0,-.0229],[-41.0446,18.917,4.0116,0,0,-.0231],[-40.784,19.1391,4.0288,0,0,-.0232],[-40.5196,19.3566,4.0458,0,0,-.0232],[-40.2516,19.5696,4.0626,0,0,-.0231],[-39.98,19.7781,4.0791,0,0,-.0228],[-39.7049,19.982,4.0952,0,0,-.0225],[-39.4266,20.1815,4.1109,0,0,-.0221],[-39.1452,20.3765,4.1261,0,0,-.0216],[-38.8609,20.5672,4.1408,0,0,-.021],[-38.5737,20.7536,4.155,0,0,-.0204],[-38.2839,20.9359,4.1687,0,0,-.0197],[-37.9915,21.1142,4.1819,0,0,-.0191],[-37.6969,21.2886,4.1945,0,0,-.0184],[-37.4,21.4592,4.2066,0,0,-.0176],[-37.1011,21.6261,4.2183,0,0,-.017],[-36.8002,21.7895,4.2295,0,0,-.0163],[-36.4975,21.9495,4.2403,0,0,-.0156],[-36.193,22.1062,4.2506,0,0,-.015],[-35.8869,22.2597,4.2604,0,0,-.0144],[-35.5793,22.4101,4.2699,0,0,-.0138],[-35.2703,22.5576,4.279,0,0,-.0132],[-34.96,22.7022,4.2878,0,0,-.0127],[-34.6483,22.844,4.2962,0,0,-.0122],[-34.3355,22.9832,4.3043,0,0,-.0117],[-34.0215,23.1198,4.3122,0,0,-.0113],[-33.7065,23.2539,4.3198,0,0,-.0109],[-33.3904,23.3856,4.3272,0,0,-.0105],[-33.0734,23.515,4.3344,0,0,-.0102],[-32.7554,23.642,4.3413,0,0,-.0099],[-32.4366,23.7668,4.3481,0,0,-.0096],[-32.1169,23.8894,4.3547,0,0,-.0093],[-31.7964,24.0099,4.3611,0,0,-.0091],[-31.4751,24.1283,4.3673,0,0,-.0088],[-31.1531,24.2447,4.3734,0,0,-.0086],[-30.8303,24.3592,4.3794,0,0,-.0084],[-30.5069,24.4717,4.3852,0,0,-.0082],[-30.1829,24.5822,4.3909,0,0,-.008],[-29.8582,24.691,4.3964,0,0,-.0078],[-29.5329,24.7979,4.4019,0,0,-.0076],[-29.207,24.903,4.4072,0,0,-.0075],[-28.8806,25.0064,4.4124,0,0,-.0073],[-28.5537,25.1081,4.4175,0,0,-.0071],[-28.2262,25.2081,4.4225,0,0,-.007],[-27.8982,25.3064,4.4274,0,0,-.0068],[-27.5697,25.4032,4.4322,0,0,-.0067],[-27.2408,25.4983,4.4369,0,0,-.0065],[-26.9114,25.5919,4.4414,0,0,-.0064],[-26.5817,25.684,4.4459,0,0,-.0063],[-26.2514,25.7746,4.4503,0,0,-.0061],[-25.9208,25.8638,4.4545,0,0,-.006],[-25.5899,25.9515,4.4587,0,0,-.0059],[-25.2585,26.0378,4.4628,0,0,-.0057],[-24.9268,26.1228,4.4668,0,0,-.0056],[-24.5948,26.2064,4.4707,0,0,-.0055],[-24.2624,26.2888,4.4745,0,0,-.0053],[-23.9298,26.3698,4.4783,0,0,-.0052],[-23.5968,26.4496,4.4819,0,0,-.0051],[-23.2635,26.5282,4.4855,0,0,-.005],[-22.9299,26.6055,4.489,0,0,-.0049],[-22.5961,26.6817,4.4925,0,0,-.0048],[-22.262,26.7567,4.4958,0,0,-.0047],[-21.9277,26.8306,4.4992,0,0,-.0046],[-21.5931,26.9034,4.5024,0,0,-.0045],[-21.2583,26.9751,4.5056,0,0,-.0044],[-20.9232,27.0457,4.5087,0,0,-.0043],[-20.588,27.1153,4.5117,0,0,-.0042],[-20.2525,27.1839,4.5147,0,0,-.0042],[-19.9168,27.2514,4.5176,0,0,-.0041],[-19.5809,27.318,4.5205,0,0,-.004],[-19.2449,27.3836,4.5232,0,0,-.0039],[-18.9086,27.4482,4.526,0,0,-.0038],[-18.5722,27.5119,4.5287,0,0,-.0037],[-18.2356,27.5747,4.5313,0,0,-.0037],[-17.8988,27.6367,4.5339,0,0,-.0036],[-17.5619,27.6977,4.5365,0,0,-.0035],[-17.2248,27.7579,4.5389,0,0,-.0035],[-16.8876,27.8172,4.5414,0,0,-.0034],[-16.5502,27.8757,4.5438,0,0,-.0033],[-16.2127,27.9334,4.5461,0,0,-.0033],[-15.8751,27.9903,4.5484,0,0,-.0032],[-15.5373,28.0464,4.5507,0,0,-.0032],[-15.1994,28.1017,4.5529,0,0,-.0031],[-14.8613,28.1563,4.5551,0,0,-.003],[-14.5232,28.2102,4.5572,0,0,-.003],[-14.1849,28.2633,4.5593,0,0,-.0029],[-13.8465,28.3157,4.5614,0,0,-.0029],[-13.5081,28.3674,4.5634,0,0,-.0028],[-13.1695,28.4184,4.5653,0,0,-.0027],[-12.8308,28.4688,4.5673,0,0,-.0027],[-12.492,28.5185,4.5691,0,0,-.0026],[-12.1531,28.5676,4.571,0,0,-.0026],[-11.8142,28.616,4.5728,0,0,-.0025],[-11.4751,28.6638,4.5746,0,0,-.0025],[-11.136,28.711,4.5763,0,0,-.0024],[-10.7967,28.7577,4.578,0,0,-.0024],[-10.4574,28.8037,4.5797,0,0,-.0023],[-10.1181,28.8492,4.5813,0,0,-.0023],[-9.7786,28.8941,4.5829,0,0,-.0022],[-9.4391,28.9385,4.5844,0,0,-.0022],[-9.0995,28.9823,4.586,0,0,-.0021],[-8.7598,29.0256,4.5874,0,0,-.0021],[-8.4201,29.0685,4.5889,0,0,-.002],[-8.0803,29.1108,4.5903,0,0,-.002],[-7.7405,29.1526,4.5916,0,0,-.0019],[-7.4006,29.194,4.593,0,0,-.0019],[-7.0606,29.2349,4.5943,0,0,-.0018],[-6.7206,29.2754,4.5955,0,0,-.0018],[-6.3806,29.3155,4.5967,0,0,-.0017],[-6.0405,29.3551,4.5979,0,0,-.0017],[-5.7003,29.3943,4.5991,0,0,-.0016],[-5.3601,29.4331,4.6002,0,0,-.0016],[-5.0199,29.4716,4.6013,0,0,-.0015],[-4.6796,29.5097,4.6023,0,0,-.0015],[-4.3393,29.5474,4.6033,0,0,-.0014],[-3.9989,29.5848,4.6042,0,0,-.0014],[-3.6585,29.6218,4.6052,0,0,-.0013],[-3.3181,29.6586,4.606,0,0,-.0013],[-2.9776,29.695,4.6069,0,0,-.0012],[-2.6371,29.7312,4.6077,0,0,-.0012],[-2.2966,29.767,4.6084,0,0,-.0011],[-1.956,29.8026,4.6091,0,0,-.0011],[-1.6154,29.838,4.6098,0,0,-.001],[-1.2748,29.8731,4.6104,0,0,-.001],[-.9342,29.9081,4.6111,0,0,-9e-4],[-.5936,29.9428,4.6117,0,0,-9e-4],[-.2529,29.9772,4.6123,0,0,-8e-4]],splits:[1.8583333333333292,3.5333333333333234,5.208333333333382,6.883333333333465,8.550000000000155,10.22500000000006,11.899999999999965,13.57499999999987,15.249999999999774,16.92499999999968,18.599999999999586,20.27499999999949,21.941666666666062,23.616666666665967,25.291666666665872,26.966666666665777,28.64166666666568,30.316666666665586,31.99166666666549,33.65833333333207,35.33333333333197,37.008333333331876,38.67499999999845,40.34999999999835]},{t:44.2166666666648,trace:[[0,30,-1.6116,0,0,0],[.0367,30.0015,-1.6116,0,.0422,0],[.1187,30.0049,-1.612,0,.0896,0],[.2468,30.0101,-1.6126,0,.1208,1e-4],[.4196,30.0173,-1.6136,0,.1578,2e-4],[.6356,30.0266,-1.6146,0,.2066,3e-4],[.8473,30.0358,-1.6155,0,.245,5e-4],[1.1377,30.0487,-1.6165,0,.2779,8e-4],[1.4635,30.0635,-1.6173,0,.2872,9e-4],[1.8031,30.0793,-1.618,0,.2656,.0011],[2.1448,30.0953,-1.6188,0,.221,.0011],[2.4867,30.1117,-1.6196,0,.1642,.0011],[2.8287,30.1283,-1.6204,0,.1043,.0011],[3.1707,30.1452,-1.6214,0,.0513,.0011],[3.5697,30.1654,-1.6227,0,.0132,.0012],[3.9116,30.183,-1.6238,0,-.0011,.0013],[4.2536,30.201,-1.6249,0,-.0052,.0014],[4.5955,30.2194,-1.6259,0,-.0047,.0015],[4.9374,30.2382,-1.6268,0,-.003,.0014],[5.2793,30.2573,-1.6276,0,-.0014,.0014],[5.6211,30.2766,-1.6282,0,-4e-4,.0012],[5.963,30.2962,-1.6287,0,0,.0011],[6.3048,30.316,-1.6291,0,2e-4,9e-4],[6.6466,30.3359,-1.6293,0,1e-4,7e-4],[6.9885,30.3559,-1.6294,0,1e-4,5e-4],[7.3303,30.3759,-1.6293,0,0,3e-4],[7.6721,30.3959,-1.6292,0,0,1e-4],[8.0139,30.4159,-1.6289,0,0,0],[8.3558,30.4359,-1.6286,0,0,-2e-4],[8.6976,30.4557,-1.6282,0,0,-3e-4],[9.0395,30.4753,-1.6277,0,0,-5e-4],[9.3813,30.4948,-1.6271,0,0,-6e-4],[9.7232,30.5142,-1.6264,0,0,-7e-4],[10.0651,30.5333,-1.6257,0,0,-8e-4],[10.4069,30.5521,-1.625,0,0,-9e-4],[10.7488,30.5707,-1.6241,0,0,-.001],[11.0908,30.5891,-1.6233,0,0,-.001],[11.4327,30.6071,-1.6223,0,0,-.0011],[11.7747,30.6248,-1.6214,0,0,-.0012],[12.1166,30.6422,-1.6204,0,0,-.0012],[12.4586,30.6593,-1.6193,0,0,-.0013],[12.8006,30.676,-1.6182,0,0,-.0014],[13.1426,30.6923,-1.6171,0,0,-.0014],[13.4847,30.7083,-1.6158,0,0,-.0015],[13.8267,30.7238,-1.6146,0,0,-.0015],[14.1688,30.7389,-1.6133,0,0,-.0016],[14.5109,30.7536,-1.6119,0,0,-.0017],[14.853,30.7678,-1.6105,0,0,-.0017],[15.1951,30.7816,-1.6091,0,0,-.0018],[15.5373,30.7948,-1.6076,0,0,-.0019],[15.8795,30.8075,-1.606,0,0,-.0019],[16.2217,30.8198,-1.6044,0,0,-.002],[16.5639,30.8314,-1.6027,0,0,-.0021],[16.9061,30.8425,-1.6009,0,0,-.0022],[17.2483,30.853,-1.5991,0,0,-.0023],[17.5906,30.8629,-1.5973,0,0,-.0023],[17.9329,30.8721,-1.5953,0,0,-.0024],[18.2752,30.8807,-1.5934,0,0,-.0025],[18.6175,30.8886,-1.5913,0,0,-.0026],[18.9599,30.8958,-1.5892,0,0,-.0027],[19.3022,30.9023,-1.587,0,0,-.0028],[19.6446,30.9081,-1.5847,0,0,-.0029],[19.9869,30.9131,-1.5823,0,0,-.003],[20.3293,30.9172,-1.5799,0,0,-.0031],[20.6717,30.9206,-1.5773,0,0,-.0032],[21.0141,30.9231,-1.5747,0,0,-.0033],[21.3565,30.9247,-1.5721,0,0,-.0034],[21.6989,30.9253,-1.5693,0,0,-.0035],[22.0413,30.9251,-1.5664,0,0,-.0036],[22.3837,30.9239,-1.5635,0,0,-.0037],[22.7261,30.9217,-1.5604,0,0,-.0038],[23.0685,30.9184,-1.5573,0,0,-.004],[23.4109,30.9141,-1.554,0,0,-.0041],[23.7533,30.9086,-1.5507,0,0,-.0042],[24.0956,30.9021,-1.5473,0,0,-.0043],[24.438,30.8944,-1.5437,0,0,-.0045],[24.7802,30.8854,-1.54,0,0,-.0046],[25.1225,30.8752,-1.5362,0,0,-.0048],[25.4647,30.8638,-1.5323,0,0,-.0049],[25.8069,30.851,-1.5283,0,0,-.0051],[26.149,30.8368,-1.5242,0,0,-.0052],[26.4911,30.8213,-1.5199,0,0,-.0054],[26.833,30.8043,-1.5155,0,0,-.0056],[27.175,30.7858,-1.5109,0,0,-.0057],[27.5168,30.7657,-1.5062,0,0,-.0059],[27.8016,30.7478,-1.5021,0,0,-.0061],[28.1432,30.7247,-1.4971,0,0,-.0063],[28.4847,30.7,-1.4919,0,0,-.0065],[28.8261,30.6735,-1.4866,0,0,-.0067],[29.1673,30.6452,-1.4811,0,0,-.0069],[29.5084,30.6151,-1.4754,0,0,-.0071],[29.8493,30.583,-1.4695,0,0,-.0074],[30.19,30.549,-1.4634,0,0,-.0076],[30.5305,30.5129,-1.457,0,0,-.0079],[30.8708,30.4746,-1.4505,0,0,-.0082],[31.2108,30.4341,-1.4436,0,0,-.0085],[31.5505,30.3913,-1.4365,0,0,-.0088],[31.8899,30.3462,-1.4292,0,0,-.0092],[32.229,30.2986,-1.4216,0,0,-.0095],[32.5677,30.2484,-1.4137,0,0,-.0098],[32.906,30.1956,-1.4054,0,0,-.0102],[33.2439,30.14,-1.3968,0,0,-.0106],[33.5812,30.0815,-1.3878,0,0,-.0111],[33.9181,30.0201,-1.3785,0,0,-.0115],[34.2543,29.9555,-1.3689,0,0,-.012],[34.59,29.8878,-1.3589,0,0,-.0124],[34.9249,29.8167,-1.3484,0,0,-.0129],[35.2591,29.7422,-1.3374,0,0,-.0135],[35.5925,29.664,-1.3259,0,0,-.0141],[35.9249,29.582,-1.3139,0,0,-.0147],[36.2564,29.4962,-1.3013,0,0,-.0154],[36.5867,29.4062,-1.2883,0,0,-.0161],[36.9159,29.312,-1.2746,0,0,-.0168],[37.2438,29.2133,-1.2604,0,0,-.0175],[37.5702,29.11,-1.2453,0,0,-.0183],[37.8951,29.0019,-1.2294,0,0,-.0192],[38.2182,28.8887,-1.2129,0,0,-.0201],[38.5394,28.7702,-1.1954,0,0,-.0211],[38.8586,28.6463,-1.1773,0,0,-.0222],[39.1755,28.5166,-1.1583,0,0,-.0233],[39.4899,28.381,-1.1384,0,0,-.0243],[39.8015,28.2393,-1.1178,0,0,-.0254],[40.1102,28.0912,-1.0961,0,0,-.0266],[40.4157,27.9366,-1.0739,0,0,-.0277],[40.7177,27.7753,-1.0511,0,0,-.0288],[41.0159,27.6072,-1.0279,0,0,-.0297],[41.3102,27.4323,-1.0045,0,0,-.0305],[41.6003,27.2505,-.9808,0,0,-.0311],[41.8861,27.062,-.9573,0,0,-.0314],[42.1673,26.8667,-.9337,0,0,-.0316],[42.4439,26.6649,-.9104,0,0,-.0317],[42.7157,26.4567,-.8874,0,0,-.0316],[42.9826,26.2423,-.8649,0,0,-.0313],[43.2446,26.0219,-.843,0,0,-.0308],[43.5016,25.7958,-.8217,0,0,-.0302],[43.7538,25.5642,-.8011,0,0,-.0294],[44.001,25.3274,-.781,0,0,-.0286],[44.2435,25.0857,-.7616,0,0,-.0277],[44.4812,24.8392,-.7431,0,0,-.0268],[44.7142,24.5884,-.7251,0,0,-.0259],[44.9426,24.3333,-.7079,0,0,-.025],[45.1665,24.0743,-.6914,0,0,-.024],[45.3861,23.8116,-.6755,0,0,-.0231],[45.6014,23.5454,-.6602,0,0,-.0222],[45.8126,23.2759,-.6454,0,0,-.0213],[46.0197,23.0033,-.6312,0,0,-.0205],[46.2229,22.7277,-.6175,0,0,-.0197],[46.4223,22.4493,-.6042,0,0,-.0191],[46.6179,22.1683,-.5913,0,0,-.0184],[46.8098,21.8848,-.5788,0,0,-.0178],[46.9981,21.5988,-.5666,0,0,-.0173],[47.1829,21.3106,-.5546,0,0,-.0168],[47.3642,21.0201,-.5429,0,0,-.0164],[47.5421,20.7276,-.5313,0,0,-.016],[47.7166,20.4329,-.5199,0,0,-.0157],[47.8877,20.1363,-.5087,0,0,-.0155],[48.0554,19.8378,-.4976,0,0,-.0152],[48.2198,19.5375,-.4866,0,0,-.015],[48.3808,19.2353,-.4756,0,0,-.0149],[48.5386,18.9314,-.4647,0,0,-.0148],[48.693,18.6258,-.4537,0,0,-.0147],[48.844,18.3185,-.4426,0,0,-.0147],[48.9917,18.0096,-.4316,0,0,-.0147],[49.1359,17.6991,-.4204,0,0,-.0148],[49.2766,17.3869,-.4091,0,0,-.0149],[49.4138,17.0732,-.3977,0,0,-.015],[49.5474,16.758,-.3862,0,0,-.0151],[49.6774,16.4412,-.3746,0,0,-.0152],[49.8038,16.123,-.3626,0,0,-.0154],[49.9263,15.8033,-.3505,0,0,-.0157],[50.045,15.4821,-.3382,0,0,-.0159],[50.1597,15.1595,-.3255,0,0,-.0162],[50.2704,14.8355,-.3127,0,0,-.0165],[50.3769,14.5101,-.2995,0,0,-.0169],[50.4792,14.1833,-.286,0,0,-.0172],[50.577,13.8552,-.2721,0,0,-.0177],[50.6703,13.5258,-.2575,0,0,-.0182],[50.7589,13.195,-.2427,0,0,-.0187],[50.8426,12.863,-.2272,0,0,-.0193],[50.9211,12.5298,-.2112,0,0,-.02],[50.9944,12.1953,-.1946,0,0,-.0207],[51.0622,11.8597,-.1771,0,0,-.0215],[51.1241,11.523,-.1589,0,0,-.0223],[51.18,11.1852,-.1395,0,0,-.0233],[51.2295,10.8464,-.1192,0,0,-.0245],[51.2721,10.5067,-.0977,0,0,-.0258],[51.3076,10.1662,-.0748,0,0,-.0272],[51.3354,9.8249,-.0508,0,0,-.0288],[51.355,9.4831,-.0248,0,0,-.0305],[51.366,9.141,.003,0,0,-.0325],[51.3676,8.7986,.0337,0,0,-.0348],[51.359,8.4564,.0675,0,0,-.0376],[51.3391,8.1147,.1043,0,0,-.041],[51.3069,7.774,.1452,0,-1e-4,-.0449],[51.2612,7.4348,.1892,0,-1e-4,-.0494],[51.2009,7.0979,.237,0,-1e-4,-.054],[51.125,6.7642,.2881,0,-1e-4,-.0589],[51.0324,6.4348,.3421,0,-1e-4,-.0636],[50.9225,6.1108,.3989,0,-1e-4,-.0681],[50.7947,5.7935,.4569,0,-1e-4,-.0721],[50.6488,5.4841,.516,0,-1e-4,-.0754],[50.485,5.1837,.575,0,0,-.0777],[50.3038,4.8936,.6337,0,0,-.079],[50.1059,4.6145,.6912,0,0,-.0793],[49.8923,4.3474,.7468,0,0,-.0787],[49.6639,4.0926,.8002,0,0,-.0771],[49.4222,3.8505,.8507,0,1e-4,-.0748],[49.1683,3.621,.898,0,1e-4,-.0716],[48.9037,3.4041,.9419,0,1e-4,-.0679],[48.6296,3.1992,.9822,0,1e-4,-.0637],[48.3472,3.0058,1.0191,0,1e-4,-.0591],[48.0577,2.8232,1.0524,0,1e-4,-.0543],[47.7621,2.6506,1.0823,0,1e-4,-.0495],[47.4612,2.4872,1.1089,0,1e-4,-.0448],[47.156,2.3322,1.1325,0,1e-4,-.0402],[46.8471,2.1847,1.1532,0,0,-.0358],[46.535,2.0439,1.1713,0,0,-.0316],[46.2203,1.909,1.187,0,0,-.0278],[45.9034,1.7793,1.2004,0,0,-.0242],[45.5848,1.654,1.2118,0,0,-.0209],[45.2646,1.5326,1.2215,0,0,-.018],[44.9433,1.4144,1.2295,0,0,-.0153],[44.6209,1.299,1.2361,0,0,-.0129],[44.2977,1.1859,1.2415,0,0,-.0107],[43.9739,1.0746,1.2458,0,0,-.0088],[43.6496,.9648,1.2491,0,0,-.0071],[43.2707,.8382,1.2519,0,0,-.0054],[42.9456,.7306,1.2535,0,0,-.0042],[42.6204,.6236,1.2545,0,0,-.0031],[42.295,.517,1.2549,0,0,-.0021],[41.9695,.4106,1.2549,0,0,-.0013],[41.6441,.3042,1.2544,0,0,-5e-4],[41.3186,.1977,1.2534,0,0,1e-4],[40.9933,.0909,1.2521,0,0,7e-4],[40.6681,-.0163,1.2504,0,0,.0013],[40.3431,-.124,1.2484,0,0,.0018],[40.0183,-.2323,1.2459,0,0,.0023],[39.6937,-.3414,1.243,0,0,.0028],[39.3694,-.4514,1.2398,0,0,.0033],[39.0455,-.5624,1.2361,0,0,.0038],[38.722,-.6746,1.232,0,0,.0044],[38.3989,-.788,1.2274,0,0,.0049],[38.0764,-.9029,1.2223,0,0,.0055],[37.7544,-1.0194,1.2166,0,0,.0062],[37.433,-1.1376,1.2102,0,0,.0069],[37.1124,-1.2579,1.2032,0,0,.0076],[36.7927,-1.3803,1.1955,0,0,.0085],[36.4738,-1.5051,1.187,0,0,.0094],[36.156,-1.6326,1.1777,0,0,.0104],[35.8394,-1.763,1.1673,0,0,.0114],[35.5241,-1.8965,1.156,0,0,.0125],[35.2103,-2.0335,1.1434,0,0,.0138],[34.8983,-2.1743,1.1294,0,0,.0153],[34.5881,-2.3194,1.1141,0,0,.0169],[34.2802,-2.4691,1.097,0,0,.0186],[33.9748,-2.6239,1.0786,0,0,.0206],[33.6722,-2.7842,1.0579,0,0,.0227],[33.373,-2.9505,1.0352,0,0,.025],[33.0775,-3.1233,1.0099,0,0,.0276],[32.7863,-3.3034,.9815,0,0,.0306],[32.5002,-3.4915,.9506,0,0,.0339],[32.22,-3.688,.916,0,0,.0376],[31.9465,-3.8939,.8781,0,0,.0417],[31.6809,-4.1097,.8368,0,-1e-4,.046],[31.4242,-4.3361,.7915,0,-1e-4,.0506],[31.1777,-4.5735,.7429,0,-1e-4,.0553],[30.9429,-4.8224,.6903,0,-1e-4,.0602],[30.7212,-5.083,.635,0,-1e-4,.0651],[30.514,-5.3553,.5773,0,-1e-4,.0697],[30.3227,-5.6389,.5175,0,-1e-4,.0738],[30.1485,-5.9333,.4568,0,-1e-4,.0772],[29.9924,-6.2376,.3951,0,-1e-4,.0798],[29.8552,-6.551,.3338,0,0,.0815],[29.7375,-6.8722,.2731,0,0,.0824],[29.6395,-7.1999,.214,0,0,.0823],[29.5612,-7.5329,.1573,0,0,.0812],[29.5021,-7.8698,.1031,0,0,.0792],[29.4615,-8.2096,.0521,0,1e-4,.0763],[29.4385,-8.551,.0044,0,1e-4,.0728],[29.4322,-8.8931,-.0399,0,1e-4,.0687],[29.4414,-9.2352,-.0808,0,1e-4,.0642],[29.4649,-9.5767,-.1182,0,1e-4,.0596],[29.5014,-9.917,-.1521,0,1e-4,.0549],[29.5499,-10.2558,-.1827,0,1e-4,.0502],[29.609,-10.593,-.2101,0,1e-4,.0456],[29.6776,-10.9284,-.2345,0,1e-4,.0411],[29.7547,-11.262,-.256,0,0,.0368],[29.8392,-11.5937,-.2749,0,0,.0327],[29.9303,-11.9238,-.2914,0,0,.0289],[30.027,-12.2522,-.3056,0,0,.0253],[30.1286,-12.5792,-.3179,0,0,.022],[30.2344,-12.9048,-.3283,0,0,.019],[30.3437,-13.2293,-.337,0,0,.0163],[30.4561,-13.5528,-.3443,0,0,.0139],[30.5709,-13.8753,-.3503,0,0,.0117],[30.6878,-14.1972,-.3551,0,0,.0097],[30.8064,-14.5184,-.3588,0,0,.0079],[30.9262,-14.8391,-.3616,0,0,.0064],[31.0471,-15.1595,-.3635,0,0,.0049],[31.1686,-15.4796,-.3647,0,0,.0037],[31.2906,-15.7996,-.3651,0,0,.0025],[31.4128,-16.1194,-.3648,0,0,.0015],[31.5349,-16.4393,-.3639,0,0,5e-4],[31.6569,-16.7593,-.3623,0,0,-4e-4],[31.7783,-17.0794,-.3601,0,0,-.0013],[31.8992,-17.3998,-.3573,0,0,-.0021],[32.0192,-17.7205,-.3538,0,0,-.003],[32.1381,-18.0416,-.3497,0,0,-.0038],[32.2558,-18.3631,-.3448,0,0,-.0047],[32.3719,-18.6853,-.3391,0,0,-.0056],[32.4863,-19.008,-.3324,0,0,-.0066],[32.5986,-19.3314,-.3249,0,0,-.0077],[32.7086,-19.6557,-.3163,0,0,-.0088],[32.8158,-19.9809,-.3064,0,0,-.0101],[32.92,-20.3071,-.2954,0,0,-.0116],[33.0207,-20.6343,-.2826,0,0,-.0132],[33.1173,-20.9628,-.2683,0,0,-.015],[33.2093,-21.2926,-.2519,0,0,-.017],[33.2961,-21.6238,-.2331,0,0,-.0193],[33.3769,-21.9565,-.2117,0,0,-.022],[33.4508,-22.2908,-.1865,0,0,-.0252],[33.5166,-22.6268,-.1581,0,0,-.029],[33.5731,-22.9644,-.1251,0,0,-.0333],[33.6188,-23.3036,-.0873,0,-1e-4,-.0383],[33.6521,-23.6443,-.044,0,-1e-4,-.0441],[33.6712,-23.986,.0059,0,-1e-4,-.0506],[33.6738,-24.3281,.0608,0,-1e-4,-.0579],[33.6581,-24.6699,.1223,0,-1e-4,-.0656],[33.6221,-25.0101,.1889,0,-2e-4,-.0736],[33.5641,-25.3471,.2602,0,-2e-4,-.0814],[33.4827,-25.6792,.3363,0,-2e-4,-.0887],[33.3767,-26.0042,.4154,0,-2e-4,-.0954],[33.2457,-26.3199,.4977,0,-2e-4,-.1012],[33.0895,-26.6239,.5811,0,-1e-4,-.106],[32.9087,-26.914,.6651,0,-1e-4,-.1095],[32.7043,-27.1878,.7481,0,-1e-4,-.1116],[32.4778,-27.4438,.8291,0,0,-.1122],[32.2312,-27.6805,.9075,0,0,-.1112],[31.9667,-27.897,.982,0,1e-4,-.1088],[31.6866,-28.0931,1.0523,0,1e-4,-.105],[31.3931,-28.2686,1.1177,0,1e-4,-.1002],[31.0886,-28.4242,1.178,0,2e-4,-.0944],[30.7749,-28.5607,1.2333,0,2e-4,-.088],[30.454,-28.6793,1.2832,0,2e-4,-.0812],[30.1274,-28.7813,1.3283,0,1e-4,-.0742],[29.7963,-28.8679,1.3686,0,1e-4,-.0673],[29.4619,-28.9407,1.4045,0,1e-4,-.0605],[29.125,-29.001,1.4363,0,1e-4,-.0541],[28.7862,-29.0502,1.4643,0,1e-4,-.0481],[28.4461,-29.0895,1.4888,0,1e-4,-.0425],[28.1051,-29.1201,1.5103,0,1e-4,-.0374],[27.7635,-29.143,1.529,0,0,-.0328],[27.4215,-29.1593,1.5453,0,0,-.0287],[27.0793,-29.1697,1.5594,0,0,-.025],[26.737,-29.1751,1.5717,0,0,-.0217],[26.3946,-29.176,1.5824,0,0,-.0188],[26.0522,-29.1732,1.5917,0,0,-.0164],[25.7098,-29.167,1.5999,0,0,-.0142],[25.3676,-29.1579,1.6071,0,0,-.0124],[25.0253,-29.1462,1.6134,0,0,-.0108],[24.6832,-29.1323,1.6191,0,0,-.0095],[24.3412,-29.1164,1.6242,0,0,-.0084],[23.9992,-29.0986,1.6288,0,0,-.0075],[23.6574,-29.0792,1.6331,0,0,-.0068],[23.3156,-29.0584,1.637,0,0,-.0062],[22.9739,-29.0361,1.6407,0,0,-.0057],[22.6323,-29.0125,1.6443,0,0,-.0053],[22.2908,-28.9878,1.6477,0,0,-.005],[21.9494,-28.9618,1.6509,0,0,-.0047],[21.6081,-28.9347,1.654,0,0,-.0045],[21.2668,-28.9066,1.6571,0,0,-.0043],[20.9256,-28.8774,1.66,0,0,-.0042],[20.5846,-28.8471,1.6628,0,0,-.004],[20.2436,-28.816,1.6655,0,0,-.0039],[19.9027,-28.7839,1.6681,0,0,-.0038],[19.5619,-28.7508,1.6707,0,0,-.0036],[19.2211,-28.717,1.6731,0,0,-.0035],[18.8805,-28.6822,1.6754,0,0,-.0034],[18.5399,-28.6467,1.6775,0,0,-.0032],[18.1995,-28.6105,1.6796,0,0,-.0031],[17.859,-28.5735,1.6815,0,0,-.0029],[17.5187,-28.5358,1.6833,0,0,-.0027],[17.1784,-28.4976,1.6849,0,0,-.0026],[16.8382,-28.4588,1.6864,0,0,-.0024],[16.4981,-28.4194,1.6878,0,0,-.0022],[16.158,-28.3796,1.689,0,0,-.002],[15.818,-28.3394,1.69,0,0,-.0018],[15.478,-28.2988,1.6909,0,0,-.0016],[15.138,-28.2578,1.6917,0,0,-.0014],[14.7981,-28.2166,1.6923,0,0,-.0012],[14.4582,-28.1752,1.6928,0,0,-.001],[14.1183,-28.1336,1.6931,0,0,-8e-4],[13.7785,-28.0918,1.6932,0,0,-6e-4],[13.4386,-28.05,1.6933,0,0,-4e-4],[13.0988,-28.0082,1.6932,0,0,-2e-4],[12.7589,-27.9664,1.6929,0,0,0],[12.4191,-27.9247,1.6925,0,0,2e-4],[12.0792,-27.8831,1.692,0,0,3e-4],[11.7393,-27.8416,1.6913,0,0,5e-4],[11.3994,-27.8004,1.6905,0,0,7e-4],[11.0594,-27.7595,1.6895,0,0,9e-4],[10.7195,-27.7188,1.6885,0,0,.0011],[10.3794,-27.6785,1.6872,0,0,.0013],[10.0394,-27.6386,1.6859,0,0,.0014],[9.6992,-27.5992,1.6844,0,0,.0016],[9.359,-27.5602,1.6828,0,0,.0018],[9.0188,-27.5218,1.681,0,0,.002],[8.6785,-27.484,1.6791,0,0,.0022],[8.3381,-27.4468,1.677,0,0,.0024],[7.9976,-27.4103,1.6748,0,0,.0026],[7.6571,-27.3745,1.6725,0,0,.0028],[7.3165,-27.3396,1.67,0,0,.003],[6.9758,-27.3054,1.6673,0,0,.0031],[6.635,-27.2722,1.6645,0,0,.0033],[6.2941,-27.2399,1.6616,0,0,.0035],[5.9531,-27.2086,1.6584,0,0,.0038],[5.6121,-27.1783,1.655,0,0,.004],[5.2709,-27.1492,1.6515,0,0,.0042],[4.9296,-27.1212,1.6477,0,0,.0045],[4.5882,-27.0946,1.6438,0,0,.0047],[4.2468,-27.0692,1.6397,0,0,.005],[3.9052,-27.0452,1.6353,0,0,.0053],[3.5635,-27.0227,1.6307,0,0,.0055],[3.2218,-27.0018,1.6259,0,0,.0058],[2.8799,-26.9825,1.6208,0,0,.0062],[2.538,-26.9649,1.6154,0,0,.0065],[2.1959,-26.9491,1.6098,0,0,.0068],[1.8538,-26.9352,1.6039,0,0,.0072],[1.5116,-26.9233,1.5977,0,0,.0075],[1.1693,-26.9135,1.5912,0,0,.0079],[.827,-26.9059,1.5842,0,0,.0083],[.4846,-26.9006,1.577,0,0,.0088],[.1422,-26.8978,1.5693,0,0,.0092],[-.2002,-26.8976,1.5613,0,0,.0097],[-.5426,-26.9001,1.553,0,0,.0102],[-.8849,-26.9054,1.5442,0,0,.0107],[-1.2272,-26.9137,1.5352,0,0,.0112],[-1.5694,-26.925,1.5258,0,0,.0117],[-1.9115,-26.9395,1.5161,0,0,.0121],[-2.2535,-26.9573,1.5063,0,0,.0125],[-2.5952,-26.9784,1.4963,0,0,.0129],[-2.9367,-27.0029,1.4863,0,0,.0132],[-3.278,-27.0308,1.4762,0,0,.0134],[-3.619,-27.0622,1.4662,0,0,.0135],[-3.9596,-27.097,1.4563,0,0,.0135],[-4.2999,-27.1351,1.4464,0,0,.0134],[-4.6397,-27.1766,1.4368,0,0,.0133],[-4.9792,-27.2214,1.4274,0,0,.0132],[-5.3182,-27.2694,1.4183,0,0,.0129],[-5.6568,-27.3206,1.4095,0,0,.0126],[-5.9949,-27.3747,1.401,0,0,.0122],[-6.3325,-27.4317,1.3928,0,0,.0118],[-6.6696,-27.4915,1.3849,0,0,.0114],[-7.0063,-27.554,1.3775,0,0,.011],[-7.3424,-27.6191,1.3703,0,0,.0105],[-7.6781,-27.6866,1.3635,0,0,.0101],[-8.0134,-27.7564,1.3571,0,0,.0096],[-8.3481,-27.8284,1.351,0,0,.0091],[-8.6824,-27.9024,1.3453,0,0,.0086],[-9.0163,-27.9784,1.3398,0,0,.0082],[-9.3497,-28.0563,1.3347,0,0,.0077],[-9.6827,-28.1359,1.3299,0,0,.0073],[-10.0154,-28.2171,1.3253,0,0,.0069],[-10.3476,-28.2999,1.3211,0,0,.0065],[-10.6795,-28.3841,1.3171,0,0,.0061],[-11.0111,-28.4696,1.3133,0,0,.0057],[-11.3423,-28.5564,1.3098,0,0,.0054],[-11.6732,-28.6445,1.3065,0,0,.005],[-12.0038,-28.7336,1.3034,0,0,.0047],[-12.3341,-28.8237,1.3006,0,0,.0044],[-12.6642,-28.9149,1.2979,0,0,.0041],[-12.994,-29.0069,1.2954,0,0,.0038],[-13.3236,-29.0998,1.2931,0,0,.0036],[-13.6529,-29.1934,1.291,0,0,.0033],[-13.9821,-29.2878,1.2891,0,0,.0031],[-14.311,-29.3828,1.2873,0,0,.0028],[-14.6398,-29.4784,1.2857,0,0,.0026],[-14.9685,-29.5745,1.2842,0,0,.0024],[-15.297,-29.6712,1.2829,0,0,.0022],[-15.6253,-29.7683,1.2817,0,0,.002],[-15.9535,-29.8658,1.2807,0,0,.0017],[-16.2817,-29.9636,1.2799,0,0,.0015],[-16.6097,-30.0618,1.2792,0,0,.0013],[-16.9377,-30.1601,1.2786,0,0,.0011],[-17.2656,-30.2587,1.2782,0,0,9e-4],[-17.5935,-30.3574,1.278,0,0,7e-4],[-17.9213,-30.4562,1.2779,0,0,5e-4],[-18.2492,-30.555,1.278,0,0,3e-4],[-18.577,-30.6539,1.2782,0,0,1e-4],[-18.9049,-30.7526,1.2786,0,0,-1e-4],[-19.2328,-30.8513,1.2792,0,0,-3e-4],[-19.5607,-30.9498,1.2799,0,0,-5e-4],[-19.8887,-31.0481,1.2808,0,0,-7e-4],[-20.2168,-31.1461,1.2818,0,0,-.001],[-20.545,-31.2437,1.283,0,0,-.0012],[-20.8733,-31.341,1.2844,0,0,-.0014],[-21.2017,-31.4379,1.286,0,0,-.0016],[-21.5303,-31.5342,1.2878,0,0,-.0019],[-21.859,-31.63,1.2897,0,0,-.0021],[-22.1879,-31.7251,1.2919,0,0,-.0024],[-22.5171,-31.8196,1.2942,0,0,-.0026],[-22.8464,-31.9133,1.2968,0,0,-.0029],[-23.176,-32.0062,1.2995,0,0,-.0031],[-23.5058,-32.0982,1.3025,0,0,-.0034],[-23.8359,-32.1893,1.3057,0,0,-.0037],[-24.1662,-32.2793,1.3091,0,0,-.004],[-24.4969,-32.3682,1.3128,0,0,-.0043],[-24.8279,-32.4559,1.3167,0,0,-.0046],[-25.1592,-32.5423,1.3209,0,0,-.0049],[-25.4909,-32.6273,1.3254,0,0,-.0053],[-25.8229,-32.711,1.3301,0,0,-.0056],[-26.1554,-32.793,1.3351,0,0,-.006],[-26.4882,-32.8734,1.3404,0,0,-.0063],[-26.8214,-32.9521,1.346,0,0,-.0067],[-27.1551,-33.029,1.3519,0,0,-.0071],[-27.4892,-33.1039,1.3583,0,0,-.0075],[-27.8238,-33.1767,1.365,0,0,-.008],[-28.1588,-33.2473,1.3721,0,0,-.0085],[-28.4944,-33.3155,1.3797,0,0,-.009],[-28.8304,-33.3813,1.3876,0,0,-.0095],[-29.1669,-33.4444,1.3961,0,0,-.0101],[-29.504,-33.5047,1.405,0,0,-.0107],[-29.8416,-33.5621,1.4144,0,0,-.0113],[-30.1796,-33.6163,1.4245,0,0,-.0119],[-30.5182,-33.6672,1.4351,0,0,-.0127],[-30.8573,-33.7145,1.4464,0,0,-.0134],[-31.197,-33.758,1.4583,0,0,-.0142],[-31.5371,-33.7976,1.4708,0,0,-.0151],[-31.8776,-33.833,1.4842,0,0,-.0159],[-32.2186,-33.8639,1.4982,0,0,-.0169],[-32.56,-33.89,1.5134,0,0,-.0179],[-32.9018,-33.9111,1.5294,0,0,-.019],[-33.2438,-33.9268,1.5463,0,0,-.0201],[-33.586,-33.9369,1.5643,0,0,-.0214],[-33.9284,-33.9408,1.5832,0,0,-.0227],[-34.2707,-33.9383,1.6034,0,0,-.024],[-34.613,-33.9291,1.6247,0,0,-.0255],[-34.955,-33.9127,1.6475,0,0,-.027],[-35.2965,-33.8886,1.6718,0,0,-.0287],[-35.6373,-33.8564,1.6972,0,0,-.0304],[-35.9772,-33.8157,1.7242,0,0,-.0323],[-36.3159,-33.7659,1.7522,0,0,-.0341],[-36.6531,-33.7068,1.7814,0,0,-.0359],[-36.9885,-33.638,1.8118,0,0,-.0376],[-37.3216,-33.5591,1.8428,0,0,-.0391],[-37.6521,-33.47,1.8748,0,0,-.0405],[-37.9796,-33.3705,1.9069,0,0,-.0417],[-38.3038,-33.2606,1.9393,0,0,-.0426],[-38.6243,-33.1402,1.9715,0,0,-.0431],[-38.9407,-33.0096,2.0031,0,0,-.0433],[-39.2528,-32.869,2.0344,0,0,-.0431],[-39.5604,-32.7187,2.0647,0,0,-.0426],[-39.8632,-32.5591,2.0944,0,0,-.0419],[-40.1611,-32.3905,2.1231,0,0,-.0409],[-40.454,-32.2133,2.1507,0,0,-.0398],[-40.7419,-32.028,2.1772,0,0,-.0385],[-41.0247,-31.8351,2.2024,0,0,-.037],[-41.3025,-31.635,2.2265,0,0,-.0355],[-41.5753,-31.4282,2.2494,0,0,-.0339],[-41.8433,-31.2151,2.2711,0,0,-.0323],[-42.1064,-30.9961,2.2917,0,0,-.0307],[-42.365,-30.7717,2.311,0,0,-.0291],[-42.6191,-30.5422,2.3294,0,0,-.0275],[-42.8689,-30.308,2.3467,0,0,-.026],[-43.1145,-30.0695,2.3631,0,0,-.0246],[-43.3561,-29.8269,2.3787,0,0,-.0232],[-43.5938,-29.5805,2.3935,0,0,-.022],[-43.8278,-29.3305,2.4078,0,0,-.0209],[-44.0581,-29.0772,2.4214,0,0,-.0199],[-44.285,-28.8207,2.4344,0,0,-.019],[-44.5084,-28.5613,2.447,0,0,-.0182],[-44.7285,-28.299,2.4592,0,0,-.0175],[-44.9454,-28.0341,2.471,0,0,-.0168],[-45.1591,-27.7666,2.4824,0,0,-.0163],[-45.3697,-27.4966,2.4936,0,0,-.0158],[-45.5773,-27.2243,2.5046,0,0,-.0153],[-45.7818,-26.9497,2.5154,0,0,-.015],[-45.9833,-26.6729,2.5262,0,0,-.0147],[-46.1818,-26.3939,2.5368,0,0,-.0145],[-46.3774,-26.1128,2.5473,0,0,-.0143],[-46.57,-25.8297,2.5578,0,0,-.0142],[-46.7596,-25.5446,2.5682,0,0,-.0141],[-46.9462,-25.2575,2.5786,0,0,-.014],[-47.1298,-24.9685,2.589,0,0,-.014],[-47.3104,-24.6776,2.5995,0,0,-.0139],[-47.4879,-24.3848,2.61,0,0,-.014],[-47.6623,-24.0902,2.6206,0,0,-.014],[-47.8337,-23.7937,2.6312,0,0,-.0141],[-48.0018,-23.4955,2.6419,0,0,-.0141],[-48.1668,-23.1954,2.6527,0,0,-.0142],[-48.3285,-22.8936,2.6635,0,0,-.0143],[-48.487,-22.5901,2.6746,0,0,-.0144],[-48.6421,-22.2849,2.6859,0,0,-.0146],[-48.7938,-21.9779,2.6972,0,0,-.0148],[-48.942,-21.6692,2.7088,0,0,-.015],[-49.0866,-21.3589,2.7205,0,0,-.0152],[-49.2276,-21.0469,2.7325,0,0,-.0155],[-49.3649,-20.7332,2.7447,0,0,-.0157],[-49.4983,-20.4179,2.7572,0,0,-.016],[-49.6279,-20.1009,2.7701,0,0,-.0164],[-49.7533,-19.7823,2.7832,0,0,-.0168],[-49.8746,-19.4621,2.7969,0,0,-.0172],[-49.9915,-19.1403,2.8109,0,0,-.0177],[-50.104,-18.8169,2.8253,0,0,-.0182],[-50.2118,-18.492,2.8403,0,0,-.0188],[-50.3148,-18.1654,2.8557,0,0,-.0194],[-50.4128,-17.8374,2.8718,0,0,-.02],[-50.5056,-17.5078,2.8885,0,0,-.0207],[-50.5928,-17.1767,2.9062,0,0,-.0216],[-50.6743,-16.8442,2.9249,0,0,-.0225],[-50.7497,-16.5102,2.9443,0,0,-.0236],[-50.8186,-16.1748,2.9651,0,0,-.0248],[-50.8807,-15.8381,2.9868,0,0,-.0262],[-50.9355,-15.5002,3.0101,0,0,-.0276],[-50.9826,-15.1611,3.035,0,0,-.0293],[-51.0214,-14.821,3.0618,0,0,-.0312],[-51.0512,-14.4799,3.0917,0,0,-.0335],[-51.0711,-14.1382,3.1238,0,0,-.0363],[-51.0802,-13.796,3.1593,0,0,-.0395],[-51.0775,-13.4537,3.1977,0,0,-.0432],[-51.062,-13.1118,3.2387,0,-1e-4,-.0471],[-51.0326,-12.7708,3.2829,0,-1e-4,-.051],[-50.9886,-12.4314,3.3292,0,-1e-4,-.055],[-50.9291,-12.0944,3.3779,0,-1e-4,-.0587],[-50.8535,-11.7607,3.428,0,-1e-4,-.062],[-50.7615,-11.4311,3.4788,0,0,-.0648],[-50.653,-11.1066,3.5302,0,0,-.0669],[-50.528,-10.7881,3.5811,0,0,-.0682],[-50.3869,-10.4764,3.6315,0,0,-.0687],[-50.2303,-10.1721,3.6804,0,0,-.0685],[-50.0589,-9.876,3.7274,0,0,-.0674],[-49.8736,-9.5883,3.7724,0,0,-.0657],[-49.6754,-9.3093,3.815,0,0,-.0633],[-49.4653,-9.0391,3.855,0,0,-.0605],[-49.2444,-8.7777,3.8922,0,1e-4,-.0572],[-49.0137,-8.5248,3.9265,0,1e-4,-.0537],[-48.7742,-8.2802,3.9581,0,1e-4,-.05],[-48.527,-8.0435,3.9867,0,1e-4,-.0462],[-48.2729,-7.8141,4.0127,0,0,-.0423],[-48.0127,-7.5916,4.036,0,0,-.0385],[-47.7472,-7.3754,4.0569,0,0,-.0349],[-47.4771,-7.1651,4.0756,0,0,-.0313],[-47.203,-6.9599,4.0921,0,0,-.028],[-46.9254,-6.7595,4.1066,0,0,-.0249],[-46.6448,-6.5633,4.1194,0,0,-.0221],[-46.3616,-6.3709,4.1306,0,0,-.0195],[-46.0761,-6.1817,4.1404,0,0,-.0171],[-45.7888,-5.9955,4.1488,0,0,-.015],[-45.4998,-5.8119,4.1562,0,0,-.013],[-45.2094,-5.6304,4.1625,0,0,-.0113],[-44.9179,-5.4509,4.1679,0,0,-.0098],[-44.6253,-5.2731,4.1726,0,0,-.0084],[-44.3318,-5.0967,4.1766,0,0,-.0072],[-44.0376,-4.9215,4.18,0,0,-.0062],[-43.7427,-4.7474,4.1829,0,0,-.0053],[-43.4474,-4.5742,4.1853,0,0,-.0045],[-43.1516,-4.4017,4.1874,0,0,-.0038],[-42.8554,-4.2299,4.1891,0,0,-.0032],[-42.5589,-4.0587,4.1904,0,0,-.0027],[-42.2621,-3.8878,4.1915,0,0,-.0022],[-41.9652,-3.7173,4.1923,0,0,-.0018],[-41.6681,-3.5471,4.1928,0,0,-.0014],[-41.3709,-3.377,4.193,0,0,-.001],[-41.0737,-3.207,4.193,0,0,-7e-4],[-40.7765,-3.037,4.1927,0,0,-3e-4],[-40.4792,-2.867,4.1922,0,0,0],[-40.1821,-2.6968,4.1914,0,0,4e-4],[-39.8851,-2.5264,4.1903,0,0,7e-4],[-39.5883,-2.3558,4.1889,0,0,.0011],[-39.2917,-2.1847,4.1871,0,0,.0015],[-38.9953,-2.0131,4.185,0,0,.0019],[-38.6993,-1.841,4.1826,0,0,.0023],[-38.4038,-1.6681,4.1798,0,0,.0028],[-38.1086,-1.4945,4.1766,0,0,.0033],[-37.8141,-1.3199,4.173,0,0,.0038],[-37.5201,-1.1444,4.1689,0,0,.0043],[-37.2268,-.9676,4.1644,0,0,.0049],[-36.9343,-.7896,4.1592,0,0,.0055],[-36.6428,-.6101,4.1535,0,0,.0061],[-36.3522,-.429,4.1472,0,0,.0068],[-36.0627,-.2461,4.1403,0,0,.0076],[-35.7744,-.0613,4.1327,0,0,.0084],[-35.4876,.1257,4.1243,0,0,.0093],[-35.2023,.315,4.1151,0,0,.0102],[-34.9187,.5068,4.1049,0,0,.0112],[-34.637,.7015,4.0936,0,0,.0124],[-34.3574,.8992,4.0814,0,0,.0136],[-34.0803,1.1003,4.0677,0,0,.015],[-33.8058,1.305,4.0529,0,0,.0165],[-33.5344,1.5137,4.0365,0,0,.0182],[-33.2663,1.7267,4.0183,0,0,.02],[-33.0021,1.9443,3.9982,0,0,.022],[-32.7421,2.1672,3.9755,0,0,.0244],[-32.4872,2.3957,3.9508,0,0,.0271],[-32.2378,2.6302,3.9229,0,0,.03],[-31.9949,2.8714,3.8923,0,0,.0334],[-31.7593,3.1198,3.8582,0,0,.0371],[-31.532,3.3757,3.8201,0,0,.0412],[-31.3144,3.6399,3.7782,0,-1e-4,.0457],[-31.1078,3.9128,3.7311,0,-1e-4,.0508],[-30.914,4.1948,3.6802,0,-1e-4,.0564],[-30.7343,4.486,3.625,0,-1e-4,.0621],[-30.5707,4.7865,3.5659,0,-1e-4,.0679],[-30.4248,5.0959,3.5036,0,-1e-4,.0735],[-30.2981,5.4136,3.438,0,-1e-4,.0787],[-30.1922,5.7388,3.3711,0,-1e-4,.0833],[-30.1082,6.0703,3.303,0,-1e-4,.087],[-30.0467,6.4067,3.2347,0,-1e-4,.0897],[-30.0083,6.7465,3.1671,0,0,.0911],[-29.993,7.0882,3.1006,0,0,.0915],[-30.0004,7.4301,3.0364,0,0,.0908],[-30.03,7.7708,2.9746,0,0,.089],[-30.0808,8.1091,2.9163,0,1e-4,.0863],[-30.1515,8.4438,2.8617,0,1e-4,.0827],[-30.2408,8.7741,2.8109,0,1e-4,.0784],[-30.347,9.0993,2.7644,0,1e-4,.0735],[-30.4686,9.4192,2.7218,0,1e-4,.0682],[-30.6041,9.7335,2.6833,0,1e-4,.0627],[-30.752,10.0422,2.6488,0,1e-4,.0572],[-30.9108,10.3454,2.618,0,1e-4,.0517],[-31.0792,10.6434,2.5907,0,1e-4,.0464],[-31.256,10.9366,2.5667,0,1e-4,.0413],[-31.4401,11.2253,2.5457,0,1e-4,.0366],[-31.6304,11.5098,2.5276,0,0,.0321],[-31.8261,11.7908,2.512,0,0,.028],[-32.0264,12.0685,2.4987,0,0,.0243],[-32.2305,12.3433,2.4874,0,0,.0208],[-32.4379,12.6158,2.4781,0,0,.0177],[-32.648,12.8862,2.4704,0,0,.015],[-32.8603,13.1548,2.4642,0,0,.0125],[-33.0744,13.422,2.4593,0,0,.0102],[-33.2899,13.6881,2.4555,0,0,.0083],[-33.5065,13.9533,2.4528,0,0,.0065],[-33.7239,14.2178,2.451,0,0,.005],[-33.9418,14.4819,2.45,0,0,.0036],[-34.1601,14.7458,2.4499,0,0,.0023],[-34.3785,15.0095,2.4504,0,0,.0012],[-34.5968,15.2733,2.4516,0,0,2e-4],[-34.8148,15.5374,2.4535,0,0,-8e-4],[-35.0323,15.8018,2.4561,0,0,-.0017],[-35.2493,16.0667,2.4592,0,0,-.0026],[-35.4654,16.3322,2.4631,0,0,-.0034],[-35.6806,16.5986,2.4677,0,0,-.0043],[-35.8946,16.8659,2.4733,0,0,-.0052],[-36.1072,17.1343,2.4797,0,0,-.0063],[-36.3181,17.4041,2.4871,0,0,-.0074],[-36.5271,17.6753,2.4957,0,0,-.0086],[-36.7338,17.9482,2.5055,0,0,-.01],[-36.9379,18.2231,2.517,0,0,-.0115],[-37.139,18.5003,2.5301,0,0,-.0133],[-37.3366,18.7799,2.5457,0,0,-.0153],[-37.5299,19.0625,2.5639,0,0,-.0179],[-37.7183,19.3484,2.5849,0,0,-.0208],[-37.9008,19.638,2.6102,0,0,-.0243],[-38.0763,19.932,2.6391,0,0,-.0285],[-38.2435,20.2307,2.6738,0,0,-.0334],[-38.4007,20.5348,2.7147,0,-1e-4,-.0394],[-38.5458,20.8448,2.7629,0,-1e-4,-.0464],[-38.6763,21.161,2.8197,0,-1e-4,-.0548],[-38.7895,21.4839,2.8833,0,-2e-4,-.0643],[-38.8826,21.813,2.9555,0,-2e-4,-.0745],[-38.9524,22.1477,3.0344,0,-2e-4,-.085],[-38.9963,22.4867,3.1202,0,-3e-4,-.0953],[-39.0117,22.8281,3.2116,0,-3e-4,-.1073],[-38.9965,23.1694,3.3067,0,-3e-4,-.1343],[-38.9493,23.5077,3.4049,0,-2e-4,-.1873],[-38.8695,23.8397,3.5032,0,-2e-4,-.2671],[-38.7577,24.1624,3.6008,0,-1e-4,-.3642],[-38.6149,24.4727,3.6956,0,0,-.4639],[-38.4432,24.768,3.7868,0,1e-4,-.5482],[-38.2451,25.0463,3.8729,0,1e-4,-.5997],[-38.0233,25.3063,3.953,0,2e-4,-.5462],[-37.781,25.5474,4.0268,0,2e-4,-.394],[-37.5212,25.7696,4.0937,0,2e-4,-.2424],[-37.2466,25.9735,4.154,0,2e-4,-.1331],[-36.9598,26.1599,4.2079,0,2e-4,-.0715],[-36.663,26.3301,4.2556,0,2e-4,-.0457],[-36.3581,26.4854,4.2976,0,2e-4,-.0403],[-36.0467,26.6274,4.3343,0,2e-4,-.0429],[-35.73,26.7573,4.3662,0,1e-4,-.0459],[-35.4091,26.8766,4.3937,0,1e-4,-.0465],[-35.0849,26.9866,4.4174,0,1e-4,-.044],[-34.7581,27.0885,4.4377,0,1e-4,-.0395],[-34.4292,27.1834,4.4551,0,0,-.0341],[-34.0985,27.2723,4.4698,0,0,-.0287],[-33.7665,27.3561,4.4824,0,0,-.0239],[-33.4335,27.4354,4.4931,0,0,-.0198],[-33.0995,27.511,4.5023,0,0,-.0166],[-32.7648,27.5834,4.5101,0,0,-.014],[-32.4296,27.653,4.5169,0,0,-.0119],[-32.0938,27.7202,4.5229,0,0,-.0103],[-31.7577,27.7853,4.5283,0,0,-.009],[-31.4212,27.8485,4.5332,0,0,-.0079],[-31.0843,27.9101,4.5376,0,0,-.0071],[-30.7472,27.97,4.5419,0,0,-.0064],[-30.4098,28.0286,4.5459,0,0,-.0059],[-30.0722,28.0857,4.5498,0,0,-.0056],[-29.7344,28.1415,4.5536,0,0,-.0053],[-29.3964,28.196,4.5574,0,0,-.0052],[-29.0581,28.2493,4.5612,0,0,-.0051],[-28.7197,28.3012,4.5649,0,0,-.005],[-28.381,28.3519,4.5687,0,0,-.005],[-28.0422,28.4013,4.5725,0,0,-.005],[-27.7032,28.4494,4.5763,0,0,-.0051],[-27.364,28.4962,4.5802,0,0,-.0051],[-27.0246,28.5417,4.584,0,0,-.0051],[-26.6851,28.5859,4.5878,0,0,-.0051],[-26.3454,28.6289,4.5915,0,0,-.0051],[-26.0055,28.6705,4.5952,0,0,-.0051],[-25.6655,28.7109,4.5989,0,0,-.005],[-25.3253,28.7501,4.6025,0,0,-.005],[-24.985,28.788,4.606,0,0,-.0049],[-24.6446,28.8247,4.6094,0,0,-.0048],[-24.304,28.8602,4.6128,0,0,-.0047],[-23.9634,28.8946,4.616,0,0,-.0046],[-23.6226,28.9278,4.6192,0,0,-.0045],[-23.2817,28.96,4.6222,0,0,-.0043],[-22.9407,28.9912,4.6251,0,0,-.0042],[-22.5996,29.0213,4.628,0,0,-.0041],[-22.2584,29.0505,4.6307,0,0,-.0039],[-21.9172,29.0787,4.6333,0,0,-.0038],[-21.5759,29.106,4.6358,0,0,-.0037],[-21.2345,29.1324,4.6382,0,0,-.0035],[-20.893,29.158,4.6406,0,0,-.0034],[-20.5515,29.1828,4.6428,0,0,-.0032],[-20.21,29.2069,4.6449,0,0,-.0031],[-19.8684,29.2302,4.647,0,0,-.003],[-19.5267,29.2528,4.6489,0,0,-.0029],[-19.185,29.2747,4.6508,0,0,-.0027],[-18.8432,29.2959,4.6526,0,0,-.0026],[-18.5014,29.3166,4.6543,0,0,-.0025],[-18.1596,29.3366,4.656,0,0,-.0024],[-17.8178,29.3561,4.6576,0,0,-.0023],[-17.4759,29.375,4.6591,0,0,-.0022],[-17.134,29.3934,4.6606,0,0,-.0021],[-16.792,29.4112,4.662,0,0,-.0021],[-16.4501,29.4286,4.6634,0,0,-.002],[-16.1081,29.4455,4.6647,0,0,-.0019],[-15.766,29.4619,4.666,0,0,-.0018],[-15.424,29.4779,4.6672,0,0,-.0018],[-15.082,29.4935,4.6684,0,0,-.0017],[-14.7399,29.5087,4.6695,0,0,-.0016],[-14.3978,29.5235,4.6706,0,0,-.0016],[-14.0557,29.5379,4.6717,0,0,-.0015],[-13.7136,29.5519,4.6727,0,0,-.0015],[-13.3714,29.5656,4.6736,0,0,-.0014],[-13.0293,29.579,4.6745,0,0,-.0013],[-12.6871,29.5921,4.6754,0,0,-.0013],[-12.3449,29.6048,4.6762,0,0,-.0012],[-12.0028,29.6173,4.677,0,0,-.0012],[-11.6606,29.6295,4.6777,0,0,-.0011],[-11.3184,29.6414,4.6784,0,0,-.001],[-10.9762,29.6532,4.679,0,0,-.001],[-10.6339,29.6646,4.6797,0,0,-9e-4],[-10.2917,29.6759,4.6802,0,0,-9e-4],[-9.9495,29.687,4.6807,0,0,-8e-4],[-9.6073,29.6979,4.6812,0,0,-8e-4],[-9.265,29.7086,4.6816,0,0,-7e-4],[-8.9228,29.7192,4.682,0,0,-6e-4],[-8.5805,29.7296,4.6824,0,0,-6e-4],[-8.2383,29.7399,4.6826,0,0,-5e-4],[-7.896,29.7501,4.6829,0,0,-5e-4],[-7.5537,29.7603,4.6831,0,0,-4e-4],[-7.2115,29.7703,4.6832,0,0,-3e-4],[-6.8692,29.7803,4.6833,0,0,-3e-4],[-6.5269,29.7903,4.6833,0,0,-2e-4],[-6.1847,29.8002,4.6833,0,0,-1e-4],[-5.8424,29.8102,4.6832,0,0,0],[-5.5002,29.8201,4.6831,0,0,0],[-5.1579,29.8302,4.6829,0,0,1e-4],[-4.8156,29.8402,4.6827,0,0,2e-4],[-4.4734,29.8504,4.6823,0,0,3e-4],[-4.1311,29.8607,4.6819,0,0,3e-4],[-3.7889,29.871,4.6815,0,0,4e-4],[-3.4466,29.8816,4.6809,0,0,5e-4],[-3.1044,29.8923,4.6803,0,0,6e-4],[-2.7621,29.9033,4.6796,0,0,7e-4],[-2.4199,29.9144,4.6788,0,0,8e-4],[-2.0777,29.9259,4.6779,0,0,9e-4],[-1.7355,29.9376,4.6769,0,0,.0011],[-1.3933,29.9496,4.6759,0,0,.0012],[-1.0511,29.962,4.6748,0,0,.0013],[-.7089,29.9748,4.6736,0,0,.0014],[-.3668,29.9879,4.6724,0,0,.0015],[-.0246,30.0015,4.6711,0,0,.0016]],splits:[1.7666666666666628,3.333333333333324,4.908333333333367,6.483333333333445,8.058333333333517,9.633333333333427,11.200000000000005,12.774999999999915,14.341666666666493,15.916666666666403,17.483333333332983,19.058333333332893,20.633333333332804,22.208333333332714,23.77499999999929,25.349999999999202,26.924999999999113,28.499999999999023,30.074999999998933,31.64166666666551,33.216666666665425,34.791666666665336,36.35833333333191,37.933333333331824,39.49166666666507,41.06666666666498,42.64166666666489,44.2166666666648]},{t:45.84166666666471,trace:[[0,30,-1.6715,0,0,0],[.0203,30.0021,-1.6715,0,.0084,.0012],[.0659,30.0067,-1.6715,0,.0206,.0052],[.137,30.0138,-1.6715,0,.0332,.012],[.2331,30.0236,-1.6714,0,.045,.0201],[.3538,30.0358,-1.6713,0,.0563,.0279],[.4727,30.0478,-1.6711,0,.0657,.0326],[.6366,30.0643,-1.6708,0,.0773,.0348],[.8232,30.0831,-1.6705,0,.0891,.032],[1.0315,30.104,-1.6701,0,.101,.0238],[1.2608,30.127,-1.6696,0,.1123,.0109],[1.5102,30.1519,-1.6691,0,.1227,-.0047],[1.7787,30.1786,-1.6685,0,.1354,-.0199],[2.0649,30.207,-1.6679,0,.1469,-.031],[2.4109,30.2411,-1.6671,0,.1484,-.0349],[2.7114,30.2706,-1.6663,0,.1364,-.0287],[3.0131,30.3,-1.6655,0,.117,-.0151],[3.3153,30.3293,-1.6647,0,.1042,.0023],[3.6177,30.3584,-1.6638,0,.0992,.0186],[3.9202,30.3873,-1.6629,0,.0974,.0289],[4.2227,30.416,-1.662,0,.0971,.0301],[4.5253,30.4444,-1.6609,0,.0979,.0217],[4.8278,30.4726,-1.6599,0,.1001,.0062],[5.1304,30.5005,-1.6588,0,.1038,-.012],[5.4331,30.5281,-1.6576,0,.109,-.0275],[5.7358,30.5554,-1.6564,0,.1152,-.0357],[6.0384,30.5824,-1.6551,0,.122,-.0343],[6.3412,30.609,-1.6538,0,.1314,-.0238],[6.6439,30.6353,-1.6524,0,.1414,-.0072],[6.9467,30.6612,-1.6509,0,.1481,.0104],[7.2495,30.6868,-1.6495,0,.1491,.0237],[7.5524,30.7119,-1.6479,0,.1443,.0287],[7.8553,30.7366,-1.6463,0,.1355,.0238],[8.1582,30.7609,-1.6447,0,.1252,.0106],[8.4612,30.7848,-1.643,0,.116,-.0073],[8.7642,30.8081,-1.6412,0,.1116,-.0244],[9.0672,30.831,-1.6394,0,.1087,-.0357],[9.3703,30.8534,-1.6376,0,.1056,-.038],[9.6734,30.8753,-1.6357,0,.1023,-.0305],[9.9765,30.8967,-1.6338,0,.0998,-.0156],[10.2797,30.9175,-1.6319,0,.0987,.0022],[10.5829,30.9378,-1.6299,0,.0995,.0177],[10.8862,30.9575,-1.6278,0,.1023,.0261],[11.1895,30.9766,-1.6258,0,.1068,.0248],[11.4928,30.9951,-1.6236,0,.1125,.0143],[11.7962,31.0131,-1.6215,0,.119,-.0024],[12.0996,31.0304,-1.6193,0,.1273,-.0204],[12.403,31.0471,-1.6171,0,.1375,-.0343],[12.7065,31.0632,-1.6149,0,.1458,-.04],[13.01,31.0786,-1.6126,0,.1493,-.0358],[13.3135,31.0933,-1.6103,0,.147,-.0231],[13.6171,31.1074,-1.6079,0,.1401,-.0057],[13.9207,31.1208,-1.6055,0,.1309,.0113],[14.2244,31.1335,-1.6031,0,.1214,.0226],[14.528,31.1455,-1.6006,0,.1152,.0249],[14.8317,31.1568,-1.5981,0,.1121,.0175],[15.1354,31.1674,-1.5956,0,.109,.0025],[15.4392,31.1772,-1.593,0,.1055,-.0157],[15.7429,31.1863,-1.5904,0,.1021,-.0316],[16.0467,31.1946,-1.5877,0,.0996,-.0405],[16.3505,31.2022,-1.585,0,.0986,-.0398],[16.6543,31.209,-1.5823,0,.0995,-.0297],[16.9582,31.215,-1.5795,0,.1022,-.0134],[17.262,31.2201,-1.5766,0,.1065,.0043],[17.5659,31.2245,-1.5737,0,.112,.0181],[17.8698,31.228,-1.5708,0,.1182,.0238],[18.1737,31.2306,-1.5678,0,.1256,.0195],[18.4776,31.2324,-1.5647,0,.1354,.0067],[18.7815,31.2334,-1.5616,0,.1441,-.011],[19.0854,31.2334,-1.5583,0,.1485,-.0284],[19.3893,31.2325,-1.5551,0,.1477,-.0402],[19.6932,31.2306,-1.5517,0,.1423,-.043],[19.997,31.2278,-1.5483,0,.1344,-.036],[20.3009,31.224,-1.5448,0,.1259,-.0214],[20.6048,31.2193,-1.5412,0,.1183,-.0037],[20.9086,31.2135,-1.5376,0,.1144,.0119],[21.2125,31.2066,-1.5338,0,.1117,.0206],[21.5163,31.1987,-1.53,0,.1085,.0197],[21.82,31.1897,-1.526,0,.105,.0094],[22.1238,31.1796,-1.522,0,.1017,-.0073],[22.4275,31.1684,-1.5179,0,.0993,-.0254],[22.7311,31.156,-1.5137,0,.0985,-.0398],[23.0347,31.1423,-1.5094,0,.0993,-.046],[23.3383,31.1275,-1.5049,0,.1017,-.0424],[23.6417,31.1114,-1.5004,0,.1056,-.0302],[23.8946,31.0971,-1.4965,0,.1097,-.016],[24.1979,31.0786,-1.4918,0,.1153,.0013],[24.5012,31.0588,-1.4869,0,.1213,.0139],[24.8044,31.0376,-1.482,0,.1297,.018],[25.1074,31.0151,-1.4769,0,.1389,.0122],[25.4104,30.9911,-1.4717,0,.1456,-.0018],[25.7132,30.9656,-1.4663,0,.148,-.02],[26.016,30.9386,-1.4608,0,.1459,-.037],[26.3185,30.9101,-1.4552,0,.1406,-.048],[26.6209,30.88,-1.4495,0,.1339,-.0497],[26.9232,30.8482,-1.4436,0,.1272,-.0418],[27.2253,30.8149,-1.4375,0,.1212,-.0267],[27.5272,30.7798,-1.4313,0,.1169,-.0092],[27.8288,30.743,-1.4249,0,.1143,.0055],[28.1303,30.7044,-1.4183,0,.1115,.0129],[28.4315,30.6639,-1.4116,0,.108,.0106],[28.7325,30.6216,-1.4046,0,.1044,-9e-4],[29.0331,30.5774,-1.3975,0,.1013,-.0182],[29.3335,30.5311,-1.3902,0,.0991,-.0365],[29.6336,30.4829,-1.3827,0,.0982,-.0504],[29.9333,30.4326,-1.3749,0,.0987,-.0561],[30.2327,30.3801,-1.3669,0,.1004,-.052],[30.5317,30.3254,-1.3587,0,.1034,-.0396],[30.8302,30.2685,-1.3503,0,.1073,-.0227],[31.1283,30.2093,-1.3416,0,.1119,-.0065],[31.426,30.1476,-1.3327,0,.1168,.004],[31.7231,30.0836,-1.3234,0,.1222,.0056],[32.0196,30.017,-1.314,0,.1297,-.0025],[32.3156,29.9478,-1.3042,0,.1376,-.018],[32.6109,29.876,-1.2941,0,.1434,-.0368],[32.9056,29.8015,-1.2838,0,.1458,-.0535],[33.1996,29.7242,-1.2731,0,.1449,-.0636],[33.4927,29.644,-1.2621,0,.1419,-.0643],[33.7851,29.5608,-1.2507,0,.1381,-.0559],[34.0766,29.4746,-1.239,0,.1345,-.041],[34.3671,29.3853,-1.2268,0,.1313,-.0243],[34.6567,29.2928,-1.2143,0,.1282,-.0107],[34.9452,29.1969,-1.2014,0,.1248,-.0047],[35.2325,29.0977,-1.188,0,.1208,-.0081],[35.5186,28.995,-1.1742,0,.117,-.0203],[35.8034,28.8887,-1.1599,0,.1144,-.0382],[36.0868,28.7787,-1.1451,0,.1118,-.057],[36.3687,28.6649,-1.1299,0,.1089,-.072],[36.649,28.5472,-1.1142,0,.106,-.0792],[36.9276,28.4256,-1.098,0,.1032,-.0772],[37.2044,28.2998,-1.0814,0,.101,-.0669],[37.4793,28.1698,-1.0644,0,.0993,-.0517],[37.7521,28.0355,-1.047,0,.0982,-.036],[38.0227,27.8968,-1.0292,0,.0978,-.0246],[38.291,27.7537,-1.0111,0,.0981,-.0208],[38.5568,27.6061,-.9927,0,.0988,-.0261],[38.8201,27.4539,-.9742,0,.1001,-.0392],[39.0806,27.2971,-.9554,0,.1018,-.057],[39.3383,27.1356,-.9366,0,.1038,-.075],[39.593,26.9695,-.9177,0,.106,-.089],[39.8447,26.7988,-.8988,0,.1084,-.0955],[40.0932,26.6235,-.88,0,.111,-.0932],[40.3384,26.4435,-.8613,0,.1136,-.083],[40.5802,26.2591,-.8429,0,.1162,-.0675],[40.8185,26.0702,-.8246,0,.1187,-.0507],[41.0533,25.8769,-.8067,0,.1213,-.0365],[41.2845,25.6793,-.7891,0,.125,-.0284],[41.5121,25.4776,-.7719,0,.1289,-.0281],[41.736,25.2718,-.7551,0,.132,-.0353],[41.9562,25.0621,-.7388,0,.1339,-.0483],[42.1728,24.8486,-.723,0,.1348,-.0637],[42.3857,24.6315,-.7077,0,.135,-.078],[42.595,24.4109,-.6929,0,.1353,-.0878],[42.8007,24.187,-.6787,0,.136,-.0909],[43.0028,23.9598,-.6651,0,.137,-.0863],[43.2015,23.7297,-.652,0,.1382,-.075],[43.3968,23.4966,-.6396,0,.1392,-.059],[43.5888,23.2609,-.6276,0,.1399,-.0414],[43.7775,23.0225,-.6163,0,.1402,-.0252],[43.9631,22.7817,-.6055,0,.1402,-.0134],[44.1457,22.5387,-.5952,0,.1402,-.0078],[44.3254,22.2934,-.5854,0,.1401,-.0089],[44.5022,22.0462,-.5761,0,.1401,-.0162],[44.6763,21.797,-.5672,0,.1402,-.0279],[44.8478,21.546,-.5588,0,.1403,-.0414],[45.0169,21.2934,-.5508,0,.1403,-.054],[45.1835,21.0392,-.5431,0,.1401,-.0632],[45.3478,20.7834,-.5357,0,.1399,-.0672],[45.5099,20.5263,-.5286,0,.1396,-.0651],[45.6698,20.2679,-.5218,0,.1393,-.057],[45.8278,20.0082,-.5152,0,.139,-.0443],[45.9837,19.7473,-.5088,0,.1387,-.029],[46.1377,19.4853,-.5025,0,.1384,-.0134],[46.2899,19.2222,-.4963,0,.138,1e-4],[46.4403,18.9581,-.4902,0,.1377,.0095],[46.5889,18.693,-.4842,0,.1373,.0134],[46.7358,18.4269,-.4781,0,.1369,.0113],[46.881,18.1599,-.472,0,.1365,.0038],[47.0245,17.892,-.4659,0,.1361,-.0077],[47.1664,17.6232,-.4597,0,.1357,-.0215],[47.3065,17.3535,-.4535,0,.1352,-.0353],[47.445,17.083,-.4471,0,.1348,-.047],[47.5817,16.8116,-.4406,0,.1344,-.0548],[47.7167,16.5393,-.434,0,.134,-.0576],[47.85,16.2662,-.4272,0,.1336,-.0551],[47.9816,15.9922,-.4203,0,.1332,-.0477],[48.1113,15.7173,-.4131,0,.1327,-.0365],[48.2391,15.4416,-.4058,0,.1323,-.0234],[48.3651,15.165,-.3983,0,.1319,-.0102],[48.4891,14.8875,-.3907,0,.1315,.0011],[48.6111,14.6092,-.3828,0,.1312,.0089],[48.7311,14.3299,-.3747,0,.1308,.012],[48.849,14.0498,-.3664,0,.1304,.0101],[48.9647,13.7687,-.358,0,.1301,.0033],[49.0782,13.4868,-.3493,0,.1297,-.0073],[49.1894,13.2039,-.3405,0,.1294,-.0204],[49.2982,12.9201,-.3315,0,.1291,-.0343],[49.4047,12.6355,-.3223,0,.1288,-.0472],[49.5087,12.3499,-.313,0,.1285,-.0576],[49.6102,12.0634,-.3035,0,.1282,-.0643],[49.7092,11.776,-.2939,0,.128,-.0665],[49.8055,11.4877,-.2841,0,.1277,-.0642],[49.8991,11.1985,-.2741,0,.1275,-.0577],[49.99,10.9085,-.2641,0,.1273,-.0481],[50.0781,10.6176,-.2539,0,.1271,-.0366],[50.1634,10.3258,-.2436,0,.127,-.0246],[50.2457,10.0332,-.2332,0,.1268,-.0136],[50.3252,9.7398,-.2227,0,.1267,-.0048],[50.4017,9.4457,-.212,0,.1265,7e-4],[50.4751,9.1507,-.2013,0,.1264,.0024],[50.5455,8.855,-.1904,0,.1263,2e-4],[50.6128,8.5586,-.1794,0,.1263,-.0057],[50.6769,8.2614,-.1683,0,.1262,-.0145],[50.7379,7.9636,-.157,0,.1261,-.0255],[50.7956,7.6652,-.1455,0,.1261,-.0374],[50.85,7.3661,-.134,0,.1261,-.0491],[50.901,7.0665,-.1222,0,.1261,-.0595],[50.9487,6.7663,-.1102,0,.1261,-.0678],[50.9929,6.4655,-.0981,0,.1261,-.0733],[51.0337,6.1643,-.0858,0,.1261,-.0757],[51.0709,5.8626,-.0732,0,.1261,-.0749],[51.1044,5.5604,-.0604,0,.1262,-.0711],[51.1343,5.2579,-.0473,0,.1262,-.0648],[51.1605,4.9551,-.034,0,.1263,-.0567],[51.1828,4.6519,-.0205,0,.1263,-.0475],[51.2012,4.3484,-.0067,0,.1264,-.038],[51.2177,3.9941,.0097,0,.1265,-.0277],[51.2274,3.6903,.024,0,.1266,-.0203],[51.233,3.3863,.0385,0,.1266,-.0146],[51.2344,3.0823,.0531,0,.1267,-.0112],[51.2316,2.7783,.0679,0,.1268,-.01],[51.2244,2.4744,.0827,0,.1269,-.0112],[51.2129,2.1706,.0976,0,.127,-.0146],[51.1969,1.8669,.1125,0,.127,-.0198],[51.1766,1.5636,.1273,0,.1271,-.0265],[51.1518,1.2606,.142,0,.1272,-.0342],[51.1225,.9579,.1566,0,.1272,-.0425],[51.0889,.6558,.171,0,.1273,-.0508],[51.0508,.3541,.1852,0,.1273,-.0587],[51.0083,.0531,.199,0,.1274,-.0659],[50.9616,-.2473,.2126,0,.1274,-.072],[50.9105,-.5471,.2258,0,.1274,-.0769],[50.8553,-.846,.2387,0,.1274,-.0803],[50.7961,-1.1442,.2511,0,.1274,-.0821],[50.7328,-1.4416,.2631,0,.1273,-.0824],[50.6657,-1.7381,.2746,0,.1273,-.0812],[50.5948,-2.0337,.2857,0,.1272,-.0787],[50.5203,-2.3284,.2962,0,.1271,-.0748],[50.4423,-2.6223,.3063,0,.127,-.0699],[50.361,-2.9152,.3159,0,.1268,-.0641],[50.2764,-3.2072,.325,0,.1267,-.0576],[50.1888,-3.4982,.3336,0,.1265,-.0506],[50.0983,-3.7884,.3417,0,.1263,-.0433],[50.005,-4.0777,.3494,0,.1261,-.0359],[49.909,-4.3661,.3566,0,.1259,-.0285],[49.8106,-4.6537,.3634,0,.1257,-.0213],[49.7098,-4.9404,.3698,0,.1254,-.0144],[49.6068,-5.2264,.3758,0,.1251,-.008],[49.5017,-5.5116,.3815,0,.1248,-.0022],[49.3946,-5.796,.3869,0,.1245,.003],[49.2857,-6.0797,.392,0,.1242,.0075],[49.175,-6.3628,.3968,0,.1239,.0112],[49.0627,-6.6452,.4014,0,.1235,.0142],[48.9488,-6.927,.4059,0,.1231,.0164],[48.8334,-7.2081,.4101,0,.1227,.0178],[48.7166,-7.4887,.4143,0,.1223,.0184],[48.5984,-7.7687,.4184,0,.1219,.0183],[48.479,-8.0481,.4224,0,.1215,.0174],[48.3583,-8.3271,.4264,0,.121,.0159],[48.2364,-8.6054,.4304,0,.1206,.0137],[48.1133,-8.8833,.4344,0,.1201,.011],[47.989,-9.1606,.4385,0,.1197,.0078],[47.8636,-9.4375,.4427,0,.1195,.0042],[47.737,-9.7138,.447,0,.1192,2e-4],[47.6093,-9.9895,.4514,0,.1188,-.0041],[47.4803,-10.2647,.4559,0,.1183,-.0086],[47.3502,-10.5394,.4606,0,.1178,-.0131],[47.2189,-10.8135,.4655,0,.1173,-.0178],[47.0864,-11.0869,.4705,0,.1168,-.0224],[46.9526,-11.3598,.4757,0,.1162,-.0269],[46.8175,-11.632,.4811,0,.1156,-.0313],[46.681,-11.9036,.4867,0,.1151,-.0355],[46.5432,-12.1744,.4926,0,.1145,-.0394],[46.4039,-12.4446,.4986,0,.1139,-.043],[46.2632,-12.7139,.5049,0,.1133,-.0463],[46.1209,-12.9825,.5114,0,.1127,-.0493],[45.9771,-13.2502,.518,0,.1121,-.0519],[45.8316,-13.5171,.5249,0,.1114,-.054],[45.6845,-13.783,.532,0,.1108,-.0558],[45.5356,-14.048,.5393,0,.1101,-.0572],[45.385,-14.312,.5468,0,.1095,-.0582],[45.2326,-14.5749,.5545,0,.1088,-.0588],[45.0784,-14.8368,.5624,0,.1082,-.0591],[44.9222,-15.0975,.5704,0,.1075,-.059],[44.7641,-15.3571,.5787,0,.1068,-.0585],[44.604,-15.6154,.5871,0,.1061,-.0578],[44.4419,-15.8725,.5956,0,.1055,-.0569],[44.2777,-16.1283,.6043,0,.1048,-.0557],[44.1115,-16.3828,.6132,0,.1041,-.0543],[43.9431,-16.6358,.6222,0,.1035,-.0527],[43.7726,-16.8874,.6314,0,.1028,-.051],[43.5999,-17.1375,.6407,0,.1022,-.0492],[43.425,-17.3861,.6502,0,.1016,-.0473],[43.2479,-17.6331,.6598,0,.101,-.0453],[43.0685,-17.8785,.6696,0,.1004,-.0434],[42.8868,-18.1222,.6796,0,.0999,-.0414],[42.7029,-18.3641,.6897,0,.0994,-.0395],[42.5166,-18.6043,.7,0,.099,-.0376],[42.328,-18.8427,.7105,0,.0986,-.0358],[42.137,-19.0792,.7212,0,.0983,-.0341],[41.9437,-19.3137,.7322,0,.098,-.0325],[41.7479,-19.5462,.7434,0,.0979,-.031],[41.5496,-19.7766,.7549,0,.0978,-.0296],[41.3489,-20.0049,.7666,0,.0978,-.0284],[41.1457,-20.231,.7787,0,.0979,-.0274],[40.94,-20.4548,.7911,0,.0981,-.0265],[40.7317,-20.6762,.8038,0,.0984,-.0258],[40.5208,-20.8951,.817,0,.0989,-.0253],[40.3072,-21.1114,.8305,0,.0995,-.0249],[40.091,-21.3251,.8445,0,.1002,-.0247],[39.872,-21.5359,.859,0,.1011,-.0248],[39.6503,-21.7439,.8739,0,.1022,-.025],[39.4257,-21.9488,.8895,0,.1034,-.0254],[39.1983,-22.1506,.9057,0,.1048,-.026],[38.9679,-22.349,.9225,0,.1063,-.0268],[38.7345,-22.5439,.9401,0,.1081,-.0279],[38.4981,-22.7351,.9586,0,.11,-.0293],[38.2586,-22.9224,.978,0,.1121,-.0309],[38.0159,-23.1056,.9983,0,.1143,-.0328],[37.77,-23.2844,1.0197,0,.1166,-.035],[37.5207,-23.4586,1.0422,0,.1191,-.0375],[37.268,-23.6279,1.0658,0,.122,-.0403],[37.0119,-23.7919,1.0906,0,.1262,-.0434],[36.7523,-23.9504,1.1166,0,.1307,-.0467],[36.4891,-24.103,1.1438,0,.1346,-.0503],[36.2223,-24.2492,1.1721,0,.1373,-.0542],[35.9519,-24.3888,1.2015,0,.1387,-.0582],[35.678,-24.5214,1.2318,0,.1395,-.0624],[35.4006,-24.6465,1.2631,0,.1399,-.0667],[35.1197,-24.7637,1.2951,0,.1402,-.0709],[34.8354,-24.8728,1.3278,0,.1404,-.0752],[34.5481,-24.9732,1.3609,0,.14,-.0793],[34.2577,-25.0648,1.3945,0,.1387,-.0832],[33.9645,-25.1473,1.4282,0,.1363,-.087],[33.6689,-25.2203,1.4619,0,.1326,-.0905],[33.371,-25.2836,1.4955,0,.1279,-.0937],[33.0711,-25.3372,1.5288,0,.1224,-.0966],[32.7697,-25.3809,1.5616,0,.1171,-.099],[32.467,-25.4147,1.5937,0,.1138,-.1011],[32.1633,-25.4385,1.6251,0,.1107,-.1028],[31.859,-25.4525,1.6556,0,.1071,-.104],[31.5545,-25.4568,1.685,0,.1036,-.1047],[31.25,-25.4515,1.7133,0,.1006,-.105],[30.9458,-25.4369,1.7403,0,.0989,-.1048],[30.6422,-25.4132,1.7659,0,.0989,-.1042],[30.3395,-25.3809,1.7901,0,.1008,-.1031],[30.0378,-25.3402,1.8127,0,.1047,-.1016],[29.7373,-25.2916,1.8339,0,.1102,-.0997],[29.4382,-25.2355,1.8534,0,.1168,-.0974],[29.1405,-25.1722,1.8713,0,.1247,-.0948],[28.8444,-25.1024,1.8877,0,.1355,-.0918],[28.5498,-25.0264,1.9024,0,.1453,-.0886],[28.2568,-24.9447,1.9155,0,.1499,-.0851],[27.9653,-24.8578,1.927,0,.1476,-.0814],[27.6754,-24.7662,1.9371,0,.1386,-.0776],[27.3868,-24.6703,1.9456,0,.1257,-.0737],[27.0996,-24.5706,1.9528,0,.1134,-.0697],[26.8136,-24.4676,1.9585,0,.1074,-.0657],[26.5287,-24.3616,1.963,0,.1037,-.0617],[26.2447,-24.2531,1.9663,0,.1007,-.0578],[25.9616,-24.1424,1.9685,0,.099,-.0539],[25.6792,-24.0301,1.9696,0,.0994,-.0502],[25.3974,-23.9163,1.9698,0,.1024,-.0467],[25.116,-23.8014,1.9692,0,.1081,-.0433],[24.835,-23.6858,1.9677,0,.1155,-.0401],[24.5541,-23.5698,1.9656,0,.1241,-.0372],[24.2734,-23.4535,1.9629,0,.1358,-.0345],[23.9926,-23.3372,1.9596,0,.1463,-.032],[23.7117,-23.2212,1.956,0,.1505,-.0298],[23.4306,-23.1056,1.952,0,.1461,-.0278],[23.1493,-22.9906,1.9478,0,.1341,-.0261],[22.8677,-22.8764,1.9434,0,.1181,-.0247],[22.5858,-22.763,1.9389,0,.1077,-.0235],[22.3034,-22.6506,1.9344,0,.1028,-.0226],[22.0206,-22.5393,1.9299,0,.0999,-.0219],[21.7374,-22.429,1.9255,0,.0984,-.0214],[21.4538,-22.3199,1.9211,0,.0988,-.0211],[21.1697,-22.212,1.917,0,.1016,-.0211],[20.8852,-22.1052,1.913,0,.1069,-.0212],[20.6002,-21.9996,1.9093,0,.114,-.0214],[20.3148,-21.8952,1.9058,0,.1221,-.0218],[20.029,-21.7918,1.9026,0,.1333,-.0223],[19.7428,-21.6895,1.8996,0,.1445,-.0229],[19.4563,-21.5883,1.8969,0,.1504,-.0235],[19.1694,-21.488,1.8945,0,.1482,-.0242],[18.8822,-21.3885,1.8924,0,.1383,-.0249],[18.5948,-21.2899,1.8905,0,.1237,-.0256],[18.3071,-21.1921,1.8888,0,.1112,-.0263],[18.0191,-21.0949,1.8874,0,.1054,-.027],[17.731,-20.9984,1.8861,0,.102,-.0276],[17.4426,-20.9025,1.885,0,.0996,-.0281],[17.1541,-20.807,1.884,0,.0986,-.0285],[16.8654,-20.712,1.8831,0,.0996,-.0288],[16.5766,-20.6173,1.8823,0,.1031,-.029],[16.2877,-20.5231,1.8815,0,.1088,-.0291],[15.9987,-20.4292,1.8806,0,.1161,-.029],[15.7096,-20.3355,1.8797,0,.1248,-.0288],[15.4204,-20.2422,1.8787,0,.1366,-.0284],[15.1311,-20.1492,1.8776,0,.1467,-.0278],[14.8417,-20.0564,1.8764,0,.1507,-.0271],[14.5522,-19.964,1.8749,0,.1467,-.0262],[14.2626,-19.8719,1.8731,0,.1358,-.0252],[13.9729,-19.7802,1.8711,0,.1213,-.0239],[13.683,-19.6889,1.8689,0,.1106,-.0226],[13.393,-19.5981,1.8662,0,.1056,-.021],[13.1028,-19.5079,1.8632,0,.1023,-.0193],[12.8124,-19.4182,1.8598,0,.0998,-.0174],[12.5218,-19.3293,1.856,0,.0987,-.0154],[12.2309,-19.2412,1.8517,0,.0996,-.0132],[11.9398,-19.1541,1.847,0,.103,-.0109],[11.6484,-19.0679,1.8418,0,.1086,-.0085],[11.3566,-18.9829,1.8361,0,.1157,-.0059],[11.0645,-18.8992,1.8299,0,.1238,-.0032],[10.7719,-18.8168,1.8231,0,.135,-4e-4],[10.4789,-18.7361,1.8158,0,.1453,.0025],[10.1855,-18.657,1.808,0,.1503,.0056],[9.8916,-18.5797,1.7996,0,.1476,.0087],[9.5971,-18.5044,1.7907,0,.1381,.0119],[9.3021,-18.4313,1.7811,0,.1247,.0152],[9.0065,-18.3606,1.771,0,.1133,.0185],[8.7104,-18.2923,1.7604,0,.108,.0219],[8.4136,-18.2266,1.7492,0,.1045,.0254],[8.1162,-18.1638,1.7373,0,.1015,.0289],[7.8182,-18.1039,1.725,0,.0994,.0325],[7.5196,-18.0472,1.712,0,.0988,.0361],[7.2203,-17.9939,1.6985,0,.1003,.0398],[6.9205,-17.9441,1.6844,0,.104,.0434],[6.62,-17.898,1.6697,0,.1095,.0471],[6.3189,-17.8558,1.6545,0,.1162,.0508],[6.0173,-17.8176,1.6388,0,.1236,.0544],[5.7152,-17.7836,1.6225,0,.1338,.0581],[5.4126,-17.7541,1.6057,0,.1437,.0617],[5.1096,-17.7291,1.5884,0,.1492,.0653],[4.8062,-17.7089,1.5706,0,.1486,.0688],[4.5026,-17.6936,1.5524,0,.1423,.0722],[4.1987,-17.6833,1.5339,0,.1325,.0755],[3.8946,-17.6783,1.5149,0,.1221,.0787],[3.5905,-17.6786,1.4958,0,.1147,.0818],[3.2865,-17.6844,1.4764,0,.1115,.0847],[2.9826,-17.6957,1.4568,0,.109,.0873],[2.679,-17.7127,1.4372,0,.106,.0898],[2.3757,-17.7354,1.4176,0,.1028,.092],[2.0729,-17.7639,1.398,0,.1002,.0939],[1.7707,-17.7982,1.3786,0,.0987,.0955],[1.4692,-17.8383,1.3594,0,.0985,.0968],[1.1686,-17.8843,1.3405,0,.0998,.0977],[.8689,-17.9359,1.3219,0,.1025,.0984],[.5702,-17.9933,1.3037,0,.1062,.0987],[.2726,-18.0563,1.286,0,.1107,.0988],[-.0237,-18.1248,1.2688,0,.1155,.0985],[-.3187,-18.1987,1.2522,0,.1205,.0978],[-.6123,-18.2778,1.2363,0,.1272,.0969],[-.9045,-18.3621,1.221,0,.1349,.0957],[-1.1952,-18.4512,1.2065,0,.1413,.0942],[-1.4845,-18.5451,1.1926,0,.1447,.0925],[-1.7722,-18.6435,1.1796,0,.145,.0906],[-2.0584,-18.7462,1.1673,0,.1429,.0884],[-2.343,-18.853,1.1558,0,.1399,.0861],[-2.6262,-18.9637,1.1451,0,.1371,.0836],[-2.9079,-19.078,1.1352,0,.1348,.081],[-3.1881,-19.1958,1.1261,0,.1328,.0783],[-3.467,-19.3168,1.1177,0,.1306,.0755],[-3.7446,-19.4408,1.1101,0,.1278,.0727],[-4.0209,-19.5675,1.1033,0,.1241,.0698],[-4.296,-19.6967,1.0972,0,.1199,.0669],[-4.57,-19.8283,1.0917,0,.1169,.0641],[-4.843,-19.9619,1.0869,0,.1148,.0613],[-5.115,-20.0975,1.0827,0,.1125,.0585],[-5.3862,-20.2347,1.0791,0,.11,.0557],[-5.6566,-20.3735,1.0761,0,.1073,.0531],[-5.9262,-20.5137,1.0735,0,.1046,.0506],[-6.1953,-20.655,1.0714,0,.1023,.0481],[-6.4638,-20.7974,1.0697,0,.1004,.0458],[-6.7318,-20.9406,1.0685,0,.099,.0435],[-6.9994,-21.0846,1.0675,0,.0982,.0414],[-7.2667,-21.2293,1.0669,0,.0978,.0394],[-7.5337,-21.3744,1.0665,0,.098,.0376],[-7.8004,-21.52,1.0663,0,.0987,.0358],[-8.067,-21.6659,1.0664,0,.0999,.0342],[-8.3335,-21.8121,1.0666,0,.1015,.0327],[-8.5998,-21.9584,1.0669,0,.1035,.0314],[-8.8661,-22.1048,1.0673,0,.1059,.0301],[-9.1324,-22.2512,1.0678,0,.1086,.029],[-9.3987,-22.3977,1.0684,0,.1116,.028],[-9.665,-22.5442,1.0689,0,.1147,.027],[-9.9313,-22.6905,1.0695,0,.1179,.0262],[-10.1976,-22.8368,1.0701,0,.1214,.0254],[-10.4641,-22.983,1.0707,0,.1264,.0247],[-10.7305,-23.1291,1.0712,0,.1318,.0241],[-10.9971,-23.2751,1.0718,0,.1363,.0236],[-11.2637,-23.4209,1.0723,0,.1391,.023],[-11.5304,-23.5666,1.0728,0,.1402,.0226],[-11.7972,-23.7122,1.0732,0,.1403,.0221],[-12.064,-23.8576,1.0736,0,.14,.0217],[-12.3309,-24.0029,1.074,0,.1399,.0212],[-12.5979,-24.1481,1.0745,0,.1399,.0208],[-12.8649,-24.2932,1.0749,0,.1399,.0204],[-13.132,-24.4382,1.0753,0,.1393,.0199],[-13.3991,-24.583,1.0758,0,.138,.0194],[-13.6663,-24.7278,1.0763,0,.1358,.0189],[-13.9336,-24.8724,1.0769,0,.133,.0184],[-14.201,-25.0169,1.0775,0,.1298,.0178],[-14.4684,-25.1612,1.0783,0,.1264,.0171],[-14.7359,-25.3054,1.0792,0,.1231,.0165],[-15.0035,-25.4494,1.0802,0,.1198,.0157],[-15.2712,-25.5932,1.0814,0,.1175,.0149],[-15.5391,-25.7368,1.0828,0,.1158,.014],[-15.807,-25.8802,1.0844,0,.1137,.0131],[-16.0752,-26.0232,1.0862,0,.1112,.0121],[-16.3435,-26.1659,1.0882,0,.1085,.011],[-16.612,-26.3082,1.0905,0,.1058,.0098],[-16.8808,-26.45,1.093,0,.1033,.0086],[-17.1498,-26.5913,1.0959,0,.1013,.0073],[-17.4191,-26.7321,1.0991,0,.0997,.0059],[-17.6888,-26.8723,1.1025,0,.0985,.0044],[-17.9588,-27.0117,1.1064,0,.0979,.0029],[-18.2293,-27.1503,1.1106,0,.0979,.0013],[-18.5001,-27.2881,1.1151,0,.0984,-4e-4],[-18.7715,-27.4249,1.1201,0,.0994,-.0022],[-19.0434,-27.5606,1.1254,0,.1009,-.004],[-19.3159,-27.6952,1.1312,0,.103,-.0059],[-19.589,-27.8285,1.1374,0,.1054,-.0079],[-19.8628,-27.9605,1.144,0,.1083,-.0099],[-20.1372,-28.091,1.151,0,.1115,-.012],[-20.4124,-28.2199,1.1586,0,.1149,-.0142],[-20.6885,-28.3471,1.1666,0,.1184,-.0165],[-20.9653,-28.4725,1.1752,0,.1225,-.0189],[-21.2431,-28.5958,1.1842,0,.1282,-.0213],[-21.5218,-28.7171,1.1938,0,.1342,-.0238],[-21.8014,-28.8362,1.204,0,.1389,-.0265],[-22.0821,-28.9528,1.2147,0,.1415,-.0292],[-22.3638,-29.0668,1.2261,0,.1421,-.032],[-22.6467,-29.1782,1.238,0,.1416,-.0349],[-22.9306,-29.2866,1.2506,0,.1405,-.0378],[-23.2157,-29.392,1.2639,0,.1394,-.0409],[-23.502,-29.4942,1.2778,0,.1382,-.0441],[-23.7895,-29.5929,1.2925,0,.1365,-.0474],[-24.0783,-29.6879,1.3079,0,.1341,-.0508],[-24.3683,-29.7791,1.324,0,.1306,-.0542],[-24.6595,-29.8663,1.341,0,.1261,-.0578],[-24.952,-29.9492,1.3587,0,.121,-.0615],[-25.2458,-30.0275,1.3772,0,.1165,-.0653],[-25.5408,-30.1011,1.3966,0,.1137,-.0692],[-25.8371,-30.1696,1.4169,0,.111,-.0731],[-26.1345,-30.2329,1.4381,0,.1078,-.0772],[-26.4331,-30.2907,1.4602,0,.1046,-.0813],[-26.7328,-30.3426,1.4832,0,.1016,-.0855],[-27.0334,-30.3884,1.507,0,.0994,-.0897],[-27.335,-30.4279,1.5317,0,.0983,-.0939],[-27.6374,-30.4607,1.5571,0,.0985,-.0981],[-27.9406,-30.4866,1.5831,0,.1,-.1022],[-28.2442,-30.5053,1.6098,0,.103,-.1062],[-28.5483,-30.5166,1.6369,0,.1072,-.1099],[-28.8526,-30.5202,1.6643,0,.1124,-.1134],[-29.1568,-30.5161,1.692,0,.1183,-.1166],[-29.4609,-30.504,1.7197,0,.1255,-.1194],[-29.7646,-30.4838,1.7474,0,.1352,-.1218],[-30.0676,-30.4555,1.7749,0,.1439,-.1237],[-30.3698,-30.4189,1.802,0,.1484,-.1252],[-30.6709,-30.3743,1.8287,0,.1475,-.1262],[-30.9706,-30.3215,1.8548,0,.1414,-.1266],[-31.2689,-30.2607,1.8802,0,.1319,-.1265],[-31.5654,-30.1921,1.9049,0,.1211,-.1259],[-31.86,-30.1157,1.9286,0,.1133,-.1248],[-32.1526,-30.0319,1.9514,0,.1091,-.1233],[-32.443,-29.9409,1.9732,0,.1054,-.1213],[-32.731,-29.8429,1.9939,0,.1019,-.1189],[-33.0167,-29.7382,2.0135,0,.0996,-.1162],[-33.3,-29.6272,2.0319,0,.0995,-.1132],[-33.5808,-29.5101,2.0491,0,.1021,-.1098],[-33.8591,-29.3874,2.0652,0,.1074,-.1063],[-34.135,-29.2593,2.0801,0,.1147,-.1025],[-34.4085,-29.1262,2.0938,0,.1235,-.0987],[-34.6796,-28.9885,2.1065,0,.1356,-.0947],[-34.9485,-28.8464,2.118,0,.1464,-.0907],[-35.2152,-28.7004,2.1284,0,.1507,-.0867],[-35.4798,-28.5506,2.1379,0,.1458,-.0827],[-35.7425,-28.3976,2.1464,0,.1325,-.0788],[-36.0033,-28.2414,2.154,0,.1153,-.075],[-36.2625,-28.0825,2.1608,0,.1052,-.0713],[-36.52,-27.9211,2.1668,0,.1003,-.0678],[-36.7761,-27.7574,2.1722,0,.098,-.0644],[-37.0309,-27.5917,2.177,0,.0981,-.0613],[-37.2845,-27.4241,2.1812,0,.101,-.0584],[-37.537,-27.2549,2.185,0,.1068,-.0557],[-37.7885,-27.0843,2.1885,0,.1149,-.0532],[-38.0391,-26.9123,2.1916,0,.1243,-.051],[-38.2888,-26.7392,2.1945,0,.137,-.0491],[-38.5379,-26.565,2.1973,0,.1475,-.0474],[-38.7862,-26.3898,2.2,0,.1502,-.046],[-39.0339,-26.2137,2.2027,0,.1424,-.0448],[-39.281,-26.0368,2.2054,0,.1263,-.0439],[-39.5276,-25.8591,2.2083,0,.1102,-.0432],[-39.7735,-25.6806,2.2113,0,.1022,-.0428],[-40.019,-25.5014,2.2145,0,.0984,-.0426],[-40.2638,-25.3214,2.218,0,.0975,-.0426],[-40.5081,-25.1406,2.2218,0,.0996,-.0428],[-40.7518,-24.9591,2.2259,0,.105,-.0432],[-40.9948,-24.7766,2.2304,0,.113,-.0438],[-41.2372,-24.5932,2.2352,0,.1223,-.0446],[-41.4788,-24.4089,2.2404,0,.1349,-.0455],[-41.7196,-24.2235,2.246,0,.1464,-.0465],[-41.9596,-24.0371,2.252,0,.1505,-.0477],[-42.1987,-23.8494,2.2585,0,.1439,-.0489],[-42.4367,-23.6605,2.2653,0,.1281,-.0502],[-42.6737,-23.4702,2.2725,0,.1104,-.0516],[-42.9095,-23.2784,2.2801,0,.1014,-.053],[-43.144,-23.0852,2.2882,0,.0975,-.0544],[-43.3773,-22.8903,2.2965,0,.097,-.0559],[-43.6091,-22.6938,2.3053,0,.0997,-.0574],[-43.8395,-22.4956,2.3143,0,.1057,-.0589],[-44.0683,-22.2955,2.3237,0,.1141,-.0603],[-44.2954,-22.0935,2.3334,0,.1241,-.0617],[-44.5207,-21.8895,2.3433,0,.1373,-.0631],[-44.7443,-21.6836,2.3535,0,.148,-.0645],[-44.9659,-21.4756,2.364,0,.1498,-.0657],[-45.1855,-21.2654,2.3746,0,.1403,-.0669],[-45.4031,-21.0532,2.3855,0,.1221,-.0681],[-45.6185,-20.8387,2.3965,0,.1064,-.0691],[-45.8316,-20.622,2.4076,0,.0991,-.0701],[-46.0425,-20.4031,2.4189,0,.0966,-.0709],[-46.2511,-20.182,2.4303,0,.0979,-.0717],[-46.4572,-19.9586,2.4418,0,.1029,-.0723],[-46.6609,-19.7329,2.4534,0,.111,-.0728],[-46.862,-19.505,2.4651,0,.1207,-.0732],[-47.0606,-19.2748,2.4768,0,.1335,-.0734],[-47.2565,-19.0424,2.4886,0,.1457,-.0735],[-47.4497,-18.8077,2.5005,0,.1499,-.0735],[-47.6402,-18.5708,2.5125,0,.1423,-.0733],[-47.8279,-18.3317,2.5246,0,.1244,-.073],[-48.0128,-18.0905,2.5367,0,.1063,-.0724],[-48.1948,-17.847,2.549,0,.098,-.0718],[-48.3739,-17.6013,2.5614,0,.0957,-.0709],[-48.55,-17.3536,2.574,0,.0979,-.0699],[-48.7231,-17.1036,2.5867,0,.1042,-.0687],[-48.8931,-16.8516,2.5997,0,.1135,-.0674],[-49.0599,-16.5975,2.6128,0,.1243,-.0658],[-49.2235,-16.3413,2.6263,0,.1383,-.0641],[-49.3838,-16.083,2.64,0,.1485,-.0622],[-49.5407,-15.8226,2.654,0,.1481,-.0602],[-49.6942,-15.5602,2.6684,0,.135,-.058],[-49.8441,-15.2957,2.6831,0,.114,-.0556],[-49.9903,-15.0291,2.6983,0,.1008,-.0531],[-50.1328,-14.7605,2.714,0,.0958,-.0506],[-50.2713,-14.4899,2.7302,0,.0965,-.048],[-50.4058,-14.2172,2.7469,0,.102,-.0454],[-50.536,-13.9425,2.7641,0,.1111,-.0428],[-50.662,-13.6657,2.7818,0,.1218,-.0402],[-50.7834,-13.387,2.8001,0,.1349,-.0378],[-50.9001,-13.1062,2.8188,0,.1462,-.0355],[-51.0119,-12.8234,2.838,0,.1477,-.0334],[-51.1188,-12.5387,2.8576,0,.136,-.0315],[-51.2204,-12.2521,2.8775,0,.1152,-.0301],[-51.3167,-11.9636,2.8978,0,.1015,-.0291],[-51.4075,-11.6734,2.9183,0,.0962,-.0286],[-51.4927,-11.3814,2.939,0,.0972,-.0287],[-51.572,-11.0878,2.9598,0,.1034,-.0296],[-51.6455,-10.7927,2.9806,0,.1133,-.0312],[-51.713,-10.4961,3.0014,0,.1248,-.0337],[-51.7745,-10.1982,3.022,0,.1391,-.037],[-51.8299,-9.8991,3.0424,0,.1484,-.0413],[-51.8791,-9.599,3.0625,0,.1455,-.0464],[-51.9223,-9.2979,3.0822,0,.1294,-.0522],[-51.9593,-8.996,3.1015,0,.1086,-.0587],[-51.9903,-8.6934,3.1203,0,.0981,-.0655],[-52.0154,-8.3903,3.1386,0,.0956,-.0724],[-52.0345,-8.0867,3.1562,0,.0994,-.079],[-52.0479,-7.7829,3.1732,0,.1079,-.085],[-52.0557,-7.4789,3.1895,0,.1189,-.09],[-52.0581,-7.1748,3.205,0,.1323,-.0934],[-52.0551,-6.8707,3.2199,0,.1451,-.095],[-52.0471,-6.5667,3.2339,0,.1484,-.0945],[-52.0342,-6.2629,3.2472,0,.1379,-.0915],[-52.0166,-5.9593,3.2597,0,.1166,-.0861],[-51.9945,-5.6561,3.2715,0,.1008,-.0784],[-51.9683,-5.3532,3.2825,0,.0952,-.0686],[-51.9379,-5.0507,3.2927,0,.0967,-.0572],[-51.9038,-4.7486,3.3023,0,.1037,-.0448],[-51.8662,-4.4469,3.3111,0,.1142,-.0323],[-51.8252,-4.1457,3.3193,0,.1259,-.0203],[-51.7811,-3.8449,3.3269,0,.1398,-.0099],[-51.7341,-3.5446,3.3339,0,.148,-.0016],[-51.6843,-3.2448,3.3403,0,.1438,.0039],[-51.6321,-2.9454,3.3463,0,.1266,.0063],[-51.5775,-2.6464,3.3518,0,.1072,.0053],[-51.5208,-2.3478,3.3569,0,.0979,.0012],[-51.462,-2.0496,3.3617,0,.0961,-.0055],[-51.4014,-1.7517,3.3662,0,.1004,-.0142],[-51.3391,-1.4543,3.3704,0,.1092,-.0238],[-51.2751,-1.1572,3.3744,0,.1202,-.0333],[-51.2097,-.8604,3.3783,0,.1342,-.0417],[-51.1428,-.5639,3.382,0,.1465,-.048],[-51.0746,-.2678,3.3857,0,.1485,-.0515],[-51.0051,.0281,3.3894,0,.1366,-.0516],[-50.9344,.3237,3.393,0,.1152,-.0482],[-50.8625,.6189,3.3967,0,.1011,-.0415],[-50.7895,.9139,3.4005,0,.0958,-.0322],[-50.7153,1.2086,3.4045,0,.0973,-.021],[-50.6399,1.5031,3.4085,0,.104,-.0092],[-50.5634,1.7972,3.4127,0,.1142,.0022],[-50.4857,2.091,3.4171,0,.1258,.0118],[-50.4068,2.3845,3.4217,0,.1396,.0188],[-50.3266,2.6776,3.4266,0,.1481,.0222],[-50.2452,2.9704,3.4316,0,.1444,.0217],[-50.1624,3.2628,3.4369,0,.1278,.0172],[-50.0783,3.5549,3.4425,0,.1072,.0092],[-49.9927,3.8465,3.4483,0,.0972,-.0016],[-49.9057,4.1377,3.4543,0,.0951,-.0141],[-49.817,4.4284,3.4606,0,.0991,-.027],[-49.7268,4.7186,3.4671,0,.1077,-.0388],[-49.6349,5.0082,3.4739,0,.1186,-.0485],[-49.5412,5.2974,3.4809,0,.1319,-.0548],[-49.4457,5.5859,3.488,0,.145,-.0571],[-49.3483,5.8738,3.4954,0,.1491,-.0552],[-49.249,6.161,3.503,0,.1397,-.0493],[-49.1478,6.4476,3.5107,0,.1193,-.0401],[-49.0444,6.7334,3.5186,0,.1034,-.0288],[-48.939,7.0185,3.5267,0,.0967,-.0167],[-48.8315,7.3028,3.5348,0,.0965,-.0055],[-48.7218,7.5862,3.5431,0,.1018,.0034],[-48.6099,7.8688,3.5515,0,.1111,.0088],[-48.4957,8.1504,3.5599,0,.1222,.0099],[-48.3793,8.4312,3.5684,0,.1364,.0063],[-48.2605,8.711,3.577,0,.1477,-.0015],[-48.1395,8.9898,3.5856,0,.1482,-.0128],[-48.0161,9.2676,3.5943,0,.1353,-.0261],[-47.8904,9.5443,3.603,0,.1138,-.0396],[-47.7624,9.82,3.6118,0,.1002,-.0517],[-47.632,10.0945,3.6205,0,.0953,-.0606],[-47.4992,10.3679,3.6293,0,.0967,-.065],[-47.3641,10.6402,3.6382,0,.1029,-.0644],[-47.2266,10.9112,3.647,0,.1126,-.0587],[-47.0867,11.1811,3.6559,0,.1236,-.0487],[-46.9445,11.4497,3.6648,0,.1372,-.0358],[-46.7999,11.7171,3.6737,0,.1475,-.0219],[-46.653,11.9831,3.6827,0,.1473,-.0091],[-46.5037,12.2479,3.6917,0,.1341,6e-4],[-46.3521,12.5113,3.7008,0,.113,.0056],[-46.1981,12.7734,3.7099,0,.0999,.0051],[-46.0417,13.034,3.7191,0,.0952,-9e-4],[-45.8831,13.2933,3.7284,0,.0965,-.0117],[-45.722,13.551,3.7379,0,.1024,-.0256],[-45.5586,13.8073,3.7474,0,.1116,-.0404],[-45.3928,14.0621,3.757,0,.1223,-.0537],[-45.2247,14.3153,3.7669,0,.1362,-.0633],[-45.0542,14.5669,3.7768,0,.1476,-.0676],[-44.8812,14.8169,3.787,0,.1491,-.0659],[-44.7059,15.0652,3.7974,0,.1378,-.0584],[-44.528,15.3117,3.8081,0,.1173,-.0464],[-44.3478,15.5564,3.819,0,.1024,-.032],[-44.165,15.7992,3.8302,0,.0963,-.018],[-43.9796,16.0402,3.8417,0,.0958,-.0069],[-43.7917,16.2791,3.8536,0,.0999,-.001],[-43.6012,16.5159,3.8658,0,.1076,-.0015],[-43.408,16.7506,3.8783,0,.1174,-.0086],[-43.212,16.983,3.8913,0,.1292,-.0213],[-43.0134,17.2131,3.9046,0,.1426,-.0374],[-42.8119,17.4407,3.9183,0,.1499,-.054],[-42.6075,17.6658,3.9324,0,.1458,-.068],[-42.4002,17.8882,3.9468,0,.1304,-.077],[-42.19,18.1078,3.9616,0,.1104,-.0791],[-41.9768,18.3245,3.9767,0,.0996,-.0742],[-41.7606,18.5382,3.992,0,.0957,-.0633],[-41.5413,18.7488,4.0076,0,.0963,-.0488],[-41.319,18.9562,4.0234,0,.1007,-.034],[-41.0936,19.1602,4.0393,0,.1081,-.0222],[-40.8651,19.3608,4.0554,0,.1175,-.0162],[-40.6335,19.5578,4.0714,0,.1287,-.0177],[-40.3989,19.7512,4.0875,0,.1419,-.0265],[-40.1613,19.941,4.1036,0,.15,-.0409],[-39.9207,20.1269,4.1195,0,.1479,-.0579],[-39.6772,20.309,4.1352,0,.1352,-.0737],[-39.4309,20.4872,4.1507,0,.1163,-.0846],[-39.1818,20.6616,4.1659,0,.1045,-.088],[-38.9299,20.832,4.1809,0,.099,-.0829],[-38.6755,20.9985,4.1954,0,.097,-.0705],[-38.4186,21.1611,4.2096,0,.098,-.0536],[-38.1593,21.3199,4.2234,0,.1021,-.0361],[-37.8977,21.4748,4.2366,0,.1088,-.0221],[-37.6339,21.6259,4.2494,0,.1172,-.0152],[-37.368,21.7733,4.2617,0,.1276,-.0167],[-37.1001,21.9172,4.2734,0,.1404,-.0261],[-36.8304,22.0575,4.2845,0,.1495,-.0408],[-36.559,22.1943,4.2952,0,.1501,-.0565],[-36.2859,22.3279,4.3052,0,.1412,-.0689],[-36.0113,22.4583,4.3147,0,.1255,-.0742],[-35.7352,22.5856,4.3236,0,.1109,-.0705],[-35.4579,22.7099,4.332,0,.104,-.0583],[-35.1793,22.8315,4.3399,0,.1002,-.0404],[-34.8995,22.9504,4.3472,0,.0983,-.0211],[-34.6187,23.0668,4.3541,0,.0984,-.0052],[-34.337,23.1808,4.3604,0,.1009,.0035],[-34.0543,23.2926,4.3663,0,.1059,.0031],[-33.7709,23.4023,4.3718,0,.113,-.006],[-33.4867,23.51,4.3768,0,.121,-.0207],[-33.2018,23.6158,4.3815,0,.1317,-.0366],[-32.9162,23.7199,4.3859,0,.1432,-.0488],[-32.6301,23.8224,4.3899,0,.15,-.0535],[-32.3435,23.9234,4.3937,0,.1488,-.049],[-32.0563,24.023,4.3972,0,.1396,-.036],[-31.7687,24.1212,4.4005,0,.1253,-.0179],[-31.4808,24.2183,4.4036,0,.1116,5e-4],[-31.1924,24.3142,4.4065,0,.1053,.0145],[-30.9037,24.4091,4.4093,0,.1018,.0204],[-30.6146,24.5029,4.4121,0,.0995,.0166],[-30.3252,24.5958,4.4147,0,.0985,.0046],[-30.0356,24.6878,4.4173,0,.0993,-.0121],[-29.7457,24.7789,4.4199,0,.1026,-.0286],[-29.4555,24.8692,4.4224,0,.108,-.04],[-29.165,24.9586,4.425,0,.1151,-.043],[-28.8744,25.0473,4.4276,0,.1233,-.0366],[-28.5834,25.1351,4.4302,0,.1347,-.0226],[-28.2923,25.2222,4.4329,0,.1453,-.0048],[-28.0009,25.3085,4.4356,0,.1505,.0117],[-27.7093,25.394,4.4384,0,.1479,.0222],[-27.4174,25.4787,4.4413,0,.1382,.0237],[-27.1253,25.5626,4.4443,0,.1244,.0158],[-26.833,25.6457,4.4473,0,.1127,7e-4],[-26.5404,25.728,4.4504,0,.1072,-.0174],[-26.2476,25.8094,4.4537,0,.1037,-.0332],[-25.9546,25.8899,4.457,0,.1008,-.0423],[-25.6613,25.9695,4.4603,0,.099,-.0421],[-25.3678,26.0482,4.4638,0,.099,-.0328],[-25.074,26.1259,4.4672,0,.1014,-.017],[-24.7799,26.2027,4.4708,0,.106,5e-4],[-24.4856,26.2785,4.4744,0,.1125,.0148],[-24.1911,26.3533,4.478,0,.1199,.0216],[-23.8963,26.427,4.4817,0,.1293,.0189],[-23.6012,26.4998,4.4854,0,.1405,.0074],[-23.3059,26.5715,4.489,0,.1485,-.0096],[-23.0103,26.6421,4.4927,0,.1498,-.0273],[-22.7145,26.7116,4.4964,0,.1439,-.0405],[-22.4184,26.7801,4.5,0,.1325,-.0455],[-22.122,26.8475,4.5036,0,.1189,-.0408],[-21.8255,26.9139,4.5072,0,.1106,-.0277],[-21.5286,26.9791,4.5107,0,.1065,-.0102],[-21.2316,27.0433,4.5141,0,.1034,.0068],[-20.9343,27.1065,4.5175,0,.1007,.0183],[-20.6368,27.1686,4.5208,0,.099,.021],[-20.3391,27.2296,4.524,0,.0991,.014],[-20.0412,27.2897,4.5271,0,.1014,-4e-4],[-19.7431,27.3488,4.5302,0,.1059,-.0181],[-19.4448,27.4069,4.5331,0,.1121,-.0338],[-19.1463,27.464,4.5359,0,.1192,-.0429],[-18.8477,27.5202,4.5387,0,.1283,-.0426],[-18.5489,27.5756,4.5413,0,.1393,-.0329],[-18.2499,27.63,4.5439,0,.1477,-.0166],[-17.9507,27.6836,4.5463,0,.1501,.0016],[-17.6515,27.7364,4.5486,0,.1456,.0165],[-17.352,27.7884,4.5509,0,.1358,.0238],[-17.0525,27.8396,4.553,0,.1236,.0214],[-16.7528,27.8901,4.555,0,.1139,.0101],[-16.453,27.9399,4.557,0,.1094,-.0067],[-16.1531,27.9891,4.5589,0,.1062,-.0238],[-15.8531,28.0375,4.5607,0,.103,-.0363],[-15.553,28.0854,4.5624,0,.1003,-.0403],[-15.2528,28.1327,4.564,0,.0989,-.0346],[-14.9525,28.1794,4.5656,0,.0994,-.0207],[-14.6521,28.2255,4.5671,0,.1021,-.0026],[-14.3517,28.2712,4.5685,0,.1068,.0143],[-14.0512,28.3163,4.5699,0,.113,.0252],[-13.7506,28.3609,4.5713,0,.12,.0269],[-13.4499,28.4051,4.5726,0,.1288,.019],[-13.1492,28.4488,4.5739,0,.1394,.0039],[-12.8484,28.4921,4.5751,0,.1474,-.0139],[-12.5475,28.535,4.5764,0,.1497,-.0291],[-12.2466,28.5775,4.5776,0,.1455,-.0371],[-11.9456,28.6196,4.5787,0,.1363,-.0356],[-11.6446,28.6613,4.5799,0,.1247,-.0248],[-11.3435,28.7026,4.581,0,.1148,-.0081],[-11.0424,28.7435,4.5822,0,.1102,.0098],[-10.7412,28.7841,4.5833,0,.1071,.0235],[-10.44,28.8244,4.5844,0,.1039,.029],[-10.1387,28.8642,4.5856,0,.101,.0247],[-9.8374,28.9038,4.5867,0,.0991,.0119],[-9.5361,28.9429,4.5878,0,.099,-.0056],[-9.2347,28.9818,4.5889,0,.101,-.0226],[-8.9332,29.0203,4.59,0,.105,-.0341],[-8.6317,29.0584,4.5911,0,.1106,-.0366],[-8.3302,29.0963,4.5922,0,.1173,-.0294],[-8.0286,29.1337,4.5934,0,.1249,-.0146],[-7.727,29.1709,4.5945,0,.1354,.0033],[-7.4253,29.2077,4.5956,0,.1448,.0192],[-7.1236,29.2442,4.5967,0,.1495,.0283],[-6.8219,29.2803,4.5978,0,.1479,.0278],[-6.5201,29.3161,4.5988,0,.1408,.018],[-6.2183,29.3516,4.5999,0,.1303,.0017],[-5.9164,29.3867,4.601,0,.1193,-.0162],[-5.6145,29.4215,4.602,0,.1128,-.0303],[-5.3126,29.456,4.603,0,.1094,-.0366],[-5.0106,29.4902,4.604,0,.1063,-.0331],[-4.7086,29.524,4.605,0,.103,-.0208],[-4.4066,29.5575,4.606,0,.1002,-.0034],[-4.1045,29.5908,4.6069,0,.0988,.014],[-3.8024,29.6237,4.6078,0,.0993,.0261],[-3.5003,29.6563,4.6087,0,.1019,.0296],[-3.1981,29.6887,4.6096,0,.1064,.0232],[-2.8959,29.7207,4.6104,0,.1123,.009],[-2.5937,29.7525,4.6111,0,.119,-.0088],[-2.2914,29.784,4.6119,0,.1276,-.025],[-1.9891,29.8153,4.6126,0,.1382,-.0345],[-1.6868,29.8464,4.6132,0,.1465,-.0347],[-1.3845,29.8772,4.6139,0,.1497,-.0254],[-1.0822,29.9078,4.6144,0,.1466,-.0093],[-.7798,29.9381,4.615,0,.1387,.0088],[-.4774,29.9683,4.6155,0,.1284,.0235],[-.175,29.9983,4.616,0,.1181,.0306]],splits:[2.199999999999995,4.083333333333326,5.966666666666753,7.883333333333515,9.775000000000086,11.666666666666645,13.566666666666537,15.458333333333096,17.38333333333299,19.299999999999546,21.191666666666105,23.091666666665997,24.983333333332556,26.866666666665783,28.791666666665673,30.691666666665565,32.59166666666546,34.499999999998685,36.391666666665245,38.283333333331804,40.183333333331696,42.074999999998255,43.95833333333148,45.84166666666471]},{t:51.01666666666441,trace:[[0,30,-1.6116,0,0,0],[.0204,30.0008,-1.6116,0,.0084,.0012],[.0662,30.0027,-1.6116,0,.0206,.0052],[.1375,30.0056,-1.6117,0,.0332,.012],[.2341,30.0096,-1.6119,0,.045,.0201],[.3553,30.0145,-1.6122,0,.0562,.0279],[.4747,30.0194,-1.6125,0,.0656,.0327],[.6393,30.0262,-1.613,0,.0771,.035],[.8267,30.034,-1.6137,0,.0889,.0324],[1.0359,30.0428,-1.6144,0,.1007,.0244],[1.2661,30.0526,-1.6153,0,.1121,.0118],[1.5164,30.0634,-1.6163,0,.1226,-.0033],[1.7861,30.0752,-1.6173,0,.1358,-.018],[2.0733,30.088,-1.6183,0,.1482,-.0286],[2.4207,30.1038,-1.6196,0,.1509,-.0316],[2.7223,30.1177,-1.6207,0,.1398,-.0247],[3.0251,30.132,-1.6218,0,.121,-.0105],[3.3284,30.1466,-1.6229,0,.1066,.0074],[3.6318,30.1615,-1.6239,0,.1011,.024],[3.9353,30.1767,-1.6249,0,.099,.0345],[4.2388,30.1923,-1.6259,0,.098,.0357],[4.5422,30.2081,-1.6268,0,.0978,.0273],[4.8457,30.2242,-1.6276,0,.0987,.0118],[5.1492,30.2405,-1.6284,0,.101,-.0063],[5.4526,30.2572,-1.6291,0,.1049,-.0216],[5.756,30.2741,-1.6297,0,.1101,-.0296],[6.0594,30.2913,-1.6302,0,.1163,-.0278],[6.3628,30.3086,-1.6307,0,.1231,-.017],[6.6662,30.3262,-1.6311,0,.1328,-3e-4],[6.9696,30.3439,-1.6314,0,.1423,.0172],[7.273,30.3619,-1.6315,0,.1482,.0302],[7.5763,30.3799,-1.6317,0,.1486,.0347],[7.8797,30.3981,-1.6317,0,.1437,.0294],[8.183,30.4163,-1.6316,0,.1351,.0157],[8.4864,30.4346,-1.6314,0,.1253,-.0023],[8.7897,30.4529,-1.6311,0,.1167,-.0194],[9.0931,30.4712,-1.6308,0,.1125,-.0305],[9.3964,30.4896,-1.6304,0,.1096,-.0325],[9.6997,30.5078,-1.6298,0,.1063,-.0247],[10.0031,30.526,-1.6292,0,.1029,-.0097],[10.3065,30.5441,-1.6285,0,.1001,.008],[10.6098,30.562,-1.6277,0,.0987,.0231],[10.9132,30.5798,-1.6269,0,.0992,.0309],[11.2166,30.5974,-1.626,0,.1016,.029],[11.52,30.6148,-1.625,0,.1058,.018],[11.8234,30.632,-1.6239,0,.1114,9e-4],[12.1268,30.6489,-1.6228,0,.1177,-.0171],[12.4302,30.6656,-1.6216,0,.125,-.0308],[12.7337,30.6819,-1.6204,0,.1348,-.0361],[13.0372,30.698,-1.6191,0,.1439,-.0316],[13.3407,30.7137,-1.6177,0,.1488,-.0186],[13.6442,30.7291,-1.6164,0,.148,-.0012],[13.9477,30.7441,-1.6149,0,.1421,.0155],[14.2512,30.7587,-1.6134,0,.1332,.0264],[14.5548,30.7729,-1.6119,0,.1235,.0282],[14.8584,30.7867,-1.6103,0,.1156,.0202],[15.162,30.8,-1.6087,0,.112,.0049],[15.4656,30.813,-1.6071,0,.1091,-.0133],[15.7693,30.8254,-1.6054,0,.1059,-.0289],[16.0729,30.8374,-1.6037,0,.1025,-.0374],[16.3766,30.8489,-1.602,0,.0999,-.0363],[16.6803,30.8599,-1.6002,0,.0987,-.0259],[16.984,30.8705,-1.5984,0,.0993,-.0093],[17.2877,30.8804,-1.5965,0,.1017,.0084],[17.5915,30.8899,-1.5946,0,.1059,.0218],[17.8953,30.8988,-1.5927,0,.1114,.0271],[18.199,30.9072,-1.5907,0,.1176,.0224],[18.5028,30.915,-1.5887,0,.1247,.0093],[18.8066,30.9223,-1.5867,0,.1344,-.0085],[19.1105,30.9289,-1.5846,0,.1433,-.0256],[19.4143,30.935,-1.5825,0,.1484,-.037],[19.7182,30.9405,-1.5803,0,.1481,-.0393],[20.022,30.9453,-1.5781,0,.1429,-.0318],[20.3259,30.9495,-1.5758,0,.1347,-.0169],[20.6298,30.9531,-1.5735,0,.1256,.001],[20.9336,30.956,-1.5712,0,.1178,.0165],[21.2375,30.9582,-1.5687,0,.114,.0248],[21.5414,30.9597,-1.5663,0,.1112,.0236],[21.8453,30.9606,-1.5637,0,.1079,.013],[22.1492,30.9607,-1.5611,0,.1043,-.0038],[22.4531,30.96,-1.5584,0,.1011,-.0218],[22.757,30.9587,-1.5557,0,.099,-.0357],[23.0609,30.9565,-1.5529,0,.0986,-.0414],[23.3648,30.9535,-1.55,0,.0999,-.0373],[23.6687,30.9498,-1.547,0,.103,-.0246],[23.9219,30.946,-1.5444,0,.1067,-.0103],[24.2257,30.9406,-1.5413,0,.1121,.007],[24.5296,30.9344,-1.5381,0,.118,.0194],[24.8334,30.9273,-1.5347,0,.1253,.0231],[25.1372,30.9193,-1.5313,0,.1349,.0169],[25.441,30.9103,-1.5278,0,.1434,.0026],[25.7447,30.9003,-1.5242,0,.148,-.0155],[26.0484,30.8893,-1.5204,0,.1477,-.0323],[26.3521,30.8773,-1.5166,0,.143,-.0427],[26.6557,30.8642,-1.5126,0,.1359,-.0438],[26.9593,30.8499,-1.5085,0,.1281,-.0353],[27.2628,30.8346,-1.5043,0,.1208,-.0198],[27.5662,30.8181,-1.5,0,.1162,-.0022],[27.8696,30.8003,-1.4955,0,.1135,.0123],[28.1729,30.7814,-1.4909,0,.1106,.0192],[28.4762,30.7611,-1.4862,0,.107,.0162],[28.7793,30.7396,-1.4813,0,.1034,.0043],[29.0824,30.7166,-1.4762,0,.1004,-.0132],[29.3853,30.6923,-1.4711,0,.0987,-.0312],[29.6881,30.6666,-1.4657,0,.0984,-.0445],[29.9908,30.6393,-1.4602,0,.0998,-.0492],[30.2933,30.6106,-1.4545,0,.1026,-.0441],[30.5957,30.5802,-1.4486,0,.1066,-.0308],[30.898,30.5483,-1.4426,0,.1116,-.0135],[31.2,30.5147,-1.4363,0,.1171,.0025],[31.5019,30.4793,-1.4299,0,.123,.0123],[31.8035,30.4422,-1.4232,0,.1313,.0128],[32.1049,30.4032,-1.4163,0,.1398,.0037],[32.4061,30.3624,-1.4092,0,.1456,-.0125],[32.707,30.3196,-1.4018,0,.1473,-.0311],[33.0076,30.2748,-1.3942,0,.1451,-.047],[33.3079,30.2279,-1.3863,0,.1403,-.0555],[33.6078,30.1788,-1.3781,0,.1345,-.0543],[33.9074,30.1276,-1.3697,0,.1289,-.0442],[34.2066,30.074,-1.3609,0,.1239,-.0282],[34.5053,30.0181,-1.3519,0,.1194,-.0114],[34.8036,29.9597,-1.3425,0,.1163,.001],[35.1014,29.8989,-1.3327,0,.1137,.0052],[35.3986,29.8353,-1.3226,0,.1106,-5e-4],[35.6952,29.7691,-1.312,0,.1071,-.0145],[35.9913,29.7001,-1.3011,0,.1038,-.0332],[36.2866,29.6282,-1.2897,0,.1009,-.0513],[36.5812,29.5532,-1.2779,0,.099,-.0639],[36.8749,29.4752,-1.2655,0,.0981,-.0678],[37.1678,29.3939,-1.2527,0,.0983,-.0622],[37.4598,29.3093,-1.2393,0,.0995,-.0491],[37.7507,29.2212,-1.2254,0,.1017,-.0328],[38.0405,29.1294,-1.2108,0,.1047,-.0184],[38.3292,29.034,-1.1957,0,.1082,-.0105],[38.6165,28.9347,-1.1799,0,.1122,-.0117],[38.9024,28.8313,-1.1635,0,.1164,-.0223],[39.1868,28.7238,-1.1464,0,.1207,-.0397],[39.4695,28.6119,-1.1287,0,.1263,-.0594],[39.7504,28.4956,-1.1103,0,.133,-.0765],[40.0294,28.3747,-1.0913,0,.1387,-.0868],[40.3063,28.249,-1.0717,0,.1421,-.0881],[40.5809,28.1185,-1.0516,0,.143,-.0805],[40.8532,27.9829,-1.0309,0,.1421,-.0668],[41.1228,27.8423,-1.0097,0,.1405,-.0513],[41.3896,27.6964,-.9882,0,.1392,-.0386],[41.6535,27.5452,-.9663,0,.1383,-.0327],[41.9143,27.3886,-.9441,0,.1377,-.0355],[42.1717,27.2266,-.9218,0,.1369,-.0465],[42.4257,27.0592,-.8993,0,.1356,-.0633],[42.676,26.8863,-.8769,0,.1336,-.0817],[42.9225,26.708,-.8545,0,.131,-.0974],[43.165,26.5244,-.8323,0,.1283,-.1068],[43.4034,26.3354,-.8103,0,.1256,-.1077],[43.6376,26.1413,-.7887,0,.1232,-.1003],[43.8675,25.9421,-.7674,0,.1211,-.0864],[44.0931,25.7379,-.7466,0,.1193,-.0694],[44.3141,25.5289,-.7262,0,.1183,-.0532],[44.5307,25.3153,-.7065,0,.1172,-.0414],[44.7427,25.0971,-.6873,0,.116,-.0362],[44.9502,24.8748,-.6688,0,.1145,-.0385],[45.1532,24.6483,-.6509,0,.1129,-.0474],[45.3518,24.4179,-.6338,0,.1114,-.0605],[45.546,24.1838,-.6174,0,.1099,-.0748],[45.7358,23.9462,-.6017,0,.1086,-.0869],[45.9214,23.7052,-.5867,0,.1074,-.0941],[46.1029,23.4612,-.5725,0,.1063,-.0948],[46.2803,23.2143,-.559,0,.1053,-.0886],[46.4539,22.9646,-.5462,0,.1044,-.0765],[46.6237,22.7124,-.5341,0,.1036,-.0603],[46.7899,22.4578,-.5226,0,.1029,-.0427],[46.9526,22.201,-.5118,0,.1022,-.0265],[47.112,21.9421,-.5016,0,.1017,-.014],[47.2681,21.6812,-.4919,0,.1012,-.007],[47.4213,21.4186,-.4827,0,.1007,-.0062],[47.5715,21.1544,-.474,0,.1003,-.0111],[47.719,20.8886,-.4657,0,.0999,-.0206],[47.8637,20.6213,-.4577,0,.0996,-.0328],[48.006,20.3527,-.4501,0,.0993,-.0453],[48.1459,20.0828,-.4428,0,.0991,-.056],[48.2834,19.8117,-.4357,0,.0988,-.063],[48.4187,19.5396,-.4288,0,.0986,-.0651],[48.5518,19.2663,-.4219,0,.0985,-.0618],[48.6828,18.9921,-.4152,0,.0983,-.0537],[48.8118,18.7169,-.4085,0,.0982,-.0417],[48.9388,18.4408,-.4018,0,.0981,-.0276],[49.0638,18.1637,-.395,0,.098,-.0134],[49.1869,17.8858,-.3881,0,.0979,-9e-4],[49.3081,17.6071,-.3811,0,.0979,.0082],[49.4272,17.3275,-.3739,0,.0978,.0126],[49.5445,17.0471,-.3665,0,.0978,.0119],[49.6597,16.7659,-.3589,0,.0978,.0062],[49.7729,16.4838,-.3509,0,.0977,-.0036],[49.884,16.2009,-.3427,0,.0977,-.0162],[49.9929,15.9172,-.3341,0,.0977,-.0301],[50.0996,15.6326,-.3252,0,.0977,-.0433],[50.204,15.3471,-.3159,0,.0977,-.0544],[50.306,15.0608,-.3062,0,.0978,-.062],[50.4055,14.7736,-.296,0,.0978,-.0653],[50.5024,14.4855,-.2854,0,.0978,-.0642],[50.5966,14.1966,-.2743,0,.0978,-.059],[50.688,13.9066,-.2627,0,.0979,-.0505],[50.7763,13.6158,-.2506,0,.0979,-.0401],[50.8616,13.324,-.2379,0,.0979,-.029],[50.9435,13.0313,-.2247,0,.0979,-.0188],[51.0221,12.7377,-.2109,0,.098,-.0108],[51.0971,12.4431,-.1964,0,.098,-.006],[51.1683,12.1475,-.1812,0,.098,-.005],[51.2355,11.8511,-.1654,0,.098,-.0081],[51.2987,11.5537,-.1487,0,.098,-.0149],[51.3574,11.2554,-.1313,0,.098,-.0249],[51.4117,10.9562,-.113,0,.0981,-.0372],[51.4611,10.6562,-.0938,0,.0981,-.0507],[51.5055,10.3554,-.0735,0,.0981,-.0644],[51.5446,10.0538,-.0522,0,.0981,-.0772],[51.5781,9.7516,-.0296,0,.098,-.0883],[51.6057,9.4487,-.0055,0,.098,-.0972],[51.627,9.1453,.0202,0,.098,-.1035],[51.6418,8.8415,.0476,0,.098,-.1073],[51.6495,8.5374,.0771,0,.098,-.1087],[51.6497,8.2331,.1086,0,.098,-.1083],[51.6418,7.9289,.1423,0,.0979,-.1065],[51.6255,7.625,.1784,0,.0979,-.104],[51.5999,7.3216,.2168,0,.0979,-.1014],[51.5647,7.0192,.2574,0,.0979,-.0992],[51.5191,6.718,.3004,0,.0979,-.0979],[51.4625,6.4186,.3453,0,.0979,-.0977],[51.3819,6.0723,.4003,0,.0979,-.0991],[51.2998,5.7787,.4492,0,.0979,-.1016],[51.2051,5.4888,.4994,0,.0979,-.1053],[51.0974,5.2033,.5508,0,.098,-.1098],[50.9766,4.9231,.603,0,.098,-.1148],[50.8424,4.6488,.6555,0,.0981,-.1201],[50.6949,4.3814,.7081,0,.0982,-.1253],[50.5342,4.1217,.7604,0,.0984,-.1301],[50.3605,3.8704,.812,0,.0986,-.1343],[50.1743,3.6282,.8627,0,.0989,-.1375],[49.976,3.3958,.912,0,.0993,-.1397],[49.7662,3.1737,.9598,0,.0998,-.1407],[49.5456,2.9623,1.0057,0,.1004,-.1405],[49.3149,2.762,1.0496,0,.1013,-.1391],[49.0751,2.5729,1.0913,0,.1024,-.1365],[48.8268,2.3952,1.1305,0,.1038,-.1328],[48.571,2.2287,1.1673,0,.1055,-.128],[48.3083,2.0733,1.2013,0,.1075,-.1222],[48.0397,1.9287,1.2327,0,.11,-.1155],[47.7659,1.7945,1.2613,0,.1128,-.1081],[47.4875,1.6703,1.2872,0,.116,-.1001],[47.2052,1.5555,1.3102,0,.1194,-.0915],[46.9197,1.4495,1.3306,0,.1241,-.0825],[46.6313,1.3516,1.3482,0,.1304,-.0733],[46.3406,1.2613,1.3633,0,.1366,-.0638],[46.048,1.1776,1.3757,0,.1411,-.0542],[45.7538,1.1,1.3857,0,.1433,-.0446],[45.4584,1.0277,1.3934,0,.1434,-.0352],[45.1619,.96,1.3988,0,.142,-.0258],[44.8647,.8962,1.402,0,.1397,-.0167],[44.5668,.8355,1.4033,0,.1369,-.0079],[44.2684,.7772,1.4028,0,.1336,6e-4],[43.9698,.7209,1.4006,0,.1296,.0087],[43.6709,.6658,1.3968,0,.1248,.0163],[43.3719,.6113,1.3917,0,.1192,.0235],[43.0729,.5569,1.3852,0,.1151,.0301],[42.774,.5022,1.3777,0,.1121,.0362],[42.4752,.4466,1.3693,0,.1089,.0418],[42.1767,.3898,1.36,0,.1055,.0468],[41.8784,.3313,1.35,0,.1024,.0513],[41.5806,.2709,1.3394,0,.0999,.0552],[41.2832,.2082,1.3284,0,.0985,.0586],[40.9863,.143,1.3171,0,.0981,.0614],[40.69,.0752,1.3056,0,.099,.0638],[40.3944,.0044,1.2939,0,.101,.0656],[40.0996,-.0693,1.2822,0,.104,.067],[39.8055,-.1462,1.2705,0,.1077,.0679],[39.5122,-.2262,1.2589,0,.112,.0684],[39.2199,-.3095,1.2475,0,.1165,.0685],[38.9285,-.3961,1.2362,0,.1212,.0683],[38.6381,-.4859,1.2251,0,.1279,.0677],[38.3487,-.5789,1.2143,0,.1352,.0669],[38.0604,-.6751,1.2037,0,.1411,.0659],[37.7731,-.7745,1.1933,0,.1441,.0648],[37.4869,-.8769,1.1831,0,.1443,.0634],[37.2018,-.9825,1.1731,0,.1425,.062],[36.9179,-1.091,1.1632,0,.14,.0605],[36.6351,-1.2024,1.1534,0,.1376,.059],[36.3534,-1.3167,1.1436,0,.1356,.0576],[36.0729,-1.4339,1.1338,0,.1337,.0562],[35.7936,-1.5538,1.1238,0,.1315,.055],[35.5156,-1.6765,1.1136,0,.1285,.0539],[35.2387,-1.8021,1.103,0,.1248,.053],[34.9632,-1.9304,1.0919,0,.1205,.0524],[34.689,-2.0616,1.0802,0,.1172,.052],[34.4162,-2.1957,1.0677,0,.1151,.052],[34.1449,-2.3329,1.0544,0,.113,.0524],[33.8753,-2.4731,1.04,0,.1105,.0531],[33.6073,-2.6167,1.0244,0,.1079,.0544],[33.3413,-2.7638,1.0073,0,.1052,.056],[33.0773,-2.9146,.9887,0,.1029,.0583],[32.8156,-3.0694,.9681,0,.101,.0611],[32.5565,-3.2285,.9455,0,.0995,.0645],[32.3002,-3.3922,.9207,0,.0984,.0687],[32.0472,-3.5609,.8934,0,.0979,.0735],[31.7978,-3.735,.8636,0,.0977,.0791],[31.5525,-3.915,.8311,0,.0979,.0854],[31.3119,-4.1012,.7959,0,.0985,.0923],[31.0765,-4.2941,.7579,0,.0993,.1],[30.8471,-4.4942,.7172,0,.1004,.1082],[30.6243,-4.7018,.6739,0,.1015,.1169],[30.409,-4.9173,.6281,0,.1028,.126],[30.2019,-5.1409,.5799,0,.1042,.1354],[30.004,-5.3728,.5297,0,.1055,.145],[29.8162,-5.6131,.4777,0,.1068,.1546],[29.6394,-5.8617,.4241,0,.108,.1641],[29.4745,-6.1186,.3695,0,.1091,.1734],[29.3224,-6.3833,.3141,0,.1101,.1822],[29.1839,-6.6556,.2583,0,.111,.1904],[29.0597,-6.9347,.2026,0,.1117,.1978],[28.9504,-7.2201,.1473,0,.1123,.2042],[28.8566,-7.5111,.0928,0,.1128,.2095],[28.7786,-7.8067,.0394,0,.1131,.2132],[28.7165,-8.106,-.0125,0,.1133,.2153],[28.6705,-8.4083,-.0626,0,.1134,.2153],[28.6404,-8.7125,-.1108,0,.1135,.2131],[28.6261,-9.0178,-.1566,0,.1135,.2084],[28.627,-9.3233,-.2001,0,.1134,.201],[28.6427,-9.6284,-.2409,0,.1133,.1908],[28.6726,-9.9323,-.2791,0,.1132,.1779],[28.7159,-10.2345,-.3144,0,.1131,.1627],[28.772,-10.5345,-.3468,0,.1131,.1457],[28.8399,-10.8319,-.3763,0,.113,.1279],[28.9188,-11.1264,-.4029,0,.113,.1101],[29.0078,-11.4179,-.4265,0,.1131,.0937],[29.1061,-11.7063,-.4474,0,.1132,.0798],[29.2127,-11.9915,-.4653,0,.1133,.0692],[29.3268,-12.2738,-.4806,0,.1135,.0627],[29.4475,-12.5532,-.4932,0,.1138,.0603],[29.574,-12.8299,-.5033,0,.1142,.0614],[29.7055,-13.1042,-.5109,0,.1146,.0649],[29.8413,-13.3763,-.5163,0,.115,.0693],[29.9806,-13.6466,-.5194,0,.1156,.0727],[30.1228,-13.9153,-.5206,0,.1161,.0734],[30.2672,-14.1827,-.5198,0,.1167,.0699],[30.4133,-14.4493,-.5173,0,.1174,.0614],[30.5604,-14.7152,-.5132,0,.1181,.0481],[30.7081,-14.9808,-.5077,0,.1188,.0306],[30.8558,-15.2464,-.5008,0,.1195,.0106],[31.0032,-15.5122,-.4927,0,.1202,-.0098],[31.1496,-15.7785,-.4836,0,.1213,-.0285],[31.2949,-16.0454,-.4736,0,.1226,-.0433],[31.4386,-16.3132,-.4628,0,.1237,-.0528],[31.5803,-16.5821,-.4513,0,.1245,-.0563],[31.7199,-16.8521,-.4393,0,.125,-.0539],[31.857,-17.1233,-.4268,0,.1254,-.0468],[31.9914,-17.396,-.4138,0,.1257,-.0366],[32.1228,-17.67,-.4006,0,.1261,-.0253],[32.2512,-17.9456,-.3872,0,.1266,-.015],[32.3763,-18.2226,-.3735,0,.1272,-.0076],[32.498,-18.5012,-.3597,0,.1278,-.0045],[32.6161,-18.7813,-.3457,0,.1283,-.0062],[32.7307,-19.0629,-.3316,0,.1287,-.0126],[32.8414,-19.346,-.3173,0,.1289,-.0229],[32.9484,-19.6306,-.3027,0,.1292,-.0359],[33.0514,-19.9166,-.2879,0,.1294,-.05],[33.1504,-20.204,-.2728,0,.1296,-.0633],[33.2453,-20.4929,-.2571,0,.1298,-.0746],[33.336,-20.7831,-.2409,0,.1301,-.0825],[33.4223,-21.0746,-.2239,0,.1303,-.0865],[33.5041,-21.3674,-.2058,0,.1304,-.0864],[33.5812,-21.6615,-.1866,0,.1305,-.0826],[33.6534,-21.9569,-.1659,0,.1306,-.0761],[33.7203,-22.2536,-.1433,0,.1306,-.0679],[33.7816,-22.5514,-.1187,0,.1306,-.0594],[33.8369,-22.8505,-.0917,0,.1306,-.0519],[33.8857,-23.1507,-.062,0,.1306,-.0467],[33.9273,-23.4521,-.0293,0,.1306,-.0448],[33.9611,-23.7545,.0067,0,.1305,-.0466],[33.9863,-24.0578,.0462,0,.1304,-.0526],[34.0021,-24.3619,.0894,0,.1303,-.0626],[34.0075,-24.6664,.1364,0,.1302,-.0761],[34.0016,-24.971,.1873,0,.13,-.0925],[33.9833,-25.2753,.2417,0,.1299,-.1111],[33.9516,-25.5786,.2997,0,.1297,-.1308],[33.9055,-25.8803,.3609,0,.1296,-.1507],[33.844,-26.1794,.425,0,.1296,-.1702],[33.7663,-26.475,.4916,0,.1296,-.1886],[33.6717,-26.7658,.5603,0,.1296,-.2053],[33.5597,-27.0505,.6306,0,.1296,-.2201],[33.4299,-27.3278,.7019,0,.1297,-.2329],[33.2822,-27.5963,.7738,0,.13,-.2434],[33.1169,-27.8544,.8456,0,.1305,-.2519],[32.9343,-28.1008,.9167,0,.1312,-.2582],[32.7351,-28.3341,.9868,0,.1323,-.2626],[32.5202,-28.5531,1.0553,0,.1335,-.2651],[32.2906,-28.7567,1.1217,0,.1349,-.2659],[32.0477,-28.9442,1.1859,0,.1364,-.265],[31.7928,-29.1149,1.2473,0,.1379,-.2627],[31.5273,-29.2683,1.3057,0,.1393,-.2589],[31.2526,-29.4045,1.3609,0,.1404,-.2538],[30.9701,-29.5233,1.4127,0,.1411,-.2476],[30.6813,-29.6252,1.461,0,.1411,-.2402],[30.3873,-29.7106,1.5058,0,.1402,-.2318],[30.0894,-29.78,1.5469,0,.1381,-.2226],[29.7885,-29.8343,1.5843,0,.1347,-.2126],[29.4856,-29.8743,1.6182,0,.1301,-.202],[29.1815,-29.9009,1.6484,0,.1243,-.1908],[28.8767,-29.9152,1.6753,0,.1181,-.1792],[28.5718,-29.9181,1.6987,0,.114,-.1673],[28.2671,-29.9108,1.7189,0,.1104,-.1552],[27.9629,-29.8941,1.736,0,.1066,-.143],[27.6594,-29.8693,1.7501,0,.1029,-.1309],[27.3567,-29.8372,1.7614,0,.1001,-.1189],[27.0549,-29.7987,1.7701,0,.0989,-.1071],[26.7539,-29.7549,1.7764,0,.0997,-.0956],[26.4536,-29.7066,1.7805,0,.1027,-.0844],[26.1541,-29.6546,1.7824,0,.1077,-.0736],[25.8551,-29.5997,1.7825,0,.1141,-.0633],[25.5565,-29.5425,1.781,0,.1211,-.0535],[25.2583,-29.4838,1.7779,0,.1307,-.0442],[24.9603,-29.4241,1.7736,0,.1413,-.0355],[24.6624,-29.364,1.7681,0,.1485,-.0273],[24.3645,-29.3041,1.7617,0,.1494,-.0197],[24.0665,-29.2446,1.7546,0,.1434,-.0127],[23.7683,-29.1861,1.7468,0,.1326,-.0062],[23.4698,-29.1289,1.7386,0,.12,-3e-4],[23.171,-29.0732,1.7301,0,.1122,.0051],[22.8719,-29.0193,1.7215,0,.1081,.0099],[22.5725,-28.9675,1.7128,0,.1048,.0142],[22.2726,-28.9177,1.7043,0,.1018,.0179],[21.9724,-28.8703,1.6959,0,.0995,.0212],[21.6719,-28.8251,1.6879,0,.0988,.0241],[21.371,-28.7823,1.6803,0,.1002,.0265],[21.0697,-28.7419,1.6731,0,.1038,.0284],[20.7682,-28.7037,1.6665,0,.1091,.03],[20.4664,-28.6678,1.6605,0,.1155,.0313],[20.1644,-28.634,1.6551,0,.1229,.0322],[19.8621,-28.6022,1.6504,0,.1331,.0328],[19.5597,-28.5723,1.6464,0,.1431,.0332],[19.257,-28.5441,1.6431,0,.149,.0333],[18.9543,-28.5174,1.6405,0,.1489,.0333],[18.6514,-28.4921,1.6386,0,.1431,.033],[18.3485,-28.468,1.6374,0,.1336,.0326],[18.0455,-28.4448,1.6368,0,.1231,.0321],[17.7424,-28.4224,1.6369,0,.1152,.0315],[17.4393,-28.4006,1.6375,0,.1115,.0308],[17.1361,-28.3792,1.6387,0,.1085,.0301],[16.833,-28.3579,1.6404,0,.1052,.0294],[16.5298,-28.3368,1.6426,0,.1019,.0287],[16.2267,-28.3154,1.6451,0,.0995,.028],[15.9236,-28.2938,1.648,0,.0987,.0273],[15.6205,-28.2718,1.6512,0,.0998,.0267],[15.3174,-28.2492,1.6546,0,.1029,.0261],[15.0144,-28.2259,1.6582,0,.1077,.0256],[14.7115,-28.2018,1.662,0,.1138,.0251],[14.4086,-28.1768,1.6658,0,.1204,.0248],[14.1058,-28.1509,1.6696,0,.1293,.0245],[13.8031,-28.1241,1.6733,0,.1396,.0243],[13.5005,-28.0962,1.677,0,.1472,.0241],[13.1979,-28.0672,1.6806,0,.1494,.0241],[12.8955,-28.0372,1.684,0,.1457,.0241],[12.5932,-28.0061,1.6871,0,.1375,.0242],[12.291,-27.974,1.6901,0,.1272,.0243],[11.9889,-27.9409,1.6928,0,.1172,.0245],[11.6869,-27.9068,1.6951,0,.112,.0248],[11.385,-27.8719,1.6972,0,.1089,.0251],[11.0833,-27.8361,1.6989,0,.1057,.0254],[10.7816,-27.7996,1.7002,0,.1024,.0257],[10.4799,-27.7624,1.7012,0,.0999,.026],[10.1784,-27.7247,1.7018,0,.0988,.0263],[9.8769,-27.6864,1.702,0,.0998,.0266],[9.5755,-27.6478,1.7019,0,.1029,.0269],[9.2741,-27.6089,1.7013,0,.1078,.0271],[8.9727,-27.5698,1.7004,0,.1141,.0273],[8.6714,-27.5307,1.6991,0,.121,.0275],[8.37,-27.4916,1.6974,0,.1303,.0276],[8.0686,-27.4527,1.6954,0,.1407,.0276],[7.7672,-27.414,1.693,0,.148,.0276],[7.4657,-27.3757,1.6903,0,.1494,.0274],[7.1641,-27.338,1.6873,0,.1446,.0272],[6.8625,-27.3008,1.684,0,.1353,.027],[6.5608,-27.2642,1.6804,0,.124,.0266],[6.2591,-27.2285,1.6766,0,.1145,.0261],[5.9572,-27.1936,1.6725,0,.1102,.0255],[5.6552,-27.1597,1.6681,0,.1072,.0249],[5.353,-27.1269,1.6636,0,.1041,.0241],[5.0508,-27.0952,1.6588,0,.1012,.0233],[4.7484,-27.0647,1.6538,0,.0992,.0224],[4.4459,-27.0355,1.6487,0,.0989,.0214],[4.1433,-27.0076,1.6433,0,.1005,.0203],[3.8405,-26.9811,1.6378,0,.1042,.0192],[3.5377,-26.9562,1.6322,0,.1095,.018],[3.2346,-26.9327,1.6264,0,.1158,.0168],[2.9315,-26.9108,1.6204,0,.1228,.0155],[2.6283,-26.8906,1.6143,0,.1327,.0142],[2.3249,-26.8721,1.6081,0,.1425,.0129],[2.0215,-26.8553,1.6017,0,.1485,.0116],[1.7179,-26.8403,1.5951,0,.1488,.0103],[1.4143,-26.8271,1.5884,0,.1437,.009],[1.1106,-26.8159,1.5815,0,.1351,.0077],[.8068,-26.8066,1.5744,0,.1254,.0064],[.503,-26.7992,1.5671,0,.117,.0052],[.1991,-26.7939,1.5597,0,.113,.0041],[-.1048,-26.7908,1.552,0,.1103,.003],[-.4087,-26.7897,1.5442,0,.1071,.0021],[-.7127,-26.7909,1.5361,0,.1037,.0011],[-1.0166,-26.7943,1.5279,0,.1007,3e-4],[-1.3204,-26.8001,1.5195,0,.0989,-5e-4],[-1.6243,-26.8082,1.5109,0,.0986,-.0011],[-1.928,-26.8188,1.5021,0,.1001,-.0017],[-2.2317,-26.8319,1.4931,0,.1032,-.0023],[-2.5352,-26.8475,1.4841,0,.1077,-.0027],[-2.8386,-26.8657,1.4749,0,.1131,-.0031],[-3.1418,-26.8866,1.4657,0,.1189,-.0034],[-3.4449,-26.9101,1.4564,0,.1258,-.0037],[-3.7477,-26.9364,1.447,0,.1349,-.004],[-4.0503,-26.9654,1.4377,0,.143,-.0042],[-4.3525,-26.9971,1.4284,0,.1474,-.0044],[-4.6545,-27.0317,1.4192,0,.1473,-.0046],[-4.9562,-27.069,1.4101,0,.1433,-.0048],[-5.2575,-27.109,1.4011,0,.1372,-.0049],[-5.5584,-27.1518,1.3923,0,.1306,-.0051],[-5.8589,-27.1974,1.3836,0,.1247,-.0053],[-6.159,-27.2456,1.3752,0,.1196,-.0054],[-6.4587,-27.2964,1.3671,0,.1165,-.0056],[-6.7579,-27.3499,1.3592,0,.1141,-.0058],[-7.0566,-27.4059,1.3516,0,.1111,-.006],[-7.3549,-27.4644,1.3443,0,.1076,-.0062],[-7.6527,-27.5252,1.3373,0,.1041,-.0065],[-7.95,-27.5884,1.3307,0,.1012,-.0067],[-8.2468,-27.6538,1.3244,0,.0991,-.0069],[-8.5431,-27.7214,1.3184,0,.0981,-.0071],[-8.839,-27.7909,1.3129,0,.0984,-.0073],[-9.1344,-27.8625,1.3077,0,.0998,-.0075],[-9.4293,-27.9358,1.3028,0,.1022,-.0077],[-9.7238,-28.0109,1.2983,0,.1055,-.0079],[-10.0179,-28.0877,1.2942,0,.1094,-.0081],[-10.3115,-28.166,1.2904,0,.1139,-.0082],[-10.6048,-28.2457,1.287,0,.1185,-.0083],[-10.8977,-28.3267,1.2839,0,.124,-.0083],[-11.1903,-28.4089,1.2811,0,.1315,-.0083],[-11.4825,-28.4923,1.2787,0,.1386,-.0083],[-11.7745,-28.5767,1.2765,0,.1433,-.0082],[-12.0662,-28.662,1.2746,0,.1449,-.008],[-12.3576,-28.7481,1.273,0,.1439,-.0078],[-12.6488,-28.835,1.2716,0,.1413,-.0076],[-12.9398,-28.9225,1.2705,0,.1383,-.0073],[-13.2307,-29.0107,1.2696,0,.1354,-.0069],[-13.5214,-29.0993,1.2689,0,.1327,-.0064],[-13.8119,-29.1883,1.2683,0,.1298,-.0059],[-14.1024,-29.2777,1.268,0,.1262,-.0054],[-14.3927,-29.3674,1.2678,0,.1218,-.0047],[-14.683,-29.4574,1.2678,0,.1173,-.004],[-14.9732,-29.5475,1.2678,0,.1144,-.0033],[-15.2634,-29.6378,1.268,0,.1117,-.0025],[-15.5536,-29.7281,1.2684,0,.1087,-.0016],[-15.8437,-29.8185,1.2688,0,.1056,-7e-4],[-16.1339,-29.9089,1.2692,0,.1027,3e-4],[-16.424,-29.9993,1.2698,0,.1003,.0013],[-16.7142,-30.0896,1.2705,0,.0987,.0023],[-17.0044,-30.1798,1.2712,0,.098,.0034],[-17.2946,-30.2699,1.2719,0,.0982,.0045],[-17.5849,-30.3598,1.2728,0,.0994,.0056],[-17.8752,-30.4496,1.2736,0,.1014,.0067],[-18.1656,-30.5392,1.2746,0,.1042,.0079],[-18.4561,-30.6286,1.2755,0,.1077,.009],[-18.7466,-30.7177,1.2766,0,.1116,.0102],[-19.0372,-30.8066,1.2776,0,.1159,.0113],[-19.3279,-30.8952,1.2788,0,.1204,.0124],[-19.6186,-30.9836,1.28,0,.1264,.0136],[-19.9095,-31.0717,1.2812,0,.1337,.0147],[-20.2004,-31.1594,1.2825,0,.14,.0157],[-20.4915,-31.2469,1.2839,0,.1437,.0167],[-20.7826,-31.334,1.2854,0,.1445,.0177],[-21.0739,-31.4207,1.287,0,.1431,.0187],[-21.3653,-31.507,1.2886,0,.1406,.0196],[-21.6568,-31.5929,1.2904,0,.1378,.0204],[-21.9484,-31.6784,1.2922,0,.135,.0212],[-22.2402,-31.7634,1.2942,0,.1323,.0219],[-22.5321,-31.8479,1.2963,0,.129,.0226],[-22.8241,-31.9319,1.2986,0,.125,.0232],[-23.1163,-32.0154,1.301,0,.1203,.0237],[-23.4087,-32.0983,1.3035,0,.1163,.0241],[-23.7013,-32.1805,1.3062,0,.1134,.0245],[-23.994,-32.2621,1.3091,0,.1106,.0248],[-24.287,-32.3429,1.3122,0,.1074,.025],[-24.5801,-32.423,1.3155,0,.1043,.0251],[-24.8735,-32.5023,1.3189,0,.1015,.0251],[-25.1671,-32.5808,1.3226,0,.0994,.025],[-25.461,-32.6583,1.3266,0,.0982,.0248],[-25.7551,-32.7349,1.3307,0,.0981,.0245],[-26.0494,-32.8104,1.3351,0,.099,.0242],[-26.3441,-32.8848,1.3398,0,.1009,.0237],[-26.639,-32.9581,1.3447,0,.1037,.0231],[-26.9343,-33.0301,1.3499,0,.1074,.0224],[-27.2298,-33.1008,1.3554,0,.1116,.0216],[-27.5257,-33.1702,1.3612,0,.1162,.0207],[-27.822,-33.238,1.3673,0,.1212,.0197],[-28.1185,-33.3043,1.3738,0,.1281,.0186],[-28.4155,-33.369,1.3806,0,.136,.0173],[-28.7128,-33.4319,1.3878,0,.1423,.016],[-29.0105,-33.493,1.3954,0,.1454,.0145],[-29.3086,-33.5522,1.4033,0,.1453,.0128],[-29.6072,-33.6093,1.4117,0,.1427,.0111],[-29.9061,-33.6643,1.4206,0,.1387,.0092],[-30.2054,-33.7169,1.4299,0,.1345,.0071],[-30.5052,-33.7672,1.4397,0,.1302,.005],[-30.8053,-33.8149,1.45,0,.1258,.0026],[-31.1059,-33.86,1.4608,0,.121,2e-4],[-31.4069,-33.9023,1.4722,0,.1166,-.0025],[-31.7083,-33.9415,1.4842,0,.1134,-.0053],[-32.0101,-33.9777,1.4969,0,.11,-.0082],[-32.3123,-34.0105,1.5101,0,.1064,-.0113],[-32.6149,-34.0399,1.5241,0,.1029,-.0146],[-32.9177,-34.0656,1.5388,0,.1002,-.018],[-33.221,-34.0875,1.5542,0,.0986,-.0216],[-33.5244,-34.1053,1.5705,0,.0984,-.0254],[-33.8282,-34.1189,1.5876,0,.0999,-.0293],[-34.132,-34.1279,1.6056,0,.1029,-.0334],[-34.4361,-34.1322,1.6245,0,.1072,-.0377],[-34.7401,-34.1315,1.6444,0,.1126,-.0422],[-35.0441,-34.1256,1.6653,0,.1186,-.0468],[-35.348,-34.1142,1.6872,0,.1259,-.0516],[-35.6516,-34.097,1.7101,0,.1356,-.0565],[-35.9549,-34.0737,1.7341,0,.1442,-.0616],[-36.2576,-34.0441,1.7591,0,.1485,-.0667],[-36.5596,-34.0078,1.7851,0,.1473,-.0719],[-36.8608,-33.9646,1.812,0,.1411,-.0771],[-37.1608,-33.9142,1.8398,0,.1317,-.0823],[-37.4595,-33.8564,1.8683,0,.1212,-.0874],[-37.7567,-33.7908,1.8975,0,.1138,-.0923],[-38.052,-33.7174,1.9272,0,.1097,-.097],[-38.3453,-33.6359,1.9573,0,.1061,-.1013],[-38.6362,-33.5462,1.9877,0,.1025,-.1054],[-38.9244,-33.4481,2.0182,0,.0999,-.109],[-39.2096,-33.3418,2.0487,0,.0992,-.1122],[-39.4916,-33.227,2.0791,0,.1013,-.1149],[-39.7701,-33.1039,2.1092,0,.1061,-.1171],[-40.0448,-32.9726,2.1389,0,.1132,-.1188],[-40.3154,-32.8332,2.1681,0,.1213,-.1199],[-40.5818,-32.6858,2.1966,0,.1324,-.1205],[-40.8438,-32.5306,2.2244,0,.1439,-.1205],[-41.1011,-32.3679,2.2514,0,.15,-.12],[-41.3537,-32.1979,2.2774,0,.1469,-.1189],[-41.6014,-32.021,2.3024,0,.1346,-.1174],[-41.8442,-31.8374,2.3264,0,.1171,-.1153],[-42.0821,-31.6475,2.3492,0,.106,-.1128],[-42.315,-31.4515,2.3709,0,.1004,-.1099],[-42.543,-31.25,2.3915,0,.098,-.1066],[-42.7661,-31.0431,2.4108,0,.0985,-.1028],[-42.9845,-30.8312,2.429,0,.1026,-.0988],[-43.1982,-30.6147,2.446,0,.1099,-.0944],[-43.4075,-30.394,2.4619,0,.1192,-.0898],[-43.6125,-30.1692,2.4766,0,.131,-.085],[-43.8133,-29.9408,2.4903,0,.1438,-.0799],[-44.0101,-29.709,2.5029,0,.15,-.0746],[-44.2033,-29.4741,2.5145,0,.1448,-.0693],[-44.3929,-29.2364,2.5251,0,.1287,-.0638],[-44.5791,-28.9961,2.5349,0,.1095,-.0582],[-44.7622,-28.7534,2.5439,0,.0997,-.0526],[-44.9425,-28.5086,2.5521,0,.0962,-.0469],[-45.12,-28.2618,2.5596,0,.0973,-.0413],[-45.295,-28.0133,2.5665,0,.1026,-.0358],[-45.4676,-27.7631,2.5729,0,.1112,-.0303],[-45.6381,-27.5115,2.5788,0,.1214,-.025],[-45.8066,-27.2585,2.5843,0,.1344,-.0199],[-45.9732,-27.0043,2.5895,0,.1461,-.0149],[-46.138,-26.7489,2.5944,0,.1489,-.0102],[-46.3013,-26.4926,2.5991,0,.1392,-.0057],[-46.463,-26.2352,2.6038,0,.1196,-.0015],[-46.6232,-25.977,2.6083,0,.1044,.0023],[-46.7821,-25.7179,2.6129,0,.0976,.0058],[-46.9396,-25.458,2.6175,0,.0964,.0089],[-47.0958,-25.1973,2.6222,0,.1002,.0116],[-47.2507,-24.9358,2.6271,0,.108,.0139],[-47.4043,-24.6736,2.6322,0,.1181,.0158],[-47.5567,-24.4106,2.6375,0,.1301,.0171],[-47.7077,-24.1469,2.6431,0,.1431,.018],[-47.8573,-23.8823,2.6491,0,.149,.0185],[-48.0055,-23.617,2.6553,0,.1427,.0184],[-48.1522,-23.3509,2.662,0,.1248,.0178],[-48.2974,-23.0839,2.669,0,.1061,.0167],[-48.4409,-22.816,2.6764,0,.0974,.0151],[-48.5827,-22.5472,2.6842,0,.0955,.0131],[-48.7227,-22.2774,2.6925,0,.0989,.0105],[-48.8608,-22.0067,2.7011,0,.1066,.0074],[-48.9968,-21.7349,2.7103,0,.1169,.0039],[-49.1307,-21.462,2.7199,0,.1292,-1e-4],[-49.2623,-21.188,2.7299,0,.1429,-.0045],[-49.3915,-20.9129,2.7404,0,.1496,-.0093],[-49.5182,-20.6367,2.7513,0,.1436,-.0145],[-49.6423,-20.3592,2.7628,0,.1257,-.02],[-49.7635,-20.0804,2.7747,0,.1065,-.0258],[-49.8819,-19.8005,2.787,0,.0975,-.0318],[-49.9971,-19.5192,2.7998,0,.0956,-.038],[-50.1092,-19.2366,2.8132,0,.0992,-.0442],[-50.2179,-18.9527,2.8269,0,.1073,-.0505],[-50.323,-18.6675,2.8412,0,.1179,-.0567],[-50.4246,-18.381,2.856,0,.1302,-.0627],[-50.5223,-18.0931,2.8713,0,.1433,-.0684],[-50.616,-17.8039,2.8872,0,.1486,-.0737],[-50.7056,-17.5134,2.9037,0,.1409,-.0784],[-50.7909,-17.2216,2.9208,0,.1217,-.0826],[-50.8717,-16.9284,2.9385,0,.1041,-.086],[-50.9478,-16.6341,2.957,0,.0965,-.0887],[-51.0191,-16.3385,2.9762,0,.0961,-.0904],[-51.0852,-16.0417,2.9963,0,.1013,-.0911],[-51.1461,-15.7437,3.0173,0,.1106,-.0909],[-51.2014,-15.4447,3.0395,0,.1216,-.0897],[-51.2508,-15.1446,3.063,0,.1351,-.0876],[-51.2941,-14.8436,3.0879,0,.1463,-.0849],[-51.3309,-14.5416,3.1144,0,.1468,-.0815],[-51.3609,-14.2389,3.1425,0,.1337,-.0779],[-51.3836,-13.9355,3.1725,0,.1128,-.0743],[-51.3985,-13.6316,3.2043,0,.1003,-.0711],[-51.4053,-13.3273,3.2379,0,.0961,-.0685],[-51.4033,-13.0229,3.2734,0,.0984,-.067],[-51.3921,-12.7187,3.3108,0,.1059,-.067],[-51.3711,-12.4149,3.3498,0,.1165,-.0689],[-51.3399,-12.1119,3.3904,0,.1293,-.073],[-51.2979,-11.8102,3.4325,0,.143,-.0797],[-51.2447,-11.5101,3.4757,0,.1487,-.0889],[-51.18,-11.2123,3.5199,0,.1409,-.1006],[-51.1034,-10.9172,3.5649,0,.1213,-.1144],[-51.0146,-10.6255,3.6103,0,.1035,-.1296],[-50.9136,-10.3377,3.6559,0,.0961,-.1452],[-50.8002,-10.0545,3.7013,0,.096,-.1599],[-50.6745,-9.7765,3.7464,0,.1014,-.1722],[-50.5366,-9.5043,3.7908,0,.1108,-.1806],[-50.3869,-9.2384,3.8343,0,.1216,-.184],[-50.2256,-8.9794,3.8766,0,.1349,-.1814],[-50.0531,-8.7276,3.9175,0,.1464,-.1729],[-49.8701,-8.4836,3.9569,0,.1484,-.1594],[-49.6769,-8.2474,3.9945,0,.1377,-.1425],[-49.4742,-8.0195,4.0301,0,.1177,-.1249],[-49.2627,-7.7998,4.0638,0,.1031,-.1091],[-49.043,-7.5883,4.0953,0,.0969,-.0979],[-48.8158,-7.3851,4.1246,0,.096,-.0929],[-48.5817,-7.19,4.1516,0,.0993,-.0945],[-48.3414,-7.0027,4.1763,0,.1059,-.1015],[-48.0955,-6.823,4.1987,0,.1147,-.1113],[-47.8446,-6.6505,4.2187,0,.1246,-.1204],[-47.5892,-6.4847,4.2365,0,.1376,-.1251],[-47.3299,-6.3253,4.2521,0,.1481,-.1225],[-47.0672,-6.1718,4.2654,0,.1505,-.1114],[-46.8015,-6.0236,4.2766,0,.1426,-.0926],[-46.5333,-5.8802,4.2858,0,.1266,-.0689],[-46.2629,-5.7412,4.293,0,.1101,-.0446],[-45.9906,-5.6058,4.2984,0,.1022,-.0239],[-45.7168,-5.4737,4.3021,0,.0986,-.0106],[-45.4417,-5.3442,4.3041,0,.0974,-.0065],[-45.1657,-5.2169,4.3047,0,.0983,-.0108],[-44.889,-5.0913,4.3038,0,.1017,-.0209],[-44.6117,-4.9669,4.3017,0,.1075,-.0323],[-44.334,-4.8433,4.2985,0,.1151,-.0405],[-44.0562,-4.72,4.2943,0,.1239,-.0417],[-43.7785,-4.5968,4.2893,0,.1358,-.0341],[-43.5008,-4.4732,4.2835,0,.1465,-.0186],[-43.2235,-4.3489,4.277,0,.1507,.002],[-42.9466,-4.2237,4.2701,0,.146,.023],[-42.6702,-4.0973,4.2627,0,.1335,.0399],[-42.3945,-3.9695,4.255,0,.1173,.0488],[-42.1195,-3.8402,4.2472,0,.1077,.0483],[-41.8453,-3.7091,4.2392,0,.1027,.039],[-41.5719,-3.5763,4.2312,0,.0997,.0242],[-41.2995,-3.4415,4.2232,0,.0984,.0083],[-41.0281,-3.3048,4.2154,0,.0994,-.004],[-40.7577,-3.166,4.2077,0,.1033,-.0092],[-40.4883,-3.0253,4.2002,0,.1097,-.0056],[-40.22,-2.8825,4.193,0,.1179,.0058],[-39.9527,-2.7377,4.186,0,.1279,.0222],[-39.6866,-2.591,4.1794,0,.1403,.0392],[-39.4214,-2.4424,4.173,0,.1491,.0522],[-39.1574,-2.292,4.167,0,.1496,.0579],[-38.8943,-2.1398,4.1612,0,.1406,.0547],[-38.6322,-1.9859,4.1558,0,.1245,.0432],[-38.3711,-1.8303,4.1506,0,.1096,.0263],[-38.111,-1.6732,4.1457,0,.1025,.0082],[-37.8517,-1.5146,4.141,0,.0989,-.0066],[-37.5933,-1.3546,4.1364,0,.0977,-.0146],[-37.3358,-1.1933,4.132,0,.099,-.014],[-37.079,-1.0306,4.1276,0,.1033,-.0051],[-36.8231,-.8667,4.1233,0,.1103,.0097],[-36.5679,-.7016,4.1189,0,.1189,.0264],[-36.3135,-.5354,4.1144,0,.13,.0406],[-36.0599,-.3679,4.1096,0,.1426,.0489],[-35.8071,-.1993,4.1047,0,.1502,.049],[-35.5551,-.0295,4.0993,0,.1483,.041],[-35.3038,.1416,4.0936,0,.1365,.027],[-35.0535,.3139,4.0873,0,.1184,.0104],[-34.8041,.4875,4.0804,0,.1059,-.0044],[-34.5556,.6626,4.0728,0,.1,-.0135],[-34.3083,.8392,4.0644,0,.0975,-.0146],[-34.0621,1.0174,4.0551,0,.0978,-.007],[-33.8172,1.1974,4.0446,0,.1011,.0078],[-33.5738,1.3794,4.033,0,.1074,.0267],[-33.3321,1.5636,4.02,0,.1159,.0456],[-33.0921,1.7502,4.0056,0,.1261,.0607],[-32.8542,1.9394,3.9894,0,.1391,.0691],[-32.6186,2.1315,3.9714,0,.1488,.0698],[-32.3856,2.3268,3.9513,0,.1494,.0635],[-32.1556,2.5256,3.929,0,.1391,.053],[-31.929,2.7283,3.9042,0,.1209,.0417],[-31.7062,2.9352,3.8768,0,.1057,.0335],[-31.4877,3.1468,3.8466,0,.0988,.0317],[-31.2741,3.3634,3.8134,0,.0965,.038],[-31.0661,3.5855,3.7771,0,.0977,.0525],[-30.8644,3.8134,3.7374,0,.1025,.0734],[-30.6698,4.0475,3.6946,0,.1104,.0981],[-30.4832,4.2882,3.6486,0,.12,.123],[-30.3055,4.5357,3.5994,0,.1329,.145],[-30.1378,4.7902,3.5474,0,.1452,.1616],[-29.9811,5.0518,3.4927,0,.1493,.1717],[-29.8365,5.3205,3.4356,0,.1411,.1754],[-29.7051,5.596,3.3765,0,.1223,.1739],[-29.5879,5.8781,3.3159,0,.1053,.1693],[-29.486,6.1662,3.254,0,.0976,.1635],[-29.4003,6.4597,3.1915,0,.0962,.1587],[-29.3316,6.7577,3.1287,0,.1,.1561],[-29.2805,7.0594,3.0661,0,.1082,.1565],[-29.2476,7.3637,3.0041,0,.1188,.1598],[-29.2331,7.6695,2.9432,0,.1318,.1656],[-29.2371,7.9757,2.8838,0,.1443,.1728],[-29.2595,8.281,2.8262,0,.1477,.1806],[-29.3002,8.5845,2.7708,0,.1376,.1879],[-29.3585,8.885,2.7178,0,.1168,.1941],[-29.4338,9.1816,2.6674,0,.1014,.1985],[-29.5255,9.4735,2.62,0,.0958,.2009],[-29.6327,9.76,2.5755,0,.0971,.2012],[-29.7543,10.0404,2.5342,0,.1038,.1995],[-29.8893,10.3145,2.4961,0,.1138,.1959],[-30.0368,10.582,2.4613,0,.1253,.1906],[-30.1957,10.8426,2.4298,0,.1393,.184],[-30.3649,11.0965,2.4015,0,.1489,.1763],[-30.5433,11.3438,2.3765,0,.1471,.1677],[-30.7301,11.5846,2.3546,0,.1328,.1584],[-30.9242,11.8194,2.3359,0,.1123,.1487],[-31.1248,12.0486,2.3201,0,.1007,.1387],[-31.331,12.2725,2.3072,0,.0963,.1286],[-31.5421,12.4917,2.2971,0,.0968,.1184],[-31.7573,12.7068,2.2896,0,.1015,.1083],[-31.9759,12.9182,2.2846,0,.1094,.0983],[-32.1973,13.1266,2.2819,0,.1191,.0887],[-32.4209,13.3326,2.2814,0,.1311,.0793],[-32.6462,13.5366,2.2829,0,.144,.0702],[-32.8727,13.7393,2.2863,0,.1504,.0616],[-33.0999,13.9412,2.2914,0,.1459,.0533],[-33.3274,14.1426,2.298,0,.1309,.0456],[-33.5549,14.3442,2.306,0,.1116,.0383],[-33.7818,14.5463,2.3152,0,.1011,.0315],[-34.008,14.7493,2.3255,0,.0969,.0252],[-34.233,14.9536,2.3366,0,.0965,.0194],[-34.4566,15.1594,2.3486,0,.0996,.014],[-34.6786,15.3671,2.3612,0,.106,.0092],[-34.8986,15.5768,2.3744,0,.1148,.0048],[-35.1164,15.7887,2.388,0,.1249,8e-4],[-35.332,16.003,2.402,0,.138,-.0028],[-35.545,16.2199,2.4163,0,.1481,-.006],[-35.7553,16.4394,2.4308,0,.1488,-.0089],[-35.9627,16.6616,2.4455,0,.138,-.0116],[-36.1672,16.8866,2.4604,0,.1188,-.014],[-36.3686,17.1143,2.4754,0,.1046,-.0163],[-36.5667,17.3449,2.4907,0,.0982,-.0185],[-36.7616,17.5783,2.5062,0,.0965,-.0207],[-36.953,17.8145,2.5221,0,.0989,-.023],[-37.1409,18.0535,2.5385,0,.1051,-.0254],[-37.3251,18.2954,2.5556,0,.1143,-.0281],[-37.5055,18.5401,2.5734,0,.1248,-.0311],[-37.682,18.7878,2.5924,0,.1384,-.0345],[-37.8542,19.0383,2.6126,0,.1483,-.0386],[-38.0221,19.2919,2.6346,0,.1478,-.0433],[-38.1852,19.5486,2.6588,0,.1349,-.0489],[-38.3431,19.8085,2.6855,0,.1143,-.0554],[-38.4954,20.0718,2.7154,0,.1011,-.0632],[-38.6415,20.3386,2.7488,0,.096,-.0722],[-38.7807,20.6092,2.7859,0,.0964,-.0826],[-38.9122,20.8837,2.8274,0,.1016,-.0945],[-39.0348,21.1624,2.8732,0,.1104,-.1079],[-39.1477,21.4453,2.9235,0,.1209,-.1226],[-39.2495,21.7325,2.9785,0,.1342,-.1384],[-39.3389,22.0241,3.038,0,.1456,-.1551],[-39.4145,22.3197,3.1018,0,.1472,-.1724],[-39.475,22.619,3.1698,0,.1355,-.1897],[-39.5188,22.9214,3.2413,0,.1145,-.2067],[-39.5445,23.2262,3.316,0,.1006,-.2227],[-39.5508,23.5323,3.3933,0,.0954,-.237],[-39.5366,23.8384,3.4725,0,.0967,-.2488],[-39.5009,24.1431,3.5529,0,.1034,-.2576],[-39.443,24.4445,3.6339,0,.1135,-.2625],[-39.3627,24.741,3.7148,0,.1248,-.2634],[-39.2599,25.0306,3.7948,0,.138,-.2602],[-39.1349,25.3115,3.8734,0,.1457,-.2533],[-38.9884,25.5819,3.95,0,.1416,-.2439],[-38.8215,25.8402,4.0241,0,.1254,-.2334],[-38.6352,26.085,4.0953,0,.1073,-.224],[-38.4311,26.3149,4.1631,0,.0983,-.2174],[-38.2108,26.5293,4.2273,0,.0958,-.2151],[-37.976,26.7273,4.2876,0,.0982,-.2175],[-37.7284,26.9088,4.3438,0,.1044,-.2236],[-37.4696,27.0736,4.3958,0,.1131,-.2309],[-37.2014,27.222,4.4436,0,.1227,-.2361],[-36.9252,27.3544,4.4872,0,.1354,-.2354],[-36.6424,27.4714,4.5264,0,.1469,-.2263],[-36.3543,27.5737,4.5616,0,.1516,-.2078],[-36.0619,27.6624,4.5926,0,.1468,-.1815],[-35.7662,27.7384,4.6197,0,.1341,-.1511],[-35.468,27.8028,4.643,0,.118,-.1214],[-35.1679,27.8566,4.6627,0,.1082,-.0974],[-34.8664,27.9009,4.6789,0,.1041,-.0824],[-34.564,27.9368,4.6919,0,.1016,-.0771],[-34.261,27.9654,4.7018,0,.0997,-.0796],[-33.9575,27.9878,4.7089,0,.0987,-.0856],[-33.6538,28.005,4.7133,0,.099,-.0898],[-33.35,28.0178,4.7154,0,.101,-.0876],[-33.0461,28.0272,4.7152,0,.1047,-.0765],[-32.7422,28.0341,4.7132,0,.1098,-.0566],[-32.4383,28.0392,4.7094,0,.1158,-.031],[-32.1344,28.0433,4.7042,0,.1222,-.0046],[-31.8305,28.0469,4.6976,0,.1311,.0172],[-31.5267,28.0507,4.69,0,.1406,.0302],[-31.2228,28.0552,4.6815,0,.1471,.0327],[-30.9189,28.0609,4.6724,0,.1486,.0258],[-30.6151,28.0681,4.6628,0,.145,.0132],[-30.3113,28.0772,4.6529,0,.1376,2e-4],[-30.0076,28.0885,4.6429,0,.1287,-.008],[-29.704,28.1022,4.6329,0,.1199,-.0079],[-29.4005,28.1185,4.623,0,.1148,.0014],[-29.0972,28.1374,4.6135,0,.1117,.0177],[-28.794,28.159,4.6044,0,.1084,.0368],[-28.491,28.1833,4.5958,0,.1047,.0533],[-28.1883,28.2104,4.5878,0,.1014,.0624],[-27.8858,28.24,4.5805,0,.0992,.0616],[-27.5835,28.2723,4.5739,0,.0988,.0509],[-27.2816,28.3069,4.5682,0,.1006,.0333],[-26.9799,28.3437,4.5633,0,.1044,.0139],[-26.6784,28.3826,4.5593,0,.1099,-.0022],[-26.3773,28.4233,4.5562,0,.1164,-.0106],[-26.0763,28.4656,4.554,0,.1237,-.0094],[-25.7756,28.5094,4.5527,0,.1339,3e-4],[-25.475,28.5542,4.5522,0,.1437,.015],[-25.1745,28.6,4.5526,0,.1492,.0296],[-24.8742,28.6464,4.5538,0,.1484,.039],[-24.5739,28.6933,4.5557,0,.1416,.0396],[-24.2737,28.7403,4.5584,0,.1309,.0305],[-23.9734,28.7872,4.5617,0,.1192,.0135],[-23.6731,28.8338,4.5657,0,.1122,-.007],[-23.3728,28.8799,4.5701,0,.1085,-.0258],[-23.0723,28.9253,4.5751,0,.1054,-.038],[-22.7717,28.9698,4.5804,0,.1022,-.0408],[-22.4709,29.0132,4.5861,0,.0997,-.0339],[-22.1699,29.0553,4.5921,0,.0988,-.02],[-21.8687,29.0961,4.5983,0,.0999,-.0037],[-21.5674,29.1354,4.6047,0,.1031,.0096],[-21.2658,29.1731,4.6111,0,.1082,.0156],[-20.964,29.2091,4.6175,0,.1145,.0121],[-20.6621,29.2434,4.624,0,.1215,-2e-4],[-20.3599,29.2758,4.6303,0,.1313,-.0179],[-20.0575,29.3064,4.6365,0,.1416,-.0359],[-19.755,29.3352,4.6426,0,.1484,-.0491],[-19.4522,29.3621,4.6484,0,.1493,-.0537],[-19.1494,29.3872,4.654,0,.1443,-.0482],[-18.8463,29.4105,4.6593,0,.1352,-.0343],[-18.5432,29.4321,4.6643,0,.1247,-.0162],[-18.2399,29.4519,4.669,0,.1159,.0011],[-17.9365,29.4701,4.6733,0,.112,.0123],[-17.6331,29.4868,4.6773,0,.1091,.0144],[-17.3295,29.502,4.6809,0,.1058,.0069],[-17.026,29.5158,4.6842,0,.1025,-.0076],[-16.7223,29.5284,4.687,0,.0999,-.0246],[-16.4186,29.5397,4.6896,0,.0987,-.0387],[-16.1149,29.55,4.6917,0,.0993,-.0454],[-15.8111,29.5593,4.6935,0,.1018,-.0424],[-15.5073,29.5677,4.695,0,.1059,-.0301],[-15.2035,29.5753,4.6961,0,.1114,-.0121],[-14.8997,29.5823,4.697,0,.1176,.0068],[-14.5959,29.5887,4.6975,0,.1247,.0211],[-14.292,29.5947,4.6978,0,.1343,.027],[-13.9882,29.6002,4.6979,0,.1433,.0229],[-13.6843,29.6055,4.6977,0,.1483,.0105],[-13.3805,29.6106,4.6974,0,.1481,-.0063],[-13.0766,29.6155,4.6968,0,.1429,-.0221],[-12.7728,29.6204,4.6961,0,.1348,-.032],[-12.4689,29.6253,4.6953,0,.1258,-.0328],[-12.1651,29.6303,4.6944,0,.1177,-.024],[-11.8612,29.6353,4.6934,0,.1135,-.008],[-11.5574,29.6406,4.6923,0,.1107,.0106],[-11.2535,29.646,4.6912,0,.1076,.0264],[-10.9497,29.6517,4.6901,0,.1041,.0348],[-10.6458,29.6577,4.6889,0,.101,.0335],[-10.342,29.6639,4.6878,0,.099,.0228],[-10.0382,29.6705,4.6867,0,.0987,.0062],[-9.7344,29.6773,4.6856,0,.1002,-.0113],[-9.4305,29.6845,4.6845,0,.1035,-.0246],[-9.1267,29.692,4.6835,0,.1084,-.0295],[-8.8229,29.6998,4.6826,0,.1142,-.0245],[-8.5192,29.7079,4.6818,0,.1205,-.0113],[-8.2154,29.7163,4.681,0,.1291,.0064],[-7.9116,29.725,4.6802,0,.139,.0231],[-7.6078,29.7339,4.6796,0,.1464,.0338],[-7.3041,29.7431,4.679,0,.1489,.0354],[-7.0003,29.7525,4.6785,0,.1461,.0272],[-6.6966,29.7622,4.6781,0,.1391,.0117],[-6.3929,29.772,4.6778,0,.1302,-.0066],[-6.0891,29.782,4.6775,0,.1212,-.0222],[-5.7854,29.7921,4.6772,0,.1153,-.0305],[-5.4817,29.8024,4.677,0,.1122,-.0292],[-5.178,29.8128,4.6768,0,.1091,-.0187],[-4.8742,29.8233,4.6767,0,.1055,-.0021],[-4.5705,29.8339,4.6766,0,.1021,.0155],[-4.2668,29.8445,4.6765,0,.0996,.0288],[-3.9631,29.8552,4.6764,0,.0986,.0338],[-3.6594,29.866,4.6763,0,.0995,.0289],[-3.3557,29.8768,4.6762,0,.1023,.0156],[-3.052,29.8877,4.676,0,.1067,-.0021],[-2.7483,29.8986,4.6758,0,.1124,-.019],[-2.4446,29.9095,4.6756,0,.1187,-.0301],[-2.1409,29.9205,4.6753,0,.1263,-.032],[-1.8372,29.9316,4.675,0,.1362,-.0241],[-1.5335,29.9427,4.6746,0,.1447,-.0088],[-1.2298,29.9539,4.6741,0,.1488,.0093],[-.9262,29.9653,4.6735,0,.1474,.025],[-.6225,29.9767,4.6729,0,.1413,.0335],[-.3188,29.9883,4.6722,0,.1325,.0323],[-.0151,30,4.6715,0,.1232,.0219]],splits:[2.0833333333333286,3.8583333333333223,5.633333333333403,7.416666666666825,9.216666666666784,11.008333333333349,12.883333333333242,14.674999999999807,16.549999999999702,18.3499999999996,20.291666666666156,22.091666666666054,23.866666666665953,25.641666666665852,27.41666666666575,29.19166666666565,30.974999999998882,32.79166666666545,34.57499999999868,36.40833333333191,38.224999999998474,40.008333333331706,41.91666666666493,43.708333333331495,45.68333333333138,47.466666666664615,49.241666666664514,51.01666666666441]}];function nu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,c=new gt,l=0;for(let h=0;h<n.length;++h){let u=n[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let p=0;p<n.length;++p){let f=n[p].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=n[p].attributes.position.count}c.setIndex(u)}for(let h in s){let u=tu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][p]);let x=tu(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function tu(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Zt(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let p=0,f=h.count;p<f;p++)for(let x=0;x<t;x++){let _=h.getComponent(p,x);o.setComponent(p+u,x,_)}}else a.set(h.array,c);c+=h.count*t}return r!==void 0&&(o.gpuType=r),o}function Sc(n,e,t,i={}){let r=new ct,s=[],a=new ct;r.add(a);let o=(g,T=.12,E=.43)=>new Tt({color:g,metalness:T,roughness:E}),c=o(e,.32,.24),l=o(1448480),h=o(1582897,.63,.09),u=o(10331813,.85,.24),p=o(1315862,0,.84),f=o(16447469),x=o(13443337),_=new Et({color:16775390});function m(g,T,E,R,w,v=a){let y=new et(g,T);return y.position.set(E,R,w),v.add(y),y}function d(g,T,E,R,w,v,y,C=0,D){return m(C?new jr(w,v,y,2,C):new bt(w,v,y),g,T,E,R,D)}function M(g,T,E,R){let w=new O(...T),v=new O(...E),y=m(new zt(R,R,w.distanceTo(v),10),g,0,0,0);y.position.lerpVectors(w,v,.5),y.quaternion.setFromUnitVectors(new O(0,1,0),v.sub(w).normalize())}function S(g,T){let E=[],R=[];for(let[y,C,D,k,q]of g){let F=E.length/3;if(E.push(-C,D,y,C,D,y,q,k,y,-q,k,y),F)for(let H=0;H<4;H++){let V=F+H,W=F+(H+1)%4;R.push(V-4,W-4,V,V,W-4,W)}}let w=E.length/3-4;R.push(0,2,1,0,3,2,w,w+1,w+2,w,w+2,w+3);let v=new gt;return v.setAttribute("position",new Qe(E,3)),v.setIndex(R),v=v.toNonIndexed(),v.computeVertexNormals(),m(v,T,0,0,0)}if(n)if(i.shape==="cat"){let g=i.id==="bj42",T=i.id==="bj24";for(let E of[-1,1]){let R=E*.112;S([[-.49,.002,.056,.062,.002],[-.394,.015,.006,.079,.025],[-.24,.025,-.029,.082,.037],[-.04,.031,-.046,.079,.04],[.15,.03,-.049,.064,.039],[.43,.03,-.046,.05,.036]],c).position.x=R,S([[-.485,.003,.058,.064,.002],[-.39,.025,.077,.09,.015],[-.235,.037,.08,.097,.025],[-.04,.04,.077,.093,.024],[.15,.039,.063,.078,.025],[.43,.036,.049,.056,.024]],T?f:l).position.x=R,M(c,[R,.094,-.388],[R,.101,-.23],.006),M(c,[R,.101,-.23],[R,.097,-.04],.006),M(c,[R,.097,-.04],[R,.06,.426],.006);for(let w=0;w<4;w++)d(f,R+E*.024,.082-w*.002,.03+w*.031,.018,.004,.013).rotation.y=E*.38;d(u,R,.002,.449,.046,.005,.044),M(u,[E*.084,.061,.16],[E*.074,.055,.38],.003)}S([[-.316,.071,.048,.06,.072],[-.12,.112,.03,.094,.106],[.14,.11,.024,.08,.104],[.43,.107,.018,.054,.108]],c),S([[-.267,.016,.068,.076,.008],[-.09,.067,.083,.122,.048],[.12,.076,.075,.119,.052],[.38,.064,.056,.064,.05]],T?l:f),S([[-.155,.032,.103,.106,.02],[.01,.056,.114,g?.176:.158,.041],[.103,.053,.113,.147,.04],[.253,.042,.088,.095,.034]],h);for(let E of[-1,1]){M(c,[E*.041,g?.176:.158,.011],[E*.04,.148,.102],.004);for(let R=0;R<4;R++)d(l,E*.031,.091-.004*R,.265+R*.018,.04,.006,.008)}d(l,0,.018,.441,.071,.041,.019,.006),M(u,[0,.01,.43],[0,-.028,.52],.007),d(u,.048,-.01,.5,.005,.135,.038),d(u,.048,.03,.465,.012,.014,.074);for(let E of[-1,1])d(u,E*.014,-.028,.521,.032,.013,.004).rotation.x=E*.68}else{S([[-.49,.003,.092,.095,.005],[-.21,.064,-.039,.081,.119],[.06,.085,-.073,.076,.152],[.43,.094,-.052,.054,.15]],c),S([[-.49,.005,.094,.099,.003],[-.21,.119,.081,.108,.068],[.06,.152,.076,.116,.091],[.43,.15,.054,.074,.092]],f),S([[-.233,.035,.102,.105,.025],[.008,.08,.1,.18,.051],[.13,.076,.096,.16,.055],[.34,.068,.078,.083,.049]],h);for(let g of[-1,1]){M(c,[g*.047,.182,.009],[g*.055,.161,.13],.004),M(l,[g*.117,.085,-.21],[g*.154,.079,.06],.004),M(l,[g*.154,.079,.06],[g*.151,.057,.43],.004),M(c,[g*.094,.097,.045],[g*.094,.066,.429],.015),d(l,g*.085,.037,.438,.053,.067,.038,.009),d(u,g*.085,.002,.467,.007,.111,.039);for(let T=0;T<3;T++)d(l,g*.04,.103-T*.003,.282+T*.018,.05,.008,.01)}if(i.shape==="sport"){for(let g of[-1,1])M(_,[g*.123,.083,-.21],[g*.152,.076,.066],.004),M(_,[g*.152,.076,.066],[g*.15,.057,.414],.004);d(l,0,.144,.22,.078,.046,.14,.016),d(_,0,.11,-.227,.054,.009,.012)}else d(c,0,.12,.36,.014,.11,.088,.006).rotation.x=.42}else{d(l,0,.087,0,.22,.055,.51,.014),S([[-.29,.114,.113,.153,.104],[-.19,.131,.116,.18,.116],[-.1,.125,.06,.173,.12],[.115,.125,.06,.175,.12],[.18,.106,.12,.168,.101],[.28,.105,.117,.15,.1]],c),S([[-.111,.117,.17,.174,.114],[-.029,.114,.17,.249,.095],[.08,.115,.17,.245,.096],[.135,.11,.17,.175,.105]],h),d(c,0,.248,.027,.207,.012,.127,.005),d(l,0,.143,-.289,.174,.044,.009,.004);for(let g=-3;g<=3;g++)d(u,0,.143+g*.004,-.294,.102,.001,.002);d(l,0,.093,-.294,.26,.028,.028,.01),d(l,0,.148,.28,.213,.042,.018,.005),d(l,0,.26,-.019,.165,.016,.018,.003);for(let g=-7;g<=7;g++)d(_,.0105*g,.26,-.029,.007,.008,.002);for(let g of[-1,1]){d(_,g*.087,.149,-.295,.057,.018,.005,.002),d(x,g*.084,.148,.291,.032,.024,.005),M(c,[g*.116,.17,-.11],[g*.096,.247,-.03],.006),M(c,[g*.114,.17,.127],[g*.096,.246,.08],.009),M(l,[g*.116,.17,.044],[g*.098,.245,.044],.005),M(l,[g*.1,.242,.08],[g*.091,.163,.253],.006),d(l,g*.124,.097,0,.009,.045,.21,.003);for(let T=0;T<3;T++)d(T==0?f:l,g*.126,.146,-.04+.026*T,.004,.06,.015).rotation.x=-.44;d(l,g*.057,.169,-.19,.028,.005,.182).rotation.x=-.127,d(l,g*.078,.191,.244,.009,.07,.017).rotation.x=.32;for(let T of[-1,1]){let v=function(y,C,D,k){m(new zt(C,C,D,36),y,k,0,0,w).rotation.z=Math.PI/2},E=T*.197;d(c,g*.125,.187,E,.085,.023,.158,.011).rotation.x=T*-.07,M(u,[g*.067,.085,E],[g*.143,.077,E],.006),M(x,[g*.083,.164,E],[g*.145,.068,E],.01);let R=new ct,w=new ct;r.add(R),R.add(w),R.position.set((t===1?.166:t===2?.1425:.151)*g,.079,E),s.push({pivot:R,wheel:w,f:T}),v(p,.074,.081,0),v(l,.047,.084,0),v(u,.013,.099,0);for(let y=0;y<32;y++){let C=y*Math.PI/16;for(let D=-1;D<=1;D++){let k=C+D*.048;d(p,D*.027,.074*Math.cos(k),.074*Math.sin(k),.026,.009,.011,0,w).rotation.set(k,D*.24,0)}y%4==0&&(d(u,g*.043,.026*Math.cos(C),.026*Math.sin(C),.006,.034,.008,0,w).rotation.x=C)}m(new Ai(.043,.003,8,36),c,g*.044,0,0,w).rotation.y=Math.PI/2,Pn(w)}}if(t===2){d(c,0,.227,.135,.224,.112,.206,.013),d(h,0,.245,.137,.228,.059,.18,.008),d(l,0,.29,.09,.244,.014,.35,.005);for(let T=-3;T<=3;T++)d(u,0,.303,.09+T*.048,.236,.009,.008);let g=m(new Ai(.057,.022,12,32),p,0,.199,.285);m(new zt(.039,.039,.047,12),u,0,.199,.285).rotation.x=Math.PI/2;for(let T of[-1,1])M(u,[T*.112,.29,-.08],[T*.112,.14,-.155],.006)}else d(l,0,.224,.264,.316,.013,.073,.004).rotation.x=-.19;M(l,[.088,.164,.16],[.099,.337,.197],.0018)}if(i.real&&!n){if(t===0){for(let g of[-1,1])M(l,[g*.075,.075,.22],[g*.02,.105,.347],.012),M(u,[g*.089,.228,-.032],[g*.087,.185,-.25],.008),d(l,g*.123,.151,.038,.016,.075,.096,.007),d(c,g*.144,.244,.294,.012,.067,.115,.007).rotation.x=-.22,d(f,g*.047,.258,.022,.019,.006,.116),d(u,g*.109,.105,-.293,.025,.019,.056);m(new zt(.023,.023,.047,24),p,0,.103,.345).rotation.z=Math.PI/2,d(l,0,.248,.294,.292,.014,.115,.006).rotation.x=-.22,d(l,0,.09,-.32,.224,.043,.036,.014)}else if(t===1){for(let g of[-1,1])M(f,[g*.066,.161,-.2],[g*.048,.212,-.07],.008);d(f,0,.245,.262,.329,.013,.092).rotation.x=-.22}else{for(let g of[-1,1])M(l,[g*.115,.205,-.12],[g*.11,.319,.018],.012),M(l,[g*.11,.319,.018],[g*.11,.315,.19],.012),M(l,[g*.11,.315,.19],[g*.11,.178,.26],.012);for(let g=-2;g<=2;g++)m(new zt(.022,.022,.023,16),_,g*.047,.319,-.056).rotation.x=Math.PI/2}for(let{pivot:g,wheel:T}of s){g.position.x=Math.sign(g.position.x)*i.track/(2*i.scale);let E=i.radius/(.079*i.scale);T.scale.set((i.width-i.track)/(.086*i.scale),E,E)}}if(Pn(a),n&&i.length&&(a.scale.x=i.beam/i.length*(.92/.304)),t===1&&(a.scale.set(.82,.74,1),a.position.y=.021),t===2&&(a.position.y=.033,!i.real))for(let{wheel:g}of s)g.scale.set(.95,1.14,1.14);return a.userData.y=a.position.y,{root:r,body:a,wheels:s,paint:c}}function Pn(n){let e=new Map;for(let t of[...n.children]){if(!t.isMesh)continue;t.updateMatrix();let i=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();i.applyMatrix4(t.matrix),i.deleteAttribute("uv"),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(i),n.remove(t)}for(let[t,i]of e){let r=new et(nu(i),t);r.castShadow=r.receiveShadow=!0,n.add(r)}}var Tc=O,kt=Math.PI,gs=Math.abs;function iu(n,e,t,i,r){let{road:s,gates:a,width:o}=t,c=jn[e],l=e===7,h=e===8,u=!l&&!h,p=(P,B)=>Rt(e,P,B),f=mc(e),x=147,_=()=>(x=x*16807%2147483647)/2147483647,m=new ct,d=new Map;n.add(m);let M=P=>(d.has(P)||d.set(P,new Tt({color:P,roughness:.8})),d.get(P)),S=16771006,g=16773849,T=11815467,E=14119239,R=13675139,w=2699322,v=1516336,y=7685425,C=12949079,D=9638700,k=new Et({color:16774613});function q(P,B,N,X,U){let Z=new et(P,B.isMaterial?B:M(B));return m.add(Z),Z.position.set(N,X,U),Z}function F(P,B,N,X,U,Z,ie){return q(new bt(U,Z,ie),P,B,N,X)}function H(P,B,N,X,U,Z,ie,ae=16){return q(new zt(U,Z,ie,ae),P,B,N,X)}function V(P,B,N,X,U=7){let Z=new Tc(...B),ie=new Tc(...N),ae=ie.clone().sub(Z),le=H(P,0,0,0,X,X,ae.length(),U);return le.position.lerpVectors(Z,ie,.5),le.quaternion.setFromUnitVectors(new Tc(0,1,0),ae.normalize()),le}function W(P,B,N,X,U,Z,ie,ae="#88112c",le="#fff1d0"){let Ee=document.createElement("canvas");Ee.width=1024,Ee.height=256;let we=Ee.getContext("2d");we.fillStyle=ae,we.fillRect(0,0,1024,256),we.fillStyle=le,we.font="bold 145px Georgia",we.textAlign="center",we.fillText(P,512,177,960),we.strokeStyle=le,we.lineWidth=4,we.strokeRect(13,13,998,230);let Me=new Zn(Ee);Me.colorSpace=wt,Me.anisotropy=8;let ke=new et(new Dt(U,Z),new Et({map:Me,side:Ht}));ke.position.set(B,N,X),ke.rotation.y=ie,n.add(ke)}function se(P,B,N,X,U,Z,ie,ae=0){let le=q(new Ki(1,ae),P,B,N,X);return le.scale.set(U,Z,ie),le.rotation.y=_()*6.28,le}function fe(P,B,N,X){let U=new F0(1,20);U.rotateX(-kt/2);let Z=new et(U,new Et({color:3156255,transparent:!0,opacity:.23,depthWrite:!1}));Z.position.set(P,p(P,B)+.019,B),Z.scale.set(N,1,X),n.add(Z)}function pe(P,B,N,X,U,Z){let ie=Math.atan2(Z,X/2),ae=Math.hypot(X/2,Z);for(let le of[-1,1]){F(T,P,U+Z*.5,B+le*X*.25,N,.24,ae).rotation.x=le*ie;for(let Ee=-N*.5;Ee<N*.5;Ee+=.43)V(Ee%2>.8?E:13261624,[P+Ee,U+.12,B+le*X/2],[P+Ee,U+Z+.12,B],.095,5)}V(E,[P-N/2,U+Z+.18,B],[P+N/2,U+Z+.18,B],.18)}function _e(P,B,N,X,U,Z,ie,ae){let le=new kr;le.moveTo(-N,X),le.lineTo(-N,U),le.lineTo(N,U),le.lineTo(N,X),le.absarc(0,X,N,0,kt,!1),le.closePath();let Ee=new Z0(le,{depth:Z,bevelEnabled:!1,curveSegments:12});Ee.translate(0,0,-Z/2);let we=q(Ee,ie,P,0,B);we.rotation.y=ae}let de=document.createElement("canvas");de.width=de.height=u?2048:1;let Ae=de.getContext("2d");if(Ae.fillStyle="white",Ae.fillRect(0,0,de.width,de.height),u){let P=16;Ae.setTransform(P,0,0,P,72*P,54*P),Ae.strokeStyle="#232717",Ae.fillStyle="#182114",Ae.lineCap="round"}function Be(P,B,N,X){let U=P-.63*N,Z=B-.42*N;Ae.globalAlpha=.33,Ae.lineWidth=X?.36:.74,Ae.beginPath(),Ae.moveTo(P,B),Ae.lineTo(U,Z),Ae.stroke();for(let ie=0;ie<22;ie++){let ae=2.399*ie,le=Math.cos(ae),Ee=Math.sin(ae),we=2.8+Math.sin(ie)*.7;Ae.globalAlpha=X?.29:.17,Ae.beginPath(),X?(Ae.moveTo(U,Z),Ae.quadraticCurveTo(U+le*1.8-Ee*.73,Z+Ee*1.8+le*.73,U+le*we,Z+Ee*we),Ae.quadraticCurveTo(U+le*1.8+Ee*.73,Z+Ee*1.8-le*.73,U,Z)):Ae.arc(U+le*we,Z+Ee*we,we*.73,0,2*kt),Ae.fill()}}function oe(P,B,N){Be(P,B,N,!0);let X=p(P,B);H(9070663,P,X+N/2,B,.185,.31,N,10);for(let U=0;U<9;U++)H(5915434,P,X+N-.23*U,B,.245,.32,.21,9);for(let U=0;U<19;U++){let Me=function(me,ye){let Le=Math.sin(me*kt)*ye;return[P+ae*ie*me+le*Le,X+N+.6+2.1*Math.sin(me*2.7)-Ee*me*me-Math.abs(Le)*.61,B+le*ie*me-ae*Le]},Z=U*2.4,ie=2.6+_()*1.7,ae=Math.cos(Z),le=Math.sin(Z),Ee=.7+_()*2.3,we=[];for(let me=0;me<10;me++){let ye=me/10,Le=(me+1)/10;for(let ve of[-1,1])we.push(...Me(ye,0),...Me(ye+.035,ve*.46),...Me(Le,0),...Me(Le,0),...Me(ye+.035,ve*.46),...Me(Le,ve*.36))}let ke=new gt;ke.setAttribute("position",new Qe(we,3)),ke.computeVertexNormals();let G=M([4810023,3165988,7505460,4414511][U%4]);G.side=Ht,q(ke,G,0,0,0)}}function ce(P,B,N){Be(P,B,N,!1);let X=p(P,B);H(6768692,P,X+N*.28,B,.24,.57,N*.56,9);for(let U=0;U<19;U++){let Z=U*2.4,ie=Math.sin(Z)*N*.24,ae=Math.cos(Z)*N*.24;U<6&&V(6373425,[P,X+.29*N,B],[P+ie,X+.65*N,B+ae],.17),se([3758885,4876588,5732147,6586689][U%4],P+ie,X+.68*N+_()*N*.28,B+ae,N*.22,N*.21,N*.22,1)}}let[Ce,Re,ge,Ne]=c.bounds,ze=h?220:l?510:390,L=h?48:l?480:530,ne=new Dt(Re-Ce+2,Ne-ge+2,ze,L);ne.rotateX(-kt/2);let ee=ne.attributes.position,re=ne.attributes.uv,he=[],Se=[],xe=new Float32Array(ee.count);if(xe.fill(100),l)for(let{p:P}of s){let B=Math.round((P.x-Ce+1)*ze/(Re-Ce+2)),N=Math.round((P.z-ge+1)*L/(Ne-ge+2));for(let X=N-14;X<=N+14;X++)for(let U=B-14;U<=B+14;U++){let Z=X*(ze+1)+U;xe[Z]=Math.min(xe[Z],Math.hypot(P.x-ee.getX(Z),P.z-ee.getZ(Z)))}}let Te=new Ze;for(let P=0;P<ee.count;P++){let B=ee.getX(P)+(Ce+Re)*.5,N=ee.getZ(P)+(ge+Ne)*.5,X=p(B,N);ee.setXYZ(P,B,X,N),re.setXY(P,B/3,N/3);let U=h?2:l?3:pc(B,N),Z=h?10134444:l?xe[P]<o?15579007:12218441:[8627274,15188888,5264475][U];u&&U===1&&B>-3&&(Z=13996138);let ie=.93+.045*Math.cos(B*.6+N*.31)+_()*.045;U===0&&(ie*=.97+.04*Math.sin(N*1.48)),u&&B>-4&&B<2.4&&gs(N)<24&&(ie*=.55),u&&B>14&&gs(N)<24&&(ie*=.88),h&&(ie*=.56+.36*(.5+.5*Math.cos(N*.81))*(.74+.26*Math.sin(B*.72))),Te.setHex(Z).multiplyScalar(ie),he.push(Te.r,Te.g,Te.b),Se.push(U===0?1:0,U===1?1:0,U===2?1:0)}ne.setAttribute("color",new Qe(he,3)),ne.setAttribute("weights",new Qe(Se,3)),ne.computeVertexNormals();let We=new Zn(de);We.flipY=!1;let Ve=new Tt({map:i,vertexColors:!0,roughness:.92});Ve.onBeforeCompile=P=>{P.uniforms.lawn={value:r},P.uniforms.canopy={value:We},P.vertexShader=`attribute vec3 weights;varying vec3 mixW;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 mixW=weights;`),P.fragmentShader=`uniform sampler2D canopy;uniform sampler2D lawn;varying vec3 mixW;
`+P.fragmentShader.replace("#include <map_fragment>",`
 vec3 grit=texture2D(map,vMapUv*1.75).rgb;
 vec3 blades=texture2D(lawn,vMapUv*.7).rgb;
 vec2 grid=abs(fract(vMapUv*vec2(8.,13.))-.5);
 float joints=1.-.15*smoothstep(.46,.496,max(grid.x,grid.y))*(1.-smoothstep(2.,10.,length(vViewPosition)));
 vec3 c=mix(vec3(.62)+grit*.84,vec3(.41)+blades*1.48,mixW.x);
 c=mix(c,(vec3(.89)+grit*.22)*joints,mixW.y);
 c=mix(c,vec3(.76)+grit*.58,mixW.z);
 diffuseColor.rgb*=c*(.34+.66*texture2D(canopy,(vMapUv*3.+vec2(72.,54.))/128.).r);
 `)},Ve.addEventListener("dispose",()=>We.dispose());let I=new et(ne,Ve);if(I.receiveShadow=!0,n.add(I),u){let P=new et(new Jn(380,64,40),new en({side:Lt,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;void main(){vec3 n=normalize(d);float t=pow(clamp(n.y,0.,1.),.42);vec3 sky=mix(vec3(1.,.78,.56),vec3(.105,.387,.755),t);sky+=vec3(1.,.78,.39)*pow(max(0.,dot(n,normalize(vec3(.8,.37,.4)))),48.)*.52;gl_FragColor=vec4(sky,1.);
 #include <colorspace_fragment>
 }`}));P.renderOrder=-9,n.add(P);for(let X=0;X<80;X++){let U=2*kt*X/80;se(10254956,202*Math.cos(U),-5,202*Math.sin(U),18,9+_()*18,23)}for(let X=-69;X<=-13;X+=14)for(let U of[-1,1])F(8944753,X,3.4,U*91,13.8,8+_()*4,16);for(let X of[-1,1])F(12168855,-78,.03,X*7,13,.04,164);for(let X=0;X<31;X++)F(g,-78,.064,X*5-75,.12,.012,2.45);for(let X of[-1,1]){let U=1.48*X;for(let Z=-5;Z<=6;Z++){let ie=(Z-.5)*4.4;F(S,U,1.48,ie,.62,2.96,.66),F(R,U,.22,ie,.79,.44,.83),F(g,U,2.78,ie,.81,.23,.85),F(C,U,2.6,ie,.73,.08,.74),H(S,U,5.57,ie,.06,.24,.8,6)}for(let Z=-5;Z<=5;Z++)_e(U,Z*4.4,1.87,2.86,5.24,.56,S,kt/2);for(let Z=-5;Z<=6;Z++)F(S,U,4.09,(Z-.5)*4.4,.56,2.3,.67);F(g,U,5.23,0,.72,.18,49)}for(let X of[-1,1])F(T,X*.97,5.54,0,2.1,.18,49).rotation.z=-X*.28;for(let X=-5;X<=5;X++){let U=X*4.4;F(y,0,4.94,U,3.4,.19,.25),V(w,[0,4.89,U],[0,4.23,U],.025),H(k,0,4,U,.15,.22,.45,6),H(w,0,4.28,U,.08,.25,.16,6)}H(R,11.5,.28,2,2.26,2.19,.54,12),H(g,11.5,.58,2,2.35,2.35,.11,12),H(3573389,11.5,.65,2,2.06,2.06,.04,32);for(let[X,U]of[[.89,.4],[1.19,1.14],[1.64,.22],[1.96,.75],[2.29,.14],[2.54,.37]])H(R,11.5,X,2,U,U*.56,.4,14);se(g,11.5,2.91,2,.19,.24,.19,1),fe(11.5,2,2.54,2.54);for(let X of[-1,1]){for(let U of[4,18.8])for(let Z of[5.4,20.65])oe(U,Z*X,7+_()*4);for(let U of[-1,1]){let Z=11.5+U*7.86,ie=12*X-(X<0?-1:0);F(y,Z,.51,ie,.64,.13,2.6),F(y,Z+U*.28,.82,ie,.1,.65,2.6);for(let ae of[-1,1])F(w,Z,.23,ie+ae,.45,.46,.08)}}for(let X of[-1,1]){for(let U of[2.7,19.5])for(let Z=-19;Z<=19;Z+=.46)gs(Z)<2.25||gs(Z-8.8)<2||X<0||(se(3431213,U,.25,Z,.42,.38,.42),_()>.38&&se(_()>.5?11347509:15034222,U-.12,.57,Z,.12,.12,.12));for(let U of[-21,21])for(let Z of[7,16])X<0||(H(T,Z,.34,U,.47,.28,.68,12),H(E,Z,.65,U,.51,.51,.15,12),se(4747317,Z,1.2,U,.52,.68,.52,1));for(let U=0;U<9;U++){let Z=U*2*kt/9;V(9226959,[11.5+Math.cos(Z)*1.03,1.35,2+Math.sin(Z)*1.03],[11.5+Math.cos(Z)*1.22,.66,2+Math.sin(Z)*1.22],.02)}}F(S,30,7,0,19,14,48);for(let X=-3;X<=3;X++){let U=X*6;F(g,20.1,7.15,U-2.92,.92,14.3,.89),H(g,20.1,15.08,U-2.92,.055,.47,1.75,8),F(v,20.41,7.75,U,.18,6.5,2.42),H(v,20.4,11,U,1.21,1.21,.2,24).rotation.z=kt/2;for(let Z=-1;Z<=1;Z++)F(C,20.26,8.02,U+Z*.66,.15,7.37,.063);for(let Z=0;Z<5;Z++)F(C,20.26,5+Z*1.32,U,.13,.066,2.42)}F(g,20.42,13.94,0,.9,.41,48);let B=23.9,N=-19.8;for(let[X,U,Z,ie]of[[9,8.6,18,S],[18.2,9.1,.48,g],[21.8,7.84,7,S],[25.3,8.24,.42,g],[28.75,6.85,6.5,S],[32.15,7.37,.46,g]])F(ie,B,X,N,U,Z,U);for(let X of[-1,1])for(let U of[0,1])for(let[Z,ie,ae]of[[21.8,.94,3.95],[28.6,.78,3.46]])for(let le of[-1,1]){let Ee=B+(U?le*1.43:X*ae),we=N+(U?X*ae:le*1.43);F(4797994,Ee,Z,we,U?ie*2:.12,3.14,U?.12:ie*2),H(4797994,Ee,Z+1.56,we,ie,ie,.14,18).rotation[U?"x":"z"]=kt/2}for(let X of[-1,1])for(let U of[-1,1]){let Z=B+X*3.26,ie=N+U*3.26;F(g,Z,29,ie,.88,8.1,.88),H(R,Z,34,ie,.055,.5,2.2,6)}H(S,B,33,N,3.14,3.46,1.6,12),q(new Jn(3.12,18,12,0,2*kt,0,kt/2),14134891,B,33.68,N),H(R,B,37.07,N,.36,.56,.92),F(w,B,39.15,N,.27,4.11,.27),F(w,B,39.8,N,.27,.25,2.18);for(let[X,U,Z,ie,ae]of[[29,-34.6,58,20.6,9],[29,34.6,58,20.6,9],[28,-58,65,13,8],[70,1,24,90,10],[61,51,45,13,8]]){F(S,X,ae/2,U,Z,ae,ie),F(g,X,ae-.25,U,Z+.4,.42,ie+.4),pe(X,U,Z+1,ie+.85,ae,3.6);for(let le of[-1,1])for(let Ee=1;Ee<Z/4;Ee++)for(let we of[2.3,6.5]){let Me=X-Z/2+Ee*4;F(v,Me,we,U+le*(ie/2+.06),1.92,2.44,.18),F(g,Me,we-1.31,U+le*(ie/2+.16),2.28,.18,.3),F(R,Me,we,U+le*(ie/2+.162),.12,2.4,.05)}for(let le=-1;le<=1;le++)for(let Ee of[2.3,6.45])F(v,X-Z/2-.06,Ee,U+le*4,.18,2.54,2.2)}W("BROPHY",-.18,5.1,34.6,10.5,2.28,-kt/2),W("RC CLUB",-1.91,4.56,13.2,3.58,.91,-kt/2);for(let X of[-2,6])for(let U=0;U<6;U++)oe(-66+U*7.25,X,10.6+_()*4);for(let X of[-39,-26,-12,14,28,40])ce(-15,X,9+_()*4);for(let X of[-64,-57,-50,-43,-36,-29,-22])oe(X,45,12+_()*4);for(let X=-65;X<-12;X+=2.9)F(g,X,.012,61,.085,.012,5.6);for(let X of[-58,-39,-20]){F(w,X,2.12,64,.42,4.24,.42),F(2439241,X,4.25,64,18.6,.22,10).rotation.x=.075;for(let U=-8;U<=8;U++)F(7047065,X+U,4.37,64,.034,.05,10).rotation.x=.075}for(let X=0;X<16;X++)F(X%2?12561815:11377537,-93,4+_()*3,-90+X*12,19,11+_()*6,11);for(let[X,U,Z,ie]of[[-71.1,8,.18,124],[-24,72,95,.18],[-38,-53,68,.18]])F(R,X,.27,U,Z,.54,ie)}if(l){for(let P=0;P<530;P++){let B=_()*238-119,N=_()*210-105;if(s.some(U=>(U.p.x-B)**2+(U.p.z-N)**2<64))continue;let X=p(B,N);if(P%4===0){f.push({x:B,z:N,r:.2});let U=1.7+_()*3.65;H(4547137,B,X+U/2,N,.12,.23,U,9);for(let Z of[-1,1]){let ie=X+U*(.28+_()*.3);V(5402177,[B,ie,N],[B+Z*.52,ie+.21,N],.13),H(5601604,B+Z*.52,ie+.59,N,.1,.135,.9,9)}}else{let U=.35+_()*2.1;f.push({x:B,z:N,r:U*.95}),se([9326906,10183241,11366743][P%3],B,X,N,U,U*.76,U*.92)}}for(let P=0;P<52;P++){let B=2*kt*P/52;se(10050627,181*Math.cos(B),-7,159*Math.sin(B),29,24+_()*34,31,1)}}if(h){n.background=new Ze(1384240),n.fog=new hi(1978958,.017);for(let P of[-1,1]){F(w,0,2.35,P*24,82,14,.3),F(w,P*40,3,0,.3,14,48);for(let B=-39;B<=38;B+=2){let N=p(B,0);F(C,B,N+.65,P*23.1,2.03,.16,.16),gs(B)>18&&F(g,B,N+.016,P*20,.08,.015,5.2)}}for(let P=-38;P<40;P+=4)for(let B of[-16,-8,0,8,16]){let N=p(P,B)+5.62;F(k,P,N,B,2.77,.09,.21),F(w,P,N+.23,B,3.9,.23,.36)}for(let P of mc(e)){let B=p(P.x,P.z);if(P.a<.5){F(11712184,P.x,B+3,P.z,.68,6,.68),F(b(),P.x,B+1,P.z,.7,.74,.7);for(let N of[-1,1])F(g,P.x,B+1+.3*N,P.z,.71,.07,.71)}else{let N=[4088438,11352112,13814981,3489876][Math.floor(_()*4)];F(N,P.x,B+.64,P.z,1.94,.75,4.1),F(v,P.x,B+1.19,P.z,1.75,.47,2.53),F(N,P.x,B+1.47,P.z,1.8,.15,2.58);for(let X of[-1,1])for(let U of[-1,1])H(w,P.x+X*.89,B+.32,P.z+U*1.32,.355,.355,.24).rotation.z=kt/2,F(k,P.x+X*.59,B+.74,P.z+U*2.07,.36,.19,.04)}}for(let P=-36;P<37;P+=3)for(let B of[-17,16])F(16760114,P,p(P,B)+.03,B,1.6,.014,.091).rotation.z=Math.atan2(p(P+.8,B)-p(P-.8,B),1.6);W("P1    /    WEST",-39.7,2.6,0,9,2.1,kt/2,"#16647b"),W("P2    /    EAST",39.7,6.55,0,9,2.1,-kt/2,"#af4721");for(let P=0;P<41;P++){let B=-40+P*2;F(4541784,B,p(B,0)+6.45,0,2.02,.6,48)}}function b(){return 16738595}for(let[P,B]of a.entries())for(let N of[-1,1]){let X=B.p.x+B.r.x*N*o,U=B.p.z+B.r.z*N*o,Z=p(X,U),ie=e===6?.45:.76;H(w,X,Z+ie/2,U,.019,.031,ie,9),H(P?16735513:g,X,Z+.14,U,.039,.066,.26,9);let ae=F(P?u?D:16735513:g,X+N*.103*B.r.x,Z+ie-.135,U+N*.103*B.r.z,.21,.27,.012);ae.rotation.y=B.a}let J=a[0];for(let P=0;P<20;P++)for(let B=0;B<2;B++){let N=J.p.clone().addScaledVector(J.r,(P-9.5)*o/10).addScaledVector(J.d,-B*.15),X=F((P+B)%2?w:g,N.x,p(N.x,N.z)+.016,N.z,o/10,.012,.15);X.rotation.y=J.a}return Pn(m),f}var xs=O;function ru(n,e,t,i){let r=jn[e],s=r?r.path:i?Qr:e===2?[[0,10],[9,11],[16,6],[13,1],[17,-5],[12,-10],[2,-9],[-5,-4],[-13,-9],[-17,-2],[-12,5],[-7,10]]:e===3?[[0,10],[10,10],[16,4],[15,-5],[5,-11],[-8,-11],[-17,-4],[-16,5],[-8,9]]:e?[[0,10],[14,9],[17,2],[10,-2],[11,-9],[-1,-9],[-13,-11],[-17,-4],[-10,2],[-13,8]]:[[0,10],[13,9],[17,1],[12,-8],[1,-6],[-10,-10],[-17,-4],[-14,6]],a=new zr(s.map(([p,f])=>new xs((i||r?1:3*t)*p,0,(i||r?1:3*t)*f)),!0),o=r?r.count:i?Qr.length:e===2?36:e===3?40:e?28:24,c=r?r.width:i?.46:(n?5.2:3.5)*Math.sqrt(t);function l(p){let f=a.getPointAt(p),x=a.getTangentAt(p);return{p:f,d:x,r:new xs(-x.z,0,x.x),a:Math.atan2(-x.x,-x.z)}}let h=Array.from({length:o},(p,f)=>l(f/o)),u=Array.from({length:360},(p,f)=>l(f/360));return i&&(h=Qr.map(([p,f],x)=>{let _=Qr[(x+o-1)%o],m=Qr[(x+1)%o],d=new xs(m[0]-_[0],0,m[1]-_[1]).normalize();return{p:new xs(p,0,f),d,r:new xs(-d.z,0,d.x),a:Math.atan2(-d.x,-d.z)}})),{curve:a,gates:h,road:u,width:c}}var lr=n=>new Tt({color:n,roughness:.76});function su(n,e){let t=[8222572,6185059,9799545,6840664].map(lr),i=new ct;n.add(i);for(let r of e.items){let s=[],a=[];for(let[l,h]of[[1,-.002],[1,0],[.24,1]])for(let[u,p]of[[1,.399],[.399,1],[-.399,1],[-1,.399],[-1,-.399],[-.399,-1],[.399,-1],[1,-.399]])s.push(u*r.r*l,h<0?-.7:r.h*h,p*r.r*l/1.16);for(let l=0;l<8;l++){for(let h of[0,8]){let u=h+l,p=h+(l+1)%8;a.push(u,u+8,p,p,u+8,p+8)}l>0&&l<7&&a.push(16,17+l,16+l)}let o=new gt;o.setAttribute("position",new Qe(s,3)),o.setIndex(a),o=o.toNonIndexed(),o.computeVertexNormals();let c=new et(o,t[Math.floor(r.t*3)%4]);c.position.set(r.x,r.y,r.z),i.add(c)}Pn(i)}function au(n,e,t,i,r){n.background=new Ze(2568250),n.fog=new hi(4211530,.013);let s=new ct;n.add(s);let a=lr(2175036),o=lr(14737884),c=lr(11368264),l=lr(16344353),h=lr(6714237),u=lr(6842987),p=new Et({color:16775653});function f(d,M,S,g,T,E,R){let w=new et(new bt(T,E,R),d);return w.position.set(M,S,g),s.add(w),w}function x(d,M,S,g,T,E,R=0){let w=document.createElement("canvas");w.width=512,w.height=128;let v=w.getContext("2d");v.fillStyle="#182634",v.fillRect(0,0,512,128),v.fillStyle="#ff7329",v.fillRect(0,115,512,13),v.fillStyle="white",v.font="italic 900 76px Arial",v.textAlign="center",v.fillText(d,256,87,472);let y=new Zn(w);y.colorSpace=wt;let C=new et(new Dt(T,E),new Et({map:y,side:Ht}));C.position.set(M,S,g),C.rotation.y=R,n.add(C)}let _=f(u,0,-.06,0,31,.12,21);for(let d of[-1,1]){f(h,0,3,d*10,31,6,.25),f(h,d*15,3,0,.25,6,20),f(l,0,1.14,d*9.85,30,.22,.08),f(l,d*14.85,1.14,0,.08,.22,20),f(a,0,.16,d*7.1,25,.32,.16),f(a,d*12.5,.16,0,.16,.32,14.2);for(let M=-14;M<=14;M+=2)f(a,M,3,d*9.8,.15,6,.18),f(p,M+1,3.87,d*9.84,1.7,1.45,.08);for(let M=-9;M<=9;M+=2)f(a,d*14.78,3,M,.14,6,.14)}let m=new et(new Dt(31,21),a);m.rotation.x=Math.PI/2,m.position.y=6,n.add(m);for(let d=-12;d<=12;d+=4){f(a,d,5.75,0,.18,.33,20);for(let M=-6;M<=6;M+=4)f(p,d,5.55,M,.33,.09,2.8)}for(let d=-12;d<=12;d+=2)f(h,d,.001,0,.012,.002,20);for(let d=-6;d<=6;d+=2)f(h,0,.001,d,30,.002,.012);x("SLIPSTREAM   /   RC",0,2.36,-9.6,7,1.38),x("CRAWL HALL   02",14.6,2.6,0,7,1.5,-Math.PI/2),x("PRECISION   /   02",-14.6,2.6,0,7,1.5,Math.PI/2);for(let[d,M,S,g]of[[0,4.5,5.7,.59],[1,1.5,4.8,.79],[2,-1.5,5.3,.91],[3,-4.5,5.8,1.06]]){let T=new Dt(2*S,2*g,500,64);T.rotateX(-Math.PI/2);let E=T.attributes.position,R=T.attributes.uv;for(let v=0;v<E.count;v++){let y=E.getX(v)*.9999,C=E.getZ(v)*.9999+M;E.setXYZ(v,y,In(y,C)+.004,C),R.setXY(v,y,C)}T.computeVertexNormals();let w=new et(T,d===0?c:d===1?h:new Tt({map:r,color:d===2?14135165:12104105}));w.receiveShadow=!0,n.add(w);for(let v of[-1,1])for(let y=-S+.03;y<S;y+=.15){let C=M+v*(g-.026),D=In(y,C);f(d===0?l:o,y,D+.009,C,.078,.012,.036)}if(d===0)for(let v=-5.6;v<5.65;v+=.175){let y=In(v,M);f(a,v,y+.004,M,.012,.006,1.18);for(let C of[-1,1])f(c,v,y/2,M+C*.575,.176,y,.027)}}for(let d=0;d<e.length;d+=2){let M=e[d];for(let S of[-1,1]){let g=M.p.clone().addScaledVector(M.r,i*S),T=f(d%8<4?o:l,g.x,In(g.x,g.z)+.013,g.z,.027,.012,.125);T.rotation.y=M.a}}for(let[d,M]of t.entries())for(let S of[-1,1]){let g=M.p.clone().addScaledVector(M.r,S*i),T=In(g.x,g.z);f(d?l:o,g.x,T+.111,g.z,.046,.222,.046),f(a,g.x,T+.15,g.z,.049,.045,.049),S===1&&x(d?String(d).padStart(2,"0"):"FINISH",g.x,T+.29,g.z,.236,.101,M.a)}Pn(s)}var _s=class n extends et{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ot;let i=this,r=t.color!==void 0?new Ze(t.color):new Ze(8355711),s=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new En,u=new O,p=new O,f=new O,x=new dt,_=new O(0,0,-1),m=new mt,d=new O,M=new O,S=new mt,g=new dt,T=this.camera,E=new An(s,a,{samples:l,type:Di}),R=new en({name:c.name!==void 0?c.name:"unspecified",uniforms:bo.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=E.texture,R.uniforms.color.value=r,R.uniforms.textureMatrix.value=g,this.material=R,this.onBeforeRender=function(w,v,y){if(p.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(y.matrixWorld),x.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(x),d.subVectors(p,f),d.dot(u)>0===!0&&this.forceUpdate===!1)return;d.reflect(u).negate(),d.add(p),x.extractRotation(y.matrixWorld),_.set(0,0,-1),_.applyMatrix4(x),_.add(f),M.subVectors(p,_),M.reflect(u).negate(),M.add(p),T.position.copy(d),T.up.set(0,1,0),T.up.applyMatrix4(x),T.up.reflect(u),T.lookAt(M),T.far=y.far,T.updateMatrixWorld(),T.projectionMatrix.copy(y.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(T.projectionMatrix),g.multiply(T.matrixWorldInverse),g.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,p),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let D=T.projectionMatrix;S.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],S.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],S.z=-1,S.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(S)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-o,D.elements[14]=m.w,i.visible=!1;let k=w.getRenderTarget(),q=w.xr.enabled,F=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(E),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(v,T),w.xr.enabled=q,w.shadowMap.autoUpdate=F,w.setRenderTarget(k);let H=y.viewport;H!==void 0&&w.state.viewport(H),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}};_s.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function ou(n,e,t,i,r,s,a){let o=e?-160:0,c=160+o,l=w=>new Tt({color:w}),h=l(8673591),u=l(2503745),p=l(16775922),f=l(16737310),x=new ct;n.add(x);function _(w,v,y,C,D,k,q,F=x){let H=new et(new bt(D,k,q),w);return H.position.set(v,y,C),F.add(H),H}function m(w,v,y,C,D,k,q,F,H,V){let W=new Dt(D-y,k-C,w,v);W.rotateX(-Math.PI/2);let se=W.attributes.position,fe=W.attributes.uv;for(let _e=0;_e<se.count;_e++){let de=se.getX(_e)+(y+D)/2,Ae=se.getZ(_e)+(C+k)/2;se.setXYZ(_e,de,q(de,Ae),Ae),fe.setXY(_e,de/V,Ae/V)}W.computeVertexNormals();let pe=new et(W,new Tt({color:H,map:F}));pe.receiveShadow=!0,n.add(pe)}m(400,400,c-88,-100,c+100,100,(w,v)=>Math.min(1.7,ar(w-c,v,t)*.22),s,15189663,2.7),e?m(2,2,-245,-94,-90,94,()=>.1,a,11711341,180):m(700,100,-21,-3,21,3,(w,v)=>ds(w,v,t)+.002,s,t?12359284:10065816,1.5);for(let w of[-1,1]){let v=w*28,y=c-Math.sqrt(80**2-v*v);for(let C=0;C<32;C++)_(h,y-8+C*.25,1.52,v,.239,.12,2.6);for(let C=0;C<5;C++)for(let D of[-1,1])_(u,y-8+C*1.88,.97,v+D*1.23,.16,2.16,.16),_(p,y-8+C*1.88,2.04,v+D*1.23,.18,.14,.18)}for(let w=0;w<3;w++){let v=o+75,y=-13+w*13;_(w===1?f:p,v,2.1,y,6,4.2,10),_(u,v-3.02,1.7,y,.1,3.4,7);for(let C=-3;C<=3;C++)_(h,v-3.09,1.7,y+C,.09,3.4,.07);for(let C of[-1,1])_(u,v+C*1.65,4.55,y,3.7,.2,11).rotation.z=-C*.23}let d=991+t*101,M=()=>(d=d*16807%2147483647)/2147483647;function S(w,v,y){let C=new Ji(w,v,y.length),D=new Ct,k=new Ze;y.forEach(([q,F,H,V,W,se,fe],pe)=>{D.position.set(q,F,H),D.scale.set(V,W,se),D.rotation.y=pe*2.39,D.updateMatrix(),C.setMatrixAt(pe,D.matrix),C.setColorAt(pe,k.setScalar(fe))}),n.add(C)}let g=[],T=[],E=[];for(let w=0;w<600;w++){let v=M()*6.283,y=94+M()*23,C=Math.cos(v)*y,D=Math.sin(v)*y;if(w%2){if(C+=c,C<c-81&&Math.abs(D)<68)continue}else if(C+=o,C>o+70||Math.abs(C-o)<74&&Math.abs(D)<73)continue;let k=2+M()*9,q=.5+M()*.7;g.push([C,k*.33,D,.15,k*.72,.15,q]);for(let F=0;F<4;F++){let H=k*(.22-F*.034);T.push([C,k*(.4+F*.16),D,H,k*.51,H,q*(.7+F*.13)])}}for(let w=0;w<420;w++){let v=M()*6.283,y=84+M()*11,C=Math.cos(v)*y,D=Math.sin(v)*y;if(ar(C,D,t)<2)continue;let k=.28+M()*2;E.push([C+c,1.03,D,k*1.7,k,k*.86,.5+M()*.7])}if(S(new zt(.7,1,1,6),h,g),S(new B0(1,1,9),l(t?3491879:2180151),T),S(new z0(1),l(9602937),E),!e){for(let w of[-19,-13,-7,0,7,13,19])for(let v of[-1,1])_(h,w,.41,v*2.62,.046,.82,.046),_(f,w,.74,v*2.62,.29,.145,.03);for(let w of[-1,1])for(let v=-70;v<=70;v+=5){_(h,v,.53,w*69.5,.16,1.12,.16),_(h,w*71.5,.53,v,.16,1.12,.16);for(let y of[.28,.83])_(h,v,y,w*69.5,5,.13,.1),_(h,w*71.5,y,v,.1,.13,5)}}Pn(x);let R=e?[[13,30,0,.51],[-14,0,0,.84],[14,-12,1.57,.4],[32,6,.65,1.23]]:[[8,30,0,.43],[20,12,1.57,.74],[-30,-9,0,1.25],[-15,28,0,.29]];n.add(i);for(let[w,v,y,C]of R){let D=e?2.25:1.65,k=e?1.9:1.45;r.push({x:w,z:v,angle:y,h:C,len:D,width:k});let q=new ct;q.position.set(w,.006,v),q.rotation.y=y,i.add(q);for(let F of[-1,1]){let H=-F*Math.atan(C/D),V=Math.hypot(D,C);_(u,F*D/2,C/2-.018,0,V,.036,k*2,q).rotation.z=H;for(let W of[-1,1])_(f,F*D/2,C/2+.004,W*(k-.08),V,.012,.16,q).rotation.z=H;for(let W=1;W<=4;W++)_(p,F*D*W/6,C*(1-W/6)+.006,0,.08,.01,k*1.22,q).rotation.z=H}Pn(q)}}var No=n=>{let e=new $0().load(n+".jpg");return e.colorSpace=wt,e.wrapS=e.wrapT=Ir,e.anisotropy=8,e},wc=[],Ec=[];function Mm(n){let e=["alps_field","lakeside_sunrise","drackenstein_quarry","radkow_lake"][n];return wc[n]||(wc[n]=No(e+"8"),Ec[n]=No(e+"Env"),Ec[n].mapping=Hr),[wc[n],Ec[n]]}var Uo=No("gravel"),n0=No("grass");n0.repeat.set(36,36);var bm=O,cr=new Ao({antialias:!0,powerPreference:"high-performance"}),ft=new Ot(55,1,.018,600);document.body.prepend(cr.domElement);cr.shadowMap.enabled=!0;cr.shadowMap.type=Ia;function lu(n){ft.aspect=innerWidth/innerHeight,ft.updateProjectionMatrix(),cr.setPixelRatio(Math.min(devicePixelRatio,1.75)*n),cr.setSize(innerWidth,innerHeight)}function cu(n,e,t,i){let r=jn[e],s=e===4,a=r?.extent||[1,1,1.75,2.4,1][e],o=!s&&!r&&!n,c=new ct,l=[],h=new L0,[u,p]=Mm(r?r.sky:s?0:e);h.environment=p;let f=new et(new Jn(450,128,64),new Et({map:u,side:Lt,fog:!1,depthWrite:!1}));f.scale.x=-1,f.renderOrder=-10,!s&&e!==8&&e!==5&&e!==6&&h.add(f),h.environmentIntensity=.78,h.fog=new hi(n?10137530:12635613,.0055/a);let x=new es(n&&e?16764818:16774109,2.23);x.castShadow=!0,x.shadow.mapSize.set(1024,1024),Object.assign(x.shadow.camera,{near:.1,far:40,left:-2,right:2,top:2,bottom:-2}),x.shadow.normalBias=.001,x.shadow.bias=-12e-5,h.add(x,x.target,new j0(14543615,13013604,.66));let _=Sc(n,t,i.k,i),m=Sc(n,5767167,i.k,i);_.root.scale.setScalar(i.scale),m.root.scale.setScalar(i.scale),h.add(_.root,m.root);let d=new Et({color:8191999,transparent:!0,opacity:.23,depthWrite:!1});m.root.traverse(_e=>{_e.isMesh&&(_e.material=d,_e.castShadow=!1)}),m.root.visible=!1;let M=Vh(h),{curve:S,road:g,gates:T,width:E}=ru(n,e,a,s),R=n?Xh(h,T[0].p):null,w=n||r?null:kh(s,e,s?In:(_e,de)=>ds(_e/a,de/a,e));w&&su(h,w);let v=new ct;h.add(v);function y(_e,de,Ae=v){let Be=new et(_e,de);return Ae.add(Be),Be}let C=_e=>new Tt({color:_e}),D=C(16734230),k=C(16777215),q=C(2105637),F=new Et({color:16763969}),H={value:0},V={value:.2};if(!s&&!r){let _e={uniforms:{time:H,chop:V,color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
 varying vec3 v; varying vec4 proj; uniform mat4 textureMatrix;
 void main(){proj=textureMatrix*vec4(position,1.);v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}`,fragmentShader:`
 uniform float time; uniform float chop; uniform sampler2D tDiffuse; varying vec4 proj; varying vec3 v;
 float wave(vec2 q){
 return (.5+chop*1.35)*(sin(q.x*9.+q.y*16.+time*3.+sin(q.x*4.))+0.55*sin(q.x*28.-q.y*13.-time*4.+sin(q.y*13.))+0.23*sin(q.x*47.+q.y*65.+time*5.+sin(q.x*18.)))+chop*9.*(sin(q.x*2.1+q.y*1.1+time*3.2)+.56*sin(q.y*1.5-q.x*1.3-time*2.7));}
 void main(){
 vec3 e=normalize(cameraPosition-v);
 vec2 q=v.xz;float f=wave(q);
 vec3 n=normalize(vec3((wave(q+vec2(.01,0))-f)*.32,1.,(wave(q+vec2(0,.01))-f)*.32));
 vec3 r=reflect(-e,n);r.y=abs(r.y);
 vec2 uv=proj.xy/proj.w+n.xz*vec2(.085,.155);
 vec3 col=texture2D(tDiffuse,uv).rgb;
 float fres=pow(1.-max(dot(e,n),0.),3.);
 col=mix(vec3(.009,.086,.106),col,.26+.69*fres);
 col+=vec3(2.,1.8,1.2)*pow(max(0.,dot(r,normalize(vec3(.82,.34,.44)))),400.);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`},de=new _s(new Dt(184*a,184*a),{shader:_e,textureWidth:1024,textureHeight:640,multisample:0});de.material.uniforms.time=H,de.material.uniforms.chop=V,de.rotation.x=-Math.PI/2,de.position.set(n?0:160*a,n?0:-.12,0),h.add(de)}let W=[];if(r)n0.repeat.set(1,1),W=iu(h,e,{gates:T,road:g,width:E},Uo,n0),e===8&&(x.intensity=.65,h.environmentIntensity=.35),(e===5||e===6)&&(x.color.setHex(16768942),h.fog.density=.0045);else if(s)au(h,g,T,E,Uo);else{let _e=new ct;h.add(_e),_e.scale.set(a,1,a),ou(_e,n,e,c,l,Uo,n0);for(let de of l)de.x*=a,de.z*=a,de.len*=a,de.width*=a;if(n0.repeat.set(36*a,36*a),!n){let de=y(new Dt(166*a,206*a,320,396),new Tt({map:n0,color:11576939}),h);de.geometry.rotateX(-Math.PI/2);let Ae=(ge,Ne)=>Rt(e,ge,Ne,a);(ge=>{let Ne=ge.geometry.attributes.position;for(let ze=0;ze<Ne.count;ze++)Ne.setY(ze,Ne.getY(ze)+Ae(Ne.getX(ze),Ne.getZ(ze)));Ne.needsUpdate=!0,ge.geometry.computeVertexNormals()})(de);for(let ge of c.children){ge.updateMatrix();let Ne=ge.matrix.clone().invert();for(let ze of ge.children){let L=ze.geometry.attributes.position;for(let ne=0;ne<L.count;ne++){let ee=new bm().fromBufferAttribute(L,ne).applyMatrix4(ge.matrix);ee.y+=Ae(ee.x*a,ee.z*a),ee.applyMatrix4(Ne),L.setXYZ(ne,ee.x,ee.y,ee.z)}ze.geometry.computeVertexNormals()}}de.position.y=-.009,de.receiveShadow=!0;let oe=[],ce=[],Ce=[];for(let ge=0;ge<=360;ge++){let{p:Ne,r:ze}=g[ge%360];for(let L=0;L<=12;L++){let ne=L/6-1,ee=Ne.clone().addScaledVector(ze,ne*(E+.22+.045*Math.sin(ge*2)));oe.push(ee.x,Ae(ee.x,ee.z)+.004,ee.z),ce.push(ne*1.23,ge*S.getLength()/720)}if(ge)for(let L=0;L<12;L++){let ne=ge*13+L;Ce.push(ne-13,ne-12,ne,ne,ne-12,ne+1)}if(ge%2==0)for(let L of[-1,1]){let ne=g[(ge+2)%360],ee=Ne.clone().addScaledVector(ze,L*E),re=ne.p.clone().addScaledVector(ne.r,L*E),he=y(new bt(.092,.033,ee.distanceTo(re)+.012),ge%8<4?k:D);he.position.lerpVectors(ee,re,.5),he.lookAt(re)}}let Re=new gt;Re.setAttribute("position",new Qe(oe,3)),Re.setAttribute("uv",new Qe(ce,2)),Re.setIndex(Ce),Re.computeVertexNormals(),y(Re,new Tt({map:Uo,color:15121817,side:Ht}),h).receiveShadow=!0;for(let ge=0;ge<20;ge++)for(let Ne=0;Ne<2;Ne++){let ze=y(new bt(.351,.003,.2),(ge+Ne)%2?q:k);ze.position.copy(T[0].p).addScaledVector(T[0].r,(ge-9.5)*.35).addScaledVector(T[0].d,-Ne*.2),ze.rotation.y=T[0].a}}for(let[de,Ae]of T.entries())for(let Be of[-1,1]){let ce=function(Ce,Re,ge,Ne,ze){let L=y(new zt(Ce,Re,ge,16),ze);L.position.copy(oe),L.position.y=Ne},oe=Ae.p.clone().addScaledVector(Ae.r,E*Be);if(n)ce(.14,.22,.4,.15,D),ce(.164,.18,.09,.18,k),ce(.07,.14,.12,.41,D);else{ce(.019,.024,.92,.46,q),ce(.028,.028,.18,.19,k);let Ce=y(new bt(.014,.49,.19),de?D:q);Ce.position.copy(oe).addScaledVector(Ae.r,Be*.1),Ce.position.y=.69,Ce.rotation.y=Ae.a+Math.PI/2}}if(Pn(v),o)for(let de of v.children){let Ae=de.geometry.attributes.position;for(let Be=0;Be<Ae.count;Be++)Ae.setY(Be,Ae.getY(Be)+Rt(e,Ae.getX(Be),Ae.getZ(Be),a));de.geometry.computeVertexNormals()}}let se=new ct;h.add(se);for(let _e of[-1,1]){let de=y(new bt(.055,.25,.055),F,se);de.position.x=_e*.074,de.rotation.z=-_e*.72}se.scale.setScalar(s?.64:e===6?1.25:2.5);let fe=new Ji(new Ki(1,0),new Et({color:n?11924735:13280898,transparent:!0,opacity:n?.44:.24,depthWrite:!1}),120);fe.frustumCulled=!1,fe.count=0,h.add(fe);function pe(){let _e=new Set;h.traverse(de=>{de.isReflector&&de.dispose(),de.geometry?.dispose(),de.material?.map?.isCanvasTexture&&de.material.map.dispose(),de.material&&_e.add(de.material),de.shadow?.dispose(),de.isInstancedMesh&&de.dispose()}),_e.forEach(de=>de.dispose())}return{spec:i,avatar:M,pier:R,site:r,relief:o,objects:W,extent:a,indoor:s,stones:w,boat:n,layout:e,globe:f,decor:v,jumps:l,ramps:c,scene:h,car:_,ghost:m,sun:x,time:H,chop:V,gates:T,road:g,width:E,target:se,dust:fe,dispose:pe}}var at=new Set,ys=()=>Array.from(navigator.getGamepads?.()||[]).filter(Boolean),uu=n=>[...n.axes,...n.buttons.map(e=>e.value)],hu=(n,e)=>n<e.axes.length?"Axis "+(n+1):"Button "+(n-e.axes.length+1),du=n=>({dead:6,expo:20,trim:0,flip:!1,rev:!1,bindings:n.mapping==="standard"?[[0,0,1],[0,0,-1],[n.axes.length+7,0,1],[n.axes.length+6,0,1]]:[[0,0,1],[0,0,-1],[1,0,-1],[1,0,1]]}),Ms,Ft,Wn=-1,Ac,vs;function bs(n){Ms=n,Wn=-1,Ft=n&&(JSON.parse(localStorage.getItem("radio"+n.id))||du(n)),n&&localStorage.setItem("lastPad",n.id)}var cn=()=>ys().find(n=>n.index===Ms?.index&&n.id===Ms?.id);function Cc(){localStorage.setItem("radio"+Ms.id,JSON.stringify(Ft))}function Rc(n=!1){let e=a=>!n&&at.has(a),t=Number(e("KeyD")||at.has("ArrowRight"))-Number(e("KeyA")||at.has("ArrowLeft")),i=Number(e("KeyW")||at.has("ArrowUp"))-Number(e("KeyS")||at.has("ArrowDown")),r=at.has("Space"),s=cn();if(s){let u=function(p){let f=Ke((Math.abs(p)-Ft.dead*.01)/(1-Ft.dead*.01),0,1);return Math.sign(p)*f*(1-Ft.expo*.01*(1-f*f))},a=uu(s),[o,c,l,h]=Ft.bindings.map(([p,f,x])=>Ke(((a[p]??f)-f)/x,0,1));t=t||Ke(u(o-c)*(Ft.flip?-1:1)+Ft.trim*.01),i=i||u(l-h)*(Ft.rev?-1:1),r=r||!!(s.mapping==="standard"&&s.buttons[0]?.pressed)}return[t,i,r]}var Kt=n=>document.getElementById(n);function i0(){Wn=-1;let n=cn();Kt("radio").innerHTML='<label>Input device<select id="dev"><option value="-1">Keyboard</option></select></label><p id="details"></p><div id="mapping"></div><div id="wizard"></div>'+["Steering","Throttle"].map((t,i)=>'<div class="row between">'+t+'<output id="out'+i+'"></output></div><div class="meter"><i id="bar'+i+'"></i></div>').join("")+'<div id="controls"></div>';for(let t of ys())Kt("dev").add(new Option(t.id,t.index,!1,t.index===n?.index));if(Kt("dev").onchange=t=>{bs(ys().find(i=>i.index==t.target.value)),Ms||localStorage.setItem("lastPad","keyboard"),i0()},Kt("details").textContent=n?"Center the controls, then map each direction. Settings save for this device.":"W / S accelerate and brake or reverse. A / D steer. Space slides the truck. For a USB radio, use joystick mode and press a button to detect it.",!n)return;Kt("mapping").innerHTML="<small>Right \xB7 Left \xB7 Forward \xB7 Reverse</small><p>"+Ft.bindings.map(([t,i,r])=>hu(t,n)+(r<0?" \u2212":" +")).join("\u3000")+"</p>",Kt("controls").innerHTML=[["dead","Dead zone",0,35],["expo","Center softness",0,95],["trim","Steering trim",-25,25]].map(([t,i,r,s])=>"<label>"+i+'<input type=range id="'+t+'" min="'+r+'" max="'+s+'" value="'+Ft[t]+'"><output>'+Ft[t]+"%</output></label>").join("")+'<div class=row><label>Invert steering <input type=checkbox id=flip></label><label>Invert throttle <input type=checkbox id=rev></label></div><button id="resetPad">Restore defaults</button>';for(let t of["dead","expo","trim","flip","rev"]){let i=Kt(t);i.type==="checkbox"&&(i.checked=Ft[t]),i.oninput=()=>{Ft[t]=i.type==="checkbox"?i.checked:+i.value,i.nextElementSibling&&(i.nextElementSibling.textContent=i.value+"%"),Cc()}}Kt("resetPad").onclick=()=>{Ft=du(n),Cc(),i0()};function e(){Kt("wizard").innerHTML='<div class=row><button id="capture">'+["Map channels","Record neutral","Hold full right","Hold full left","Hold full forward","Hold brake / reverse","Save mapping"][Wn+1]+"</button>"+(Wn>=0?"<button id=cancel>Cancel</button>":"")+'</div><p id="info"></p>',Kt("cancel")&&(Kt("cancel").onclick=i0),Kt("capture").onclick=()=>{let t=cn();if(!t)return;let i=uu(t);if(Wn===0&&(Ac=i,vs=[]),Wn>0&&Wn<5){let r=i.map((a,o)=>a-Ac[o]),s=r.reduce((a,o,c)=>Math.abs(o)>Math.abs(r[a])?c:a,0);if(Math.abs(r[s])<.18||vs.some(([a,o,c])=>a===s&&c*r[s]>0)){Kt("info").textContent="Move a different control to its limit and click again.";return}vs.push([s,Ac[s],r[s]])}if(Wn===5){Ft.bindings=vs,Ft.flip=Ft.rev=!1,Ft.trim=0,Cc(),i0();return}Wn++,e(),Wn>0&&(Kt("info").textContent=Wn===5?vs.map(([r])=>hu(r,t)).join(" / "):"Hold the indicated control and click the button above.")}}e()}function fu(n){for(let e=0;e<2;e++){let t=n[e]*50;Kt("bar"+e).style.cssText="left:"+Math.min(50,50+t)+"%;width:"+Math.abs(t)+"%",Kt("out"+e).textContent=Math.round(2*t)+"%"}}var qn,Je=n=>document.getElementById(n),rn=Je("ui"),Ic=Je("hud"),Qn=O,Pc=()=>({power:100,lock:82,grip:100,brake:88,color:"#ff5117"}),z={boat:0,layout:0,real:[!1,!1,!1],immediate:!1,fixedStand:!1,timed:0,kind:0,hull:0,size:1,pack:1,zoom:[1,1,1,1],setups:{},tracking:72,cam:4,res:100,volume:24,fov:59,rival:1,tunes:[Pc(),{...Pc(),color:"#00bcea"}],...JSON.parse(localStorage.getItem("slipSettings")||"{}")},nn,Bi=()=>at.has("ShiftLeft")||at.has("ShiftRight"),Es=()=>z.cam===4||z.cam===5;z.driverMode||(z.driverMode=!0,z.cam=4);for(;z.zoom.length<6;)z.zoom.push(1);var Dn=-1,Dc=new URLSearchParams(location.search).get("course");["brophy","chapel","ridge","garage"].includes(Dc)&&(z.layout=5+["brophy","chapel","ridge","garage"].indexOf(Dc),z.kind=z.boat=z.timed=0,z.cam=4,z.real[0]=!0);z.kind=z.boat?3:Math.min(2,z.kind);var Fi=()=>!z.boat&&z.real[z.kind],ur=()=>Po[z.hull],zc=()=>z.boat&&ur().length,ko=()=>z.boat?ur().name:Fi()?fs[z.kind].name:_c[z.kind],kc=()=>Fi()?fs[z.kind].name:zc()?ur().id:[z.kind,z.size,z.pack].join("-"),yn=()=>{let n=us(z.kind,z.size,z.pack);return z.boat?Do(n,z.hull):Io(n,Fi())},c0=!1;var As=!1,Lc=[0,0];function Sm(){if(ue.indoor||ue.site)return;let n=z.boat,e=z.kind,t=!Y.crash&&!Y.beach;(e===0&&z.pack===0?Y.v>=7.23&&Math.abs(Y.side)<.6:e===0?Y.stunt>.2:e===1?Y.v>=7.23&&Math.abs(Y.side)<.6:e===2?Y.x>18*ue.extent&&Math.abs(Y.z)<3*ue.extent:Y.hang>.125)&&t&&(c0=!0),c0&&t&&!Y.air&&Math.abs(Y.pitch)<.11&&Math.abs(Y.roll)<.12&&Math.abs(Y.v)<.3&&Math.abs(Y.side)<.2&&!As&&(As=!0,dr("Drill complete\u3000 \u2022\u3000 "+Y.t.toFixed(2)+" s"))}var un=new Qn(0,2.1,15),Wt=()=>localStorage.setItem("slipSettings",JSON.stringify(z)),Xn=()=>z.setups[kc()]??={...Pc(),auto:!!(z.boat&&ur().auto),color:Fi()?fs[z.kind].color:zc()?ur().color:["#ff5117","#b5e522","#d7a45e","#00bcea"][z.kind]},Vc=()=>"pb5-"+kc()+"-"+z.layout,_u=0,ws=null;rn.addEventListener("pointerdown",n=>{dn==="Garage"&&n.target===rn&&(ws=n.clientX,rn.setPointerCapture(n.pointerId))});rn.addEventListener("pointermove",n=>{ws!==null&&(_u+=(n.clientX-ws)*.009,ws=n.clientX)});rn.addEventListener("lostpointercapture",()=>ws=null);var ue,Y,dn="Drive",nt=!1,h0=!1,bn,Vo=!1,s0=0,Bo=0,jt=!0,Ni=[],Mn,hr,Ts,Uc,Nc,pu,Fc=["Alpine Park","Amber Cove","Red Quarry","North Reach","Crawl Hall 02",...Object.values(jn).map(n=>n.name)],Oi=["Chase","Driver stand","Onboard","Overhead","Third person","First person"],Gc=()=>Fc[z.layout],a0=n=>n==null?"\u2014":String(Math.floor(n/60)).padStart(2,"0")+":"+(n%60).toFixed(3).padStart(6,"0");function l0(){return z.layout>=2?z.rival===1&&bn?.trace.length?bn:null:z.rival===0?null:z.rival===1&&bn?.trace.length?bn:ms[z.boat*2+z.layout]}function o0(){ue?.dispose(),ue=cu(z.boat,z.layout,Xn().color,yn()),bn=JSON.parse(localStorage.getItem(Vc())||"null"),Ln(!1)}function Ln(n=!0){Yh(),c0=!1,As=!1,Y=or(ue),un.set(0,2.1,15*ue.extent),ue.indoor&&un.set(0,2.2,6.45),ue.site&&(un.set(...ue.site.stand),un.y+=Rt(z.layout,un.x,un.z)),!ue.site&&!ue.indoor&&!z.timed&&z.kind===2&&(Y.x=-22*ue.extent,Y.z=0,Y.yaw=-Math.PI/2,un.set(-17*ue.extent,1.8,4)),nn=Ro(ue,Y,z.timed),Ni=[],ue.dust.count=0,Vo=!1,h0=n,Bo=0,n&&Ho()}function dr(n){clearTimeout(pu),Je("msg").textContent=n,Je("msg").hidden=!1,pu=setTimeout(()=>Je("msg").hidden=!0,2700)}function Tm(){if(Mn){Mn.resume();return}Mn=new AudioContext,hr=Mn.createGain(),hr.gain.value=0,hr.connect(Mn.destination),Ts=Mn.createOscillator(),Ts.type="triangle",Ts.connect(hr),Ts.start();let n=Mn.createBuffer(1,Mn.sampleRate,Mn.sampleRate),e=n.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;let t=Mn.createBufferSource();t.buffer=n,t.loop=!0,Uc=Mn.createBiquadFilter(),Nc=Mn.createGain(),t.connect(Uc).connect(Nc).connect(hr),t.start()}var Oo=!1,mu=[];function Ho(){Dn=-1,Je("speed").textContent="0",Oo=!!cn()&&Math.abs(Rc()[1])>.1,Tm(),nt=h0=!0,rn.hidden=!0,Ic.hidden=!1,jt=!0,dn="",at.clear(),Bc=performance.now(),Je("course").textContent=Gc()}function d0(){nt&&(nt=!1,at.clear(),It("Paused"))}Je("pause").onclick=d0;var Gt=(n,e,t=!1,i="")=>'<button id="'+n+'" class="'+i+(t?" active":"")+'">'+e+"</button>",zo=n=>"<small class=tag>"+n+"</small>",Vt=(n,e)=>{Je(n)&&(Je(n).onclick=e)},r0=(n,e)=>"<div class=options>"+e.map((t,i)=>Gt(n+i,t,z[n]===i)).join("")+"</div>",hn=(n,e,t,i,r,s="%")=>"<label>"+t+'<input type=range id="'+e+'" min="'+i+'" max="'+r+'" value="'+n[e]+'"><output>'+n[e]+s+"</output></label>";function wm(){return'<div class="fleet"><select aria-label="Boat model" id="hull">'+Po.map((n,e)=>'<option value="'+e+'" '+(e===z.hull?"selected":"")+">"+n.brand+" "+n.name+(n.length?" \xB7 "+Math.round(n.length)+" mm":" \xB7 Custom")+"</option>").join("")+"</select>"+vu()+"</div>"}function vu(){return'<label class="assist"><input type="checkbox" id="assist" '+(Xn().auto?"checked":"")+"> Self-righting</label>"}function u0(n){let e=yc[z.layout];if(!e)return;Dn=(n+e.length)%e.length,dn="Explore",rn.classList.add("scouting"),jt=!0;let t=ue.road.map(i=>Rt(z.layout,i.p.x,i.p.z));rn.innerHTML="<header><div class=logo>Slipstream <em>RC</em></div>"+Gt("returnMap","Setup\u3000Esc")+'</header><footer class="panorama"><div>'+zo(Gc()+"\u3000 /\u3000 "+(Dn+1)+" of "+e.length)+"<h2>"+e[Dn][0]+"</h2><p>"+Math.round(ue.road.reduce((i,r,s)=>i+r.p.distanceTo(ue.road[(s+1)%360].p),0))+" m lap\u3000 \xB7\u3000 "+ue.gates.length+" gates\u3000 \xB7\u3000 "+(Math.max(...t)-Math.min(...t)).toFixed(1)+' m elevation range</p></div><div class="row">'+Gt("previous","\u2190")+Gt("next","\u2192")+Gt("runTour","Drive "+ko()+"\u3000\u2192",!1,"cta")+"</div></footer>",Vt("previous",()=>u0(Dn-1)),Vt("next",()=>u0(Dn+1)),Vt("returnMap",()=>It()),Vt("runTour",()=>Ln())}function It(n="Drive"){Dn=-1,rn.classList.remove("scouting"),n==="Explore"&&(n="Drive"),Je("hudKeys").textContent=cn()?.mapping==="standard"?"X\u3000Restart\u3000\u3000 Y\u3000Camera\u3000\u3000 Menu\u3000Pause":"R\u3000Restart\u3000\u3000 C\u3000Camera\u3000\u3000 Esc\u3000Menu",dn=n,rn.hidden=!1,Ic.hidden=!0,nt=!1,jt=!0,at.clear();let e=z.boat,t=Xn(),i=n==="Drive",r="",s=[h0?"Paused":"Drive","Garage","Radio","Settings"];e?(t.trim??=50,t.chop??=20,t.ballast??=0):(t.balance??=Math.round(yn().front*1e3)/10,t.ballast??=0,t.damping??=100),i?r="<div id=home><div>"+zo(e?ur().brand+" \u2022 "+{cat:"Catamaran",vee:"Deep V",sport:"Sport V"}[yn().shape]+"\u3000/\u3000"+Math.round(yn().length)+" \xD7 "+(yn().estimated?"\u2248":"")+Math.round(yn().beam)+" mm":Fi()?yn().brand+"\u3000 /\u3000 "+yn().label:["4WD \u2022 Trophy truck","4WD \u2022 Low buggy","4WD \u2022 Rock crawler","Marine \u2022 Deep V"][z.kind]+"\u3000 /\u3000 "+(e?[47,75,99][z.size]+" cm":gc[z.size])+"\u3000 /\u3000 "+yn().mass.toFixed(2)+" kg")+"<h1>"+ko()+" <em>"+yn().cells+"S</em></h1>"+r0("kind",["Truck","Buggy","Crawler","Boat"])+(e?wm():'<div class="buildrow">'+Gt("custom",_c[z.kind]+" \xB7 Custom",!Fi())+Gt("reference",["Brophy \xB7 MT14R","Losi \xB7 Mini-B","Axial \xB7 SCX24"][z.kind],Fi())+"</div>")+(zc()||Fi()?"":"<div class=buildrow>"+r0("size",e?["47 cm","75 cm","99 cm"]:gc)+r0("pack",xc.map(a=>a+"S"))+"</div>")+'</div><label class="venue"><small>Course</small><select id="venue" aria-label="Course">'+Fc.slice(0,e?4:Fc.length).map((a,o)=>'<option value="'+o+'" '+(z.layout===o?"selected":"")+">"+a+"\u3000 \xB7\u3000"+(jn[o]?jn[o].label:o===4?"Indoor precision":(e?"Lake":"Land")+"\u3000"+[24,28,36,40][o]+" gates")+"</option>").join("")+'</select></label><div class="row">'+r0("timed",["Free drive","Time trial"])+(ue.site?Gt("tour","Explore \u2197"):"")+"</div><div class=row>"+Gt("go",(e?"Launch":"Drive")+"\u3000 \u2192",!1,"cta")+(location.hostname==="elmagoct.github.io"?'<a class=download href="https://github.com/ElMagoCT/slipstream-rc/releases/latest/download/Slipstream-RC-Windows.zip">\u2193\u3000Windows ZIP</a>':"")+"</div></div>":(n==="Garage"&&(r=zo(ko()+"\u3000 "+yn().cells+"S")+"<div class='row between'><h2>Setup</h2><button id='measure'>Compare runs \u2192</button></div><p>Drag the vehicle to rotate. Each setup saves automatically.</p><div class=row>"+["#ff5117","#00bcea","#f6efdc","#99ef26","#9265ff","#252d38"].map((a,o)=>'<button aria-label="Paint '+a+'" data-paint="'+a+'" style="background:'+a+";height:36px;border:3px solid "+(a===t.color?"white":"transparent")+'"></button>').join("")+"</div><hr>"+(e?vu()+"<p>Release throttle after capsizing to let the assist roll you upright. Press T in Free drive to practice.</p>":"")+hn(t,"power","Motor power",30,135)+hn(t,"lock",e?"Rudder travel":"Steering lock",30,125)+hn(t,"grip",e?"Hull tracking":"Tire grip",45,150)+hn(t,"brake","Braking force",30,125)+(e?hn(t,"trim","Bow trim",0,100)+hn(t,"chop","Water chop",0,100)+hn(t,"ballast","Payload",0,40):hn(t,"balance","Front weight",33,62)+hn(t,"ballast","Added weight",0,40)+hn(t,"damping","Shock damping",50,155))+Gt("stock","Reset setup")),n==="Radio"&&(r="<h2>Radio setup</h2><div id=radio></div>"),n==="Settings"&&(r='<h2>Settings</h2><label>Car reverse<select id="esc"><option value="0">Brake, release, press again</option><option value="1">Immediate reverse</option></select></label><label>Fixed zoom in driver views<input type="checkbox" id="fixed"></label><p>Default camera</p>'+r0("cam",Oi)+"<p>Shift + WASD moves the driver. O switches between shoulder and eye level. Q gives finer car control.</p>"+hn(z,"fov","Field of view",40,95,"\xB0")+hn(z,"tracking","Chase response",20,100)+hn(z,"res","Render scale",50,130)+hn(z,"volume","Motor & surface",0,100)+"<p>Time trial ghost</p>"+r0("rival",["Off","Best lap","Pace driver"])+"<p>Best lap uses the pace driver until you set a time.</p><hr>"+Gt("full","Toggle fullscreen")),(n==="Paused"||n==="Finish")&&(r=zo(Gc()+"\u3000 /\u3000 "+(z.timed?"Time trial":"Free drive"))+"<h1>"+(Y.finish?Vo?"New best":"Finish":"Paused")+"</h1><p>Time\u3000"+a0(Y.t)+"\u3000\u3000 Best\u3000"+a0(bn?.t)+"</p>"+(Y.finish?z.layout>=2?"<p>"+(ue.indoor?"Gate penalties\u3000 +"+Y.penalty+" s":"Course complete")+"</p>":"<p>Pace driver\u3000 "+a0(ms[z.boat*2+z.layout].t)+"\u3000 "+(Y.t<ms[z.boat*2+z.layout].t?"Beaten by ":"Behind by ")+Math.abs(Y.t-ms[z.boat*2+z.layout].t).toFixed(3)+" s</p>":Gt("resume","Resume\u3000 \u2192",!1,"cta"))+"<p></p><div class=row>"+Gt("go",Y.finish?"Run again":"Restart")+Gt("exit","Course select")+(ln.length>2?Gt("review","Replay"):"")+"</div>"),r="<section class=panel>"+r+"</section>"),rn.innerHTML="<header><div class=logo>Slipstream <em>RC</em></div><nav>"+s.map(a=>Gt(a,a,n===a)).join("")+"</nav>"+Gt("device",cn()?"\u25CF\u3000Radio online":"\u2328\u3000Keyboard")+"</header>"+r+"<footer><span>"+(i?z.timed?"Best\u3000 "+a0(bn?.t)+(l0()?"\u3000\u3000 "+(l0()===bn?"Personal ghost":"Pace\u3000 "+a0(l0().t)):""):e?"Launch ramps\u3000 /\u3000 Open lake":ue.site?ue.site.label+"\u3000 /\u3000 "+ue.gates.length+" gates":ue.indoor?"33 gates\u3000 /\u3000 +2 s per contact":z.kind===2?"Crawl trail\u3000 /\u3000 "+Math.round(42*ue.extent)+" m":"Jumps\u3000 /\u3000 Open park":"Esc\u3000 Back")+"</span><span>"+(i?cn()?.mapping==="standard"?"RT / LT\u3000 Drive\u3000\u3000 Y\u3000 Camera\u3000\u3000 X\u3000 Restart\u3000\u3000 Menu\u3000 Pause":"WASD\u3000Drive\u3000 \u2022\u3000 Shift + WASD\u3000Walk\u3000 \u2022\u3000 C\u3000View":Gt("back",h0&&!Y.finish?"Resume\u3000 \u2192":"Back\u3000 \u2192"))+"</span></footer>",s.forEach(a=>Vt(a,()=>It(a))),Vt("tour",()=>u0(0)),Vt("device",()=>It("Radio")),Vt("back",yu),Vt("resume",Ho),Vt("review",()=>{let a=z.cam;rn.hidden=!0,Ic.hidden=!0,Ni=[],jt=!0,at.clear(),qn=Jh(()=>{z.cam=a,qn=null,It(Y.finish?"Finish":"Paused")},()=>{z.cam=(z.cam+1)%Oi.length,jt=!0})}),Vt("exit",()=>{Ln(!1),It()}),Je("venue")&&(Je("venue").onchange=a=>{z.layout=+a.target.value,Wt(),o0(),It()});for(let a of["custom","reference"])Vt(a,()=>{z.real[z.kind]=a==="reference",Wt(),o0(),It()});Je("esc")&&(Je("esc").value=String(+z.immediate),Je("esc").onchange=a=>{z.immediate=a.target.value==="1",Y.gear="N",Y.pull=!1,Y.reverseWindow=0,Wt()},Je("fixed").checked=z.fixedStand,Je("fixed").onchange=a=>{z.fixedStand=a.target.checked,Wt()}),Je("hull")&&(Je("hull").onchange=a=>{z.hull=+a.target.value,Wt(),o0(),It(n)}),Je("assist")&&(Je("assist").onchange=a=>{Xn().auto=a.target.checked,Wt()}),Vt("go",()=>Ln());for(let a of["kind","pack","size","layout","timed","cam","rival"])for(let o=0;o<(a==="cam"?Oi.length:4);o++)Vt(a+o,()=>{z[a]=o,Wt(),["kind","size","pack","layout","timed"].includes(a)&&(z.boat=+(z.kind===3),z.boat&&z.layout>=4&&(z.layout=0),a==="kind"&&z.kind===2&&(z.timed=0),Wt(),a==="pack"||a==="size"||a==="timed"?(ue.spec=yn(),ue.car.root.scale.setScalar(ue.spec.scale),ue.ghost.root.scale.setScalar(ue.spec.scale),ue.car.paint.color.set(Xn().color),bn=JSON.parse(localStorage.getItem(Vc())||"null"),Ln(!1)):o0()),It(n)});for(let a of rn.querySelectorAll("[data-paint]"))a.onclick=()=>{t.color=a.dataset.paint,Wt(),ue.car.paint.color.set(t.color),It(n)};Vt("stock",()=>{delete z.setups[kc()],e&&(Xn().color=ur().color||"#00bcea"),ue.car.paint.color.set(Xn().color),Wt(),It(n)});for(let a of rn.querySelectorAll("input[type=range]"))a.oninput=()=>{(a.id in t?t:z)[a.id]=+a.value,a.nextElementSibling.textContent=a.value+(a.id==="fov"?"\xB0":"%"),Wt(),a.id==="res"&&onresize()};Vt("full",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>dr("Use F11 for fullscreen"))),Vt("measure",()=>{let a=rn.querySelector(".panel");a.innerHTML=eu(yn(),Xn()),a.scrollTop=0,Vt("editSetup",()=>It("Garage"))}),n==="Radio"&&i0()}function yu(){h0&&!Y.finish?Ho():h0?It("Finish"):It()}onresize=()=>lu(z.res/100);function Go(n){z.zoom[z.cam]=n?Ke(z.zoom[z.cam]*n,.28,4):1,Wt()}window.addEventListener("wheel",n=>{nt&&(n.preventDefault(),Go(Math.exp(-Ke(n.deltaY,-180,180)*.0016)))},{passive:!1});function Mu(){As||(c0=!1),z.timed?Ln():(jh(Y,ue),jt=!0)}function bu(){if(!z.boat){if(Math.abs(Y.v)>1.5){dr("Slow below 5 km/h to shift");return}Y.low=!Y.low,dr(Y.low?"Crawl range":"Drive range")}}function Em(){nn=Ro(ue,Y,z.timed,!0),un.set(Y.x+Math.cos(Y.yaw)*4,Y.height+1.7,Y.z-Math.sin(Y.yaw)*4),un.copy(nn.feet),un.y+=1.66,z.cam=1,jt=!0,Wt()}onkeydown=n=>{if(qn){qn.key(n);return}if(Dn>=0){n.code==="ArrowLeft"&&u0(Dn-1),n.code==="ArrowRight"&&u0(Dn+1),n.code==="Escape"&&It();return}if(!n.repeat){if(n.code==="Escape"){nt?d0():yu();return}if(n.code==="Enter"&&dn==="Drive"&&document.activeElement===document.body&&Ln(),!(!nt&&dn!=="Radio")&&(at.add(n.code),nt&&Bi()&&!Es()&&z.cam!==1&&(z.cam=4,jt=!0),nt&&!z.boat&&(n.code==="ArrowDown"||!Bi()&&n.code==="KeyS")&&ps(Y,-1,z.immediate,0),nt)){if(n.preventDefault(),n.code==="KeyT"&&z.boat&&!z.timed&&!Y.crash&&!Y.beach&&!Y.air&&(Y.started=!0,Y.roll=1.5,Y.tip="roll",Y.sign=1,Y.crash="Capsized",Y.rescue=0),n.code==="KeyL"&&bu(),n.code==="KeyP"&&!ue.site&&!z.boat&&!z.timed&&!ue.indoor&&(Ln(),Y.low=!0,Y.x=-22*ue.extent,Y.z=0,Y.yaw=-Math.PI/2,un.set(-17*ue.extent,1.8,4),nn=Ro(ue,Y,!1)),n.code==="KeyF"&&Mu(),n.code==="KeyO"&&(z.cam=z.cam===4?5:4,jt=!0,Wt()),n.code==="KeyV"&&Em(),n.code==="Digit0"&&Go(0),n.code==="KeyG"&&!z.timed&&(z.layout===5||z.layout===6)){z.layout=z.layout===5?6:5,Wt(),o0(),Ln();return}n.code==="KeyR"&&Ln(),n.code==="KeyC"&&(z.cam=(z.cam+1)%Oi.length,Wt(),jt=!0)}}};onkeyup=n=>{if(at.delete(n.code),n.code.startsWith("Shift")&&!Bi())for(let e of["KeyW","KeyA","KeyS","KeyD"])at.delete(e);nt&&!z.boat&&(n.code==="ArrowDown"||!Bi()&&n.code==="KeyS")&&!at.has("KeyS")&&!at.has("ArrowDown")&&!cn()&&ps(Y,0,z.immediate,0)};window.addEventListener("blur",()=>{at.clear(),d0()});window.addEventListener("gamepadconnected",n=>{!cn()&&localStorage.lastPad!=="keyboard"&&(!localStorage.lastPad||localStorage.lastPad===n.gamepad.id)&&(nt&&d0(),bs(n.gamepad)),!nt&&!qn&&It(dn),dr("Controller detected \u2022 Check Radio setup")});window.addEventListener("gamepaddisconnected",()=>{cn()||(bs(),d0(),dr("Controller disconnected \u2022 Keyboard active")),!nt&&!qn&&It(dn)});function Am(){if(nt=!1,Y.t+=Y.penalty,Vo=!bn||Y.t<bn.t,Vo){bn={t:Y.t,trace:Y.t<900?Y.trace:[],splits:Y.splits};try{localStorage.setItem(Vc(),JSON.stringify(bn))}catch{dr("Storage full \u2022 Best saved for this session")}}It("Finish")}function Cm(){let n=l0(),e=ue.gates[Y.next%ue.gates.length],t=e.p.x-Y.x,i=e.p.z-Y.z,r=Math.atan2(t,-i)+Y.yaw;Je("timer").textContent=a0(Y.t+Y.penalty),Je("speed").textContent=Math.round(Math.hypot(Y.v,Y.side)*3.6),Je("cam").textContent=Oi[z.cam],Je("progress").innerHTML=z.timed||ue.indoor?"<small>Gate\u3000"+Y.next+" / "+ue.gates.length+"</small><strong>"+Math.round(Math.hypot(t,i))+" m</strong>":"<small>Practice</small>"+(As?"Complete \u2713":c0?"Stop upright":["Hold a wheelie for 0.2 s","Reach 26 km/h in a straight line","Cross the rock trail","Jump a launch ramp"][z.kind]),Je("hint").hidden=!!(Y.started&&!z.timed&&!ue.indoor),Je("hint").innerHTML=Y.started?'<span style="display:inline-block;color:#ffb34c;transform:rotate('+r+'rad)">\u25B2</span>\u3000'+(Y.next===ue.gates.length?"Finish":"Gate "+Y.next)+(n&&Y.next>1?"\u3000 "+(Y.splits[Y.next-2]-n.splits[Y.next-2]>=0?"+":"")+(Y.splits[Y.next-2]-n.splits[Y.next-2]).toFixed(2)+" s":""):cn()?"Apply throttle to start":"Accelerate to start\u3000 \u2022\u3000 W or \u2191",!ue.indoor&&!z.timed&&z.kind===0&&z.pack===0&&!c0&&(Je("progress").innerHTML="<small>Practice</small>Reach 26 km/h in a straight line");let s=Y.crash?z.boat&&Xn().auto&&!Y.beach?Y.rescue?"Self-righting\u2026":"Release throttle to self-right":Y.crash+"\u3000 \u2022\u3000 F to "+(z.timed?"restart":"recover"):Y.beach?"Grounded\u3000 \u2022\u3000 Reverse or press F":Y.air?"Airborne\u3000 "+Y.hang.toFixed(2)+" s":Y.stunt?"Wheelie\u3000 "+Y.stunt.toFixed(2)+" s":null;if(Y.low&&!ue.indoor&&!z.timed&&(Je("progress").innerHTML="<small>Crawl</small>"+(Y.x>18*ue.extent&&Math.abs(Y.z)<3*ue.extent?"Trail complete":"Q\u3000Fine control")),ue.indoor&&(Je("progress").innerHTML="<small>Gate "+Y.next+" / "+ue.gates.length+"</small>"+(Y.laps?"Lap "+(Y.laps+1)+"\u3000":"")+"+"+Y.penalty+" s"),!z.boat&&!s&&Y.gear==="Brake"&&(s="Brake\u3000 \u2022\u3000 Release and press again to reverse"),!z.boat&&!s&&Y.slip>.28&&Y.low&&(s="Wheelspin\u3000 \u2022\u3000 Ease off the throttle"),ue.site){let c=Math.round(Math.tan(Y.grade)*100);Je("progress").innerHTML="<small>"+["Lawn","Pavers","Asphalt","Desert","Dirt"][Y.surface??(z.layout===8?2:z.layout===7?4:1)]+"\u3000"+(c>0?"+":"")+c+"%</small>"+(z.timed?"Gate "+Y.next+" / "+ue.gates.length+"\u3000"+Math.round(Math.hypot(t,i))+" m":z.layout===5||z.layout===6?"G\u3000Switch route":ue.site.label)}if(s&&(Je("hint").hidden=!1,Je("hint").textContent=s),Je("cam").textContent=Oi[z.cam]+"\u3000"+z.zoom[z.cam].toFixed(1)+"\xD7",Je("hudKeys").innerHTML="<small>"+ko()+" "+ue.spec.cells+"S\u3000 \u2022\u3000 Pitch "+Math.round(Y.pitch*57.296)+"\xB0\u3000 Roll "+Math.round(Y.roll*57.296)+"\xB0\u3000 "+(z.boat?"":"Slip "+Math.round(100*Y.slip)+"%\u3000 ")+"Peak "+Math.round(Y.peak*3.6)+' km/h</small><div style="margin-top:7px">'+(cn()?.mapping==="standard"?"Y\u3000Camera\u3000 D-pad\u3000Zoom\u3000 B\u3000Recover":z.boat?"C\u3000Camera\u3000 Scroll\u3000Zoom\u3000 V\u3000Stand\u3000 F\u3000Recover\u3000 R\u3000Reset":"L\u3000Gear\u3000 Q\u3000Fine\u3000 "+(ue.indoor||z.timed||ue.site?"":"P\u3000Trail\u3000 ")+"C\u3000View\u3000 F\u3000Recover\u3000 R\u3000Reset")+"</div>",Es()||Bi()){let c=Math.hypot(nn.feet.x-Y.x,nn.feet.z-Y.z);Je("cam").textContent=Oi[z.cam]+"\u3000"+c.toFixed(1)+" m",Je("hudKeys").lastElementChild.textContent=Bi()?"Walking\u3000 \u2022\u3000 WASD move\u3000 \u2022\u3000 Arrows drive\u3000 \u2022\u3000 Release Shift to drive":"Shift + WASD\u3000Walk\u3000 O\u3000Eyes / shoulder\u3000 C\u3000View\u3000 F\u3000Recover",Bi()&&!Y.started&&(Je("hint").hidden=!1,Je("hint").textContent="Walking\u3000 \u2022\u3000 "+(z.boat?"Stay on the dock":"Release Shift to drive"))}Je("channels").textContent=(z.boat?"":(Y.low?"LOW ":"")+(Y.gear||"N")+"\u3000")+"THR "+Math.round(Lc[1]*100)+"%\u3000 STR "+Math.round(Lc[0]*100)+"%";let a=Je("map").getContext("2d");a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,480,320);let o=Math.min(ue.indoor?17:3.55/ue.extent,217/(Math.abs(Y.x)+1),143/(Math.abs(Y.z)+1));if(a.translate(240,160),ue.site){let[c,l,h,u]=ue.site.bounds;o=Math.min(437/(l-c),289/(u-h)),a.translate(-o*(c+l)/2,-o*(h+u)/2)}if(a.scale(o,o),!z.timed&&!ue.indoor&&!ue.site){z.boat?(a.beginPath(),a.ellipse(0,0,80*ue.extent,73*ue.extent,0,0,7),a.fillStyle="#35768688",a.fill()):(a.fillStyle="#b18a56",a.fillRect(-21*ue.extent,-3*ue.extent,42*ue.extent,6*ue.extent)),a.fillStyle="#ffa73d";for(let c of ue.jumps)a.fillRect(c.x-1.7,c.z-1.7,3.4,3.4)}if(ue.site)if(z.layout===5||z.layout===6){a.fillStyle="#426b4a",a.fillRect(-70,-51,57,100),a.fillRect(2,-24,18,48),a.fillStyle="#aa9374",a.fillRect(-70,.7,90,2.6),a.fillRect(-2,-24,4,48),a.fillStyle="#97553c";for(let c of[-35,35])a.fillRect(0,c-10,20,20);a.fillStyle="#56a9c5",a.beginPath(),a.arc(11.5,2,2.25,0,7),a.fill()}else z.layout===8&&(a.fillStyle="#475663",a.fillRect(-39,-23,78,46),a.fillStyle="#9e7947",a.fillRect(-5,-23,22,46));a.beginPath();for(let{p:c}of ue.road)a.lineTo(c.x,c.z);a.closePath(),a.lineWidth=ue.site?ue.width:ue.indoor?.42:2.7*ue.extent,a.strokeStyle=ue.site?"#ddd4bb":"#667784",a.stroke();for(let c of ue.gates)a.beginPath(),a.arc(c.p.x,c.p.z,(c===e&&(z.timed||ue.indoor)?6:2)/o,0,7),a.fillStyle=c===e&&(z.timed||ue.indoor)?"#ff7228":"#dee7ee",a.fill();a.translate(Y.x,Y.z),a.scale(9/o,9/o),a.rotate(-Y.yaw),a.beginPath(),a.moveTo(0,-1.6),a.lineTo(1,1),a.lineTo(0,.6),a.lineTo(-1,1),a.fillStyle="white",a.fill()}var Fo=new Qn,Ss=new Ct,Bc=performance.now(),gu=0;function xu(n,e){let{car:t,ghost:i,sun:r,time:s,target:a,dust:o,scene:c}=ue,l=z.boat,h=Math.abs(Y.v),u=Math.sin(Y.yaw),p=Math.cos(Y.yaw);ue.ramps.visible=!z.timed,ue.decor.visible=!l||!!z.timed;let f=ue.spec.scale,x=z.zoom[z.cam],_=new Qn(Y.x,Y.height+(l?.009*f*Math.sin(5*s0+Y.x):0),Y.z),m=new Qn(-u,0,-p),d=new Qn(p,0,-u);s.value=l&&nt?Y.t:s0,ue.chop.value=l?(Xn().chop??20)*.01:.2,l&&nt&&!Y.air&&!Y.beach&&(_.y+=ue.chop.value*.035*(Math.sin(2.1*Y.x+1.1*Y.z+Y.t*3.2)+.56*Math.sin(1.5*Y.z-1.3*Y.x-Y.t*2.7))),t.root.position.copy(_),t.root.rotation.set(Y.pitch,Y.yaw,Y.roll,"YXZ");let M=l?.027*(1-Math.cos(Y.roll)*Math.cos(Y.pitch)):Math.max(0,Math.abs(Math.sin(Y.pitch-Y.grade))*.197+Math.abs(Math.sin(Y.roll-Y.bank))*.15+.135*(1-Math.cos(Y.pitch)*Math.cos(Y.roll)));t.root.position.y+=M*f,t.body.position.y=t.body.userData.y+Y.compression;let S=0;for(let{pivot:D,wheel:k,f:q}of t.wheels)D.position.y=ue.spec.radius/f+(Y.air?-.016:Y.travel[S++]/f),D.rotation.y=q<0?-Y.steer*.44:0,k.rotation.x=Y.spin-(ue.spec.rwd&&q<0&&Y.extraSpin||0);r.position.copy(_).add(new Qn(6,9,4)),r.target.position.copy(_),a.visible=!!(nt&&(z.timed||ue.indoor)),a.position.copy(ue.gates[Y.next%ue.gates.length].p),a.position.y=(ue.indoor?In(a.position.x,a.position.z)+.45:(l?0:Rt(z.layout,a.position.x,a.position.z,ue.extent))+(z.layout===6?.62:1))+.04*Math.cos(s0*4),a.quaternion.copy(ft.quaternion);let g=Y.t*20,T=Math.floor(g),E=l0()?.trace[T],R=l0()?.trace[T+1];if(i.root.visible=!!(nt&&z.timed&&E&&R&&Y.t>.15&&Math.hypot(E[0]-Y.x,E[1]-Y.z)>.43),i.root.visible&&(i.root.position.set(tn(E[0],R[0],g-T),ue.relief?Rt(z.layout,E[0],E[1],ue.extent):tn(E[3]||0,R[3]||0,g-T),tn(E[1],R[1],g-T)),i.root.rotation.set(E[4]||0,tn(E[2],R[2],g-T),E[5]||0,"YXZ")),nt&&!qn&&(h>1||Y.slip>.35)&&!Y.air&&!Y.crash&&(!ue.indoor||Y.z<-3.5)&&(!ue.site||Y.surface===0||Y.surface>=3))for(let D of[-1,1]){let k=_.clone().addScaledVector(m,l?-.42*f:-ue.spec.wb*.5).addScaledVector(d,D*ue.spec.track*(l?.34:.5));Ni.push({p:k,v:d.clone().multiplyScalar(D*(l?.9:.24)*Math.random()).addScaledVector(m,-Math.random()*(h+Y.slip*6)*.23),life:0,size:.016+.033*Math.random()})}Ni=Ni.filter(D=>D.life<.55).slice(-120),o.count=Ni.length,Ni.forEach(({p:D,v:k,size:q},F)=>{let H=Ni[F],V=H.life;nt&&(H.life+=n),Ss.position.copy(D).addScaledVector(k,V),Ss.position.y=l?.022+Math.max(0,V*(1.2-4*V)):D.y+q+V*.37,Ss.scale.setScalar(q*(1-V/.55)*(l?1.2:2)),Ss.updateMatrix(),o.setMatrixAt(F,Ss.matrix)}),o.instanceMatrix.needsUpdate=!0;let w=_.clone(),v=_.clone(),y=z.fov;if(ue.avatar.root.visible=!1,ue.pier&&(ue.pier.visible=nt&&Es()),Dn>=0)y=qh(z.layout,Dn,w,v,s0);else if(nt)if(Es()){let D=qn&&Y.person?{...Y.person,feet:new Qn(...Y.person.feet)}:nn;y=Wh(D,ue.avatar,ue,Y,w,v,x,ft.aspect,z,e)}else if(z.cam===0){let D=(f*(l?2.7:2.25)+h*.045)/x;w.addScaledVector(m,-D),w.y+=f*.2+D*.44,v.addScaledVector(m,D*.35),v.y+=f*.12}else z.cam===1?(w.copy(un),v.y+=f*.13,y=Ke(114.59*Math.atan((l?1.68:1.25)*f*z.fov/59/w.distanceTo(_)/x),.35,106),z.fixedStand&&(y=Ke(z.fov/x,3,105))):z.cam===2?(w.addScaledVector(m,.065*f),w.y+=(l?.25:.39)*f+M*f,v.addScaledVector(m,3),v.y=w.y-.16,y=Ke(z.fov/x,16,115)):(w.y+=z.layout===8?Math.min(4.5,4/x):z.layout===6?Math.min(4,3.8/x):ue.indoor?Math.min(4.4,3.2/x):18/x,w.z+=.01);else{let D=new Qn(.76+.04*Math.sin(s0*.19),.31,.81).multiplyScalar(f*(l?1.24:1)*Math.max(1,1.64/ft.aspect));(z.layout===5||z.layout===6)&&dn!=="Garage"&&D.set(-1.16*f,.26*f,.28*f),dn==="Garage"&&D.applyAxisAngle(new Qn(0,1,0),_u),w.add(D),v.y+=f*(l?.068:.125),v.addScaledVector(new Qn(-D.z,0,D.x),.17*ft.aspect),y=36}let C=jt||z.cam!==0||!nt?1:1-Math.exp(-n*(3+z.tracking*.22));if(nt&&z.cam===0&&!jt&&ft.position.addScaledVector(m,Y.v*Math.min(.035,n)),nt&&!l&&(ue.site||ue.relief)&&z.cam===0){let D=(k,q)=>Rt(z.layout,k,q,ue.extent);w.y=Math.max(D(w.x,w.z)+.23,w.y+D(w.x,w.z)-D(Y.x,Y.z)),v.y+=D(v.x,v.z)-D(Y.x,Y.z)}if(ft.position.lerp(w,C),Fo.copy(v),nt&&ue.site&&(z.cam===0||z.cam===3)&&((z.layout===5||z.layout===6)&&Math.abs(_.x)<3&&Math.abs(_.z)<25&&z.cam===3&&(ft.position.y=Math.min(ft.position.y,3.5)),z.cam===0))for(let D of ue.objects){let k=ft.position.x-_.x,q=ft.position.z-_.z,F=D.r||Math.min(D.a,D.b),H=Ke(((D.x-_.x)*k+(D.z-_.z)*q)/(k*k+q*q+.001),0,1);if(H>.05&&Math.hypot(_.x+H*k-D.x,_.z+H*q-D.z)<F+.14){let V=Math.max(.18,H-(F+.16)/Math.max(.1,Math.hypot(k,q)));ft.position.x=_.x+k*V,ft.position.z=_.z+q*V,ft.position.y=Math.max(ft.position.y,_.y+.55),Fo.copy(_),Fo.y+=.09*f}}if(nt&&z.cam===0&&(ft.position.clone().sub(_).length()<.55*f&&ft.position.copy(w),ft.position.y=Math.max(ft.position.y,(!l&&(ue.site||ue.relief)?Rt(z.layout,ft.position.x,ft.position.z,ue.extent):_.y)+.18*f)),ue.globe.position.copy(ft.position),ft.lookAt(Fo),ft.fov=y,ft.updateProjectionMatrix(),jt=!1,cr.render(c,ft),hr){let D=Mn.currentTime;hr.gain.setTargetAtTime(nt&&!qn?z.volume*.002*Ke(h*.15+Math.abs(e[1])*.52,0,1):0,D,.044),Ts.frequency.setTargetAtTime(110+(h+Y.slip*4)*(l?36:55)+Math.abs(e[1])*80,D,.04),Uc.frequency.value=320+h*90,Nc.gain.value=l?3:1.8}}function Oc(n){let e=Math.max(0,Math.min(.5,(n-Bc)*.001));if(Bc=n,s0+=e,qn){let s=Y;Y=qn.update(e),nt=!0,jt=!0;try{xu(e,Y.input)}finally{Y=s,nt=!1}requestAnimationFrame(Oc);return}let t=nt&&Bi(),i=Rc(t);!z.boat&&nt&&at.has("KeyQ")&&((at.has("KeyW")||at.has("ArrowUp")||at.has("KeyS")||at.has("ArrowDown"))&&(i[1]*=.55),(at.has("KeyA")||at.has("KeyD")||at.has("ArrowLeft")||at.has("ArrowRight"))&&(i[0]*=.65)),Lc=i,dn==="Radio"&&fu(i);let r=cn();if(r?.mapping==="standard"){let s=r.buttons.map(o=>o.pressed),a=o=>s[o]&&!mu[o];a(9)?nt?d0():dn==="Paused"?Ho():(dn==="Drive"||dn==="Finish")&&Ln():nt&&a(3)?(z.cam=(z.cam+1)%Oi.length,Wt(),jt=!0):nt&&a(2)?Ln():nt&&a(1)&&Mu(),nt&&a(4)&&bu(),mu=s}if(nt){(at.has("Equal")||at.has("NumpadAdd")||r?.buttons[12]?.pressed)&&Go(Math.exp(e*1.45)),(at.has("Minus")||at.has("NumpadSubtract")||r?.buttons[13]?.pressed)&&Go(Math.exp(-e*1.45));let s=t?Number(at.has("KeyD"))-Number(at.has("KeyA")):0,a=t?Number(at.has("KeyW"))-Number(at.has("KeyS")):0;for(r?.mapping==="standard"&&r.buttons[5]?.pressed&&(!Es()&&z.cam!==1&&(z.cam=4),s=Math.abs(r.axes[2])>.13?r.axes[2]:0,a=Math.abs(r.axes[3])>.13?-r.axes[3]:0),Hh(nn,ue,Y,a,s,e,z.timed),nn.walking&&(un.copy(nn.feet),un.y+=1.66),Oo&&(Math.abs(i[1])<.1?Oo=!1:(i[1]=0,Je("hint").hidden=!1,Je("hint").textContent="Return throttle to neutral")),Bo+=e;Bo>=1/120;)if(Lo(Y,ue,z.boat,{...Xn(),immediate:z.immediate},i,1/120,z.timed),Y.person={feet:nn.feet.toArray(),phase:nn.phase,amount:nn.amount,right:nn.right,forward:nn.forward},Zh(Y,i),z.timed||Sm(),Bo-=1/120,Y.finish){Am();break}!Oo&&(n>=gu||jt)&&(Cm(),gu=n+32)}xu(e,i),requestAnimationFrame(Oc)}onresize();o0();bs(ys().find(n=>n.id===localStorage.lastPad));It();["brophy","chapel","ridge","garage"].includes(Dc)&&u0(0);requestAnimationFrame(Oc);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
