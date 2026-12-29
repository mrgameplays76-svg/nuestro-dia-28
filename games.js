export function arcade({type,id,leader,names,node,p,btn,board,paper,list,entries,send,won,back}){
 const msg=p('');msg.setAttribute('role','status')
 let done=false,timer,raf,move=0,apply=()=>false,refresh=()=>{}
 const turn=()=>!id||move%2===Number(!leader)
 function finish(t,success=true){if(done)return;done=true;msg.textContent=t;if(success)won();clearTimeout(timer);cancelAnimationFrame(raf)}
 function play(n,local=true){
 if(done||local!==turn()||!apply(n))return
 if(local&&id)send({n,move})
 move++;if(!done)refresh()
 }
 const next=()=>id?(turn()?'Tu turno':'Turno de tu pareja'):names[move%2]
 if(type==='gato'){
 const grid=board(3),a=Array(9).fill(''),cells=a.map((_,i)=>btn('',()=>play(i),grid))
 refresh=()=>msg.textContent=next()+' · '+(move%2?'○':'×')
 apply=i=>{if(!cells[i]||a[i])return false
 const sign=move%2?'○':'×';cells[i].textContent=a[i]=sign
 if([[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(v=>v.every(j=>a[j]===sign)))finish('Ganó '+names[move%2],!id||turn())
 else if(move===8)finish('Empate',false)
 return true}
 }else if(type==='puzzle'){
 const grid=board(3),a=[3,1,8,0,7,5,2,4,6];let pick=-1
 const cells=a.map((_,i)=>btn('',()=>{if(done||!turn())return;if(pick<0){pick=i;cells[i].classList.add('on')}else{cells[pick].classList.remove('on');play([pick,i]);pick=-1}},grid))
 refresh=()=>{msg.textContent=next()+' · Intercambia dos piezas.';cells.forEach((b,i)=>{const n=a[i];b.style.background='url("'+entries[4].src+'") '+n%3*50+'% '+Math.floor(n/3)*50+'% / 300% 300%';b.setAttribute('aria-label','Pieza '+(n+1))})}
 apply=([x,y])=>{if(!cells[x]||!cells[y]||x===y)return false;[a[x],a[y]]=[a[y],a[x]];refresh();if(a.every((v,k)=>v===k))finish('San Fabián completo');return true}
 }else if(type==='cocina'||type==='fogata'){
 const recipe=type==='cocina'?['🍞','🥬','🍅','🧀','🍳','🍞']:['🪨','🪵','🍂','🔥','🍢']
 refresh=()=>msg.textContent=next()+' · '+recipe.slice(move).join(' → ')
 list([...new Set(recipe)].reverse().map(t=>[t,()=>play(t)]))
 apply=t=>{if(t!==recipe[move])return false;if(move+1===recipe.length)finish(type==='cocina'?'¡A comer!':'Fogata lista');return true}
 }else if(type==='laberinto'){
 const grid=board(5),walls=[1,3,6,8,13,15,16,18,21];let pos=0
 const cells=Array.from({length:25},(_,i)=>btn('',()=>{if(done||walls.includes(i)||Math.abs(i%5-pos%5)+Math.abs(Math.floor(i/5)-Math.floor(pos/5))!==1)return;pos=i;refresh();if(pos===24)finish('¡Llegaste!')},grid))
 refresh=()=>{msg.textContent='Avanza una casilla hasta la casa.';cells.forEach((b,i)=>b.textContent=i===pos?'♥':i===24?'⌂':walls.includes(i)?'🌲':'·')}
 }else if(type==='tesoro'){
 const grid=board(4),target=Math.floor(Math.random()*16);msg.textContent='Encuentra el cofre. La cifra indica la distancia.'
 for(let i=0;i<16;i++){const b=btn('≈',()=>{if(done)return;const n=Math.abs(target%4-i%4)+Math.abs((target>>2)-(i>>2));b.textContent=n||'🎁';if(!n)finish('¡Tesoro encontrado!')},grid)}
 }else if(type==='pesca'){
 let bite=false;msg.textContent='Espera a que pique el pez…'
 const b=btn('🎣 Sacar',()=>{if(bite)finish('¡Una trucha!');else if(!done)msg.textContent='Todavía no… espera al pez.'})
 function fish(){if(done)return;bite=!bite;b.textContent=bite?'🐟 ¡Ahora!':'🎣 Sacar';timer=setTimeout(fish,bite?1250:1600+Math.random()*2500)}
 timer=setTimeout(fish,1900)
 }else if(type==='carrera'){
 const count=[0,0];msg.textContent='Corran hasta 28 toques. Un botón por persona.'
 names.forEach((t,i)=>{const a=node('progress');a.max=28;a.value=0;const b=btn(t,()=>{if(done)return;a.value=++count[i];if(count[i]===28)finish('Ganó '+t)});b.onpointerdown=e=>{e.preventDefault();b.onclick()};b.addEventListener('click',e=>{if(e.detail)e.stopImmediatePropagation()},true)})
 }else if(type==='ping'){
 msg.textContent='Mueve tu paleta izquierda con el dedo. El primero en anotar gana.'
 const a=node('canvas','',paper,'screen12'),g=a.getContext('2d')
 let x=150,y=75,vx=-95,vy=54,left=75,right=75,last=0
 a.onpointermove=a.onpointerdown=e=>{const r=a.getBoundingClientRect();left=Math.max(18,Math.min(132,(e.clientY-r.top)*150/r.height))}
 function frame(t){const dt=Math.min(.035,(t-last)/1000);last=t;x+=vx*dt;y+=vy*dt;right+=Math.max(-62*dt,Math.min(62*dt,y-right))
 if(y<4||y>146){y=Math.max(4,Math.min(146,y));vy=-vy}
 if(x<=15||x>=285){const pad=x<150?left:right;if(Math.abs(y-pad)>21)return finish(x<150?'Punto de la máquina':'¡Punto para ti!',x>=150)
 x=x<150?16:284;vx*=-1.08;vy+=(y-pad)*3}
 g.clearRect(0,0,300,150);g.fillStyle='#efffc3';g.fillRect(7,left-18,5,36);g.fillRect(288,right-18,5,36);g.fillRect(x-3,y-3,6,6);raf=requestAnimationFrame(frame)}
 raf=requestAnimationFrame(frame)
 }
 refresh();btn('‹ Arcade',back)
 return {receive:v=>{if(v.move===move&&id)play(v.n,false)},close:()=>{done=true;clearTimeout(timer);cancelAnimationFrame(raf)}}
}
