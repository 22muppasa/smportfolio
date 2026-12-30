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
const projects=[...document.querySelectorAll('article')]
const filters=[...document.querySelectorAll('#filter button')]
const more=one('#more')
filters[3].textContent='All '+projects.length
more.textContent='Show all '+projects.length+' projects ↓'
// Restore a shared URL without writing a second history entry.
const filterIds=['projects','engineering','design','all-projects']
function filterProjects(index) {
 filters.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)))
 projects.forEach(project=>{
  const matches=project.dataset.kind.split(' ').includes(filters[index].textContent.toLowerCase())
  project.hidden=index===0 ? !project.hasAttribute('data-featured') : index!==3 && !matches
 })
 more.hidden=index!==0 || !projects.some(project=>project.hidden)
}
filters.forEach((button,index)=>{
 button.onclick=()=>{
  filterProjects(index)
  const hash='#'+filterIds[index]
  if(location.hash!==hash)history.pushState(null,'',hash)
 }
})
more.onclick=()=>{
 const first=projects.find(project=>project.hidden)
 filters[3].click()
 if(first){
  first.tabIndex=-1
  first.focus({preventScroll:true})
  first.scrollIntoView({block:'start'})
 }
}
// Recorded checkpoints in queueforge/evidence/workflow-history.json.
const steps=[one('#event').textContent,
 'Both jobs finished. The README had 2,042 words and the security policy had 416. The report is waiting for approval.',
 'The operator approved these inputs at revision 2. QueueForge queued one report job.',
 'The report counted 2,458 words across both documents. All three jobs finished in one attempt each.']
let checkpoint=0
function playback(){
 document.querySelectorAll('#trace li').forEach((el,i)=>el.setAttribute('aria-current',i===checkpoint?'step':'false'))
 one('#event').textContent=steps[checkpoint]
 one('#next').textContent=checkpoint===3?'Replay from start ↻':'Next checkpoint →'
}
one('#next').onclick=()=>{checkpoint=(checkpoint+1)%steps.length;playback()}
playback()
choose('#rates',i=>{
 const values=[[50.1,49.6,'98.4'],[150,109.5,'3,519.0'],[299.9,107.1,'17,036.1']][i]
 document.querySelectorAll('.bar').forEach((el,j)=>{
  el.style.width=values[j]/3+'%'
  el.previousElementSibling.querySelector('b').textContent=values[j].toFixed(1)
 })
 one('#wait').textContent='p95 queue wait · '+values[2]+' ms'
})
function reveal(){
 const fragment=location.hash.slice(1)
 const index=filterIds.indexOf(fragment)
 const target=document.getElementById(fragment)
 if(index!==-1){
  filterProjects(index)
  one('#projects').scrollIntoView()
  return
 }
 if(!target || target.tagName!=='ARTICLE'){
  if(!fragment)filterProjects(0)
  return
 }
 filterProjects(target.hasAttribute('data-featured') ? 0 : 3)
 const details=target.querySelector('details')
 if(details)details.open=true
 target.scrollIntoView()
}
filterProjects(0)
addEventListener('hashchange',reveal)
// Browsers do not fire hashchange when following the same fragment again.
document.addEventListener('click',event=>{
 if(event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
 const link=event.target.closest('a[href^="#"]')
 if(link && link.hash===location.hash){
  event.preventDefault()
  if(filterIds.includes(link.hash.slice(1)) || link.hash && document.getElementById(link.hash.slice(1))?.tagName==='ARTICLE') reveal()
  else document.getElementById(link.hash.slice(1))?.scrollIntoView()
 }
})
reveal()
// Small pointer attraction and one-time reveals, with no motion on reduced-motion devices.
const explore=one('.cta')
explore.addEventListener('pointermove',event=>{
 if(event.pointerType!=='mouse'||reduced.matches)return
 const box=explore.getBoundingClientRect()
 explore.style.translate=[(event.clientX-box.left-box.width/2)*.09+'px',(event.clientY-box.top-box.height/2)*.14+'px'].join(' ')
})
explore.addEventListener('pointerleave',()=>explore.style.translate='')
