/* UC Media mock, version 2. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const store={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};

/* smooth scroll */
let lenis=null;if(window.Lenis&&!calm){lenis=new Lenis({lerp:.1});const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}

/* phone menu */
const nav=$('.nav'),brg=$('.brg');const menu=o=>{nav.classList.toggle('open',o);brg.setAttribute('aria-expanded',o);brg.setAttribute('aria-label',o?'Close menu':'Open menu');lenis&&(o?lenis.stop():lenis.start())};
brg.addEventListener('click',()=>menu(!nav.classList.contains('open')));addEventListener('keydown',e=>{if(e.key=='Escape'&&nav.classList.contains('open')){menu(false);brg.focus()}});
addEventListener('resize',()=>{if(innerWidth>=810&&nav.classList.contains('open'))menu(false)});
/* desktop header slides away on the way down, returns on the way up */
let ly=scrollY;addEventListener('scroll',()=>{const y=Math.max(0,scrollY),d=y-ly;if(Math.abs(d)<4&&y>8)return;ly=y;nav.classList.toggle('away',d>0&&y>8&&!nav.classList.contains('open'))},{passive:true});
nav.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))nav.classList.remove('away')});

/* same-page links glide */
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target||e.metaKey||e.ctrlKey)return;const u=new URL(a.href,location.href);if(u.pathname!=location.pathname||u.protocol!=location.protocol||!u.hash)return;const t=document.getElementById(u.hash.slice(1));if(!t)return;e.preventDefault();if(nav.classList.contains('open'))menu(false);const off=innerWidth<810?-52:-20;lenis?lenis.scrollTo(t,{offset:off}):t.scrollIntoView();history.replaceState(null,'',u.hash)});

/* moving strips: 40 to 50px a second */
const fit=()=>$$('.tk').forEach(t=>{const u=t.children[0];if(!u.dataset.h)u.dataset.h=u.innerHTML;while(t.children.length>1)t.lastChild.remove();u.innerHTML=u.dataset.h;if(getComputedStyle(u).animationName=='none')return;
 let g=0;while(u.offsetWidth<t.offsetWidth&&g++<12)u.insertAdjacentHTML('beforeend',u.dataset.h);u.style.setProperty('--t',u.offsetWidth/(+t.dataset.v||40)+'s');const c=u.cloneNode(true);c.setAttribute('aria-hidden','true');$$('a,button',c).forEach(x=>x.tabIndex=-1);c.style.setProperty('--t',u.style.getPropertyValue('--t'));t.append(c)});
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!=rw){rw=innerWidth;fit();lay()}});

/* scroll linked: pictures settle, cards slide, stack and shrink, line fills */
const zs=$$('.zm'),pin=$('.vl.pin'),sk=$$('.sk'),ji=$$('.ji'),jl=$$('.jr>.l a');let vis=new Set();
const zo=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target)),{rootMargin:'80px'});zs.forEach(z=>zo.observe(z));
let tops=[];const lay=()=>{tops=sk.map(s=>parseFloat(getComputedStyle(s).top)||0);draw()};
function draw(){const vh=innerHeight,wd=innerWidth>=1200;const zr=[...vis].map(z=>[z,z.getBoundingClientRect()]),pr=pin&&wd?pin.getBoundingClientRect():null,sr=sk.map(s=>s.getBoundingClientRect()),jr=ji.map(j=>j.getBoundingClientRect());
 if(!calm)zr.forEach(([z,r])=>z.style.setProperty('--z',(1.15-.15*clamp((vh-r.top)/(vh*.85))).toFixed(4)));
 if(pin){const c=$$('.vc',pin);if(pr&&!calm){const p=clamp((-pr.top)/(pr.height-vh));c[1]&&(c[1].style.transform=`translateX(${-91*clamp(p/.45)}px)`);c[2]&&(c[2].style.transform=`translateX(${-182*clamp((p-.4)/.5)}px)`)}else c.forEach(x=>x.style.transform='')}
 if(!calm)sr.forEach((r,i)=>{if(i==sr.length-1)return;const n=sr[i+1],k=clamp((n.top-tops[i+1])/(r.height+60));sk[i].firstElementChild.style.setProperty('--k',(1-.5*clamp((1-k)*1.25-.05)).toFixed(4))});
 let on=0;jr.forEach((r,i)=>{ji[i].style.setProperty('--p',clamp((vh*.55-r.top)/r.height).toFixed(3));if(r.top<vh*.5)on=i});jl.forEach((a,i)=>a.classList.toggle('on',i==on))}
