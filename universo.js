const themes=['#164946','#5c3758','#264162','#754639']
const fmt=new Intl.DateTimeFormat('es-CL',{timeZone:'America/Santiago',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
export function mount(h){
 const {op,room,stage,pet,links,foot,sessions,hint,link,btn,el,read,write,key,calendar,openRadio,dialog,audio,sound,current,library,available,find,play,live,chat,town,leave,open,climate,light,reduced,receiveChat,setPose,vol,session}=h
 const d=document,W=window,I=()=>W.isla4,me=()=>I()?.state(),friend=()=>I()?.peer(),names=W.names9,day=()=>calendar().stamp
 const send=v=>I()?.send({u4:v}),now=()=>fmt.format(new Date()),duo=sessions.get('duo')
 const shell=el('dialog',d.body,'','phone4');shell.setAttribute('aria-label','Celular')
 const top=el('div',shell,'','top4'),home=btn(top,'‹ Volver',()=>show()),time=el('b',top),close=btn(top,'✕',()=>shell.close())
 close.setAttribute('aria-label','Cerrar celular');home.setAttribute('aria-label','Volver al escritorio')
 const body=el('div',shell,'','body4'),tip=el('div',shell,'','tip4');tip.setAttribute('role','status')
 const launcher=btn(foot||room,'Celular',()=>{links.hidden=true;show()},'launch4')
 const setTip=t=>{tip.textContent=t}
 let active='',clean=()=>{},theme=read('theme4',0),drawing
 const go=fn=>()=>{fn();setTip(hint.textContent||'Listo')}
 const launch=fn=>()=>{
 if(!d.querySelector('#town12')?.open)return I().launch(fn)
 const page=active,offset=body.scrollTop;shell.close()
 I().fromPhone(fn,()=>{show(page);body.scrollTop=offset})
 }
 const visit=name=>launch(()=>W.town28(name))
 W.closePhone51=()=>{if(shell.open)shell.close()}
 shell.oncancel=e=>{if(active){e.preventDefault();show()}}
 const title=t=>el('h2',body,t),p=t=>el('p',body,t),grid=()=>el('div',body,'','apps4'),button=(t,f,parent=body)=>btn(parent,t,f)
 function input(text,limit=100){const x=el('input',body);x.placeholder=text;x.setAttribute('aria-label',text);x.maxLength=limit;return x}
 const shelf=el('span',stage,'','shelf6')
 function updates(){
 const a=me()?.plaza6,wall=a?.wall
 const pending=a?.inbox?.some(x=>!x.opened)
 shelf.classList?.toggle?.('waiting6',!!pending)
 shelf.textContent=pending?'🎁':['🌷','🧸','🍫','⭐'][a?.display]||''
 if(wall&&themes[wall.id]){theme=wall.id;shell.style.setProperty('--bg4',themes[theme])}
 }
 W.refreshPlaza6=updates
 updates()
 function refresh(){
 updates()
 if(!shell.open)return
 time.textContent=now()+'   ·   '+(link().near?'Los dos ♥':'Día 28')
 }
 function show(page=''){
 if(!I()){hint.textContent='Abriendo la isla…';return}
 clean();clean=()=>{};active=page;home.style.visibility=page?'visible':'hidden';body.replaceChildren();setTip('')
 shell.style.setProperty('--bg4',themes[theme]);if(!shell.open)shell.showModal()
 refresh();body.scrollTop=0
 if(page)title(page)
 if(pages[page])pages[page]();else desktop()
 }
 shell.onclose=()=>{if(shell.open)return;clean();clean=()=>{};active='';drawing=null}
 shell.addEventListener('keydown',e=>e.stopPropagation())
 W.phone4=show
 const apps=[
 ['✉','Messenger'],['♫','Radio',()=>openRadio()],['⚄','Salón',launch(()=>I().play())],['⌖','Mapa',visit('atlas')],
 ['▧','Postales'],['◉','Cámara'],['▧','Fotolog'],['♢','Paint'],['♡','Citas'],['☀','Casa'],['❀','Jardín'],['▦','Calendario',visit('dates')],['◈','Tienda'],
 ['✦','Perfil'],['✎','Notas'],['◫','Carpetas'],['♬','Listas'],['✧','Misiones',visit('quests')],['◷','Cápsulas',visit('capsules')],['♙','Contactos',visit('social')],['♻','Papelera']]
 function desktop(){
 const cal=calendar()
 const hero=el('div',body,'','hero4')
 el('small',hero,'J + C    /    '+cal.stamp.split('-').reverse().join(' · '))
 el('h2',hero,cal.special||'Nuestro universo')
 const counter=el('div',hero)
 const tick=()=>{if(!shell.open||d.hidden)return;refresh();const delta=Math.max(0,Math.floor((Date.now()-Date.parse('2026-07-28T00:00:00-04:00'))/1000))
 counter.textContent=Math.floor(delta/86400)+' días · '+[Math.floor(delta/3600)%24,Math.floor(delta/60)%60,delta%60].map(v=>String(v).padStart(2,'0')).join(':')+' juntos'}
 tick();const timer=setInterval(tick,1000);clean=()=>clearInterval(timer)
 button('Nuestra agenda  ·  Hoy, metas y viajes',()=>show('Agenda'))
 const g=grid()
 for(const [icon,t,f] of apps){const b=button('',f||(()=>show(t)),g);el('span',b,icon+'︎').setAttribute('aria-hidden','true');el('small',b,t)}
 button('♥ '+me().coins+'   ·   Banco de corazones',()=>show('Tienda'))
 button('La plaza',visit('plaza'))
 if(me().plaza6?.inbox?.some(x=>!x.opened))button('Hay un regalo para ti',visit('mail'))
 button(link().who?'Cambiar fondo de ambos':'Cambiar fondo',()=>{
 write('theme4',theme=(theme+1)%themes.length)
 const a=me().plaza6??={}
 a.wall={id:theme,at:Math.max(Date.now(),(a.wall?.at||0)+1)}
 I().save();show()
 })
 }
 // Each profile owns its own encrypted journal. The existing encrypted pair state carries both journals.
 const enc=new TextEncoder(),dec=new TextDecoder(),cache=new Map()
 const codec=iv=>({name:'AES-GCM',iv,additionalData:enc.encode('casa4')})
 const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b)))
 async function unpack(v){
 if(!v)return []
 if(cache.has(v))return cache.get(v)
 const a=Uint8Array.from(atob(v),c=>c.charCodeAt(0))
 const arr=JSON.parse(dec.decode(await crypto.subtle.decrypt(codec(a.slice(0,12)),key,a.slice(12))))
 if(cache.size>5)cache.clear();cache.set(v,arr);return arr
 }
 let busy=false
 async function edit(change){
 if(busy)return
 busy=true
 try{
 const s=me(),prev=s.book4,a=structuredClone(await unpack(prev))
 change(a)
 const data=enc.encode(JSON.stringify(a));if(data.length>7600)return setTip('Tu cuaderno está lleno. Vacía recuerdos de la papelera para liberar espacio.')
 const iv=crypto.getRandomValues(new Uint8Array(12)),cipher=await crypto.subtle.encrypt(codec(iv),key,data)
 if(s!==me()||prev!==s.book4)return setTip('Cambió el perfil. Inténtalo de nuevo.')
 s.book4=b64(iv)+b64(cipher);I().save()
 if(shell.open){show(active);setTip('Guardado · '+(link().who?'Sincronización del perfil':'En este dispositivo'))}
 }catch{setTip('No se pudo guardar el cuaderno.')}finally{busy=false}
 }
 async function journal(type){
 const page=active
 const mine=me().book4,other=friend()?.book4
 try{
 const records=[...(await unpack(mine)).map(x=>({...x,mine:true})),...(await unpack(other))]
 if(!shell.open||active!==page)return
 if(type!=='trash'){
 if(type==='pic')button('＋ Subir fotografía',()=>open(4))
 if(type==='date'){
 const suggestions=['Ir a San Fabián','Arcade en Plaza Sur','Hamburguesas para dos','Picnic en la playa','Noche de cine','Paseo al atardecer']
 const wheel=button('↻ Elegir al azar',()=>{field.value=suggestions[Math.floor(Math.random()*suggestions.length)];if(!reduced)wheel.animate([{transform:'rotate(-4deg)'},{transform:'rotate(2deg)'},{transform:'none'}],{duration:350})})
 }
 const field=input(type==='date'?'¿Dónde salimos?':type==='pic'?'Escribe un comentario':'Una nota para los dos',140)
 const date=type==='date'?input('Fecha'):null;if(date){date.type='date';date.min=day();date.value=day()}
 let select
 if(type==='pic'){select=el('select',body);select.setAttribute('aria-label','Recuerdo');I().entries.forEach((e,i)=>el('option',select,e.title).value=e.uuid||String(i))}
 button(type==='date'?'Agendar cita':type==='pic'?'Publicar comentario':'Guardar nota',()=>{
 if(!field.value.trim()||date&&(!date.value||date.value<day()))return setTip('Escribe el texto y revisa la fecha.')
 edit(a=>a.unshift({id:Date.now(),type,t:field.value.trim(),day:date?.value||day(),pic:select?.value}))
 })
 }
 const filtered=records.filter(x=>type==='trash'?x.mine&&x.trash:!x.trash&&x.type===type).sort((a,b)=>type==='date'?a.day.localeCompare(b.day):b.id-a.id)
 if(!filtered.length)p(type==='trash'?'Aquí puedes restaurar tus notas, comentarios y citas. Las fotos originales permanecen en el álbum.':'Todavía no hay entradas. Actualiza para ver lo nuevo de tu pareja.')
 button('Actualizar',()=>show(page))
 for(const x of filtered){
 const box=el('article',body);el('small',box,(x.mine?'Yo':names[1-I().side()])+' · '+x.day)
 if(x.type==='pic'){const src=I().entries.find((e,i)=>(e.uuid||String(i))===x.pic);if(src){const a=el('img',box);a.src=src.src;a.alt=src.title;a.loading='lazy'}}
 el('p',box,x.t)
 if(x.mine)button(x.trash?'Restaurar':'A papelera',()=>edit(a=>{const t=a.find(y=>y.id===x.id);t.trash=!t.trash}),box)
 if(x.trash)button('Eliminar definitivamente',()=>{if(confirm('¿Eliminar esta entrada de la papelera?'))edit(a=>a.splice(a.findIndex(y=>y.id===x.id),1))},box)
 }
 }catch{setTip('Cuaderno no disponible.')}
 }
 function folders(){
 const entries=I().entries
 const groups=new Map()
 entries.forEach((e,i)=>{const k=['Julio','Agosto','Septiembre','Octubre','Diciembre','Diciembre','Diciembre','Diciembre','Diciembre'][i]||e.date.slice(0,7)
 if(!groups.has(k))groups.set(k,[]);groups.get(k).push(e)})
 const wall=el('div',body)
 for(const [k,items] of groups){button('▤ '+k+' · '+items.length,()=>{wall.replaceChildren();for(const e of items){const im=el('img',wall);im.src=e.src;im.alt=e.title;im.loading='lazy';el('p',wall,e.title)}wall.scrollIntoView({block:'nearest'})})}
 button('Álbum completo',visit('gallery'))
 }
 function paint(){
 p('Dibuja aquí. Si ambos abren Paint en línea, comparten los trazos en directo.')
 const cv=el('canvas',body);cv.width=720;cv.height=640;const c=cv.getContext('2d')
 let color='#27443b',points=[],last,word=''
 const clear=()=>{c.fillStyle='#fff5db';c.fillRect(0,0,720,640)}
 const stroke=(a,b,col)=>{c.strokeStyle=col;c.lineWidth=col==='#fff5db'?32:7;c.lineCap='round';c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}
 function receive(x){if(x.clear)return clear();if(x.guess){setTip('Respuesta · '+x.guess);return}if(!Array.isArray(x.path))return
 for(let i=1;i<x.path.length;i++)stroke(x.path[i-1],x.path[i],x.color)}
 clear();drawing=receive
 const pos=e=>{const r=cv.getBoundingClientRect();return [Math.round(720*(e.clientX-r.left)/r.width),Math.round(640*(e.clientY-r.top)/r.height)]}
 const flush=()=>{if(points.length>1&&link().near)send({paint:{path:points,color}});points=last?[last]:[]}
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);last=pos(e);points=[last]}
 cv.onpointermove=e=>{if(!last)return;const next=pos(e);stroke(last,next,color);last=next;points.push(next);if(points.length>=8)flush()}
 cv.onpointerup=cv.onpointercancel=()=>{flush();last=null}
 const palette=el('div',body,'','paint4')
 for(const [i,x] of ['#27443b','#e26069','#327ab3','#f6a939','#fff5db'].entries()){const b=button(i===4?'⌫':'●',()=>{color=x},palette);b.style.color=x;b.setAttribute('aria-label',['Verde','Rojo','Azul','Naranja','Borrador'][i])}
 button('Limpiar',()=>{clear();send({paint:{clear:true}})})
 button('Palabra secreta',()=>{word=['Cabaña','Gomitas','Cine','Puente','Gato','Hamburguesa','Mando'][Math.floor(Math.random()*7)];setTip('Dibuja '+word)})
 const guess=input('¿Qué dibujo es?',36)
 button('Adivinar',()=>{if(!guess.value.trim())return;send({paint:{guess:guess.value}});setTip(word?(word.toLowerCase()===guess.value.trim().toLowerCase()?'¡Acertaste!':'Prueba otra vez'):'Respuesta enviada')})
 button('Descargar dibujo',()=>{const a=d.createElement('a');a.href=cv.toDataURL();a.download='Dibujo-28.png';a.click()})
 clean=()=>{drawing=null}
 }
 function profile(){
 p(names[I().side()]+' · '+(me().status4||'En casa'))
 p(names[1-I().side()]+' · '+(friend()?.status4||'Sin estado')+(link().near?' · En línea':''))
 for(const t of ['En casa','Escuchando música','Jugando','De paseo','Durmiendo'])button(t,()=>{me().status4=t;I().save();show('Perfil')})
 button('Cambiar personaje',visit('closet'));button('Ver logros',visit('stats'))
 }
 const objects=['🪴','🧸','🛋️','🪑','🛏️','🪻','🎸','🪩']
 function shop(){
 const s=me();p('Saldo · ♥ '+s.coins+' · Solo corazones del juego')
 p('Compra un objeto y arrástralo por la habitación. Toca el objeto para retirarlo.')
 const owned=s.shop4||[],g=grid()
 objects.forEach((x,i)=>{const price=5+i*3;const b=button('',()=>{if(!owned.includes(i)){if(s.coins<price)return setTip('Necesitas más corazones. Completa una misión.');s.coins-=price;owned.push(i);s.shop4=owned}
 const spots=s.home.spots4??={};spots[i]??=[45+i*2,66];saveRoom();shell.close();decorate()},g)
 el('span',b,x);el('small',b,owned.includes(i)?'Colocar':'♥ '+price)})
 button('Retirar todos los muebles',()=>{s.home.spots4={};saveRoom();decorate();setTip('Tus compras están disponibles para volver a colocarlas.')})
 button('Almacén',visit('market'));button('Vestidor',visit('closet'));button('Decorar la casita',visit('house'))
 }
 function saveRoom(){const s=me();s.home.at=Date.now();I().save();I().send({home:s.home})}
 const layer=el('div',stage,'','decor4')
 let signature='',dragging=false
 function decorate(){
 const s=me();if(!s||dragging)return
 const spots=s.home.spots4||{},id=JSON.stringify(spots);if(signature===id)return;signature=id;layer.replaceChildren()
 for(const [i,xy] of Object.entries(spots)){
 const b=btn(layer,objects[i],()=>{},'item4')
 const place=([x,y])=>{b.style.left=x+'%';b.style.top=y+'%'};place(xy)
 let start=null,next
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY];dragging=true;next=null}
 b.onpointermove=e=>{if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])<6)return;const r=stage.getBoundingClientRect()
 next=[Math.min(97,Math.max(3,(e.clientX-r.left)/r.width*100)),Math.min(88,Math.max(14,(e.clientY-r.top)/r.height*100))];place(next)}
 b.onpointerup=()=>{if(!start)return;dragging=false;start=null;if(next)spots[i]=next;else delete spots[i];saveRoom();decorate()}
 b.onpointercancel=()=>{start=null;dragging=false;place(xy)}
 }
 }
 function garden(){
 const s=me(),cal=calendar()
 p(cal.months+' meses juntos · una flor por cada mes')
 const bed=el('div',body,'','flowers4')
 for(let i=0;i<Math.min(120,cal.months);i++)el('span',bed,['🌷','🌻','🌸','🌼'][i%4])
 p('Misión semanal · ganar al menos una partida cada uno.')
 const together=s.week===friend()?.week&&friend()?.wins>friend()?.weekly&&s.wins>s.weekly
 button(s.couple4===s.week?'Completada ✓':'Reclamar premio semanal',()=>{if(!together)return setTip('Falta una victoria o la sincronización del otro perfil.');if(s.couple4!==s.week){s.couple4=s.week;I().award('En equipo',50,28);show('Jardín')}})
 if(cal.stamp.endsWith('-28'))button('Abrir regalo del 28',()=>{if(s.dayGift4===cal.stamp)return setTip('El regalo ya está en el banco.');s.dayGift4=cal.stamp;I().award('Aniversario',28,28);setTip('¡28 corazones para ti!')})
 const prev=new Date(cal.stamp+'T12:00:00Z');prev.setUTCDate(1);prev.setUTCMonth(prev.getUTCMonth()-1);const prefix=prev.toISOString().slice(0,7)
 const dates=['2026-07-29','2026-08-20','2026-09-28','2026-10-03',...Array(5).fill('2026-12-04')]
 const one=I().entries.find((e,i)=>(dates[i]||e.date)===prefix+cal.stamp.slice(7))
 if(one){p('Hace un mes · '+one.title);const img=el('img',body);img.src=one.src;img.alt=one.title}
 button('Árbol de los dos',visit('tree'));button('Ir al huerto',visit('farm'));button('Misiones',visit('quests'));button('La guantera',visit('atlas'))
 }
 const lamps=['Guirnalda','Lámpara','Cortinas','Luces con música']
 const setLights=()=>{for(let i=0;i<4;i++)stage.classList.toggle('lamp4'+i,!!read('lamp4'+i,false))}
 for(let i=0;i<4;i++)el('div',stage,'','halo4 l'+i)
 setLights()
 const decor=el('div',stage,'','party4')
 function house(){
 const mon=Number(day().slice(5,7));p(['Verano','Otoño','Invierno','Primavera'][Math.floor((mon%12)/3)]+' · Hora de Chile '+now())
 lamps.forEach((t,i)=>button(t+(read('lamp4'+i,false)?' ✓':''),()=>{write('lamp4'+i,!read('lamp4'+i,false));setLights();show('Casa')}))
 button('Cambiar cielo',go(climate));button('Cambiar hora de luz',go(light));button('Clima estacional',go(()=>{stage.dataset.sky=mon>=5&&mon<=8?'rain':calendar().night?'stars':'clear';write('weather3',stage.dataset.sky)}))
 button('Dormir juntos',go(()=>{setPose('sleep');h.send({pose:'sleep'})}))
 button('Mascota',visit('pet'));button('Tienda de muebles',()=>show('Tienda'));button('Caminar entre muebles',visit('inside'))
 }
 function refreshRoom(){
 if(d.hidden||!op.open||room.hidden)return
 decorate();const date=day(),md=date.slice(5),txt=md==='10-31'?'🎃  🦇  🎃':date.endsWith('-28')?'♥  28  ♥':md.startsWith('12-')?'✧　✦　✧':calendar().special?'🎈  ✨  🎈':''
 if(decor.textContent!==txt)decor.textContent=txt
 const a=read('pet10',null);if(a&&!a.stay&&!a.sleep){pet.style.left=Math.max(4,(parseFloat(duo.style.left)||35)-7)+'%';pet.style.top=((parseFloat(duo.style.top)||68)-7)+'%'}else{pet.style.left='';pet.style.top=''}
 if(link().near&&now()==='00:00'&&read('midnight4','')!==date){write('midnight4',date);hint.textContent='Un día más juntos ♥';shoot()}
 }
 function shoot(){if(reduced)return;const a=el('span',stage,'✦','shoot4');a.animate([{transform:'translate(0,0)',opacity:1},{transform:'translate(-20vw,10vh)',opacity:0}],{duration:1700}).onfinish=()=>a.remove()}
 setInterval(()=>{refreshRoom();refresh()},3500)
 setInterval(()=>{if(!d.hidden&&op.open&&!room.hidden&&calendar().night)shoot()},27000)
 refreshRoom()
 W.in4=v=>{if(v.paint&&drawing)drawing(v.paint)}
 function booth(){
 const a=el('canvas',body);a.width=720;a.height=620;const c=a.getContext('2d')
 let index=4;const img=new Image()
 function paintCard(){
 if(!img.naturalWidth)return
 c.fillStyle='#fff0ce';c.fillRect(0,0,720,620)
 const scale=Math.max(672/img.naturalWidth,500/img.naturalHeight)
 c.save();c.beginPath();c.rect(24,24,672,500);c.clip();c.drawImage(img,360-img.naturalWidth*scale/2,274-img.naturalHeight*scale/2,img.naturalWidth*scale,img.naturalHeight*scale);c.restore()
 const looks=W.roomStyle3()
 for(let i=0;i<2;i++){const temp=d.createElement('canvas');temp.width=32;temp.height=46;W.drawRoom3(temp,looks[i]);c.imageSmoothingEnabled=false;c.drawImage(temp,467+i*88,381,112,161)}
 c.fillStyle='#183632';c.font='italic 36px Georgia';c.fillText('Nuestro día 28',32,581);c.font='24px monospace';c.fillText(day(),524,581)
 }
 img.onload=paintCard
 const change=()=>{const e=I().entries[index];img.src=e.src;setTip(e.title)}
 change()
 button('Otra foto',()=>{index=(index+1)%I().entries.length;change()})
 button('Guardar postal',()=>{if(!img.complete||!img.naturalWidth)return;const link=d.createElement('a');link.download='Postal-'+day()+'.png';link.href=a.toDataURL();link.click()})
 button('Fotografiar la isla',visit('camera'))
 }
 let section='Hoy'
 async function agenda(){
 const snapshot=me(),other=friend(),today=day(),stamp=today.slice(0,7),otherName=names[1-I().side()]
 const rail=el('div',body,'','rail40')
 for(const name of ['Hoy','Metas','Deseos','Viajes','Mes']){
 const b=button(name,()=>{section=name;show('Agenda')},rail)
 b.setAttribute('aria-pressed',String(name===section))
 }
 let all
 try{
 all=[...(await unpack(snapshot.book4)).map(x=>({...x,mine:true})),...(await unpack(other?.book4)).map(x=>({...x,mine:false}))].filter(x=>!x.trash)
 }catch{return setTip('No se pudo abrir la agenda cifrada.')}
 if(!shell.open||active!=='Agenda'||snapshot!==me()||rail.parentNode!==body)return
 const dates=all.filter(x=>x.type==='date'&&x.day>=today).sort((a,b)=>a.day.localeCompare(b.day))
 const mark=(x)=>x.mine?'Tú':otherName
 const dateLabel=v=>v.split('-').reverse().join(' · ')
 const card=()=>el('article',body,'','agenda40')
 if(section==='Hoy'){
 const box=card(),first=dates[0],days=first?Math.round((Date.parse(first.day)-Date.parse(today))/86400000):0
 el('small',box,first?(days===0?'HOY':days===1?'MAÑANA':'EN '+days+' DÍAS'):'PRÓXIMA CITA')
 el('h3',box,first?.t||'¿Qué hacemos juntos?')
 if(first)el('p',box,dateLabel(first.day)+' · '+mark(first))
 button('Ruleta y citas',()=>show('Citas'),box)
 button('Calendario',visit('dates'),box)
 dates.slice(1,4).forEach(x=>p(dateLabel(x.day)+' · '+x.t))
 const feel=all.filter(x=>x.day===today&&x.type==='mood')
 p('¿Cómo estás hoy?')
 const moods=el('div',body,'','rail40')
 for(const t of ['Feliz','Tranqui','Cansado/a','De bajón']){
 const b=button(t,()=>edit(a=>{
 const v=a.find(x=>x.day===today&&x.type==='mood'&&!x.trash)
 if(v)v.t=t
 else a.unshift({id:Date.now(),day:today,type:'mood',t})
 }),moods)
 b.setAttribute('aria-pressed',String(feel.some(x=>x.mine&&x.t===t)))
 }
 const theirs=feel.find(x=>!x.mine)
 if(theirs)p(otherName+' · '+theirs.t)
 button('Árbol de los dos',visit('tree'))
 button('Cápsulas del tiempo',visit('capsules'))
 }else if(section==='Mes'){
 const months=[...new Set([stamp,...all.map(x=>x.day.slice(0,7))])].sort().reverse()
 for(const m of months){
 const v=all.filter(x=>x.day.startsWith(m)),box=card()
 el('small',box,m.split('-').reverse().join(' / '))
 el('h3',box,v.filter(x=>x.type==='date').length+' citas · '+v.filter(x=>x.done).length+' logros')
 el('p',box,v.filter(x=>x.type==='mood').length+' estados de ánimo · '+v.filter(x=>x.type==='pic').length+' comentarios')
 }
 button('Resumen del año',visit('stats'))
 }else{
 const type=({Metas:'goal',Deseos:'wish',Viajes:'trip'})[section]
 const field=input(({goal:'¿Qué quieren lograr?',wish:'Algo que les encantaría hacer',trip:'Lugar por conocer'})[type],86)
 button('Agregar',()=>{const t=field.value.trim();if(!t)return setTip('Escribe algo primero.');edit(a=>a.unshift({id:Date.now(),day:today,t,type}))})
 const rows=all.filter(x=>x.type===type).sort((a,b)=>Number(!!a.done)-Number(!!b.done)||b.id-a.id)
 p(rows.filter(x=>x.done).length+' de '+rows.length+(type==='trip'?' visitados':' completados'))
 if(type==='trip')button('Explorar los lugares de nuestra historia',visit('atlas'))
 for(const x of rows){
 const box=card()
 el('small',box,mark(x)+' · '+dateLabel(x.day))
 el('h3',box,(x.done?'✓ ':'')+x.t)
 const change=f=>edit(a=>{const v=a.find(y=>y.id===x.id&&y.type===type);if(v)f(v)})
 if(x.mine){
 button(x.done?'Reabrir':type==='trip'?'Ya fuimos':'Cumplido',()=>change(v=>{v.done=!v.done}),box)
 button('A papelera',()=>change(v=>v.trash=true),box)
 }
 }
 }
 button('Actualizar',()=>show('Agenda'))
 setTip(link().who?'Compartido por perfil · Cada uno edita sus planes':'Solo en este dispositivo')
 }
 async function album40(){
 const wrap=el('article',body)
 let index=0,url='',generation=0
 clean=()=>{generation++;if(url)URL.revokeObjectURL(url)}
 try{
 const rows=await W.postcards40()
 if(!wrap.isConnected)return
 if(!rows.length){p('Usa Modo foto en San Fabián y elige Guardar aquí.');return}
 const count=el('small',wrap),img=el('img',wrap)
 const move=async n=>{
 const ticket=++generation
 index=(n+rows.length)%rows.length
 const item=rows[index]
 try{
 const blob=await item.load()
 if(ticket!==generation||!wrap.isConnected)return
 if(url)URL.revokeObjectURL(url)
 url=URL.createObjectURL(blob)
 img.src=url;img.alt='Postal de San Fabián '+(index+1)
 count.textContent=(index+1)+' de '+rows.length+' · '+item.date.toLocaleDateString('es-CL')
 }catch{setTip('No se pudo leer esta postal.')}
 }
 button('‹ Anterior',()=>move(index-1),wrap)
 button('Siguiente ›',()=>move(index+1),wrap)
 button('Descargar PNG',()=>{if(!url)return;const a=d.createElement('a');a.href=url;a.download='Postal-'+Date.now()+'.png';a.click()})
 p('Postales cifradas en este navegador. Descarga las que quieras conservar antes de borrar datos.')
 move(0)
 }catch{setTip('No se pudo abrir el álbum local.')}
 }
 const pages={Postales:album40,Agenda:agenda,Messenger:()=>chat(body,visit('social')),Cámara:booth,Perfil:profile,Casa:house,Tienda:shop,Carpetas:folders,Jardín:garden,Paint:paint,Fotolog:()=>journal('pic'),Papelera:()=>journal('trash'),Notas:()=>journal('note'),Citas:()=>journal('date'),Listas:lists}
 // A single source, filters before the existing master fader and analyser.
 const bands=[60,230,910,3600,12000],levels=read('bands4',[0,0,0,0,0]);let filters=[],context,preamp
 function eq(){
 if(!context)return
 const t=context.currentTime
 filters.forEach((f,i)=>f.gain.setTargetAtTime(levels[i],t,.035))
 preamp.gain.setTargetAtTime(10**(-Math.max(0,...levels)/20),t,.035)
 }
 W.eq4=(ctx,master,out)=>{
 context=ctx;let tail=preamp=ctx.createGain()
 filters=bands.map((frequency,i)=>{const f=ctx.createBiquadFilter();f.type=i===0?'lowshelf':i===4?'highshelf':'peaking';f.frequency.value=frequency;f.Q.value=.9;tail.connect(f);tail=f;return f})
 master.connect(preamp);tail.connect(out)
 const tap=ctx.createAnalyser();tap.fftSize=512;tail.connect(tap);W.analyzer4=tap;eq()
 }
 const receiver=dialog.querySelector('.receiver'),disc=el('span',receiver,'','record4')
 const cover=el('div',receiver,'','sleeve4'),num=el('small',cover),stamp=el('b',cover)
 function jacket(){
 const a=find(current()),t=a?.cues?.filter(m=>audio.currentTime>=m.at).pop()||a
 if(!t||cover.dataset.artist===t.title)return
 cover.dataset.artist=t.title
 const seed=Array.from(t.title).reduce((n,z)=>n*31+z.codePointAt(0)>>>0,0)
 cover.style.setProperty('--hue4',seed%360)
 num.textContent='FM 28';stamp.textContent=t.title.split(' ').map(x=>x[0]).slice(0,3).join('').toUpperCase()
 cover.title=t.title
 }
 audio.addEventListener('playing',jacket);audio.addEventListener('timeupdate',()=>{if(dialog.open)jacket()})
 jacket()
 const tools=el('details',dialog,'','studio4');el('summary',tools,'Estudio · Ecualizador y listas')
 dialog.querySelector('.vol28').after(tools)
 const bandRow=el('div',tools,'','band4')
 const sliders=bands.map((hz,i)=>{
 const l=el('label',bandRow),text=el('span',l),x=el('input',l);x.type='range';x.min=-9;x.max=9;x.step=1;x.value=levels[i]
 x.setAttribute('aria-label',hz+' Hz')
 const label=()=>text.textContent=(hz>=1000?hz/1000+'k':hz)+' · '+levels[i]+' dB'
 x.oninput=()=>{levels[i]=+x.value;label();eq();write('bands4',levels)};label();return x})
 const wave=el('canvas',tools,'','wave4');wave.width=510;wave.height=58
 const pen=wave.getContext('2d'),samples=new Uint8Array(512)
 let meter=0
 const drawWave=()=>{
 clearInterval(meter)
 if(reduced||d.hidden||!tools.open||!dialog.open||audio.paused)return
 meter=setInterval(()=>{
 if(!W.analyzer4)return
 W.analyzer4.getByteTimeDomainData(samples);pen.clearRect(0,0,510,58);pen.lineWidth=2;pen.strokeStyle='#ffd29b';pen.beginPath()
 for(let i=0;i<512;i++)pen.lineTo(i,29+(samples[i]-128)*.24)
 pen.stroke()
 },70)
 }
 new MutationObserver(drawWave).observe(dialog,{attributeFilter:['open'],attributes:true})
 tools.addEventListener('toggle',drawWave);d.addEventListener('visibilitychange',drawWave)
 audio.addEventListener('pause',drawWave);audio.addEventListener('playing',drawWave)
 const row=el('div',tools,'','controls4')
 for(const [t,a] of [['Plano',[0,0,0,0,0]],['Bass Boost',[6,2,-1,0,1]],['Voces',[-2,0,3,2,0]],['Noche',[1,1,0,-2,-3]]])btn(row,t,()=>sliders.forEach((x,i)=>{x.value=a[i];x.oninput()}))
 btn(row,'Mis listas',()=>show('Listas'))
 const counts=read('counts4',{}),pl=read('playlists4',[]);let savedId='',ticker=0
 let clipTimer=0,clipId=''
 W.stopClip4=()=>{clearTimeout(clipTimer);if(clipId&&current()===clipId&&sound.snapshot().enabled)power();clipId=''}
 W.listenClip4=t=>{
 if(live())return false
 W.stopClip4();clipId=t.id
 play(t.id,false,26).then(()=>{if(clipId===t.id)clipTimer=setTimeout(W.stopClip4,6500);else if(!clipId&&current()===t.id&&sound.snapshot().enabled)power()})
 return true
 }
 W.tracks4=()=>library().filter(t=>t.bpm&&available(t.id))
 audio.addEventListener('playing',()=>{const id=current();if(savedId!==id){savedId=id;counts[id]=(counts[id]||0)+1;write('counts4',counts)}})
 function pulse(){
 clearInterval(ticker);ticker=0
 if(reduced||d.hidden||audio.paused||!op.open||!stage.classList.contains('lamp43')||dialog.open||shell.open)return
 ticker=setInterval(()=>{const bins=sound.levels();stage.style.setProperty('--pulse',String(((bins[1]||0)+(bins[2]||0))/540))},100)
 }
 new MutationObserver(pulse).observe(op,{attributes:true,attributeFilter:['open']})
 for(const o of [dialog,shell])new MutationObserver(pulse).observe(o,{attributes:true,attributeFilter:['open']})
 new MutationObserver(pulse).observe(stage,{attributes:true,attributeFilter:['class']})
 audio.addEventListener('playing',pulse);audio.addEventListener('pause',()=>{pulse();stage.style.setProperty('--pulse','0')});d.addEventListener('visibilitychange',pulse)
 function lists(){
 const songlib=library().filter(x=>available(x.id)&&!x.cues)
 p('Listas en este navegador · '+songlib.length+' pistas disponibles.')
 const field=input('Nombre de la lista',36)
 button('Crear lista',()=>{if(!field.value.trim())return setTip('Escribe un nombre.');pl.push({name:field.value.trim(),ids:[]});write('playlists4',pl);show('Listas')})
 if(W.listNext4)button('Salir de la lista',()=>{W.stopList4();show('Listas')})
 for(const a of pl){
 const section=el('details',body);el('summary',section,a.name+' · '+a.ids.length)
 function run(shuffle){
 if(live()==='guest')return setTip('El DJ elige la lista.')
 const ids=a.ids.filter(available);if(!ids.length)return setTip('Elige una canción.')
 if(shuffle)for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 let i=0;W.listNext4=()=>ids[++i%ids.length];openRadio();play(ids[0])
 }
 button('▶ Reproducir',()=>run(false),section);button('Mezclar',()=>run(true),section);button('Eliminar lista',()=>{if(confirm('¿Quitar la lista y conservar las canciones?')){pl.splice(pl.indexOf(a),1);write('playlists4',pl);W.stopList4();show('Listas')}},section)
 for(const t of songlib){
 const b=button('',()=>{a.ids=a.ids.includes(t.id)?a.ids.filter(x=>x!==t.id):[...a.ids,t.id];write('playlists4',pl);update();section.firstChild.textContent=a.name+' · '+a.ids.length},section)
 function update(){b.textContent=(a.ids.includes(t.id)?'✓ ':'＋ ')+t.title}
 update()
 }
 }
 p('Las más escuchadas')
 for(const t of songlib.filter(t=>counts[t.id]).sort((a,b)=>counts[b.id]-counts[a.id]).slice(0,8))button(counts[t.id]+' × '+t.title,()=>{openRadio();play(t.id)})
 }
 W.stopList4=()=>{W.listNext4=null}
}
