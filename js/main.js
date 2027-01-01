const $=s=>document.querySelector(s),page=document.body.dataset.page,q=new URLSearchParams(location.search).get('id');
const pic=(id,alt,cls='')=>`<span class="ph ${cls}"><img src="${U(id)}" alt="${alt}" loading="lazy"></span>`;
addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.parentNode.classList.add('failed')},true);
const nav=['Studio','Projects','Expertise','Journal'].map(n=>`<a href="index.html#${n.toLowerCase()}">${n}</a>`).join('');
const contact='<a href="index.html#contact">Contact ↗</a>',mark='<a class="mark" href="index.html">Atelier Noir</a>';
$('header').innerHTML=`${mark}<button aria-expanded="false" aria-controls="menu" aria-label="Menu"><b></b><b></b></button><nav id="menu">${nav}${contact}</nav>`;
$('footer').innerHTML=`<div class="wrap">${mark}<nav aria-label="Footer">${nav}${contact}</nav><p><a href="mailto:studio@ateliernoir.example">studio@ateliernoir.example</a><br>Los Angeles, California<br>Instagram (placeholder)</p><p>© 2026 Atelier Noir. A fictional studio.</p><a href="#main">Back to top ↑</a></div>`;
const btn=$('header button'),menu=on=>{document.body.classList.toggle('open',on);btn.setAttribute('aria-expanded',on);$('main').inert=$('footer').inert=on};
btn.onclick=()=>menu(!document.body.classList.contains('open'));
$('#menu').onclick=e=>{if(e.target.tagName==='A')menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
matchMedia('(min-width:761px)').onchange=()=>menu(false);
addEventListener('scroll',()=>document.body.classList.toggle('compact',scrollY>40),{passive:true});

if(page==='home'){
 document.querySelectorAll('[data-img]').forEach(f=>f.insertAdjacentHTML('afterbegin',pic(IMG[f.dataset.img],f.querySelector('figcaption')?.textContent||(f.dataset.img==='hero'?'Modern villa with a reflecting pool at twilight':'Minimal interior'))));
 $('#work').innerHTML=PROJECTS.map((p,i)=>`<a class="card c${i+1}" href="project.html?id=${p.id}">${pic(p.imgs[0],p.name)}<span class="cap"><small>0${i+1}</small><span><h3>${p.name}</h3>${p.place}</span><i>↗</i></span></a>`).join('');
 $('#services').innerHTML=SERVICES.map((s,i)=>`<li><small>0${i+1}</small><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('');
 $('#notes').innerHTML=NOTES.map(n=>`<article>${pic(n.img,n.title)}<p class="label">${n.cat}, ${n.date}</p><h3>${n.title}</h3><a class="link" href="article.html?id=${n.id}" aria-label="Read ${n.title}">Read article <i>↗</i></a></article>`).join('');
 const f=$('form'),st=$('#status');
 const check=el=>{const v=el.value.trim(),m=!v?'This field is required.':el.name==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'Enter an email like name@example.com.':el.name==='message'&&v.length<20?'Please write at least 20 characters.':'';
  let s=el.parentNode.querySelector('em');if(!s)el.parentNode.append(s=document.createElement('em'));s.textContent=m;el.setAttribute('aria-invalid',!!m);return !m};
 f.onsubmit=e=>{e.preventDefault();const bad=[...f.querySelectorAll('input,select,textarea')].filter(el=>!check(el));
  if(bad.length){st.textContent='Please correct the marked fields.';bad[0].focus()}else{st.textContent='Demo only: your details passed validation. Nothing has been sent.';f.reset()}};
 f.oninput=e=>{st.textContent='';if(e.target.getAttribute('aria-invalid')==='true')check(e.target)};
}
const missing=what=>`<section class="wrap sec"><h1>${what} not found.</h1><a class="link" href="index.html">Return home <i>↗</i></a></section>`;
if(page==='project'){
 const i=PROJECTS.findIndex(p=>p.id===q),p=PROJECTS[i];
 if(!p)$('main').innerHTML=missing('Project');else{
  const n=PROJECTS.length,a=PROJECTS[(i+n-1)%n],b=PROJECTS[(i+1)%n];document.title=`${p.name} — Atelier Noir`;
  $('main').innerHTML=`<div class="wrap title"><h1>${p.name}</h1></div>${pic(p.imgs[0],p.name,'full')}<div class="wrap"><dl><div><dt>Location</dt><dd>${p.place}</dd></div><div><dt>Completed</dt><dd>${p.year}</dd></div><div><dt>Category</dt><dd>${p.cat}</dd></div></dl>
  <p class="lead">${p.desc}</p><div class="gallery">${pic(p.imgs[1],p.name+' interior','g1')}<div class="g2"><h2>Concept</h2><p>${p.concept}</p></div>${pic(p.imgs[2],p.name+' detail','g3')}${pic(p.imgs[3],p.name+' view','g4')}</div>
  <h2>Materials</h2><ul class="list">${p.mats.map(m=>`<li>${m}</li>`).join('')}</ul><nav class="pn" aria-label="Projects"><a href="project.html?id=${a.id}"><small>Previous</small>${a.name}</a><a href="project.html?id=${b.id}"><small>Next</small>${b.name}</a></nav></div>`}
}
if(page==='article'){
 const n=NOTES.find(x=>x.id===q);
 if(!n)$('main').innerHTML=missing('Article');else{document.title=`${n.title} — Atelier Noir`;
  $('main').innerHTML=`<article class="story"><div class="wrap title"><p class="label">${n.cat}, ${n.date}</p><h1>${n.title}</h1></div>${pic(n.img,n.title,'full')}<div class="read">${n.body.map(b=>`<h2>${b[0]}</h2><p>${b[1]}</p>`).join('')}<a class="link" href="index.html#journal">All field notes <i>↗</i></a></div></article>`}
}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver'in window){
 const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('.ph,.head').forEach(el=>{el.classList.add('rv');o.observe(el)});
}
const heroImg=$('.cine img');if(heroImg){heroImg.loading='eager';heroImg.fetchPriority='high'}
if(location.hash)$(location.hash)?.scrollIntoView();
