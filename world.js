import {landscape,project,unproject} from './iso.js'
export const places=['Casita','Cine','Chuck E. Cheese','San Fabián','Huerto',"Carl’s Jr.",'Playa','Neón','Feria','Mirador','Navidad','Taller'].map((name,i)=>({name,i,x:130+i%4*210,y:141+185*Math.floor(i/4)}))
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const free=(x,y)=>x>=52&&y>=54&&x<850&&y<=572&&!places.some(p=>Math.abs(x-p.x)<46&&y<p.y+3&&y>p.y-70)
const pen=c=>(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)}
export function person(c,x,y,[shirt,hair,skin,glasses,crown,bag,long],step=0,pose=''){
 const r=pen(c);c.save();c.translate(Math.round(x),Math.round(y))
 r(-10,-2,21,4,'#20312855');c.translate(0,pose==='♪'?-Math.abs(step)*4:pose==='☕'?4:0)
 for(const i of [-1,1]){r(i*4-2,-9,5,7,'#283654');r(i*4-3,-4+i*step,6,4,'#fff2d0')}
 r(-8,-18,16,12,'#252a37');r(-7,-18,14,10,shirt);r(-2,-17,4,5,'#fff5c2')
 if(bag)r(-10,-16,5,10,'#ae5533')
 for(const i of [-1,1]){r(i*9-2,-16,4,7,shirt);r(i*9-2,-11-i*step,4,4,skin)}
 r(-9,-31,18,long?22:12,hair);r(-7,-30,14,13,skin);r(-8,-34,16,7,hair);r(-10,-31,5,7,hair);r(-3,-30,6,5,hair)
 for(const i of [-1,1]){if(glasses){r(i*4-3,-25,7,6,'#362835');r(i*4-2,-24,5,4,skin)}r(i*4-1,-24,2,3,'#281e25')}
 r(-1,-19,3,1,'#934438')
 if(crown){r(-7,-35,15,3,'#ffc358');for(let j=-1;j<2;j++)r(j*6-1,-38,3,4,'#ffec92')}
 c.restore()
}
export function walk({q,dlg,s,side,remote,travel,atlas,read,reduced,send,season=0,vehicle=()=>0,weather=()=>0}){
 const cv=q('canvas'),c=cv.getContext('2d'),stick=q('.stick'),keys=new Set(),pos={x:130,y:165},other={x:155,y:165}
 let sheet,z,X,Y,joy=[0,0],last=0,frame,pose='',until=0,running=false,sent=0
 const perf=window.perf28||{scale:1,cap:60,level:2,particles:true}
 const veil=q('.veil'),labelNode=q('.near')
 perf.watch?.(veil)
 let cachedNight,cachedScale,pet=null,petTime=-1000,due=0,scheduled=false,timeout,started=false,lastKick=0
 const widths=new Map()
 function cancel(){clearTimeout(timeout);cancelAnimationFrame(frame);scheduled=false}
 function wake(){
 if(!started||!dlg.open||document.hidden)return
 cancel();due=0;frame=requestAnimationFrame(draw);scheduled=true
 }
 function next(delay=0){
 if(scheduled)return
 scheduled=true
 if(delay>0)timeout=setTimeout(()=>{frame=requestAnimationFrame(draw)},delay)
 else frame=requestAnimationFrame(draw)
 }
 let compact=false
 function size(){if(!dlg.open)return;compact=innerWidth<=480;z=clamp(Math.min(innerWidth/250,innerHeight/210),1.15,2.55);cv.width=Math.round(innerWidth/z);cv.height=Math.round(innerHeight/z);c.imageSmoothingEnabled=false;wake()}
 addEventListener('resize',size)
 addEventListener('quality28',()=>{if(dlg.open){wake()}})
 addEventListener('stage28',()=>{if(!dlg.open)return;if(document.hidden||!veil.hidden)cancel();else wake()})
 const near=()=>places.find(o=>Math.abs(o.x-pos.x)<70&&Math.abs(o.y+12-pos.y)<49)
 function ping(){send({...pos,look:s().looks[side()],pose})}
 function draw(t){
 scheduled=false
 if(!started||!dlg.open||document.hidden||!veil.hidden)return
 const peer=remote()
 const moving=keys.size||joy[0]||joy[1]||pose==='♪'||Math.abs(other.x-(peer?.x??pos.x+(['♥','♡'].includes(pose)?13:pose==='∞'?19:25)))>.5||Math.abs(other.y-(peer?.y??pos.y))>.5
 const interval=1000/(moving?perf.cap:Math.min(perf.cap,reduced||!perf.particles?4:15))
 if(t<due-1){next();return}
 due=due>0&&t-due<interval?due+interval:t+interval
 if(moving&&t-lastKick>700){perf.kick?.();lastKick=t}
 if(!sheet||cachedScale!==perf.scale){cachedScale=perf.scale;sheet=landscape(places,cachedNight,season,cachedScale)}
 if(!moving)next(Math.max(0,interval-16));else next()
 perf.paint?.(t);const dt=Math.min(.07,(t-last)/1000);last=t
 let x=joy[0]+keys.has('d')-keys.has('a'),y=joy[1]+keys.has('s')-keys.has('w'),m=Math.hypot(x,y),v=dt*([1,1.6,2.2][vehicle()]||1)*(running||keys.has('shift')?155:84)/Math.max(m,1);[x,y]=[y+x*.5,y-x*.5]
 if(free(pos.x+x*v,pos.y))pos.x+=x*v
 if(free(pos.x,pos.y+y*v))pos.y+=y*v
 if(t>until||m&&pose==='☕')pose=''
 if(t-sent>(m?210:3700)){sent=t;ping()}
 const target=peer||{x:pos.x+(['♥','♡'].includes(pose)?13:pose==='∞'?19:25),y:pos.y}
 for(const k of ['x','y'])other[k]+=(target[k]-other[k])*Math.min(1,dt*10)
 const camera=(a,w,b)=>Math.round(w>b?(b-w)/2:clamp(a-w/2,0,b-w))
 const [u,vv]=project(pos.x,pos.y),[ou,ov]=project(other.x,other.y);X=camera(u,cv.width,1580);Y=camera(vv-23,cv.height,926)
 c.save();c.fillStyle='#40949d';c.fillRect(0,0,cv.width,cv.height);c.translate(-X,-Y);c.drawImage(sheet,X*sheet.width/1580,Y*sheet.height/926,cv.width*sheet.width/1580,cv.height*sheet.height/926,X,Y,cv.width,cv.height)
 c.textAlign='center';c.font='bold 10px system-ui';const o=near()
 for(const loc of places){const [x,y]=project(loc.x,loc.y);const a={x,y:y-16,name:loc.name};if(a.x<X-60||a.x>X+cv.width+60||a.y-82<Y||a.y-98>Y+cv.height)continue;if(!widths.has(loc))widths.set(loc,Math.ceil(c.measureText(a.name).width)+14);const w=widths.get(loc);c.fillStyle=loc===o?'#ffe6a7':'#13322bef';c.fillRect(a.x-w/2,a.y-98,w,15);c.fillStyle=loc===o?'#38262b':'#fff6de';c.fillText(a.name,a.x,a.y-87)}
 const step=reduced?0:Math.round(Math.sin(t/86)*2)
 person(c,ou,ov,peer?.look||s().looks[1-side()],m||pose==='♪'?step:0,peer?.pose||pose)
 person(c,u,vv,s().looks[side()],m||pose==='♪'?step:0,pose)
 if(t-petTime>650){pet=read('pet10',null);petTime=t}c.font='15px system-ui';c.fillStyle='#fff8d7'
 if(pet&&!pet.sleep&&!pet.stay)c.fillText(pet.icon+(pet.hat||''),u-20,vv+5+(m?step:0))
 c.fillText(pose,u,vv-42);if(peer)c.fillText(peer.pose,ou,ov-43)
 if(vehicle()){c.font='27px system-ui';c.fillText(vehicle()===1?'🚲':'🚙',u,vv+4)}
 if(!reduced&&perf.particles&&weather())for(let i=0;i<(perf.level<2?17:45);i++){const rain=weather()===1;c.globalAlpha=.65;c.fillStyle='#e4f7ff';c.fillRect(X+(i*157+t/110)%cv.width,Y+(i*73+t/(rain?5:35))%cv.height,rain?1:3,rain?8:3)}
 if(!reduced&&perf.particles&&!weather())for(let i=0;i<(perf.level<2?6:16);i++){c.fillStyle=i%2?'#fff5a3':'#fffce3';c.globalAlpha=.48+.42*Math.sin(t/700+i);c.fillRect((93*i+t/140)%cv.width+X,(53*i+t/250)%cv.height+Y,2,2)}
 c.restore();const action=o?'Entrar · '+o.name:'Explorar',label=o&&compact?o.name:action
 if(labelNode.textContent!==label){labelNode.textContent=label;labelNode.setAttribute('aria-label',action)}
 }
 cv.onclick=e=>{const o=places.find(a=>{const [x,y]=project(a.x,a.y);return Math.abs(x+22-X-e.clientX/z)<72&&Math.abs(y-Y-e.clientY/z-56)<62});if(o)travel(o.i)}
 function reset(){keys.clear();joy=[0,0];stick.firstChild.style.transform=''}
 function move(e){const b=stick.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,m=Math.max(32,Math.hypot(x,y));if(!joy[0]&&!joy[1]){last=performance.now();wake()}joy=[x/m,y/m];stick.firstChild.style.transform='translate('+joy[0]*30+'px,'+joy[1]*30+'px)'}
 stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);move(e)};stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))move(e)};stick.onlostpointercapture=reset;addEventListener('blur',reset)
 const code=e=>({ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'})[e.key]||e.key.toLowerCase()
 dlg.onkeydown=e=>{e.stopPropagation();if(!q('.veil').hidden)return;const k=code(e);if(['w','a','s','d','shift'].includes(k)){e.preventDefault();if(!keys.size){last=performance.now();wake()}keys.add(k)}else if(k==='e')q('.near').click();else if(k==='m')atlas()}
 dlg.onkeyup=e=>keys.delete(code(e));q('.near').onclick=()=>near()?travel(near().i):atlas()
 q('.run').onclick=e=>{running=!running;e.target.textContent=running?'Caminar':'Correr'}
 return {reset,pos,near,wake,refresh(){wake();ping()},start(night){started=true;if(cachedNight!==night){sheet=null;cachedNight=night}last=0;size()},stop(){started=false;cancel();reset()},gesture(t){pose=t;until=performance.now()+(['☕','∞'].includes(t)?60000:4200);ping()}}
}
