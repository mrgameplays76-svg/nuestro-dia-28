// Local two-player tables. Side zero moves first.
export function chess(b,i,j,r='KQkq',ep=-1,attack=false,promo='Q'){
 const t=b[i],u=b[j],white=x=>x===x.toUpperCase()
 if(!t||i===j||j<0||j>63||u&&white(t)===white(u))return
 const w=white(t),a=i%8,c=j%8,y=i>>3,d=(j>>3)-y,x=c-a,h=Math.abs(x),v=Math.abs(d),p=t.toUpperCase(),n=w?-1:1
 const m=b.slice(),threat=(board,k)=>board.some((z,l)=>z&&white(z)!==w&&chess(board,l,k,'',-1,true))
 let valid=false,next=-1
 if(p==='P'){
 if(attack)return h===1&&d===n
 if(!x&&!u){valid=d===n||y===(w?6:1)&&d===2*n&&!b[i+8*n];if(valid&&v===2)next=i+8*n}
 if(h===1&&d===n&&(u||j===ep)){valid=true;if(!u)m[j-8*n]=''}
 }else if(p==='K'){
 valid=Math.max(h,v)===1
 if(!attack&&h===2&&!v&&i===(w?60:4)){
 const f=x>0?1:-1,k=i+(f>0?3:-4),flag=w?(f>0?'K':'Q'):(f>0?'k':'q')
 if(!r.includes(flag)||b[k]!=(w?'R':'r')||b[i+f]||u||f<0&&b[i-3]||threat(b,i))return
 const mid=b.slice();mid[i]='';mid[i+f]=t;if(threat(mid,i+f))return
 m[k]='';m[i+f]=b[k];valid=true
 }
 }else if(p==='N')valid=h*v===2
 else if((h===v&&'BQ'.includes(p))||((!h||!v)&&'RQ'.includes(p))){
 const inc=Math.sign(x)+8*Math.sign(d)
 for(let k=i+inc;k!==j;k+=inc)if(b[k])return
 valid=true
 }
 if(!valid||attack)return valid
 if(u.toUpperCase()==='K')return
 m[i]='';m[j]=p==='P'&&(j<8||j>=56)?w?promo:promo.toLowerCase():t
 const k=m.indexOf(w?'K':'k')
 if(k<0||threat(m,k))return
 for(const [pos,flags] of [[0,'q'],[7,'k'],[56,'Q'],[63,'K'],[4,'kq'],[60,'KQ']])if(i===pos||j===pos)for(const z of flags)r=r.replace(z,'')
 return {b:m,r,ep:next}
}
export function salon({paper,node,p,btn,list,board,names,entries,read,write,send,award,save,state,peer,back,online}){
 let off=()=>{},turn=0,done=false,msg
 const scores=state.score4??=[0,0]
 const pick=a=>a[Math.floor(Math.random()*a.length)]
 function screen(title){
 off();off=()=>{};paper.replaceChildren();turn=0;done=false
 const r=node('div','',paper,'grid12');if(title!=='Salón de juegos')btn('‹ Salón',menu,r).className='salonBack51';node('h2',title);msg=p('');msg.setAttribute('role','status')
 }
 function end(i,t=''){
 if(done)return;done=true
 if(i!=null){scores[i]++;state.wins++;award('Partida terminada',24,5)}
 msg.textContent=(i==null?'Empate':'Ganó '+names[i])+' '+t;save()
 }
 function menu(){
 screen('Salón de juegos');msg.textContent='En este dispositivo · '+names.map((x,i)=>x+' '+scores[i]).join(' / ')
 list([['Duelo de decoración',contest],['Ajedrez',royal],['Bingo',bingo],['Flota oculta',navy],['Mesa de pool',pool],['Último color',colors],['¿Cuánto recuerdas?',quiz],['¿Me conoces?',match],['Pistas musicales',tunes],['Dibuja y adivina',()=>window.phone4?.('Paint')],['Puzzle de fotos',()=>window.town28('puzzle')]])
 if(peer?.score4)p('Marcador del otro dispositivo · '+peer.score4.join(' – '))
 p('Jueguen por turnos en esta pantalla. Paint también conecta dos dispositivos. Para jugar en línea, abre Los dos en el mapa.')
 }
 function contest(){
 screen('Duelo de decoración')
 const pieces=['🪴','🛋️','🪑','🪔','🧸','📻','🛏️','🪞','🖼️']
 const layouts=[Array(9).fill(''),Array(9).fill('')]
 const prompt=pick(['Cabaña de invierno','Sala para bailar','Lectura y café','Noche de películas'])
 const panel=node('div'),votes=[]
 function round(i){
 panel.replaceChildren();msg.textContent=names[i]+' · '+prompt
 let selected=0
 const choice=node('div','',panel,'grid12')
 const options=pieces.map((icon,j)=>btn(icon,()=>{selected=j;options.forEach((b,k)=>{b.setAttribute('aria-pressed',String(k===j));b.classList.toggle('on',j===k)})},choice,j===0))
 choice.style.gridTemplateColumns='repeat(3,1fr)'
 const board=node('div','',panel,'board12');board.style.gridTemplateColumns='repeat(3,1fr)'
 const cells=layouts[i].map((_,k)=>btn('·',()=>{
 layouts[i][k]=layouts[i][k]===pieces[selected]?'':pieces[selected];cells[k].textContent=layouts[i][k]||'·'
 },board))
 btn('Terminé',()=>{
 if(layouts[i].filter(Boolean).length<3){msg.textContent='Coloca al menos tres objetos';return}
 panel.replaceChildren()
 if(!i){msg.textContent='Pasa el dispositivo a '+names[1];btn('Empezar',()=>round(1),panel)}
 else vote(0)
 },panel)
 }
 function vote(i){
 panel.replaceChildren()
 msg.textContent=names[i]+' · Vota por tu favorita'
 for(const [j,row] of layouts.entries()){
 const card=btn('Sala '+(j+1)+'\n'+[0,3,6].map(k=>row.slice(k,k+3).map(n=>n||'▫️').join(' ')).join('\n'),()=>{
 if(done)return
 votes.push(j)
 if(!i){panel.replaceChildren();msg.textContent='Pasa el dispositivo';btn('Votar',()=>vote(1),panel)}
 else end(votes[0]===votes[1]?j:null,'· '+prompt)
 },panel)
 card.style.cssText='white-space:pre;line-height:1.7;width:48%;margin:1%;padding:8px'
 }
 }
 p('Elige un objeto y toca una casilla. Repite para quitarlo. Cada uno prepara su sala y después votan.')
 round(0)
 }
 function royal(){
 screen('Ajedrez')
 let s={b:Array.from('rnbqkbnrpppppppp................................PPPPPPPPRNBQKBNR',x=>x==='.'?'':x),r:'KQkq',ep:-1},from=-1
 const glyph='♔♕♖♗♘♙♚♛♜♝♞♟',own=x=>!!x&&Number(x===x.toLowerCase())===turn
 const g=board(8);g.classList.add('chess4')
 const squares=s.b.map((_,i)=>btn('',()=>go(i),g))
 p('Al coronar');const choice=node('select');for(const [a,t] of Object.entries({Q:'Dama',R:'Torre',B:'Alfil',N:'Caballo'}))node('option',t,choice).value=a
 function go(j){
 if(done)return
 if(own(s.b[j]))from=j
 else if(from>=0){
 const next=chess(s.b,from,j,s.r,s.ep,false,choice.value)
 if(next){s=next;turn^=1;from=-1}
 }
 draw()
 }
 function draw(){
 const king=s.b.indexOf(turn?'k':'K'),check=s.b.some((x,i)=>x&&!own(x)&&chess(s.b,i,king,'',-1,true))
 squares.forEach((b,i)=>{b.textContent=glyph['KQRBNPkqrbnp'.indexOf(s.b[i])]||'';if(!s.b[i])b.textContent=''
 b.style.background=i===from?'#f5bd5c':from>=0&&chess(s.b,from,i,s.r,s.ep)?'#9fdf86':check&&i===king?'#fc876d':((i%8+(i>>3))%2?'#83a7a1':'#f4e2bf')
 b.setAttribute('aria-label','abcdefgh'[i%8]+(8-(i>>3))+' '+s.b[i])})
 msg.textContent=names[turn]+(turn?' · Negras':' · Blancas')+(check?' · Jaque':'')
 if(!s.b.some((x,i)=>own(x)&&s.b.some((_,j)=>chess(s.b,i,j,s.r,s.ep))))end(check?1-turn:null,check?'· Jaque mate':'· Ahogado')
 }
 draw();btn('Acordar tablas',()=>end(null))
 }
 function bingo(){
 screen('Bingo');const seq=Array.from({length:45},(_,i)=>i+1),shuffle=a=>{const r=[];while(a.length)r.push(a.splice(Math.floor(Math.random()*a.length),1)[0]);return r}
 const balls=shuffle([...seq]),cards=names.map(n=>{p(n);const g=board(4);return shuffle([...seq]).slice(0,12).map(x=>({x,b:btn(String(x),()=>{},g)}))})
 btn('Sacar número',()=>{if(done)return;const x=balls.pop();msg.textContent='Salió el '+x
 for(const c of cards)for(const a of c)if(a.x===x){a.hit=true;a.b.classList.add('on')}
 const wins=cards.map(c=>c.every(a=>a.hit));if(wins.some(Boolean))end(wins.every(Boolean)?null:wins.indexOf(true),'· Cartón completo')})
 }
 function navy(){
 screen('Flota oculta')
 const fleets=[new Set(),new Set()],shots=[new Set(),new Set()],g=board(6)
 const cells=Array.from({length:36},(_,i)=>btn('',()=>fire(i),g))
 let setup=true,hidden=false
 const pass=btn('Listo',()=>{if(done)return;if(hidden){hidden=false;draw();return}if(setup&&fleets[turn].size===5){if(turn)setup=false;swap()}})
 function swap(){turn^=1;hidden=true;draw()}
 function draw(){g.hidden=hidden;g.style.display=hidden?'none':'grid';pass.hidden=!hidden&&!setup;pass.textContent=hidden?'Soy '+names[turn]:'Ocultar flota y pasar'
 msg.textContent=hidden?'Pasa el dispositivo a '+names[turn]:names[turn]+(setup?' · Coloca cinco submarinos ('+fleets[turn].size+'/5)':' · Elige dónde disparar')
 cells.forEach((b,i)=>b.textContent=setup?fleets[turn].has(i)?'◆':'·':shots[turn].has(i)?fleets[1-turn].has(i)?'✹':'○':'·')}
 function fire(i){if(done||hidden)return
 if(setup){const f=fleets[turn];if(f.has(i))f.delete(i);else if(f.size<5)f.add(i);draw();return}
 const f=shots[turn];if(f.has(i))return;f.add(i)
 if([...fleets[1-turn]].every(x=>f.has(x))){draw();end(turn);return}
 const hit=fleets[1-turn].has(i);swap();msg.textContent=(hit?'¡Impacto!':'Agua')+' · '+msg.textContent}
 draw()
 }
 function colors(){
 screen('Último color')
 const deck=[],palette=['🟠','🟢','🔵','🟣']
 for(let i=0;i<64;i++)deck.push(palette[i%4]+(1+Math.floor(i/4)%8))
 const pull=()=>deck.splice(Math.floor(Math.random()*deck.length),1)[0],hands=names.map(()=>Array.from({length:6},pull))
 let top=pull();const area=node('div','',paper,'grid12')
 p('Iguala color o número. Si robas, pasa el turno. Gana quien se quede sin cartas.')
 function hand(){
 area.replaceChildren();msg.textContent=top+' · '+names[turn]+' · Rival '+hands[1-turn].length
 hands[turn].forEach((x,i)=>btn(x,()=>{if(x.slice(0,-1)!==top.slice(0,-1)&&x.at(-1)!==top.at(-1))return
 deck.push(top);top=hands[turn].splice(i,1)[0];if(!hands[turn].length){area.replaceChildren();end(turn)}else pass()},area))
 btn('Robar',()=>{if(deck.length)hands[turn].push(pull());pass()},area)}
 function pass(){turn^=1;area.replaceChildren();msg.textContent='Pasa el dispositivo';btn('Ver mano de '+names[turn],hand,area)}hand()
 }
 function quiz(){
 screen('¿Cuánto recuerdas?')
 rounds([['¿Cuándo fuimos a San Fabián?','4 dic','20 ago','28 jul'],['¿Qué había en la guantera?','Açaí','Sandía','Mandarina'],['¿Qué día fuimos al cine?','29 jul','19 nov','3 oct'],['¿De qué color eran los controles?','Azul','Negro','Rosa'],['¿Qué juego fue el regalo de Navidad?','Graveyard Keeper 2','Los Sims','Gato'],['¿Qué día jugamos juntos en agosto?','20','28','3']])
 }
 function rounds(qs,tracks){
 let j=0;const pts=[0,0],box=node('div','',paper,'grid12')
 function draw(){box.replaceChildren();if(j===qs.length)return end(pts[0]===pts[1]?null:+(pts[1]>pts[0]),pts.join(' – '))
 const [q,a,...rest]=qs[j];if(tracks)btn('♫ Escuchar fragmento',()=>{if(!window.listenClip4(tracks[j]))msg.textContent='Sal de la sesión compartida para jugar.'},box);msg.textContent=names[turn]+' · '+q
 rest.splice(Math.floor(Math.random()*(rest.length+1)),0,a)
 for(const t of rest)btn(t,()=>{if(tracks)window.stopClip4();if(t===a)pts[turn]++;box.replaceChildren();msg.textContent=(t===a?'¡Sí! ':'Era ')+a;j++;turn^=1;btn('Continuar',draw,box)},box)}
 draw()
 }
 function match(){
 screen('¿Me conoces?')
 const questions=[['Salida ideal','Playa','Montaña','Arcade'],['Para comer','Hamburguesa','Pizza','Sushi'],['Un panorama','Peli','Baile','Videojuego'],['Elige un regalo','Viaje','Juego','Cena']]
 const box=node('div','',paper,'grid12'),pts=[0,0];let j=0
 function ask(answer){box.replaceChildren();if(j===4)return end(pts[0]===pts[1]?null:+(pts[1]>pts[0]),pts.join(' – '))
 const [q,...opts]=questions[j];msg.textContent=(answer?names[1-turn]+' adivina':names[turn]+' elige en secreto')+' · '+q
 for(const x of opts)btn(x,()=>{box.replaceChildren();if(!answer){msg.textContent='Pasa el dispositivo';btn('Adivinar',()=>ask(x),box)}
 else{if(answer===x)pts[1-turn]++;msg.textContent='Eligió '+answer;j++;turn^=1;btn('Siguiente',()=>ask(),box)}},box)}
 ask()
 }
 function tunes(){
 screen('Pistas musicales')
 const tracks=window.tracks4?.()||[]
 if(tracks.length<3){p('Carga el ZIP en Radio 28 para jugar con tus canciones.');return}
 for(let i=tracks.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[tracks[i],tracks[j]]=[tracks[j],tracks[i]]}
 const questions=tracks.slice(0,8).map(t=>{
 const choices=tracks.filter(a=>a!==t),one=pick(choices),two=pick(choices.filter(a=>a!==one))
 return [t.artist+' · '+t.bpm+' BPM',t.title,one.title,two.title]})
 off=()=>window.stopClip4?.();rounds(questions,tracks)
 }
 function pool(){
 screen('Mesa de pool')
 const cv=node('canvas');cv.width=580;cv.height=310;cv.style.cssText='width:100%;touch-action:none;border-radius:20px'
 const c=cv.getContext('2d'),pts=[0,0],holes=[[16,16],[290,12],[564,16],[16,294],[290,298],[564,294]]
 const balls=[[135,155],[372,155],[395,143],[395,167],[418,131],[418,155],[418,179]].map(([x,y],i)=>({x,y,i,v:0,w:0}))
 let aim,busy=false,raf,score=0
 const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*580/r.width,(e.clientY-r.top)*310/r.height]}
 function paint(){
 c.fillStyle='#113d31';c.fillRect(0,0,580,310);c.fillStyle='#23775e';c.fillRect(12,12,556,286)
 function disc(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 for(const [x,y] of holes)disc(x,y,19,'#061e20')
 for(const b of balls)if(!b.out){disc(b.x,b.y,11,b.i?['#ffcc65','#fc806c'][b.i%2]:'#fff');disc(b.x-3,b.y-3,3,'#fff9')}
 if(aim){c.strokeStyle='#fff';c.beginPath();c.moveTo(balls[0].x,balls[0].y);c.lineTo(...aim);c.stroke()}
 msg.textContent=names[turn]+' · '+pts.join(' – ')
 }
 function step(){
 for(let n=0;n<3;n++)for(const a of balls){if(a.out)continue;a.x+=a.v/3;a.y+=a.w/3;a.v*=.993;a.w*=.993
 if(holes.some(([x,y])=>Math.hypot(a.x-x,a.y-y)<20)){a.out=true;if(a.i)score++;continue}
 if(a.x<23||a.x>557){a.v*=-.92;a.x=Math.max(23,Math.min(557,a.x))}
 if(a.y<23||a.y>287){a.w*=-.92;a.y=Math.max(23,Math.min(287,a.y))}
 for(const b of balls){if(b.i<=a.i||b.out)continue;const x=b.x-a.x,y=b.y-a.y,r=Math.hypot(x,y)||1
 if(r>=22)continue
 const t=((a.v-b.v)*x+(a.w-b.w)*y)/(r*r)
 if(t>0){a.v-=t*x;a.w-=t*y;b.v+=t*x;b.w+=t*y}
 }}
 paint();if(balls.some(b=>!b.out&&Math.hypot(b.v,b.w)>.06))raf=requestAnimationFrame(step)
 else{busy=false;const a=balls[0];pts[turn]+=score;if(!score||a.out)turn^=1
 if(a.out)Object.assign(a,{out:false,x:135,y:155,v:0,w:0});paint()
 if(pts[0]+pts[1]===6)end(pts[0]===pts[1]?null:+(pts[1]>pts[0]),pts.join(' – '))}
 }
 cv.onpointerdown=e=>{if(done||busy)return;aim=at(e);cv.setPointerCapture(e.pointerId);paint()}
 cv.onpointermove=e=>{if(aim){aim=at(e);paint()}}
 cv.onpointercancel=()=>{aim=null;paint()}
 cv.onpointerup=e=>{if(!aim)return;const [x,y]=at(e),a=balls[0],m=Math.max(14,Math.hypot(x-a.x,y-a.y)/13)
 a.v=(x-a.x)/m;a.w=(y-a.y)/m;aim=null;busy=true;score=0;step()}
 p('Apunta desde la blanca y suelta. Cuanto más lejos, más fuerza. Cada bola vale un punto.');paint();off=()=>cancelAnimationFrame(raf)
 }
 menu();return ()=>off()
}
