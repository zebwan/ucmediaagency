/* UC Media, version 3. */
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

/* where something sits on the page: measured with the sections laid flat, as a pinned one would give the wrong answer */
const root=document.documentElement,placeOf=t=>{root.classList.remove('live');const y=t.getBoundingClientRect().top+scrollY;live&&root.classList.add('live');return y};let live=false;
/* same-page links glide */
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target||e.metaKey||e.ctrlKey)return;const u=new URL(a.href,location.href);if(u.pathname!=location.pathname||u.protocol!=location.protocol||!u.hash)return;const t=document.getElementById(u.hash.slice(1));if(!t)return;e.preventDefault();if(nav.classList.contains('open'))menu(false);const off=innerWidth<810?-52:-20;const y=Math.max(0,placeOf(t)+off);lenis?lenis.scrollTo(y):scrollTo(0,y);history.replaceState(null,'',u.hash)});

/* moving strips: 40 to 50px a second */
const fit=()=>$$('.tk').forEach(t=>{const u=t.children[0];if(!u.dataset.h)u.dataset.h=u.innerHTML;while(t.children.length>1)t.lastChild.remove();u.innerHTML=u.dataset.h;if(getComputedStyle(u).animationName=='none')return;
 let g=0;while(u.offsetWidth<t.offsetWidth&&g++<12)u.insertAdjacentHTML('beforeend',u.dataset.h);u.style.setProperty('--t',u.offsetWidth/(+t.dataset.v||40)+'s');const c=u.cloneNode(true);c.setAttribute('aria-hidden','true');$$('a,button',c).forEach(x=>x.tabIndex=-1);c.style.setProperty('--t',u.style.getPropertyValue('--t'));t.append(c)});
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!=rw){rw=innerWidth;fit();lay()}});

/* scroll linked: pictures settle, cards slide, stack and shrink, line fills */
const zs=$$('.zm,.wc,.sr .ph,.pkg .im'),pin=$('.vl.pin'),sk=$$('.sk'),ji=$$('.ji'),jl=$$('.jr>.l a');let vis=new Set();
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
$$('.stk,.slab').forEach(s=>{let a=null,x=0,y=0;s.addEventListener('pointerdown',e=>{a=[e.clientX-x,e.clientY-y];s.setPointerCapture(e.pointerId);s.style.animation='none'});s.addEventListener('pointermove',e=>{if(!a)return;x=e.clientX-a[0];y=e.clientY-a[1];s.style.translate=`${x}px ${y}px`});const up=()=>{if(!a)return;a=null;x=y=0;s.style.transition='translate .7s var(--sp)';s.style.translate='0px 0px';setTimeout(()=>s.style.transition='',700)};s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up)});

/* questions open one by one, the others stay */
$$('.fi button').forEach(b=>b.addEventListener('click',()=>{const o=b.closest('.fi').classList.toggle('on');b.setAttribute('aria-expanded',o)}));
/* filter */
$$('.flt').forEach(f=>f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',f).forEach(x=>x.setAttribute('aria-pressed',x==b));const k=b.dataset.k,cs=$$('.wk>*');cs.forEach(c=>c.classList.add('out'));setTimeout(()=>{cs.forEach(c=>{c.classList.toggle('gone',k!='all'&&c.dataset.k!=k);if(c.dataset.t)c.classList.toggle('tall',k=='all')});requestAnimationFrame(()=>{cs.forEach(c=>c.classList.remove('out'));lenis&&lenis.resize();draw()})},260)}));
/* forms are samples */
const note=$('.note'),base=note.textContent;const say=t=>{note.textContent=t||base;note.classList.add('on');clearTimeout(note._t);note._t=setTimeout(()=>note.classList.remove('on'),4200)};
$$('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();say()}));$$('[data-soon]').forEach(b=>b.addEventListener('click',()=>say(b.dataset.soon)));
/* WhatsApp button steps aside over forms and the last line */
const wa=$('.wa'),seen=new Map(),wo=new IntersectionObserver(es=>{es.forEach(e=>seen.set(e.target,e.isIntersecting));wa.classList.toggle('away',[...seen.values()].some(Boolean))});$$('.fm,.fe').forEach(e=>wo.observe(e));
/* video plays only on screen */
$$('video').forEach(v=>{v.muted=true;if(calm)return;new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?v.play().catch(()=>{}):v.pause())).observe(v)});