let q=0;const ask=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;draw()})};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);

/* changing word in the first screen */
$$('.rw').forEach(r=>{const w=$$('b',r);let i=0;if(calm)return;setInterval(()=>{if(document.hidden)return;const o=w[i];i=(i+1)%w.length;o.className='off';w[i].style.transition='none';w[i].className='';w[i].offsetWidth;w[i].style.transition='';w[i].className='on'},2400)});

/* dot that follows the mouse */
if(fine&&!calm){const c=document.createElement('div');c.className='cur';document.body.append(c);let x=0,y=0,cx=0,cy=0,run=0;const f=()=>{cx+=(x-cx)*.28;cy+=(y-cy)*.28;c.style.transform=`translate(${cx}px,${cy}px)`;run=Math.abs(x-cx)+Math.abs(y-cy)>.2?requestAnimationFrame(f):0};addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;if(c.style.opacity!=1){cx=x;cy=y;c.style.opacity=1}if(!run)run=requestAnimationFrame(f)});document.documentElement.addEventListener('mouseleave',()=>c.style.opacity=0)}
/* team: a label follows the mouse over each picture */
if(fine)$$('.tc .zm').forEach(z=>{const t=$('.fw',z);z.addEventListener('mousemove',e=>{const r=z.getBoundingClientRect();t.style.transform=`translate(${clamp(e.clientX-r.left+10,0,r.width-t.offsetWidth-26)}px,${clamp(e.clientY-r.top-62,8,r.height-50)}px)`})});
/* stickers can be picked up, then spring back */
$$('.stk').forEach(s=>{let a=null,x=0,y=0;s.addEventListener('pointerdown',e=>{a=[e.clientX-x,e.clientY-y];s.setPointerCapture(e.pointerId);s.style.animation='none'});s.addEventListener('pointermove',e=>{if(!a)return;x=e.clientX-a[0];y=e.clientY-a[1];s.style.translate=`${x}px ${y}px`});const up=()=>{if(!a)return;a=null;x=y=0;s.style.transition='translate .7s var(--sp)';s.style.translate='0px 0px';setTimeout(()=>s.style.transition='',700)};s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up)});

/* questions open one by one, the others stay */
$$('.fi button').forEach(b=>b.addEventListener('click',()=>{const o=b.closest('.fi').classList.toggle('on');b.setAttribute('aria-expanded',o)}));
/* filter */
$$('.flt').forEach(f=>f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',f).forEach(x=>x.setAttribute('aria-pressed',x==b));const k=b.dataset.k,cs=$$('.pj>*');cs.forEach(c=>c.classList.add('out'));setTimeout(()=>{cs.forEach(c=>{c.classList.toggle('gone',k!='all'&&c.dataset.k!=k);if(c.dataset.t)c.classList.toggle('tall',k=='all')});requestAnimationFrame(()=>{cs.forEach(c=>c.classList.remove('out'));lenis&&lenis.resize();draw()})},260)}));
/* forms are samples */
const note=$('.note'),base=note.textContent;const say=t=>{note.textContent=t||base;note.classList.add('on');clearTimeout(note._t);note._t=setTimeout(()=>note.classList.remove('on'),4200)};
$$('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();say()}));$$('[data-soon]').forEach(b=>b.addEventListener('click',()=>say(b.dataset.soon)));
/* WhatsApp button steps aside over forms and the last line */
const wa=$('.wa'),seen=new Map(),wo=new IntersectionObserver(es=>{es.forEach(e=>seen.set(e.target,e.isIntersecting));wa.classList.toggle('away',[...seen.values()].some(Boolean))});$$('.fm,.fe').forEach(e=>wo.observe(e));
/* video plays only on screen */
$$('video').forEach(v=>{v.muted=true;if(calm)return;new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?v.play().catch(()=>{}):v.pause())).observe(v)});

