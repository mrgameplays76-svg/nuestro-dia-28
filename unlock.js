"use strict";
const form=document.querySelector('#unlock'), status=document.querySelector('#status');
const decode=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'=')),c=>c.charCodeAt(0));
async function unlock(value){
 const btn=form.querySelector('button');btn.disabled=true;form.setAttribute('aria-busy','true');
 try{
 status.textContent='Abriendo nuestros recuerdos…';
 const bytes=decode(value.trim());if(bytes.length!==32)throw Error('key');
 const key=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt']);
 const response=await fetch('recuerdos.bin');if(!response.ok)throw Error('load');const total=+response.headers.get('Content-Length'),reader=response.body?.getReader();
 let b;
 if(reader){const chunks=[];let size=0;while(true){const {done,value}=await reader.read();if(done)break;chunks.push(value);size+=value.length;if(total)status.textContent='Reuniendo recuerdos · '+Math.min(100,Math.round(size/total*100))+' %'}b=new Uint8Array(await new Blob(chunks).arrayBuffer())}
 else b=new Uint8Array(await response.arrayBuffer());
 status.textContent="Descifrando los recuerdos…";
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12));
 const json=await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 const p=JSON.parse(json),urls={};for(const [path,[mime,data]] of Object.entries(p.media)){urls[path]=URL.createObjectURL(new Blob([decode(data)],{type:mime}))}
 window.assetUrl=s=>urls[s]||s;window.localTracks={};
 history.replaceState(null,'',location.pathname+location.search);
 const d=new DOMParser().parseFromString(p.html,'text/html');
 d.head.insertAdjacentHTML('beforeend','<link rel="manifest" href="app.webmanifest"><link rel="apple-touch-icon" href="icon192.png">');
 for(const t of d.querySelectorAll('style[data-file]')){t.textContent=p.css[t.dataset.file].replace(/assets\/[a-zA-Z0-9_.-]+/g,s=>urls[s]||s)}
 document.open();document.write('<!doctype html>'+d.documentElement.outerHTML);document.close();
 prepare(p);
 for(const name of p.order){const s=document.createElement('script');s.textContent=p.scripts[name];document.body.append(s)}
 album();radio28();journey8();
 }catch(e){status.textContent='No se pudo abrir. Revisa la clave y la conexión.';btn.disabled=false;form.removeAttribute('aria-busy')}
}
form.onsubmit=e=>{e.preventDefault();unlock(document.querySelector('#key').value)};
if(location.hash.length>1){const v=location.hash.slice(1);document.querySelector('#key').value=v}

