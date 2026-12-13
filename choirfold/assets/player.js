const player=document.querySelector('#player')
if(player){
 const links=[...document.querySelectorAll('.switch a')]
 let at=0,token=0
 const zh=document.documentElement.lang==='zh-Hans'
 const voices=document.querySelector('.voices')
 voices.hidden=false
 for(const button of voices.querySelectorAll('button')){
   button.addEventListener('click',()=>{
     const part=Number(button.dataset.part),voice=button.textContent
     voices.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
     const current=links.findIndex(a=>a.getAttribute('aria-current')==='true')
     links[1].href=new URL('cf-demo-'+part+'.mp3',links[0].href).href
     links[2].href=new URL('cf-demo-'+(part+4)+'.mp3',links[0].href).href
     links[1].textContent=zh?'突出'+voice:voice+' forward'
     links[2].textContent=zh?'去掉'+voice:'Without '+voice.toLowerCase()
     links[current===2?2:1].click()
   })
 }
 for(const link of links)link.addEventListener('click',e=>{
   if(e.metaKey||e.shiftKey||e.ctrlKey||e.altKey)return
   e.preventDefault()
   const n=++token
   if(player.readyState>=1)at=player.ended?0:player.currentTime
   if(player.src!==link.href){
     player.src=link.href
     if(at>0)player.currentTime=at
   }
   links.forEach(x=>x.setAttribute('aria-current',x===link?'true':'false'))
   player.setAttribute('aria-label',link.textContent)
   player.play().catch(()=>{if(token===n)player.focus()})
 })
 document.querySelectorAll('audio').forEach(el=>el.addEventListener('play',()=>{
   document.querySelectorAll('audio').forEach(other=>{if(other!==el)other.pause()})
 }))
}
