// The network and saved state retain the original island's coordinates.
export const project=(x,y)=>[650+x-y,94+(x+y)/2]
export const unproject=(u,v)=>[(u-650)/2+v-94,v-94-(u-650)/2]
export function landscape(places,night,season,scale=1){
 const a=document.createElement('canvas');a.width=Math.round(1580*scale);a.height=Math.round(926*scale)
 const c=a.getContext('2d'),grass=['#8ebf63','#c18946','#a2beb2','#8ec477'][season],ink='#252e38'
 c.scale(scale,scale);let seed=2817
 const r=n=>(seed=seed*16807%2147483647)%n
 function poly(f,...points){c.fillStyle=f;c.beginPath();points.forEach(([x,y,z=0],i)=>{const [u,v]=project(x,y);if(!i)c.moveTo(u,v-z);else c.lineTo(u,v-z)});c.closePath();c.fill()}
 const land=(x,y,w,h,f,z=0)=>poly(f,[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z])
 function box(x,y,w,h,z,b,l,f,t){
 poly(l,[x+w,y,b],[x+w,y+h,b],[x+w,y+h,z],[x+w,y,z])
 poly(f,[x,y+h,b],[x+w,y+h,b],[x+w,y+h,z],[x,y+h,z])
 land(x,y,w,h,t,z)}
 c.fillStyle=night?'#11334b':'#398e98';c.fillRect(0,0,1580,926)
 for(let i=0;i<5200;i++){c.fillStyle=i%3?'#95f6eb3b':'#122f4840';c.fillRect(r(1580),r(926),3+r(13),1+r(2))}
 for(const [margin,f,z] of [[0,'#abede3',-9],[8,'#956741',-6],[9,'#f5d898',0],[31,grass,0]])land(margin,margin,900-2*margin,630-2*margin,f,z)
 land(47,429,180,166,'#f6cd8e');land(458,420,174,172,'#d7ede0')
 for(let i=0;i<9200;i++){const [u,v]=project(38+r(825),39+r(545));c.fillStyle=i%2?'#fcf4ab60':'#35583935';c.fillRect(u,v,2+r(6),2)}
 for(const [w,f] of [[34,'#a88353'],[30,'#edc685'],[24,'#f6d99e']]){
 for(let i=0;i<3;i++)land(110,165+i*185-w/2,672,w,f)
 for(let i=0;i<4;i++)land(130+i*210-w/2,143,w,405,f)}
 for(let j=0;j<840;j++)land(112+r(663),154+r(22)+185*r(3),4,2,'#ca995c54')
 function pine(x,y,h){
 const [u,v]=project(x,y)
 land(x-7,y-9,30,16,'#26442f40')
 box(x-2,y-2,5,5,13,0,'#624437','#92623a','#543632')
 for(let k=0;k<3;k++){
 const w=h*(.39-k*.065),height=h*(.55+.22*k)
 c.fillStyle=['#165349','#713f2e','#2d5d58','#287253'][season];c.beginPath();c.moveTo(u-w,v-7-k*h*.18);c.lineTo(u,v-height-10);c.lineTo(u+w,v-7-k*h*.18);c.fill()
 c.fillStyle=['#38865b','#cd742e','#e8efdb','#5d9b52'][season];c.beginPath();c.moveTo(u-w,v-7-k*h*.18);c.lineTo(u,v-height-10);c.lineTo(u+2,v-7-k*h*.18);c.fill()
 }}
 const trees=[]
 for(let i=0;i<38;i++){trees.push([42+r(810),38+r(12)],[43+r(810),583+r(13)])}
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<4;k++)trees.push([215+j*210+r(42),98+i*185+r(93)])
 trees.sort((a,b)=>a[0]+a[1]-b[0]-b[1]).forEach(([x,y])=>pine(x,y,27+r(24)))
 const lights=[]
 for(const {x,y,i} of places){
 const color=['#b34a37','#5b4985','#297187','#aa6039','#437544','#b74d40','#25828e','#9c396f','#cf5946','#37486b','#277056','#92533e'][i]
 land(x-42,y-60,104,78,'#29402d44')
 box(x-43,y-62,86,62,4,0,'#705040','#80513b','#ba995b')
 box(x-40,y-60,80,60,45,4,i===7?'#372c58':'#be8148',i===7?'#613a66':'#ffe7ad','#875033')
 for(let j=0;j<4;j++)poly('#90402330',[x-40,y,7+8*j],[x+40,y,7+8*j],[x+40,y,9+8*j],[x-40,y,9+8*j])
 box(x-9,y,18,2,32,4,ink,ink,ink);box(x-7,y+2,14,1,30,4,ink,color,ink)
 box(x-12,y+2,24,6,4,0,'#674031','#ae7948','#deaa73')
 for(const k of [-27,26]){
 box(x+k-8,y,16,2,34,15,ink,ink,ink)
 for(const m of [-6,1])box(x+k+m,y+2,5,1,32,17,ink,'#ffdb75','#ffe2a3')
 box(x+40,y+k-36,2,13,32,15,ink,ink,ink);box(x+42,y+k-35,1,11,30,17,'#ffbe47',ink,ink)
 lights.push([...project(x+k,y),24])
 }
 const h=i===3||i===10?83:70
 poly(i===7?'#a84097':'#ffe1a0',[x-42,y,44],[x+42,y,44],[x,y,h])
 poly(color,[x-46,y+5,44],[x,y+5,h],[x,y-66,h],[x-46,y-66,44])
 poly(color,[x+46,y+5,44],[x,y+5,h],[x,y-66,h],[x+46,y-66,44])
 poly('#21113359',[x+46,y+5,44],[x,y+5,h],[x,y-66,h],[x+46,y-66,44])
 for(let j=0;j<8;j++)for(const k of [-1,1])poly('#fff2b923',[x+k*46,y+5-j*9,44],[x,y+5-j*9,h],[x,y+3-j*9,h],[x+k*46,y+3-j*9,44])
 box(x+18,y-51,10,9,h+6,47,'#703a31','#bd593b','#412e30')
 const [u,v]=project(x,y+3);c.fillStyle=ink;c.fillRect(u-10,v-55,20,18);c.fillStyle='#ffe7ac';c.textAlign='center';c.font='bold 12px system-ui';c.fillText(['♥','▶','+','▲','✿','☕','≈','VI','★','☾','✧','✂'][i],u,v-42)
 for(const k of [-55,55]){box(x+k,y,2,2,30,0,ink,ink,ink);box(x+k-2,y-2,6,6,36,29,'#ffae40','#ffe48d',ink);lights.push([...project(x+k,y),32])
 for(let j=0;j<12;j++){const [a,b]=project(x+k+r(20)-10,y+r(15)-6);c.fillStyle=['#ffcf52','#fff9da','#dd7a58'][r(3)];c.fillRect(a,b,3,3)}}
 }
 if(night){c.fillStyle='#10134078';c.fillRect(0,0,1580,926);for(const [x,y,z] of lights){const g=c.createRadialGradient(x,y-z,0,x,y-z,32);g.addColorStop(0,'#ffe487bb');g.addColorStop(1,'#ff9c2e00');c.fillStyle=g;c.fillRect(x-32,y-z-32,64,64)}}
 return a
}
