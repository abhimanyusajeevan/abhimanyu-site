{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,preview=document.documentElement.dataset.preview==='1';
const root=document.documentElement,top_=$('.top');

// pages inside the single preview document
function show(){
  if(!preview)return;
  const id=(location.hash||'#home').slice(1),pages=$$('[data-page]'),t=pages.find(p=>p.dataset.page===id);
  if(!t)return;
  pages.forEach(p=>p.hidden=p!==t);
  document.body.className=t.dataset.page==='home'?'':'plain';
  $$('.nav a').forEach(a=>a.getAttribute('href')==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  scrollTo({top:0,behavior:'instant'});
}
addEventListener('hashchange',show);show();

// header and menu
const bar=()=>top_.classList.toggle('solid',scrollY>innerHeight*.72);addEventListener('scroll',bar,{passive:true});bar();
const burger=$('.burger');
const menu=o=>{root.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.textContent=o?'Close':'Menu'};
burger.addEventListener('click',()=>menu(!root.classList.contains('open')));
$$('.nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));

// days to the next rally
$$('[data-start]').forEach(el=>{
  const day=s=>{const[y,m,d]=s.split('-');return new Date(y,m-1,d)},n=new Date(),now=new Date(n.getFullYear(),n.getMonth(),n.getDate());
  const left=Math.round((day(el.dataset.start)-now)/864e5),over=now>day(el.dataset.end);
  $('.n',el).textContent=over?'Done':left>0?left:'Now';
  $('.u',el).textContent=over?'Result coming soon':left>1?'days to go':left===1?'day to go':'Rally weekend';
});

// covers load as they come near, so nothing below the fold slows the first screen
const near=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:i})=>{if(i){v.poster=v.dataset.poster;near.unobserve(v)}}),{rootMargin:'500px'});
$$('main video[data-poster]').forEach(v=>near.observe(v));

// loops play only while they are on screen
const seen=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:i})=>{i&&!calm?v.play().catch(()=>{}):v.pause()}),{threshold:.35});
$$('video[data-loop]').forEach(v=>{if(calm)v.controls=true;seen.observe(v)});
// reels: tap to play with sound, tap again to pause, one at a time
const reels=$$('.reel .play').map(b=>({b,v:$('video',b.parentNode)}));
const off=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)e.target.pause()}),{threshold:.2});
reels.forEach(({b,v})=>{const name=b.getAttribute('aria-label').slice(5);v.controls=false;b.hidden=false;off.observe(v);
  const set=on=>{b.classList.toggle('on',on);b.setAttribute('aria-label',(on?'Pause ':'Play ')+name)};
  b.addEventListener('click',()=>{if(!v.paused)return v.pause();reels.forEach(o=>o.v!==v&&o.v.pause());v.muted=false;v.play().catch(()=>{v.controls=true;b.hidden=true})});
  v.addEventListener('play',()=>set(true));v.addEventListener('pause',()=>set(false));v.addEventListener('ended',()=>{set(false);v.load()})});

