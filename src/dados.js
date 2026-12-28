const $=s=>document.querySelector(s);
const b64=s=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s);const t=atob(s),o=new Uint8Array(t.length);for(let i=0;i<t.length;i++)o[i]=t.charCodeAt(i);return o};
const pega=id=>{const e=$('#'+id),s=e.textContent;e.remove();return s};
const abre=async id=>new Response(new Blob([b64(pega(id))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
const js=async id=>JSON.parse(new TextDecoder().decode(await abre(id)));
export const D=await js('d-cena'),CB=await abre('d-cbin'),CARS=await js('d-cars'),KB=await abre('d-kbin');
const tx=JSON.parse(pega('d-tex'));export const IMG={};
await Promise.all(Object.entries(tx).map(async([k,v])=>{IMG[k]=await createImageBitmap(new Blob([b64(v)]),{premultiplyAlpha:'none',colorSpaceConversion:'none'})}));
