export const places=['Casita','Cine','Arcade','San Fabián','Huerto','Café','Playa','Neón','Feria','Mirador','Navidad','Taller'].map((name,i)=>({name,i,x:130+i%4*210,y:141+185*Math.floor(i/4)}))
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const free=(x,y)=>x>=52&&y>=54&&x<850&&y<=572&&!places.some(p=>Math.abs(x-p.x)<46&&y<p.y+3&&y>p.y-70)
const pen=c=>(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)}
export function island(night){
 const a=document.createElement('canvas');a.width=900;a.height=630
 const c=a.getContext('2d'),r=pen(c);let seed=28
 const rand=n=>(seed=seed*16807%2147483647)%n
 r(0,0,900,630,'#40949d')
 for(let i=0;i<2400;i++)r(rand(900),rand(630),4+rand(15),2,['#64beb6','#327d92','#9ddccd'][i%3])
 for(let x=15;x<886;x+=6){
 const y=16+rand(4)*3+Math.max(0,52-Math.min(x,900-x))
 for(const [k,col] of [[0,'#d6ffee'],[5,'#ca9558'],[10,'#ffe097'],[22,'#94be65']])if(x>=15+k&&x<886-k)r(x,y+k,6,630-2*y-2*k,col)
 }
 for(let i=0;i<7800;i++)r(48+rand(800),53+rand(520),2+rand(6),2,['#88ae54','#b0cd6d','#709e56'][i%3])
 for(const i of [6,10])r(places[i].x-94,places[i].y-93,188,139,i===6?'#f7d99e':'#daecda')
 for(const [w,f] of [[34,'#b2a05b'],[30,'#edc379'],[22,'#f5d793']]){
 for(let j=0;j<3;j++)r(110,165+j*185-w/2,676,w,f)
 for(let j=0;j<4;j++)r(130+j*210-w/2,147,w,403,f)
 }
 for(let j=0;j<890;j++)r(110+rand(676),153+rand(25)+185*rand(3),4,2,j%2?'#efc27a':'#ffe4a4')
 function tree(x,y){r(x-12,y,24,4,'#42683288');r(x-3,y-13,6,14,'#70462b')
 for(let j=0;j<3;j++)for(let k=0;k<5;k++){const w=6-j+2*k;r(x-w,y-24-j*8+k*4,w*2,5,'#1b5a46');r(x-w,y-24-j*8+k*4,w+2,4,j===2?'#6ca652':'#438646')}}
 for(let j=0;j<41;j++){tree(50+j*20,56+rand(9));tree(50+j*20,581+rand(9))}
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<6;k++)tree(217+j*210+rand(36),100+i*185+rand(92))
 c.textAlign='center';c.font='bold 15px sans-serif'
 for(const {x,y,i} of places){
 const f=['#ad4541','#584183','#30536b','#8c502e','#447e46','#c96145','#29828a','#803971','#b74240','#344476','#2f654d','#aa6639'][i],ink='#432d39'
 for(const k of [-62,62]){
 r(x+k,y-40,3,40,ink);r(x+k-3,y-44,9,12,ink);r(x+k-1,y-42,5,8,'#ffd47a')
 r(x+k-9,y-6,22,9,'#317244')
 for(let j=0;j<8;j++)r(x+k-9+rand(19),y-9+rand(9),4,4,['#ff8474','#ffba62','#fff0c1'][rand(3)])
 }
 r(x-47,y-4,95,10,'#57452f55');r(x-43,y-53,86,53,ink);r(x-40,y-50,80,47,i===7?'#673964':i===3?'#bd8148':'#ffe1a2')
 for(let j=1;j<6;j++)r(x-40,y-8*j,80,2,'#8e4c3036')
 r(x-10,y-31,20,31,ink);r(x-7,y-28,14,27,f);r(x+2,y-16,3,3,'#ffdb8a');r(x-13,y,26,4,'#a66b42')
 for(const k of [-28,27]){r(x+k-9,y-31,18,20,ink);r(x+k-7,y-29,14,16,'#ffbf59');r(x+k-7,y-28,14,8,'#ffed9e');r(x+k-1,y-29,2,16,ink);r(x+k-7,y-22,14,2,ink);r(x+k-10,y-11,20,3,f)}
 r(x+22,y-78,12,29,ink);r(x+24,y-77,8,21,'#bf6951')
 for(let j=0;j<7;j++){const w=i===9||i===3?10+j*6:28+j*3
 r(x-w-3,y-78+j*6,w*2+6,9,ink);r(x-w,y-78+j*6,w*2,6,f);r(x-w,y-78+j*6,w*2,2,'#fff8ba55')
 if([5,8,11].includes(i))for(let k=-w;k<w-6;k+=14)r(x+k,y-78+j*6,7,6,'#fff3ca')}
 r(x-13,y-69,26,24,ink);r(x-11,y-67,22,20,'#fff1c4');c.fillStyle=f;c.fillText(['♥','▶','+','▲','✿','☕','≈','VI','★','☾','✧','✂'][i],x,y-51)
 }
 if(night){r(0,0,900,630,'#12114580');for(const {x,y} of places)for(const k of [-62,62,0]){
 const g=c.createRadialGradient(x+k,y-30,0,x+k,y-30,46);g.addColorStop(0,'#ffd777bd');g.addColorStop(1,'#ffad4900');r(x+k-46,y-76,92,92,g)}}
 return a
}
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
export function walk({q,dlg,s,side,remote,travel,atlas,read,reduced,send}){
 const cv=q('canvas'),c=cv.getContext('2d'),stick=q('.stick'),keys=new Set(),pos={x:130,y:165},other={x:155,y:165}
 let sheet,z,X,Y,joy=[0,0],last=0,frame,pose='',until=0,running=false,sent=0
 function size(){if(!dlg.open)return;z=clamp(Math.min(innerWidth/250,innerHeight/210),1.3,2.7);cv.width=Math.round(innerWidth/z);cv.height=Math.round(innerHeight/z);c.imageSmoothingEnabled=false}
 addEventListener('resize',size)
 const near=()=>places.find(o=>Math.abs(o.x-pos.x)<70&&Math.abs(o.y+12-pos.y)<49)
 function ping(){send({...pos,look:s().looks[side()],pose})}
 function draw(t){
 if(!dlg.open)return
 frame=requestAnimationFrame(draw)
 if(t-last<28||!q('.veil').hidden&&last)return
 const dt=Math.min(.07,(t-last)/1000);last=t
 let x=joy[0]+keys.has('d')-keys.has('a'),y=joy[1]+keys.has('s')-keys.has('w'),m=Math.hypot(x,y),v=dt*(running||keys.has('shift')?155:84)/Math.max(m,1)
 if(free(pos.x+x*v,pos.y))pos.x+=x*v
 if(free(pos.x,pos.y+y*v))pos.y+=y*v
 if(t>until||m&&pose==='☕')pose=''
 if(t-sent>(m?210:3700)){sent=t;ping()}
 const peer=remote(),target=peer||{x:pos.x+(['♥','♡'].includes(pose)?13:pose==='∞'?19:25),y:pos.y}
 for(const k of ['x','y'])other[k]+=(target[k]-other[k])*Math.min(1,dt*10)
 const camera=(a,w,b)=>Math.round(w>b?(b-w)/2:clamp(a-w/2,0,b-w))
 X=camera(pos.x,cv.width,900);Y=camera(pos.y,cv.height,630)
 c.save();c.fillStyle='#40949d';c.fillRect(0,0,cv.width,cv.height);c.translate(-X,-Y);c.drawImage(sheet,0,0)
 c.textAlign='center';c.font='bold 10px system-ui';const o=near()
 for(const a of places){const w=Math.ceil(c.measureText(a.name).width)+14;c.fillStyle=a===o?'#ffe6a7':'#13322bef';c.fillRect(a.x-w/2,a.y-98,w,15);c.fillStyle=a===o?'#38262b':'#fff6de';c.fillText(a.name,a.x,a.y-87)}
 const step=reduced?0:Math.round(Math.sin(t/86)*2)
 person(c,other.x,other.y,peer?.look||s().looks[1-side()],m||pose==='♪'?step:0,peer?.pose||pose)
 person(c,pos.x,pos.y,s().looks[side()],m||pose==='♪'?step:0,pose)
 const pet=read('pet10',null);c.font='15px system-ui';c.fillStyle='#fff8d7'
 if(pet&&!pet.sleep&&!pet.stay)c.fillText(pet.icon+(pet.hat||''),pos.x-20,pos.y+5+(m?step:0))
 c.fillText(pose,pos.x,pos.y-42);if(peer)c.fillText(peer.pose,other.x,other.y-43)
 if(!reduced)for(let i=0;i<35;i++){c.fillStyle=i%2?'#fff5a3':'#fffce3';c.globalAlpha=.48+.42*Math.sin(t/700+i);c.fillRect((93*i+t/140)%cv.width+X,(53*i+t/250)%cv.height+Y,2,2)}
 c.restore();const label=o?'Entrar · '+o.name:'Explorar';if(q('.near').textContent!==label)q('.near').textContent=label
 }
 cv.onclick=e=>{const o=places.find(a=>Math.abs(a.x-X-e.clientX/z)<53&&Math.abs(a.y-Y-e.clientY/z-43)<57);if(o)travel(o.i)}
 function reset(){keys.clear();joy=[0,0];stick.firstChild.style.transform=''}
 function move(e){const b=stick.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,m=Math.max(32,Math.hypot(x,y));joy=[x/m,y/m];stick.firstChild.style.transform='translate('+joy[0]*30+'px,'+joy[1]*30+'px)'}
 stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);move(e)};stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))move(e)};stick.onlostpointercapture=reset;addEventListener('blur',reset)
 const code=e=>({ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'})[e.key]||e.key.toLowerCase()
 dlg.onkeydown=e=>{e.stopPropagation();if(!q('.veil').hidden)return;const k=code(e);if(['w','a','s','d','shift'].includes(k)){e.preventDefault();keys.add(k)}else if(k==='e')q('.near').click();else if(k==='m')atlas()}
 dlg.onkeyup=e=>keys.delete(code(e));q('.near').onclick=()=>near()?travel(near().i):atlas()
 q('.run').onclick=e=>{running=!running;e.target.textContent=running?'Caminar':'Correr'}
 return {reset,pos,near,refresh(){last=0;ping()},start(night){sheet=island(night);size();last=0;frame=requestAnimationFrame(draw)},stop(){cancelAnimationFrame(frame);reset()},gesture(t){pose=t;until=performance.now()+(['☕','∞'].includes(t)?60000:4200);ping()}}
}
