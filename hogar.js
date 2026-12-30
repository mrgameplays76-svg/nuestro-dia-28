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
 let lastPort=null
 function showRoom(){
 musicMode(false);op.classList.add('atHome28');room.hidden=false;main.hidden=true;links.hidden=true;op.scrollTop=0
 if(!op.open)op.showModal();requestAnimationFrame(()=>{if(lastPort==null)center();else {port.scrollLeft=lastPort;measure()}});window.refresh3?.()
 d.body.style.overflow='hidden';updateRoom()
 }
 function leave(fn,back=true){
 lastPort=port.scrollLeft;returnRoom=back;op.close();fn()
 }
 function town(k,fallback=0){if(window.town28)return window.town28(k);leave(()=>open(fallback))}
 function action(i){
 if(window.town28&&[1,2,5,7,8].includes(i))return actions[i]()
 leave(actions[i],i!==0)
 }
 window.beginStory51=()=>{d.getElementById?.("valley1")?.close();returnRoom=false;lastPort=port.scrollLeft;if(op.open)op.close()}
 window.home51=()=>{
 returnRoom=false
 if(!op.open)write('resume28',scene())
 for(const layer of ['#valley1','#fm28','#loft5','.phone4','#town12']){const x=$(layer);if(x?.open)x.close()}
 if(op.open){lastPort=port.scrollLeft;links.hidden=true}
 showRoom()
 }
 function light(){
 const next={day:'dusk',dusk:'night',night:'day'}[stage.dataset.light]||'day'
 if(stage.dataset.sky==='stars'){stage.dataset.sky='clear';write('weather3','clear')}
 lighting=next===stage.dataset.localLight?'auto':next
 write('cabinLight',lighting);updateRoom()
 hint.textContent='Ambiente · '+({auto:'Hora de Chile',night:'Noche',day:'Día',dusk:'Atardecer'})[lighting]
 }
 const spots=[
 ['Nuestra historia',51,79,26,14,()=>action(0)],
 ['Radio 28 FM',52.4,48.5,11,10,()=>openRadio()],
 ['Cine para dos',88.4,36.2,16.8,17,()=>action(3)],
 ['San Fabián',6.3,37,11.8,36,valley],
 ['Álbum',21,28.5,11,14,()=>action(2)],
 ['Calendario',31.3,31.7,5,9,()=>action(7)],
 ['Computador',25.3,46.5,10,11,()=>computer()],
 ['Juegos',88.6,54,10,6.5,()=>action(5)],
 ['Mascota',12.4,72,12,19,()=>town('pet',6)],
 ['Sorpresas',86.6,87,12,10,()=>town(window.save12?.().plaza6?.inbox?.some(x=>!x.opened)?'mail':'quests')],
 ['Ambiente',61.6,20.5,14,14,light]]
 const pet=el('span',stage,'','pet28')
 const format=new Intl.DateTimeFormat('es-CL',{timeZone:'America/Santiago',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 function updateRoom(){
 if(!op.open||room.hidden||d.hidden)return
 const stamp=calendar().stamp,now=format.format(new Date()),h=Number(now.split(':')[0])
 if(lastDay!==stamp){days=Math.max(0,Math.floor((Date.parse(stamp)-Date.UTC(2026,6,28))/86400000));lastDay=stamp}
 clock.textContent=now+'  ·  '+days+' días juntos'
 stage.dataset.localLight=h<7||h>=21?'night':h>=17?'dusk':'day'
 stage.dataset.light=stage.dataset.sky==='stars'?'night':lighting==='auto'?stage.dataset.localLight:lighting
 room.classList.toggle('special28',stamp.endsWith('-28'))
 const a=read('pet10',null);pet.textContent=a&&!a.sleep?a.icon:''
 const l=link();people.textContent=invite>Date.now()?'♥ Radio':l.invite?'Invitación':l.near?'● Los dos':l.who?'Mi perfil':'Conectar'
 }
 function shortcuts(extra=false){links.classList.remove('pc3');
 links.dataset.chat='';links.replaceChildren();links.hidden=false
 const title=el('div',links,'','title28');el('strong',title,extra?'Más opciones':'Accesos rápidos');btn(title,extra?'‹ Volver':'Cerrar',()=>extra?shortcuts():links.hidden=true)
 const g=el('div',links,'','grid28')
 if(!extra){
 const items=[['San Fabián',valley],['La isla',()=>play5.click()],['Pueblo',()=>action(1)],['Arcade',()=>town('games')],['Nuestra historia',()=>action(0)],['Cine para dos',()=>action(3)],['Agenda',()=>window.phone4?.('Agenda')],['Messenger',chat],['Celular',()=>window.phone4?.()],['Árbol',()=>town('tree')],['Más opciones',()=>shortcuts(true)]]
 for(const [t,fn] of items)btn(g,t,()=>{links.hidden=true;fn()})
 return
 }
 for(const [t,,,,,fn] of spots.slice(5))btn(g,t,fn)
 for(const [t,fn] of [['Vestidor',()=>town('closet')],['Clima',climate],['Avatares',pose],['Tienda',()=>town('market')],['La casita',()=>town('house',6)],['Cápsulas',()=>town('capsules')],['Nuestro año',()=>action(8)],['Ajustes',()=>action(6)],['Los dos',()=>town('social',7)],['Menú clásico',classic]])btn(g,t,fn)
 }
 function valley(){
 if(d.getElementById('valley1'))return
 links.hidden=true
 const modal=el('dialog',d.body);modal.id='valley1';modal.setAttribute('aria-label','Nuestro Mundo')
 modal.style.cssText='position:fixed;inset:0;width:100%;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0;background:#16362f;color:#fff6dc'
 const frame=el('iframe',modal);frame.title='Nuestro Mundo · San Fabián'
 // Keep the game independent of the portal's dialog layout and intrinsic iframe height.
 const viewport='position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;height:100dvh!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;box-sizing:border-box!important;overflow:hidden!important;transform:none!important;'
 modal.style.cssText+=';'+viewport
 frame.style.cssText=viewport+'display:block!important;pointer-events:auto!important;'
 frame.tabIndex=0
 const close=btn(modal,'‹ Volver a casa',()=>modal.close())
 close.style.cssText='position:absolute;z-index:2;top:16px;right:16px;padding:14px;border-radius:16px;color:white;background:#14382d'
 const role=link().who||'guest',slot='valley1-'+role
 const post=(valley,value)=>frame.contentWindow?.postMessage({valley,value},location.origin)
 const current=()=>role===(link().who||'guest')&&role!=='guest'?window.isla4:null
 let obscured=false
 const cover=()=>{
 if(!modal.open)return
 const top=d.elementFromPoint(innerWidth/2,innerHeight/2)?.closest('dialog[open]')
 const blocked=!!top&&top!==modal
 if(blocked!==obscured){obscured=blocked;post('covered',blocked)}
 }
 const layers=d.defaultView?new MutationObserver(records=>{
 if(records.some(r=>r.type==='attributes'||[...r.removedNodes,...r.addedNodes].some(n=>n.nodeName==='DIALOG')))cover()
 }):null
 layers?.observe(d.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']})
 const playerState=()=>post('player',{playing:!audio.paused,title:sound.snapshot().title||'Radio 28 FM'})
 audio.addEventListener('playing',playerState);audio.addEventListener('pause',playerState)
 let pulse40=0
 let pendingPhoto=false
 async function saveShot(blob){
 if(pendingPhoto||!(blob instanceof Blob)||blob.type!=='image/png'||blob.size>6000000)return
 pendingPhoto=true
 try{
 const id=Date.now()+'-'+crypto.randomUUID(),data=await seal('postcard/'+id,await blob.arrayBuffer())
 const store=await postcards()
 await store([{id,...data}])
 post('shot','Foto guardada · Solo en este navegador')
 }catch{post('shot','No se pudo guardar. Prueba Descargar.')}
 finally{pendingPhoto=false}
 }
 const partner=value=>value?.layout?post('layout',value.layout):post('partner',value)
 const receive=e=>{
 if(e.source!==frame.contentWindow||e.origin!==location.origin||!modal.open)return
 const {valley,value}=e.data||{},api=current()
 if(valley==='ready'){
 const local=read(slot,null),cloud=api?.state()?.valley1
 post('init',{role:role==='c'?1:0,peer:api?.peer?.()?.valley1?.life?.room,save:cloud?.at>(local?.at||0)?cloud:local})
 close.hidden=true;frame.focus();playerState();if(layers){obscured=false;cover()}
 }else if(valley==='exit')modal.close()
 else if(valley==='position'&&Number.isFinite(value?.x)&&Number.isFinite(value?.y))api?.send({valley1:value})
 else if(valley==='layout'&&value?.items?.length===8)api?.send({valley1:{layout:value}})
 else if(valley==='shot')saveShot(value)
 else if(valley==='postcards')window.phone4?.('Postales')
 else if(valley==='party'){
 clearInterval(pulse40)
 if(value&&!reduced)pulse40=setInterval(()=>{
 if(d.hidden||audio.paused||!modal.open)return
 const data=sound.levels();post('beat',((data[0]||0)+(data[1]||0))/510)
 },125)
 }
 else if(valley==='radio')openRadio()
 else if(valley==='power')power()
 else if(valley==='next'){if(!skipCue(1))advance()}
 else if(valley==='place'&&['games','gallery','cinema','tree','mail','transport','restaurant','atlas','dates','social','plaza','closet','capsules'].includes(value)){
 window.town28?.(value)
 }
 else if(valley==='save'&&value&&Array.isArray(value.decor)){
 const snapshot={at:Date.now(),x:value.x,y:value.y,flowers:value.flowers,decor:value.decor.slice(0,3),zoom:value.zoom,life:value.life}
 write(slot,snapshot)
 if(api){api.state().valley1=snapshot;api.save()}
 }
 }
 modal.onclose=()=>{
 layers?.disconnect();clearInterval(pulse40);audio.removeEventListener('playing',playerState);audio.removeEventListener('pause',playerState);current()?.send({valley1:null});window.removeEventListener('message',receive)
 if(window.partnerValley1===partner)delete window.partnerValley1
 modal.remove();if(op.open)menu52.focus({preventScroll:true})
 }
 window.partnerValley1=partner;window.addEventListener('message',receive)
 frame.src='./mundo/index.html?v=401';modal.showModal()
 }
 function computer(){
 links.dataset.chat='';links.replaceChildren();links.hidden=false
 links.classList.add('pc3');const title=el('div',links,'','title28');el('strong',title,'Inicio  ·  PC 28');btn(title,'Cerrar',()=>links.hidden=true)
 const g=el('div',links,'','grid28')
 for(const [t,f] of [['✉ Messenger',chat],...['Fotolog','Paint','Notas','Papelera','Citas','Carpetas','Listas'].map(t=>[t,()=>window.phone4?.(t)]),['▤ Mis documentos',()=>town('capsules')],['♫ Reproductor',()=>openRadio()],['▧ Fotografías',()=>action(2)],['▦ Calendario',()=>action(7)],['◆ Arcade',()=>action(5)],['⚙ Ajustes',()=>action(6)],['Perfil y capítulos',()=>leave(()=>open(7))],['Fotos y respaldos',()=>leave(()=>open(4))],['Personalizar la casa',()=>town('house',6)]])btn(g,t,f)
 }
 for(const [title,x,y,w,h,fn] of spots){
 const b=btn(stage,'',fn,'spot28');b.setAttribute('aria-label',title);b.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%'
 el('span',b,title)
 b.onfocus=()=>{if(b.matches(':focus-visible'))b.scrollIntoView({block:'nearest',inline:'center'})}
 }
 const play5=btn(foot,'Jugar',async()=>{
 if(!window.isla4){hint.textContent='Preparando la isla…';return}
 play5.disabled=true
 try{const {enter}=await import('./loft.js');if(op.open&&room.hidden===false)enter({api:window.isla4,names:window.names9,night:calendar().night,reduced,day:()=>calendar().stamp,op})}
 catch(err){console.error(err);hint.textContent='No se pudo abrir. Vuelve a intentar.'}
 finally{play5.disabled=false}
 },'play5')
 const people=btn(nav,'Conectar',()=>invite>Date.now()?openRadio(true):town('social',7))
 const menu52=btn(nav,'Menú',()=>links.hidden?shortcuts():links.hidden=true)
 if(d.defaultView){
 links.id='menu52';menu52.setAttribute('aria-controls',links.id)
 const syncMenu=()=>{menu52.setAttribute('aria-expanded',String(!links.hidden));if(!links.hidden)links.scrollTop=0}
 new MutationObserver(syncMenu).observe(links,{attributes:true,attributeFilter:['hidden'],childList:true});syncMenu()
 }
 const mini=el('div',foot,'','deck28')
 window.power3=()=>power()
 const toggle=btn(mini,'▶︎',()=>power());toggle.setAttribute('aria-label','Reproducir o pausar radio')
 const tune=btn(mini,'Radio 28 FM',()=>openRadio())
 const next=btn(mini,'»',()=>{if(!skipCue(1))advance()});next.setAttribute('aria-label','Siguiente canción')
 const dock=el('div',foot,'','dock40')
 dock.setAttribute('role','navigation');dock.setAttribute('aria-label','Secciones')
 for(const [name,icon,fn] of [['Inicio','⌂',()=>{links.hidden=true;center()}],['Mundo','◈',valley],['Recuerdos','▧',()=>town('gallery',2)],['Radio','♫',()=>openRadio()]]){
 const tab=btn(dock,name,()=>{links.hidden=true;fn()})
 const mark=el('b',tab,icon);mark.setAttribute('aria-hidden','true')
 }
 const agenda=btn(nav,'Agenda',()=>window.phone4?.('Agenda'),'agenda40')
 const topBack=btn(op,'‹ Nuestro hogar',showRoom,'toCabin28')
 function classic(){links.hidden=true;room.hidden=true;op.classList.remove('atHome28');musicMode(false)}
 home.textContent='⌂ Hogar';home.setAttribute('aria-label','Volver al hogar')
 home.onclick=window.home51
 main.querySelectorAll('nav button').forEach((b,i)=>{b.onclick=()=>i===4?openRadio():action(i)})
 op.oncancel=e=>{e.preventDefault();if(!links.hidden)links.hidden=true;else if(room.hidden)showRoom()}
 d.addEventListener('close',e=>{
 if(!returnRoom||e.target===op||e.target.id==='fm28')return
 setTimeout(()=>{if(returnRoom&&!d.querySelector('dialog[open]')){returnRoom=false;showRoom()}},40)
 },true)
 const zones=el('div',room,'','zones52')
 const zoneButtons=['Escritorio','Sala','Cine'].map((t,i)=>btn(zones,t,()=>pan(i)))
 let zone=1,pending=false
 function measure(){
 pending=false
 const range=stage.clientWidth-port.clientWidth
 zones.hidden=!(range>30)
 const i=range>30?Math.round(port.scrollLeft/range*2):1
 zone=Math.max(0,Math.min(2,i))
 zoneButtons.forEach((b,j)=>b.setAttribute('aria-pressed',zone===j))
 }
 function pan(i,smooth=true){
 const x=Math.max(0,stage.clientWidth-port.clientWidth)*i/2
 if(smooth&&!reduced&&port.scrollTo)port.scrollTo({left:x,behavior:'smooth'})
 else port.scrollLeft=x
 measure()
 }
 function center(){if(port.clientWidth)pan(1,false)}
 port.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(measure)}},{passive:true})
 addEventListener('resize',()=>{if(op.open&&!room.hidden)pan(zone,false)},{passive:true})
 if(d.defaultView){
 const observer=new ResizeObserver(()=>{if(op.open&&!room.hidden)measure()});observer.observe(port)
 room.addEventListener('click',e=>{
 if(!links.hidden&&!links.contains(e.target)&&!nav.contains(e.target)&&!foot.contains(e.target)){
 e.stopPropagation();e.preventDefault();links.hidden=true
 }
 },true)
 }
 const freqs=[['28.0','Nuestra historia',[0,1,2]],['88.5','Vice Nights',[2,0]],['92.3','Los Santos',[]],['96.7','Pixel Love',[0,1]],['101.5','Habitación Verde',[1,2]],['104.8','Carretera al Sur',[2,1,0]],['107.1','Santiago Nights'],['108.0','Corazón 28'],['MIX','Mezcla 28']]
 const headers=['Privada','Synthpop','Hip hop','Electropop','Lo-fi','Country rock','Urbana','Romántica','Todas']
 const discs=['#c6ecac','#fc9aca','#ffb56d','#cba5ff','#a4efbd','#e1c497','#62deeb','#ff998f','#f5df8e']
 freqs.push(['J+C','Mis canciones'],['DJ','Sesión 01']);headers.push('Solo ustedes','Sin cortes');discs.push('#ffbf94','#eddf9c')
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
 let station=Math.max(0,Math.min(10,+read('dial3',8)||0)),bag=read('bag28',[]),favorites=read('stars28',[]),history=read('played28',[]),queue=read('queue28',[]),chosen=read('lastFM',''),mode='songs',auto=false,seq=0,loading=true,store=null,live='',voted=false,votePeer=false,invite=0,inviting=0,remoteAt=0,notice='',lastSong='',anim=0
 const find=id=>built.find(t=>t.id===id)||extras.get(id)||originals.find(t=>t.id===id)
 const available=id=>!dead.has(id)&&!!(find(id)?.url||extras.has(id)||window.localTracks[id])
 const library=()=>[...built,...extras.values(),...originals]
 const pool=()=>station>=9?poolFor(station).filter(available):library().filter(t=>available(t.id)&&(station===8?!!t.url:(t.station??0)===station)).map(t=>t.id)
 const current=()=>{const a=sound.snapshot();return a.extraId||a.key}
 const dialog=el('dialog',d.body);dialog.id='fm28';dialog.setAttribute('aria-label','Radio 28 FM')
 dialog.innerHTML='<div class="fmTop"><strong>Radio 28 <i>FM</i></strong><button class="fmClose" aria-label="Cerrar radio">✕</button></div><div class="night28"></div><div class="receiver"><div class="grille"></div><div class="lcd"><div class="signal"></div><div class="tuning"></div><b></b><small></small><div class="eq"></div></div><div class="grille"></div></div><div class="seekDJ"></div><details class="stationsDJ"><summary>Frecuencias · Radio 28</summary><div class="dial28"></div></details><div class="keys28"></div><div class="vol28"><label>Volumen <input aria-label="Volumen" type="range" min="0" max="100"></label><span></span></div><div class="info28" role="status"></div><div class="fmTabs"></div><div class="library28"></div><div class="imports28"></div>'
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
 const dials=freqs.slice(0,9).map(([n,t],i)=>{const b=btn(q('.dial28'),n,()=>selectStation(i));el('small',b,t);b.title=t;b.setAttribute('aria-label',n+' FM · '+t);return b})
  const clockDJ=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0')
 const pane=q('.night28'),labelDJ=el('small',pane,'RADIO 28   /   CLUB PRIVADO'),djBtns=el('div',pane,'','buttonsDJ')
 const chooseDJ=el('input',dialog);chooseDJ.type='file';chooseDJ.accept='.zip,.dia28,application/zip,application/octet-stream';chooseDJ.hidden=true
 const askDJ=()=>{chooseDJ.value='';chooseDJ.click()}
 const djButton=btn(djBtns,'Sesión DJ',()=>startDJ()),ownButton=btn(djBtns,'Mis canciones',()=>{if(!poolFor(9).length)return askDJ();selectStation(9)}),install=btn(djBtns,'Cargar ZIP',askDJ)
 const mixerButton=btn(djBtns,'Cabina',async()=>{
 if(live)return say('Sal de «En pareja» para mezclar localmente.')
 const list=library().filter(t=>!t.cues&&(t.extra||String(window.localTracks[t.id]).startsWith('blob:')))
 if(list.length<2)return say('Cabina necesita dos pistas privadas. Carga tu ZIP o importa música.')
 mixerButton.disabled=true
 try{
 const {decks}=await import('./estudio.js')
 if(!dialog.open||live)return
 ++seq;auto=false
 if(sound.snapshot().enabled)await sound.toggle()
 if(!dialog.open||live||sound.snapshot().enabled||!audio.paused)return say('Pausa la radio antes de abrir la cabina.')
 decks({list,primary:audio,master:()=>+vol.value/100,reduced,load:async t=>{
 if(t.extra)return new Blob([await unseal(t.id,{iv:t.content.iv,body:await t.content.body.arrayBuffer()})],{type:t.type})
 const url=window.localTracks[t.id]
 if(!String(url).startsWith('blob:'))throw Error()
 return (await fetch(url)).blob()
 }})
 }catch{say('La cabina no se pudo iniciar. Prueba nuevamente.')}
 finally{mixerButton.disabled=false}
 })
 const seekRow=q('.seekDJ'),elapsed=el('span',seekRow,'0:00'),seek=el('input',seekRow),duration=el('span',seekRow,'0:00')
 seek.type='range';seek.step='0.1';seek.min='0';seek.value='0';seek.setAttribute('aria-label','Posición de la canción')
 const colors=['#fbd87d','#5ee8dd','#ffa76e','#cfb8ff','#fab2d8','#bad998','#ffa291','#ffbb6c','#7dd4ff']
 let djBusy=false,lastCue='',scrub=false
 let selected4=read('session4','')
 const session=()=>extras.get(selected4)?.cues?extras.get(selected4):[...extras.values()].find(t=>t.cues)
 const sets4=el('div',pane,'','sets4')
 function radioSets(){
 const tracks=[...extras.values()].filter(t=>t.cues).sort((a,b)=>a.disc-b.disc)
 sets4.hidden=tracks.length<2
 if(sets4.dataset.count!==String(tracks.length)){
 sets4.dataset.count=String(tracks.length);sets4.replaceChildren()
 tracks.forEach(t=>{const b=btn(sets4,'0'+(t.disc-8)+' · '+t.title,()=>{if(live==='guest')return say('El DJ elige la sesión.');selected4=t.id;write('session4',t.id);startDJ(0)})
 b.dataset.track=t.id})
 }
 sets4.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.track===session()?.id))
 }
 const poolFor=n=>[...extras.values()].filter(t=>n===10?t.cues:t.disc!=null&&!t.cues).map(t=>t.id)
 function startDJ(pos){
 window.stopList4?.()
 const t=session()
 if(!t)return askDJ()
 if(live==='guest')return say('Solo el DJ puede cambiar la sesión.')
 station=10;mode='songs';persist()
 if(current()===t.id&&sound.snapshot().enabled){
 if(pos!=null)jump(pos)
 else power()
 }else{
 const saved=read('positionFM',null)
 const at=pos??(current()===t.id?audio.currentTime:saved?.id===t.id?saved.time:0)
 if(pos!=null&&current()===t.id)audio.currentTime=pos
 play(t.id,false,at)
 }
 render()
 }
 function jump(t){
 if(live==='guest')return say('Solo el DJ controla el tiempo.')
 if(!Number.isFinite(audio.duration))return
 audio.currentTime=Math.min(audio.duration-.02,Math.max(0,t));position();syncDJ();broadcast()
 }
 function skipCue(dir){
 const t=find(current())
 if(!t?.cues||station!==10||live==='guest')return false
 const i=t.cues.filter(c=>c.at<=audio.currentTime+.05).length-1
 const j=(i+dir+t.cues.length)%t.cues.length
 jump(t.cues[j].at);return true
 }
 seek.oninput=()=>{scrub=true;elapsed.textContent=clockDJ(+seek.value)}
 seek.onchange=()=>{scrub=false;jump(+seek.value)}
 seek.onpointercancel=()=>{scrub=false}
 function syncDJ(force=false){
 const s=sound.snapshot(),t=find(current()),now=audio.currentTime||0,len=Number.isFinite(audio.duration)?audio.duration:0
 if(dialog.open&&!scrub){seek.max=len;seek.value=now;elapsed.textContent=clockDJ(now);duration.textContent=clockDJ(len);seek.disabled=!len||live==='guest'}
 if(!t?.cues){lastCue='';return}
 const cue=t.cues.filter(c=>c.at<=now).pop()||t.cues[0]
 const cross=t.cues.find(c=>c.start<=now&&c.end>now)
 const state=cue.i+':'+!!cross+':'+s.enabled
 if(!force&&lastCue===state)return
 lastCue=state
 dialog.style.setProperty('--dial',colors[cue.i])
 q('.lcd b').textContent=cue.title
 q('.lcd small').textContent=cue.artist
 q('.tuning').textContent=cross?'EN MEZCLA  ·  '+cross.title:'SESIÓN 0'+(t.disc-8)+'  /  '+cue.bpm+' BPM'
 if(s.enabled){tune.textContent=cue.title;float.textContent='♫  '+cue.title}
 if(dialog.open&&station===10&&mode==='songs')collection.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-current',t.cues[i]===cue))
 }
 function chapters(){
 const t=session();if(!t)return
 t.cues.forEach((c,i)=>{
 const b=btn(collection,'',()=>startDJ(c.at),'chapter28')
 el('small',b,clockDJ(c.at));const name=el('span',b,c.title);el('small',name,c.artist)
 el('small',b,c.bpm+' BPM');b.style.setProperty('--tint',colors[c.i])
 })
 syncDJ(true)
 }
 audio.addEventListener('timeupdate',()=>syncDJ())
 audio.addEventListener('loadedmetadata',()=>syncDJ(true))
 async function importDJ(f){
 if(!f||djBusy||loading)return
 djBusy=true;install.disabled=true
 try{
 if(f.size>180000000)throw Error()
 const readPart=async(a,n)=>new Uint8Array(await f.slice(a,a+n).arrayBuffer())
 const dec=new TextDecoder(),head=await readPart(0,40),view=new DataView(head.buffer)
 let p=0
 if(view.getUint32(0,true)===0x04034b50){
 if(view.getUint16(8,true)!==0)throw Error()
 p=30+view.getUint16(26,true)+view.getUint16(28,true)
 }
 const tag=dec.decode(await readPart(p,6)),bonus=tag==='FM28B2',total=bonus?2:10
 if(!bonus&&tag!=='FM28S1')throw Error()
 p+=6
 const rows=[],items=[]
 for(let i=0;i<total;i++){
 say('Verificando el paquete privado · '+(i+1)+' / '+total)
 const h=await readPart(p,72),v=new DataView(h.buffer),id=dec.decode(h.slice(0,64)),a=v.getUint32(64,true),b=v.getUint32(68,true)
 p+=72
 if(!/^[0-9a-f]{64}$/.test(id)||a>50000||b>80000000||p+a+b>f.size)throw Error()
 const meta={iv:await readPart(p,12),body:(await readPart(p+12,a-12)).buffer}
 const m=JSON.parse(dec.decode(await unseal('title'+id,meta)))
 p+=a
 const content={iv:await readPart(p,12),body:new Blob([f.slice(p+12,p+b)])}
 await unseal(id,{iv:content.iv,body:await content.body.arrayBuffer()})
 p+=b
 if(m.disc!==i+(bonus?10:0)||i===9&&m.cues?.length!==9||bonus&&m.cues?.length!==4)throw Error()
 rows.push({id,meta,content});items.push({...m,id,content,extra:true})
 }
 let saved=false
 if(store)try{await store(rows);saved=true}catch{}
 for(const t of items)extras.set(t.id,t)
 mode='songs'
 if(!sound.snapshot().enabled&&live!=='guest'){station=10;selected4=chosen=items[bonus?0:9].id;write('session4',selected4);persist()}
 render();say(saved?(bonus?'Dos nuevas sesiones guardadas.':'Sesión lista · 9 canciones guardadas en este navegador.'):'Disponible solo en esta sesión. Revisa el espacio del navegador.')
 }catch{say('No se pudo abrir el paquete. Elige el ZIP original de Radio 28 sin descomprimir.')}
 finally{djBusy=false;install.disabled=false}
 }
 chooseDJ.onchange=()=>importDJ(chooseDJ.files[0])

 const keys=q('.keys28')
 const surprise=btn(q('.fmTop'),'↝ Al azar',()=>{let n=1+Math.floor(Math.random()*7);if(n===station)n=1+n%7;selectStation(n)})
 const float=btn(d.body,'♫',()=>openRadio(),'float3')
 float.setAttribute('aria-label','Abrir Radio 28 FM')
 float.hidden=true
 const syncFloat=()=>{float.hidden=!sound.snapshot().enabled||op.open||dialog.open||!!d.querySelector('dialog[open]')}
 d.addEventListener('close',()=>setTimeout(syncFloat,60),true)
 if(typeof MutationObserver!=='undefined')new MutationObserver(syncFloat).observe(d.body,{subtree:true,attributes:true,attributeFilter:['open']})
 btn(keys,'Anterior',()=>{if(skipCue(-1))return;const id=history.find(x=>x!==current()&&available(x));if(id)play(id);else say('Todavía no hay otra canción en el historial.')})
 const powerButton=btn(keys,'Encender',()=>power(),'power28')
 btn(keys,'Siguiente',()=>{if(!skipCue(1))advance()})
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
 dialog.style.setProperty('--dial',discs[station]);q('.imports28').hidden=station>=8||mode==='web';pack.hidden=station!==0
 tune.textContent=title
 q('.lcd b').textContent=title;q('.lcd small').textContent=t?.artist||'Biblioteca del dispositivo'
 signal.textContent=(playing?'● EN EL AIRE':'○ EN PAUSA')+(live?'   /   2 OYENTES':'')+(live==='host'?'   /   DJ':'')
 powerButton.textContent=playing?'Pausar':chosen?'Reanudar':'Reproducir'
 star.textContent=favorites.includes(t?.id)?'♥':'♡';star.setAttribute('aria-label','Marcar o quitar favorita')
 toggle.setAttribute('aria-pressed',String(playing));toggle.textContent=playing?'Ⅱ':'▶︎';tune.textContent=playing?title:'Radio 28 FM'
 q('.vol28 span').textContent=vol.value+'%'
 dials.forEach((b,i)=>b.setAttribute('aria-pressed',i===station))
 tabs.forEach(([k,b])=>b.setAttribute('aria-pressed',k===mode))
 pack.disabled=loading;install.disabled=loading||djBusy
 radioSets();labelDJ.textContent=session()?session().title.toUpperCase()+'  /  '+session().cues.length+' PISTAS  ·  '+['34:18','12:50','13:57'][session().disc-9]:'RADIO 28    /    INSTALA TU SESIÓN PRIVADA'
 djButton.textContent=playing&&current()===session()?.id?'Ⅱ Sesión DJ':'Sesión DJ'
 djButton.setAttribute('aria-pressed',station===10)
 ownButton.setAttribute('aria-pressed',station===9)
 dialog.classList.toggle('privateDJ',station>=9)
 syncDJ(true);dialog.classList.toggle('onAir',playing)
 }
 function render(){
 status();if(!dialog.open)return
 collection.replaceChildren()
 if(mode==='songs'&&station===10)return chapters()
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
 const pick=btn(row,t.title,()=>{if(available(id)){if(t.cues){if(live==='guest')return enqueue(t.id);selected4=t.id;return startDJ(0)}if(station===10&&live!=='guest')station=t.disc!=null?9:t.station??0;play(id);}else say('Esta pista falta en tu dispositivo.')})
 el('small',pick,t.artist+(t.bpm?' · '+t.bpm+' BPM':''));if(t.bpm)row.style.setProperty('--dial',colors[t.disc])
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
 window.stopList4?.()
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
 if(t.cues){selected4=id;write("session4",id);station=10}
 const ticket=++seq
 try{
 if(!t.cues&&station===10)station=t.disc!=null?9:t.station??8;if(t.cues)say('Preparando la sesión…');const url=t.url||(t.extra?await source(t):null)
 if(ticket!==seq)return
 auto=true;chosen=id
 if(!bag.includes(id))bag.push(id)
 if(audio.ended&&current()===id)audio.currentTime=0
 const loudness=[-8.1,-14.3,-15.6,-8.7,-9.1,-9.1,-5.6,-12,-16.7,-15.3][t.disc]
 const trim=loudness==null?1:Math.min(1,10**((-15.3-loudness)/20))
 const task=sound.select(t.mood,url?{id,title:t.title,url,trim,offset:at}:null)
 await task
 if(ticket!==seq)return
 if(sound.snapshot().failed){auto=false;
 if(t.url&&audio.error&&live!=='guest'){
 dead.add(id);if(pool().length)return advance(true)
 if(station!==8){station=8;if(pool().length)return advance(true)}
 dead.clear();return say('Sin conexión a las pistas. Pulsa Play para reintentar.')
 }
 if(live==='guest')return disconnect('Pulsa Encender y acepta una nueva invitación.');return say('El navegador no pudo reproducirla. Prueba otro archivo o pulsa Encender.')}
 if(at>0&&Number.isFinite(audio.duration)&&Math.abs(audio.currentTime-at)>1.4)audio.currentTime=Math.min(audio.duration-.05,at);syncDJ(true)
 say(t.cues?'Sesión continua · Toca un título para saltar a ese momento.':'Aleatorio · '+freqs[station][1]);render();broadcast()
 }catch{auto=false;say('No se pudo abrir el archivo en este dispositivo.')}
 }
 function advance(stationChange=false){
 if(live==='guest'){send({vote:true});voted=true;say('Votaste por saltar esta canción.');return}
 let id
 if(!stationChange&&station!==10)while(queue.length&&!id){const k=queue.shift();if(available(k))id=k}
 if(!id&&station===10&&session())id=session().id;if(!id&&!stationChange&&window.listNext4)id=window.listNext4();if(!id)id=drawFM(pool(),bag,sound.snapshot().enabled||audio.ended?current():null)
 if(!id){openRadio();return say('Agrega música a esta emisora o elige otra frecuencia.')}
 persist();play(id)
 }
 function power(){
 if(live==='guest')return say('El DJ controla la reproducción. Puedes salir desde En pareja.')
 if(sound.snapshot().enabled){++seq;auto=false;sound.toggle();broadcast();return}
 if(loading&&station>=9)return say('Recuperando la sesión…');if(!pool().length){station=8;bag=[];mode='songs';render()}
 if(station===10&&session())return startDJ();if(available(chosen)&&(window.listNext4||pool().includes(chosen))){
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
 let storage40
 const postcards=()=>storage40??=db10('postcards40').catch(e=>{storage40=null;throw e})
 window.postcards40=async()=>{
 const store=await postcards(),rows=await store()
 return rows.reverse().map(row=>({date:new Date(Number(row.id.split('-')[0])),load:async()=>new Blob([await unseal('postcard/'+row.id,row)],{type:'image/png'})}))
 }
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
 if(v.buzz){hint.textContent='¡Zumbido!';if(!reduced)room.animate([{translate:'-4px 0'},{translate:'5px 0'},{translate:'0 0'}],{duration:120,iterations:3});navigator.vibrate?.([80,40,80]);return}
 if(v.chat){receiveChat(v);return}
 if(v.pose){setPose(v.pose,v.x);if(Number.isFinite(v.y))sessions.get('duo').style.top=Math.max(61,Math.min(91,v.y))+'%';return}
 if(v.invite&&!live){invite=Date.now()+60000;mode='duo';updateRoom();msg('♥ Invitación a Radio 28 FM · En pareja');render();return}
 if(v.accept&&inviting>Date.now()){inviting=0;window.fmLink28.stop();live='host';broadcast();render();return}
 if(v.bye){live='';inviting=invite=0;msg('Se cerró la sesión en pareja.');render();return}
 if(!live)return
 if(v.handoff&&live==='guest'){live='host';broadcast();render()}
 if(v.love){sessions.get('mail').dataset.unread='true';receiveChat({chat:'Te dedico '+(find(v.love)?.title||'esta canción')});msg('♥ Te dedicaron '+(find(v.love)?.title||'una canción'))}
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
 Promise.allSettled([ready,restore()]).then(()=>{loading=false;notice='';if(station>=9&&!session())station=8;say(station===10?'Sesión continua · Toca un título para saltar a ese momento.':pool().length?'Aleatorio · Sin repetir hasta terminar la lista.':'Importa el paquete o agrega tus archivos de audio.');render()})
 $('#songs')?.addEventListener('click',e=>{e.stopImmediatePropagation();openRadio()},true)
 d.addEventListener('visibilitychange',()=>{if(!d.hidden){updateRoom();animate()}})
 setInterval(()=>{
 if(live&&!link().near)disconnect('Se perdió la conexión con tu pareja.')
 if(live==='host')broadcast()
 if(!d.hidden){updateRoom();if(dialog.open&&mode==='duo'&&!live&&link().near!==sessions.get('near')){sessions.set('near',link().near);render()}}
 },4000)
 init3();showRoom();requestAnimationFrame(center)
 if(d.defaultView)import('./universo.js').then(({mount})=>mount({op,room,bar,stage,nav,port,pet,links,foot,sessions,hint,link,btn,el,read,write,key,calendar,openRadio,dialog,mode:()=>mode,audio,sound,current,library,available,find,play,power,advance,queue:()=>queue,enqueue,live:()=>live,send,chat,computer,action,town,leave,open,climate,light,reduced,receiveChat,setPose,render,showRoom,say,vol,station:()=>station,startDJ,session,skipCue,selectStation})).catch(e=>console.error(e))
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
 const y=Math.max(64,Math.min(x>35&&x<67?69:84,(e.clientY-box.top)/box.height*100));duo.style.top=y+'%';if(link().near)send({pose:'walk',x,y})
 })
 const mail=btn(nav,'✉︎',chat,'mail3');mail.setAttribute('aria-label','Messenger');sessions.set('mail',mail)
 sound.subscribe(a=>{duo.classList.toggle('dance3',a.enabled&&!reduced)})
 let last='',i=0
 function refresh(){
 if(!op.open||room.hidden||d.hidden||dialog.open||$('#town12')?.open||$('#loft5')?.open)return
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
 if(['hug','dance','sit','walk','sleep'].includes(v))c.dataset.pose=v
 }
 function pose(){
 links.dataset.chat='';links.hidden=false;links.replaceChildren();links.classList.remove('pc3')
 const title=el('div',links,'','title28');el('strong',title,'Los dos');btn(title,'Cerrar',()=>links.hidden=true)
 const grid=el('div',links,'','grid28')
 for(const [k,t] of Object.entries({hug:'Abrazarse',dance:'Bailar',sit:'Sentarse',walk:'Pasear',sleep:'Dormir'}))btn(grid,t,()=>{links.hidden=true;setPose(k);if(link().near)send({pose:k});hint.textContent='Toca el suelo para caminar'})
 btn(grid,'Vestidor',()=>{links.hidden=true;town('closet')})
 }
 function receiveChat(v){
 if(typeof v.chat!=='string')return
 const list=sessions.get('messages');list.push(['♥',v.chat.slice(0,280)]);if(list.length>60)list.shift()
 if(sessions.get('list')?.isConnected)drawMessages()
 else{sessions.get('mail').dataset.unread='true';hint.textContent='Tienes un mensaje'}
 }
 function drawMessages(){
 const list=sessions.get('list');list.replaceChildren()
 for(const [who,t] of sessions.get('messages'))el('p',list,who+'  ·  '+t)
 list.scrollTop=list.scrollHeight
 }
 function chat(parent,contact){
 if(!parent?.append)parent=null
 if(!parent){

 links.dataset.chat='';links.replaceChildren();links.hidden=false;links.dataset.chat='yes';links.classList.add('pc3')
 sessions.get('mail').dataset.unread='false'
 const title=el('div',links,'','title28');el('strong',title,'Messenger');btn(title,'Cerrar',()=>links.hidden=true)
 }
 const host=parent||links
 const label=el('p',host,link().near?'● En línea · Mensajes de esta sesión':'Conéctense en «Los dos» para conversar.')
 const list=el('div',host,'','messages3');sessions.set('list',list);drawMessages()
 const input=el('input',host);input.placeholder='Escribe algo…';input.maxLength=280
 const submit=()=>{const t=input.value.trim();if(!t)return
 if(!link().near){label.textContent='Tu pareja aún no está conectada.';return}
 send({chat:t});const a=sessions.get('messages');a.push(['Yo',t]);if(a.length>60)a.shift();input.value='';drawMessages()}
 input.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')submit()}
 btn(host,'Enviar',submit);btn(host,'Zumbido',()=>{if(link().near)send({buzz:true});else label.textContent='Tu pareja está desconectada.'});btn(host,'Mi estado',()=>window.phone4?.('Perfil'));btn(host,'Los dos',contact||(()=>town('social',7)))
 }

}
