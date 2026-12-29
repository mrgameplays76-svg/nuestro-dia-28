function vista(root,caption){
 const scene=document.createElement('div');scene.className='scenery';scene.setAttribute('aria-hidden','true')
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)for(let i=0;i<10;i++){
 const dot=document.createElement('i');dot.style.cssText='left:'+(i*37%98)+'%;top:'+(44+i*31%55)+'%;animation-delay:-'+(i%13)+'s;animation-duration:'+(5+i%6)+'s';scene.append(dot)
 }
 root.prepend(scene)
 root.insertAdjacentHTML('afterbegin','<div class="trailHead"><span><svg viewBox="0 0 54 34" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 28 19 8l6 8 7-12 20 24H2Zm10-12 7 2 3-5m5 0 5 2 5-4M9 32h35"/><circle cx="8" cy="7" r="4"/></svg> J ✦ C</span><small></small></div>')
 root.querySelector('.trailHead small').textContent=caption
 root.insertAdjacentHTML('beforeend','<div class="trailFoot"><span>El comienzo fue solo el primer nivel</span><span>28 · VII</span></div>')
}
if(document.querySelector('#unlock')){
 vista(document.body,'Acceso privado')
 const eye=document.querySelector('#eye'),input=document.querySelector('#key')
 eye.onclick=()=>{input.type=input.type==='password'?'text':'password';eye.textContent=input.type==='text'?'Ocultar':'Mostrar';eye.setAttribute('aria-pressed',input.type==='text')}
}
function remake({open,read,write,scene,sound,reduced,map,calendar}){
 const $=s=>document.querySelector(s),op=$('#opening'),radio=op.querySelector('.opening-inner'),home=$('#home'),cal=calendar()
 op.classList.add('remake');radio.hidden=true
 const main=document.createElement('div');main.className='start28';main.innerHTML='<h2>Nuestro <br><em>día 28</em></h2><nav aria-label="Menú principal"></nav>'
 op.append(main);vista(op,cal.special||cal.months+' meses juntos')
 const nav=main.querySelector('nav'),icons=['','M2 5l6-3 8 3 6-3v17l-6 3-8-3-6 3z M8 2v17M16 5v17','M3 4h18v16H3z M3 16l6-6 5 5 3-3 4 4 M15 8h2','M3 4h18v16H3z M9 8l7 4-7 4z','M9 17V6l11-3v13 M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M20 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0','M7 6h10q4 0 5 12-1 4-6-2H8q-5 6-6 2Q3 6 7 6 M6 11h5m-2.5-2.5v5M16 10h1m1 3h1','M3 6h6m4 0h8M3 12h12m4 0h2M3 18h4m4 0h10 M9 4h4v4H9zm6 6h4v4h-4zm-8 6h4v4H7z','M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M8 14h2m4 0h2','M3 20v-6m6 6V8m6 12V4m6 16H2']
 const labels=['Continuar nuestra historia','Nuestro mundo','Álbum','Cine para dos','Nuestra música','Actividades','Ajustes','Calendario','Nuestro año']
 const musicMode=on=>{main.hidden=on;radio.hidden=!on;op.scrollTop=0}
 const back=document.createElement('button');back.className='back28';back.textContent='‹ Menú principal';radio.prepend(back);back.onclick=()=>musicMode(false);radio.querySelector('h2').textContent='Nuestra música'
 const quick=(name,fallback)=>window.town28?window.town28(name):fallback()
 const actions=[()=>{const a=sound.snapshot(),n=read('song28',a.i);if(!a.enabled&&!a.failed&&window.localTracks[sound.tracks[n]?.key]&&!read('paused28',false))sound.select(n);window.routeGo(Math.min(14,Math.max(0,Number(read('resume28',0))||0)))},()=>map.click(),()=>quick('gallery',()=>open(1)),()=>$('#startFilm').click(),()=>musicMode(true),()=>quick('games',()=>open(3)),()=>open(5),()=>quick('dates',()=>open(0)),()=>quick('stats',()=>open(8))]
 labels.forEach((title,i)=>{const b=document.createElement('button');b.innerHTML=i?'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[i]+'"/></svg>'+title:title+'<span>→</span>';if(!i)b.className='play28'
 b.onclick=()=>{if(i===4)return actions[i]();op.close();actions[i]()};nav.append(b)})
 home.textContent='☰ Menú';home.setAttribute('aria-label','Menú principal')
 home.onclick=()=>{write('resume28',scene());musicMode(false);op.showModal();document.body.style.overflow='hidden'}
 op.oncancel=e=>{if(!radio.hidden){e.preventDefault();musicMode(false)}}
 op.addEventListener('close',()=>{musicMode(false);if($('#filmPlayer').open)document.body.style.overflow='hidden'})
 $('#silent').addEventListener('click',()=>write('paused28',true))
 let playing=false;sound.subscribe(a=>{if(a.enabled){write('paused28',false);write('song28',a.i)}else if(playing)write('paused28',true);playing=a.enabled})
 window.cabinActions={open,read,write,scene,sound,reduced,map,calendar,actions,main,op,radio,musicMode,home};
 const veil=document.createElement('div');veil.className='veil28';$('#screen').append(veil)
 const palette=['#408458','#ba3c49','#ee9949','#586fff','#778ea4','#ff8fa8','#ce468c','#c85b38','#b69c4f','#95ae64','#f49550','#5bafa5','#fdb36b','#95bede','#75ad80']
 const line=$('#line'),last=window.routeShots.length-1
 for(const [k,v] of Object.entries({role:'slider',tabindex:'0','aria-label':'Recorrer capítulos','aria-valuemin':0,'aria-valuemax':last}))line.setAttribute(k,v)
 const announce=i=>{line.setAttribute('aria-valuenow',i);line.setAttribute('aria-valuetext',window.routeShots[i][2])}
 announce(scene())
 for(let i=1;i<last;i++){const dot=document.createElement('i');dot.style.left=i/last*100+'%';line.append(dot)}
 function seek(e){const b=line.getBoundingClientRect();return Math.min(last,Math.max(0,(e.clientX-b.left)/b.width*last))}
 let drag=false
 line.onpointerdown=e=>{drag=false;line.setPointerCapture(e.pointerId);window.stopTravel28?.()}
 line.onpointermove=e=>{if(!line.hasPointerCapture(e.pointerId))return;drag=true;window.scrollTo({top:seek(e)*($('#road').offsetHeight-innerHeight)/last,behavior:'instant'})}
 line.onpointerup=e=>{if(!drag||line.hasPointerCapture(e.pointerId))window.routeGo(Math.round(seek(e)))}
 line.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();e.stopPropagation();window.routeGo(e.key==='Home'?0:e.key==='End'?last:scene()+(e.key==='ArrowLeft'?-1:1))}}
 let lastVeil=-1;const before=window.motionExtras,progress=window.routeProgress
 window.motionExtras=(v,i)=>{before?.(v,i);if(reduced||document.body.classList.contains('eco9'))return
 const a=Math.max(0,Math.min(14,v)),lo=Math.floor(a),blend=a-lo
 if(lastVeil!==lo){lastVeil=lo;veil.style.background='linear-gradient(118deg,'+palette[lo]+',transparent 54%,'+palette[Math.min(14,lo+1)]+')'}
 veil.style.opacity=String(.035+.29*Math.sin(Math.PI*blend))}
 window.routeProgress=i=>{progress(i);announce(i);if(!op.open)write('resume28',i)
 if(!reduced&&!document.body.classList.contains('eco9'))$('#story').animate([{opacity:.15,transform:'translateY(13px)'},{opacity:1,transform:'none'}],{duration:690,easing:'ease-out'})}
}