/* loading intro, home only, once per visit */
const pre=$('.pre');if(pre){if(calm||store.get('seen2'))pre.remove();else{store.set('seen2',1);lenis&&lenis.stop();const w=$$('.wd b',pre),bar=$('.bl i',pre),t0=performance.now(),T=1900;bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(.62)',offset:.45},{transform:'scaleX(1)'}],{duration:T,easing:'ease-in-out',fill:'forwards'});requestAnimationFrame(()=>w[0].classList.add('on'));setTimeout(()=>{w[0].className='off';w[1].classList.add('on')},800);setTimeout(()=>{pre.classList.add('up');lenis&&lenis.start();setTimeout(()=>pre.remove(),900)},T+150)}}
/* phones: rows to swipe that also move on by themselves, and cards that stack while you scroll */
const phn=matchMedia('(max-width:809.98px)');
const rail=(sel,mid)=>$$(sel).forEach(r=>{let hold=0,on=false,dir=1;const kids=()=>[...r.children].filter(c=>c.offsetWidth);
 const at=c=>c.getBoundingClientRect().left-r.getBoundingClientRect().left+r.scrollLeft-(mid?(r.clientWidth-c.offsetWidth)/2:parseFloat(getComputedStyle(r).paddingLeft));
 if(mid){const set=()=>{const k=kids();phn.matches&&r.scrollTo({left:at(k[k.length>>1]),behavior:'instant'})};set();phn.addEventListener('change',set);return}
 if(calm)return;['touchstart','touchmove','touchend','pointerdown','wheel','focusin'].forEach(n=>r.addEventListener(n,()=>hold=performance.now()+8000,{passive:true}));
 new IntersectionObserver(es=>on=es[es.length-1].isIntersecting,{threshold:.55}).observe(r);
 setInterval(()=>{if(!on||!phn.matches||document.hidden||performance.now()<hold)return;const k=kids(),max=r.scrollWidth-r.clientWidth;if(max<8)return;if(r.scrollLeft>=max-4)dir=-1;else if(r.scrollLeft<=4)dir=1;
  const x=r.scrollLeft,s=k.map(c=>Math.min(max,at(c))),n=dir>0?s.find(v=>v>x+8):s.filter(v=>v<x-8).pop();n!==undefined&&r.scrollTo({left:n,behavior:'smooth'})},3600)});
const stacks=sel=>{const g=$$(sel).map(p=>[...p.children]);if(!g.length||calm)return;let w=0;
 const f=()=>{w=0;g.forEach(c=>{const m=phn.matches?c.map(e=>[e.getBoundingClientRect().top,e.offsetHeight]):null;c.forEach((e,i)=>e.style.scale=m&&i<c.length-1?(1-.07*Math.min(1,Math.max(0,1-(m[i+1][0]-m[i][0])/m[i][1]))).toFixed(4):'')})};
 const a=()=>{if(!w)w=requestAnimationFrame(f)};addEventListener('scroll',a,{passive:true});addEventListener('resize',a);a()};
const go=()=>{fit();lay();rail('.pj:not(.flt~.pj),.tm,.g3,.rvs.tk>ul');rail('.pr,.tb',1);stacks('.bn>.l,.vl .vs');if(location.hash){const t=document.getElementById(location.hash.slice(1));t&&setTimeout(()=>lenis?lenis.scrollTo(t,{immediate:true,force:true,offset:innerWidth<810?-52:-20}):t.scrollIntoView(),60)}};
document.fonts?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]).then(go):go();
})();
