const $ = s => document.querySelector(s)
const e = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const page = document.body.dataset.page
const names={index:'Home',people:'People',publications:'Publications',events:'Events',research:'Research',teaching:'Teaching',openings:'Openings'}
const url = id => id+'.html'
const nav=Object.entries(names).map(([id,label])=>`<a href="${url(id)}" ${page===id?'aria-current="page"':''}>${label}</a>`).join('')
const link=(href,label,cls="inline")=>href?`<a class="${cls}" href="${e(href)}">${e(label)}</a>`:''
const mail='mailto:'+lab.email
const pic=(src,alt)=>`<img src="${e(src)}" alt="${e(alt)}">`
const brand=`<a href="index.html" class="brand"><img src="assets/seal.png" alt="IISER Bhopal"><span>Learning and Decision<br>Sciences Lab</span></a>`
const header=`<a class="skip" href="#main">Skip to content</a><header>
<div class="utility wide"><form id="searchLab" role="search"><input id="siteSearch" type="search" autocomplete="off" aria-label="Search the lab website" placeholder="Search..." aria-controls="suggestions"><div id="suggestions" hidden></div></form>
<div class="resources"><a href="https://www.iiserb.ac.in/">IISER Bhopal</a><a href="https://dse.iiserb.ac.in/">DSE Department</a><a href="https://donate.iiserb.ac.in/">Support us</a><a href="#contact">Contact</a></div></div>
<div class="wide mast">${brand}<button aria-expanded="false" aria-controls="nav" aria-label="Menu" class="menu"><i></i><i></i></button><nav id="nav" aria-label="Main">${nav}</nav></div></header>`
const footer=`<footer id="contact"><div class="wrap footgrid"><div>${brand}</div>
<div><h3>Laboratory</h3>${link('index.html#about','About us')}${link('index.html#news','News')}${link('events.html','Events')}${link('people.html','People')}${link('research.html','Research')}${link('publications.html','Publications')}</div>
<div><h3>Students</h3>${link('teaching.html','Teaching')}${link('projects.html','Student projects')}${link('openings.html','Openings')}
<h3>Support us</h3>${link("https://donate.iiserb.ac.in/","Support IISER Bhopal")}</div>
<div><h3>Contact</h3><address>Learning and Decision Sciences Lab<br>Department of Data Science and Engineering<br>IISER Bhopal, Bhopal Bypass Road, Bhauri<br>Bhopal 462066, Madhya Pradesh, India</address>
<h3>Connect</h3><div class="connect"><a class="email" href="${mail}">${lab.email}</a><a class="linkedin" aria-label="Dr. Deulkar on LinkedIn" href="${lab.pi.links.LinkedIn}">in</a></div></div></div>
<div class="fine"><div class="wrap base"><span>© ${new Date().getFullYear()} Learning and Decision Sciences Lab</span><div>${link("https://www.iiserb.ac.in/","IISER Bhopal")}${link("https://dse.iiserb.ac.in/","Data Science and Engineering")}</div></div></div></footer>`
const home=()=>`<section class="hero">
<div class="flow"><video loop muted playsinline preload="metadata" poster="assets/lorenz.jpg" src="assets/lorenz.mp4" aria-hidden="true"></video></div>
<div class="wrap heroInner"><h1><strong>Learning</strong> and <br><strong>Decision Sciences</strong> <br>Lab</h1>
<p>We study how systems <strong>learn and make decisions</strong> under uncertainty, from renewable energy integration to electricity markets.</p>
<a class="btn light" href="#about">Learn more</a></div>
<div class="wrap ticker"><a href="#news" class="latest">Latest news</a>
${lab.events.map((v,i)=>({...v,i})).filter(v=>v.news).slice(0,2).map(v=>`<a class="story" href="events.html#event-${v.i}"><span>News</span>${e(v.news)}</a>`).join('')}</div>
<button id="motion" aria-label="Pause animation"><span></span></button></section>
<section class="wrap split about" id="about"><h2>About us</h2><div><p class="statement">At the <strong>Learning and Decision Sciences Lab</strong>, we study how to make reliable decisions with limited data.</p><p>${e(lab.overview)}</p><div class="actions">${link('people.html','Meet our team')}</div></div></section>
<section class="wrap split areas" id="research"><h2>Research</h2><div class="directions">${lab.research.map((r,i)=>link("research.html#topic-"+i,r.name,"topicLink")).join("")}</div></section>
<section class="news" id="news"><div class="wrap split"><h2>News</h2><div>${lab.events.map((item,i)=>item.news?`<article><div class="meta">${e(item.date)}</div><h3>${link('events.html#event-'+i,item.news,'headline')}</h3></article>`:'').join('')}${link('events.html','View all events')}</div></div></section>
<section class="wrap split"><h2>Join us</h2><div><p class="statement">Interested in working with us?</p><p>We welcome PhD applicants, thesis students and research interns interested in learning, optimization and control.</p>${link('openings.html','View openings','btn')}</div></section>`
const title=t=>`<div class="title"><h1>${e(t)}</h1></div>`
const people=()=>`${title('People')}<section class="pi"><div class="portrait">${pic(lab.pi.photo,lab.pi.name)}</div><div>
<div class="meta">Principal Investigator</div><h2>${e(lab.pi.name)}</h2><p class="position">${e(lab.pi.title)}, Data Science and Engineering<br>IISER Bhopal</p>
<h3>Research interests</h3><p>${e(lab.pi.interests)}</p><div class="actions">${Object.entries(lab.pi.links).map(([name,u])=>link(u,name)).join('')}${link(mail,'Email')}</div></div></section>
${Object.entries(lab.students).map(([type,students])=>`<section class="group"><h2>${e(type)}</h2><div class="cards">${students.map(st=>`<article><div class="avatar">${st.photo?pic(st.photo,st.name):'<span aria-hidden="true"></span>'}</div><h3>${st.url?link(st.url,st.name):e(st.name)}</h3><p>${e(st.topic)}</p></article>`).join('')}</div></section>`).join('')}`
const research=()=>`<section class="researchHero"><div class="wrap"><h1>Our <strong>research</strong></h1><p>How should a battery store energy when tomorrow’s wind and electricity demand are uncertain? Questions like this guide our work on learning, control and optimization.</p></div></section>
<section class="wrap focus"><h2>Research <strong>directions</strong></h2>
<div class="researchGrid"><div class="topics">${lab.research.map((r,i)=>`<article id="topic-${i}"><h3><button aria-controls="detail-${i}" aria-expanded="false">${e(r.name)}<i aria-hidden="true"></i></button></h3><div hidden id="detail-${i}"><p>${e(r.text)}</p></div></article>`).join('')}</div>
<figure><canvas width="1100" height="850" aria-hidden="true"></canvas><figcaption></figcaption></figure></div></section>`
const events=()=>`${title('Events')}<h2 class="sub">Past events</h2>${lab.events.map((ev,i)=>`<article class="line" id="event-${i}"><div><div class="meta">${e(ev.date)}</div>${e(ev.location)}</div><div><h2>${e(ev.name)}</h2><p>${e(ev.description)}</p>${link(ev.url,'Event details')}</div></article>`).join('')}`
const openings=()=>`${title('Join the Lab')}<section class="open"><p class="statement">We welcome students with strong interest in probability, optimization, machine learning, or control theory across:</p><ul>${lab.openings.map(s=>`<li>${e(s)}</li>`).join('')}</ul>
<h2>Contact</h2><p>For questions about research opportunities, contact Dr. Vivek Deulkar at ${link(mail,lab.email)}.</p></section>`
const tag=p=>p.placeholder?'<span class="tag">Placeholder</span>':''
const teaching=()=>`${title('Teaching')}<h2 class="sub">Current courses at IISER Bhopal</h2><div class="courses">${lab.courses.map(c=>`<article><div class="meta">${e(c.code)} · ${e(c.term)}</div><h3>${e(c.name)}</h3><p>${e(c.info)}</p>${tag(c)}${link(c.url,'View course')}</article>`).join('')}</div>
<section class="studentLink"><h2>Theses and semester projects</h2><p>See what students are currently working on in the lab.</p>${link('projects.html','View student projects','btn')}</section>`
const projects=()=>`${title('Current student projects')}${lab.projects.map(p=>`<article class="line"><div><h2>${e(p.name)}</h2>${tag(p)}</div><div><h3>${e(p.student)}</h3><p>${e(p.description)}</p>${link(p.url,'View project')}</div></article>`).join('')}${link('teaching.html','Back to teaching')}`
const years=[...new Set(lab.publications.map(p=>p.year))].sort().reverse()
const options=a=>a.map(item=>`<option>${e(item)}</option>`).join('')
const publications=()=>`${title('Publications')}<form id="filters" role="search"><label>Search publications<input type="search" id="query" placeholder="Search title, author or venue"></label><label>Type<select id="type"><option value="">All types</option>${options([...new Set(lab.publications.map(p=>p.type))])}</select></label><label>Year<select id="year"><option value="">All years</option>${options(years)}</select></label><button type="reset" class="btn">Reset</button></form><div id="results" aria-live="polite"></div>`
function filter(){
  const q=$('#query').value.trim().toLowerCase(), type=$('#type').value, year=$('#year').value
  const matches=lab.publications.filter(p=>(!type||type===p.type)&&(!year||year===p.year)&&[p.title,p.authors,p.venue].join(' ').toLowerCase().includes(q))
  $('#results').innerHTML=years.map(y=>{
    const rows=matches.filter(p=>p.year===y)
    return rows.length?`<section class="pub"><h2>${e(y)}</h2>${rows.map(p=>`<article><div class="meta">${e(p.type)}</div><div><h3>${e(p.title)}</h3><p>${e(p.authors)} · <em>${e(p.venue)}</em></p></div><div class="actions">${tag(p)}${link(p.url,'Paper')}${link(p.code,'Code')}</div></article>`).join('')}</section>`:''
  }).join('')||'<p>No publications match these filters.</p>'
}
const renderers={index:home,people,research,events,teaching,projects,openings,publications}
document.body.innerHTML=header+`<main id="main" class="${['index','research'].includes(page)?'':'wrap inner'}">${renderers[page]()}</main>`+footer
const menu=$('.menu')
function toggle(state){menu.setAttribute('aria-expanded',String(state));$('nav').classList.toggle('shown',state)}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('nav').classList.contains('shown')){toggle(false);menu.focus()}})
if(page==='publications'){
  $('#filters').oninput=filter
  $('#filters').onreset=()=>setTimeout(filter)
  $('#filters').onsubmit=ev=>{ev.preventDefault();filter()}
  filter()
}
if(page!=='research' && location.hash && document.getElementById(location.hash.slice(1)))document.getElementById(location.hash.slice(1)).scrollIntoView()