/* loading intro, home only, once per visit */
const pre=$('.pre');if(pre){if(calm||store.get('seen3'))pre.remove();else{store.set('seen3',1);lenis&&lenis.stop();const w=$$('.wd b',pre),bar=$('.bl i',pre),t0=performance.now(),T=1900;bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(.62)',offset:.45},{transform:'scaleX(1)'}],{duration:T,easing:'ease-in-out',fill:'forwards'});requestAnimationFrame(()=>w[0].classList.add('on'));setTimeout(()=>{w[0].className='off';w[1].classList.add('on')},800);setTimeout(()=>{pre.classList.add('up');lenis&&lenis.start();setTimeout(()=>pre.remove(),900)},T+150)}}
/* phones: rows to swipe that also move on by themselves, and cards that stack while you scroll */
const phn=matchMedia('(max-width:809.98px)');
const rail=(sel,mid)=>$$(sel).forEach(r=>{let hold=0,on=false,dir=1;const kids=()=>[...r.children].filter(c=>c.offsetWidth);
 const at=c=>c.getBoundingClientRect().left-r.getBoundingClientRect().left+r.scrollLeft-(mid?(r.clientWidth-c.offsetWidth)/2:parseFloat(getComputedStyle(r).paddingLeft));
 if(mid){const set=()=>{const k=kids();phn.matches&&r.scrollTo({left:at(k.find(c=>c.classList.contains('k'))||k[k.length>>1]),behavior:'instant'})};set();phn.addEventListener('change',set);return}
 if(calm)return;['touchstart','touchmove','touchend','pointerdown','wheel','focusin'].forEach(n=>r.addEventListener(n,()=>hold=performance.now()+8000,{passive:true}));
 new IntersectionObserver(es=>on=es[es.length-1].isIntersecting,{threshold:.55}).observe(r);
 setInterval(()=>{if(!on||!phn.matches||document.hidden||performance.now()<hold)return;const k=kids(),max=r.scrollWidth-r.clientWidth;if(max<8)return;if(r.scrollLeft>=max-4)dir=-1;else if(r.scrollLeft<=4)dir=1;
  const x=r.scrollLeft,s=k.map(c=>Math.min(max,at(c))),n=dir>0?s.find(v=>v>x+8):s.filter(v=>v<x-8).pop();n!==undefined&&r.scrollTo({left:n,behavior:'smooth'})},3600)});
const stacks=(sel,all)=>{const g=$$(sel).map(p=>[...p.children]);if(!g.length||calm)return;let w=0;
 const f=()=>{w=0;g.forEach(c=>{const m=all||phn.matches?c.map(e=>[e.getBoundingClientRect().top,e.offsetHeight]):null;c.forEach((e,i)=>e.style.scale=m&&i<c.length-1?(1-.07*Math.min(1,Math.max(0,1-(m[i+1][0]-m[i][0])/m[i][1]))).toFixed(4):'')})};
 const a=()=>{if(!w)w=requestAnimationFrame(f)};addEventListener('scroll',a,{passive:true});addEventListener('resize',a);a()};
/* entrances: titles rise word by word, cards follow. Only what is still below the screen waits. */
const words=el=>{const w=n=>[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p))f.append(' ');else{const s=document.createElement('span');s.className='wd';s.textContent=p;f.append(s)}});c.replaceWith(f)}else if(c.nodeType==1)w(c)});w(el);let y=null,l=-1,j=0;$$('.wd',el).forEach(s=>{const t=s.getBoundingClientRect().top;if(y===null||Math.abs(t-y)>8){l++;j=0;y=t}s.style.setProperty('--l',l);s.style.setProperty('--j',j++)})};
const count=el=>{const n=+el.dataset.n,t0=performance.now(),f=t=>{const p=clamp((t-t0)/1300);el.textContent=Math.round(n*(1-(1-p)**4));p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};
function enter(){if(calm||!('IntersectionObserver'in window))return;const low=e=>e.getBoundingClientRect().top>innerHeight*.92;
 const show=e=>{if(e.dataset.n)count(e);else if(e.classList.contains('up')){e.classList.add('upd');e.classList.remove('up');setTimeout(()=>e.classList.remove('upd'),1100+(parseFloat(e.style.transitionDelay)||0)*1000);setTimeout(()=>e.style.transitionDelay='',1100)}e.classList.remove('hw','wait')};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.bottom<0){io.unobserve(e.target);show(e.target)}}),{rootMargin:'0px 0px -9% 0px'});
 $$('main h2:not(.big)').filter(low).forEach(h=>{words(h);h.classList.add('hw');io.observe(h)});$$('[data-n]').filter(low).forEach(n=>{n.textContent='0';io.observe(n)});
 [['.wk:not(.row)>*',.08],['.fi',.05],['.tc',.08],['.stu .tx',0],['.sr:first-child',0],['.fmr>.zm',0]].forEach(([s,d])=>$$(s).filter(low).forEach(e=>{const k=[...e.parentElement.children].indexOf(e);e.classList.add('up');e.style.transitionDelay=(phn.matches?0:k%4*d)+'s';io.observe(e)}))}
