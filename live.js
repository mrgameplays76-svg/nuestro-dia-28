export async function connect(pair,receive,status){
 const topic='realtime:day-'+await pair.channel()
 const url=new URL(pair.api);url.protocol='wss:';url.pathname='/realtime/v1/websocket';url.searchParams.set('apikey',pair.pub);url.searchParams.set('vsn','1.0.0')
 let socket,ref=0,retry,beat,joined=false,backoff=1500
 const seen=new Set()
 function post(event,payload,to=topic){if(socket?.readyState===1)socket.send(JSON.stringify({topic:to,event,payload,ref:String(++ref)}))}
 function start(){
 if(document.hidden||socket&&socket.readyState<2)return
 clearTimeout(retry)
 const ws=socket=new WebSocket(url)
 ws.onopen=()=>{
 if(ws!==socket)return
 post('phx_join',{config:{broadcast:{ack:false,self:false},presence:{enabled:false},postgres_changes:[],private:false}})
 beat=setInterval(()=>{if(!joined)ws.close();else post('heartbeat',{},'phoenix')},25000)
 }
 ws.onmessage=async e=>{
 if(ws!==socket||typeof e.data!=='string'||e.data.length>16000)return
 try{
 const msg=JSON.parse(e.data)
 if(msg.topic!==topic)return
 if(msg.event==='phx_reply'&&msg.payload.status==='ok'){joined=true;backoff=1500;status(true);return}
 if(['phx_error','phx_close','phx_reply'].includes(msg.event)){ws.close();return}
 if(msg.event!=='broadcast'||msg.payload.event!=='town')return
 const a=await pair.unseal(msg.payload.payload.data)
 if(!['j','c'].includes(a.role)||a.role===pair.role()||Math.abs(Date.now()-a.ts)>60000||seen.has(a.id))return
 seen.add(a.id);if(seen.size>400)seen.delete(seen.values().next().value)
 receive(a.value)
 }catch{}
 }
 ws.onerror=()=>ws.close()
 ws.onclose=()=>{if(ws!==socket)return;clearInterval(beat);joined=false;status(false);if(!document.hidden){retry=setTimeout(start,backoff);backoff=Math.min(60000,backoff*2)}}
 }
 document.addEventListener('visibilitychange',()=>document.hidden?socket?.close():start())
 window.addEventListener('online',start);start()
 return {async send(value){
 if(!joined||document.hidden)return
 try{const data=await pair.seal({id:crypto.randomUUID(),ts:Date.now(),role:pair.role(),value});post('broadcast',{type:'broadcast',event:'town',payload:{data}})}catch{}
 }}
}
