import {T,cl,mix,sm,noise,fbm,C3} from './base.js';
export const SOL=new T.Vector3(.5,.5,.5);
// ruído que se repete sem emenda: R largo, G e B inclinação, A fino
export const NOI=(()=>{const n=256,F=(o,f)=>{const a=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let s=0,am=1,fr=f;for(let k=0;k<o;k++){const u=x/n*fr,v=y/n*fr,X=Math.floor(u),Y=Math.floor(v),g=(i,j)=>{i=(i%fr+fr)%fr;j=(j%fr+fr)%fr;const q=Math.sin(i*127.1+j*311.7+k*74.7+f*3.3)*43758.5453;return(q-Math.floor(q))*6.2832},fx=u-X,fy=v-Y,U=fx*fx*fx*(fx*(fx*6-15)+10),V=fy*fy*fy*(fy*(fy*6-15)+10),d=(i,j)=>{const t=g(X+i,Y+j);return Math.cos(t)*(fx-i)+Math.sin(t)*(fy-j)};s+=am*mix(mix(d(0,0),d(1,0),U),mix(d(0,1),d(1,1),U),V);am*=.55;fr*=2}a[y*n+x]=s}let mn=9,mx=-9;for(const v of a){mn=Math.min(mn,v);mx=Math.max(mx,v)}return a.map(v=>(v-mn)/(mx-mn))};
 const A=F(5,4),Z=F(4,8),o=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const g=(i,j)=>A[((y+j+n)%n)*n+(x+i+n)%n],i=y*n+x;o[i*4]=A[i]*255;o[i*4+1]=cl(.5-(g(1,0)-g(-1,0))*3.2)*255;o[i*4+2]=cl(.5-(g(0,1)-g(0,-1))*3.2)*255;o[i*4+3]=Z[i]*255}
 const t=new T.DataTexture(o,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})();
export const U={uT:{value:0},uN:{value:NOI},uSol:{value:SOL},uZen:{value:C3(0)},uHor:{value:C3(0)},uGlow:{value:C3(0)},uNoite:{value:0},uNuv:{value:.35},uMol:{value:0},uChu:{value:0},uNev:{value:1},uEnv:{value:null},uCam:{value:new T.Vector3()},uFP:{value:new T.Vector3()},uFD:{value:new T.Vector3(1,0,0)},uFI:{value:0},uHT:{value:null},uRef:{value:null},uRefM:{value:new T.Matrix4()},uRefOn:{value:0},uClip:{value:-999},uVento:{value:1},uSolC:{value:C3(0)},fRel:{value:1},fRug:{value:1},fSss:{value:1},fRui:{value:1}};
export const CEU=`
uniform vec3 uSol,uZen,uHor,uGlow;uniform float uNoite,uNuv,uT;uniform sampler2D uN;
vec3 ceuG(vec3 d){float y=max(d.y,0.),s=max(dot(d,uSol),0.),b=.5+.5*dot(normalize(d.xz+1e-4),normalize(uSol.xz+1e-4));
 vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.2));c+=uGlow*(pow(b,3.)*exp(-y*6.)*.55+pow(s,9.)*.38+pow(s,90.)*.7);return c;}`;
export const CEUN=`
vec3 ceuT(vec3 d,float det){vec3 c=ceuG(d);float y=max(d.y,0.);
 if(uNoite>.05&&det>.5){vec2 q=d.xz/(d.y+.35)*60.;vec2 i=floor(q);float h=fract(sin(dot(i,vec2(12.98,78.23)))*43758.5);c+=vec3(.8,.9,1.)*step(.985,h)*smoothstep(.35,.0,length(fract(q)-.5))*(.4+.6*sin(uT*2.+h*90.))*uNoite*smoothstep(.02,.25,y)*.8;}
 vec2 p=d.xz/(y+.16);float a=texture2D(uN,p*.055+uT*.0006).r,b=texture2D(uN,p*.21-uT*.0011).a,e=texture2D(uN,p*.6+uT*.002).r;float f=a*.62+b*.27+e*.11;
 float lim=mix(.70,.36,uNuv),k=smoothstep(lim,lim+.17,f)*smoothstep(.0,.13,y);
 float f2=texture2D(uN,(p+normalize(uSol.xz+1e-4)*.22)*.055+uT*.0006).r*.62+b*.27+e*.11;float lit=clamp(.62+(f-f2)*3.4,0.,1.35);float s=max(dot(d,uSol),0.);
 vec3 nu=mix(uHor*.62+uZen*.28,uHor*.75+uGlow*.62+vec3(.16)*(1.-uNoite),lit);nu*=mix(1.,.52,smoothstep(.55,1.,uNuv));nu+=uGlow*pow(s,14.)*(1.-k)*1.1;
 return mix(c,nu,k*.94);}`;
