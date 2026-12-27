// Original scientific illustrations, not measured data.
const graph=$('figure canvas'), g=graph.getContext('2d'), figure=$('figure')
const small=matchMedia('(max-width:720px)')
const labels=['A neural network maps observations to actions.','Damped trajectories converge to a stable equilibrium.','A search path crosses a nonconvex objective surface.','Possible futures diverge from a shared observation.','Repeated loading accumulates wear over time.']
function paint(id){
 const c=['#19c6fa','#75ebdc','#f15e51','#ffba5a','#9885ff']
 const pi=Math.PI
 let seed=481
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 function line(pts,color,width=1){
 g.beginPath();pts.forEach(([x,y])=>g.lineTo(x,y));g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 function dot(x,y,r,color){
 g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()
 }
 const curve=(count,f)=>Array.from({length:count+1},(_,i)=>f(i/count,i))
 g.fillStyle='#050b15';g.fillRect(0,0,1100,850)
 for(let x=10;x<1100;x+=27)for(let y=8;y<850;y+=27)dot(x,y,1.3,'#afdbff26')
 if(id===0){
 const layers=[4,7,9,7,3].map((n,i)=>Array.from({length:n},(_,j)=>[118+i*216,425+(j-(n-1)/2)*83]))
 layers.forEach((layer,i)=>layer.forEach(p=>{if(i)layers[i-1].forEach(q=>line([p,q],c[i-1]+'73',random()*2+.5))}))
 const active=layers.map((l,i)=>l[[1,1,5,3,1][i]])
 line(active,'#ffd775',5)
 layers.forEach((layer,i)=>layer.forEach(p=>{const b=active.includes(p)?'#ffcc55':c[[0,0,1,4,2][i]]
 dot(...p,27,b+'22');dot(...p,17,b);dot(...p,12,'#081522');dot(...p,6,b)}))
 }else if(id===1){
 for(let j=0;j<34;j++){
 let p=curve(450,t=>{const a=15*t+j*pi/17,r=590*Math.exp(-4.9*t);return [550+r*Math.cos(a),425+.72*r*Math.sin(a)]})
 line(p,c[j%5]+(j%5?'85':'ee'),j%5?1.7:3)
 dot(...p[30+j*3],6,c[j%5])
 }dot(550,425,9,'white')
 }else if(id===2){
 const surface=(x,y)=>[550+255*(x-y),435+144*(x+y)-105*Math.sin(x*4)*Math.cos(y*4)+43*Math.sin(5*(x+y))]
 for(let k=0;k<=50;k++){let q=k/25-1;line(curve(125,x=>surface(2*x-1,q)),'#1fbfffa6',1.9);line(curve(125,y=>surface(q,2*y-1)),'#69ffea90',1.5)}
 const path=curve(9,t=>surface(-.84+t*1.28,.55*Math.cos(t*9)*(1-t)))
 line(path,'#ff9e4b',5);path.forEach(p=>dot(...p,8,'#ffcf7b'))
 }else if(id===3){
 for(let j=0;j<96;j++){let y=425;const p=curve(160,(t,i)=>{y+=i?(random()-.5)*34:0;return [85+930*t,y]});line(p,c[j%5]+(j%16?'55':'f5'),j%16?1.6:4);dot(...p[160],5,c[j%5])}dot(85,425,12,'white')
 }else{
 const vals=curve(24,t=>.4+random()*.6)
 let wear=0
 const load=curve(960,(t,i)=>{const v=vals[Math.floor(i/40)]*Math.sin(t*48*pi);return [80+940*t,255+v*160]})
 line(load,c[0],3.5)
 const trend=curve(24,(t,i)=>{if(i)wear+=vals[i]**2;return [80+940*t,704-wear*18]})
 line(trend,c[3],4);trend.forEach(p=>dot(...p,6,c[3]))
 }
 $('figcaption').textContent=labels[id]
}
let active=0
function selectTopic(i){
 active=i
 document.querySelectorAll('.topics button').forEach((b,j)=>{
 b.setAttribute('aria-expanded',i===j)
 $('#detail-'+j).hidden=i!==j
 })
 if(small.matches)$('#detail-'+i).append(figure)
 else $('.researchGrid').append(figure)
 paint(i)
}
function fromHash(){
 let idx=lab.research.findIndex((r,i)=>location.hash==='#topic-'+i)
 selectTopic(Math.max(0,idx))
 if(idx>=0)$('#topic-'+idx).scrollIntoView({block:'start'})
}
document.querySelectorAll('.topics button').forEach((b,i)=>b.onclick=()=>{
 if(active===i && b.getAttribute('aria-expanded')==='true'){
   b.setAttribute('aria-expanded','false');$('#detail-'+i).hidden=true
   history.replaceState(null,'',location.pathname)
 }else{
   selectTopic(i)
   history.replaceState(null,'','#topic-'+i)
   if(small.matches)$('#topic-'+i).scrollIntoView({block:'start'})
 }
})
small.onchange=()=>selectTopic(active)
window.addEventListener('hashchange',fromHash)
fromHash()
