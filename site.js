const one=s=>document.querySelector(s)
const printArea=one('#print')
let plate=0
function draw(angle=0){
 let lines=''
 for(let i=0;i<104;i++){
  const t=i/104*Math.PI*2, a=t+angle, w=plate+2
  const x=112*Math.cos(t),y=95*Math.sin(t),r=48+35*Math.sin(w*t+.8)
  lines+='<ellipse cx="'+x+'" cy="'+y+'" rx="108" ry="'+r+'" transform="rotate('+(a*180/Math.PI+32*Math.cos(w*t))+' '+x+' '+y+')" />'
 }
 printArea.innerHTML='<g stroke="#f3490c" stroke-width="1.35" fill="none" transform="rotate(-21)">'+lines+'</g>'
}
draw()
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let frame
printArea.onpointermove=e=>{
 if(reduced.matches||e.pointerType==='touch')return
 const box=printArea.getBoundingClientRect()
 cancelAnimationFrame(frame)
 frame=requestAnimationFrame(()=>draw((e.clientX-box.left)/box.width-.5))
}
one('#shape').onclick=()=>{
 plate=(plate+1)%3
 one('#plate').textContent='Study 0'+(plate+1)+' / 03'
 draw()
}
function choose(group,apply){
 const buttons=[...document.querySelectorAll(group+' button')]
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
  apply(i,b)
 })
}
choose('#filter',(i,b)=>{
 for(const el of document.querySelectorAll('article'))el.hidden=!!i&&el.dataset.kind!==b.textContent.toLowerCase()
})
choose('#rates',i=>{
 const values=[[50.1,49.6,'98.4'],[150,109.5,'3,519.0'],[299.9,107.1,'17,036.1']][i]
 document.querySelectorAll('.bar').forEach((el,j)=>{
  el.style.width=values[j]/3+'%'
  el.previousElementSibling.querySelector('b').textContent=values[j].toFixed(1)
 })
 one('#wait').textContent='p95 queue wait · '+values[2]+' ms'
})
function reveal(){
 if(!location.hash)return
 const target=document.getElementById(location.hash.slice(1))
 if(!target||target.tagName!=='ARTICLE')return
 if(target.hidden)one('#filter button').click()
 const details=target.querySelector('details')
 if(details)details.open=true
 target.scrollIntoView()
}
addEventListener('hashchange',reveal)
reveal()
one('#threshold').oninput=e=>{
 const value=e.target.value/100
 one('#cutoff').textContent=value.toFixed(2)
 one('#decision').textContent=value<=.62?'Class 1':'Class 0'
}

// Small pointer attraction and one-time reveals, with no motion on reduced-motion devices.
const explore=one('.cta')
explore.addEventListener('pointermove',event=>{
 if(event.pointerType!=='mouse'||reduced.matches)return
 const box=explore.getBoundingClientRect()
 explore.style.translate=[(event.clientX-box.left-box.width/2)*.09+'px',(event.clientY-box.top-box.height/2)*.14+'px'].join(' ')
})
explore.addEventListener('pointerleave',()=>explore.style.translate='')
if('IntersectionObserver' in window){
 const observe=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   observe.unobserve(target)
   if(!reduced.matches&&target.animate)target.animate(
    [{opacity:.55,transform:'translateY(14px)'},{opacity:1,transform:'none'}],
    {duration:380,easing:'cubic-bezier(.2,.7,.2,1)'})
  }
 })
 document.querySelectorAll('article').forEach(el=>observe.observe(el))
}
