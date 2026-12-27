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
// Fictional example. No student records or network requests.
const family=one('#family')
const staff=one('#staff')
choose('#roles',i=>{
 family.hidden=i!==0
 staff.hidden=i!==1
})
const publish=one('#publish')
publish.onclick=()=>{
 const project=one('#shared')
 const share=project.hidden
 project.hidden=!share
 one('#empty').hidden=share
 one('#visibility').textContent=share?'Shared with family':'Staff only'
 publish.textContent=share?'Unshare':'Share'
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
// Validation counts by threshold from GlucoGuard-ML/validation.json (TP, FP, FN).
const counts = {"5":[1587,2630,91],"6":[1576,2347,102],"7":[1557,2075,121],"8":[1539,1872,139],"9":[1518,1684,160],"10":[1496,1518,182],"11":[1471,1357,207],"12":[1456,1227,222],"13":[1438,1125,240],"14":[1414,1003,264],"15":[1403,910,275],"16":[1391,820,287],"17":[1372,746,306],"18":[1363,678,315],"19":[1352,630,326],"20":[1329,559,349],"21":[1317,511,361],"22":[1305,460,373],"23":[1292,417,386],"24":[1284,376,394],"25":[1273,337,405],"26":[1267,311,411],"27":[1258,281,420],"28":[1246,262,432],"29":[1234,239,444],"30":[1222,218,456],"31":[1216,202,462],"32":[1209,178,469],"33":[1205,154,473],"34":[1198,143,480],"35":[1196,128,482],"36":[1189,113,489],"37":[1184,101,494],"38":[1178,91,500],"39":[1174,82,504],"40":[1172,77,506],"41":[1166,70,512],"42":[1162,62,516],"43":[1159,59,519],"44":[1154,56,524],"45":[1152,52,526],"46":[1148,45,530],"47":[1143,39,535],"48":[1139,33,539],"49":[1138,29,540],"50":[1133,26,545],"51":[1132,23,546],"52":[1130,22,548],"53":[1125,20,553],"54":[1122,19,556],"55":[1120,18,558],"56":[1119,16,559],"57":[1118,15,560],"58":[1115,13,563],"59":[1112,11,566],"60":[1112,11,566],"61":[1109,11,569],"62":[1108,11,570],"63":[1106,9,572],"64":[1104,9,574],"65":[1102,9,576],"66":[1099,7,579],"67":[1099,6,579],"68":[1096,6,582],"69":[1095,6,583],"70":[1090,6,588],"71":[1087,4,591],"72":[1085,3,593],"73":[1081,2,597],"74":[1079,2,599],"75":[1077,2,601],"76":[1072,2,606],"77":[1067,2,611],"78":[1061,1,617],"79":[1056,1,622],"80":[1053,0,625],"81":[1046,0,632],"82":[1038,0,640],"83":[1033,0,645],"84":[1029,0,649],"85":[1025,0,653],"86":[1019,0,659],"87":[1014,0,664],"88":[1008,0,670],"89":[1001,0,677],"90":[993,0,685],"91":[985,0,693],"92":[979,0,699],"93":[966,0,712],"94":[960,0,718],"95":[952,0,726]}
function showMetrics(){
 const value=one('#threshold').value
 const [tp,fp,fn]=counts[value]
 one('#cutoff').textContent=(value/100).toFixed(2)
 one('#precision').textContent=(100*tp/(tp+fp)).toFixed(1)+'%'
 one('#recall').textContent=(100*tp/(tp+fn)).toFixed(1)+'%'
}
one('#threshold').oninput=showMetrics
showMetrics()

// Small pointer attraction and one-time reveals, with no motion on reduced-motion devices.
const explore=one('.cta')
explore.addEventListener('pointermove',event=>{
 if(event.pointerType!=='mouse'||reduced.matches)return
 const box=explore.getBoundingClientRect()
 explore.style.translate=[(event.clientX-box.left-box.width/2)*.09+'px',(event.clientY-box.top-box.height/2)*.14+'px'].join(' ')
})
explore.addEventListener('pointerleave',()=>explore.style.translate='')
