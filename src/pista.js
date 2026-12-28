// pista, piso e colisão do cais
import {cl,mix,sm,wrap} from './base.js';import {D} from './dados.js';
export const HW=D.hw,P=D.pista,NP=P.length,DS=3,LEN=NP*DS,AREA=D.area,DOCA=D.doca,DIQUE=D.dique;
export const TG=P.map((_,i)=>{const a=P[(i-1+NP)%NP],b=P[(i+1)%NP],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]});
const cru=P.map((_,i)=>{const a=TG[(i-3+NP)%NP],b=TG[(i+3)%NP];return Math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1])/(6*DS)});
export const CV=cru.map((_,i)=>{let s=0;for(let k=-4;k<=4;k++)s+=cru[(i+k+NP)%NP];return s/9});
// traçado ideal: abre, fecha no miolo e abre
export const TR=(()=>{let l=CV.map(k=>cl(k*330,-1,1)*(HW-2.6)),q=P.map((p,i)=>[p[0]-TG[i][1]*l[i],p[1]+TG[i][0]*l[i]]);for(let it=0;it<500;it++){const o=l.slice(),X=P.map((p,i)=>p[0]-TG[i][1]*o[i]),Z=P.map((p,i)=>p[1]+TG[i][0]*o[i]);for(let i=0;i<NP;i++){const a=(i-6+NP)%NP,b=(i+6)%NP,mx=(X[a]+X[b])/2,mz=(Z[a]+Z[b])/2;l[i]=cl(mix(o[i],(mx-P[i][0])*-TG[i][1]+(mz-P[i][1])*TG[i][0],.5),-HW+2.4,HW-2.4)}}return l})();
export const CT=(()=>{const X=P.map((p,i)=>[p[0]-TG[i][1]*TR[i],p[1]+TG[i][0]*TR[i]]);return X.map((_,i)=>{const a=X[(i-5+NP)%NP],b=X[i],c=X[(i+5)%NP],u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]];return Math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1])/Math.hypot(...v)})})();
const GX=8,gw=Math.ceil((AREA[1]-AREA[0]+80)/GX),gh=Math.ceil((AREA[3]-AREA[2]+80)/GX),IG=new Int16Array(gw*gh);for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const x=AREA[0]-40+(i+.5)*GX,z=AREA[2]-40+(j+.5)*GX;let b=1e9,k=0;for(let q=0;q<NP;q+=2){const d=(P[q][0]-x)**2+(P[q][1]-z)**2;if(d<b){b=d;k=q}}IG[j*gw+i]=k}
const O={s:0,l:0,y:0,i:0,d:0};
// posição relativa à pista: s ao longo, l de lado (positivo à direita)
export function rel(x,z){const i0=IG[cl((z-AREA[2]+40)/GX|0,0,gh-1)*gw+cl((x-AREA[0]+40)/GX|0,0,gw-1)];let b=1e9,k=i0;for(let q=-6;q<=6;q++){const i=(i0+q+NP)%NP,d=(P[i][0]-x)**2+(P[i][1]-z)**2;if(d<b){b=d;k=i}}const t=TG[k],dx=x-P[k][0],dz=z-P[k][1],f=(dx*t[0]+dz*t[1])/DS,j=(k+(f<0?-1:1)+NP)%NP,a=Math.min(Math.abs(f),1);O.i=k;O.s=((k+f)*DS+LEN)%LEN;O.l=-dx*t[1]+dz*t[0];O.y=mix(P[k][2],P[j][2],a);return O}
export const em=s=>{s=((s/DS)%NP+NP)%NP;const i=s|0,f=s-i,j=(i+1)%NP,a=P[i],b=P[j];return{x:mix(a[0],b[0],f),z:mix(a[1],b[1],f),y:mix(a[2],b[2],f),tx:mix(TG[i][0],TG[j][0],f),tz:mix(TG[i][1],TG[j][1],f),i}};
const Q={y:0,t:0};export function chao(x,z){const r=rel(x,z),a=Math.abs(r.l);Q.t=a<HW+.3?0:1;Q.y=a<HW+1.5?r.y:0;return Q}
// ───── colisão: círculos, caixas e muretas numa grade
const GC=24,GR=new Map(),gk=(i,j)=>i*4096+j;
const poe=(o,x0,z0,x1,z1)=>{for(let i=Math.floor((x0+3e3)/GC);i<=Math.floor((x1+3e3)/GC);i++)for(let j=Math.floor((z0+3e3)/GC);j<=Math.floor((z1+3e3)/GC);j++){const k=gk(i,j);let l=GR.get(k);if(!l)GR.set(k,l=[]);l.push(o)}};
export const circ=(x,z,r,y,h)=>poe({k:0,x,z,r,y,h},x-r,z-r,x+r,z+r);
export const caixa=(x,z,w,d,a,y,h)=>{const R=Math.hypot(w,d);poe({k:1,x,z,w,d,c:Math.cos(a||0),s:Math.sin(a||0),y,h},x-R,z-R,x+R,z+R)};
export const muro=(ax,az,bx,bz,y,h,r=.25)=>poe({k:2,ax,az,bx,bz,r,y,h},Math.min(ax,bx)-r,Math.min(az,bz)-r,Math.max(ax,bx)+r,Math.max(az,bz)+r);
const HIT={d:0,nx:0,nz:0,o:null};
// maior penetração de um disco de raio R na altura y
export function bate(x,z,R,y){const l=GR.get(gk(Math.floor((x+3e3)/GC),Math.floor((z+3e3)/GC)));HIT.d=0;const tst=o=>{if(y>o.y+o.h||y<o.y-2.5)return;let d,nx,nz;if(o.k===0){nx=x-o.x;nz=z-o.z;const m=Math.hypot(nx,nz)||1e-4;d=o.r+R-m;nx/=m;nz/=m}else if(o.k===2){const dx=o.bx-o.ax,dz=o.bz-o.az,t=cl(((x-o.ax)*dx+(z-o.az)*dz)/(dx*dx+dz*dz));nx=x-o.ax-dx*t;nz=z-o.az-dz*t;const m=Math.hypot(nx,nz)||1e-4;d=o.r+R-m;nx/=m;nz/=m}else{const px=x-o.x,pz=z-o.z,a=px*o.c+pz*o.s,b=-px*o.s+pz*o.c,ex=Math.abs(a)-o.w,ez=Math.abs(b)-o.d;let u,v;if(ex>0&&ez>0){const m=Math.hypot(ex,ez);d=R-m;u=ex/m*Math.sign(a);v=ez/m*Math.sign(b)}else if(ex>ez){d=R-ex;u=Math.sign(a);v=0}else{d=R-ez;u=0;v=Math.sign(b)}nx=u*o.c-v*o.s;nz=u*o.s+v*o.c}if(d>HIT.d){HIT.d=d;HIT.nx=nx;HIT.nz=nz;HIT.o=o}};if(l)for(const o of l)tst(o);return HIT.d>0?HIT:null}

