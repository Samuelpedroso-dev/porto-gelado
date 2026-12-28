const $=s=>document.querySelector(s);
const b64=s=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s);const t=atob(s),o=new Uint8Array(t.length);for(let i=0;i<t.length;i++)o[i]=t.charCodeAt(i);return o};
const pega=id=>{const e=$('#'+id),s=e.textContent;e.remove();return s};
const abre=async id=>new Response(new Blob([b64(pega(id))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
const js=async id=>JSON.parse(new TextDecoder().decode(await abre(id)));
export const D=await js('d-cena'),CB=await abre('d-cbin'),CARS=await js('d-cars'),KB=await abre('d-kbin');
// placa integrada: texturas pela metade para caber na memória que ela divide com o sistema
export const GPU=(()=>{try{const g=document.createElement('canvas').getContext('webgl2'),e=g.getExtension('WEBGL_debug_renderer_info'),n=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'';g.getExtension('WEBGL_lose_context')?.loseContext();return n}catch{return''}})();
export const FRACA=/Intel|UHD|HD Graphics|SwiftShader|llvmpipe|Mali|Adreno|PowerVR/i.test(GPU)&&!/Arc/i.test(GPU);
const tx=JSON.parse(pega('d-tex'));export const IMG={};
await Promise.all(Object.entries(tx).map(async([k,v])=>{const o={premultiplyAlpha:'none',colorSpaceConversion:'none'};let i=await createImageBitmap(new Blob([b64(v)]),o);if(FRACA&&k!=='chao'&&i.width>=2048){const p=await createImageBitmap(i,{...o,resizeWidth:i.width/2,resizeHeight:i.height/2,resizeQuality:'high'});i.close();i=p}IMG[k]=i}));