// swipe rows: arrows for anyone with a mouse
$$('.swipe').forEach(w=>{const s=$('.strip',w),n=document.createElement('div');n.className='arrows';
  for(const[t,l]of[[-1,'Back'],[1,'Next']]){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',l);b.textContent=t<0?'←':'→';b.addEventListener('click',()=>s.scrollBy({left:t*(s.firstElementChild.offsetWidth+20),behavior:calm?'auto':'smooth'}));n.append(b)}
  w.append(n)});

// pace notes
const WHY={
  into:'“Into” means the next corner starts where this one ends. There is no straight to rest on.',
  short:'“Short” means the corner is just as tight, but there is very little of it. You turn in and it is over.',
  num:'The number is how tight the corner is. The lower the number, the tighter it gets.',
  dist:'Fifty metres until the next call. It is a distance, never a speed.',
  bump:'Something on the road that will unsettle the car. Better to know before it does.',
  crest:'A crest is the top of a hill you can’t see over. The corner is up there, so he turns for what he hears, not what he sees.',
  jump:'A jump is where the car goes light and leaves the road.',
  dip:'The dip is the hole waiting right after it. None of these four words is “brake”.',
  side:'Which way the road goes. The co-driver says it before the driver can see it.'};
const LINES=[[['Into','into'],['short','short'],['5','num'],['right.','side'],['50.','dist'],['Bump.','bump'],['Into','into'],['short','short'],['6','num'],['right.','side']],
  [['6','num'],['right','side'],['into','into'],['4','num'],['left,','side'],['on crest.','crest']],
  [['Fast'],['jump','jump'],['into','into'],['dip.','dip']]];
$$('.book').forEach(b=>{
  const say=$('.say',b),mean=$('.mean',b),picks=$$('.pick button',b);
  const line=i=>{picks.forEach((p,j)=>p.setAttribute('aria-pressed',i===j));
    say.replaceChildren(...LINES[i].map(([w,k])=>{const e=document.createElement(k?'button':'span');e.textContent=w;
      if(k){e.type='button';e.setAttribute('aria-pressed',false);e.onclick=()=>{$$('button',say).forEach(x=>x.setAttribute('aria-pressed',x===e));mean.textContent=WHY[k]}}return e}));
    $$('button',say)[i===1?5:0].click()};
  picks.forEach((p,i)=>p.addEventListener('click',()=>line(i)));line(0);
});

// your logo on the car: stays in the visitor's browser, nothing is uploaded
$$('.tool').forEach(t=>{
  const name=$('[data-name]',t),file=$('[data-file]',t),decs=$$('.dec',t),shots=$$('.shot',t),spot=$('[data-spot]',t);let url='';
  const draw=()=>decs.forEach(d=>{const e=document.createElement(url?'img':'b');
    if(url){e.src=url;e.alt='Your logo on the car'}else{const w=name.value.trim()||'Your brand';e.textContent=w;e.style.setProperty('--fit',Math.min(40,128/Math.max(4,w.length))+'cqw')}
    d.replaceChildren(e)});
  name.addEventListener('input',()=>{if(url){URL.revokeObjectURL(url);url='';file.value=''}draw()});
  file.addEventListener('change',()=>{const f=file.files[0];if(!f||!f.type.startsWith('image/'))return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);draw()});
  spot.addEventListener('change',()=>shots.forEach(s=>s.hidden=!s.classList.contains(spot.value)));
  draw();
});

// the 3D car: fetched only when it comes near, with a still picture in its place until it is ready
$$('[data-show]').forEach(sec=>{
  const get=f=>new Promise((ok,no)=>{const e=document.createElement('script');e.src='assets/js/'+f;e.onload=ok;e.onerror=no;document.head.append(e)}),fail=()=>sec.classList.remove('live','near');
  const o=new IntersectionObserver(async es=>{if(!es.some(e=>e.isIntersecting))return;o.disconnect();
    try{await Promise.all([get('car-data.js'),get('car-show.js')]);await window.CarShow(sec,calm,fail)}catch{$('canvas',sec)?.remove();fail()}},{rootMargin:'900px'});
  o.observe(sec)});

// enquiry form
$$('form[data-enquiry]').forEach(f=>f.addEventListener('submit',async e=>{
  e.preventDefault();const out=$('.msg',f),b=$('button',f),d=new FormData(f),v=k=>(d.get(k)||'').toString().trim(),mail='abhimanyusajeevan@gmail.com';
  if(!v('name')||!v('company')||!v('message')||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))){out.textContent='Please add your name, company, a working email and a short message.';return}
  if(preview){out.textContent='This is a preview, so nothing was sent. On the live site this goes straight to '+mail+'.';return}
  d.append('_subject','Rally partnership enquiry: '+v('company'));d.append('_replyto',v('email'));b.disabled=true;
  try{const r=await fetch(f.action,{method:'POST',body:d,headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();out.textContent='Thank you. Your message is with Abhimanyu, who replies within two business days.'}
  catch{out.textContent='That did not go through. Please email '+mail+' instead.'}
  b.disabled=false}));
}
