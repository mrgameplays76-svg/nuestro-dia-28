'use strict'
// One cycle per frequency. The last item of the previous cycle cannot lead the next one.
function drawFM(pool,used,current,random=Math.random){
 let bag=pool.filter(id=>!used.includes(id)&&id!==current)
 if(!bag.length){used.length=0;bag=pool.filter(id=>id!==current)}
 if(!bag.length)bag=pool
 if(!bag.length)return null
 const id=bag[Math.floor(random()*bag.length)];used.push(id);return id
}
function instalarHogar({open,read,write,scene,sound,reduced,map,calendar,actions,main,op,radio,musicMode,home,ready,key}){
 const d=document,$=s=>d.querySelector(s),audio=$('#music'),film=$('#filmPlayer'),note=$('#note')
 const el=(tag,parent,text='',cl='')=>{const x=d.createElement(tag);x.className=cl;x.textContent=text;parent.append(x);return x}
 const btn=(parent,t,f,cl='')=>{const b=el('button',parent,t,cl);b.type='button';b.onclick=()=>f();return b}
 const room=el('section',op,'','cabin28'),port=el('div',room,'','port28'),stage=el('div',port,'','stage28')
 const photo=el('img',stage);photo.alt='Habitación de madera con vista al río y las montañas de San Fabián';photo.draggable=false;photo.src='casa.webp'
 const bar=el('div',room,'','bar28'),brand=el('div',bar,'','brand28')
 el('small',brand,'J  ✦  C');el('strong',brand,'Nuestro hogar')
 const clock=el('span',bar),nav=el('div',bar,'','nav28')
 const foot=el('div',room,'','foot28'),hint=el('span',foot,'Elige un objeto para explorar')
 const links=el('div',room,'','links28');links.hidden=true
 const link=()=>window.fmLink28?.status()||{}
 let returnRoom=false,lighting=read('cabinLight','auto'),lastDay='',days=0
 function showRoom(){
 musicMode(false);op.classList.add('atHome28');room.hidden=false;main.hidden=true;links.hidden=true;op.scrollTop=0
 if(!op.open)op.showModal();requestAnimationFrame(center);window.refresh3?.()
 d.body.style.overflow='hidden';updateRoom()
 }
 function leave(fn,back=true){
 returnRoom=back;op.close();fn()
 }
 function town(k,fallback=0){leave(()=>window.town28?window.town28(k):open(fallback))}
 function action(i){leave(actions[i],i!==0)}
 function light(){lighting=({auto:'dusk',dusk:'night',night:'day',day:'auto'})[lighting];write('cabinLight',lighting);updateRoom();hint.textContent='Ambiente · '+({auto:'Hora de Chile',night:'Noche',day:'Día',dusk:'Atardecer'})[lighting]}
 const spots=[
 ['Nuestra historia',50,80,26,17,()=>action(0)],
 ['Radio 28 FM',52,49,13,12,()=>openRadio()],
 ['Cine para dos',88,37,16,18,()=>action(3)],
 ['Nuestro mundo',7,38,12,38,()=>action(1)],
 ['Álbum',21,28,12,14,()=>action(2)],
 ['Calendario',31,33,5,10,()=>action(7)],
 ['Computador',25,45,12,10,()=>computer()],
 ['Juegos',89,54,14,9,()=>action(5)],
 ['Mascota',12,72,13,19,()=>town('pet',6)],
 ['Sorpresas',86,88,12,11,()=>town('quests')],
 ['Ambiente',58,25,25,20,light]]
 const pet=el('span',stage,'','pet28')
 const format=new Intl.DateTimeFormat('es-CL',{timeZone:'America/Santiago',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 function updateRoom(){
 if(!op.open||room.hidden||d.hidden)return
 const stamp=calendar().stamp,now=format.format(new Date()),h=Number(now.split(':')[0])
 if(lastDay!==stamp){days=Math.max(0,Math.floor((Date.parse(stamp)-Date.UTC(2026,6,28))/86400000));lastDay=stamp}
 clock.textContent=now+'  ·  '+days+' días juntos'
 stage.dataset.light=stage.dataset.sky==='stars'?'night':lighting==='auto'?(h<7||h>=21?'night':h>=17?'dusk':'day'):lighting
 room.classList.toggle('special28',stamp.endsWith('-28'))
 const a=read('pet10',null);pet.textContent=a&&!a.sleep?a.icon:''
 const l=link();people.textContent=invite>Date.now()?'♥ Radio':l.invite?'Invitación':l.near?'● Los dos':l.who?'Mi perfil':'Conectar'
 }
 function shortcuts(){links.classList.remove('pc3');
 links.dataset.chat='';links.replaceChildren();links.hidden=false
 const title=el('div',links,'','title28');el('strong',title,'Accesos rápidos');btn(title,'Cerrar',()=>links.hidden=true)
 const g=el('div',links,'','grid28')
 for(const [t,,,,,fn] of spots)btn(g,t,()=>{links.hidden=true;fn()})
 for(const [t,fn] of [['Vestidor',()=>town('closet')],['Clima',climate],['Avatares',pose],['Tienda',()=>town('market')],['La casita',()=>town('house',6)],['Cápsulas',()=>town('capsules')],['Nuestro año',()=>action(8)],['Ajustes',()=>action(6)],['Los dos',()=>town('social',7)],['Menú clásico',classic]])btn(g,t,()=>{links.hidden=true;fn()})
 }
 function computer(){
 links.dataset.chat='';links.replaceChildren();links.hidden=false
 links.classList.add('pc3');const title=el('div',links,'','title28');el('strong',title,'Inicio  ·  PC 28');btn(title,'Cerrar',()=>links.hidden=true)
 const g=el('div',links,'','grid28')
 for(const [t,f] of [['✉ Messenger',chat],['▤ Mis documentos',()=>town('capsules')],['♫ Reproductor',()=>openRadio()],['▧ Fotografías',()=>action(2)],['▦ Calendario',()=>action(7)],['◆ Arcade',()=>action(5)],['⚙ Ajustes',()=>action(6)],['Perfil y capítulos',()=>leave(()=>open(7))],['Fotos y respaldos',()=>leave(()=>open(4))],['Personalizar la casa',()=>town('house',6)]])btn(g,t,f)
 }
 for(const [title,x,y,w,h,fn] of spots){
 const b=btn(stage,'',fn,'spot28');b.setAttribute('aria-label',title);b.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%'
 el('span',b,title);b.onfocus=b.onpointerenter=()=>hint.textContent=title
 }
 const people=btn(nav,'Conectar',()=>invite>Date.now()?openRadio(true):town('social',7))
 btn(nav,'Accesos ☰',()=>links.hidden?shortcuts():links.hidden=true)
 const mini=el('div',foot,'','deck28')
 window.power3=()=>power()
 const toggle=btn(mini,'▶',()=>power());toggle.setAttribute('aria-label','Reproducir o pausar radio')
 const tune=btn(mini,'Radio 28 FM',()=>openRadio())
 const next=btn(mini,'▶▶',()=>advance());next.setAttribute('aria-label','Siguiente canción')
 const topBack=btn(op,'‹ Nuestro hogar',showRoom,'toCabin28')
 function classic(){room.hidden=true;op.classList.remove('atHome28');musicMode(false)}
 home.textContent='⌂ Hogar';home.setAttribute('aria-label','Volver al hogar')
 home.onclick=()=>{write('resume28',scene());returnRoom=false;showRoom()}
 main.querySelectorAll('nav button').forEach((b,i)=>{b.onclick=()=>i===4?openRadio():action(i)})
 op.oncancel=e=>{e.preventDefault();if(!links.hidden)links.hidden=true;else if(room.hidden)showRoom();else shortcuts()}
 d.addEventListener('close',e=>{
 if(!returnRoom||e.target===op||e.target.id==='fm28')return
 setTimeout(()=>{if(returnRoom&&!d.querySelector('dialog[open]')){returnRoom=false;showRoom()}},40)
 },true)
 function center(){if(port.clientWidth)port.scrollLeft=Math.max(0,(stage.clientWidth-port.clientWidth)*.51)}
 addEventListener('resize',center,{passive:true})
 const freqs=[['28.0','Nuestra historia',[0,1,2]],['88.5','Vice Nights',[2,0]],['92.3','Los Santos',[]],['96.7','Pixel Love',[0,1]],['101.5','Habitación Verde',[1,2]],['104.8','Carretera al Sur',[2,1,0]],['107.1','Santiago Nights'],['108.0','Corazón 28'],['MIX','Mezcla 28']]
 const headers=['Privada','Synthpop','Hip hop','Electropop','Lo-fi','Country rock','Urbana','Romántica','Todas']
 const discs=['#c6ecac','#fc9aca','#ffb56d','#cba5ff','#a4efbd','#e1c497','#62deeb','#ff998f','#f5df8e']
 const originals=[
 ['a0',1,'Luces del puerto'],['a1',2,'Vuelta a la manzana'],['a2',3,'Un crédito más'],
 ['b0',4,'Lluvia en la ventana'],['b1',5,'Camino de ripio'],['b2',6,'Último tren a Nos'],
 ['c0',7,'Al otro lado del puente'],['c1',4,'Tarde de domingo'],['c2',1,'Neón en el retrovisor'],
 ['d0',2,'Bajo los edificios'],['d1',3,'Partida guardada'],['d2',5,'Rumbo a San Fabián'],
 ['e0',6,'Santiago a medianoche'],['e1',7,'El día veintiocho']
 ].map(([code,n,title])=>({id:'fm-'+code,url:new URL('fm/'+code+'.mp3',d.baseURI).href,title,station:n,artist:'Radio 28 · '+freqs[n][1],mood:[0,2,0,0,1,2,2,1][n]}))
 const dead=new Set()
 const built=sound.tracks.map((t,i)=>({id:t.key,title:t.title,artist:t.artist,mood:i}))
 const extras=new Map(),cache=new Map(),sessions=new Map()
 let station=Math.max(0,Math.min(8,+read('dial3',8)||0)),bag=read('bag28',[]),favorites=read('stars28',[]),history=read('played28',[]),queue=read('queue28',[]),chosen=read('lastFM',''),mode='songs',auto=false,seq=0,loading=true,store=null,live='',voted=false,votePeer=false,invite=0,inviting=0,remoteAt=0,notice='',lastSong='',anim=0
 const find=id=>built.find(t=>t.id===id)||extras.get(id)||originals.find(t=>t.id===id)
 const available=id=>!dead.has(id)&&!!(find(id)?.url||extras.has(id)||window.localTracks[id])
 const library=()=>[...built,...extras.values(),...originals]
 const pool=()=>library().filter(t=>available(t.id)&&(station===8?!!t.url:(t.station??0)===station)).map(t=>t.id)
 const current=()=>{const a=sound.snapshot();return a.extraId||a.key}
 const dialog=el('dialog',d.body);dialog.id='fm28';dialog.setAttribute('aria-label','Radio 28 FM')
 dialog.innerHTML='<div class="fmTop"><strong>Radio 28 <i>FM</i></strong><button class="fmClose" aria-label="Cerrar radio">✕</button></div><div class="receiver"><div class="grille"></div><div class="lcd"><div class="signal"></div><div class="tuning"></div><b></b><small></small><div class="eq"></div></div><div class="grille"></div></div><div class="dial28"></div><div class="keys28"></div><div class="vol28"><label>Volumen <input aria-label="Volumen" type="range" min="0" max="100"></label><span></span></div><div class="info28" role="status"></div><div class="fmTabs"></div><div class="library28"></div><div class="imports28"></div>'
 const q=s=>dialog.querySelector(s),signal=q('.signal'),info=q('.info28'),collection=q('.library28'),eq=q('.eq'),vol=q('input')
 const say=t=>{notice=t;info.textContent=t}
 const msg=t=>{say(t);if(!dialog.open&&op.open)hint.textContent=t;else if(!dialog.open&&$('#town12')?.open&&invite>Date.now())$('#town12 .duo').textContent='♥ Radio'}
 const bars=Array.from({length:22},()=>el('i',eq))
 let painted=0
 function meter(t){
 if(!dialog.open||d.hidden||reduced||audio.paused){anim=0;return}
 if(t-painted>90){const v=sound.levels();bars.forEach((b,i)=>b.style.transform='scaleY('+(.08+(v[i]||0)/280)+')');painted=t}
 anim=requestAnimationFrame(meter)
 }
 function animate(){if(!anim&&dialog.open&&!reduced&&!audio.paused)anim=requestAnimationFrame(meter)}
 q('.fmClose').onclick=()=>dialog.close()
 const dials=freqs.map(([n,t],i)=>{const b=btn(q('.dial28'),n,()=>selectStation(i));el('small',b,t);b.title=t;b.setAttribute('aria-label',n+' FM · '+t);return b})
 const keys=q('.keys28')
 const surprise=btn(q('.fmTop'),'↝ Al azar',()=>{let n=1+Math.floor(Math.random()*7);if(n===station)n=1+n%7;selectStation(n)})
 const float=btn(d.body,'♫',()=>openRadio(),'float3')
 float.setAttribute('aria-label','Abrir Radio 28 FM')
 float.hidden=true
 const syncFloat=()=>{float.hidden=!sound.snapshot().enabled||op.open||dialog.open||!!d.querySelector('dialog[open]')}
 d.addEventListener('close',()=>setTimeout(syncFloat,60),true)
 if(typeof MutationObserver!=='undefined')new MutationObserver(syncFloat).observe(d.body,{subtree:true,attributes:true,attributeFilter:['open']})
 btn(keys,'Anterior',()=>{const id=history.find(x=>x!==current()&&available(x));if(id)play(id);else say('Todavía no hay otra canción en el historial.')})
 const powerButton=btn(keys,'Encender',()=>power(),'power28')
 btn(keys,'Siguiente',()=>advance())
 const star=btn(keys,'♡',()=>{const id=chosen||pool()[0];if(!id||!available(id))return;favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];write('stars28',favorites);render()})
 const tabs=Object.entries({songs:'Emisora',favorites:'Favoritas',queue:'Cola',history:'Historial',duo:'En pareja',web:'En vivo ↗'}).map(([k,t])=>[k,btn(q('.fmTabs'),t,()=>{mode=k;render()})])
 const file=el('input',dialog);file.type='file';file.multiple=true;file.hidden=true;file.accept='audio/*'
 btn(q('.imports28'),'＋ Música privada',()=>{file.value='';file.click()})
 const pack=btn(q('.imports28'),'Importar las tres canciones',()=>window.import28?.())
 audio.loop=false
 const volume=Math.min(1,Math.max(0,read('volFM',.72)));vol.value=Math.round(volume*100);sound.setVolume(volume)
 vol.oninput=()=>{sound.setVolume(+vol.value/100);write('volFM',+vol.value/100);q('.vol28 span').textContent=vol.value+'%'}
 const persist=()=>{write('queue28',queue);write('bag28',bag);write('played28',history);write('lastFM',chosen);write('dial3',station)}
 function status(){
 syncFloat();const a=sound.snapshot(),playing=a.enabled&&!a.failed,t=find(playing?current():chosen)||find(pool()[0])
 const title=t?.title||'Elige tu música';float.textContent='♫  '+title
 q('.tuning').textContent=freqs[station][1]+' · '+headers[station]
 dialog.style.setProperty('--dial',discs[station]);q('.imports28').hidden=station===8||mode==='web';pack.hidden=station!==0
 tune.textContent=title
 q('.lcd b').textContent=title;q('.lcd small').textContent=t?.artist||'Biblioteca del dispositivo'
 signal.textContent=(playing?'● EN EL AIRE':'○ EN PAUSA')+(live?'   /   2 OYENTES':'')+(live==='host'?'   /   DJ':'')
 powerButton.textContent=playing?'Pausar':chosen?'Reanudar':'▶ Play'
 star.textContent=favorites.includes(t?.id)?'♥':'♡';star.setAttribute('aria-label','Marcar o quitar favorita')
 toggle.textContent=playing?'Ⅱ':'▶';tune.textContent=playing?title:'Radio 28 FM'
 q('.vol28 span').textContent=vol.value+'%'
 dials.forEach((b,i)=>b.setAttribute('aria-pressed',i===station))
 tabs.forEach(([k,b])=>b.setAttribute('aria-pressed',k===mode))
 pack.disabled=loading;dialog.classList.toggle('onAir',playing)
 }
 function render(){
 status();if(!dialog.open)return
 collection.replaceChildren()
 if(mode==='duo')return duo()
 if(mode==='web'){
 el('p',collection,'Chile en vivo · La radio de la habitación se pausa al abrir el reproductor oficial en otra pestaña.')
 for(const [name,site] of [['LOS40','los40'],['Radioactiva','radioactiva'],['Futuro','futuro'],['Concierto','concierto'],['Corazón','corazon'],['Imagina','radioimagina']]){
 const a=el('a',collection,name+' ↗','air3');a.href='https://envivo.'+site+'.cl/';a.target='_blank';a.rel='noopener noreferrer'
 a.onclick=()=>{if(live)disconnect('Saliste de la sesión compartida.');++seq;auto=false;if(sound.snapshot().enabled)sound.toggle()}
 }
 return
 }
 const ids=mode==='songs'?pool():mode==='queue'?queue:mode==='history'?history:favorites
 if(!ids.length)el('p',collection,mode==='songs'?'Agrega canciones a esta frecuencia desde tu dispositivo o elige otra emisora.':'Aquí aparecerán tus canciones.')
 ids.forEach((id,i)=>{
 const t=find(id);if(!t)return
 const row=el('div',collection,'','song28')
 const pick=btn(row,t.title,()=>{if(available(id))play(id);else say('Esta pista falta en tu dispositivo.')})
 el('small',pick,t.artist)
 if(id===current()&&sound.snapshot().enabled)pick.classList.add('selected28')
 if(mode==='queue')btn(row,'Quitar',()=>{if(live==='guest')return say('La cola la gestiona el DJ.');queue.splice(i,1);persist();render();broadcast()})
 else btn(row,live==='guest'?'Pedir':'+ Cola',()=>enqueue(id))
 })
 }
 function openRadio(pair=false){if(pair)mode='duo'
 if(!dialog.open)dialog.showModal();syncFloat()
 render();animate()
 if(loading&&station===0)say('Recuperando canciones…')
 else if(!notice)say(pool().length?'Aleatorio · Sin repetir hasta terminar la lista.':'Importa el paquete o agrega tus archivos de audio.')
 }
 window.openFM28=openRadio
 function enqueue(id){
 if(live==='guest'){send({request:id});return say('Solicitud enviada al DJ.')}
 if(!available(id))return say('Falta el archivo en este dispositivo.')
 if(queue.length>=50)return say('La cola admite hasta 50 pistas.')
 queue.push(id);persist();say('Agregada a la cola.');render();broadcast()
 }
 function selectStation(n){
 if(live==='guest')return say('El DJ controla la frecuencia.')
 if(station===n){mode='songs';render();if(!sound.snapshot().enabled)power();return}
 station=n;mode='songs';bag=[];persist();render()
 if(!pool().length){++seq;auto=false;if(sound.snapshot().enabled)sound.toggle();chosen='';persist();render();say('Esta emisora está vacía. Puedes agregarle tus canciones.');return}
 say('Sintonizando '+freqs[n][1]);advance(true)
 }
 async function play(id,remote=false,at=0){
 if(live==='guest'&&!remote)return enqueue(id)
 const t=find(id)
 if(!t||!available(id)){openRadio();return say('Importa esta canción en tu dispositivo para escucharla.')}
 const ticket=++seq
 try{
 const url=t.url||(t.extra?await source(t):null)
 if(ticket!==seq)return
 auto=true;chosen=id
 if(!bag.includes(id))bag.push(id)
 if(audio.ended&&current()===id)audio.currentTime=0
 const task=sound.select(t.mood,url?{id,title:t.title,url}:null)
 await task
 if(ticket!==seq)return
 if(sound.snapshot().failed){auto=false;
 if(t.url&&audio.error&&live!=='guest'){
 dead.add(id);if(pool().length)return advance(true)
 if(station!==8){station=8;if(pool().length)return advance(true)}
 dead.clear();return say('Sin conexión a las pistas. Pulsa Play para reintentar.')
 }
 if(live==='guest')return disconnect('Pulsa Encender y acepta una nueva invitación.');return say('El navegador no pudo reproducirla. Prueba otro archivo o pulsa Encender.')}
 if(at>0&&Number.isFinite(audio.duration))audio.currentTime=Math.min(audio.duration-.05,at)
 say('Aleatorio · '+freqs[station][1]);render();broadcast()
 }catch{auto=false;say('No se pudo abrir el archivo en este dispositivo.')}
 }
 function advance(stationChange=false){
 if(live==='guest'){send({vote:true});voted=true;say('Votaste por saltar esta canción.');return}
 let id
 if(!stationChange)while(queue.length&&!id){const k=queue.shift();if(available(k))id=k}
 if(!id)id=drawFM(pool(),bag,sound.snapshot().enabled||audio.ended?current():null)
 if(!id){openRadio();return say('Agrega música a esta emisora o elige otra frecuencia.')}
 persist();play(id)
 }
 function power(){
 if(live==='guest')return say('El DJ controla la reproducción. Puedes salir desde En pareja.')
 if(sound.snapshot().enabled){++seq;auto=false;sound.toggle();broadcast();return}
 if(!pool().length){station=8;bag=[];mode='songs';render()}
 if(available(chosen)&&pool().includes(chosen)){
 const saved=read('positionFM',null)
 play(chosen,false,!audio.src&&saved?.id===chosen?saved.time:0)
 }else advance()
 }
 audio.addEventListener('ended',()=>{if(live!=='guest'&&auto)advance()})
 function position(){if(audio.currentTime>0&&!audio.ended)write('positionFM',{id:current(),time:audio.currentTime})}
 window.addEventListener('pagehide',position)
 let lastSaved=0
 audio.addEventListener('timeupdate',()=>{if(Date.now()-lastSaved>5000){lastSaved=Date.now();position()}})
 audio.addEventListener('playing',()=>{
 auto=true;chosen=current()
 if(!bag.includes(chosen))bag.push(chosen)
 if(lastSong!==chosen){lastSong=chosen;history=[chosen,...history.filter(k=>k!==chosen)].slice(0,30);voted=votePeer=false}
 persist();render();animate();broadcast()
 })
 sound.subscribe(()=>{status();animate()})
 const enc=new TextEncoder()
 const codec=(id,iv)=>({name:'AES-GCM',iv,additionalData:enc.encode('fm28/'+id)})
 async function seal(id,data){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 return {iv,body:await crypto.subtle.encrypt(codec(id,iv),key,data)}
 }
 const unseal=(id,x)=>crypto.subtle.decrypt(codec(id,x.iv),key,x.body)
 async function source(t){
 if(cache.has(t.id))return cache.get(t.id)
 const data=await unseal(t.id,{iv:t.content.iv,body:await t.content.body.arrayBuffer()})
 const url=URL.createObjectURL(new Blob([data],{type:t.type}))
 for(const [id,old] of cache)if(old!==audio.src){URL.revokeObjectURL(old);cache.delete(id)}
 cache.set(t.id,url);return url
 }
 async function restore(){
 try{
 store=await db10('extrasFM')
 for(const row of await store()){
 try{const meta=JSON.parse(new TextDecoder().decode(await unseal('title'+row.id,row.meta)))
 extras.set(row.id,{...meta,id:row.id,extra:true,content:row.content})}catch{}
 }
 }catch{}
 }
 file.onchange=async()=>{
 const list=[...file.files],n=station
 let imported=0,saved=0
 file.disabled=true
 for(const f of list){
 if(!f.size||f.size>50000000||!audio.canPlayType(f.type))continue
 try{
 say('Preparando música · '+(imported+1)+' de '+list.length)
 const buf=await f.arrayBuffer(),id=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buf)),x=>x.toString(16).padStart(2,'0')).join('')
 const meta={type:f.type,title:f.name.replace(/\.[^.]+$/,'').slice(0,110),artist:'Mi biblioteca',station:n,mood:[0,2,0,0,1,2,2,1,0][n]}
 const row={id,meta:await seal('title'+id,enc.encode(JSON.stringify(meta))),content:await seal(id,buf)}
 row.content.body=new Blob([row.content.body]);extras.set(id,{...meta,id,extra:true,content:row.content});imported++
 if(store){await store([row]);saved++}
 }catch{}
 }
 file.disabled=false;mode='songs';render()
 say(imported+' de '+list.length+' cargadas · '+saved+' guardadas con cifrado en este navegador.'+(list.length>imported?' Prueba MP3 de hasta 50 MB.':''))
 }
 function send(data){window.fmLink28?.send(data)}
 function broadcast(){
 if(live!=='host')return
 send({state:true,id:current(),on:sound.snapshot().enabled,time:audio.currentTime||0,station,queue:queue.slice(0,12)})
 }
 function disconnect(t){
 if(live)send({bye:true})
 live='';inviting=invite=0;voted=votePeer=false;msg(t);render()
 }
 function duo(){
 const l=link()
 el('p',collection,live?(live==='host'?'Tú eres DJ.':'Estás escuchando con tu pareja.'):'Las emisoras originales funcionan sin importar música. Para las canciones privadas, ambos necesitan el mismo archivo.')
 if(live){
 btn(collection,'Dedicar esta canción ♥',()=>{send({love:current()});say('Dedicatoria enviada ♥')})
 btn(collection,'Votar para saltar',()=>{voted=true;send({vote:true});if(live==='host'&&votePeer){votePeer=voted=false;advance()}else say('Tu voto está listo.')})
 if(live==='host')btn(collection,'Ceder el puesto de DJ',()=>{send({handoff:true});live='guest';render()})
 btn(collection,'Salir',()=>disconnect('Volviste a tu radio.'))
 }else if(!l.near){
 btn(collection,'Abrir Los dos',()=>{dialog.close();if($('#town12')?.open)$('#town12 .duo').click();else if(op.open)town('social',7);else window.town28?.('social')})
 }else if(invite>Date.now()){
 btn(collection,'Aceptar invitación',()=>{window.fmLink28.stop();live='guest';invite=0;send({accept:true});say('Conectando a la radio…');render()})
 btn(collection,'Ahora no',()=>{invite=0;send({bye:true});say('Invitación cerrada.');render()})
 }else btn(collection,'Invitar a escuchar',()=>{inviting=Date.now()+60000;send({invite:true});say('Invitación enviada por un minuto.')})
 }
 window.receiveFM28=v=>{
 if(v.chat){receiveChat(v);return}
 if(v.pose){setPose(v.pose,v.x);return}
 if(v.invite&&!live){invite=Date.now()+60000;mode='duo';updateRoom();msg('♥ Invitación a Radio 28 FM · En pareja');render();return}
 if(v.accept&&inviting>Date.now()){inviting=0;window.fmLink28.stop();live='host';broadcast();render();return}
 if(v.bye){live='';inviting=invite=0;msg('Se cerró la sesión en pareja.');render();return}
 if(!live)return
 if(v.handoff&&live==='guest'){live='host';broadcast();render()}
 if(v.love){sessions.get('mail').textContent='♥';receiveChat({chat:'Te dedico '+(find(v.love)?.title||'esta canción')});msg('♥ Te dedicaron '+(find(v.love)?.title||'una canción'))}
 if(v.vote){votePeer=true;msg('Tu pareja quiere saltar la canción.');if(live==='host'&&voted){voted=votePeer=false;advance()}}
 if(live==='host'&&v.request){enqueue(v.request);msg('Pedido · '+(find(v.request)?.title||'Pista no disponible'))}
 if(live!=='guest'||!v.state||!freqs[v.station])return
 station=v.station;queue=v.queue.filter(available);render()
 if(!v.on){if(sound.snapshot().enabled)sound.toggle();return}
 if(!available(v.id)){if(sound.snapshot().enabled)sound.toggle();return disconnect('Falta la canción del DJ en este dispositivo.')}
 if(current()!==v.id||!sound.snapshot().enabled)play(v.id,true,v.time)
 else if(Math.abs(audio.currentTime-v.time)>1.2&&Number.isFinite(audio.duration))audio.currentTime=v.time
 }
 window.onPack28=t=>{say(t);render()}
 Promise.allSettled([ready,restore()]).then(()=>{loading=false;notice='';say(pool().length?'Aleatorio · Sin repetir hasta terminar la lista.':'Importa el paquete o agrega tus archivos de audio.');render()})
 $('#songs')?.addEventListener('click',e=>{e.stopImmediatePropagation();openRadio()},true)
 d.addEventListener('visibilitychange',()=>{if(!d.hidden){updateRoom();animate()}})
 setInterval(()=>{
 if(live&&!link().near)disconnect('Se perdió la conexión con tu pareja.')
 if(live==='host')broadcast()
 if(!d.hidden){updateRoom();if(dialog.open&&mode==='duo'&&!live&&link().near!==sessions.get('near')){sessions.set('near',link().near);render()}}
 },4000)
 init3();showRoom();requestAnimationFrame(center)
 function init3(){
 sessions.set('messages',[])
 sessions.set('weather',read('weather3','clear'));stage.dataset.sky=sessions.get('weather')
 el('div',stage,'','rain3')
 const screen=el('img',stage,'','tv3');screen.alt=''
 const duo=btn(stage,'',pose,'couple3');duo.setAttribute('aria-label','Avatares y gestos')
 for(let i=0;i<2;i++){
 const c=el('canvas',duo);c.width=32;c.height=46
 sessions.set('canvas'+i,c)
 }
 sessions.set('duo',duo)
 stage.addEventListener('click',e=>{
 if(![stage,photo].includes(e.target))return
 const box=stage.getBoundingClientRect()
 const x=Math.max(7,Math.min(93,(e.clientX-box.left)/box.width*100))
 duo.style.left=x+'%';duo.dataset.pose='walk'
 if(link().near)send({pose:'walk',x})
 })
 const mail=btn(nav,'✉',chat,'mail3');mail.setAttribute('aria-label','Messenger');sessions.set('mail',mail)
 sound.subscribe(a=>{duo.classList.toggle('dance3',a.enabled&&!reduced)})
 let last='',i=0
 function refresh(){
 if(!op.open||room.hidden||d.hidden||dialog.open)return
 const looks=window.roomStyle3?.()
 if(looks&&JSON.stringify(looks)!==last){
 last=JSON.stringify(looks)
 for(let j=0;j<2;j++)window.drawRoom3(sessions.get('canvas'+j),looks[j])
 }
 const src=window.roomPhoto3?.(i++%9)
 if(src&&!reduced)screen.src=src
 }
 setInterval(refresh,7500);window.refresh3=refresh
 }
 function climate(){
 const weather={clear:'rain',rain:'stars',stars:'clear'}[stage.dataset.sky]||'clear'
 if(stage.dataset.sky==='stars')lighting=read('cabinLight','auto');stage.dataset.sky=weather;updateRoom();write('weather3',weather)
 hint.textContent=({clear:'Despejado',rain:'Lluvia en el sur',stars:'Noche de estrellas'})[weather]
 
 }
 function setPose(v,x){
 const c=sessions.get('duo');if(!c)return
 if(v==='walk'&&Number.isFinite(x))c.style.left=Math.max(7,Math.min(93,x))+'%'
 if(['hug','dance','sit','walk'].includes(v))c.dataset.pose=v
 }
 function pose(){
 links.dataset.chat='';links.hidden=false;links.replaceChildren();links.classList.remove('pc3')
 const title=el('div',links,'','title28');el('strong',title,'Los dos');btn(title,'Cerrar',()=>links.hidden=true)
 const grid=el('div',links,'','grid28')
 for(const [k,t] of Object.entries({hug:'Abrazarse',dance:'Bailar',sit:'Sentarse',walk:'Pasear'}))btn(grid,t,()=>{links.hidden=true;setPose(k);if(link().near)send({pose:k});hint.textContent='Toca el suelo para caminar'})
 btn(grid,'Vestidor',()=>{links.hidden=true;town('closet')})
 }
 function receiveChat(v){
 if(typeof v.chat!=='string')return
 const list=sessions.get('messages');list.push(['♥',v.chat.slice(0,280)]);if(list.length>60)list.shift()
 if(!links.hidden&&links.dataset.chat==='yes')drawMessages()
 else{sessions.get('mail').textContent='✉ •';hint.textContent='Tienes un mensaje'}
 }
 function drawMessages(){
 const list=sessions.get('list');list.replaceChildren()
 for(const [who,t] of sessions.get('messages'))el('p',list,who+'  ·  '+t)
 list.scrollTop=list.scrollHeight
 }
 function chat(){
 links.dataset.chat='';links.replaceChildren();links.hidden=false;links.dataset.chat='yes';links.classList.add('pc3')
 sessions.get('mail').textContent='✉'
 const title=el('div',links,'','title28');el('strong',title,'Messenger');btn(title,'Cerrar',()=>links.hidden=true)
 const label=el('p',links,link().near?'● En línea · Mensajes de esta sesión':'Conéctense en «Los dos» para conversar.')
 const list=el('div',links,'','messages3');sessions.set('list',list);drawMessages()
 const input=el('input',links);input.placeholder='Escribe algo…';input.maxLength=280
 const submit=()=>{const t=input.value.trim();if(!t)return
 if(!link().near){label.textContent='Tu pareja aún no está conectada.';return}
 send({chat:t});const a=sessions.get('messages');a.push(['Yo',t]);if(a.length>60)a.shift();input.value='';drawMessages()}
 input.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')submit()}
 btn(links,'Enviar',submit);btn(links,'Los dos',()=>town('social',7))
 }

}
