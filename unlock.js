"use strict";
const form=document.querySelector('#unlock'), status=document.querySelector('#status');
const decode=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'=')),c=>c.charCodeAt(0));
async function unlock(value){
 const btn=form.querySelector('button');btn.disabled=true;
 try{
 status.textContent='Abriendo nuestros recuerdos…';
 const bytes=decode(value.trim());if(bytes.length!==32)throw Error('key');
 const key=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt']);
 const response=await fetch('recuerdos.bin');if(!response.ok)throw Error('load');const b=new Uint8Array(await response.arrayBuffer());
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12));
 const json=await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 const p=JSON.parse(json),urls={};for(const [path,[mime,data]] of Object.entries(p.media)){urls[path]=URL.createObjectURL(new Blob([decode(data)],{type:mime}))}
 window.assetUrl=s=>urls[s]||s;window.localTracks={};
 history.replaceState(null,'',location.pathname+location.search);
 const d=new DOMParser().parseFromString(p.html,'text/html');
 for(const t of d.querySelectorAll('style[data-file]')){t.textContent=p.css[t.dataset.file].replace(/assets\/[a-zA-Z0-9_.-]+/g,s=>urls[s]||s)}
 document.open();document.write('<!doctype html>'+d.documentElement.outerHTML);document.close();
 for(const name of p.order){const s=document.createElement('script');s.textContent=p.scripts[name];document.body.append(s)}
 const radio=document.querySelector('.radioTop'),box=document.createElement('div');box.style.cssText='padding:8px;font-size:12px;text-align:left';box.innerHTML='<p>Agrega tus canciones desde este dispositivo.</p>'+window.storySound.tracks.map(t=>'<label style="display:block;margin:7px 0">'+t.title+'<input type="file" accept="audio/*" data-key="'+t.key+'" style="width:100%;font-size:12px"></label>').join('');radio.append(box);
 box.querySelectorAll('input').forEach(input=>input.onchange=()=>{if(input.files[0]){const k=input.dataset.key;if(window.localTracks[k])URL.revokeObjectURL(window.localTracks[k]);window.localTracks[k]=URL.createObjectURL(input.files[0]);window.storySound.select(window.storySound.tracks.findIndex(t=>t.key===k))}});
 }catch(e){status.textContent='No se pudo abrir. Revisa la clave y la conexión.';btn.disabled=false}
}
form.onsubmit=e=>{e.preventDefault();unlock(document.querySelector('#key').value)};
if(location.hash.length>1){const v=location.hash.slice(1);document.querySelector('#key').value=v}