/* the page moves with the scroll: every effect follows the scrollbar both ways, and ends in the normal layout */
function moves(){if(calm)return;live=true;
 /* each section waits at its end while the next one slides over it */
 const secs=$$('main>section'),size=()=>secs.forEach(s=>{const c=$('.svr>:last-child',s);let x=0;/* what we do: the last card finishes covering the one before it, then the next section comes */
  if(c){const f=getComputedStyle(c),g=getComputedStyle(s);x=Math.max(0,innerHeight-parseFloat(g.paddingBottom)-c.offsetHeight-(parseFloat(f.top)||0))}s.style.setProperty('--h',s.offsetHeight+x+'px')});addEventListener('resize',()=>size());size();'ResizeObserver'in window&&new ResizeObserver(size).observe($('main'));root.classList.add('live');
 document.addEventListener('focusin',e=>{const t=e.target;if(!t.matches(':focus-visible')||!t.closest('main>section'))return;const r=t.getBoundingClientRect(),o=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(o&&!t.contains(o)&&!o.contains(t)){const y=Math.max(0,placeOf(t)-innerHeight*.4);lenis?lenis.scrollTo(y):scrollTo(0,y)}});
 const L=[],out=t=>1-(1-t)**3,add=(box,a,b,f,s)=>box&&L.push([box,a,b,f,-1,s||box.closest('section')]);/* a and b: where the box's top is on the screen (1 = bottom edge) when the effect starts and ends */
 const desk=()=>innerWidth>=1200,ph=()=>innerWidth<810,k=()=>ph()?.35:desk()?1:.6;
 $$('.big').forEach(h=>{words(h);const w=$$('.wd',h),m=$('.mkd',h);h.classList.add('fill');add(h,.92,.42,t=>{w.forEach((x,i)=>x.style.opacity=(.14+.86*clamp(t*(w.length+2)/2-i*.5)).toFixed(3));m&&m.style.setProperty('--m',clamp(t*1.5-.45).toFixed(3))})});
 $$('.stu').forEach(s=>{const c=$('.pic .sh',s),i=c&&c.firstElementChild,a=$('.s1',s),b=$('.s2',s);c&&add(c.parentElement,1,-.3,t=>{const d=-70+140*t;c.style.transform=`rotate(${d}deg)`;i.style.transform=`rotate(${-d}deg)`});a&&add(a.parentElement,1,.35,t=>a.style.transform=`translateX(${-260*k()*(1-out(t))}px) rotate(${-14*(1-t)}deg)`);b&&add(b.parentElement,1.05,.6,t=>b.style.transform=`translateX(${420*k()*(1-out(t))}px) rotate(${16*(1-t)}deg)`)});
 $$('.wk.row').forEach(r=>{const c=[...r.children],mv=(e,x,g,s)=>{e.style.translate=x+'px 0';e.style.rotate=g+'deg';e.style.scale=s};
  add(r,1,.2,t=>ph()?mv(c[0],0,0,1):mv(c[0],0,0,.74+.26*out(t)));c[1]&&add({getBoundingClientRect:()=>{const q=r.getBoundingClientRect();return{top:q.top+c[1].offsetTop-c[0].offsetTop}}},1.05,.45,t=>{const g=ph()?0:1-out(t);mv(c[1],-220*g*k(),-7*g,1);c[2]&&mv(c[2],220*g*k(),7*g,1)},r.closest('section'));
  /* phones: the row walks sideways as the page scrolls, until a finger swipes it */
  let free=false,sx=0,sy=0;r.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});r.addEventListener('touchmove',e=>{const x=Math.abs(e.touches[0].clientX-sx),y=Math.abs(e.touches[0].clientY-sy);if(x>10&&x>y){free=true;r.classList.remove('walk')}},{passive:true});
  add(r,.8,.02,t=>{if(!ph()||free)return;r.classList.add('walk');r.scrollLeft=(t*t*(3-2*t))*(r.scrollWidth-r.clientWidth)})});
 $$('.svh .b').forEach(b=>add(b.parentElement,1,.3,t=>b.style.transform=`scale(${.62+.38*out(t)}) rotate(${-8*(1-out(t))}deg)`));
 $$('.ks').forEach(s=>{const c=$$('.sc',s),Y=[120,260,200,340],R=[-9,8,7,-10];c[0]&&add(c[0].parentElement,1.05,.3,t=>{const g=1-out(t),q=ph()?.4:1;c.forEach((e,i)=>e.style.transform=`translateY(${Y[i%4]*g*q}px) rotate(${R[i%4]*g*q}deg)`)})});
 $$('.pkgs').forEach(r=>{const c=[...r.children];add(r,1,.22,t=>{const g=1-out(t),w=c[0].offsetWidth+12;c.forEach((e,i)=>e.style.transform=desk()?`translate(${(1.5-i)*w*.94*g}px,${Math.abs(i-1.5)*24*g}px) rotate(${(i-1.5)*7*g}deg)`:ph()?`translateX(${(i-1)*70*g}px)`:`translateY(${(90+i%2*90)*g}px) rotate(${(i%2?5:-5)*g}deg)`)})});
 $$('.cta .h2').forEach(h=>add(h.parentElement,1,.35,t=>h.style.transform=`scale(${.7+.3*out(t)})`));
 const hero=$('.hero');
 let w=0;const run=()=>{w=0;const vh=innerHeight;const T=L.map(l=>{const y=l[0].getBoundingClientRect().top,q=l[5].getBoundingClientRect();return[y/vh,q.height>vh?1-(q.bottom-y)/vh:(y-q.top)/vh]});
  /* T[1] is as far up as the box gets before its section is covered: the effect always ends a little before that */
  L.forEach((l,i)=>{const b=Math.max(l[2],T[i][1]+.04),a=Math.max(l[1],b+.3),t=clamp((a-T[i][0])/(a-b));if(t!==l[4]){l[4]=t;l[3](t)}});hero&&scrollY<1400&&hero.style.setProperty('--hy',(scrollY*.22).toFixed(1)+'px')};
 const askm=()=>{if(!w)w=requestAnimationFrame(run)};addEventListener('scroll',askm,{passive:true});addEventListener('resize',()=>{L.forEach(l=>l[4]=-1);askm()});run();
 /* moving strips run faster with the scroll, and backwards on the way up */
 const anim=()=>$$('.tk>ul').flatMap(u=>u.getAnimations?u.getAnimations():[]);let A=[],n=-1,rate=1,py=scrollY,on=0;
 const get=()=>{const c=$$('.tk>ul').length;const f=anim();if(f.length!=n||f.some((a,i)=>a!==A[i])){A=f;n=f.length;A.forEach(a=>{const d=a.effect.getComputedTiming().duration;a.currentTime=(+a.currentTime||0)+d*500})}};
 const spin=()=>{const d=scrollY-py;py=scrollY;const want=Math.abs(d)>1?Math.sign(d)*(1+Math.min(6,Math.abs(d)/7)):1;rate+=(want-rate)*.12;if(want==1&&Math.abs(rate-1)<.03)rate=1;A.forEach(a=>a.playbackRate=rate);on=rate==1&&Math.abs(d)<1?0:requestAnimationFrame(spin)};
 addEventListener('scroll',()=>{if(!on){get();py=scrollY;on=requestAnimationFrame(spin)}},{passive:true})}
