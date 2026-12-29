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
 status.textContent="Descifrando los recuerdos…";
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12));
 const json=await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 const p=JSON.parse(json),urls={};for(const [path,[mime,data]] of Object.entries(p.media)){urls[path]=URL.createObjectURL(new Blob([decode(data)],{type:mime}))}
 window.assetUrl=s=>urls[s]||s;window.localTracks={};
 history.replaceState(null,'',location.pathname+location.search);
 const d=new DOMParser().parseFromString(p.html,'text/html');
 for(const t of d.querySelectorAll('style[data-file]')){t.textContent=p.css[t.dataset.file].replace(/assets\/[a-zA-Z0-9_.-]+/g,s=>urls[s]||s)}
 document.open();document.write('<!doctype html>'+d.documentElement.outerHTML);document.close();
 prepare(p);
 for(const name of p.order){const s=document.createElement('script');s.textContent=p.scripts[name];document.body.append(s)}
 album();radio28();
 }catch(e){status.textContent='No se pudo abrir. Revisa la clave y la conexión.';btn.disabled=false}
}
form.onsubmit=e=>{e.preventDefault();unlock(document.querySelector('#key').value)};
if(location.hash.length>1){const v=location.hash.slice(1);document.querySelector('#key').value=v}

function prepare(p){
 const code=p.scripts;
 code['route.js']=code['route.js']
 .replace(/const token=i=>[^;]+;/,`const token=i=>i===1?'clip-1':i===2?shots[1][0]:shots[i][0];
 for(let i=1;i<shots.length-1;i++)tokens[token(i)]=shots[i][2];
 
 window.isMarked=n=>saved.has(token(n));`)
 .replace("if($('dialog[open]'))return","if($('dialog[open]')||e.target.matches('input,select'))return")
 .replace("#timeline button'", "#timeline button[data-n]'")
 .replace("function resize(){unit=",`function resize(){const position=unit>1?scrollY/unit:0;cancel();unit=`)
 .replace("+'px';schedule()}", "+'px';window.scrollTo({top:position*unit,behavior:'instant'});schedule()}")
 code['story-sound.js']=code['story-sound.js']
 .replace("loaded!==next&&!audio.paused","(loaded!==next||audio.src!==window.localTracks[tracks[next].key])&&!audio.paused")
 .replace("i=next;enabled=true;emit();","i=next;enabled=!!window.localTracks[tracks[i].key];emit();")
 .replace("if(loaded!==i){","if(loaded!==i||audio.src!==window.localTracks[tracks[i].key]){")
 .replace("enabled=false;failed=true;emit();return","audio.pause();enabled=false;failed=false;emit();return")
 .replace("touched=true;setup();", "touched=true;if(window.localTracks[tracks[next].key])setup();")
}
function album(){
 const $=s=>document.querySelector(s),menu=$('#timeline'),rows=[...menu.querySelectorAll('button[data-n]')];
 const style=document.createElement('style');
 style.textContent=`
 #timeline .switch{position:sticky;top:-10px;display:flex;gap:6px;background:#091510;padding:10px 0;z-index:1}
 #timeline .switch button{text-align:center;padding:12px 2px;font-size:14px}
 #timeline .switch [aria-pressed=true]{background:#c9f6d8;color:#0b3022}
 #timeline [data-n]:not([hidden]){display:grid;grid-template-columns:48px auto 18px;align-items:center;gap:12px;padding:8px}
 #timeline [hidden]{display:none!important}
 #timeline [data-n] img{width:48px;height:48px;object-fit:cover;border-radius:9px}
 #timeline [data-n] small{display:block;font-size:10px;letter-spacing:.15em;margin-bottom:4px}
 #timeline [data-n][data-liked=true]:after{content:'♥';color:#ffc8cc}
 #timeline p{padding:15px 10px;line-height:1.55;font-size:15px}
 #lightboxImage{touch-action:pan-y pinch-zoom}
 #reel.mosaic img.turned{width:calc((100cqh - 12px)/3);height:calc((100cqw - 12px)/3);max-height:none;place-self:center;transform:rotate(-90deg)}
 #reel.mosaic{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr))}
 #playlist .addFile,#opening .addFile{background:#c9f6d816;color:#c9f6d8;text-align:center;font-size:14px;border-radius:22px;padding:11px 16px;margin:6px auto}
 #opening .addFile{display:block}
 #opening #choose{margin-top:16px}
 #opening .prompt28{font:14px/1.4 system-ui;color:#d4ebdf;margin:14px auto 0;max-width:36em}
 #opening[open]{align-items:safe center}
 #playlist .radioTop{padding-bottom:4px}
 #playlist button[data-n]{padding:10px 12px}
 #playlist .addFile{width:100%}
 @media(max-height:700px){#opening[open]{padding-bottom:14px}#opening h2{font-size:32px}#opening #countIn{display:none}}
 `;
 document.head.append(style);
 const tabs=document.createElement('div'),empty=document.createElement('p');
 tabs.className='switch';tabs.innerHTML='<button>Todos</button><button>Guardados</button>';
 empty.textContent='Toca ♡ Guardar en un recuerdo para volver a verlo aquí.';
 menu.prepend(tabs);menu.append(empty);
 const shots=document.querySelectorAll('#shots .shot');
 rows.forEach((row,i)=>{
 const img=document.createElement('img'),info=document.createElement('span'),src=shots[i].querySelector('.camera>*');
 img.alt='';img.src=src.poster||src.src;if(shots[i].classList.contains('rot'))img.style.transform='rotate(-90deg)';
 info.append(...row.childNodes);row.append(img,info);
 });
 let only=false;
 function refresh(){
 let count=0;
 rows.forEach((r,i)=>{const liked=window.isMarked(i);if(liked)count++;r.hidden=only&&!liked;r.dataset.liked=liked});
 tabs.lastChild.textContent='♥ Guardados · '+count;
 tabs.firstChild.setAttribute('aria-pressed',!only);tabs.lastChild.setAttribute('aria-pressed',only);
 empty.hidden=!only||count>0;
 menu.scrollTop=0;
 const current=menu.querySelector('[aria-current=true]:not([hidden])');
 if(current)menu.scrollTop=current.offsetTop-menu.offsetTop-menu.clientHeight*.4;
 }
 tabs.onclick=e=>{e.stopPropagation();if(e.target.tagName==='BUTTON'){only=e.target===tabs.lastChild;refresh()}};
 $('#timelineToggle').addEventListener('click',refresh);refresh();
 let start;
 const stage=$('#lightboxImage');
 stage.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null;
 stage.ontouchcancel=()=>start=null;
 stage.ontouchend=e=>{
 if(!start)return;
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;start=null;
 if(Math.abs(dx)<45||Math.abs(dx)<1.5*Math.abs(dy)||window.visualViewport?.scale>1)return;
 $(dx<0?'#photoNext':'#photoPrev').click();
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)stage.animate([{opacity:.35,transform:`translateX(${dx<0?22:-22}px)`},{opacity:1,transform:'none'}],{duration:250});
 };
 $('#lightboxCaption').setAttribute('aria-live','polite');
}
function radio28(){
 const $=s=>document.querySelector(s),sound=window.storySound,tracks=window.localTracks,opening=$('#opening');
 const prompt=$('#choose').previousElementSibling;
 prompt.className='prompt28';prompt.removeAttribute('style');prompt.textContent='Elige cómo contar la historia. Cada ambiente cambia las palabras y el ritmo. La música es opcional y se queda en tu dispositivo.';
 const input=document.createElement('input');input.type='file';input.accept='audio/*';input.hidden=true;
 const load=document.createElement('button');load.className='addFile';load.textContent='＋ Elegir música del dispositivo';
 const change=load.cloneNode(true);
 $('#choose').after(load);$('.radioTop').append(change);
 let pending=0;
 function pick(i){pending=i;input.value='';input.click()}
 const hint=prompt.textContent,enter=$('#choose').onclick;
 const chooseFile=load.onclick=()=>{
 prompt.textContent='Toca el ambiente al que quieres agregarle una canción de tu dispositivo.';
 $('#choose').onclick=e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.id)};
 load.textContent='Volver a elegir sin audio';
 load.onclick=()=>{load.textContent='＋ Elegir música del dispositivo';load.onclick=chooseFile;$('#choose').onclick=enter;prompt.textContent=hint};
 };
 change.onclick=()=>pick(sound.snapshot().i);
 input.onchange=()=>{
 const file=input.files[0];if(!file)return;
 const key=sound.tracks[pending].key,old=tracks[key];
 tracks[key]=URL.createObjectURL(file);
 if(opening.open)opening.close();
 sound.select(pending);if(old)setTimeout(()=>URL.revokeObjectURL(old),1500);
 };
 for(const id of ['#listen','#filmMute'])$(id).addEventListener('click',e=>{
 const s=sound.snapshot();if(!tracks[s.key]||s.failed){e.stopImmediatePropagation();pick(s.i)}
 },true);
 sound.subscribe(s=>{
 const missing=!tracks[s.key],label=s.failed?'Cambiar audio':missing?'Agregar audio':'Cambiar audio';
 change.textContent=label+' · '+s.mood;
 if(missing||s.failed){
 $('#listen').textContent='＋';$('#listen').setAttribute('aria-label',label);
 $('#mood').textContent=s.failed?'Audio no compatible':s.mood;
 $('#filmMuteText').textContent=label;$('#filmMute').setAttribute('aria-label',label);
 $('#filmAudioStatus').textContent=s.mood;
 }
 });
}