function prepare(p){
 const code=p.scripts;
 code['extras.js']=code['extras.js']
 .replace('let found=new Set()', 'window.relics8=secrets;let found=new Set()')
 .replace('function panel(html','window.found8=()=>found.size;window.panel8=panel;function panel(html')
 .replace("if(n===14)montage()", "if(n===14)window.finale8()")
 .replace("$('#parcel').onclick=()=>{panel", "$('#parcel').onclick=()=>{window.visit8(13,true);panel")
 .replace('found.add(secretN);','found.add(secretN);window.visit8(scene);')
 .replace('noise.start()',`noise.start();
 let area=0;window.forestArea8=n=>area=n;
 setInterval(()=>{
 if(!ambient||document.hidden||ctx.state!=='running'||area<7||area>12)return;
 const t=ctx.currentTime,g=ctx.createGain(),o=ctx.createOscillator(),pitch=2350+Math.random()*1100;
 o.frequency.setValueAtTime(pitch,t);o.frequency.exponentialRampToValueAtTime(pitch*1.26,t+.06);o.frequency.exponentialRampToValueAtTime(pitch*.82,t+.17);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.075,t+.034);g.gain.linearRampToValueAtTime(0,t+.18);
 o.connect(g);g.connect(bus);o.start(t);o.stop(t+.19)
 },4300)`)
 .replace('function ambScene(n){','function ambScene(n){window.wind8?.(n);window.forestArea8?.(n);');
 code['film.js']=code['film.js'].replace('window.ambScene?.([','window.visit8?.(index>6?index-1:index);window.ambScene?.([')
 .replace('if(time>=total)setPlaying(false)', 'if(time>=total){setPlaying(false);close();window.memory(14)}');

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
function journey8(){
 const css=document.createElement('style');css.textContent="#shots{transition:transform .38s ease-out}#skyline8{position:absolute;inset:0;pointer-events:none;width:100%;height:100%}#filmPlayer #skyline8{z-index:3;opacity:.35}\n#tools #love8{min-width:38px;padding:5px 10px}#love8 span{font-size:20px;background:linear-gradient(to top,#92fabc var(--filled),#ffffff40 var(--filled));background-clip:text;-webkit-background-clip:text;color:transparent}\n#reward8{position:fixed;top:16%;left:50%;transform:translateX(-50%);border:1px solid #d8eec24d;background:#0a2119f5;color:#d3ffcd;box-shadow:0 8px 40px #0003;border-radius:30px;padding:12px 19px;font:14px system-ui;max-width:94vw;width:max-content;z-index:40;pointer-events:none;animation:toast8 .45s both}\n@keyframes toast8{from{opacity:0;translate:0 -14px}}\n#note.hub8,#note.ending8{background:radial-gradient(ellipse at 50% 0%,#1c4137,#081915 64%);padding:clamp(15px,3vw,32px);width:min(94vw,630px)}\n#note .x{z-index:6}#note.hub8 #inside{padding-bottom:0}\n#hTabs{display:flex;justify-content:space-evenly;margin:14px auto;gap:3px;padding:4px;border-radius:24px;background:#05100e88}\n#hTabs button{font-size:clamp(11px,3vw,14px);padding:11px 4px;flex:auto;border-radius:24px;white-space:nowrap}\n#hTabs [aria-pressed=true],#land8 [aria-pressed=true]{background:#d1f2cd;color:#112f24}\n#land8{position:relative;overflow:hidden;border-radius:20px;margin:auto;width:min(100%,450px);height:clamp(320px,48dvh,440px);isolation:isolate;border:1px solid #fff2}\n#land8 svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}\n.pin8{position:absolute;transform:translate(-50%,-50%);background:#071a19e8;border:1px solid #eee9d460;box-shadow:0 3px 15px #0004;border-radius:25px;padding:7px 10px;font-size:clamp(11px,3vw,14px);white-space:nowrap;min-height:40px}\n.pin8 b{margin-right:5px;color:#f8c98d}.pin8:hover{border-color:white}.trail8{stroke-dasharray:1;animation:route8 2.7s ease both}@keyframes route8{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n#site8{font-size:14px;line-height:1.45;margin:16px auto;color:#d3e6d9}\n#inside #site8 p{margin:6px auto 12px}\n#heart8{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:3px;aspect-ratio:1.08;width:min(100%,400px);margin:25px auto 12px;clip-path:polygon(0 21%,5% 9%,15% 2%,28% 1%,40% 5%,50% 16%,60% 5%,72% 1%,85% 2%,95% 9%,100% 21%,99% 40%,93% 56%,82% 72%,50% 100%,18% 72%,7% 56%,1% 40%);background:#a8e3ba}\n#heart8 button{overflow:hidden;min-width:0;min-height:0;background:#296b50;color:#c1e7b6;font-size:22px;position:relative;padding:0}\n#heart8 button:nth-child(7){text-align:right;padding-right:6%}#heart8 button:nth-child(9){text-align:left;padding-left:6%}\n#heart8 button:nth-child(7),#heart8 button:nth-child(9){padding-bottom:46%}\n#heart8 button img,.fly8 img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0;transition:transform .4s}\n#heart8 button:hover img{scale:1.08}#hPage [data-id=\"4\"] img,.fly8[data-id=\"4\"] img{transform:rotate(-90deg) scale(1.15)}\n.badges8{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.badges8 button{border-radius:13px;text-align:left;padding:14px;background:#fff1;font:15px Georgia;line-height:1.4}\n.badges8 button:last-child{grid-column:1/-1;text-align:center}\n.badges8 button[aria-pressed=true]{background:#ceedc51f;color:#d7fbbe;box-shadow:inset 0 0 0 1px #a0ee994d}\n.badges8 small{display:block;font:11px system-ui;margin-top:7px;color:#b0c7b9}\n#clock8{font:clamp(23px,6.5vw,36px) Georgia;font-variant-numeric:tabular-nums;color:#c5edbc}\n.print8{margin:22px auto 5px;padding:10px 10px 15px;color:#2a3b30;background:#fffaea;width:min(85%,275px);box-shadow:0 14px 25px #0005;transform:rotate(-4deg);animation:print8 1s both}\n.print8 img{display:block;width:100%;aspect-ratio:1;object-fit:cover;margin-bottom:10px}.print8 i{font:italic 22px Georgia}\n@keyframes print8{from{opacity:0;transform:rotate(12deg) translateY(-35px)}}\n#note.ending8{background:radial-gradient(ellipse at center top,#143937,#030c10 80%);overflow-x:hidden}\n#sky8{position:relative;width:min(90%,56dvh);aspect-ratio:1.7;margin:2rem auto}\n#sky8 svg{position:absolute;width:100%;height:100%;inset:0;stroke-dasharray:1;animation:route8 1.8s 3.1s both}\n#sky8 i{position:absolute;width:6px;height:6px;border-radius:50%;background:#fffdda;box-shadow:0 0 12px 3px #b6ffd489;transform:translate(-50%,-50%);animation:glint8 1.6s infinite alternate}\n@keyframes glint8{to{opacity:.56;scale:.8}}\n.fly8{width:22%;height:39%;position:absolute;border:3px solid #fff9e4;border-bottom-width:9px;box-shadow:0 6px 18px #0005;opacity:0;transform:translate(-50%,-50%);pointer-events:none}\n#out8{animation:arrive 1s 4s both}#out8 em{color:#b9ecb6}#out8 button{margin:5px}\n@media(max-width:380px){#tools{gap:3px}#tools button{padding:7px}#hTabs button{font-size:10px}.pin8{padding:6px;font-size:10px}}\n@media(orientation:landscape) and (max-height:540px){#tools{top:48px;right:2vw;gap:4px}#tools button{font-size:10px;padding:6px}#intro,#copy{left:4vw;top:52px;bottom:58px;width:53vw}#intro h1,#heading{font-size:clamp(23px,7.5vh,40px);margin:5px 0}#introLine,#story{font-size:13px;line-height:1.25;margin:6px 0}#intro .choices,#copy .choices{display:flex;flex-direction:row;gap:4px;flex-wrap:wrap;margin:4px 0}#intro .choices button,#copy .choices button{font-size:11px;min-height:30px;padding:6px 9px}#screen .portrait .camera{inset:16% 2% 16% 55%}#screen .rot .camera img{width:63dvh;height:40vw}#tint{background:linear-gradient(90deg,#041912ed,transparent)}#deck{bottom:5px}#scrollHint{display:none}#sky8{width:36vw;margin:0 auto}#out8 h2{font-size:24px;margin:8px auto}}\n@media(prefers-reduced-motion:reduce){#sky8 *,#out8,.trail8,.print8,#reward8,#weather i,.dust i{animation:none!important}#shots{transition:none}#skyline8{display:none}}\n#heart8{grid-template-columns:repeat(12,1fr);grid-template-rows:32% 30% 20% 18%;gap:0}\n#heart8 button{box-shadow:inset 0 0 0 1px #0e201c}\n#heart8 button img{inset:1px;height:calc(100% - 2px);width:calc(100% - 2px)}\n#heart8 button:nth-child(1),#heart8 button:nth-child(2){grid-column:span 6}\n#heart8 button:nth-child(3),#heart8 button:nth-child(4),#heart8 button:nth-child(5){grid-column:span 4}\n#heart8 button:nth-child(6){grid-column:1/5;text-align:right;padding-right:8%}\n#heart8 button:nth-child(7){grid-column:5/9;padding:0;text-align:center}\n#heart8 button:nth-child(8){grid-column:9/13;text-align:left;padding-left:8%}\n#heart8 button:nth-child(9){grid-column:1/13;padding:0;text-align:center}\n#heart8 button:nth-child(9) img{width:38%;left:31%;object-position:center 35%}\n#heart8 button:nth-child(6) img{object-position:left 35%}\n#heart8 button:nth-child(8) img{object-position:right 42%}\n#heart8 [data-id=\"4\"] img{scale:1.18}\n#filmPlayer #skyline8{z-index:-1}\n#screen[data-index=\"4\"] #tint{box-shadow:inset 0 0 110px #ffbc7a26}\n#screen[data-index=\"6\"] #tint{box-shadow:inset 0 0 100px #ff51b93b}\n#screen[data-index=\"13\"] #weather i{border-radius:0;box-shadow:3px 3px #baf9d3}\n";document.head.append(css);
 const $=s=>document.querySelector(s),note=$('#note'),inside=$('#inside'),screen=$('#screen'),film=$('#filmPlayer'),opening=$('#opening'),shots=window.routeShots,sound=window.storySound,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const ids=[2,3,4,5,8,9,10,11,12],src=i=>window.assetUrl('assets/'+shots[i][3]+'.jpg'),panel=window.panel8;
 const scene=()=>Number(screen.dataset.index)||0;
 let current=scene(),seen=new Set(),timer,alertTimer,tab=0;
 try{seen=new Set(JSON.parse(localStorage.getItem('journey-v8')||'[]').filter(n=>Number.isInteger(n)&&n>=0&&n<=15))}catch{}
 const badges=[[0,'El comienzo'],[2,'Un nuevo día'],[3,'Mi dúo favorito'],[4,'En las buenas y malas'],[5,'Mi princesa'],[6,'Dos mundos'],[8,'Nuestro refugio'],[15,'Tu mundo también es mío'],[16,'100% de sincronización']];
 const complete=()=>seen.size===16&&window.found8()===8;
 const toast=document.createElement('div');toast.id='reward8';toast.setAttribute('role','status');
 const heart=document.createElement('button');heart.id='love8';heart.innerHTML='<span>♥</span>';$('#tools').prepend(heart);
 function fill(){
 const n=ids.filter(i=>seen.has(i)).length;
 heart.style.setProperty('--filled',100*n/9+'%');heart.setAttribute('aria-label',`Corazón de recuerdos · ${n} de 9 fotos`);
 }
 function reward(title){
 clearTimeout(alertTimer);(note.open?note:film.open?film:document.body).append(toast);
 toast.textContent='✦  '+title;toast.hidden=false;
 alertTimer=setTimeout(()=>toast.hidden=true,2350)
 }
 let synced=complete();
 window.visit8=(i,gift=false)=>{
 current=i;
 const id=gift?15:i;
 if(!seen.has(id)){
 seen.add(id);try{localStorage.setItem('journey-v8',JSON.stringify([...seen]))}catch{}
 const badge=badges.find(b=>b[0]===id);if(badge)reward(badge[1]);fill()
 }
 if(!synced&&complete()){synced=true;reward(badges[8][1])}
 };
 const previous=window.routeProgress;
 window.routeProgress=i=>{previous(i);if(!opening.open)window.visit8(i)};
 opening.addEventListener('close',()=>window.visit8(scene()));
 if(!opening.open)window.visit8(current);fill();
 $('#action').addEventListener('click',()=>{if(scene()===14)window.visit8(14)});
 const icons=['✦','♥','✧','◷'],labels=['Mapa','Fotos','Logros','Cada 28'];
 function hub(n=0){
 tab=n;clearInterval(timer);
 panel(`<p class="over">J & C　 /　 28</p><h2>${['Nuestro mundo','Nuestro corazón','Logros','Cápsula del tiempo'][n]}</h2><nav id="hTabs">${labels.map((x,i)=>`<button aria-pressed="${i===n}">${icons[i]} ${x}</button>`).join('')}</nav><section id="hPage"></section>`,'hub8');
 [...$('#hTabs').children].forEach((b,i)=>b.onclick=()=>hub(i));
 const target=$('#hPage');[world,photos,trophies,timebox][n](target)
 }
 note.addEventListener('close',()=>clearInterval(timer));
 $('#mapBtn').textContent='Mapa';$('#mapBtn').onclick=()=>hub();heart.onclick=()=>hub(1);
 function go(i){note.close();window.routeGo(i)}
 function world(el){
 const secrets=window.relics8;
 const places=[[2,shots[2][2],21,16],[2,secrets[1][2],73,26],[3,secrets[2][2],29,44],[6,'La guantera',76,58],[8,shots[8][2],24,76],[13,secrets[7][2],71,88]];
 const path='M84 64 C80 180 308 26 292 104 S100 91 116 176 S321 148 304 232 S75 216 96 304 S296 278 284 352';
 el.innerHTML=`<div id="land8"><svg viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">
 <defs><pattern id="pine8" width="27" height="29" patternUnits="userSpaceOnUse"><path fill="#83bba5" opacity=".3" d="M9 3l-6 13h5v5h2v-5h5Z"/></pattern><linearGradient id="hill8" x2="0" y2="1"><stop stop-color="#f9ad82"/><stop offset=".29" stop-color="#95607b"/><stop offset=".58" stop-color="#2b5753"/><stop offset="1" stop-color="#0b3024"/></linearGradient></defs>
 <rect width="400" height="400" fill="url(#hill8)"/><circle cx="328" cy="52" r="31" fill="#ffe3a4"/>
 <path fill="#453954" d="M0 101V65h25V36h14v42h20v-8h31v-43h22v48h10v-9h18v-25h16v20h30v30l76-22 64 8 74-30v120H0Z"/>
 <path fill="#274b48" d="M0 187l53-64 37 30 86-73 61 63 79-33 84 40v250H0Z"/><path fill="#f8e7ce" opacity=".6" d="M141 110l35-30 29 30-29-12-8 10-5-7Z"/>
 <path fill="#173d31" d="M0 198Q140 107 400 229V400H0Z"/><rect y="187" width="400" height="213" fill="url(#pine8)"/>
 <path d="M0 220Q95 176 173 283T400 304" stroke="#539995" stroke-width="15" fill="none"/>
 <g fill="none" stroke-linecap="round"><path d="${path}" stroke="#1a252d" stroke-width="13"/><path d="${path}" stroke="#e8cc9c" stroke-width="2" stroke-dasharray="4 7"/><path class="trail8" d="${path}" stroke="#bcffc7" stroke-width="3" pathLength="1"/></g></svg>
 ${places.map(([i,name,x,y],k)=>`<button class="pin8" style="left:${x}%;top:${y}%"><b>${['▸','✦','⚄','✧','▲','⌂'][k]}</b>${name}</button>`).join('')}</div>
 <div id="site8" aria-live="polite">Toca una parada para descubrir su recuerdo.</div><button class="pill" id="dice8">⚄　Sorpréndeme</button>`;
 el.querySelectorAll('.pin8').forEach((button,k)=>button.onclick=()=>{
 const [i,name]=places[k],info=[shots[2][4],secrets[1][3],secrets[2][3],secrets[5][3]+' '+secrets[3][3],shots[8][5],secrets[7][3]][k];
 el.querySelectorAll('.pin8').forEach(b=>b.setAttribute('aria-pressed',b===button));
 $('#site8').innerHTML=`<strong>${name}</strong><p>${info}</p><button class="pill">Ir al recuerdo →</button>`;
 $('#site8 button').onclick=()=>go(i);$('#site8').scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'})
 });
 $('#dice8').onclick=()=>{const options=ids.filter(i=>i!==scene());go(options[Math.floor(Math.random()*options.length)])}
 }
 function photos(el){
 const count=ids.filter(i=>seen.has(i)).length;
 el.innerHTML=`<div id="heart8">${ids.map(i=>`<button aria-label="${shots[i][2]}" data-id="${i}">${seen.has(i)?`<img alt="" src="${src(i)}">`:'✧'}</button>`).join('')}</div><p>${count} / 9　·　${count===9?'Toca una foto para revivirla.':'Toca una estrella para descubrir una foto.'}</p>`;
 el.querySelectorAll('button').forEach(b=>b.onclick=()=>go(+b.dataset.id))
 }
 function trophies(el){
 el.innerHTML=`<p>${Math.min(seen.size-(seen.has(15)?1:0),15)} / 15 capítulos　·　${window.found8()} / 8 objetos</p><div class="badges8">${badges.map(([i,title])=>{
 const on=i===16?complete():seen.has(i);
 return `<button data-j="${i}" aria-pressed="${on}">${on?'✦':'◇'}　${title}<small>${i===16?'Todos los capítulos, objetos y el regalo':i===15?'Abre el regalo':shots[i][1]+' · '+shots[i][2]}</small></button>`}).join('')}</div>`;
 el.querySelectorAll('button').forEach(b=>b.onclick=()=>{let i=+b.dataset.j;if(i===16){i=shots.findIndex((_,n)=>!seen.has(n));if(i<0){if(!seen.has(15))i=15;else if(!complete()){ $('#bag').click();return }else i=14}}
 if(i===15){window.memory(13);return}go(i)})
 }
 function timebox(el){
 const now=new Date(),[d,m,y]=new Intl.DateTimeFormat('en-GB',{timeZone:'America/Santiago',year:'numeric',month:'2-digit',day:'2-digit'}).format(now).split('/').map(Number);
 const step=Math.max(0,(y-2026)*12+m-12-(d<28?1:0)),slot=ids[(step+4)%9],next=new Date(Date.UTC(2027,step,28,12));
 el.innerHTML=`<p>Juntos desde el 28 de julio de 2026</p><div id="clock8"></div><button class="print8" data-id="${slot}"><img src="${src(slot)}" alt=""><i>${shots[slot][2]}</i></button><p>El 28 de cada mes vuelve un recuerdo de nuestro álbum. Toca la foto para revivirlo.</p><small>Próxima apertura · ${next.toLocaleDateString('es-CL',{day:'numeric',month:'long'})}</small>`;
 el.querySelector('button').onclick=()=>go(slot);
 function tick(){const t=Math.max(0,Math.floor((Date.now()-Date.parse('2026-07-28T00:00:00-04:00'))/1000));if(!$('#clock8'))return;$('#clock8').textContent=Math.floor(t/86400)+' días · '+[3600,60,1].map((a,i)=>String(Math.floor(t/a)%(i?60:24)).padStart(2,'0')).join(':')}
 tick();timer=setInterval(tick,1000)
 }
 finaleTools8({$,ids,src,shots,panel,note,hub,reduced,go});
 scenery8({$,screen,film,sound,reduced,scene});
}
function finaleTools8({$,ids,src,shots,panel,note,hub,reduced,go}){
 window.finale8=()=>{
 panel(`<div id="sky8"><svg aria-hidden="true" viewBox="0 0 340 200"><path d="M39 54L57 31 101 25 136 48 134 78 39 168H144 M245 95L202 70 201 44 221 25 267 25 290 46 284 72 245 95 197 120 194 149 218 171 268 171 297 145 292 119Z" pathLength="1" fill="none" stroke="#e2e7ba" stroke-width="1.7"/></svg></div><div id="out8"><h2>El comienzo fue solo el <em>primer nivel.</em></h2><button class="pill" id="again8">Volver a vivir nuestra historia</button><button class="pill" id="explore8">Explorar nuestros recuerdos</button></div>`,'ending8');
 const sky=$('#sky8'),points=[[39,54],[57,31],[101,25],[136,48],[134,78],[88,122],[39,168],[95,168],[144,168],[245,95],[202,70],[201,44],[221,25],[267,25],[290,46],[284,72],[197,120],[194,149],[218,171],[268,171],[297,145],[292,119]];
 points.forEach(([x,y],i)=>{
 const star=document.createElement('i');star.style.cssText=`left:${x/3.4}%;top:${y/2}%;animation-delay:${i*.07}s`;sky.append(star)
 });
 ids.forEach((id,i)=>{
 const photo=document.createElement('button'),[x,y]=points[[0,2,4,6,8,10,14,17,20][i]];
 photo.tabIndex=-1;photo.setAttribute('aria-hidden','true');photo.className='fly8';photo.dataset.id=id;photo.setAttribute('aria-label',shots[id][2]);photo.innerHTML=`<img src="${src(id)}" alt="">`;photo.onclick=()=>go(id);
 sky.append(photo);
 photo.style.cssText=`left:${x/3.4}%;top:${y/2}%`;
 if(!reduced)photo.animate([{left:16+34*(i%3)+'%',top:14+36*Math.floor(i/3)+'%',transform:`translate(-50%,-50%) rotate(${i%2?-6:5}deg) scale(1.45)`,opacity:0},{opacity:1,offset:.15},{left:16+34*(i%3)+'%',top:14+36*Math.floor(i/3)+'%',transform:'translate(-50%,-50%) scale(1.4)',opacity:1,offset:.39},{left:x/3.4+'%',top:y/2+'%',transform:'translate(-50%,-50%) scale(.23)',opacity:0}],{duration:4200,delay:95*i,fill:'backwards',easing:'ease-in-out'})
 });
 if(!reduced){$('#out8').inert=true;const out=$('#out8');setTimeout(()=>out.inert=false,4100)}
 $('#again8').onclick=()=>{note.close();window.routeGo(0);$('#startFilm').click()};
 $('#explore8').onclick=()=>hub(1)
 }
}
function scenery8({$,screen,film,sound,reduced,scene}){
 const cv=document.createElement('canvas');cv.id='skyline8';cv.setAttribute('aria-hidden','true');$('#tint').after(cv);
 const ctx=cv.getContext('2d'),shots=$('#shots'),tools=$('#tools');
 let p=scene(),t0=0,w,h,energy=0,mode=0,active=false,wind=scene(),raf=0;
 const old=window.motionExtras;window.motionExtras=(v,i)=>{old(v,i);p=v};
 sound.subscribe(s=>{mode=s.i;active=s.enabled});
 function fit(){w=cv.width=Math.min(innerWidth,1200);h=cv.height=Math.round(innerHeight*w/innerWidth)}
 fit();addEventListener('resize',fit);
 const sparks=Array.from({length:38},()=>[Math.random(),Math.random(),1+Math.random()*2,Math.random()*8]);
 function draw(t){
 raf=0;if(document.hidden||reduced)return;
 raf=requestAnimationFrame(draw);
 if(t-t0<40||$('dialog[open]')&&!film.open)return;
 t0=t;
 const inFilm=film.open;
 if(inFilm&&cv.parentNode!==film)film.prepend(cv);
 if(!inFilm&&cv.parentNode!==screen)$('#tint').after(cv);
 const a=inFilm?wind:Math.round(p),phase=inFilm?1:Math.sin((p%1)*Math.PI)**2;
 const time=t*.001,levels=active?sound.levels():[],amp=levels.length?levels.slice(0,5).reduce((x,y)=>x+y,0)/1275:0;
 energy=.72*energy+.28*amp;
 ctx.clearRect(0,0,w,h);
 const glow=mode===1?'#ffbed4':mode===2?'#ffc47c':'#c6ffd5';
 ctx.fillStyle=glow;
 for(const [x,y,size,offset] of sparks){
 const speed=mode===2?2.5:mode===1?.5:1;
 const u=(x+time*.008*speed)%1*w,v=(y+1-(time*.019*speed)%1)%1*h;
 ctx.globalAlpha=(.16+energy*.48)*(1+Math.sin(time+offset)*.6);
 ctx.beginPath();ctx.arc(u,v,size*(.5+energy*1.9),0,Math.PI*2);ctx.fill()
 }
 const meteor=time%11;
 if(meteor<1.2){const x=w*(.92-meteor*.47),y=h*(.08+meteor*.26);ctx.globalAlpha=Math.sin(meteor/1.2*Math.PI)*.75;const tail=ctx.createLinearGradient(x,y,x+w*.14,y-h*.077);tail.addColorStop(0,'#fffde7');tail.addColorStop(1,'#fff0');ctx.strokeStyle=tail;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+w*.14,y-h*.077);ctx.stroke()}
 ctx.save();
 ctx.globalAlpha=.11+.48*phase;
 const n=inFilm?a:Math.ceil(p);
 if(n===1||n===2){
 ctx.translate(w,0);ctx.scale(1+phase*.55,1+phase*.55);ctx.strokeStyle='#e6edff';ctx.lineWidth=1;ctx.beginPath();
 for(let k=0;k<=10;k++){let r=k*Math.PI/20;ctx.moveTo(0,0);ctx.lineTo(-Math.cos(r)*w*.56,Math.sin(r)*h*.68)}
 for(let j=1;j<8;j++){ctx.moveTo(-w*j*.07,0);for(let k=1;k<=10;k++){let r=k*Math.PI/20;ctx.quadraticCurveTo(-Math.cos(r-.078)*w*j*.061,Math.sin(r-.078)*h*j*.074,-Math.cos(r)*w*j*.07,Math.sin(r)*h*j*.085)}}
 ctx.stroke()
 }else if(n===3){
 ctx.translate(w*.73,h*.24);const scale=Math.min(w,h)/620;ctx.scale(scale,scale);
 for(const k of [-1,1]){ctx.save();ctx.translate(k*(70+55*(1-phase)),Math.sin(time*2+k)*7);ctx.rotate(k*.16);ctx.fillStyle='#6ea9ff';ctx.strokeStyle='#c6edff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-42,-22);ctx.bezierCurveTo(-90,87,-35,40,-24,20);ctx.lineTo(24,20);ctx.bezierCurveTo(35,40,90,87,42,-22);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#0a2950';ctx.fillRect(-38,-6,21,6);ctx.fillRect(-30,-14,6,21);for(let j=0;j<4;j++){ctx.beginPath();ctx.arc(27+9*Math.cos(j*1.57),-4+9*Math.sin(j*1.57),3,0,7);ctx.fill()}ctx.restore()}
 }else if(n===4||n===5||n===6){
 const sun=ctx.createRadialGradient(w*.78,h*.25,0,w*.78,h*.25,w*.6);sun.addColorStop(0,n===6?'#ff65ae':n===4?'#ffbc7a':'#f994be');sun.addColorStop(1,'#ffc89600');ctx.fillStyle=sun;ctx.fillRect(0,0,w,h);
 }
 if(n===5||mode===1){ctx.fillStyle='#ffc2d2';for(const [x,y,s,z] of sparks.slice(0,17)){ctx.beginPath();ctx.ellipse(w*x+Math.sin(time+z)*20,(y+time*.07)%1*h,s*2,s,time+z,0,7);ctx.fill()}}
 if(n===6){
 ctx.strokeStyle='#230f34';ctx.lineWidth=5;
 for(let k=0;k<3;k++){let x=w*(.8+k*.086),y=h*(.18+k*.07);ctx.beginPath();ctx.moveTo(x+15,h*.73);ctx.quadraticCurveTo(x-12,h*.42,x,y);ctx.stroke();for(let j=-3;j<=3;j++){ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+j*14,y-44+Math.abs(j)*6,x+j*24,y+Math.abs(j)*19-39);ctx.stroke()}}
 }
 if(n>=6&&n<=8){
 const horizon=h*.49,mid=w*(.68+.08*Math.sin(p*3));
 ctx.fillStyle=n===6?'#221330':'#976846';ctx.beginPath();ctx.moveTo(mid,horizon);ctx.lineTo(w*.95,h);ctx.lineTo(w*.18,h);ctx.closePath();ctx.fill();
 ctx.strokeStyle=n===6?'#ff95c8':'#f3e1b5';ctx.lineWidth=3;ctx.setLineDash([11,16]);ctx.lineDashOffset=-p*215-time*29;ctx.beginPath();ctx.moveTo(mid,horizon);ctx.lineTo(w*.56,h);ctx.stroke()
 }
 ctx.restore()
 }
 if(!reduced){raf=requestAnimationFrame(draw);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!raf)raf=requestAnimationFrame(draw)})}
 film.addEventListener('close',()=>$('#tint').after(cv));
 const tilt=(x,y)=>{if(!reduced&&!$('dialog[open]'))shots.style.transform=`perspective(1100px) rotateY(${x*1.7}deg) rotateX(${-y*1.6}deg) scale(1.035)`};
 screen.addEventListener('pointermove',e=>tilt(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1),{passive:true});
 screen.addEventListener('pointerleave',()=>shots.style.transform='');
 if(window.DeviceOrientationEvent&&!reduced){
 let base=null;
 function orient(e){if(e.gamma==null||e.beta==null)return;base??=e.beta;const clamp=x=>Math.min(1,Math.max(-1,x));tilt(clamp(e.gamma/26),clamp((e.beta-base)/22))}
 const enable=()=>addEventListener('deviceorientation',orient,{passive:true});
 if(typeof DeviceOrientationEvent.requestPermission==='function'){
 const b=document.createElement('button');b.textContent='Activar profundidad';b.className='addFile';$('.radioTop').append(b);
 b.onclick=async()=>{try{if(await DeviceOrientationEvent.requestPermission()==='granted'){enable();b.remove();return}}catch{}b.textContent='Usa el dedo para mover la foto'}
 }else enable()
 }
 window.wind8=i=>{wind=i};
 // Keep sound levels independent of playback and frame timing.
 const soundButton=$('#amb');
 soundButton.setAttribute('aria-label','Activar o desactivar viento, lluvia y sonidos del bosque');
 const original=soundButton.onclick;
 soundButton.onclick=()=>{try{original()}catch{soundButton.textContent='Sin ambiente';soundButton.disabled=true}};
}
