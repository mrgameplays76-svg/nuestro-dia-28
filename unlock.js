"use strict";
const form=document.querySelector('#unlock'), status=document.querySelector('#status');
const decode=s=>typeof Uint8Array.fromBase64==='function'?Uint8Array.fromBase64(s.replace(/-/g,'+').replace(/_/g,'/')):Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'=')),c=>c.charCodeAt(0));
async function unlock(value){
 const btn=form.querySelector('[type=submit]');btn.disabled=true;form.setAttribute('aria-busy','true');
 try{
 status.textContent='Abriendo nuestros recuerdos…';
 const bytes=decode(value.trim());if(bytes.length!==32)throw Error('key');
 const key=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt','encrypt']);
 const response=await fetch('recuerdos.bin');if(!response.ok)throw Error('load');const total=+response.headers.get('Content-Length'),reader=response.body?.getReader();
 let b;
 if(reader){const chunks=[];let size=0,progress=0;while(true){const {done,value}=await reader.read();if(done)break;chunks.push(value);size+=value.length;if(total&&performance.now()-progress>90){progress=performance.now();status.textContent='Reuniendo recuerdos · '+Math.min(100,Math.round(size/total*100))+' %'}}b=new Uint8Array(await new Blob(chunks).arrayBuffer())}
 else b=new Uint8Array(await response.arrayBuffer());
 status.textContent="Descifrando los recuerdos…";
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},key,b.subarray(12));
 const json=await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 const p=JSON.parse(json),urls={};let checkpoint=performance.now()
 for(const path of Object.keys(p.media)){
 const [mime,data]=p.media[path];urls[path]=URL.createObjectURL(new Blob([decode(data)],{type:mime}));delete p.media[path]
 if(performance.now()-checkpoint>14){await new Promise(r=>setTimeout(r,0));checkpoint=performance.now()}
 }
 const info=decode('c6x67mRey4y/tVjsUBNAtP8B2NiW6jmZY++7Lnx0yGolKpF4ug/VJm7QhSMaNkrwskUNcKgWfhMesLXsNt4=');
 [window.dates9,window.names9]=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:info.slice(0,12)},key,info.slice(12))));
 window.assetUrl=s=>urls[s]||s;window.localTracks={};
 history.replaceState(null,'',location.pathname+location.search);
 const d=new DOMParser().parseFromString(p.html,'text/html');
 d.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="town.css"><link rel="stylesheet" href="remake.css"><link rel="stylesheet" href="hogar.css"><link rel="stylesheet" href="universo.css"><link rel="manifest" href="app.webmanifest"><link rel="apple-touch-icon" href="icon192.png">');
 for(const t of d.querySelectorAll('style[data-file]')){t.textContent=p.css[t.dataset.file].replace(/assets\/[a-zA-Z0-9_.-]+/g,s=>urls[s]||s)}
 document.open();document.write('<!doctype html>'+d.documentElement.outerHTML);document.close();
 performance28();prepare(p);
 for(const name of p.order){const s=document.createElement('script');s.textContent=p.scripts[name];document.body.append(s)}
 album();radio28();journey8(key);const ready=music10(key);
 if(typeof instalarHogar==='function'&&window.cabinActions)try{instalarHogar({...window.cabinActions,ready,key})}catch(err){console.error(err)}
 }catch(e){status.textContent='No se pudo abrir. Revisa la clave y la conexión.';btn.disabled=false;form.removeAttribute('aria-busy')}
}
form.onsubmit=e=>{e.preventDefault();unlock(document.querySelector('#key').value)};
if(location.hash.length>1){const v=location.hash.slice(1);document.querySelector('#key').value=v}