for(const b of D.box)caixa(b[0],b[1],b[2],b[3],b[4],b[5],Math.max(b[6],1.2));
D.mur.forEach((m,q)=>{const n=m.length;for(let i=0;i<n;i+=2){const a=m[i],b=m[(i+2)%n];muro(a[0],a[1],b[0],b[1],P[i][2]-.4,2.6,.42)}});
for(const[a,b,c,d]of[[AREA[0],AREA[3],DOCA[0],AREA[3]],[DOCA[1],AREA[3],AREA[1],AREA[3]],[DOCA[0],DOCA[2],DOCA[1],DOCA[2]],[DOCA[0],DOCA[2],DOCA[0],AREA[3]],[DOCA[1],DOCA[2],DOCA[1],AREA[3]],[AREA[0],AREA[2],AREA[1],AREA[2]],[AREA[0],AREA[2],AREA[0],AREA[3]],[AREA[1],AREA[2],AREA[1],AREA[3]],[DIQUE[0],DIQUE[2],DIQUE[1],DIQUE[2]],[DIQUE[1],DIQUE[2],DIQUE[1],DIQUE[3]],[DIQUE[1],DIQUE[3],DIQUE[0],DIQUE[3]],[DIQUE[0],DIQUE[3],DIQUE[0],DIQUE[2]]])muro(a,b,c,d,-1,2.2,.6);
