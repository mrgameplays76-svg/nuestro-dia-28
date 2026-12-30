// La cabina solo recibe objetos de la biblioteca local. Cada canal conserva su URL hasta descargarlo.
export function transition(a,b,remaining){
 const close=a>0&&b>0&&Math.abs(a/b-1)<.055
 const secs=close?16*60/a:4
 return {rate:close?a/b:1,seconds:Math.min(Math.max(.15,remaining),secs)}
}
export function levels(f){return [Math.cos(f*Math.PI/2),Math.sin(f*Math.PI/2)]}
export function tempo(samples,rate){
 const hop=Math.floor(rate/100),energy=[]
 let prev=0
 for(let n=0;n+hop<samples.length;n+=hop){
 let sum=0
 for(let i=n;i<n+hop;i+=4)sum+=Math.abs(samples[i])
 energy.push(Math.max(0,sum-prev));prev=sum
 }
 let best=0,bpm=0
 for(let lag=35;lag<=77;lag++){
 let v=0
 for(let j=lag;j<energy.length;j++)v+=energy[j]*energy[j-lag]
 if(v>best){best=v;bpm=Math.round(6000/lag)}
 }
 return bpm
}
// Estimación local por energía de las doce clases de altura. Nada sale del dispositivo.
export function keyHint(samples,rate){
 const bins=new Float64Array(12),step=Math.max(1,Math.floor(rate/6000)),size=1024
 if(samples.length<size*step)return ''
 const win=Float32Array.from({length:size},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/(size-1)))
 const frame=new Float32Array(size)
 for(let f=0;f<18;f++){
 const start=Math.floor((samples.length-step*size)*(f+.5)/18)
 for(let i=0;i<size;i++)frame[i]=samples[start+i*step]*win[i]
 for(let m=40;m<82;m++){
 const c=2*Math.cos(2*Math.PI*(440*2**((m-69)/12))*step/rate)
 let a=0,b=0
 for(let i=0;i<size;i++){const v=frame[i]+c*a-b;b=a;a=v}
 bins[m%12]+=Math.sqrt(Math.max(0,a*a+b*b-c*a*b))
 }
 }
 const scores=[]
 for(const minor of [false,true])for(let root=0;root<12;root++){
 const value=bins[root]+.8*bins[(root+(minor?3:4))%12]+.7*bins[(root+7)%12]
 scores.push({value,name:['Do','Do♯','Re','Mi♭','Mi','Fa','Fa♯','Sol','La♭','La','Si♭','Si'][root]+(minor?'m':'')})
 }
 scores.sort((x,y)=>y.value-x.value)
 return scores[0].value>scores[1].value*1.015?scores[0].name:''
}
export function decks({list,load,master,primary,reduced}){
 const d=document,panel=d.createElement('dialog')
 panel.id='mix40';panel.setAttribute('aria-label','Cabina de mezcla')
 panel.innerHTML='<header><strong>28 FM · Cabina</strong><button>Cerrar</button></header><p>Elige dos canciones de tu biblioteca privada. El cruce automático entra al final de la pista. El tempo y el tono son aproximados.</p><div class="dualmix"></div><label>Balance A / B<input type="range" min="0" max="100" value="0"></label><div class="mixbuttons"><button>Mezclar ahora</button><button aria-pressed="true">Automático ✓</button></div><p role="status"></p>'
 d.body.append(panel)
 const q=k=>panel.querySelector(k),log=t=>q('[role=status]').textContent=t,fader=q('input')
 const ctx=new AudioContext(),out=ctx.createGain(),lim=ctx.createDynamicsCompressor()
 out.gain.value=master()*.82;out.connect(lim);lim.connect(ctx.destination)
 const hints=new Map()
 let auto=true,cross=false,focus=0,closed=false,next=0,timer=0
 const decks=[0,1].map(i=>{
 const box=d.createElement('section')
 q('.dualmix').append(box)
 box.innerHTML='<b>CANAL '+(i?'B':'A')+'</b><select aria-label="Pista '+(i?'B':'A')+'"></select><meter min="0" max="1"></meter><small></small><button>Reproducir</button>'
 const select=box.querySelector('select'),button=box.querySelector('button'),status=box.querySelector('small')
 list.forEach((t,k)=>select.add(new Option(t.title,String(k))))
 const audio=new Audio(),gain=ctx.createGain(),node=ctx.createMediaElementSource(audio)
 node.connect(gain);gain.connect(out);gain.gain.value=1-i
 const channel={audio,gain,button,status,select,box,idx:-1,bpm:0,serial:0,url:'',ready:false}
 select.onchange=()=>{if(!cross)setTrack(i,+select.value)}
 button.onclick=async()=>{
 if(cross)return
 if(!audio.paused){audio.pause();return}
 if(decks[1-i].audio.paused){focus=i;set(i)}
 try{await ctx.resume();await audio.play()}catch{log('Vuelve a pulsar Reproducir o prueba otra canción.')}
 }
 audio.onplay=()=>button.textContent='Pausar'
 audio.onpause=()=>button.textContent='Reproducir'
 audio.onended=()=>{if(!cross&&auto&&focus===i&&decks[1-i].audio.paused)mix(.35)}
 audio.onerror=()=>{channel.ready=false;status.textContent='Audio no compatible';button.disabled=true}
 return channel
 })
 function set(f){
 fader.value=Math.round(f*100)
 const g=levels(f)
 decks.forEach((v,i)=>{const p=v.gain.gain;p.cancelScheduledValues(ctx.currentTime);p.setTargetAtTime(g[i],ctx.currentTime,.018)})
 }
 async function setTrack(i,n){
 const v=decks[i],ticket=++v.serial,t=list[n]
 v.audio.pause();v.idx=n;v.select.value=n;v.ready=false;v.button.disabled=true;v.status.textContent='Preparando…'
 try{
 const blob=await load(t)
 if(closed||ticket!==v.serial)return
 if(v.url)URL.revokeObjectURL(v.url)
 v.audio.src=v.url=URL.createObjectURL(blob);v.audio.playbackRate=1;v.bpm=Number(t.bpm)||0;v.key=''
 v.audio.onloadedmetadata=()=>{if(!closed&&ticket===v.serial){v.ready=true;v.button.disabled=false}}
 if(hints.has(n))Object.assign(v,hints.get(n))
 else if(blob.size<=18000000){
 try{
 const data=await ctx.decodeAudioData(await blob.slice(0,1100000).arrayBuffer())
 if(ticket===v.serial&&!closed){
 const sample=data.getChannelData(0).subarray(0,data.sampleRate*24)
 if(!v.bpm)v.bpm=tempo(sample,data.sampleRate)
 v.key=keyHint(sample,data.sampleRate);hints.set(n,{key:v.key,bpm:v.bpm})
 }
 }catch{}
 }
 }catch{if(ticket===v.serial)v.status.textContent='Archivo no disponible'}
 }
 fader.oninput=()=>{if(!cross){set(+fader.value/100);focus=+fader.value<50?0:1}}
 function lock(flag){cross=flag;fader.disabled=flag;decks.forEach(v=>{v.select.disabled=flag;v.button.disabled=flag||!v.ready})}
 async function mix(limit=Infinity){
 const from=decks[focus].audio.paused&&!decks[1-focus].audio.paused?1-focus:focus,to=1-from,a=decks[from],b=decks[to]
 if(cross||!a.ready||!b.ready)return
 if(a.idx===b.idx){auto=false;toggle();return log('Elige canciones distintas para mezclar.')}
 if(a.audio.paused&&!a.audio.ended)return log('Reproduce primero el canal seleccionado.')
 focus=from;lock(true)
 const plan=transition(a.bpm*a.audio.playbackRate,b.bpm,Math.min(limit,(a.audio.duration-a.audio.currentTime)/a.audio.playbackRate))
 try{
 await ctx.resume()
 if(b.audio.paused){b.audio.currentTime=0;b.audio.playbackRate=Math.max(.95,Math.min(1.05,plan.rate));await b.audio.play()}
 if(closed)return
 const t=ctx.currentTime,initial=+fader.value/100
 decks.forEach((v,i)=>{
 const p=v.gain.gain;p.cancelScheduledValues(t)
 p.setValueCurveAtTime(Float32Array.from({length:65},(_,k)=>levels(initial+(to-initial)*k/64)[i]),t,plan.seconds)
 })
 log('Mezclando · '+plan.seconds.toFixed(1)+' s')
 next=t+plan.seconds
 }catch{lock(false);auto=false;toggle();log('No pudo entrar la segunda pista. Vuelve a intentarlo.')}
 }
 const [go,mode]=panel.querySelectorAll('.mixbuttons button')
 const toggle=()=>{mode.setAttribute('aria-pressed',String(auto));mode.textContent=auto?'Automático ✓':'Manual'}
 mode.onclick=()=>{auto=!auto;toggle()}
 go.onclick=()=>mix()
 function tick(){
 if(closed)return
 if(cross&&next&&ctx.currentTime>=next){
 next=0;decks[focus].audio.pause();focus=1-focus;set(focus);lock(false)
 if(auto)setTrack(1-focus,(decks[focus].idx+1)%list.length)
 log('En el aire · '+list[decks[focus].idx].title)
 }
 decks.forEach((v,i)=>{
 if(!v.ready||!Number.isFinite(v.audio.duration))return
 const left=v.audio.duration-v.audio.currentTime
 v.status.textContent=(v.bpm?'≈ '+v.bpm+' BPM':'Ritmo libre')+(v.key?' · '+v.key:'')+' · '+Math.ceil(left)+' s'
 if(!reduced)v.box.querySelector('meter').value=v.audio.currentTime/v.audio.duration
 if(cross&&next)fader.value=Math.round(Math.asin(Math.max(0,Math.min(1,decks[1].gain.gain.value)))*200/Math.PI)
 if(auto&&focus===i&&!cross&&!v.audio.paused&&decks[1-i].audio.paused&&v.audio.currentTime>2&&left/v.audio.playbackRate<=transition(v.bpm*v.audio.playbackRate,decks[1-i].bpm,Infinity).seconds)mix()
 })
 }
 function close(){
 if(closed)return
 closed=true;clearInterval(timer)
 for(const v of decks){v.audio.pause();v.audio.removeAttribute('src');v.audio.load();if(v.url)URL.revokeObjectURL(v.url)}
 primary.removeEventListener('playing',close);window.removeEventListener('pagehide',close)
 ctx.close();panel.remove()
 }
 panel.onclose=close;q('header button').onclick=()=>panel.close()
 primary.addEventListener('playing',close);window.addEventListener('pagehide',close)
 panel.showModal();timer=setInterval(tick,160)
 setTrack(0,0);setTrack(1,1)
 log('Al cerrar la cabina, ambos canales se detienen.')
}
