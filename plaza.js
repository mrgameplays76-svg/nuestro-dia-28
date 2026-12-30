// Each profile owns its deliveries. Receiving a package never edits the sender's save.
const presents=['Tulipanes','Peluche','Chocolate','Estrella de papel']
const icons=['🌷','🧸','🍫','⭐']
const chapters=[['Julio','Dos entradas',[0]],['Agosto','Dos controles',[1]],['Septiembre','Estar contigo',[2]],['Octubre','La cumpleañera',[3]],['Noviembre','Una noche de neón',[]],['Diciembre','San Fabián',[4,5,6,7,8]]]
export function mergePlaza(s,other){
 if(!other?.plaza6)return false
 const a=s.plaza6??={},b=other.plaza6
 let dirty=false
 if(b.wall?.at>(a.wall?.at||0)&&[0,1,2,3].includes(b.wall.id)){a.wall={...b.wall};dirty=true}
 for(const gift of b.sent||[]){
 if(!Number.isInteger(gift.kind)||!presents[gift.kind]||!/^\d{4}-\d{2}-\d{2}$/.test(gift.day))continue
 const inbox=a.inbox??=[]
 if(!inbox.some(v=>v.day===gift.day)){inbox.push({kind:gift.kind,day:gift.day});dirty=true}
 }
 return dirty
}
export function plaza({state,peer,profile,calendar,names,side,panel,node,btn,list,p,board,save,award,say,entries,slides,travel,open,cleanup,radio,cinema,market,closet,pet,farm,quests,capsules,game,games,phone,read,sound}){
 const s=state(),a=s.plaza6??={},today=calendar().stamp,months=calendar().months||0
 const bothWater=()=> (a.water||0)+(peer()?.plaza6?.water||0)
 const other=names[1-side],pending=()=>a.inbox?.filter(x=>!x.opened)||[]
 const page=(title,fn,sub='La plaza')=>panel(title,sub,'plaza6/'+title,fn)
 const scene=(kind,caption)=>{
 const box=node('div','',undefined,'vista6 '+kind)
 for(const c of ['sun','ridge','bank','nearby'])node('i','',box,c)
 if(caption)node('strong',caption,box)
 return box
 }
 function plazaHome(){
 page('La plaza',plazaHome,calendar().special||'Nuestro pequeño mundo')
 const v=scene(calendar().night?'night':'day',months+' meses juntos')
 node('span','⌂',v,'cottage')
 if(today.endsWith('-28')&&a.surprise!==today)btn('Recoger la estrella del 28',()=>{if(a.surprise===today)return;a.surprise=today;a.stars=(a.stars||0)+1;award('Estrella del mes',28,2);plazaHome()})
 const n=pending().length
 list([['Buzón'+(n?' · '+n:''),mail,n>0],['Cafetería',cafe],['Orilla del mar',beach],['Observatorio',stars],['Jardín',garden],['Caja de recuerdos',box],['Arcade',arcade],['Centro comercial',mall]],'menu52')
 node('small','Para desconectar')
 list([['Descansar',rest],['Cine para dos',cinema],['San Fabián',cabin],['Misiones',quests]])
 }
 function mail(){
 page('Buzón',mail,'Regalos · ♥ '+s.coins)
 if(!profile()) {p('Conecta tu perfil en «Los dos» para enviar y recibir regalos.');btn('Los dos',()=>open('social'));return}
 const gift=pending()[0]
 if(gift){
 scene('day','Un paquete de '+other)
 btn('Abrir paquete',()=>{gift.opened=true;a.display=gift.kind;save();mail();say('Recibiste '+presents[gift.kind])})
 }else if(a.display!=null)scene('day',icons[a.display]+'  '+presents[a.display])
 else p('Los paquetes de '+other+' aparecerán aquí al sincronizar.')
 if(a.sent?.some(x=>x.day===today))p('Tu regalo de hoy está guardado. Se entrega al sincronizar ambos perfiles.')
 else{
 p('Deja un detalle para '+other+'. Puedes enviar uno al día.')
 list(presents.map((name,i)=>[icons[i]+' '+name+' · ♥ 4',()=>{
 if(state()!==s||!profile()||a.sent?.some(x=>x.day===today))return
 if(s.coins<4)return say('Faltan corazones. Prueba la cafetería.')
 s.coins-=4;if(i===0)s.flowers++;(a.sent??=[]).push({day:today,kind:i});save();mail()
 }]))
 }
 if(a.inbox?.some(x=>x.opened))btn('Ver colección',box)
 }
 function box(){
 page('Caja de recuerdos',box,'Máquina del tiempo')
 list(chapters.map(([month,title,ids],i)=>[month,()=>{
 const photos=ids.filter(k=>entries[k])
 if(i===4)return travel(7)
 if(!photos.length)return say('No hay fotos disponibles para este mes.')
 slides(photos,0,false)
 }]))
 const got=[...new Set((a.inbox||[]).filter(g=>g.opened).map(g=>g.kind))]
 if(got.length){node('small','En la repisa de casa');list(got.map(i=>[icons[i]+' '+presents[i],()=>{a.display=i;save();box()},a.display===i]))}
 p('Conchitas recogidas · '+(a.shells||0)+' · Estrellas del 28 · '+(a.stars||0))
 btn('Cápsulas del tiempo',capsules)
 }
 function cafe(){
 page('Cafetería',cafe,'Turno del día')
 const drinks=['Café con leche','Mocha','Chocolate caliente'],ingredients=['Café','Leche','Cacao'],recipes=[[0,1],[0,2,1],[2,1]]
 const k=Number(today.slice(-2))%3,recipe=recipes[k],done=a.shift===today
 scene('cafe',done?'☕  Mesa servida':drinks[k])
 if(done){p('Turno completo. Mañana habrá otro pedido.');btn('Sentarse juntos',rest);return}
 p('Prepara dos tazas en este orden.')
 const order=recipe.map(i=>ingredients[i]).join(' → '),status=p(order)
 let step=0,round=1
 list(ingredients.map((t,i)=>[t,()=>{
 if(a.shift===today)return
 if(recipe[step]!==i){step=0;status.textContent='Inténtalo de nuevo · '+order;return}
 if(++step===recipe.length){step=0;if(++round===3){a.shift=today;award('Turno completo',20,8);cafe();return}}
 status.textContent='Taza '+round+' · '+recipe.slice(step).map(j=>ingredients[j]).join(' → ')
 }]))
 }
 function beach(){
 page('Orilla del mar',beach,'Un paseo al atardecer')
 const sky=scene('sea')
 sky.onpointerdown=e=>{
 const r=sky.getBoundingClientRect()
 if(e.clientY-r.top<r.height*.5)return
 const marks=node('span','',sky,'steps6')
 marks.style.left=(e.clientX-r.left)+'px';marks.style.top=(e.clientY-r.top)+'px'
 setTimeout(()=>marks.remove(),1800)
 }
 const total=()=>a.beach===today?a.found||[]:[]
 const text=p('Busca tres conchitas en la arena · '+total().length+'/3')
 const spots=[0,2,3].map(i=>(i+Number(today.slice(-2)))%6)
 for(let i=0;i<6;i++){
 const b=btn('',()=>{if(b.disabled||total().includes(i))return
 b.disabled=true;b.textContent='﹙﹚'
 if(spots.includes(i)&&total().length<3){
 if(a.beach!==today){a.beach=today;a.found=[]}
 a.found.push(i);a.shells=(a.shells||0)+1;b.textContent='🐚'
 text.textContent='Conchitas de hoy · '+total().length+'/3'
 if(total().length===3)award('Paseo completo',12,3);else save()
 }},sky)
 b.style.left=(16+i%3*34)+'%';b.style.top=(60+Math.floor(i/3)*25)+'%';b.setAttribute('aria-label','Buscar en la arena '+(i+1));b.disabled=total().includes(i);b.textContent=b.disabled?'🐚':'·'
 }
 list([['Pescar',()=>game('pesca')],['Descansar',rest]])
 }
 function stars(){
 page('Observatorio',stars,'Julio a diciembre')
 const sky=scene('night')
 chapters.forEach(([month,title,ids],i)=>{
 const b=btn('✦',()=>{if(ids.length&&entries[ids[0]])slides(ids.filter(j=>entries[j]),0,false);else travel(7)},sky)
 b.style.left=(16+i%3*33)+'%';b.style.top=([28,18,31,57,48,60][i])+'%';b.setAttribute('aria-label',month+' · '+title);b.title=month+' · '+title
 })
 p('Cada estrella abre un recuerdo, de julio a diciembre.')
 }
 function garden(){
 page('Árbol de los dos',garden,'Nuestro jardín')
 const v=scene('day',months+' meses · '+bothWater()+' riegos')
 const tree=node('span','🌳',v,'tree');tree.style.fontSize=Math.min(110,46+months*5+bothWater()*2)+'px'
 const animal=read('pet10',null)
 if(animal)p(animal.icon+' '+(animal.name||'Mascota')+' · '+(animal.love>=30?'Adulta':animal.love>=10?'Joven':'Cría'))
 if(a.watered!==today)btn('Regar el árbol',()=>{if(a.watered===today)return;a.watered=today;a.water=(a.water||0)+1;award('Jardín cuidado',5,1);garden()})
 if(profile()){
 const pairDone=peer()?.plaza6?.watered===today&&a.watered===today
 if(pairDone&&a.shared!==today)btn('Recoger flores de ambos',()=>{if(a.shared===today)return;a.shared=today;award('Jardín compartido',28,5);garden()})
 else p(a.shared===today?'Floreció el jardín de los dos.':'Si ambos riegan hoy, cada uno gana cinco corazones.')
 }
 list([['Mascota',pet],['Huerto',farm],['Cápsulas',capsules]])
 }
 function mall(){page('Centro comercial',mall,'♥ '+s.coins+' disponibles');list([['Muebles',()=>phone('Tienda')],['Ropa',closet],['Almacén',market],['Regalos',mail]])}
 function cabin(){
 page('Refugio del sur',cabin,'San Fabián · 04 de diciembre')
 const sky=scene('night','Bajo las estrellas')
 node('span','⌂',sky,'cottage')
 node('span','',sky,'fire6')
 list([['Cinco postales',()=>slides([4,5,6,7,8],0,false)],['Encender fogata',()=>game('fogata')],['Pescar',()=>game('pesca')],['Radio',radio]])
 }
 function rest(){
 page('Un rato juntos',rest,'Modo descanso')
 scene(calendar().night?'night':'sea','J  ♥  C')
 list([['Radio 28 FM',radio],['Ver el cielo',stars]])
 }
 function arcade(){
 page('Arcade de la plaza',arcade,'Récords de ambos')
 for(const [i,x] of [[side,s],[1-side,peer()]])if(x)p(names[i]+' · '+x.wins+' victorias · Memoria '+(x.plaza6?.best?x.plaza6.best+' intentos':'—')+' · Trivia '+(x.plaza6?.quiz||0)+'/5')
 list([['Memoria',memory],['¿Te acuerdas?',quiz],['Dibuja y adivina',()=>phone('Paint')],['Karaoke',karaoke],['Más juegos',games]])
 }
 function memory(){
 page('Memoria',memory,'Encuentren las cuatro parejas')
 if(entries.length<4){p('Faltan fotos en el álbum.');return}
 const pool=entries.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,4),deck=[...pool,...pool]
 for(let i=deck.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 const status=p('0 intentos'),grid=board(4)
 let first=null,locked=false,tries=0,pairs=0,timer
 cleanup(()=>clearTimeout(timer))
 deck.forEach((id,i)=>{
 const b=btn('✦',()=>{
 if(locked||b.disabled||first?.b===b)return
 b.textContent='';const img=node('img','',b,'card6');img.src=entries[id].src;img.alt=entries[id].title;b.setAttribute('aria-label',img.alt)
 if(!first){first={id,b,i};return}
 status.textContent=++tries+' intentos'
 if(first.id===id){
 b.disabled=first.b.disabled=true;first=null
 if(++pairs===4){a.best=Math.min(a.best||Infinity,tries);s.wins++;if(a.memoryDay!==today){a.memoryDay=today;award('Cuatro parejas',20,4)}else save();status.textContent='¡Lo lograron! · '+tries+' intentos';btn('Otra partida',memory)}
 }else{locked=true;timer=setTimeout(()=>{for(const [cell,j] of [[b,i],[first.b,first.i]]){cell.textContent='✦';cell.setAttribute('aria-label','Carta '+(j+1))}first=null;locked=false},900)}
 },grid)
 b.setAttribute('aria-label','Carta '+(i+1))
 })
 }
 function quiz(){
 page('¿Te acuerdas?',quiz,'Cinco recuerdos')
 const qs=[['¿Dónde fue el paseo del 4 de diciembre?','San Fabián','La playa','El cine'],['¿De qué color eran los controles?','Azules','Rojos','Negros'],['¿Qué vimos el 29 de julio?','Spider-Man','Toy Story','El Mundial'],['¿Qué día celebramos el cumpleaños de Coni?','3 de octubre','4 de abril','28 de julio'],['¿Qué había sobre el puente en nuestra foto de noche?','Flores','Globos','Estrellas de papel']]
 let i=0,n=0
 const prompt=p(''),answers=list([]),step=()=>{
 if(i===qs.length){prompt.textContent=n+' de 5 aciertos';a.quiz=Math.max(a.quiz||0,n);if(n===5&&a.quizDay!==today){a.quizDay=today;award('¡Cinco de cinco!',15,4)}else save();btn('Jugar otra vez',quiz);return}
 const [q,...opts]=qs[i];prompt.textContent=(i+1)+' / 5 · '+q
 for(const t of [...opts].sort(()=>Math.random()-.5))btn(t,()=>{answers.replaceChildren();if(t===opts[0])n++;else say('Era '+opts[0]);i++;step()},answers)
 };step()
 }
 function karaoke(){
 page('Karaoke',karaoke,'Solo en este dispositivo')
 p('Elige una pista y, si tienes, su letra sincronizada en formato LRC. Canten sin grabar.')
 const choose=(label,accept)=>{node('small',label);const f=node('input');f.type='file';f.accept=accept;return f}
 const file=choose('Pista','audio/*'),lyrics=choose('Letra opcional','.lrc'),out=p('♪'),player=node('audio','',undefined,'song6')
 player.controls=true;player.onplay=()=>{if(sound.snapshot().enabled)sound.toggle()}
 let url='',lines=[],alive=true
 file.onchange=()=>{if(!file.files[0])return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(file.files[0]);player.src=url}
 lyrics.onchange=async()=>{const f=lyrics.files[0];if(!f||f.size>500000)return say('Usa un LRC de hasta 500 KB')
 const data=await f.text();if(!alive)return
 lines=data.split(/\r?\n/).map(l=>l.match(/^\[(\d+):(\d+(?:\.\d+)?)\](.*)/)).filter(Boolean).map(m=>[60*m[1]+Number(m[2]),m[3]]).sort((x,y)=>x[0]-y[0])
 out.textContent=lines.length?'♪':'No encontré marcas de tiempo.'}
 player.ontimeupdate=()=>{if(lines.length)out.textContent=lines.findLast(l=>l[0]<=player.currentTime)?.[1]||'♪'}
 cleanup(()=>{alive=false;player.pause();if(url)URL.revokeObjectURL(url)})
 }
 return {cabin,plazaHome,mail,box,beach,stars,cafe,arcade,garden,mall}
}