// Local search also works when the site is opened directly from a folder.
const searchInput=$('#siteSearch'), suggestions=$('#suggestions')
const entries=[
  ...Object.entries({...names,projects:'Student projects'}).map(([id,n])=>[n,url(id),'']),
  ['About us','index.html#about',lab.overview],['News','index.html#news',''],
  [lab.pi.name,'people.html',lab.pi.interests],['Contact','#contact',lab.email],
  ['Join the Lab','openings.html',lab.openings.join(' ')],
  ...lab.research.map((r,i)=>[r.name,'research.html#topic-'+i,r.text]),
  ...lab.events.map((r,i)=>[r.name,'events.html#event-'+i,r.description]),
  ...Object.values(lab.students).flat().map(r=>[r.name,'people.html',r.topic]),
  ...lab.publications.map(r=>[r.title,'publications.html',r.authors+' '+r.venue]),
  ...lab.courses.map(r=>[r.name,'teaching.html',r.code]),
  ...lab.projects.map(r=>[r.name,'projects.html',r.student])
]
function search(){
 const term=searchInput.value.trim().toLowerCase()
 suggestions.hidden=!term
 if(!term)return
 const found=entries.filter(row=>(row[0]+' '+row[2]).toLowerCase().includes(term))
 found.sort((a,b)=>Number(b[0].toLowerCase().includes(term))-Number(a[0].toLowerCase().includes(term)))
 suggestions.innerHTML=found.map(([label,href])=>link(href,label,'result')).join('')||'<p>No results found.</p>'
}
searchInput.oninput=search
searchInput.onfocus=()=>{toggle(false);search()}
$('#searchLab').onsubmit=ev=>{ev.preventDefault();if(searchInput.value.trim())suggestions.querySelector('a')?.click()}
document.addEventListener('click',ev=>{if(!ev.target.closest('#searchLab')||ev.target.closest('.result'))suggestions.hidden=true})
document.addEventListener('focusin',ev=>{if(!ev.target.closest('#searchLab'))suggestions.hidden=true})
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!suggestions.hidden){searchInput.focus();suggestions.hidden=true}})