/* customize your package: tapped choices are written into the WhatsApp message */
$$('.pkg.own').forEach(c=>{const a=$('[data-pick]',c),b0=a.href,bs=$$('.pickb',c);bs.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true');const l=bs.filter(x=>x.getAttribute('aria-pressed')=='true').map(x=>x.textContent);const u=new URL(b0);u.searchParams.set('text',u.searchParams.get('text').replace(/\.$/,l.length?': '+l.join(', ')+'.':'.'));a.href=u.href.replace(/\+/g,'%20')}))});
const go=()=>{fit();lay();rail('.tm,.g3,.rvs.tk>ul');rail('.pkgs',1);stacks('.vl .vs');stacks('.svr',1);enter();moves();if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t){/* the browser makes its own jump while the page loads, so ours runs again after it, unless the visitor has already moved */
 let moved=false;['wheel','touchstart','keydown','pointerdown'].forEach(n=>addEventListener(n,()=>moved=true,{once:true,passive:true}));const land=()=>{if(moved)return;const y=Math.max(0,placeOf(t)+(innerWidth<810?-52:-20));lenis?lenis.scrollTo(y,{immediate:true,force:true}):scrollTo(0,y)};
 setTimeout(land,60);const late=()=>[60,350].forEach(d=>setTimeout(land,d));document.readyState=='complete'?late():addEventListener('load',late,{once:true})}}};
addEventListener('hashchange',()=>{const t=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(t){const y=Math.max(0,placeOf(t)+(innerWidth<810?-52:-20));lenis?lenis.scrollTo(y,{immediate:true,force:true}):scrollTo(0,y)}});
document.fonts?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]).then(go):go();
})();