const FOG=`uniform vec3 uCam;uniform float uNev;
vec3 nevoa(vec3 c,vec3 p){vec3 v=p-cameraPosition;float l=length(v);v/=l;float hb=exp(-max(p.y,0.)*.006);float a=1.-exp(-pow(l*.00034*uNev,1.25)*(.35+.65*hb));
#ifdef LEVE
 float s=max(dot(v,uSol),0.),b=.5+.5*dot(normalize(v.xz+1e-4),normalize(uSol.xz+1e-4));s*=s;s*=s;return mix(c,mix(uHor,uZen,.14+max(v.y,0.)*2.)+uGlow*(b*b*b*.42+s*s*.38),a);
#endif
 vec3 f=ceuG(normalize(vec3(v.x,max(v.y,.0)+.045,v.z)));return mix(c,f,a);}`;
export const FAROL=`uniform vec3 uFP,uFD;uniform float uFI;
vec3 farol(vec3 p,vec3 n){if(uFI<.01)return vec3(0.);vec3 d=p-uFP;float l=length(d);d/=l;float c=dot(d,uFD);return vec3(1.,.9,.72)*uFI*smoothstep(.80,.975,c)*max(dot(n,-d)*.85+.15,0.)*60./(7.+l*l*.16);}`;
export const ENVF=`uniform sampler2D uEnv;vec3 amb(vec3 r,float l){return textureLod(uEnv,vec2(atan(r.z,r.x)*.15915494+.5,asin(clamp(r.y,-1.,1.))*.31830989+.5),l).rgb;}`;
let leveOn=0;export const leve=v=>{if(v===leveOn)return;leveOn=v;for(const m of lista){if(v)m.defines.LEVE=1;else delete m.defines.LEVE;m.needsUpdate=true}};
const lista=[];export const MATS=lista;
// remenda um material do three com névoa do céu, faróis, chuva e trechos próprios
export function pinta(m,o={}){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,o.u||{});
 s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
varying vec3 vP,vNw;uniform float uVento;uniform float uT;uniform vec3 uCam;${o.vh||''}`).replace('#include <begin_vertex>',`#include <begin_vertex>
${o.vb||''}`).replace('#include <project_vertex>',`vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
#ifdef USE_INSTANCING
 wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
#endif
 wq=modelMatrix*wq;vNw=normalize(mat3(modelMatrix)*wn);${o.vw||''}
 vP=wq.xyz;vec4 mvPosition=viewMatrix*wq;gl_Position=projectionMatrix*mvPosition;`).replace('#include <worldpos_vertex>','vec4 worldPosition=wq;');
 let f=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vP,vNw;uniform float uMol,uChu,uClip,fRel,fRug,fSss,fRui;${CEU}${FOG}${FAROL}${ENVF}${o.fh||''}`)
 .replace('#include <map_fragment>',`if(vP.y<uClip)discard;
#include <map_fragment>`).replace('#include <color_fragment>',`#ifdef USE_COLOR_ALPHA
diffuseColor.rgb*=vColor.rgb*vColor.rgb;
#elif defined(USE_COLOR)
diffuseColor.rgb*=vColor.rgb*vColor.rgb;
#endif
float molh=uMol*smoothstep(.2,.8,vNw.y);float brilho=0.,esp=.0,rug=.5;${o.fa||''}
diffuseColor.rgb*=1.-molh*.38*(1.-brilho);`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
${o.fn||''}`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
{vec3 Nw=inverseTransformDirection(normal,viewMatrix);reflectedLight.directDiffuse+=diffuseColor.rgb*farol(vP,Nw);${o.fl||''}}`)
 .replace('#include <opaque_fragment>',`{vec3 Nw=inverseTransformDirection(normal,viewMatrix),V=normalize(cameraPosition-vP);${o.fe||''}}
#include <opaque_fragment>`).replace('#include <fog_fragment>',`gl_FragColor.rgb=nevoa(gl_FragColor.rgb,vP);${o.mask?'gl_FragColor.a=0.;':''}`);
 if(o.fs)f=o.fs(f);s.fragmentShader=f;if(o.vs)s.vertexShader=o.vs(s.vertexShader)};
 m.customProgramCacheKey=()=>o.chave||JSON.stringify([o.vh,o.vb,o.vw,o.fh,o.fa,o.fn,o.fl,o.fe,o.mask]);m.defines={...(m.defines||{})};if(leveOn)m.defines.LEVE=1;
 if(m.transparent&&!o.livre){m.blending=T.CustomBlending;m.blendSrc=T.SrcAlphaFactor;m.blendDst=T.OneMinusSrcAlphaFactor;m.blendSrcAlpha=T.ZeroFactor;m.blendDstAlpha=T.OneFactor}lista.push(m);return m}
