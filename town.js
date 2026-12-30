import {plaza,mergePlaza} from './plaza.js'
import {walk,places,person,free} from './world.js'
import {connect} from './live.js'
import {salon} from './salon.js'
import {arcade} from './games.js'
const fresh=()=>({at:0,xp:0,coins:28,owned:[],visits:[],wins:0,flowers:0,hearts:0,pics:{},music:[0,0,0],seconds:0,duo:0,harvest:0,
 looks:[['#769457','#292025','#d89869',false,false,false,false],['#92c9b1','#291e2a','#f4bd8d',true,true,false,true]],
 home:{at:0,wall:0,floor:0,frame:4,items:[0,2,5,9,13,17,19,22,25,29],turns:{}},farm:{at:0,plots:[0,0,0,0,0,0]}})
export function start({read,write,map,pair,sound,open,hub,entries,calendar,reduced,tap,photo}){
 const d=document,$=s=>d.querySelector(s),names=window.names9,dlg=d.createElement('dialog')
 dlg.id='town12';dlg.setAttribute('aria-label','Nuestro pueblo')
 dlg.innerHTML='<canvas class="terrain" aria-label="Mapa del pueblo"></canvas><div class="rail top12"><button class="rank"></button><button class="duo">Los dos</button><button class="atlas">Mapa</button><button class="leave" aria-label="Ir al inicio">⌂ Inicio</button></div><div class="stick"><b></b></div><div class="rail bottom12"><button class="pose" aria-label="Gestos">♡</button><button class="near">Explorar</button><button class="run">Correr</button><button class="menu">Menú</button></div><div class="veil" hidden><div class="sheet51"><div class="tools51"><button class="back51">‹ Volver</button><button class="home51">⌂ Inicio</button></div><div class="paper"></div></div></div><div class="toast" role="status"></div>'
 d.body.append(dlg)
 const q=s=>dlg.querySelector(s),veil=q('.veil'),paper=q('.paper')
 let who='',s=read('world12',fresh()),side=0,remote,live,online=false,tm,stop=()=>{},invite,outgoing,partnerAt=0,active='',match,gameObj,peer
 const send=v=>live?.send(v),other=()=>remote&&Date.now()-remote.time<12500?remote:null
 const seasons=['Verano','Otoño','Invierno','Primavera'],season=Math.floor((Number(calendar().stamp.slice(5,7))%12)/3)
 const weather=()=>s.weather??(season===2?1:0)
 const world=walk({q,dlg,season,weather,vehicle:()=>s.vehicle||0,s:()=>s,side:()=>side,remote:other,travel,atlas,read,reduced,send})
 function resumeWalk(){
 const pos=read('lastWalk51'+who,null)
 if(pos&&Number.isFinite(pos.x)&&Number.isFinite(pos.y)&&free(pos.x,pos.y))Object.assign(world.pos,{x:pos.x,y:pos.y})
 }
 function rememberWalk(){write('lastWalk51'+who,{x:world.pos.x,y:world.pos.y})}
 resumeWalk();window.addEventListener?.('pagehide',()=>{if(dlg.open)rememberWalk()})
 const level=()=>Math.min(100,1+Math.floor(s.xp/60)),rank=()=>q('.rank').textContent='Nv. '+level()+' · ♥ '+s.coins
 function save(){s.at=Date.now();write('world12'+who,s);rank();window.refreshPlaza6?.()}
 function say(t){clearTimeout(tm);q('.toast').textContent=t;tm=setTimeout(()=>q('.toast').textContent='',2600)}
 function award(t,n=30,k=6){s.xp+=n;s.coins+=k;save();tap();say(t+'  +'+n+' XP  ♥ +'+k)}
 let direct=false,current=null,trail=[],restoring=false,phoneReturn=null
 function panelMode(on){
 veil.hidden=!on
 for(const k of ['.top12','.bottom12','.stick','.terrain'])q(k).inert=on
 }
 const home=()=>window.home51?window.home51():dlg.close()
 const clearPanel=()=>{world.reset();stop();stop=()=>{};active='';paper.replaceChildren();current=null}
 function walkOut(){
 direct=false;dlg.removeAttribute?.('data-direct');window.closePhone51?.();dismiss()
 }
 function dismiss(){
 clearPanel();trail=[];phoneReturn=null;panelMode(false)
 if(direct&&dlg.open){dlg.close();return}
 if(dlg.open){world.wake();q('.near').focus({preventScroll:true})}
 }
 function back(){
 if(active==='Salón de juegos'&&paper.querySelector?.('.salonBack51'))return paper.querySelector('.salonBack51').click()
 if(phoneReturn&&trail.length<=phoneReturn.depth){const resume=phoneReturn.resume;phoneReturn=null;restore();resume();return}
 restore()
 }
 function restore(){
 const prev=trail.pop()
 if(!prev)return dismiss()
 restoring=true
 try{prev.render();paper.scrollTop=prev.scroll}finally{restoring=false}
 }
 q('.back51').onclick=back;q('.home51').onclick=home
 function view(t){
 const routes={'Todo a mano':menu,'¿Dónde vamos?':atlas,'Nuestra casita':house,'Nuestra mascota':pet,'El huerto':farm,'Vestidor':closet,'Misiones':quests,'Nuestro año':stats,'Cine para dos':cinema,'Los dos':social,'Arcade':games,'Calendario':dates,'Cápsulas del tiempo':capsules,'De paseo':transport,'Almacén':market,'Mesa para dos':restaurant,'En casa':inside,'Salón de juegos':()=>window.isla4.play(),'La guantera':glove,'Aquí contigo':poses,'Más opciones':more}
 return Object.hasOwn(routes,t)?routes[t]:null
 }
 function node(tag,text='',parent=paper,cl=''){const el=d.createElement(tag);el.textContent=text;el.className=cl;parent.append(el);return el}
 const p=t=>node('p',t)
 function btn(t,fn,parent=paper,on=false){const b=node('button',t,parent,on?'on':'');b.onclick=()=>fn();return b}
 function list(items,cl=''){const grid=node('div','',paper,'grid12 '+cl);items.forEach(([t,f,on])=>btn(t,f,grid,on));return grid}
 function board(n){const a=node('div','',paper,'board12');a.style.gridTemplateColumns='repeat('+n+',1fr)';return a}
 function panel(t,label='Nuestro día 28',key=t,render=view(key)){
 const changed=current?.key!==key,scroll=paper.scrollTop||0
 let offset=changed?0:scroll
 if(changed&&!restoring){
 const idx=trail.findIndex(r=>r.key===key)
 if(idx!==-1){offset=trail[idx].scroll;trail.length=idx}
 else if(current?.render){trail.push({...current,scroll});if(trail.length>16)trail.shift()}
 }
 clearPanel();current={key,render};active=t;panelMode(true)
 node('small',label);node('h2',t);if(changed)q('.back51').focus({preventScroll:true})
 const page=current;paper.scrollTop=0
 if(offset)queueMicrotask(()=>{if(page===current)paper.scrollTop=offset})
 if(changed&&!reduced)paper.animate([{opacity:.4,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:250})
 }
 function exit(fn){dlg.close();fn?.()}
 const old=i=>open(i),story=fn=>{window.beginStory51?.();window.closePhone51?.();exit(fn)},go=i=>story(()=>window.routeGo(i)),film=()=>story(()=>$('#startFilm').click())
 veil.onclick=e=>{if(e.target===veil)back()};dlg.oncancel=e=>{if(!veil.hidden){e.preventDefault();back()}}
 dlg.onclose=()=>{if(dlg.open)return;rememberWalk();world.stop();direct=false;phoneReturn=null;dismiss();save();send({away:true})}
 function resetGoals(){
 const day=calendar().stamp,week=Math.floor((Date.parse(day)+259200000)/604800000)
 if(s.day!==day){s.day=day;s.daily=s.wins;s.base=s.flowers;s.box=s.flow=false}
 if(s.week!==week){s.week=week;s.weekly=s.wins;s.chest=false}
 }
 map.onclick=()=>{
 direct=false;dlg.removeAttribute?.('data-direct')
 dlg.showModal();world.start(calendar().night);resetGoals();rank()
 if(invite&&Date.now()<invite.exp)social()
 else if(!read('welcome12',false)){
 panel('Bienvenidos a casa','01  /  Nuestra isla')
 p('Camina con la palanca o con WASD. Toca una casa para visitarla. En el mapa puedes saltar a cualquier lugar.')
 list([['Empezar el paseo',dismiss,true],['Ver el mapa',atlas],['Álbum',gallery],['Los dos',social]]);write('welcome12',true)
 }else if(calendar().special)say(calendar().special)
 }
 function visit6(key='plazaHome'){
 const routes=plaza({state:()=>s,peer:()=>peer,profile:()=>who,side,calendar,names,panel,node,btn,list,p,board,save,award,say,entries,slides,travel,open:t=>window.town28(t),cleanup:fn=>{stop=fn},radio:music,cinema,market,closet,pet,farm,quests,capsules,game,games,phone:t=>window.phone4?.(t),read,sound})
 routes[key]()
 }
 function menu(){panel('Todo a mano','Mundo');list([['Celular',()=>window.phone4?.()],['Álbum',gallery],['Juegos',games],['Radio 28 FM',music],['Mi personaje',closet],['De paseo',transport],['La plaza',()=>visit6()],['Más opciones',more]],'menu52')}
 function more(){
 panel('Más opciones','Mundo')
 for(const [group,items] of [
 ['Lugares',[['Casita',house],['Jardín',()=>old(0)],['Restaurante',restaurant],['Almacén',market],['Cielo',()=>old(2)]]],
 ['Recuerdos',[['Calendario',dates],['Cápsulas',capsules],['Nuestro año',wrap],['Agregar foto',()=>old(4)]]],
 ['Actividad',[['Modo foto',camera],['Misiones',quests],['Logros',()=>hub(2)],['Resumen',stats]]],
 ['Preferencias',[['Ajustes',()=>old(5)],['Editar y compartir',()=>old(7)]]]
 ]){node('small',group);list(items,'group52')}
 }
 function atlas(){panel('¿Dónde vamos?',s.visits.length+' / 12 lugares');if(direct)btn('Caminar por el mundo',walkOut);list(places.map(o=>[(s.visits.includes(o.i)?'✓ ':'')+o.name,()=>travel(o.i)]),'map52');node('small','Actividades');list([['La plaza',()=>visit6()],['Buzón',()=>visit6('mail')],['La guantera',glove],['Salón de juegos',()=>window.isla4.play()],['Cabina de fotos',()=>window.phone4?.('Cámara')],['Misiones',quests],['Mi personaje',closet],['Menú',menu]])}
 function travel(i,revisit=false){
 const o=places[i];if(!revisit){const yr=annual();if(!yr.places.includes(i))yr.places.push(i);world.pos.x=o.x;world.pos.y=o.y+25
 world.refresh();if(!s.visits.includes(i)){s.visits.push(i);award(o.name,35,6)}}
 const unlock=(n,f)=>()=>level()>=n?f():say('Se abre en el nivel '+n)
 const pages=[house,cinema,games,null,farm,null,null,null,null,null,null,closet]
 if(pages[i])return pages[i]()
 panel(o.name,['','','','04 de diciembre · El sur','','Una mesa para dos','A la orilla del mar','19 de noviembre','Una ficha para cada uno','Pide un deseo a las 22:28','El regalo de Navidad'][i],o.name,()=>travel(i,true))
 list(({
 3:[['Refugio del sur',()=>visit6('cabin')],['Las cinco postales',()=>slides([4,5,6,7,8])],['Puente rojo',()=>photo(6)],['Fogata',()=>game('fogata')],['Pescar',()=>game('pesca')],['Cabaña',unlock(25,()=>{panel('Cabaña del bosque');image(4);list([['Pescar',()=>game('pesca')],['Encender fuego',()=>game('fogata')]])})],['Viajar al sur',()=>go(7)]],
 5:[['Cafetería',()=>visit6('cafe')],['Restaurante',restaurant],['Almacén',market],['Cocinar',()=>game('cocina')],['Pedir algo',()=>gesture('☕')],['Picnic',unlock(20,()=>slides([1,4,7,8]))]],
 6:[['Orilla del mar',()=>visit6('beach')],['Pescar',()=>game('pesca')],['Tesoro',()=>game('tesoro')],['Isla secreta',unlock(28,()=>secret(false))]],
 7:[['La guantera',glove],['Volver a esa noche',()=>go(6)],['Radio',music],['Carrera',()=>game('carrera')]],
 8:[['Bingo',()=>window.isla4.play()],['Cabina de fotos',()=>window.phone4?.('Cámara')],['Ping pong',()=>game('ping')],['Laberinto',()=>game('laberinto')],['Juegos clásicos',()=>old(3)]],
 9:[['Observatorio',()=>visit6('stars')],['Sentarse',()=>gesture('☕')],['Constelaciones',()=>old(2)],['Calendario',dates],['Aurora',unlock(50,()=>secret(true))]],
 10:[['Abrir el recuerdo',()=>go(13)],['Regalar',()=>visit6('mail')],['Armar una foto',()=>game('puzzle')]]
 })[i]);btn('Salir a caminar',walkOut)
 }
 function glove(){
 panel('La guantera','Una pista del primer nivel')
 const items=['Gomitas de eucalipto','Gomitas de sandía','Jugo de naranja','Red Bull de açaí']
 p('¿Qué dos cosas guardamos aquí?');const a=new Set()
 for(const [i,t] of items.entries()){const b=btn(t,()=>{if(a.has(i))a.delete(i);else a.add(i);b.textContent=(a.has(i)?'✓ ':'')+t
 if(a.size===2){if(a.has(0)&&a.has(3)){if(!s.glove){s.glove=true;award('La guantera',28,28)}panel('¡Te acordaste!');p('Red Bull de açaí y gomitas de eucalipto. ♥');btn('Volver al mapa',atlas)}else{glove();say('Inténtalo otra vez')}}})}
 }
 function poses(){panel('Aquí contigo');list(['♥ Abrazo','♡ Beso','∞ De la mano','♪ Bailar','☕ Sentarse','🌷 Regalar flor','🎁 Regalo','✦ Saludar'].map(t=>[t,()=>gesture(t.split(' ')[0])]))}
 function gesture(t){walkOut();world.gesture(t);if(t==='🌷'){s.flowers++;annual().flowers++}if(['♥','♡'].includes(t))s.hearts++;save();send({emote:t});if(t==='☕'&&world.near()?.i===9&&!s.bench){s.bench=true;award('Banca secreta',60,28)}}
 function secret(aurora){panel(aurora?'Aurora austral':'Isla del 28');const a=node('canvas','',paper,'screen12'),g=a.getContext('2d');let id
 function paint(t){const grad=g.createLinearGradient(0,0,0,150);grad.addColorStop(0,aurora?'#142949':'#902e63');grad.addColorStop(.6,aurora?'#26ae99':'#ffab58');grad.addColorStop(1,'#173747');g.fillStyle=grad;g.fillRect(0,0,300,150);g.fillStyle='#ffe4aa';for(let i=0;i<80;i++)g.fillRect(i*37%300,i*i%84,1,1)
 for(let j=0;j<55;j++){g.fillStyle=aurora?'#9fffab40':'#ffe79f59';g.fillRect(150+Math.sin(j*42+t/800)*j,90+j,12,1);if(aurora)g.fillRect(j*6,18+Math.sin(j*.18+t/800)*16,5,24)}
 g.fillStyle='#13292e';g.beginPath();g.ellipse(150,148,80,28,0,0,7);g.fill();person(g,141,123,s.looks[0]);person(g,159,123,s.looks[1]);if(!reduced)id=requestAnimationFrame(paint)}
 paint(0);stop=()=>cancelAnimationFrame(id);btn('Ver recuerdos',gallery)}
 function house(k=-1){
 panel('Nuestra casita','Toca o arrastra para decorar','Nuestra casita',()=>house(k))
 const h=s.home,icons=['📺','📻','🧊','🎮','🛋️','🛏️','💡','🖼️','🪴',read('pet10',null)?.icon||'🐾'],labels=['TV','Radio','Cocina','Consola','Sillón','Cama','Lámpara','Cuadro','Maceta','Mascota']
 const grid=board(6);grid.style.cssText+=';padding:8px;background:'+['#906145','#40585e','#608551','#84495d'][h.floor]+';border-top:16px solid '+['#e0ab77','#a0d983','#e49598','#a4abdc'][h.wall];grid.style.filter=h.dim?'brightness(.62)':''
 function change(){h.at=Date.now();save();send({home:h});house(k)}
 function move(a,b){if(a<0||b<0||b>=30)return;const v=h.items.indexOf(b);if(v>=0)h.items[v]=h.items[a];h.items[a]=b;k=a;change()}
 for(let j=0;j<30;j++){
 const i=h.items.indexOf(j),b=btn(icons[i]||'',()=>i>=0?house(i):move(k,j),grid,i>=0&&i===k)
 b.dataset.tile=j;b.setAttribute('aria-label',labels[i]||'Espacio '+(j+1));b.style.background='#ffffff15';b.style.transform='rotate('+(h.turns[i]||0)*90+'deg)'
 if(i===7){b.textContent='';b.style.background='center/cover url("'+entries[h.frame].src+'")'}
 if(i>=0){b.onpointerdown=e=>b.setPointerCapture(e.pointerId);b.onpointerup=e=>{const v=d.elementFromPoint(e.clientX,e.clientY)?.closest('[data-tile]');if(v&&v!==b)move(i,+v.dataset.tile)}}
 }
 if(k>=0){
 const use=[film,music,()=>game('cocina'),games,()=>gesture('☕'),()=>gesture('☾'),()=>{h.dim=!h.dim;change()},()=>slides([h.frame]),farm,pet]
 list([['Usar · '+labels[k],use[k],true],['Girar',()=>{h.turns[k]=((h.turns[k]||0)+1)%4;change()}],...(k===7?[['Otra foto',()=>{h.frame=(h.frame+1)%9;change()}]]:[])])
 }else p('Selecciona un objeto para usarlo o toca un espacio vacío para moverlo.')
 list([['Caminar por la casa',inside],['Pared',()=>{h.wall=(h.wall+1)%4;change()}],['Piso',()=>{h.floor=(h.floor+1)%4;change()}],['Mascota',pet],['Casa clásica',()=>old(6)],['Huerto',farm],['Vestidor',closet],['Buzón',()=>visit6('mail')]])
 }
 function pet(){
 const a=read('pet10',null);panel(a?.name||'Nuestra mascota','Nuestro día 28','Nuestra mascota',pet);if(a)p(({ '🐈':'Curiosa · Le gusta descansar en casa','🐕':'Aventurero · Le encanta pasear','🐇':'Juguetón · Prefiere el huerto'})[a.icon]||'')
 const set=v=>{write('pet10',v);window.shareItem10?.('pet',v);pet()}
 if(!a){p('Elijan a quién adoptar.');list(['🐈','🐕','🐇'].map(icon=>[icon,()=>set({icon,love:1})]));return}
 const icon=p(a.icon+(a.hat||'')+'  ·  '+a.love+' corazones'+(a.sleep?' · Durmiendo':''))
 const name=node('input');name.maxLength=18;name.placeholder='Nombre';name.value=a.name||''
 list([['Guardar nombre',()=>set({...a,name:name.value.trim()})],['Alimentar',()=>{set({...a,love:a.love+1,sleep:false});award('Ñam',6,1)}],[a.sleep?'Despertar':'Dormir',()=>set({...a,sleep:!a.sleep})],[a.stay?'Seguirme':'Quedarse',()=>set({...a,stay:!a.stay})],['Accesorio',()=>set({...a,hat:a.hat==='🎀'?'🎩':a.hat?'':'🎀'})],['Truco',()=>{if(level()<5)return say('Nivel 5');if(!reduced)icon.animate([{transform:'translateY(-12px)'},{transform:'rotate(5deg)'},{transform:'translateY(0)'}],{duration:720});say('¡Salto!')}],['Casa',house]])
 }
 function farm(){
 panel('El huerto');p('Siembra, riega y vuelve a cosechar. Cada brote tarda un minuto.')
 const f=s.farm,grid=board(3)
 f.plots.forEach((v,i)=>btn(!v?'＋':v===1?'🌱':Date.now()<v?'🌿':'🌷',()=>{
 if(i>=3&&level()<10)return say('Más tierra en el nivel 10')
 if(v>Date.now())return say('Faltan '+Math.ceil((v-Date.now())/1000)+' s')
 f.plots[i]=!v?1:v===1?Date.now()+60000:0;f.at=Date.now()
 if(v>1){s.harvest++;award('Cosecha',32,8)}else say(v?'Regado':'Sembrado')
 save();send({farm:f});farm()},grid))
 btn('Árbol de los dos · '+s.harvest+'/5',()=>s.harvest>=5?gesture('🌳'):say('Cosecha cinco flores'))
 const id=setTimeout(farm,5000);stop=()=>clearTimeout(id)
 }
 function closet(i=side){
 panel('Vestidor','Taller · ♥ '+s.coins);list([['Transporte',transport],['Almacén',market]])
 const look=s.looks[i],a=node('canvas','',paper,'portrait');a.width=100;a.height=50
 const g=a.getContext('2d');person(g,35,45,s.looks[0]);person(g,65,45,s.looks[1])
 if(!who)list(names.map((x,j)=>[x,()=>{side=j;closet(j)},j===i]))
 const change=(k,v)=>{look[k]=v;save();closet(i)}
 list(['#769457','#92c9b1','#24222b','#ca6a44','#95417c','#ffe899'].map((v,j)=>{const own=j<3||s.owned.includes(j);return [['Verde','Menta','Negro','Terracota','Ciruela','Dorado'][j]+(own?'':j===5&&level()<15?' · Nv. 15':' · ♥ 20'),()=>{
 if(!own){if(j===5&&level()<15)return say('Nivel 15');if(s.coins<20)return say('Te faltan corazones');s.coins-=20;s.owned.push(j)}change(0,v)},look[0]===v]}))
 const cycle=(k,a)=>change(k,a[(a.indexOf(look[k])+1)%a.length])
 list([['Pelo',()=>cycle(1,['#211926','#694332','#b37649','#e1ba72'])],['Piel',()=>cycle(2,['#f4bd8d','#d89869','#995136','#784532'])],...['Lentes','Tiara','Mochila','Pelo largo'].map((x,j)=>[x,()=>change(j+3,!look[j+3]),look[j+3]])])
 }
 function gallery(filter='Todo'){
 panel('Postales','Álbum privado','Postales',()=>gallery(filter))
 const id=i=>entries[i].uuid||entries[i].id,trash=read('trash12',[]),hearts=read('favs12',[])
 const items=entries.map((e,i)=>({e,i,day:['07-29','08-20','09-28','10-03'][i]||(i<9?'12-04':e.date.slice(5)),place:['Cine','Juegos','Septiembre','Cumpleaños'][i]||(i<9?'San Fabián':'Nuevas')}))
 const filters=['Todo','Favoritos','Tal día como hoy',...new Set(items.map(a=>a.place)),...new Set(items.map(a=>'Mes '+a.day.slice(0,2))),'Papelera']
 const select=node('select');select.setAttribute('aria-label','Filtrar recuerdos')
 filters.forEach(t=>{node('option',t,select).selected=t===filter});select.onchange=()=>gallery(select.value)
 const ids=items.filter(({i,e,day,place})=>filter==='Papelera'?trash.includes(id(i)):!trash.includes(id(i))&&(filter==='Todo'||filter===place||filter==='Mes '+day.slice(0,2)||filter==='Tal día como hoy'&&day===calendar().stamp.slice(5)||filter==='Favoritos'&&(hearts.includes(id(i))||e.id&&window.isMarked(e.id)))).map(a=>a.i)
 list([['Presentación',()=>ids.length?slides(ids):say('Sin fotos')],['Añadir y respaldar',()=>old(4)],['Capítulos y videos',()=>{open(7);pair.viewer($('#area9'))}]])
 if(!ids.length)p('No hay fotos para este filtro.')
 const grid=node('div','',paper,'grid12 wall12')
 for(const i of ids){
 const e=entries[i],b=btn('',()=>{panel(e.title,e.date,"foto51",null);image(i);const toggle=(k,a)=>{write(k,a.includes(id(i))?a.filter(v=>v!==id(i)):[...a,id(i)]);gallery(filter)}
 list([['Ampliar',()=>photo(i)],['♥ Personal',()=>toggle('favs12',hearts),hearts.includes(id(i))],[filter==='Papelera'?'Restaurar':'Ocultar',()=>toggle('trash12',trash)],['Volver',()=>gallery(filter)]])
 p('Ocultar solo afecta a estas postales en este dispositivo. Los originales se conservan.')},grid)
 const img=node('img','',b);img.loading='lazy';img.src=e.src;img.alt=e.title;if(e.id===4)img.style.transform='rotate(-90deg)';node('span',e.title,b)
 }
 }
 function image(i){const img=node('img','',paper,'photo12');img.src=entries[i].src;img.alt=entries[i].title;if(entries[i].id===4)img.style.transform='rotate(-90deg) scale(.76)';s.pics[i]=(s.pics[i]||0)+1;save();if(!reduced)img.animate([{opacity:0},{opacity:1}],{duration:750})}
 function slides(ids,j=0,play=true){
 const i=ids[j];panel(entries[i].title,entries[i].date,'slides51',null);image(i)
 const step=n=>slides(ids,(j+n+ids.length)%ids.length,play)
 list([['‹ Anterior',()=>step(-1)],[play?'Pausar':'Continuar',()=>slides(ids,j,!play)],['Siguiente ›',()=>step(1)],['Álbum',gallery]])
 if(play&&ids.length>1){const id=setTimeout(()=>step(1),5200);stop=()=>clearTimeout(id)}
 }
 function quests(){
 resetGoals();const cal=calendar()
 panel('Misiones','Nivel '+level()+' / 100  ·  ♥ '+s.coins)
 const bar=node('progress');bar.max=60;bar.value=level()===100?60:s.xp%60
 p(s.xp+' XP · '+(cal.special||'Un paseo por el pueblo'))
 const claim=(k,desc,ready,n)=>[ (s[k]?'✓ ':ready?'Abrir · ':'')+desc,()=>{if(s[k]||!ready)return say(s[k]?'Ya lo abriste':'Sigue explorando');s[k]=true;award('Cofre',n,28);quests()}]
 list([claim('box','Hoy · ganar una partida',s.wins>s.daily,60),claim('flow','Hoy · regalar una flor',s.flowers>s.base,30),claim('chest','Semana · cinco victorias',s.wins-s.weekly>=5,180),claim('world','Visitar los 12 lugares',s.visits.length===12,120)])
 if(cal.special)list([claim('event'+cal.stamp,cal.special,true,80)])
 if(peer?.mission?.date===cal.stamp)list([claim('quest'+peer.mission.id,peer.mission.title,peer.mission.kind?s.flowers>s.base:s.wins>s.daily,peer.mission.xp)])
 p('5 · Truco de mascota  /  10 · Más huerto  /  15 · Dorado  /  20 · Picnic  /  25 · Cabaña  /  28 · Isla secreta  /  50 · Aurora')
 list([['Arcade',games],['Gestos',poses],['Calendario',dates]])
 }
 function stats(){
 panel('Nuestro año','Desde la versión 12')
 const best=Object.entries(s.pics).sort((a,b)=>b[1]-a[1])[0]?.[0],top=s.music.indexOf(Math.max(...s.music))
 for(const str of [s.visits.length+' lugares · '+s.wins+' partidas completadas',s.hearts+' corazones · '+s.flowers+' flores · '+s.harvest+' cosechas',Math.floor(s.seconds/60)+' minutos en la isla · '+Math.floor(s.duo/60)+' en pareja',best!=null&&entries[best]?'Postal más vista · '+entries[best].title:'',s.music[top]?'Más escuchada · '+sound.tracks[top].title:''])if(str)p(str)
 list([['Resumen completo',()=>old(8)],['Misiones',quests]])
 }
 const player=$('#filmPlayer'),range=$('#filmSeek'),audio=$('#music')
 let synced='',host=false
 function cinema(){panel('Cine para dos');list([['Ver película',film],['Invitar al cine',()=>ask('cine')],['Película de fotos',()=>slides(entries.map((_,i)=>i))],['Música',music]])}
 function music(){
 if(window.openFM28)return window.openFM28()
 const state=sound.snapshot();panel('Nuestra radio','Una pista a la vez')
 list(sound.tracks.map((t,i)=>[t.title+(window.localTracks[t.key]?'':' · Falta importar'),async()=>{
 if(!window.localTracks[t.key])return say('Usa el reproductor de la historia para importar la canción.')
 if(i===state.i&&state.enabled)await sound.toggle();else await sound.select(i)
 if(active==='Nuestra radio')music()},state.i===i&&state.enabled]))
 list([['Escuchar juntos',()=>window.openFM28?window.openFM28(true):ask('radio')],['Reproductor',()=>exit(()=>$('#songs').click())]])
 if(synced)btn('Dejar de sincronizar',()=>{end();music()})
 }
 function end(){if(synced)send({end:synced});synced='';host=false}
 function sync(){
 if(!synced||!host)return
 const a=sound.snapshot()
 send({sync:synced,video:player.open?+range.value:null,paused:player.classList.contains('film-paused'),song:a.i,enabled:a.enabled&&!a.extraId,time:audio.currentTime})
 }
 player.addEventListener('close',()=>{if(synced==='cine')end()})
 for(const selector of ['#filmPlayPause','#filmNext','#filmPrev','#filmSeek'])$(selector).addEventListener(selector==='#filmSeek'?'change':'click',()=>setTimeout(sync,90))
 function applySync(v){
 if(v.sync==='cine'&&player.open&&Number.isFinite(v.video)){
 if(Math.abs(+range.value-v.video)>1){range.value=String(v.video);range.dispatchEvent(new Event('input'))}
 if(player.classList.contains('film-paused')!==v.paused)$('#filmPlayPause').click()
 }
 const track=sound.tracks[v.song],a=sound.snapshot()
 if(!v.enabled){if(a.enabled)sound.toggle();return}
 if(!track||!window.localTracks[track.key]){if(a.enabled)sound.toggle();if(dlg.open)say('Falta importar esta pista en tu dispositivo');return}
 if(!a.enabled||a.i!==v.song)sound.select(v.song)
 else if(Number.isFinite(audio.duration)&&Math.abs(audio.currentTime-v.time)>1.5)audio.currentTime=Math.max(0,Math.min(audio.duration,v.time))
 }
 function social(){
 panel('Los dos',online?'Canal conectado':'Modo local')
 if(!who){p('Conecta tu perfil para ver a tu pareja y enviar invitaciones. En un solo dispositivo pueden jugar por turnos.');btn('Conectar perfil',()=>old(7));return}
 p(names[side]+' · '+(Date.now()-partnerAt<14000?names[1-side]+' en línea':'Esperando a '+names[1-side]))
 if(invite&&Date.now()<invite.exp){
 const v=invite;p('Invitación · '+v.type)
 list([['Aceptar',()=>{invite=null;send({yes:v.id});join(v,false)},true],['Ahora no',()=>{invite=null;send({no:v.id});social()}]])
 }
 list([['Ir a su lado',()=>{if(!other())return say('Tu pareja aún no está en el mapa');world.pos.x=remote.x;world.pos.y=remote.y;walkOut()}],['Invitar al cine',()=>ask('cine')],['Escuchar juntos',()=>window.openFM28?window.openFM28(true):ask('radio')],['Minigolf en pareja',()=>ask('golf')],['Escape en pareja',()=>ask('escape')],['Gato en línea',()=>ask('gato')],['Puzzle en pareja',()=>ask('puzzle')],['Cocinar juntos',()=>ask('cocina')],['Perfil y fotos',()=>old(7)]])
 if(synced)btn('Desconectar reproducción',()=>{end();social()})
 if(who==='j')btn('Crear misión',()=>{panel('Misión de hoy');const b=node('select');for(const t of [28,60,100])node('option',t+' XP',b).value=t
 list(['Gana una partida','Regala una flor'].map((title,kind)=>[title,()=>{s.mission={id:Date.now(),kind,title,xp:+b.value,date:calendar().stamp};save();say('Lista para sincronizar')}]))})
 }
 function ask(type){
 if(!who)return social()
 if(!online||Date.now()-partnerAt>14000)return say('Ambos deben estar conectados y con la página abierta')
 outgoing={type,id:crypto.randomUUID(),exp:Date.now()+45000};send({invite:outgoing});say('Invitación enviada · 45 s')
 }
 function join(v,leader){
 if(['cine','radio'].includes(v.type)){
 synced=v.type;host=leader
 if(synced==='cine')film();else music()
 if(leader)setTimeout(sync,450)
 }else game(v.type,v.id,leader)
 }
 function merge(a){
 for(const k of ['home','farm'])if(a?.[k]?.at>s[k].at){s[k]=a[k];if(active==='Nuestra casita'&&k==='home')house();if(active==='El huerto'&&k==='farm')farm();save()}
 }
 function receive(v){
 partnerAt=Date.now();if(Object.hasOwn(v,'valley1')){window.partnerValley1?.(v.valley1);return}if(v.loft){window.isla4?.receiveLoft?.(v.loft);return}if(v.u4){window.in4?.(v.u4);return}if(v.fm){window.receiveFM28?.(v.fm);return}
 if(v.away)remote=null
 if(Number.isFinite(v.x)&&Number.isFinite(v.y)&&free(v.x,v.y)&&Array.isArray(v.look)){remote={...v,time:Date.now()};if(veil.hidden)world.wake()}
 if(v.emote&&dlg.open)say(names[1-side]+'  '+v.emote)
 if(v.home||v.farm)merge(v)
 if(v.invite&&['cine','radio','gato','puzzle','cocina','escape','golf'].includes(v.invite.type)){
 invite=v.invite;q('.duo').textContent='Invitación'
 if(dlg.open){if(active==='Los dos')social();say('Invitación · Abre «Los dos»')}
 else {map.textContent='Invitación';setTimeout(()=>map.textContent='Mundo',45000)}
 }
 if(outgoing&&outgoing.exp>Date.now()&&v.yes===outgoing.id&&dlg.open){const a=outgoing;outgoing=null;join(a,true)}
 if(outgoing&&v.no===outgoing.id){say('Quizás más tarde');outgoing=null}
 if(v.sync&&v.sync===synced&&!host)applySync(v)
 if(v.end&&v.end===synced)synced=''
 if(v.match&&v.match===match)gameObj?.receive(v)
 }
 window.save12=()=>s
 window.restore12=a=>{if(a?.at>s.at){s={...fresh(),...a};resetGoals();save()}}
 window.peer12=a=>{if(!a)return;peer={...a};merge(a);if(a.valley1?.life?.room)window.partnerValley1?.({layout:a.valley1.life.room})
 if(mergePlaza(s,a)){save();if(active==='Buzón')visit6('mail');if(dlg.open&&s.plaza6.inbox?.some(g=>!g.opened))say('Hay un regalo en el buzón')}
 if(peer.mission?.date!==calendar().stamp||who!=='c')peer.mission=null}
 window.link12=async()=>{
 peer=null;who=pair.role();side=who==='j'?0:1;resumeWalk()
 s=read('world12'+who,null)||{...structuredClone(s),plaza6:{},at:0};resetGoals();rank();window.refreshPlaza6?.()
 try{live=await connect(pair,receive,ok=>{online=ok;if(ok)send({present:true});else remote=null})}catch{online=false}
 }
 function games(){panel('Arcade');p('Jueguen en esta pantalla o inviten desde «Los dos».');list([
 ...Object.entries({golf:'Minigolf',escape:'Escape del sur',gato:'Gato',puzzle:'Puzzle',cocina:'Cocina',laberinto:'Laberinto',tesoro:'Tesoro',pesca:'Pesca',carrera:'Carrera',ping:'Ping pong',fogata:'Fogata'}).map(([k,t])=>[t,()=>game(k)]),['Salón · Nuevos juegos',()=>window.isla4.play()],['Arcade de la plaza',()=>visit6('arcade')],['11 clásicos',()=>old(3)],['Los dos',social]])}
 function game(type,id=null,leader=true){
 panel('Arcade',id?'En línea':'En este dispositivo','game51',null);match=id
 gameObj=arcade({type,id,leader,names:leader===!side?names:[...names].reverse(),node,p,btn,board,paper,list,entries,send:v=>send({...v,match:id}),won:()=>{annual().games++;s.wins++;award('Partida completada',40,8)},back:games})
 stop=()=>{gameObj?.close();gameObj=null;match=null}
 }
 setInterval(()=>{
 if(d.hidden)return
 const a=sound.snapshot();if(a.enabled&&!audio.paused)s.music[a.i]+=5
 if(dlg.open){if(veil.hidden)rememberWalk();const yr=annual();yr.seconds+=5;s.seconds+=5;if(Date.now()-partnerAt<14000){s.duo+=5;yr.duo+=5}}
 if(dlg.open||a.enabled)save()
 if(online){send({present:true});sync()}
 q('.duo').textContent=invite&&invite.exp>Date.now()?'Invitación':Date.now()-partnerAt<14000?'● Los dos':'Los dos'
 },5000)
 for(const [k,fn] of Object.entries({pose:poses,atlas,leave:home,menu,rank:quests,duo:social}))q('.'+k).onclick=()=>fn()
 function dates(){
 panel('Calendario',calendar().stamp+' · Chile')
 const day=calendar().stamp,months=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']
 const events=[['01-01','Año nuevo'],['02-14','San Valentín'],['04-04','Cumpleaños de '+names[0]],['07-28','Nuestro aniversario',0],['07-29','Dos entradas',2],['08-20','Modo cooperativo',3],['09-28','A mi lado',4],['10-03','Cumpleaños de '+names[1],5],['10-31','Noche de disfraces'],['11-19','Neón',6],['12-04','San Fabián',7],['12-25','Navidad',13]]
 const future=events.map(([md,title,i])=>({date:(+day.slice(0,4)+(md<day.slice(5)?1:0))+'-'+md,title,i})).sort((a,b)=>a.date.localeCompare(b.date))
 p('Próxima fecha · '+future[0].title+' · '+future[0].date)
 list([['Cada 28',()=>hub(3)],['Cápsulas',capsules],['Misiones',quests],['Nuestro año',stats]])
 list(future.map(({date,title,i})=>[date.slice(-2)+' '+months[+date.slice(5,7)-1]+' · '+title,()=>i!=null?go(i):say(date+' · '+title),day===date]))
 }
 function capsules(){
 panel('Cápsulas del tiempo')
 p('Guarda una foto del recorrido para volver a verla en una fecha especial. El original permanece en el álbum.')
 const a=node('select');entries.slice(0,9).forEach((e,i)=>node('option',e.title,a).value=i)
 const b=node('input');b.type='date';b.min=calendar().stamp;b.value=b.min
 const set=s.capsules||[]
 btn('Guardar cápsula',()=>{if(!b.value||b.value<b.min)return say('Elige una fecha futura');if(set.length>=60)return say('Ya tienes 60 cápsulas');s.capsules=[...set,{day:b.value,pic:+a.value}];save();capsules()})
 if(set.length)list(set.map(x=>[x.day+(x.day<=b.min?' · Abrir':' · Cerrada'),()=>x.day<=b.min?slides([x.pic]):say('Se abre el '+x.day)]))
 btn('Capítulos compartidos',()=>old(7))
 }
 function transport(){
 panel('De paseo',seasons[season]+' · '+(calendar().night?'Noche':'Día'))
 p('Elige cómo recorrer la isla.')
 list(['A pie','Bicicleta','Camioneta'].map((t,i)=>[t,()=>{s.vehicle=i;save();dismiss()},(s.vehicle||0)===i]))
 list(['Despejado','Lluvia','Nieve'].map((t,i)=>[t,()=>{s.weather=i;save();dismiss()},weather()===i]))
 btn('Modo foto',camera)
 }
 function camera(){
 const before=current?.render?{...current,scroll:paper.scrollTop}:null
 clearPanel();panelMode(false);world.refresh()
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
 if(!dlg.open||!veil.hidden)return
 const source=q('.terrain'),a=d.createElement('canvas');a.width=source.width*2;a.height=source.height*2
 const c=a.getContext('2d');c.drawImage(source,0,0,a.width,a.height)
 c.fillStyle='#081f20bd';c.fillRect(0,a.height-57,a.width,57);c.fillStyle='#ffe9b3';c.font='italic 22px Georgia';c.fillText('Nuestro día 28   /   '+calendar().stamp,20,a.height-21)
 if(before)trail.push(before);panel('Modo foto','Una postal de la isla');const img=node('img','',paper,'photo12');img.src=a.toDataURL('image/png');img.alt='Nuestra isla'
 list([['Guardar en el dispositivo',()=>{const link=d.createElement('a');link.download='Isla-'+calendar().stamp+'.png';link.href=img.src;link.click()}],['Otra toma',camera]])
 }))
 }
 function market(){
 panel('Almacén','Saldo · ♥ '+s.coins)
 p('Usa corazones del juego para preparar una mesa o regalar flores.')
 const products=['🍓 Frutillas','🥐 Croissants','🌷 Tulipanes']
 const basket=s.basket||[0,0,0]
 list(products.map((t,i)=>[t+' · ♥ 3  ('+basket[i]+')',()=>{if(s.coins<3)return say('Completa una misión para ganar corazones');basket[i]++;s.basket=basket;s.coins-=3;save();market()}]))
 list([['Regalar ramo',()=>{if(!basket[2])return say('Faltan tulipanes');basket[2]--;gesture('🌷')}],['Restaurante',restaurant]])
 }
 function restaurant(){
 panel('Mesa para dos');btn('Pedir dos hamburguesas · ♥ 4',()=>{if(s.coins<4)return say('Faltan corazones');s.coins-=4;s.burgers=(s.burgers||0)+1;save();gesture('☕');say('Dos hamburguesas en la mesa ♥')});const basket=s.basket||[0,0,0]
 p('Desayuno de la casa · frutillas y croissants.')
 list([['Preparar desayuno',()=>{if(!basket[0]||!basket[1])return say('Consigue ambos ingredientes en el almacén');basket[0]--;basket[1]--;s.breakfast=(s.breakfast||0)+1;award('Desayuno para dos',20,2);slides([4,7,8])}],['Almacén',market],['Cocinar',()=>game('cocina')],['Invitar a cocinar',()=>ask('cocina')]])
 }
 function inside(){
 panel('En casa','Toca un espacio para caminar')
 const grid=board(6);grid.classList.add('room28')
 const h=s.home,icons=['📺','📻','🧊','🎮','🛋️','🛏️','💡','🖼️','🪴',read('pet10',null)?.icon||'🐾']
 let pos=Array.from({length:30},(_,i)=>i).find(i=>!h.items.includes(i)),path=[],timer
 const cells=[],step=()=>{if(!path.length)return;cells[pos].textContent='';pos=path.shift();cells[pos].textContent='🧍';timer=setTimeout(step,reduced?0:155)}
 const move=i=>{const target=h.items.indexOf(i);if(target>=0)return house(target)
 const queue=[[pos]],visited=new Set([pos])
 while(queue.length){const a=queue.shift(),j=a.at(-1);if(j===i){clearTimeout(timer);path=a.slice(1);step();return}
 for(const k of [j-6,j+6,j-1,j+1])if(k>=0&&k<30&&Math.abs(j%6-k%6)<=1&&!visited.has(k)&&!h.items.includes(k)){visited.add(k);queue.push([...a,k])}}
 say('Mueve un mueble para abrir camino')}
 for(let i=0;i<30;i++)cells.push(btn(i===pos?'🧍':icons[h.items.indexOf(i)]||'',()=>move(i),grid))
 stop=()=>clearTimeout(timer);list([['Decorar',house],['Almacén',market],['Restaurante',restaurant],['Volver al jardín',dismiss]])
 }
 function wrap(){
 const year=calendar().stamp.slice(0,4),a=s.years?.[year]||{seconds:0,duo:0,places:[],games:0,flowers:0}
 panel('Nuestro '+year,'Resumen del año','year51',wrap)
 const cards=[[a.places.length,'lugares recorridos'],[a.games,'partidas completadas'],[a.flowers,'flores regaladas'],[Math.floor(a.seconds/60),'minutos en la isla'],[Math.floor(a.duo/60),'minutos conectados juntos']]
 const wall=node('div','',paper,'grid12')
 cards.forEach(([n,t],i)=>{const item=node('p','',wall);node('b',n,item,'year28');node('span',t,item);if(!reduced)item.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:390,delay:i*95,fill:'both'})})
 p('Desde el estreno del remake. El resumen histórico conserva los datos anteriores.')
 list([['Historial',stats],['Postales',gallery],['Calendario',dates],['Logros',()=>hub(2)]])
 }
 function annual(){
 const y=calendar().stamp.slice(0,4);s.years??={}
 return s.years[y]??={seconds:0,duo:0,places:[],games:0,flowers:0}
 }
 window.isla4={
 fromPhone:(fn,resume)=>{fn();phoneReturn={resume,depth:trail.length}},state:()=>s,peer:()=>peer,save,award,send,other,side:()=>side,entries,
 launch:fn=>{if(!dlg.open){direct=true;dlg.setAttribute('data-direct','');dlg.showModal();world.start(calendar().night);resetGoals();rank()}fn()},
 play:()=>{panel('Salón de juegos');stop=salon({paper,node,p,btn,list,board,names,entries,read,write,side,send,award,save,state:s,peer,back:games,online:()=>online&&Date.now()-partnerAt<14000})},
 travel
 }
 window.roomStyle3=()=>s.looks.map((look,i)=>i!==side&&other()?.look||look)
 window.drawRoom3=(c,look)=>{const ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);person(ctx,16,43,look)}
 window.roomPhoto3=i=>entries[i%entries.length]?.src
 window.refresh3?.()
 window.fmLink28={send:fm=>send({fm}),status:()=>({who,online,near:online&&Date.now()-partnerAt<14000,invite:invite&&Date.now()<invite.exp}),stop:end}
 window.town28=name=>{
 const run={plaza:()=>visit6(),mail:()=>visit6('mail'),tree:()=>visit6('garden'),cinema,puzzle:()=>game('puzzle'),atlas,camera,restaurant,inside,farm,poses,transport,closet,market,dates,gallery,games,stats:wrap,social,pet,quests,house,capsules}[name];if(!run)return
 if(!dlg.open){direct=true;dlg.setAttribute('data-direct','');dlg.showModal();world.start(calendar().night)}resetGoals();rank();run()
 }
 resetGoals();rank();if(pair.role())window.link12()
}
