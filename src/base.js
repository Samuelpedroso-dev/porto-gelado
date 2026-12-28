import * as T from 'three';
export {T};
export const Q=new URLSearchParams(location.search), $=s=>document.querySelector(s);
export const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x, mix=(a,b,t)=>a+(b-a)*t, sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)), damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
export const h2=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
let _s=12345;export const rnd=()=>(_s=(_s*16807)%2147483647)/2147483647, seed=n=>{_s=n};
// ruído de gradiente
const PT=new Uint8Array(512),GX=new Float32Array(256),GZ=new Float32Array(256);{const p=[...Array(256).keys()];let s=99;for(let i=255;i>0;i--){s=(s*16807)%2147483647;const j=s%(i+1);[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<512;i++)PT[i]=p[i&255];for(let i=0;i<256;i++){const a=i/256*6.28318;GX[i]=Math.cos(a)*1.4;GZ[i]=Math.sin(a)*1.4}}
export function noise(x,z){const X=Math.floor(x),Z=Math.floor(z),fx=x-X,fz=z-Z,u=fx*fx*fx*(fx*(fx*6-15)+10),v=fz*fz*fz*(fz*(fz*6-15)+10),a=X&255,b=Z&255,A=PT[a]+b,B=PT[a+1]+b,g=(h,x,z)=>GX[h]*x+GZ[h]*z;return mix(mix(g(PT[A],fx,fz),g(PT[B],fx-1,fz),u),mix(g(PT[A+1],fx,fz-1),g(PT[B+1],fx-1,fz-1),u),v)}
export const fbm=(x,z,o=4)=>{let s=0,a=.5;for(;o--;){s+=noise(x,z)*a;x=x*2.03+17.1;z=z*2.03+9.7;a*=.5}return s};
export const C3=h=>new T.Color(h);
// construtor de malhas
export class B{constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.f=[];this.i=[];this.fa=[0,0]}
 get v(){return this.p.length/3}
 vert(x,y,z,nx,ny,nz,c,u=0,v=0){this.p.push(x,y,z);this.n.push(nx,ny,nz);this.c.push(c[0],c[1],c[2]);this.u.push(u,v);this.f.push(this.fa[0],this.fa[1])}
 quad(a,b,c,d,col,uv){const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],X=d[0]-a[0],Y=d[1]-a[1],Z=d[2]-a[2];let nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;const o=this.v;[a,b,c,d].forEach((q,i)=>this.vert(q[0],q[1],q[2],nx,ny,nz,col,uv?uv[i][0]:0,uv?uv[i][1]:0));this.i.push(o,o+1,o+2,o,o+2,o+3)}
 tri(a,b,c,col){const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],X=c[0]-a[0],Y=c[1]-a[1],Z=c[2]-a[2];let nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X;const l=Math.hypot(nx,ny,nz)||1,o=this.v;for(const q of[a,b,c])this.vert(q[0],q[1],q[2],nx/l,ny/l,nz/l,col);this.i.push(o,o+1,o+2)}
 // caixa orientada: centro da base, meia largura, altura, meia profundidade, giro
 box(x,y,z,w,h,d,r,col,o={}){const s=Math.sin(r||0),c=Math.cos(r||0),t=o.t??1,P=(a,b,k)=>{const q=k?t:1;return[x+(a*w*q)*c-(b*d*q)*s,y+(k?h:0),z+(a*w*q)*s+(b*d*q)*c]},v=o.v||0;
  const A=P(-1,-1,0),Bb=P(1,-1,0),Cc=P(1,1,0),D=P(-1,1,0),E=P(-1,-1,1),F=P(1,-1,1),G=P(1,1,1),H=P(-1,1,1),uv=l=>[[0,v],[l,v],[l,v+h],[0,v+h]],W=2*w,Dd=2*d;
  this.quad(Bb,A,E,F,col,uv(W));this.quad(Cc,Bb,F,G,col,uv(Dd));this.quad(D,Cc,G,H,col,uv(W));this.quad(A,D,H,E,col,uv(Dd));
  if(!o.notop){const f=this.fa;if(o.roof!==undefined)this.fa=[o.roof,f[1]];this.quad(F,E,H,G,o.top||col,[[0,0],[W,0],[W,Dd],[0,Dd]]);this.fa=f}if(o.bot)this.quad(A,Bb,Cc,D,col)}
 cyl(x,y,z,r0,r1,h,n,col,o={}){const b=this.v,sl=(r0-r1)/h;for(let i=0;i<=n;i++){const a=i/n*6.28318+(o.a||0),c=Math.cos(a),s=Math.sin(a);this.vert(x+c*r0,y,z+s*r0,c,sl,s,col,a*r0,0);this.vert(x+c*r1+(o.dx||0),y+h,z+s*r1+(o.dz||0),c,sl,s,col,a*r0,h)}for(let i=0;i<n;i++){const q=b+i*2;this.i.push(q,q+1,q+2,q+1,q+3,q+2)}if(o.cap){const q=this.v;this.vert(x+(o.dx||0),y+h,z+(o.dz||0),0,1,0,o.top||col);for(let i=0;i<=n;i++){const a=i/n*6.28318;this.vert(x+Math.cos(a)*r1+(o.dx||0),y+h,z+Math.sin(a)*r1+(o.dz||0),0,1,0,o.top||col)}for(let i=0;i<n;i++)this.i.push(q,q+i+2,q+i+1)}}
 bar(a,b,r,col){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d);if(l<1e-4)return;const u=d.map(v=>v/l),k=Math.abs(u[1])>.9?[1,0,0]:[0,1,0],s=[u[1]*k[2]-u[2]*k[1],u[2]*k[0]-u[0]*k[2],u[0]*k[1]-u[1]*k[0]],m=Math.hypot(...s);s.forEach((v,i)=>s[i]=v/m*r);const t=[u[1]*s[2]-u[2]*s[1],u[2]*s[0]-u[0]*s[2],u[0]*s[1]-u[1]*s[0]],P=(p,i,j)=>[p[0]+s[0]*i+t[0]*j,p[1]+s[1]*i+t[1]*j,p[2]+s[2]*i+t[2]*j];const q=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++){const e=q[i],f=q[(i+1)%4];this.quad(P(a,...e),P(a,...f),P(b,...f),P(b,...e),col)}}
 // bolha irregular para copas e pedras
 blob(x,y,z,rx,ry,rz,det,am,sd,c0,c1){const g=new T.IcosahedronGeometry(1,det),q=g.attributes.position,m=new Map(),V=[];for(let i=0;i<q.count;i++){const k=[q.getX(i),q.getY(i),q.getZ(i)].map(v=>v.toFixed(3)).join();if(!m.has(k)){const a=q.getX(i),b=q.getY(i),c=q.getZ(i),e=1+(h2(a*7+sd,b*13+c*5+sd)-.5)*am;m.set(k,[a*e,b*e,c*e])}V.push(m.get(k))}
  for(let i=0;i<V.length;i+=3){const o=this.v,a=V[i],b=V[i+1],c=V[i+2],ny=(a[1]+b[1]+c[1])/3,k=cl(ny*.5+.5+(h2(i,sd)-.5)*.28),col=[0,1,2].map(j=>mix(c0[j],c1[j],k));const f=[(a[0]+b[0]+c[0])/3,ny,(a[2]+b[2]+c[2])/3];for(const v of[a,b,c]){const nx=mix(v[0],f[0],.55)/rx,n_y=mix(v[1],f[1],.55)/ry,nz=mix(v[2],f[2],.55)/rz,l=Math.hypot(nx,n_y,nz)||1;this.vert(x+v[0]*rx,y+v[1]*ry,z+v[2]*rz,nx/l,n_y/l,nz/l,col)}this.i.push(o,o+1,o+2)}}
 geo(){const g=new T.BufferGeometry(),n=new Int8Array(this.v*4),c=new Uint8Array(this.v*4);for(let i=0;i<this.v;i++)for(let k=0;k<3;k++){n[i*4+k]=cl(this.n[i*3+k],-1,1)*127;c[i*4+k]=Math.sqrt(cl(this.c[i*3+k]))*255}
  g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.BufferAttribute(n,4,true));g.setAttribute('color',new T.BufferAttribute(c,4,true));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('aF',new T.Float32BufferAttribute(this.f,2));g.setIndex(this.v>65535?new T.Uint32BufferAttribute(this.i,1):new T.Uint16BufferAttribute(this.i,1));g.computeBoundingSphere();return g}}
export const rgb=h=>{const c=C3(h);return[c.r,c.g,c.b]};
