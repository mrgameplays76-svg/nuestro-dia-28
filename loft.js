import {person} from './world.js'
const X=i=>i%8,Y=i=>i>>3,xy=(x,y)=>[212+(x-y)*24,87+(x+y)*12],tile=i=>xy(X(i),Y(i))
const around=i=>[i-8,i+1,i+8,i-1].filter(n=>n>=0&&n<56&&Math.abs(X(n)-X(i))<=1)
export function route(from,to,items){
 const queue=[[from]],seen=new Set([from]),goals=items.includes(to)?around(to):[to]
 for(const path of queue){
 const i=path.at(-1)
 if(goals.includes(i))return path.slice(1)
 for(const j of around(i))if(!seen.has(j)&&!items.includes(j)){seen.add(j);queue.push([...path,j])}
 }
 return null
}
const titles=['Televisor','Radio 28 FM','Cocina','Consola','Sillón','Cama','Lámpara','Álbum','Huerto','Mascota']
const palette=['#71ab89','#5f8eac','#c78389','#9880b2']
function paint(c,home,club,night){
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 function shape(f,...pts){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill()}
 const bg=c.createLinearGradient(0,0,0,320)
 bg.addColorStop(0,club?'#241234':night?'#10203b':'#173736');bg.addColorStop(1,club?'#511e55':'#081b22')
 rect(0,0,448,320,bg)
 for(let i=1;i<=96;i++)rect(i*137%448,(i*i*17)%317,1+i%2,1,'#fffdd54d')
 const wall=club?'#493363':palette[home.wall],edge='#152733'
 for(const sign of [-1,1]){
 const len=sign<0?7:8
 for(let i=0;i<len*24;i++){
 const x=212+sign*i,y=75+Math.floor(i/2)
 rect(x,y-56,sign,59,edge);rect(x,y-53,sign,48,wall)
 rect(x,y-54,sign,3,club?'#fe83d9':'#ffd693')
 if(i%12<2)rect(x,y-51,sign,46,'#13193430')
 if(i>=44&&i<120){
 rect(x,y-46,sign,36,edge)
 rect(x,y-44,sign,31,club?'#301348':night?'#263768':'#abdee1')
 if(club){rect(x,y-16-i*7%20,sign,3,'#72f6df')}
 else{
 const hill=Math.round(8+Math.sin(i/10)*5)
 rect(x,y-13-hill,sign,hill,night?'#173348':'#51947e')
 if(i%10===3)rect(x,y-35-i%8,sign,2,'#fff5c6')
 }
 if(i%19<2)rect(x,y-44,sign,32,edge)
 rect(x,y-12,sign,3,'#ffd09a')
 }
 }
 }
 for(let i=0;i<56;i++){
 const [x,y]=tile(i),a=(X(i)+Y(i))%2
 const floor=club?(a?'#673e85':'#2e3866'):['#cb9068','#6e9999','#94ad6c','#a37584'][home.floor]
 shape(edge,[x-24,y],[x,y+12],[x+24,y],[x+24,y+8],[x,y+20],[x-24,y+8])
 shape(floor,[x-24,y],[x,y-12],[x+24,y],[x,y+12])
 shape(a?'#fffbd718':'#00000012',[x-22,y],[x,y-11],[x+22,y],[x,y+11])
 rect(x-7,y-4,7,1,'#fff2d336')
 }
 if(night||home.dim)rect(0,0,448,320,'#10133933')
}
function furniture(c,i,k,club){
 const [x,y]=tile(i)
 c.save();c.translate(x,y)
 const r=(a,b,w,h,f)=>{c.fillStyle=f;c.fillRect(a,b,w,h)}
 const ink='#252038',gold='#ffcf76',green='#80de99',cream='#fff2d3',wood='#914e40'
 r(-17,-2,34,6,'#23183245')
 function box(x,y,w,h,f){r(x,y,w,h,ink);r(x+2,y+2,w-4,h-4,f);r(x+2,y+2,w-4,2,'#ffffff55');r(x+2,y+h-5,w-4,3,'#150e2830')}
 if(club&&[0,2,8,9].includes(k)){
 box(-12,-37,24,38,'#302e46')
 for(const j of [-27,-10]){c.fillStyle='#100d20';c.beginPath();c.arc(0,j,7,0,7);c.fill();r(-3,j-3,6,6,j===-27?'#ea89e2':'#87f6ee')}
 c.restore();return
 }
 if(k===0){box(-17,-11,34,12,wood);box(-16,-30,32,22,ink);r(-13,-27,26,14,'#488e9a');r(-10,-24,8,2,cream);r(1,-25,7,7,gold);r(-13,-17,26,4,green)}
 if(k===1){box(-17,-20,34,21,club?'#fc80ce':gold);for(const j of [-13,5]){box(j,-13,9,10,'#49516c');r(j+3,-10,3,3,cream)}r(-4,-16,8,4,ink);r(-3,-15,4,2,green);r(10,-30,1,11,cream)}
 if(k===2){box(-12,-33,24,34,'#d9ebe1');r(-10,-21,20,2,ink);r(-7,-17,2,6,wood);r(2,-29,5,4,'#ef8888')}
 if(k===3){box(-12,-33,24,34,'#d95166');box(-10,-27,20,15,'#33355a');r(-6,-22,5,3,green);r(1,-19,4,3,gold);box(-14,-14,28,8,'#6aa8d7');r(-8,-16,3,5,gold)}
 if(k===4||k===5){const f=k===4?'#e68a5c':'#749fc2';box(-17,-21,34,22,f);box(-18,-11,36,13,f);box(-14,-18,13,10,cream);box(0,-18,14,10,k===5?cream:gold)}
 if(k===6){r(-2,-26,4,26,wood);r(-7,-3,14,4,ink);box(-9,-33,18,14,gold);r(-6,-27,12,5,cream)}
 if(k===7){box(-14,-26,28,26,wood);r(-10,-22,20,17,cream);r(-8,-20,16,13,'#65a095');r(0,-18,6,5,gold);r(-8,-12,16,5,green)}
 if(k===8){box(-10,-12,20,14,'#c26646');for(let j=-1;j<=1;j++)box(j*8-6,-30+Math.abs(j)*6,12,16,j?green:'#3da272')}
 if(k===9){box(-14,-9,28,11,'#dd7664');r(-8,-21,4,5,gold);r(4,-21,4,5,gold);box(-10,-18,20,15,gold);r(-5,-12,2,3,ink);r(3,-12,2,3,ink)}
 c.restore()
}
let engine
function load(){
 if(!engine)engine=new Promise(resolve=>{
 const tag=document.createElement('script')
 tag.src='https://cdn.jsdelivr.net/npm/phaser@3.90.0/dist/phaser.min.js'
 tag.crossOrigin='anonymous';tag.referrerPolicy='no-referrer'
 tag.integrity='sha384-AvQiDMZAVLda3VtAoU5MCfBz8pzXhteb2CiUJeKBmPlWzpXj1uJ96Km11+YuFNu/'
 tag.onload=()=>resolve(window.Phaser);tag.onerror=()=>resolve(null);document.head.append(tag)
 })
 return engine
}
export function enter({api,names,night,reduced,day=()=>new Date().toISOString().slice(0,10),op}){
 const d=document,dlg=d.createElement('dialog')
 dlg.id='loft5';dlg.setAttribute('aria-label','Nuestro día 28 Online')
 dlg.innerHTML=`<header><div><small>JAVIER · CONI</small><strong>La casita</strong></div><button data-a="swap">Ir al club</button><button data-a="close" aria-label="Volver al inicio">Inicio</button></header>
 <section><canvas width="448" height="320" aria-label="Piso interactivo"></canvas></section>
 <footer><aside></aside><small role="status"></small><div><select aria-label="Elegir destino"></select><button data-a="go">Ir</button><button data-a="dance" aria-label="Bailar">♪ Bailar</button><button data-a="hug" aria-label="Dar un abrazo">♡</button></div>
 <form><input maxlength="48" aria-label="Mensaje" placeholder="Chat en pareja" disabled><button disabled>Enviar</button></form></footer>`
 d.body.append(dlg);dlg.showModal()
 const q=s=>dlg.querySelector(s),stage=q('section'),canvas=q('canvas'),status=q('footer small'),select=q('select'),input=q('input'),me=api.side(),state=api.state
 const back=d.createElement('canvas');back.width=448;back.height=320
 let ctx=canvas.getContext('2d'),club=false,items=[],layout='',pos=me?44:43,path=[],intent=-1,peer=null,pose='',until=0,chat='',chatUntil=0,last=0,progress=0,beat=0,game,anim,disposed=false,foreign=0,notice='',noticeAt=0
 const tell=s=>{notice=s;noticeAt=Date.now()+2700}
 const tasks=['Enciende o apaga la lámpara','Visita la radio del club','Baila en el club']
 const progress5=()=>state().loft5?.date===day()?state().loft5.step:0
 function task(n){
 const step=progress5()
 if(step===n&&n<3){
 state().loft5={date:day(),step:n+1}
 if(n===2){api.award('Noche de a dos',30,6);tell('¡Circuito completo! +30 XP · +6 ♥')}else api.save()
 }
 const k=progress5()
 q('aside').textContent=k===3?'✦  Circuito completo  ·  30 XP  +  6 ♥':'✦  '+(k+1)+' / 3　'+tasks[k]
 }
 task(-1)
 const send=()=>api.send({loft:{room:+club,pos,pose,chat:Date.now()<chatUntil?chat:'',look:state().looks[me],at:Date.now()}})
 const present=()=>peer&&Date.now()-peer.time<9500
 const receive=p=>{
 if(!p||p.at<foreign)return
 if(p.leave){peer=null;foreign=p.at;return}
 if(!Number.isInteger(p.pos)||p.pos<0||p.pos>=56||!Array.isArray(p.look)||!Number.isFinite(p.at))return
 foreign=p.at
 const first=!present()
 peer={...p,time:Date.now(),chat:String(p.chat||'').slice(0,48),pose:String(p.pose||'').slice(0,2)}
 if(first)send()
 }
 api.receiveLoft=receive
 function reset(){
 const h=state().home
 layout=h.at
 items=club?[10,12,14,17,38,33,9,13,41,46]:h.items.map(i=>9+i%6+8*Math.floor(i/6))
 if(items.includes(pos))pos=me?52:51
 progress=0;path=[];intent=-1;pose=''
 paint(back.getContext('2d'),h,club,night)
 q('strong').textContent=club?'Club 28':'La casita'
 q('[data-a=swap]').textContent=club?'A casa':'Ir al club'
 select.replaceChildren(...titles.map((t,i)=>new Option(club&&[0,2,8,9].includes(i)?'Parlante '+(i+1):t,i)));select.value=club?'1':'0'
 send()
 }
 function act(v){if(v==='♪'&&club)task(2);pose=v;until=Date.now()+4500;send()}
 function use(k){
 const f=[()=>window.town28('cinema'),()=>window.openFM28(),()=>window.town28('restaurant'),()=>window.town28('games'),()=>act('☕'),()=>act('☾'),()=>{const h=state().home;h.dim=!h.dim;h.at=Date.now();api.save();api.send({home:h});reset()},()=>window.town28('gallery'),()=>window.town28('farm'),()=>window.town28('pet')]
 if(club&&[0,2,8,9].includes(k))return window.openFM28()
 if(k===6)task(0);if(club&&k===1)task(1)
 f[k]?.()
 }
 function arrive(){const k=intent;intent=-1;if(k>=0)use(k)}
 function go(i){
 const next=route(pos,i,items)
 if(!next)return tell('Camino bloqueado. Mueve un mueble desde Casita.')
 intent=items.indexOf(i);if(intent>=0)select.value=intent
 path=next;progress=0;pose=''
 if(!path.length)arrive()
 }
 stage.onclick=e=>{
 const b=stage.getBoundingClientRect(),x=(e.clientX-b.left)*448/b.width,y=(e.clientY-b.top)*320/b.height
 const hit=items.filter(i=>{const [u,v]=tile(i);return Math.abs(u-x)<17&&y>=v-27&&y<v+5}).sort((a,b)=>tile(b)[1]-tile(a)[1])[0]
 if(hit!=null)return go(hit)
 const a=Math.round((x-212)/48+(y-87)/24),j=Math.round((y-87)/24-(x-212)/48)
 if(a>=0&&a<8&&j>=0&&j<7)go(a+8*j)
 }
 q('[data-a=swap]').onclick=()=>{club=!club;pos=me?52:51;reset()}
 q('[data-a=go]').onclick=()=>go(items[+select.value])
 q('[data-a=dance]').onclick=()=>act('♪')
 q('[data-a=hug]').onclick=()=>{if(present()&&peer.room===+club&&!around(pos).includes(peer.pos)){const n=around(peer.pos).find(i=>!items.includes(i)&&route(pos,i,items));if(n!=null)go(n)}act('♥')}
 q('[data-a=close]').onclick=()=>dlg.close()
 q('form').onsubmit=e=>{e.preventDefault();if(!present()||!input.value.trim())return;chat=input.value.trim();input.value='';chatUntil=Date.now()+6000;send()}
 dlg.oncancel=e=>{if(club){e.preventDefault();q('[data-a=swap]').click()}}
 dlg.onkeydown=e=>{
 e.stopPropagation();if(e.target===input||e.target===select)return
 const delta={arrowup:-8,w:-8,arrowdown:8,s:8,arrowleft:-1,a:-1,arrowright:1,d:1}[e.key.toLowerCase()]
 if(delta){e.preventDefault();if(!path.length&&around(pos).includes(pos+delta))go(pos+delta)}
 }
 const exit=()=>dlg.close()
 op?.addEventListener('close',exit)
 dlg.onclose=()=>{op?.removeEventListener('close',exit);disposed=true;api.send({loft:{leave:true,at:Date.now()}});delete api.receiveLoft;cancelAnimationFrame(anim);game?.destroy(true);dlg.remove()}
 function bubble(x,y,t,color){
 ctx.font='bold 10px system-ui';ctx.textAlign='center'
 const w=Math.min(168,Math.ceil(ctx.measureText(t).width)+14)
 x=Math.max(w/2+1,Math.min(447-w/2,x));y=Math.max(14,y)
 ctx.fillStyle='#102231';ctx.fillRect(x-w/2,y-12,w,16);ctx.fillStyle=color;ctx.fillText(t,x,y,w-8)
 }
 function tick(t){
 if(disposed||d.hidden||!dlg.open||t-last<(reduced?63:path.length||pose?29:64))return false
 const dt=Math.min(90,t-last);last=t
 const now=Date.now(),both=present(),here=both&&peer.room===+club
 if(layout!==state().home.at)reset()
 if(now>until)pose=''
 if(t-beat>2900){task(-1);send();beat=t}
 if(input.disabled===!!both){input.disabled=q('form button').disabled=!both;input.placeholder=both?'Di algo…':'Chat en pareja'}
 const text=now<noticeAt?notice:(both?names[1-me]+(here?' está contigo':' en '+(club?'casa':'el club')):'En solitario')+' · '+(path.length&&intent>=0?'Hacia '+select.options[intent].text:'Toca el piso o un objeto')
 if(status.textContent!==text)status.textContent=text
 if(d.activeElement?.closest('dialog')&&d.activeElement.closest('dialog')!==dlg)return false
 if(path.length&&(progress+=dt/205)>=1){pos=path.shift();progress=0;send();if(!path.length)arrive()}
 const c=ctx;c.drawImage(back,0,0)
 if(club||!state().home.dim){
 for(const i of club?[19,20,21,26,27,28,29,34,35,36,37]:[items[6]]){
 const [x,y]=tile(i),p=reduced?0:t/450+i
 c.fillStyle=club?(Math.sin(p)>0?'#fc65ce65':'#84fff561'):'#ffe67960'
 c.beginPath();c.ellipse(x,y,21,10,0,0,7);c.fill()
 }}
 for(const i of path){const [x,y]=tile(i);c.fillStyle='#ffedab';c.fillRect(x-2,y-2,4,4)}
 let [x,y]=tile(pos)
 if(path.length&&!reduced){const [a,b]=tile(path[0]);x+=(a-x)*progress;y+=(b-y)*progress}
 const layers=items.map((i,k)=>[tile(i)[1],()=>furniture(c,i,k,club)])
 const labels=[]
 function avatar(u,v,look,g,msg,name,walk){
 const step=reduced||!walk&&g!=='♪'?0:Math.round(Math.sin(t/85)*2)
 layers.push([v,()=>person(c,u,v,look,step,g)])
 labels.push(()=>{bubble(u,v-44,g||name,'#cbf5bb');if(msg){bubble(u,v-62,msg.length>24?msg.slice(24):msg,'#ffe2a7');if(msg.length>24)bubble(u,v-78,msg.slice(0,24),'#ffe2a7')}})
 }
 if(here){const [u,v]=tile(peer.pos);avatar(u+(peer.pos===pos?18:0),v,peer.look,peer.pose,now-peer.at<6500?peer.chat:'',names[1-me],false)}
 avatar(x,y,state().looks[me],pose,now<chatUntil?chat:'',names[me],path.length)
 layers.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());labels.forEach(f=>f())
 return true
 }
 reset()
 function loop(t){if(disposed)return;tick(t);anim=requestAnimationFrame(loop)}
 loop(performance.now())
 if(reduced||navigator.connection?.saveData)return
 load().then(P=>{
 if(!P||disposed||reduced||navigator.connection?.saveData)return
 game=new P.Game({type:P.CANVAS,width:448,height:320,parent:stage,pixelArt:true,banner:false,audio:{noAudio:true},input:{keyboard:false,mouse:false,touch:false,gamepad:false},fps:{target:30,forceSetTimeOut:true},scene:{
 create(){if(disposed)return
 const tex=this.textures.addCanvas('room',canvas)
 this.add.image(0,0,tex).setOrigin(0)
 cancelAnimationFrame(anim);canvas.hidden=true
 this.game.canvas.setAttribute('aria-label','Piso interactivo')
 this.events.on('update',()=>tick(performance.now()))
 }
 }})
 }).catch(()=>tell('Modo ligero activo'))
}