function prepare(p){
 const code=p.scripts;
 code['extras.js']=code['extras.js']
 .replace(/const h=\$\('#heading'\);if\(i&&t>\.15\).*?else h\.style\.letterSpacing='';?/,'')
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
 .replace(/if\(v\)\{v\.onloadedmetadata=schedule;v\.onseeked=.*$/m,"if(v){v.loop=true;v.muted=true;v.playsInline=true}else{el.lastChild.firstChild.decoding='async'}")
 .replace(/if\(v&&v\.preload==='none'\).*$/m,'')
 .replace(/if\(v&&Number\.isFinite\(v\.duration\)&&!reduce\).*$/m,'')
 .replace('function draw(){',`let playing28=null
 function video28(i){
 const next=(reduce||document.hidden||window.perf28?.paused)?null:layers[i]?.v
 if(next===playing28)return
 playing28?.pause();playing28=next
 if(next){next.muted=true;next.play().catch(()=>{if(playing28===next)playing28=null})}
 }
 addEventListener('stage28',()=>video28(active))
 function draw(){`)
 .replace('if(i!==active){active=i;', 'if(i!==active){active=i;video28(i);')
 .replace('window.routeGo=go;', 'window.stopTravel28=cancel;window.routeGo=go;')
 .replace(/const token=i=>[^;]+;/,`const token=i=>i===1?'clip-1':i===2?shots[1][0]:shots[i][0];
 for(let i=1;i<shots.length-1;i++)tokens[token(i)]=shots[i][2];
 
 window.isMarked=n=>saved.has(token(n));window.favorites10=()=>[...saved];window.merge10=vals=>{vals.forEach(x=>saved.add(x));try{localStorage.setItem('coni-javier-memories',JSON.stringify([...saved]))}catch{}saveUI()};`)
 .replace("if($('dialog[open]'))return","if($('dialog[open]')||e.target.matches('input,select'))return")
 .replace("#timeline button'", "#timeline button[data-n]'")
 .replace("function resize(){unit=",`function resize(){const position=unit>1?scrollY/unit:0;cancel();unit=`)
 .replace("+'px';schedule()}", "+'px';window.scrollTo({top:position*unit,behavior:'instant'});schedule()}")
 code['story-sound.js']=code['story-sound.js']
 .replace('level(a+(target-a)*p)','level(a+(target-a)*p*p*(3-2*p))')
 .replace('fade(0,450,n)','fade(0,640,n)').replace('fade(volume,600,n)','fade(volume,830,n)')
 .replace('if(!tracks[next])return;', 'if(!tracks[next])return;if(next===i&&next===loaded&&enabled&&!audio.paused&&audio.src===window.localTracks[tracks[next].key]){++epoch;fade(volume,230,epoch);return}')

 .replace("loaded!==next&&!audio.paused","(loaded!==next||audio.src!==window.localTracks[tracks[next].key])&&!audio.paused")
 .replace("i=next;enabled=true;emit();","i=next;enabled=!!window.localTracks[tracks[i].key];emit();")
 .replace("if(loaded!==i){","if(loaded!==i||audio.src!==window.localTracks[tracks[i].key]){")
 .replace("enabled=false;failed=true;emit();return","audio.pause();enabled=false;failed=false;emit();return")
 .replace("touched=true;setup();", "touched=true;if(window.localTracks[tracks[next].key])setup();")
 // Additional tracks share the original three visual moods and the same audio element.
 const music=code['story-sound.js']
 const begin=music.indexOf('async function select(next)'),end=music.indexOf('async function toggle()')
 if(begin>=0&&end>begin){
 const selection=music.slice(begin,end).replaceAll('window.localTracks','sources')
 .replace('select(next){','select(next,extra=null){const sources=extra?{[tracks[next].key]:extra.url}:window.localTracks;')
 .replace('i=next;enabled=', 'external=extra;i=next;enabled=')
 .replace('audio.load()','audio.load();if(extra?.offset>0)audio.currentTime=extra.offset')
 .replaceAll('fade(volume,','fade(volume*(external?.trim??1),')
 code['story-sound.js']=(music.slice(0,begin)+'let external=null;'+selection+music.slice(end))
 .replace('...tracks[i],i,','...tracks[i],...(external?{title:external.title,artist:"Mi biblioteca",extraId:external.id}:{}),i,')
 .replace('gain.connect(analyser);','if(window.eq4)window.eq4(ctx,gain,analyser);else gain.connect(analyser);')
 .replace('if(enabled)level(volume);','if(enabled)level(volume*(external?.trim??1));')
 .replace('if(!enabled)return select(i);','if(!enabled)return select(i,external);')
 }
 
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
 if(window.keepTrack10){window.keepTrack10(file,pending);return}const key=sound.tracks[pending].key,old=tracks[key];
 tracks[key]=URL.createObjectURL(file);
 if(opening.open)opening.close();
 sound.select(pending);if(old)setTimeout(()=>URL.revokeObjectURL(old),1500);
 };
 for(const id of ['#listen','#filmMute'])$(id).addEventListener('click',e=>{
 const s=sound.snapshot();if((!tracks[s.key]&&!s.extraId)||s.failed){e.stopImmediatePropagation();if(window.power3)window.power3();else pick(s.i)}
 },true);
 sound.subscribe(s=>{
 const missing=!tracks[s.key]&&!s.extraId,label=s.failed?'Cambiar audio':missing?'Agregar audio':'Cambiar audio';
 change.textContent=label+' · '+s.mood;
 if(missing||s.failed){
 $('#listen').textContent='▶';$('#listen').setAttribute('aria-label','Reproducir radio');
 $('#mood').textContent=s.failed?'Audio no compatible':s.mood;
 $('#filmMuteText').textContent='Radio 28 FM';$('#filmMute').setAttribute('aria-label','Reproducir radio');
 $('#filmAudioStatus').textContent=s.mood;
 }
 });
}
function journey8(key){
 const css=document.createElement('style');css.textContent="#shots{transition:transform .38s ease-out}#skyline8{position:absolute;inset:0;pointer-events:none;width:100%;height:100%}#filmPlayer #skyline8{z-index:3;opacity:.35}\n#tools #love8{min-width:38px;padding:5px 10px}#love8 span{font-size:20px;background:linear-gradient(to top,#92fabc var(--filled),#ffffff40 var(--filled));background-clip:text;-webkit-background-clip:text;color:transparent}\n#reward8{position:fixed;top:16%;left:50%;transform:translateX(-50%);border:1px solid #d8eec24d;background:#0a2119f5;color:#d3ffcd;box-shadow:0 8px 40px #0003;border-radius:30px;padding:12px 19px;font:14px system-ui;max-width:94vw;width:max-content;z-index:40;pointer-events:none;animation:toast8 .45s both}\n@keyframes toast8{from{opacity:0;translate:0 -14px}}\n#note.hub8,#note.ending8{background:radial-gradient(ellipse at 50% 0%,#1c4137,#081915 64%);padding:clamp(15px,3vw,32px);width:min(94vw,630px)}\n#note .x{z-index:6}#note.hub8 #inside{padding-bottom:0}\n#hTabs{display:flex;justify-content:space-evenly;margin:14px auto;gap:3px;padding:4px;border-radius:24px;background:#05100e88}\n#hTabs button{font-size:clamp(11px,3vw,14px);padding:11px 4px;flex:auto;border-radius:24px;white-space:nowrap}\n#hTabs [aria-pressed=true],#land8 [aria-pressed=true]{background:#d1f2cd;color:#112f24}\n#land8{position:relative;overflow:hidden;border-radius:20px;margin:auto;width:min(100%,450px);height:clamp(320px,48dvh,440px);isolation:isolate;border:1px solid #fff2}\n#land8 svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}\n.pin8{position:absolute;transform:translate(-50%,-50%);background:#071a19e8;border:1px solid #eee9d460;box-shadow:0 3px 15px #0004;border-radius:25px;padding:7px 10px;font-size:clamp(11px,3vw,14px);white-space:nowrap;min-height:40px}\n.pin8 b{margin-right:5px;color:#f8c98d}.pin8:hover{border-color:white}.trail8{stroke-dasharray:1;animation:route8 2.7s ease both}@keyframes route8{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n#site8{font-size:14px;line-height:1.45;margin:16px auto;color:#d3e6d9}\n#inside #site8 p{margin:6px auto 12px}\n#heart8{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:3px;aspect-ratio:1.08;width:min(100%,400px);margin:25px auto 12px;clip-path:polygon(0 21%,5% 9%,15% 2%,28% 1%,40% 5%,50% 16%,60% 5%,72% 1%,85% 2%,95% 9%,100% 21%,99% 40%,93% 56%,82% 72%,50% 100%,18% 72%,7% 56%,1% 40%);background:#a8e3ba}\n#heart8 button{overflow:hidden;min-width:0;min-height:0;background:#296b50;color:#c1e7b6;font-size:22px;position:relative;padding:0}\n#heart8 button:nth-child(7){text-align:right;padding-right:6%}#heart8 button:nth-child(9){text-align:left;padding-left:6%}\n#heart8 button:nth-child(7),#heart8 button:nth-child(9){padding-bottom:46%}\n#heart8 button img,.fly8 img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0;transition:transform .4s}\n#heart8 button:hover img{scale:1.08}#hPage [data-id=\"4\"] img,.fly8[data-id=\"4\"] img{transform:rotate(-90deg) scale(1.15)}\n.badges8{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.badges8 button{border-radius:13px;text-align:left;padding:14px;background:#fff1;font:15px Georgia;line-height:1.4}\n.badges8 button:last-child{grid-column:1/-1;text-align:center}\n.badges8 button[aria-pressed=true]{background:#ceedc51f;color:#d7fbbe;box-shadow:inset 0 0 0 1px #a0ee994d}\n.badges8 small{display:block;font:11px system-ui;margin-top:7px;color:#b0c7b9}\n#clock8{font:clamp(23px,6.5vw,36px) Georgia;font-variant-numeric:tabular-nums;color:#c5edbc}\n.print8{margin:22px auto 5px;padding:10px 10px 15px;color:#2a3b30;background:#fffaea;width:min(85%,275px);box-shadow:0 14px 25px #0005;transform:rotate(-4deg);animation:print8 1s both}\n.print8 img{display:block;width:100%;aspect-ratio:1;object-fit:cover;margin-bottom:10px}.print8 i{font:italic 22px Georgia}\n@keyframes print8{from{opacity:0;transform:rotate(12deg) translateY(-35px)}}\n#note.ending8{background:radial-gradient(ellipse at center top,#143937,#030c10 80%);overflow-x:hidden}\n#sky8{position:relative;width:min(90%,56dvh);aspect-ratio:1.7;margin:2rem auto}\n#sky8 svg{position:absolute;width:100%;height:100%;inset:0;stroke-dasharray:1;animation:route8 1.8s 3.1s both}\n#sky8 i{position:absolute;width:6px;height:6px;border-radius:50%;background:#fffdda;box-shadow:0 0 12px 3px #b6ffd489;transform:translate(-50%,-50%);animation:glint8 1.6s infinite alternate}\n@keyframes glint8{to{opacity:.56;scale:.8}}\n.fly8{width:22%;height:39%;position:absolute;border:3px solid #fff9e4;border-bottom-width:9px;box-shadow:0 6px 18px #0005;opacity:0;transform:translate(-50%,-50%);pointer-events:none}\n#out8{animation:arrive 1s 4s both}#out8 em{color:#b9ecb6}#out8 button{margin:5px}\n@media(max-width:380px){#tools{gap:3px}#tools button{padding:7px}#hTabs button{font-size:10px}.pin8{padding:6px;font-size:10px}}\n@media(orientation:landscape) and (max-height:540px){#tools{top:48px;right:2vw;gap:4px}#tools button{font-size:10px;padding:6px}#intro,#copy{left:4vw;top:52px;bottom:58px;width:53vw}#intro h1,#heading{font-size:clamp(23px,7.5vh,40px);margin:5px 0}#introLine,#story{font-size:13px;line-height:1.25;margin:6px 0}#intro .choices,#copy .choices{display:flex;flex-direction:row;gap:4px;flex-wrap:wrap;margin:4px 0}#intro .choices button,#copy .choices button{font-size:11px;min-height:30px;padding:6px 9px}#screen .portrait .camera{inset:16% 2% 16% 55%}#screen .rot .camera img{width:63dvh;height:40vw}#tint{background:linear-gradient(90deg,#041912ed,transparent)}#deck{bottom:5px}#scrollHint{display:none}#sky8{width:36vw;margin:0 auto}#out8 h2{font-size:24px;margin:8px auto}}\n@media(prefers-reduced-motion:reduce){#sky8 *,#out8,.trail8,.print8,#reward8,#weather i,.dust i{animation:none!important}#shots{transition:none}#skyline8{display:none}}\n#heart8{grid-template-columns:repeat(12,1fr);grid-template-rows:32% 30% 20% 18%;gap:0}\n#heart8 button{box-shadow:inset 0 0 0 1px #0e201c}\n#heart8 button img{inset:1px;height:calc(100% - 2px);width:calc(100% - 2px)}\n#heart8 button:nth-child(1),#heart8 button:nth-child(2){grid-column:span 6}\n#heart8 button:nth-child(3),#heart8 button:nth-child(4),#heart8 button:nth-child(5){grid-column:span 4}\n#heart8 button:nth-child(6){grid-column:1/5;text-align:right;padding-right:8%}\n#heart8 button:nth-child(7){grid-column:5/9;padding:0;text-align:center}\n#heart8 button:nth-child(8){grid-column:9/13;text-align:left;padding-left:8%}\n#heart8 button:nth-child(9){grid-column:1/13;padding:0;text-align:center}\n#heart8 button:nth-child(9) img{width:38%;left:31%;object-position:center 35%}\n#heart8 button:nth-child(6) img{object-position:left 35%}\n#heart8 button:nth-child(8) img{object-position:right 42%}\n#heart8 [data-id=\"4\"] img{scale:1.18}\n#filmPlayer #skyline8{z-index:-1}\n#screen[data-index=\"4\"] #tint{box-shadow:inset 0 0 110px #ffbc7a26}\n#screen[data-index=\"6\"] #tint{box-shadow:inset 0 0 100px #ff51b93b}\n#screen[data-index=\"13\"] #weather i{border-radius:0;box-shadow:3px 3px #baf9d3}\n";css.textContent+="#note.nine{background:radial-gradient(ellipse at 15% 0%,#21453c,#091f1b 80%);color:#f2f4df;width:min(94vw,660px);padding:18px;overflow:auto}\n#world9{padding:10px 0 2px}#world9>.row9{justify-content:flex-start;gap:20px;margin-right:23px}\n#world9 small{font:12px/1.5 system-ui;color:#bdd9c8;letter-spacing:.045em}\n#world9 nav{display:grid;grid-template-columns:repeat(6,1fr);gap:3px;padding:5px;margin:18px 0;border:1px solid #ffffff18;border-radius:20px;background:#0819158a}\n#world9 nav button,.row9 button{padding:11px 5px;font-size:14px;border-radius:16px}\n#world9 nav [aria-pressed=true],#world9 button:hover:not(:disabled){color:#0c2a20;background:#cceac2}\n.row9{display:flex;align-items:center;justify-content:center;gap:9px;flex-wrap:wrap;margin:10px 0}\n#area9 p{font:15px/1.45 system-ui;margin:12px auto}#area9 h2{font:italic clamp(27px,5vw,44px) Georgia}\n#area9 button:disabled{opacity:.63}#world9 button:focus-visible{outline:3px solid #ffe28a}\n.garden9{position:relative;overflow:hidden;background:linear-gradient(#76bdbf,#ffe7a5 55%);border-radius:20px}\n.garden9 svg{display:block;width:100%}.garden9.night9{background:linear-gradient(#162c46,#344663 55%)}\n.night9 svg{filter:saturate(.83) brightness(.78)}.garden9 text{animation:glint8 3s infinite alternate}\n#world9 .bloom9{position:absolute;translate:-50% -50%;font-size:clamp(23px,5vw,35px);padding:0;width:13%;height:17%;background:none;filter:drop-shadow(0 3px 3px #0005);transition:scale .3s}\n#world9 .bloom9:hover{scale:1.17}\n#area9 .paper9{margin:16px auto;max-width:405px;background:repeating-linear-gradient(90deg,#b8a17a 0 2px,#deceb1 2px 5px);border-radius:4px 13px 13px 4px;box-shadow:0 13px 30px #0005;padding:9px 8px 9px 17px;touch-action:none;transform-origin:left}\n.paper9 figure{margin:0;background:#fcf7e9;padding:10px 10px 0;box-shadow:0 0 8px #0003}\n.paper9 figure div{overflow:hidden;background:#e1ddcf;aspect-ratio:1}\n.paper9 img{display:block;width:100%;height:100%;object-fit:contain;cursor:grab}\n.paper9 figcaption{color:#274037;padding:12px 0;font:italic 18px 'Segoe Print','Bradley Hand',cursive;overflow-wrap:anywhere}\n.stars9{height:clamp(230px,38dvh,370px);border-radius:20px;position:relative;background:radial-gradient(ellipse at 30% 95%,#534572,transparent 57%),radial-gradient(ellipse at 75% 27%,#21535f,transparent 50%),#051126;isolation:isolate}\n.stars9:before{content:'';position:absolute;inset:0;background:radial-gradient(#fff9 1px,transparent 1px) 2px 8px/31px 46px,radial-gradient(#fff5 1px,transparent 1px) 12px 18px/57px 35px;z-index:-1}\n#world9 .stars9 button{position:absolute;width:42px;height:42px;font-size:24px;translate:-50% -50%;color:#fff1bd;background:none;text-shadow:0 0 14px #fff;animation:glint8 3s infinite alternate;border-radius:50%}\n#world9 .stars9 button[aria-pressed=true]{outline:1px solid #ffebbf;animation:none;background:#fff3}\n.starView9{display:flex;text-align:left;align-items:center;margin:20px 4px;gap:16px;overflow-wrap:anywhere}\n.starView9 img{width:32%;aspect-ratio:1;object-fit:cover;border-radius:10px;cursor:pointer}\n.starView9 strong{font:24px Georgia}.starView9 small{display:block}\n#new9{display:grid;text-align:left;gap:13px;padding:16px;background:#fff1;border-radius:17px}\n#new9 input{box-sizing:border-box;background:#091e19;border:1px solid #fff3;border-radius:8px;padding:12px;color:white;width:100%;margin-top:6px;font:16px system-ui;color-scheme:dark}#new9 label{min-width:0;font:14px system-ui}\n.games9{display:grid;grid-template-columns:1fr 1fr;gap:10px}.games9 button,.board9 button{border-radius:14px;background:linear-gradient(130deg,#365f4b,#102c2a);border:1px solid #ffffff26;min-width:0;padding:17px 5px;font-size:15px}\n.games9 button:last-child{grid-column:1/-1}.games9 b{display:block;font:32px Georgia;margin-bottom:6px}\n.board9{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;max-width:400px;margin:12px auto}\n.board9 button{aspect-ratio:1;padding:4px;overflow-wrap:anywhere;font-size:clamp(12px,3.6vw,16px)}\n#area9 .board9 button.up9{background:#c7ebbc;color:#123e31;opacity:1}\n.board9.puzzle9{aspect-ratio:1.5;gap:2px;grid-template-rows:repeat(3,1fr)}\n#area9 .puzzle9 button{aspect-ratio:auto;border:none;background-size:300% 300%;border-radius:1px;opacity:1}\n#area9 .puzzle9 button.up9{outline:3px solid #fff39e;z-index:1;background-size:300% 300%}\n.board9.memo9{grid-template-columns:repeat(4,1fr)}#area9 .memo9 button{padding:0;overflow:hidden;opacity:1;font-size:25px}\n.memo9 img{display:block;width:100%;height:100%;object-fit:cover}\n.room9>div:first-child{background:linear-gradient(var(--wall) 0 72%,#986348 72%);height:238px;display:flex;justify-content:space-evenly;align-items:flex-end;position:relative;padding-bottom:22px;border-radius:16px;font-size:clamp(42px,10vw,74px)}\n.room9 i{position:absolute;width:84px;height:80px;top:20px;left:50%;translate:-50%;background:linear-gradient(transparent 46%,#fff 46% 52%,transparent 52%),linear-gradient(90deg,#86c9db 47%,white 47% 53%,#86c9db 53%);border:6px solid white;box-shadow:0 3px 6px #0002}\n@media(max-width:515px){#world9 nav{grid-template-columns:repeat(3,1fr)}#note.nine{padding:11px}#world9>.row9{gap:8px}#area9 .pill{padding:10px;font-size:12px}#world9 small{font-size:11px}.row9{gap:6px}}\n#cinema9[open]{display:grid;place-items:center;width:100vw;height:100dvh;max-width:none;max-height:none;inset:0;margin:0;background:#010805;color:#eeffe4;overflow:hidden;border:none}\n#cinema9 h2{font:italic clamp(36px,9vw,112px) Georgia;text-align:center;z-index:1}\n#cinema9 button{position:absolute;bottom:7%;right:6%;color:white;border:1px solid #fff5;padding:12px 20px;border-radius:30px;z-index:2}\n#montage9,.fire9{position:absolute;inset:0}.fire9 i{position:absolute;width:4px;height:4px;box-shadow:0 0 15px 3px #68c78e;background:#bcffbd;border-radius:100%;animation:rise9 6s ease infinite alternate}\n@keyframes rise9{to{translate:18px -75px;opacity:.3}}\n#montage9 img{position:absolute;inset:10%;width:80%;height:80%;object-fit:contain;opacity:0}\n.event9{color:#ffdfae;font-size:15px}\nbody[data-style9=comic] #heading{font-family:Impact,'Arial Black',sans-serif;font-style:italic;text-shadow:3px 3px #be2644}\nbody[data-style9=comic] #tint:before{content:'';position:absolute;inset:0;background:radial-gradient(#0c193a66 1px,transparent 2px) 0 0/6px 6px;mask-image:linear-gradient(90deg,#000,transparent)}\nbody[data-style9=arcade] #heading,body[data-style9=snow] #heading{font-family:monospace;font-weight:800;font-size:clamp(28px,min(6vw,8vh),86px);text-shadow:3px 3px #104988}\nbody[data-style9=rose] #heading,body[data-style9=rain] #heading{font-style:italic;color:#fff1e4}\nbody[data-style9=neon] #heading{font-family:Arial,sans-serif;font-weight:900;font-style:italic;color:#ffe6ea;text-shadow:0 0 18px #ff489f}\nbody[data-style9=west] #heading{font-family:Rockwell,Georgia,serif;font-weight:700;color:#ffedcd}\nbody[data-style9=comic] #copy button,body[data-style9=arcade] #copy button,body[data-style9=snow] #copy button{border-radius:4px;box-shadow:3px 3px var(--tone)}\nbody[data-style9=west] #copy button{border-radius:6px;border:1px solid #ffdc9c}\nbody[data-style9=neon] #copy button{box-shadow:0 0 14px #ff57b96b}\nbody[data-style9=rose] #copy button{box-shadow:0 0 18px #ffb2cb55}\nbody[data-style9] #line span{background:linear-gradient(90deg,#a7d893,var(--tone));box-shadow:0 0 8px var(--tone)}\nbody[data-style9=arcade] #line span,body[data-style9=snow] #line span{background:repeating-linear-gradient(90deg,var(--tone) 0 8px,transparent 8px 12px)}\nbody.eco9 #weather i:nth-child(even),body.eco9 #particles{display:none}\n@media(prefers-reduced-motion:reduce){.fire9 i,.stars9 button,.garden9 text{animation:none!important}}\nbody[data-style9=rain] #screen:after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 4px 6px at 31% 30%,#dcfaff4d,transparent 75%) 0 0/85px 134px,radial-gradient(ellipse 3px 5px at 63% 20%,#dcfaff66,transparent 70%) 0 0/71px 119px;mask-image:linear-gradient(90deg,transparent,#000);animation:glass9 12s linear infinite}\n@keyframes glass9{to{background-position:0 134px,0 119px}}\nbody[data-style9=rose] #heading{font-family:'Palatino Linotype',Palatino,Georgia,serif;letter-spacing:-.035em}\nbody[data-style9=snow] #copy button{background:#17362c;color:#f8ecc4;border:2px solid #b5dac3}\nbody[data-style9=rain] #copy button{backdrop-filter:blur(9px);border:1px solid #d7e7e488}\nbody[data-style9=west] #line span{background:linear-gradient(90deg,#b97540,#ffe2a5)}\nbody[data-style9=neon] #line span{background:linear-gradient(90deg,#ff72ba,#56ecff)}\nbody[data-style9=rose] #line span{background:linear-gradient(90deg,#ffadcc,#fff1be)}\nbody.eco9 #screen:after{animation:none}\n@media(prefers-reduced-motion:reduce){body[data-style9=rain] #screen:after{animation:none}}\n#note.nine .x{position:absolute;right:10px;top:10px}\n@media(max-width:390px){#world9>.row9{margin-right:40px}#world9>.row9 small{display:none}}\n#world9 .puzzle9 button:hover{background-size:300% 300%}\n#world9 .memo9 button:disabled{opacity:1}\n\n";css.textContent+="#world9 nav{grid-template-columns:repeat(4,1fr);gap:4px}#world9 nav button{min-height:38px;font-size:13px}#world9 .pill{overflow-wrap:anywhere}\n#opening .addFile{display:inline-block;margin:4px;padding:9px 13px}#opening #choose{margin:10px auto}\n#choose button:disabled{opacity:.55}.radioTop small{line-height:1.4}\n.duo10{display:flex;align-items:end;width:23%;position:relative;pointer-events:none}.duo10 svg{width:50%;filter:drop-shadow(0 3px 2px #1224)}\n.duo10 svg+svg{width:44%;transition:translate .6s}.duo10 i{position:absolute;left:44%;top:-20%;color:#ff968d;opacity:0}\n.garden9 .duo10{position:absolute;left:39%;bottom:31%;transition:all .7s;z-index:2;width:17%}\n.garden9 .duo10[data-pose=walk]{animation:hike10 9s infinite alternate ease-in-out}\n.garden9 .duo10[data-pose=walk] svg{animation:steps10 .32s infinite alternate}\n@keyframes hike10{from{left:8%}to{left:75%}}@keyframes steps10{to{translate:0 -4px}}\n.duo10[data-pose=hold] svg+svg{translate:-13% 0}.duo10[data-pose=hug] svg+svg{translate:-43% 0}\n.duo10[data-pose=hug] i{opacity:1}.garden9 .duo10[data-pose=sit]{left:68%;bottom:32%;scale:1 .85}\n.duo10[data-pose=enter]{translate:0 -60%;opacity:0;scale:.4}\n.bench10{position:absolute;left:67%;bottom:33%;height:5%;width:18%;background:#7a4533;box-shadow:0 4px #442519,0 -5px #b17042}\n.season10{position:absolute;bottom:34%;left:7%}\n.home10{border:6px solid #563727;border-radius:12px;overflow:hidden;background:var(--paint);transition:filter .7s}\n.wall10{display:grid;grid-template-columns:repeat(4,1fr);padding:4%;gap:8px;background:repeating-linear-gradient(90deg,transparent 0 18px,#fff1 18px 20px)}\n.wall10 button{background:#442c2b;color:#ffefbf;min-width:0;font-size:clamp(10px,2.5vw,14px);padding:9px 0;border:2px solid #b97a48;border-radius:5px;box-shadow:0 5px #523128}\n.wall10 b{display:block;font:26px Georgia;margin-bottom:4px}\n.floor10{display:flex;align-items:flex-end;justify-content:space-evenly;font-size:clamp(34px,8vw,56px);background:repeating-linear-gradient(#8e5837 0 12px,#62372b 13px 15px);padding:7px}\n.late10{filter:brightness(.74) hue-rotate(23deg)}.late10 b{color:#ffe09a;text-shadow:0 0 12px gold}\n.stats10{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-bottom:16px}.stats10 div{padding:15px 4px;border-radius:14px;background:#d9ffef12;font-size:13px;animation:arrive .6s both}.stats10 b{display:block;font:italic 31px Georgia;color:#e5ecb9}\n.ping10,.spark10{pointer-events:none;position:fixed;z-index:1000;top:35%;left:50%;color:#ff9da5;font-size:24px}.ping10{translate:-50%;background:#071921;color:#ffe9af;border-radius:30px;padding:12px 20px;font:16px Georgia;box-shadow:0 8px 32px #0006}\n.play10 button{margin:5px}.diff10{display:inline-block;position:relative;width:48%;margin:1%}.diff10 img{display:block;width:100%}.diff10 button{position:absolute;font-size:17px;background:none;color:#fce09d;text-shadow:1px 1px 4px #000}\n.bridge10{display:flex;justify-content:center}.bridge10 b{width:14%;background:#ffffff1a;padding:15px 0;margin:3px;border-radius:8px}\n.catch10{position:relative;height:220px;background:#061310;border-radius:16px}.catch10 button{position:absolute;color:#ff959d!important;font-size:24px!important;padding:7px!important}\n.wheel10{width:165px;aspect-ratio:1;margin:16px auto;display:grid;place-items:center;border-radius:50%;background:repeating-conic-gradient(#b25e74 0 45deg,#3a8272 45deg 90deg,#b38d47 90deg 135deg,#45618a 135deg 180deg);transition:transform 1.25s ease-out;font-size:40px}\n#edit10{display:grid;gap:10px}#edit10 input,#edit10 textarea{padding:12px;width:100%;min-width:0;background:#ffffff12;border:1px solid #fff3;border-radius:10px;color:white;font-size:16px}.media10 img,.media10 video{max-width:100%;max-height:42vh;border-radius:14px}\n#area9{overflow-wrap:anywhere}#area9 .info10{font-size:13px;color:#bdd8cc}\n#screen:before,.letter10 #screen:before{position:absolute;inset:0;content:'';pointer-events:none;z-index:4;box-shadow:inset 0 0 #000,inset 0 0 #000;transition:box-shadow .7s}.letter10 #screen:before{box-shadow:inset 0 5vh #000,inset 0 -5vh #000}\n.rainbow10 #weather:after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at bottom,transparent 62%,#c981ef44 63%,#66cfff44 64%,#78ed8144 65%,#ffed9544 66%,#ff798044 67%,transparent 68%);animation:glint8 1.8s alternate}\n.wide10{position:absolute;z-index:12;top:70px;right:4%;border-radius:50%;background:#0008;color:white;width:42px;height:42px;font-size:27px}\n@media(max-width:450px){#world9 nav button{font-size:11px;padding:7px 1px}.wall10{gap:4px}.wall10 button{font-size:9px}.diff10{display:block;width:90%;margin:8px auto}}\n@media(prefers-reduced-motion:reduce){.duo10,.duo10 svg,.stats10 div{animation:none!important;transition:none!important}}\n";document.head.append(css);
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
 scenery8({$,screen,film,sound,reduced,scene});if(key)world9({key,ids,src,shots,seen,badges,complete,hub,scene,reduced,sound});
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
 function fit(){w=cv.width=Math.min(innerWidth,Math.round(960*(window.perf28?.scale||1)),Math.round(1300*innerWidth/innerHeight));h=cv.height=Math.round(innerHeight*w/innerWidth)}
 fit();addEventListener('resize',fit);
 const sparks=Array.from({length:38},()=>[Math.random(),Math.random(),1+Math.random()*2,Math.random()*8]);
 function draw(t){
 raf=0;if(document.hidden||reduced)return;
 raf=requestAnimationFrame(draw);
 if(t-t0<(film.open?42:[100,67,42,32][window.perf28?.level??2]))return;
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
 for(const [x,y,size,offset] of (!inFilm&&window.perf28?.level<2?sparks.slice(0,10):sparks)){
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
 function resume(){
 if(raf)cancelAnimationFrame(raf);raf=0
 if(!reduced&&!document.hidden&&(film.open||!window.perf28?.paused&&window.perf28?.particles!==false))raf=requestAnimationFrame(draw)
 else if(!film.open)ctx.clearRect(0,0,w,h)
 }
 addEventListener('stage28',resume);addEventListener('quality28',()=>{fit();resume()});resume()
 film.addEventListener('close',()=>$('#tint').after(cv));
 const tilt=(x,y)=>{if(!reduced&&!window.perf28?.paused&&window.perf28?.level===3)shots.style.transform=`perspective(1100px) rotateY(${x*1.7}deg) rotateX(${-y*1.6}deg) scale(1.035)`};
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

function calendar9(date=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('es-CL',{timeZone:'America/Santiago',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',hourCycle:'h23'}).formatToParts(date).map(x=>[x.type,+x.value]));
 const {year:y,month:m,day:d,hour:h}=parts;
 const months=Math.max(0,(y-2026)*12+m-7-(d<28?1:0));
 const [his,hers]=window.dates9;
 const special=({'1-1':'Año nuevo','10-31':'Noche de disfraces','12-4':'San Fabián','2-14':'San Valentín',[his]:'Cumpleaños de '+window.names9[0],'7-28':y>2026?'Nuestro aniversario':'Nuestro comienzo',[hers]:'Cumpleaños de '+window.names9[1],'12-25':'Navidad juntos'})[m+'-'+d]||(d===28?'Una flor más':'');
 return {months,special,night:h>=20||h<7,stamp:`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`,kind:[his,hers].includes(m+'-'+d)?'birthday':m+'-'+d}
}
async function vault9(key){
 const db=await new Promise((ok,no)=>{
 const r=indexedDB.open('dia28-private-v9',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);r.onblocked=no
 });
 const tx=(mode,op)=>new Promise((ok,no)=>{
 const t=db.transaction('photos',mode),r=op(t.objectStore('photos'));t.oncomplete=()=>ok(r?.result);t.onabort=()=>no(t.error)
 });
 return {all:()=>tx('readonly',s=>s.getAll()),put:rows=>tx('readwrite',s=>rows.forEach(row=>s.put(row))),seal:async file=>{
 const iv=crypto.getRandomValues(new Uint8Array(12)),id=crypto.randomUUID();
 return {id,iv,body:await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(id)},key,file)}
 },open:row=>crypto.subtle.decrypt({name:'AES-GCM',iv:row.iv,additionalData:new TextEncoder().encode(row.id)},key,row.body)}
}
function base9(data){
 const b=new Uint8Array(data);let raw='';for(let i=0;i<b.length;i+=16384)raw+=String.fromCharCode(...b.subarray(i,i+16384));return btoa(raw)
}
function collection9(key,entries,refresh){
 let store;
 const done=vault9(key).then(async v=>{
 store=v;for(const row of await v.all())await unpack(row,true);
 refresh();return true
 }).catch(()=>false);
 async function unpack(row,add){
 const buffer=await store.open(row);
 const bytes=new Uint8Array(buffer),size=new DataView(buffer).getUint32(0);
 if(size>2048||size+4>=bytes.length)throw Error();
 const meta=JSON.parse(new TextDecoder().decode(bytes.slice(4,4+size)));
 if(!['image/jpeg','image/png','image/webp'].includes(meta.type)||!/^\d{4}-\d\d-\d\d$/.test(meta.date)||typeof meta.title!=='string'||meta.title.length>80)throw Error();
 if(add&&!entries.some(x=>x.uuid===row.id))entries.push({uuid:row.id,title:meta.title,date:meta.date,src:URL.createObjectURL(new Blob([bytes.slice(4+size)],{type:meta.type}))})
 }
 window.receive10=async ([id,iv,data])=>{if(!await done)throw Error();const r={id,iv:decode(iv),body:decode(data).buffer};await unpack(r,false);await store.put([r]);await unpack(r,true);refresh()};
 return async el=>{
 el.innerHTML=`<p>${window.connected10?.()?'Las nuevas fotos se compartirán cifradas con tu pareja.':'Solo en este dispositivo. Para compartir, conecta tu perfil en Los dos antes de agregar la foto.'} Exporta una copia antes de borrar los datos.</p>
 <form id="new9"><label>Foto · JPG, PNG o WebP, hasta 10 MB<input required type="file" accept="image/jpeg,image/png,image/webp"></label><label>Nombre del recuerdo<input required maxlength="80" placeholder="Otra vuelta al sur"></label><label>Fecha<input required type="date" value="${calendar9().stamp}"></label><button class="pill">Guardar en el álbum</button></form>
 <div class="row9"><button class="pill">Exportar copia cifrada</button><button class="pill">Importar copia</button><input hidden type="file" accept=".dia28"></div><p role="status">Abriendo álbum…</p>`;
 const form=el.querySelector('form'),[pic,name,date]=form.querySelectorAll('input'),[save,out,load]=el.querySelectorAll('button'),input=el.querySelector('[hidden]'),msg=el.querySelector('[role=status]');
 const lock=b=>[save,out,load].forEach(x=>x.disabled=b);
 lock(true);form.onsubmit=e=>e.preventDefault();
 if(!await done){msg.textContent='El almacenamiento privado no está disponible en este navegador.';return}
 lock(false);msg.textContent=`Fotos añadidas en este dispositivo · ${entries.length-9}`;
 const work=async fn=>{lock(true);msg.textContent='Preparando…';try{msg.textContent=await fn()}catch{msg.textContent='No se pudo completar. Revisa el archivo, la clave o el espacio disponible.'}finally{lock(false)}};
 form.onsubmit=e=>{e.preventDefault();work(async()=>{
 const f=pic.files[0];if(!f||f.size>10485760||!['image/jpeg','image/png','image/webp'].includes(f.type)||!name.value.trim())return 'Elige una imagen válida y escribe un nombre.';
 const image=new Image();image.src=URL.createObjectURL(f);try{await image.decode()}finally{URL.revokeObjectURL(image.src)}
 const meta=new TextEncoder().encode(JSON.stringify({title:name.value.trim(),date:date.value,type:f.type})),head=new ArrayBuffer(4);new DataView(head).setUint32(0,meta.length);
 const row=await store.seal(await new Blob([head,meta,f]).arrayBuffer());await unpack(row,false);await store.put([row]);await unpack(row,true);form.reset();try{if(await window.sharePhoto10?.(row))return 'Guardado y compartido con tu pareja.'}catch{return 'Guardado solo en este dispositivo. No se pudo compartir.'}return 'Guardado en este navegador.'
 })};
 out.onclick=()=>work(async()=>{
 const rows=await store.all();if(!rows.length)return 'Primero agrega una foto.';
 const a=document.createElement('a');a.download='recuerdos-'+calendar9().stamp+'.dia28';a.href=URL.createObjectURL(new Blob([JSON.stringify(rows.map(r=>[r.id,base9(r.iv),base9(r.body)]))],{type:'application/octet-stream'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);return 'Copia de las fotos añadidas preparada. Conserva la clave por separado.'
 });
 load.onclick=()=>input.click();input.onchange=()=>work(async()=>{
 const file=input.files[0];if(!file)return 'Selecciona una copia .dia28.';
 const rows=JSON.parse(await file.text()).map(([id,iv,body])=>({id,iv:decode(iv),body:decode(body).buffer}));
 for(const row of rows)await unpack(row,false);
 const fresh=rows.filter(r=>!entries.some(e=>e.uuid===r.id));await store.put(fresh);for(const row of fresh)await unpack(row,true);
 input.value='';return `Nuevos recuerdos · ${fresh.length}`
 })
 }
}
function games9({el,entries,read,write,tap,open,win}){
 const secrets=window.relics8;
 const names=['La guantera','Bingo de recuerdos','Puzzle del sur','Nuestra casita','Memorice'];
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const saved=read('games',[]);
 el.innerHTML=`<div class="games9">${names.map((name,i)=>`<button><b>${['✦','▦','◩','⌂','♡'][i]}</b>${name} ${saved.includes(i)?'✓':''}</button>`).join('')}</div>`;
 [...el.querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>play(i));
 function play(i){
 el.innerHTML=`<div class="row9"><button class="pill">‹ Juegos</button><strong>${names[i]}</strong><button class="pill">Reiniciar</button></div><p role="status"></p><div class="board9"></div>`;
 const msg=el.querySelector('p'),board=el.querySelector('.board9'),say=t=>msg.textContent=t;
 const [back,reset]=el.querySelectorAll('button');back.onclick=()=>open(3);reset.onclick=()=>{write('game'+i,null);play(i)};
 const resume=read('game'+i,null),store=v=>write('game'+i,v);
 const finish=t=>{say('✦ '+t);if(!saved.includes(i)){saved.push(i);write('games',saved);win()}tap(35)};
 function grid(arr,click){
 board.innerHTML=arr.map((_,k)=>`<button aria-label="Casilla ${k+1}"></button>`).join('');
 const buttons=[...board.children];buttons.forEach((b,k)=>b.onclick=()=>{tap(10);click(k,b)});return buttons
 }
 if(i===0){
 say('Abre los compartimentos y encuentra la bebida y las gomitas.');
 const {deck,found}=resume||{deck:shuffle(['🔑','🎫',secrets[5][1],'🕶','📷',secrets[3][1],'✉','🎮','🪙']),found:[]};
 const reveal=(b,k)=>{b.textContent=deck[k];b.disabled=true;b.setAttribute('aria-label',deck[k]);b.classList.add('up9')};
 const buttons=grid(deck,(k,b)=>{reveal(b,k);found.push(k);store({deck,found});check()});
 function check(){const hits=[5,3].filter(n=>found.some(k=>deck[k]===secrets[n][1]));if(hits.length===2)finish(secrets[5][2]+' y '+secrets[3][2]);else say((hits.length?secrets[hits[0]][2]+' · 1/2':'Busca la bebida y las gomitas · 0/2'))}
 buttons.forEach((b,k)=>{if(found.includes(k))reveal(b,k);else b.textContent='◇'});check()
 }else if(i===1){
 const {deck,pool,hits,last}=resume||{deck:shuffle([...Array(9).keys()]),pool:shuffle([...Array(9).keys()]),hits:[],last:-1};
 let current=last;
 const draw=document.createElement('button');draw.className='pill';draw.textContent='Sacar recuerdo';board.after(draw);
 const buttons=grid(deck,(k,b)=>{if(deck[k]!==current){say('Busca «'+entries[current].title+'»');return}hits.push(k);current=-1;sync()});
 function sync(){
 const won=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(a=>a.every(k=>hits.includes(k)));
 buttons.forEach((b,k)=>{b.textContent=entries[deck[k]].title;b.setAttribute('aria-label',b.textContent);b.disabled=won||current<0||hits.includes(k);b.classList.toggle('up9',hits.includes(k))});
 draw.disabled=won||current>=0;store({deck,pool,hits,last:current});
 if(won)finish('¡Bingo! Tres recuerdos en línea.');else say(current<0?'Saca un recuerdo y completa una línea.':'Marca «'+entries[current].title+'»')
 }
 draw.onclick=()=>{current=pool.pop();sync()};sync()
 }else if(i===2){
 const tiles=resume||shuffle([...Array(9).keys()]);let pick=-1;board.classList.add('puzzle9');
 const buttons=grid(tiles,(k,b)=>{if(pick<0){pick=k;b.classList.add('up9');return}
 [tiles[pick],tiles[k]]=[tiles[k],tiles[pick]];pick=-1;store(tiles);paint()});
 function paint(){let ok=tiles.every((v,k)=>v===k);buttons.forEach((b,k)=>{let v=tiles[k];b.classList.remove('up9');b.style.backgroundImage=`url("${entries[4].src}")`;b.style.backgroundPosition=`${(v%3)*50}% ${Math.floor(v/3)*50}%`;b.disabled=ok;b.setAttribute('aria-label',`Pieza ${v+1} en posición ${k+1}`)});if(ok)finish('Juntos en el sur');else say('Toca dos piezas para intercambiarlas.')}
 paint()
 }else if(i===3){
 const state=resume||[0,0,0,0],values=[['#ebc6a2','#adceb6','#ccc0dd'],['🛋️','🪑','🛏️'],['🪴','🌻','🌵'],['🐈','🐕','🐇']];
 board.className='room9';board.innerHTML='<div><i></i><span></span><span></span><span></span></div><div class="row9">'+['Pared','Mueble','Planta','Mascota','Guardar'].map(t=>`<button class="pill">${t}</button>`).join('')+'</div>';
 function update(){board.firstChild.style.setProperty('--wall',values[0][state[0]]);board.querySelectorAll('span').forEach((s,k)=>s.textContent=values[k+1][state[k+1]])}
 say('Turno de elegir. Toca cada detalle para cambiarlo.');update();
 board.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{if(k===4){store(state);window.shareItem10?.('room',state);finish('Casita guardada en este dispositivo.');return}state[k]=(state[k]+1)%3;update();store(state);say('¿Qué más le ponemos?')})
 }else{
 const {deck,hits}=resume||{deck:shuffle([0,1,3,4,5,6,0,1,3,4,5,6]),hits:[]};
 let prev=-1,locked=false;board.classList.add('memo9');
 function show(k){let b=buttons[k];b.innerHTML=`<img alt="" src="${entries[deck[k]].src}">`;b.disabled=true;b.setAttribute('aria-label',entries[deck[k]].title)}
 function hide(k){let b=buttons[k];b.textContent='✦';b.disabled=false;b.setAttribute('aria-label',`Carta ${k+1}`)}
 function count(){if(hits.length===12)finish('Seis parejas encontradas');else say(`Encuentra las parejas · ${hits.length/2} de 6`)}
 const buttons=grid(deck,(k,b)=>{if(locked)return;show(k);if(prev<0){prev=k;return}const first=prev;prev=-1;if(deck[first]===deck[k]){hits.push(first,k);store({deck,hits});count()}else{locked=true;setTimeout(()=>{hide(first);hide(k);locked=false},930)}});
 buttons.forEach((b,k)=>hits.includes(k)?show(k):hide(k));count()
 }
 }
}
function world9({key,ids,src,shots,seen,badges,complete,hub,scene,reduced,sound}){
 const $=s=>document.querySelector(s),note=$('#note'),map=$('#mapBtn'),panel=window.panel8;
 const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('nd28-v9-'+k))??d}catch{return d}},write=(k,v)=>{try{localStorage.setItem('nd28-v9-'+k,JSON.stringify(v))}catch{}};
 const tap=(n=14)=>{if(!reduced&&read('vibrate',true))navigator.vibrate?.(n)};
 const entries=ids.map(i=>({id:i,title:shots[i][2],date:shots[i][1]+' · 2026',src:src(i),text:shots[i][4+sound.snapshot().i]}));
 let page=-1,index=0,clear=()=>{};
 index=Math.min(8,Math.max(0,+read("lastPhoto",0)||0));
 const privatePanel=collection9(key,entries,()=>{if(note.open&&[0,1,2].includes(page))open(page)});
 const ten=extras10({key,seen,badges,complete,ids,scene,entries,read,write,note,shots,reduced,sound,open});
 const labels=['Jardín','Álbum','Cielo','Juegos','Añadir','Ajustes','Casita','Los dos'];
 function open(n=0){
 clear();page=n;
 panel(`<div id="world9"><div class="row9"><button class="pill" id="old9">↗ Mapa y logros</button><small>NUESTRO MUNDO</small></div>
 <nav>${labels.map((x,k)=>`<button aria-pressed="${k===n}">${x}</button>`).join('')}</nav><div id="area9"></div></div>`,'nine');
 const area=$('#area9');
 $('#old9').onclick=()=>{clear();page=-1;hub()};
 $('#world9 nav').querySelectorAll('button').forEach((b,k)=>b.onclick=()=>open(k));
 [garden,book,sky,el=>games9({el,entries,read,write,tap,open,win:()=>{}}),privatePanel,options,el=>life10({el,open,read,write,hub,note,entries,scene,tap}),ten.pair.panel,ten.summary][n](area);
 if(n===3){const b=document.createElement('button');b.className='pill';b.textContent='Más juegos · 6';b.onclick=()=>play10({el:area,entries,read,write,back:()=>open(3),notify:t=>{const p=area.querySelector('p');if(p)p.style.color='#ffdf8e'}});area.prepend(b)}
 if(n===0||n===7){const b=document.createElement('button');b.className='pill';b.textContent='Nuestro resumen';b.onclick=()=>open(8);area.append(b)}
 }
 clear=()=>{};note.addEventListener('close',()=>{page=-1;clear()});
 map.textContent='Mundo';map.onclick=()=>open();
 if(typeof remake==='function')try{remake({open,read,write,scene,sound,reduced,map,calendar:calendar9})}catch{document.querySelector('#opening .opening-inner').hidden=false}
 import('./town.js').then(m=>m.start({read,write,map,pair:ten.pair,sound,open,hub,entries,calendar:calendar9,reduced,tap,photo:i=>{index=i;open(1)}})).catch(()=>{map.textContent='Jardín'});
 function garden(el){
 let bed=0; const draw=()=>{
 if(!el.isConnected)return;
 const {months,special,night,kind}=calendar9();
 const blooms=entries.filter(e=>!e.id||seen.has(e.id)),awards=badges.filter(([i])=>i===16?complete():seen.has(i)).length+read('games',[]).length;
 const symbols=['✦','✧','✦','✧','✦','✧','✦','✧','✦','✧','✦','✧','✦','✧'];
 const beds=Math.ceil(blooms.length/12);const offset=12*bed;
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 el.innerHTML=`<h2>${special||'Nuestro jardín'}</h2>
 <div class="garden9 ${night?'night9':''}" data-kind="${kind}"><svg viewBox="0 0 500 345" aria-hidden="true">
 <defs><linearGradient id="hill9" x2="0" y2="1"><stop stop-color="#66996b"/><stop offset="1" stop-color="#14372c"/></linearGradient>
 <g id="tree9"><path d="M0 0V-67" stroke="#6d4937" stroke-width="7"/><path d="M-35-18L0-110 35-18Z" fill="#164d40"/><path d="M0-110L29-38 0-50Z" fill="#39775b"/></g>
 <g id="plant9"><path d="M0 0Q-6-10 0-37M0-4Q-20-10-18-22Q-4-20 0-4M-3-16Q2-33 14-33Q13-20-3-16" fill="#8ed384" stroke="#376a3a" stroke-width="2"/></g>
 </defs><circle cx="393" cy="66" r="32" fill="${night?'#fff6d1':'#ffec9a'}"/>
 ${night?'<circle cx="406" cy="54" r="30" fill="#183649"/>':''}
 <path fill="#6f9292" d="M0 151L108 57 160 115 234 37 339 134 422 92 500 153V238H0Z"/><path fill="#edeedc" d="M182 92L234 37 284 83 236 70 222 83 214 72Z"/>
 <path d="M0 116Q120 220 320 152T500 142V345H0Z" fill="#306457"/>
 ${many(16,i=>`<use href="#tree9" transform="translate(${i*35} ${183+Math.sin(i)*20}) scale(${.46+.22*(i%3)})"/>`)}
 <path fill="url(#hill9)" d="M0 205Q235 141 500 210V345H0Z"/>
 <path d="M240 177Q385 211 125 345H260Q388 211 250 177Z" fill="#e1bc85" opacity=".8"/>
 <g transform="translate(188 86)"><path fill="#873f30" d="M86 10h14v43H86z"/><path fill="#efbd82" d="M0 47L60 0 120 47V106H0Z"/><path fill="#983e39" d="M-14 51L60-11 134 51 124 59 60 9-5 59Z"/>
 <path fill="#583b30" d="M47 106V64h26v42z"/><circle cx="65" cy="84" r="2" fill="gold"/>
 <path stroke="#79523b" stroke-width="3" fill="${night?'#ffdd74':'#def2ee'}" d="M10 61h25v23H10zM85 61h25v23H85z"/><path stroke="#79523b" stroke-width="2" d="M22 61v23m75-23v23M10 72h25m50 0h25"/></g>
 ${many(Math.min(60,months),i=>`<use href="#plant9" transform="translate(${i%2?470-(i%14)*12:24+(i%14)*12} ${228+Math.floor(i/14)*23}) scale(${.77+.15*(i%3)})"/><text x="${(i%2?470-(i%14)*12:24+(i%14)*12)-5}" y="${228+Math.floor(i/14)*23-37*(.77+.15*(i%3))}" fill="#fed197" font-size="13">✿</text>`)}
 ${many(awards,i=>`<text x="${28+i*34}" y="${32+Math.sin(i*.48)*14}" fill="#ffeba5" font-size="24">${symbols[i]}</text>`)}
 ${special?many(13,i=>`<text x="${20+i*38}" y="${75+Math.sin(i)*34}" fill="${kind==='12-25'?'white':'#ff92b5'}" font-size="18">${kind==='12-25'?'❄':kind==='7-28'?'✦':kind==='2-14'?'♥':kind==='birthday'?'★':'✿'}</text>`):''}</svg>
 ${blooms.slice(offset,offset+12).map((e,i)=>`<button class="bloom9" data-entry="${entries.indexOf(e)}" style="left:${9+i%6*16}%;top:${76+Math.floor(i/6)%2*15+Math.sin(i)*3}%;color:${['#ffe689','#ffbed0','#fffcdd'][i%3]}">✿</button>`).join('')}</div>
 ${beds>1?`<button class="pill" id="bed9">Más flores · ${bed+1} / ${beds}</button>`:""}<p>${months} meses · ${blooms.length} flores · ${awards} luces</p><small>Cada mes crece una planta. Cada foto descubierta da una flor y cada logro enciende una luz.</small>
 <div class="row9"><button class="pill">Visitar la casita</button><button class="pill">Ver la ruta</button></div>`;
 if($('#bed9'))$('#bed9').onclick=()=>{bed=(bed+1)%beds;draw()};
 el.querySelectorAll('.bloom9').forEach(b=>{b.setAttribute('aria-label',entries[+b.dataset.entry].title);b.onclick=()=>{index=+b.dataset.entry;open(1)}});
 const [room,road]=el.querySelectorAll('.row9 button');room.onclick=()=>open(6);ten.garden(el);road.onclick=()=>$('#old9').click()
 };
 draw();const id=setInterval(draw,60000);clear=()=>clearInterval(id)
 }
 function book(el){
 let zoom=1,dx=0,dy=0,start;
 el.innerHTML=`<div class="row9"><button class="pill">‹ Anterior</button><span></span><button class="pill">Siguiente ›</button></div><div class="paper9"><figure><div><img draggable="false" alt=""></div><figcaption></figcaption></figure></div><div class="row9"><button class="pill">◉ Revelar</button><button class="pill">Ampliar</button></div><small>Arrastra la foto para moverla. Desliza el borde para cambiar de página.</small>`;
 const [prev,next,reveal,enlarge]=el.querySelectorAll('button'),img=el.querySelector('img'),paper=el.querySelector('.paper9'),fig=el.querySelector('figure'),caption=el.querySelector('figcaption');
 function move(){img.style.transform=`translate(${dx}px,${dy}px) rotate(${entries[index].id===4?-90:0}deg) scale(${zoom})`}
 function render(dir){
 zoom=1;dx=dy=0;enlarge.textContent='Ampliar';const e=entries[index];img.src=e.src;img.alt=e.title;move();
 caption.textContent=e.date+' · '+e.title;el.querySelector('span').textContent=`${index+1} / ${entries.length}`;
 if(e.id)window.visit8(e.id);write('lastPhoto',index);
 if(!reduced&&dir)paper.animate([{transform:`perspective(850px) rotateY(${dir*70}deg)`,opacity:.35},{transform:'perspective(850px) rotateY(0deg)',opacity:1}],{duration:490,easing:'ease-out'});
 tap()
 }
 prev.onclick=()=>{index=(index+entries.length-1)%entries.length;render(-1)};next.onclick=()=>{index=(index+1)%entries.length;render(1)};
 reveal.onclick=()=>{if(!reduced)img.animate([{opacity:.08,filter:'grayscale(1) brightness(1.5)'},{opacity:1,filter:'none'}],{duration:1700});tap(25)};
 enlarge.onclick=()=>{zoom=zoom===1?1.85:1;dx=dy=0;enlarge.textContent=zoom===1?'Ampliar':'Restablecer';move()};
 paper.onpointerdown=e=>{start={x:e.clientX,y:e.clientY,dx,dy,edge:!img.parentElement.contains(e.target)};paper.setPointerCapture(e.pointerId)};
 paper.onpointermove=e=>{if(!start||start.edge)return;const limit=paper.offsetWidth*(zoom>1?.5:.13);dx=Math.max(-limit,Math.min(limit,start.dx+e.clientX-start.x));dy=Math.max(-limit,Math.min(limit,start.dy+e.clientY-start.y));move()};
 paper.onpointerup=e=>{if(start?.edge&&Math.abs(e.clientX-start.x)>36)(e.clientX>start.x?prev:next).click();start=null};paper.onpointercancel=()=>start=null;
 render(0)
 }
 function sky(el){
 el.innerHTML='<div class="stars9"></div><div class="starView9"><img alt=""><div><strong></strong><small></small><p></p></div></div>';
 const stars=el.firstChild;stars.style.height=Math.max(236,Math.ceil(entries.length/4)*65)+'px';
 entries.forEach((entry,k)=>{
 const b=document.createElement('button');b.textContent='✦';b.setAttribute('aria-label',entry.title);b.style.cssText=`left:${13+(k%4)*24+Math.sin(k*1.9)*5}%;top:${(Math.floor(k/4)+.55+.11*Math.cos(k*2.8))*100/Math.ceil(entries.length/4)}%;animation-delay:-${k*.34}s`;
 stars.append(b);b.onclick=()=>{index=k;[...stars.children].forEach(t=>t.setAttribute('aria-pressed',t===b));const img=el.querySelector('img');img.src=entry.src;img.alt=entry.title;img.style.transform=entry.id===4?'rotate(-90deg)':'';el.querySelector('strong').textContent=entry.title;el.querySelector('small').textContent=entry.date;el.querySelector('p').textContent=entry.id?shots[entry.id][4+sound.snapshot().i]:'Abrir en el álbum';img.onclick=()=>open(1);if(entry.id)window.visit8(entry.id);tap()}
 });stars.children[index].click()
 }
 function options(el){
 el.innerHTML=`<p>Tu experiencia</p><div class="row9"><button class="pill">Pantalla completa</button><button class="pill">Vibración</button><button class="pill">Ahorro</button></div><p role="status"></p><button class="pill" id="repeat9">Repetir apertura</button>`;
 const [full,vib,eco,replay]=el.querySelectorAll('button'),msg=el.querySelector('[role=status]');
 const sync=()=>{full.textContent=document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa';eco.textContent='Ahorro de energía '+(document.body.classList.contains('eco9')?'✓':'○');vib.textContent='Vibración '+(read('vibrate',true)?'✓':'○')};
 if(!document.fullscreenEnabled){full.disabled=true;msg.textContent='Para ver a pantalla completa, abre la app desde la pantalla de inicio.'}
 full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();sync()}catch{msg.textContent='Pantalla completa no disponible.'}};
 vib.disabled=!navigator.vibrate||reduced;vib.onclick=()=>{write('vibrate',!read('vibrate',true));tap(24);sync()};
 eco.onclick=()=>{write('eco',document.body.classList.toggle('eco9'));window.perf28?.apply();dispatchEvent(new Event('resize'));sync()};
 replay.onclick=()=>{note.close();intro9(entries,true)};window.perf28?.settings(el);sync()
 }
 const low=read('eco',!!navigator.connection?.saveData);
 document.body.classList.toggle('eco9',!!low);window.perf28?.apply();dispatchEvent(new Event('resize'));
 const previous=window.routeProgress;
 let warm28;window.routeProgress=i=>{previous(i);theme(i);clearTimeout(warm28);warm28=setTimeout(()=>{
 if(window.perf28?.paused||document.body.classList.contains('eco9'))return
 const media=document.querySelectorAll('#shots .camera>*')[i+1]
 if(media?.tagName==='IMG')media.decode?.().catch(()=>{})
 else if(media?.tagName==='VIDEO'&&media.preload==='none')media.preload='metadata'
 },220)};
 function theme(i){document.body.dataset.style9=['green','comic','comic','arcade','rain','rose','neon','west','west','west','west','west','west','snow','green'][i]}
 theme(scene());
 const special=calendar9().special;if(special){const p=document.createElement('small');p.className='event9';p.textContent='✦ '+special;$('#introLine').before(p)}
 let skip=false;
 $('#skip').addEventListener('click',()=>skip=true);$('#resumeJourney').addEventListener('click',()=>skip=true);
 $('#opening').addEventListener('close',()=>{if(!skip&&!reduced&&!note.open&&!document.querySelector("#opening.remake"))intro9(entries)});
}
function intro9(entries,replay=false){
 if(document.querySelector('#cinema9'))return;
 const dialog=document.createElement('dialog'),sound=window.storySound,audio=document.querySelector('#music'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const math=window.relics8[0][3].match(/[\d]+ \+ [\d]+ \+ [\d]+ = [\d]+/)?.[0]||'28';
 dialog.id='cinema9';dialog.setAttribute('aria-label','Apertura');dialog.innerHTML=`<div class="fire9"></div><div id="montage9"></div><h2></h2><button>Omitir apertura</button>`;
 const h=dialog.querySelector('h2'),montage=dialog.querySelector('#montage9'),dust=dialog.firstChild;
 h.textContent=window.names9.join(' & ');
 for(let i=0;i<36;i++){let dot=document.createElement('i');dot.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:-${Math.random()*6}s`;dust.append(dot)}
 for(let i=0;i<9;i++){let img=new Image();img.src=entries[i].src;img.alt='';if(entries[i].id===4)img.style.rotate='-90deg';montage.append(img)}
 const start=performance.now(),offset=audio.currentTime,rate=[1,.86,.95][sound.snapshot().i];let frame,step=-1;
 document.body.append(dialog);dialog.showModal();
 dialog.querySelector('button').onclick=()=>dialog.close();
 dialog.onclose=()=>{cancelAnimationFrame(frame);dialog.remove()};
 function paint(now){
 let elapsed=(now-start)/1000;
 if(!audio.paused&&audio.currentTime>offset)elapsed=Math.max(elapsed-.15,Math.min(elapsed+.15,audio.currentTime-offset));
 const t=elapsed*rate;
 if(t>6.3||reduce&&t>2){dialog.close();return}
 const n=reduce?0:t<1.8?0:t<3.2?1:t<4.1?2:3;
 if(n!==step){step=n;
 if(n===1)h.textContent=math.split(' = ')[0];
 if(n===2)h.textContent='28';
 if(n===3)h.hidden=true;
 if(!reduce)h.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:550,fill:'both'})
 }
 if(n===3){const k=Math.min(8,Math.floor((t-4.1)*4.5));if(montage.dataset.k!==String(k)){montage.dataset.k=k;const img=montage.children[k];img.animate([{opacity:0,scale:.95},{opacity:1,scale:1,offset:.28},{opacity:0,scale:1.06}],{duration:535/rate})}}
 dust.style.opacity=.55+(sound.levels()[3]||0)/580;
 frame=requestAnimationFrame(paint)
 }
 frame=requestAnimationFrame(paint)
}

function db10(name){
 return new Promise((resolve,reject)=>{
 const r=indexedDB.open('dia28-'+name,1);r.onupgradeneeded=()=>r.result.createObjectStore('items',{keyPath:'id'});r.onerror=r.onblocked=reject;
 r.onsuccess=()=>resolve((rows=null)=>new Promise((ok,no)=>{
 const t=r.result.transaction('items',rows?'readwrite':'readonly'),s=t.objectStore('items'),q=rows?rows.forEach(row=>s.put(row)):s.getAll();
 t.oncomplete=()=>ok(q?.result);t.onabort=no
 }))
 })
}
async function audio10(key,packed,one){
 const names=['starting','flower','drive'],out=[];
 let pos=5;
 if(!one&&new TextDecoder().decode(packed.slice(0,pos))!=='N28M1')throw Error();
 for(const id of one?[one]:names){
 const aad=new TextEncoder().encode('nd28-audio-'+id);
 let iv,body;
 if(one){
 iv=crypto.getRandomValues(new Uint8Array(12));body=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad},key,packed)
 }else{
 const n=new DataView(packed).getUint32(pos);pos+=4;if(n<29||pos+n>packed.byteLength)throw Error();
 iv=packed.slice(pos,pos+12);body=packed.slice(pos+12,pos+n);pos+=n
 }
 out.push({id,iv,body})
 }
 if(!one&&pos!==packed.byteLength)throw Error();
 return out
}
async function restore10(key,rows){
 return Promise.all(rows.map(async r=>{
 if(!['starting','flower','drive'].includes(r.id))throw Error();
 const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:r.iv,additionalData:new TextEncoder().encode('nd28-audio-'+r.id)},key,r.body);
 return [r.id,new Blob([raw],{type:'audio/mpeg'})]
 }))
}
async function music10(key){
 const $=s=>document.querySelector(s),sound=window.storySound,tracks=window.localTracks,op=$('#opening'),buttons=[...document.querySelectorAll('#choose button')],hint=$('.prompt28');
 let db;
 const pack=document.createElement('input');pack.type='file';pack.accept='.dia28,application/octet-stream';
 function link(list){
 for(const [id,blob] of list){const last=tracks[id];tracks[id]=URL.createObjectURL(blob);if(last)setTimeout(()=>URL.revokeObjectURL(last),4000)}
 buttons.forEach((b,i)=>{const t=sound.tracks[i];b.querySelector('span').textContent=t.mood+(tracks[t.key]?' · ♫':'')})
 }
 const main=document.createElement('button'),report=document.createElement('small');main.className='addFile';main.textContent='Importar las tres canciones';report.role='status';report.style.display='block';
 $('#choose').after(main);const other=main.cloneNode(true);$('.radioTop').append(other,report);
 const say=s=>{hint.textContent=s;report.textContent=s;window.onPack28?.(s)};
 main.onclick=other.onclick=()=>{pack.value='';pack.click()};
 window.import28=()=>main.click();window.report28=()=>report.textContent;
 const lock=v=>{for(const b of [...buttons,main,other])b.disabled=v};
 async function save(rows,play){
 const list=await restore10(key,rows);
 let saved=false;
 try{if(db){await db(rows);saved=true}}catch{}
 link(list);
 say(saved?'♫ Música guardada en este navegador. Elige un ambiente.':'Solo para esta sesión. Revisa el espacio y los permisos del navegador.');
 if(saved&&Object.keys(tracks).length===3)main.textContent='Reemplazar las tres canciones';
 if(play!==undefined){if(op.open)op.close();sound.select(play)}
 else if(!op.open){const state=sound.snapshot();if(state.enabled&&!state.extraId)sound.select(state.i);else{$('#listen').textContent='▶';$('#listen').setAttribute('aria-label','Reproducir música')}}
 }
 pack.onchange=async()=>{if(!pack.files.length)return;lock(true);try{await save(await audio10(key,await pack.files[0].arrayBuffer()))}catch{say('Elige el archivo Musica-28.dia28 de esta historia.')}finally{lock(false)}};
 window.keepTrack10=async(file,i)=>{try{const rows=await audio10(key,await file.arrayBuffer(),sound.tracks[i].key);await save(rows,i)}catch{say('No se pudo guardar esa canción.')}};
 lock(true);
 try{
 db=await db10('radio10');
 const rows=await db();
 if(rows.length){link(await restore10(key,rows));say(`♫ ${rows.length} de 3 canciones guardadas. Elige un ambiente.`);if(rows.length===3)main.textContent='Reemplazar las tres canciones'}
 else hint.textContent='Importa Musica-28.dia28 una sola vez en este navegador. También puedes elegir un ambiente sin música.'
 }catch{say('No se pudo recuperar la música. Puedes importarla para esta sesión.')}
 finally{lock(false)}
}

function pair10({key,read,write,seen,entries,shots,scene,notify,render}){
 const api='https://oapemhaooqpcsdlbrglm.supabase.co/rest/v1/rpc/day28',pub='sb_publishable_YPu3J7-Bo8sWkS1uKssHiw_8A9VfETi',enc=new TextEncoder();
 let ticket='',role='',lastBeat=0,status='Solo en este dispositivo',busy=false,lastHeart='',peer=null,stamps={},model=[],lastPush='',loaded=false,hearts=0,connected=false;
 const guest=async()=>{const v=decode('KPZIE1DETDX0r5iRrv6Y+CkHOLvBt7klVWmkauCXsN4cH0tItsvRTH8lbbv3o7GvfnCV9lylB+c6KGsqJKovv9WgasJvgHI=');return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:v.slice(0,12)},key,v.slice(12)))};
 async function rpc(item='',payload=null,auth=ticket){
 const r=await fetch(api,{method:'POST',headers:{apikey:pub,'Content-Type':'application/json'},body:JSON.stringify({ticket:auth,item,payload}),referrerPolicy:'no-referrer',signal:AbortSignal.timeout(25000)});
 if(!r.ok)throw Error('sync');return r.json()
 }
 async function crypt(id,v,seal){
 const iv=seal?crypto.getRandomValues(new Uint8Array(12)):decode(v.slice(0,16));
 const param={name:'AES-GCM',iv,additionalData:enc.encode('shared-10/'+id)};
 return seal?base9(iv)+base9(await crypto.subtle.encrypt(param,key,enc.encode(JSON.stringify(v)))):JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt(param,key,decode(v.slice(16)))))
 }
 const put=async(id,v)=>stamps[id]=await rpc(id,await crypt(id,v,true));
 const get=async id=>crypt(id,await rpc(id),false);
 const names=()=>window.names9[role==='j'?1:0];
 function label(msg){status=msg;const el=document.querySelector('#connection10');if(el)el.textContent=msg}
 const state=()=>({seen:[...seen],favorites:window.favorites10?.()||[],games:read('games',[]),where:scene(),heart:hearts,town:window.save12?.()});
 async function poll(){
 if(!role||busy||document.hidden)return;
 busy=true;
 try{
 const {list,now}=await rpc(),other=role==='j'?'c':'j';
 if(!loaded&&list[role]){
 const past=await get(role);
 window.restore12?.(past.town);past.seen.forEach(n=>seen.add(n));window.merge10(past.favorites);write('games',[...new Set([...past.games,...read('games',[])])]);hearts=past.heart||0;
 try{localStorage.setItem('journey-v8',JSON.stringify([...seen]))}catch{}
 window.visit8(scene());
 }
 if(list[other]&&list[other]!==stamps[other]){
 peer=await get(other);window.peer12?.(peer.town);stamps[other]=list[other];
 if(loaded&&peer.heart&&lastHeart!==peer.heart)notify('♥  '+names()+' te mandó un corazón');
 lastHeart=peer.heart
 }
 for(const id of ['room','pet','edit'])if(list[id]&&list[id]!==stamps[id]){
 const val=await get(id);stamps[id]=list[id];if(id==='edit'){model=val;render(model)}else write(id==='room'?'game3':'pet10',val)
 }
 const data=JSON.stringify(state());
 if(lastPush!==data||Date.now()-lastBeat>20000){await put(role,JSON.parse(data));lastPush=data;lastBeat=Date.now()}
 loaded=true;connected=true;
 label((role==='j'?window.names9[0]:window.names9[1])+' · '+(list[other]&&Date.parse(now)-Date.parse(list[other])<46000?names()+' en línea':'Sincronizado'));
 for(const id of Object.keys(list).filter(x=>/^[jc]-/.test(x))){
 if(!entries.some(e=>e.uuid===id.slice(2))&&window.receive10)await window.receive10(await get(id))
 }
 }catch{connected=false;label('Sin sincronizar. Reintentando…')}finally{busy=false}
 }
 setInterval(poll,8500);document.addEventListener('visibilitychange',poll);
 async function connect(auth,want){
 if(role)return;
 label('Conectando…');
 try{const who=await rpc('who',null,auth);if(who!==want)throw Error();role=who;ticket=auth;window.link12?.();await poll()}catch{label('Revisa la llave y la conexión.')}
 }
 function panel(el){
 el.innerHTML=`<h2>Los dos</h2><p id="connection10" role="status"></p><div class="row9"></div><p class="info10"></p>`;
 const row=el.querySelector('.row9'),info=el.querySelector('.info10');label(status);
 const add=(t,fn)=>{const b=document.createElement('button');b.className='pill';b.textContent=t;b.onclick=fn;row.append(b)};
 if(role){
 info.textContent='Compartes tu presencia, progreso y las fotos nuevas. Cierra la sesión recargando la página.';
 add('Enviar ♥',async()=>{if(!loaded||busy){label('Espera a que termine la sincronización.');return}hearts=Date.now();await poll();if(connected)notify('Corazón enviado ♥')});
 add('Actualizar',poll);
 if(peer){info.textContent+=' Favoritos de '+names()+' · '+(peer.favorites.map(f=>shots.find(s=>s[0]===f)?.[2]||shots[1][2]).join(', ')||'ninguno');}
 if(peer)add('Ver su capítulo',()=>{document.querySelector('#note').close();window.routeGo(peer.where)});
 if(role==='j')add('Editar capítulos',()=>editor(el));
 add('Capítulos publicados',()=>viewer(el));
 add('Desconectar',()=>location.reload())
 }else{
 info.textContent='Al conectarte, se compartirán tu presencia, progreso y fotos que agregues desde ahora. Las fotos anteriores quedan locales. La sesión dura hasta recargar.';
 const input=document.createElement('input');input.type='file';input.accept='.txt,text/plain';
 const done=async(a,w)=>{await connect(a,w);if(role&&el.isConnected)panel(el)};
 input.onchange=async()=>{if(input.files[0])await done((await input.files[0].text()).trim(),'j')};
 add('Javier · abrir Editor-28.txt',()=>{input.value='';input.click()});add('Coni',async()=>done(await guest(),'c'));
 if(model.length)add('Capítulos guardados',()=>viewer(el))
 }
 }
 async function viewer(el,i=0){const visible=model.filter(x=>!x.release||x.release<=calendar9().stamp);
 if(!visible.length){el.innerHTML='<p>Todavía no hay capítulos compartidos. Conéctate para actualizar.</p>';return}
 const m=visible[i];el.innerHTML='<h2></h2><p></p><div class="media10"></div><div class="row9"><button class="pill">‹</button><small></small><button class="pill">›</button></div>';
 el.querySelector('h2').textContent=m.title;el.querySelector('p').textContent=m.text;el.querySelector('small').textContent=`${i+1} / ${visible.length}`;
 const [left,right]=el.querySelectorAll('button');left.onclick=()=>viewer(el,(i+visible.length-1)%visible.length);right.onclick=()=>viewer(el,(i+1)%visible.length);
 const area=el.querySelector('.media10');
 if(m.media){area.textContent='Cargando…';try{const file=await get(m.media);show(area,new Blob([decode(file.data)],{type:file.video?'video/mp4':'image/jpeg'}),file.video)}catch{area.textContent='Archivo no disponible.'}}
 else if(m.pic!=null){let img=new Image();img.src=entries[m.pic].src;area.append(img)}
 }
 function show(area,blob,video){
 const node=document.createElement(video?'video':'img');node.src=URL.createObjectURL(blob);if(video){node.muted=true;node.controls=true;node.playsInline=true}
 area.replaceChildren(node);const watcher=new MutationObserver(()=>{if(!node.isConnected){URL.revokeObjectURL(node.src);watcher.disconnect()}});watcher.observe(document.querySelector('#inside'),{childList:true,subtree:true})
 }
 function editor(el){
 let draft=structuredClone(model),selected=-1,files=new Map();
 el.innerHTML=`<h2>Capítulos</h2><div id="list10"></div><form id="edit10"><input required placeholder="Título" maxlength="60"><textarea required maxlength="500" placeholder="Texto del recuerdo"></textarea><input type="file" accept="image/jpeg,image/png,image/webp,video/mp4"><label>Mostrar desde <input type="date"></label><small>Foto o MP4 sin música, hasta 10 MB</small><button class="pill">Vista previa</button></form><div id="prev10" class="media10"></div><div class="row9"><button class="pill" disabled>Guardar borrador</button><button class="pill">Publicar colección</button></div><p role="status"></p>`;
 const form=el.querySelector('form'),[title,txt,file,release]=form.elements,prev=el.querySelector('#prev10'),msg=el.querySelector('[role=status]'),[save,publish]=el.querySelectorAll('.row9 button');
 function list(){
 const parent=el.querySelector('#list10');parent.replaceChildren();
 draft.forEach((m,i)=>{const row=document.createElement('div');row.className='row9';for(const [name,action] of [[m.title,()=>{selected=i;release.value=m.release||"";title.value=m.title;txt.value=m.text;file.value='';save.disabled=true;prev.replaceChildren()}],['↑',()=>move(i,-1)],['↓',()=>move(i,1)]]){const b=document.createElement('button');b.className='pill';b.textContent=name;b.onclick=action;row.append(b)}parent.append(row)})
 }
 function move(i,n){if(!draft[i+n])return;[draft[i],draft[i+n]]=[draft[i+n],draft[i]];selected=-1;form.reset();save.disabled=true;list()}
 form.oninput=()=>save.disabled=true;
 form.onsubmit=e=>{e.preventDefault();const f=file.files[0];if(f&&(f.size>10485760||!['image/jpeg','image/png','image/webp','video/mp4'].includes(f.type))){msg.textContent='Revisa el formato y el tamaño.';return}
 prev.replaceChildren();if(f)show(prev,f,f.type==='video/mp4');const p=document.createElement('p');p.textContent=title.value+' · '+txt.value;prev.append(p);save.disabled=false};
 save.onclick=()=>{const m={...draft[selected],release:release.value,title:title.value,text:txt.value},f=file.files[0];if(f){m.media='v-'+crypto.randomUUID();files.set(m.media,f)}if(selected<0)draft.push(m);else draft[selected]=m;selected=-1;form.reset();prev.replaceChildren();save.disabled=true;list();msg.textContent='Borrador listo para publicar.'};
 publish.onclick=async()=>{if(!draft.length||title.value||txt.value){msg.textContent='Primero guarda el borrador.';return}publish.disabled=true;
 try{for(const [id,f] of files)await put(id,{video:f.type==='video/mp4',data:base9(await f.arrayBuffer())});await put('edit',draft);model=structuredClone(draft);files.clear();render(model);msg.textContent='Colección compartida.'}catch{msg.textContent='No se pudo publicar. Conserva este borrador abierto.'}finally{publish.disabled=false}};
 const backup=document.createElement('button');backup.className='pill';backup.textContent='Exportar colección cifrada';el.append(backup);
 backup.onclick=async()=>{backup.disabled=true;try{
 const contents=[['edit',await rpc('edit')]];if(!contents[0][1]){msg.textContent='Primero publica un capítulo.';return}
 for(const id of new Set(model.map(x=>x.media).filter(Boolean)))contents.push([id,await rpc(id)]);
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(contents)],{type:'application/octet-stream'}));link.download='Capitulos-28.dia28c';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }catch{msg.textContent='No se pudo crear la copia.'}finally{backup.disabled=false}};
 const restore=document.createElement('input');restore.type='file';restore.accept='.dia28c';
 const restoreBtn=document.createElement('button');restoreBtn.className='pill';restoreBtn.textContent='Recuperar como borrador';el.append(restoreBtn);restoreBtn.onclick=()=>restore.click();
 restore.onchange=async()=>{try{const pack=JSON.parse(await restore.files[0].text());const next=await crypt('edit',pack[0][1],false);const tmp=new Map();for(const [id,data] of pack.slice(1)){if(!/^v-[a-f0-9-]{36}$/.test(id))throw Error();const m=await crypt(id,data,false);tmp.set(id,new Blob([decode(m.data)],{type:m.video?'video/mp4':'image/jpeg'}))}
 draft=next;files=tmp;selected=-1;form.reset();save.disabled=true;list();msg.textContent='Borrador recuperado. Revisa antes de publicar.'}catch{msg.textContent='Copia no válida.'}};
 list()
 }
 window.connected10=()=>!!role;window.sharePhoto10=async row=>{if(!role)return false;await put(role+'-'+row.id,[row.id,base9(row.iv),base9(row.body)]);return true};
 window.shareItem10=(k,v)=>{if(role)put(k,v).catch(()=>label('No se guardó en la nube.'))};
 return {panel,viewer,connected:()=>!!role,role:()=>role,api,pub,seal:v=>crypt('live12',v,true),unseal:v=>crypt('live12',v,false),channel:async()=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode('town12/'+await guest())))).map(b=>b.toString(16).padStart(2,'0')).join('')}
}
function play10({el,entries,read,write,back,notify}){
 const games=['¿Nos conocemos?','Tres diferencias','Cruzar juntos','Atrapa corazones','Plantar juntos','Ruleta de citas'];
 el.innerHTML='<div class="games9">'+games.map(x=>`<button>${x}</button>`).join('')+'</div>';
 [...el.querySelectorAll('button')].forEach((b,k)=>b.onclick=()=>run(k));
 function run(k){
 el.innerHTML=`<div class="row9"><button class="pill">‹ Juegos</button><strong>${games[k]}</strong><button class="pill">Repetir</button></div><p role="status"></p><div class="play10"></div>`;
 const [exit,replay]=el.querySelectorAll('button'),area=el.querySelector('.play10'),msg=el.querySelector('p'),say=t=>msg.textContent=t;
 exit.onclick=back;replay.onclick=()=>run(k);
 function btn(label,click){const b=document.createElement('button');b.className='pill';b.textContent=label;b.onclick=()=>click(b);area.append(b);return b}
 function win(t){say('✦ '+t);write('wins10',[...new Set([...read('wins10',[]),k])]);notify('¡Lo lograron!')}
 if(k===0){
 const qs=[['¿Cuál es el color favorito de '+window.names9[1]+'?',['Azul','Verde','Rojo'],1],['¿Qué había en la guantera?',['Chocolates',window.relics8[5][2],'Un llavero'],1],['¿Adónde viajamos en diciembre?',[entries[4].title,'Valdivia','Pucón'],0],['¿Cuándo fue el cine?',['20 AGO','03 OCT',entries[0].date.split(' ·')[0]],2]];
 let i=0,score=0;
 function next(){area.replaceChildren();if(i===qs.length){win(score+' de '+i+' respuestas correctas');return}
 const [q,a,n]=qs[i];say(q);a.forEach((x,j)=>btn(x,()=>{score+=Number(j===n);i++;next()}))}next()
 }else if(k===1){
 say('Toca los tres detalles extra en la segunda foto.');
 area.innerHTML=[0,1].map(()=>`<div class="diff10"><img src="${entries[5].src}" alt="En el sur"></div>`).join('');
 let count=0;['✿','♡','✦'].forEach((x,i)=>{const b=document.createElement('button');b.textContent=x;b.style.cssText=`left:${[12,72,46][i]}%;top:${[45,10,62][i]}%`;b.onclick=()=>{b.disabled=true;b.style.opacity='.2';if(++count===3)win('¡Encontraste los tres!');else say(count+' de 3')};area.lastChild.append(b)})
 }else if(k===2){
 let pos=[0,0];const board=document.createElement('div');area.append(board);
 function draw(){board.innerHTML=pos.map((p,i)=>`<div class="bridge10">${Array.from({length:6},(_,j)=>`<b>${p===j?window.names9[i][0]:j===5?'⌂':j===(i?3:2)?'▥':'·'}</b>`).join('')}</div>`).join('');say('Avancen por turnos. Al llegar a una barrera, el otro tiene que estar a tu lado.')}
 window.names9.forEach((x,i)=>btn(x+' →',()=>{if(pos[i]===5)return;if(pos[i]-pos[1-i]>=2||pos[i]===(i?2:1)&&pos[1-i]<pos[i])return say('Primero avanza con '+window.names9[1-i]);pos[i]++;draw();if(pos.every(p=>p===5)){area.querySelectorAll('button').forEach(b=>b.disabled=true);win('Llegaron juntos a casa')}}));draw()
 }else if(k===3){
 let score=0;const field=document.createElement('div');field.className='catch10';area.append(field);let start;
 btn('Jugar 20 segundos',b=>{b.remove();start=Date.now();const heart=btn('♥',()=>{score++;move()});field.append(heart);
 function move(){heart.style.left=Math.random()*80+'%';heart.style.top=Math.random()*76+'%'}move();
 const t=setInterval(()=>{if(!area.isConnected)return clearInterval(t);const left=Math.ceil((20000-Date.now()+start)/1000);
 if(left<=0){clearInterval(t);heart.remove();write('record10',Math.max(score,read('record10',0)));win(score+' corazones · Récord '+read('record10',0))}else say(left+' s · '+score+' corazones')},200)})
 }else if(k===4){
 let plots=read('plots10',[0,0,0,0,0]);say('Siembren y rieguen cada maceta. Las flores aparecen en el jardín.');
 plots.forEach((v,i)=>btn(['🪴','🌱','🌷'][v],b=>{plots[i]=Math.min(2,plots[i]+1);b.textContent=['🪴','🌱','🌷'][plots[i]];write('plots10',plots);if(plots.every(x=>x===2))win('Jardín completo')}))
 }else{
 const plans=['Picnic con algo verde','Cine y hamburguesas','Una tarde de juegos','Volver al puente del sur','Bingo en casa','Recrear una de nuestras fotos','Cocinar algo juntos','Paseo al atardecer'];
 area.innerHTML='<div class="wheel10">♥</div>';let turns=0;
 btn('Girar',b=>{b.disabled=true;const j=Math.floor(Math.random()*8);area.firstChild.style.transform=`rotate(${++turns*1080-45*j-22.5}deg)`;setTimeout(()=>{say(plans[j]);b.disabled=false},1300)})
 }
 }
}
function duo10(n=0){
 return `<div class="duo10" data-pose="walk">${[0,1].map(i=>`<svg viewBox="0 0 18 29" shape-rendering="crispEdges" aria-hidden="true"><path fill="#251d21" d="${i?'M3 4h2V2h9v2h2v13H2V6h1Z':'M2 3h3V1h8v1h3v2h1v5H2Z'}"/><path fill="#df9d75" d="M4 6h10v7H4zM3 8h12v3H3z"/><path fill="#211b21" d="M4 5h10v2H9V6H7v2H4zM6 8h1v2H6zm6 0h1v2h-1z"/><path fill="#a65549" d="M8 11h3v1H8z"/><path fill="${n===5?i?'#efb2cb':'#995432':n>=7?i?'#d4eaff':'#809064':i?'#eee5d8':'#aa6542'}" d="M4 13h10v2h2v5h-3v2H5v-2H2v-5h2Z"/><path fill="#df9d75" d="M1 19h3v2H1zm14 0h3v2h-3Z"/><path fill="${i?'#7aa2bb':'#343547'}" d="M5 21h8v6h-3v-3H8v3H5z"/><path fill="#211f25" d="M4 27h4v2H4zm6 0h4v2h-4z"/>${i?'<path fill="#211924" d="M2 5h3v13H2zm11 1h3v10h-3Z"/><path fill="#ffbfc4" d="M13 5h3v2h-3z"/>':''}</svg>`).join('')}<i>♥</i></div>`
}
function life10({el,open,read,write,hub,note,entries,scene,tap}){
 const things=[['▣','Película'],['🎮','Consola'],['❄','Refri'],['▧','Fotos'],['♫','Tocadiscos'],['28','Calendario'],['☼','Ventana'],['☾','Descansar']];
 const decor=read('game3',null)||[0,0,0,0],pet=read('pet10',null);
 el.innerHTML=`<div class="home10"><div class="wall10">${things.map(([x,t])=>`<button><b>${x}</b>${t}</button>`).join('')}</div><div class="floor10">${['🛋️','🪑','🛏️'][decor[1]]}${duo10(scene())}${['🪴','🌻','🌵'][decor[2]]}${['🐈','🐕','🐇'].includes(pet?.icon)?pet.icon:''}</div></div><p role="status"></p><div class="row9"><button class="pill">Decorar</button><button class="pill">Mascota</button><button class="pill">Resumen</button></div>`;
 const home=el.firstChild,msg=el.querySelector('p');home.style.setProperty('--paint',['#e8ac83','#87bca3','#b59bca'][decor[0]]);
 function light(night){home.classList.toggle('late10',night);msg.textContent=night?'La casita de noche':'Toca un objeto para explorar.'}
 light(read('dark10',calendar9().night));
 const play=i=>{open(3);document.querySelectorAll('.games9 button')[i].click()};
 const fns=[()=>{note.close();document.querySelector('#startFilm').click()},()=>open(3),()=>play(0),()=>open(1),()=>{note.close();setTimeout(()=>{if(document.querySelector('#playlist').hidden)document.querySelector('#songs').click()},30)},()=>hub(3),()=>{const night=!home.classList.contains('late10');light(night);write('dark10',night)},()=>{light(true);if(document.querySelector('#amb').getAttribute('aria-pressed')!=='true')document.querySelector('#amb').click()},()=>play(3),()=>petPanel(),()=>open(8)];
 el.querySelectorAll('button').forEach((b,i)=>b.onclick=fns[i]);
 function petPanel(){
 const p=read('pet10',null);el.innerHTML='<h2>Una mascota</h2><div class="row9"></div><p></p>';const row=el.querySelector('.row9');
 const save=v=>{write('pet10',v);window.shareItem10?.('pet',v);tap();petPanel()};
 const options=p?['Alimentar','Jugar','Volver a casa']:['🐈','🐕','🐇'];
 el.querySelector('p').textContent=p?`${p.icon} · ${p.love} corazones de cariño`:'Elijan a quién adoptar.';
 options.forEach((x,i)=>{const b=document.createElement('button');b.className='pill';b.textContent=x;b.onclick=()=>!p?save({icon:x,love:1}):i===2?open(6):save({...p,love:p.love+1});row.append(b)})
 }
}
function extras10({key,seen,badges,complete,ids,scene,entries,read,write,note,shots,reduced,sound,open}){
 const $=s=>document.querySelector(s);
 const notify=msg=>{const div=document.createElement('div');div.className='ping10';div.textContent=msg;(note.open?note:document.body).append(div);setTimeout(()=>div.remove(),2600)};
 const pair=pair10({key,read,write,seen,entries,scene,shots,notify,render:()=>notify('Colección actualizada')});
 let start=performance.now(),clicks=0,star='';
 function tick(){
 const now=performance.now();
 if(!document.hidden){write('time10',read('time10',0)+Math.min(15,(now-start)/1000));
 const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'America/Santiago',hour:'2-digit',minute:'2-digit'}).format(new Date());
 if(clock==='22:28'&&star!==calendar9().stamp){star=calendar9().stamp;burst('★');notify('22:28 · Pide un deseo')}}
 start=now
 }
 setInterval(tick,10000);document.addEventListener('visibilitychange',()=>start=performance.now());addEventListener('pagehide',tick);
 function burst(symbol){
 if(reduced)return;for(let i=0;i<23;i++){const s=document.createElement('i');s.className='spark10';s.textContent=symbol;(note.open?note:document.body).append(s);s.animate([{transform:'translate(0,0)'},{transform:`translate(${Math.cos(i*2.4)*33}vw,${Math.sin(i*2.4)*32}vh)`,opacity:0}],{duration:1400+i*22,fill:'both'});setTimeout(()=>s.remove(),2100)}
 }
 function surprise(){if(++clicks===28){clicks=0;burst('♥');notify('28 veces tú');setTimeout(()=>open(8),800)}}
 $('#love8').addEventListener('click',surprise);
 $('#opening').addEventListener('close',()=>{if(calendar9().stamp.endsWith('-28'))setTimeout(()=>burst('✧'),7800)});
 function summary(el){
 tick();const d=Math.max(0,Math.floor((Date.now()-Date.parse('2026-07-28T00:00:00-04:00'))/60000));
 const numbers=[[`${Math.floor(d/1440)} días`,`${Math.floor(d/60)%24} horas y ${d%60} minutos`],[calendar9().months,'meses juntos'],[6,'paradas del mapa'],[entries.length,'fotos del álbum'],[shots.filter((_,i)=>window.isMarked(i)).length,'favoritos'],[badges.filter(([i])=>i===16?complete():seen.has(i)).length,'logros de la historia'],[read('games',[]).length+read('wins10',[]).length,'actividades completadas'],[Math.floor(read('time10',0)/60),'minutos aquí desde la 10.0']];
 el.innerHTML=`<h2>Nuestro resumen</h2><div class="stats10">${numbers.map(([v,l],i)=>`<div style="animation-delay:${i*.12}s"><b>${v}</b>${l}</div>`).join('')}</div><button class="pill">♥</button>`;el.querySelector('button').onclick=surprise
 }
 function garden(el){
 const land=el.querySelector('.garden9');land.insertAdjacentHTML('beforeend',duo10(scene())+'<div class="bench10"></div>');
 const duo=land.querySelector('.duo10');
 const {months,kind}=calendar9();
 if(months>=12||kind==='10-31'||kind==='12-25'){const decor=document.createElement('span');decor.className='season10';decor.textContent=kind==='10-31'?'🎃':kind==='12-25'?'🎄':'🌳';decor.style.fontSize=Math.min(60,24+Math.floor(months/12)*6)+'px';land.append(decor)}
 const nav=document.createElement('div');nav.className='row9';nav.innerHTML=['Pasear','De la mano','Banca','Abrazo','Entrar'].map(t=>`<button class="pill">${t}</button>`).join('');
 land.after(nav);nav.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{duo.dataset.pose=['walk','hold','sit','hug','enter'][i];if(i===4)setTimeout(()=>{if(duo.isConnected)open(6)},reduced?0:730)});
 const flowers=read('plots10',[]).filter(n=>n===2).length;
 if(flowers){const strip=document.createElement('small');strip.textContent='🌷'.repeat(flowers);land.after(strip)}
 }
 const original=window.routeProgress;
 window.routeProgress=i=>{
 original(i);if(reduced)return;
 if(i===5){document.body.classList.add('rainbow10');setTimeout(()=>document.body.classList.remove('rainbow10'),3700)}
 };
 const old=$('#focusBtn');old.addEventListener('click',()=>document.body.classList.toggle('letter10',old.getAttribute('aria-pressed')==='true'));
 const film=$('#filmPlayer');if(document.fullscreenEnabled){const b=document.createElement('button');b.className='wide10';b.textContent='⛶';b.setAttribute('aria-label','Pantalla completa');film.append(b);b.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{b.hidden=true}}}
 return {pair,summary,garden}
}
function performance28(){
 const body=document.body
 const key='nd28-perf-v25'
 let saved={}
 try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const defaults={quality:'auto',fps:'auto',dynamic:true,particles:true,shadow:true,blur:false,meter:false}
 const cfg={...defaults,...saved}
 const low=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4||navigator.connection?.saveData
 let tier=low?1:2,good=0,slow=0,start=0,count=0,timer=0,previous=0,frame=0
 const hud=document.createElement('output');hud.id='meter28';hud.setAttribute('aria-hidden','true');hud.textContent='— FPS'
 const api=window.perf28={level:2,blocked:false,cap:60,paused:false,particles:true}
 let lastPaint=0,paintCount=0,paintHz=0
 api.paint=t=>{
 if(!cfg.meter)return
 if(!lastPaint||t-lastPaint>1800){lastPaint=t;paintCount=0}
 else if(++paintCount&&t-lastPaint>=900){paintHz=Math.round(paintCount*1000/(t-lastPaint));lastPaint=t;paintCount=0}
 }
 function apply(){
 const eco=body.classList.contains('eco9')
 if(document.querySelector('#shots'))document.querySelector('#shots').style.transform='';api.level=eco?0:cfg.quality==='auto'?tier:Number(cfg.quality)
 api.cap=cfg.fps==='auto'?(eco?30:60):Number(cfg.fps)
 api.dynamic=cfg.dynamic;api.particles=cfg.particles;api.scale=cfg.dynamic?[.65,.82,1,1][api.level]:1
 body.dataset.render=api.level
 body.classList.toggle('lowFX28',api.level<2)
 body.classList.toggle('clean28',!cfg.blur||api.level<2)
 body.classList.toggle('still28',!cfg.particles)
 body.classList.toggle('flat28',!cfg.shadow||api.level<2)
 hud.hidden=!cfg.meter
 window.dispatchEvent(new Event('quality28'))
 }
 function sample(t){
 frame=0
 if(document.hidden||(!cfg.meter&&(api.blocked||cfg.quality!=='auto'||performance.now()>timer)))return
 if(!previous||t-previous>650){start=t;count=0}
 else count++
 previous=t
 if(t-start>=950){
 const hz=1000*count/(t-start)
 if(cfg.meter)hud.textContent=(!api.blocked&&document.querySelector('#town12[open]')&&paintHz?paintHz+' FPS · isla':Math.round(hz)+' FPS · navegador')
 if(!api.blocked&&cfg.quality==='auto'&&performance.now()<timer){
 slow=hz<45?slow+1:0;good=hz>56?good+1:0
 if(slow>=1&&tier>0){tier--;slow=good=0;apply()}
 if(good>=5&&tier<2){tier++;slow=good=0;apply()}
 }
 start=t;count=0
 }
 frame=requestAnimationFrame(sample)
 }
 function kick(){timer=performance.now()+1600;if(!frame&&(cfg.meter||cfg.quality==='auto'&&!api.blocked)){previous=0;frame=requestAnimationFrame(sample)}}
 api.kick=kick
 function observe(){
 const front=Array.from(document.querySelectorAll('dialog[open]')).at(-1)
 api.paused=!!front||document.hidden
 api.blocked=document.hidden||!!front&&(front!==document.querySelector('#town12')||!front.querySelector('.veil')?.hidden)
 body.classList.toggle('covered28',api.paused)
 if(cfg.meter&&hud.parentNode!==(front||body))(front||body).append(hud)
 window.dispatchEvent(new Event('stage28'))
 if(cfg.meter)kick()
 }
 const observer=new MutationObserver(observe)
 observer.observe(body,{subtree:true,attributes:true,attributeFilter:['open']})
 api.watch=el=>observer.observe(el,{attributes:true,attributeFilter:['hidden']})
 document.addEventListener('visibilitychange',observe)
 addEventListener('scroll',kick,{passive:true})
 function settings(el){
 const wrap=document.createElement('section');wrap.className='perf28'
 wrap.innerHTML='<h3>Rendimiento</h3>'
 const fields=[['quality','Calidad',{auto:'Automática',0:'Baja',1:'Media',2:'Alta',3:'Ultra'}],['fps','Límite de la isla',{auto:'Automático',30:'30 FPS',60:'60 FPS',120:'120 FPS'}],['dynamic','Resolución dinámica'],['particles','Partículas'],['shadow','Sombras'],['blur','Desenfoque'],['meter','Mostrar FPS']]
 for(const [id,title,items] of fields){
 const label=document.createElement('label');label.textContent=title
 const control=document.createElement(items?'select':'input')
 if(items){for(const [v,t] of Object.entries(items))control.add(new Option(t,v));control.value=cfg[id]}
 else{control.type='checkbox';control.checked=cfg[id]}
 control.onchange=()=>{
 cfg[id]=items?control.value:control.checked
 if(id==='quality'){tier=low?1:2;slow=good=0;body.classList.remove('eco9');const eco=el.querySelectorAll('button')[2];if(eco)eco.textContent='Ahorro de energía ○';try{localStorage.setItem('nd28-v9-eco','false')}catch{}}
 try{localStorage.setItem(key,JSON.stringify(cfg))}catch{}
 apply();observe()
 }
 label.append(control);wrap.append(label)
 }
 const help=document.createElement('p');help.textContent='El ahorro de energía prioriza la calidad baja. Los FPS dependen de la pantalla y del dispositivo.'
 wrap.append(help);el.append(wrap)
 }
 api.settings=settings;api.apply=apply;apply();observe()
}
