import * as model from './engine.mjs'
const $=q=>document.querySelector(q)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function download(data){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
  a.download='switchyard-xi.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
let chosen
function draw(mode){
 const routes=model.passes.filter(p=>model.classify(p,mode))
 chosen={mode,routes}
 document.querySelectorAll('main button').forEach(b=>b.className=mode===b.id?'primary':'')
 $('#num').textContent=routes.length+' / '+model.passes.length
 $('#desc').textContent={all:'A sample of completed passes across the pitch.',switch:'Passes covering at least 40% of the field width.',inside:'Passes crossing into the final third and landing between the center and the wing.'}[mode]
 $('#list').innerHTML=routes.slice(0,5).map(([x,y,X,Y])=>'<div class="split mono"><span>'+x+', '+y+' → '+X+', '+Y+'</span><b>+'+(X-x)+' forward</b></div>').join('')
 $('#pitch').innerHTML='<svg viewBox="0 0 700 440"><g stroke="#84bc94" stroke-width="2" fill="none"><rect x="2" y="2" width="696" height="436"/><path d="M350 2V438 M2 92H112V348H2 M698 92H588V348H698 M2 160H39V280H2 M698 160H661V280H698"/><circle cx="350" cy="220" r="62"/></g>'+(mode==='inside'?'<path d="M469 105h229v71H469Z M469 264h229v71H469Z" fill="#68ad7c"/>':'')+routes.map(([x,y,X,Y])=>'<path d="M'+x*7+' '+y*4.4+'L'+X*7+' '+Y*4.4+'" stroke="#e6ff7d" stroke-width="4"/><circle cx="'+X*7+'" cy="'+Y*4.4+'" r="8" fill="#fff" stroke="#123327" stroke-width="2"/>').join('')+'</svg>'
}
document.querySelectorAll('main button').forEach(b=>b.onclick=()=>draw(b.id))
$('#download').onclick=()=>download(chosen);draw('all')