// ───── hora do dia
const K=[// altura do sol, zenite, horizonte, brilho, cor do sol, força, ambiente
 [-.30,'#060912','#141a26','#000000','#a8bce8',.0,.62],[-.10,'#0c1428','#2c3040','#4a2030','#8fa8ff',.0,.55],[.0,'#24386e','#d0806a','#ff6a2a','#ff8a4a',1.2,.95],[.10,'#3a64a8','#f0b48a','#ff9a4a','#ffb06a',5.2,1.45],[.28,'#2f74c4','#c2d6e4','#ffc890','#ffdcae',8.2,1.9],[.60,'#1f66c2','#b4d4ec','#fff0d8','#fff0da',9.6,2.15],[1.,'#1a5cba','#aed2ee','#fff4e4','#fff4e6',10.,2.2]].map(k=>[k[0],...k.slice(1,5).map(C3),k[5],k[6]]);
export const luzD=new T.DirectionalLight(0xffffff,3),luzH=new T.HemisphereLight(0xffffff,0x806040,1);
export function hora(h,nuv,chu,nev){const a=(h-6)/24*Math.PI*2,el=Math.sin(a);SOL.set(-Math.cos(a)*.86,el*.92,.42+.1*Math.cos(a)).normalize();const e=SOL.y;let i=0;while(i<K.length-2&&e>K[i+1][0])i++;const A=K[i],Z=K[i+1],t=cl((e-A[0])/(Z[0]-A[0])),L=(k,o)=>o.lerpColors(A[k],Z[k],t),cin=sm(.55,1,nuv);
 L(1,U.uZen.value);L(2,U.uHor.value);L(3,U.uGlow.value);const g=(o,k,m)=>{const l=(o.r*.3+o.g*.55+o.b*.15)*m;o.r=mix(o.r,l,k);o.g=mix(o.g,l,k);o.b=mix(o.b,l*1.06,k)};g(U.uZen.value,cin*.8,1.5);g(U.uHor.value,cin*.8,.72);U.uGlow.value.multiplyScalar(1-cin*.9);
 U.uNoite.value=sm(.06,-.10,e);U.uNuv.value=nuv;U.uNev.value=nev;U.uChu.value=chu;const lua=e<-.02;const f=mix(A[5],Z[5],t)*(1-cin*.86);
 if(lua){luzD.color.set('#b4c6ee');luzD.intensity=.55*sm(-.02,-.15,e)*(1-cin*.7)}else{L(4,luzD.color);luzD.intensity=f}U.uSolC.value.copy(luzD.color).multiplyScalar(luzD.intensity);
 const am=mix(A[6],Z[6],t);luzH.intensity=am*1.12;luzH.color.copy(U.uZen.value).lerp(U.uHor.value,.62);const m=Math.max(luzH.color.r,luzH.color.g,luzH.color.b,.001);luzH.color.multiplyScalar(1/m);luzH.groundColor.copy(U.uHor.value).multiplyScalar(.55/Math.max(U.uHor.value.r,U.uHor.value.g,U.uHor.value.b,.001)).lerp(C3('#8a7050'),.35);
 return{e,lua,exp:mix(1,2.2,U.uNoite.value)}}
export const dirLuz=()=>SOL.y<-.02?new T.Vector3(-SOL.x,Math.max(-SOL.y,.35),-SOL.z).normalize():new T.Vector3(SOL.x,Math.max(SOL.y,.07),SOL.z).normalize();
