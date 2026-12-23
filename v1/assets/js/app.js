/* UC Media mock: every effect measured from the template. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover)').matches;
const ease=(a,b,c,d)=>t=>{let l=0,h=1,u=t;for(let i=0;i<22;i++){const x=3*(1-u)**2*u*a+3*(1-u)*u*u*c+u**3;x<t?l=u:h=u;u=(l+h)/2}return 3*(1-u)**2*u*b+3*(1-u)*u*u*d+u**3};
const store={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}};

/* smooth scroll */
let lenis=null;if(window.Lenis&&!calm){lenis=new Lenis({lerp:.1});const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}

/* menu */
const nav=$('.nav');if(nav){const b=$('.dots',nav),drop=$('.drop',nav);const set=o=>{if(o)nav.style.setProperty('--h',drop.firstElementChild.offsetHeight+'px');nav.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')};
b.addEventListener('click',()=>set(!nav.classList.contains('open')));addEventListener('keydown',e=>{if(e.key=='Escape'&&nav.classList.contains('open')){set(false);b.focus()}})}

/* header steps aside while scrolling down, so it never covers text; comes back on scroll up */
if(nav){let ly=scrollY;addEventListener('scroll',()=>{const y=Math.max(0,scrollY),d=y-ly;if(Math.abs(d)<4&&y>8)return;ly=y;nav.classList.toggle('away',d>0&&y>8&&!nav.classList.contains('open'))},{passive:true});
nav.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))nav.classList.remove('away')})}
/* WhatsApp button steps aside over forms and the last footer line */
const wa=$('.wa');if(wa){const list=$$('.fm,.ft .e'),seen=new Map();const wo=new IntersectionObserver(es=>{es.forEach(e=>seen.set(e.target,e.isIntersecting));wa.classList.toggle('away',[...seen.values()].some(Boolean))});list.forEach(e=>wo.observe(e))}

/* page change: old page wipes out, new page wipes in */
const main=$('main');if(store.get('wipe')){store.set('wipe',null);if(!calm){main.classList.add('enter');main.addEventListener('animationend',e=>{if(e.target==main)main.classList.remove('enter')})}}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||a.target||a.hasAttribute('download'))return;const u=new URL(a.href,location.href);if(u.protocol=='mailto:'||u.protocol=='tel:'||u.origin!=location.origin)return;
if(u.pathname==location.pathname){e.preventDefault();const t=u.hash.length>1&&document.getElementById(u.hash.slice(1));lenis?lenis.scrollTo(t||0,{offset:t?-90:0}):(t?t.scrollIntoView():scrollTo(0,0));nav&&nav.classList.contains('open')&&$('.dots',nav).click();return}
if(calm)return;e.preventDefault();store.set('wipe',1);main.classList.add('leave');setTimeout(()=>location.href=u.href,500)});
addEventListener('pageshow',e=>{if(e.persisted){main.classList.remove('leave');store.set('wipe',null);nav&&nav.classList.remove('open')}});

/* scramble word: next word every 3s, letters settle over .2s each */
const GL='abcdefghijklmnopqrstuvwxyz';
function scramble(el){const words=el.dataset.words.split('|');let i=0,run=0;const show=(w,done)=>{el.innerHTML=[...w].map((c,k)=>k<done?`<i>${c}</i>`:`<i class="x">${GL[Math.random()*26|0]}</i>`).join('')};
el.setAttribute('role','img');el.setAttribute('aria-label',words.join(', '));show(words[0],99);if(calm)return;
const next=()=>{i=(i+1)%words.length;const w=words[i],id=++run;let t=0;const step=()=>{if(id!=run)return;t+=30;show(w,Math.floor(t/200*1.6));if(Math.floor(t/200*1.6)<w.length)setTimeout(step,30);else show(w,99)};step()};el.dataset.once?setTimeout(next,+el.dataset.once):setInterval(()=>{if(!document.hidden)next()},3000)}
$$('.scr').forEach(scramble);

/* tickers run at 40px a second */
const fitT=()=>$$('.tick,.vt').forEach(t=>{const v=t.classList.contains('vt');let u=t.children[0];if(!t.dataset.n){t.dataset.n=u.innerHTML}while(t.children.length>1)t.lastChild.remove();u.innerHTML=t.dataset.n;const full=v?t.offsetHeight:t.offsetWidth;let g=0;while((v?u.offsetHeight:u.offsetWidth)<full+40&&g++<12)u.innerHTML+=t.dataset.n;const d=(v?u.offsetHeight:u.offsetWidth)/40;const n=u.cloneNode(true),c=u.cloneNode(true);c.setAttribute('aria-hidden','true');[n,c].forEach(x=>x.style.animationDuration=d+'s');u.remove();t.append(n,c)});

/* headings: split to words, reveal line by line */
function split(el){const w=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p))f.append(' ');else{const s=document.createElement('span');s.className='wd';s.textContent=p;f.append(s)}});c.replaceWith(f)}else if(c.nodeType==1&&c.tagName!='BR')w(c)})};w(el);let y=null,l=-1;$$('.wd',el).forEach(s=>{const t=s.offsetTop+(s.offsetParent&&s.offsetParent!=el&&el.contains(s.offsetParent)?s.offsetParent.offsetTop:0);if(y===null||Math.abs(t-y)>6){l++;y=t}s.style.setProperty('--l',l)});el.classList.add('rdy')}

/* counters: about a second, starting slowly */
const ein=ease(.7,0,.8,.6);function count(el){if(el._d)return;el._d=1;const n=+el.dataset.n;if(calm){el.textContent=n;return}const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/950);el.textContent=Math.round(n*ein(p));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

function start(){
 $$('.rv').forEach(split);fitT();let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!=rw){rw=innerWidth;fitT()}});
 if(!calm)$$('[data-n]:not(.tick):not(.vt)').forEach(e=>e.textContent='0');
 const go=e=>{e.classList.add('go');e.classList.contains('mkd')&&e.classList.add('on')};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.dataset.n!==undefined?count(e.target):go(e.target)}),{threshold:.25});
 $$('.rv,.ap,.wipe,.mkd,[data-n]:not(.tick):not(.vt)').forEach(e=>io.observe(e));
 /* taller than the screen: a low threshold still has to fire */
 const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io2.unobserve(e.target);e.target.dataset.n===undefined&&go(e.target)}}),{rootMargin:'0px 0px -25% 0px'});$$('.rv,.ap,.wipe,.mkd').forEach(e=>io2.observe(e));
 /* a jump to the bottom must never leave anything hidden */
 addEventListener('scroll',()=>{$$('.rv:not(.go),.ap:not(.go),.wipe:not(.go)').forEach(e=>{if(e.getBoundingClientRect().bottom<0)go(e)});$$('[data-n]:not(.tick):not(.vt)').forEach(e=>{if(!e._d&&e.getBoundingClientRect().bottom<0)count(e)})},{passive:true});
}

/* hero picture drifts slower than the page */
const men=$$('.man');if(men.length&&!calm){const f=()=>{const y=Math.min(scrollY,1200)*.2;men.forEach(m=>m.style.setProperty('--py2',y+'px'))};addEventListener('scroll',f,{passive:true});f()}

/* loading screen, home only. Change data-hold on .pre to shorten it. */
const pre=$('.pre');const fontsUp=document.fonts?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]):Promise.resolve();
if(pre&&!calm&&!store.get('seen')){store.set('seen',1);const hold=+pre.dataset.hold||9700,ct=$('.ct',pre),t0=performance.now();lenis&&lenis.stop();const f=t=>{const p=Math.min(1,(t-t0)/(hold-300));ct.textContent=Math.round(p*100)+'%';p<1&&requestAnimationFrame(f)};requestAnimationFrame(f);
 fontsUp.then(()=>setTimeout(()=>{pre.classList.add('up');lenis&&lenis.start();start();setTimeout(()=>pre.remove(),1100)},Math.max(0,hold-(performance.now()-t0))))}
else{pre&&pre.remove();fontsUp.then(start)}

/* client tiles turn over in 3D */
const tiles=$$('.fl .cu');if(tiles.length&&!calm){const turn=new Array(tiles.length).fill(0);let k=0;setInterval(()=>{if(document.hidden)return;const i=(k*2+(k/3|0))%tiles.length;k++;turn[i]-=180;tiles[i].style.transform=`rotateX(${turn[i]}deg)`},1100)}

/* reviews: letters rise one after another, picture wipes over */
const qc=$('.qc');if(qc){const D=JSON.parse($('script',qc).textContent);let i=0;const q=$('.q',qc),nm=$('.nmx',qc),rl=$('.rlx',qc),no=$$('.no',qc),im=$$('.im img',qc),co=$('.cox',qc);
 const layer=(box,txt,dir,st)=>{const old=$$('.cy',box);old.forEach(o=>{$$('i',o).forEach(l=>{l.style.transitionDelay='0ms';l.style.transform=`translateY(${-dir*110}%)`});setTimeout(()=>o.remove(),430)});const c=document.createElement('div');c.className='cy';let n=0;c.setAttribute('aria-hidden','true');c.innerHTML=txt.split(' ').map((w,k,a)=>`<span>${[...w].map(ch=>`<i style="transform:translateY(${dir*110}%);transition-duration:1.35s;transition-delay:${Math.round(n++*st)}ms">${ch}</i>`).join('')}${k<a.length-1?'&nbsp;':''}</span>`).join('');box.append(c);c.offsetWidth;$$('i',c).forEach(l=>l.style.transform='none')};
 const show=(k,dir,first)=>{const p=i;i=(k+D.length)%D.length;const d=D[i];if(first||calm){[[q,d.q],[nm,d.n]].forEach(([b,t])=>{b.innerHTML='';const c=document.createElement('div');c.className='cy';c.setAttribute('aria-hidden','true');c.textContent=t;c.style.display='block';b.append(c)})}else{layer(q,d.q,dir,2);layer(nm,d.n,dir,8)}
  q.setAttribute('aria-label',d.q);rl.textContent=d.r;co&&(co.textContent=d.c);no.forEach(x=>x.textContent=(i+1+'').padStart(2,'0'));
  im.forEach((m,j)=>{m.style.zIndex=j==i?3:j==p?2:1;if(j==i&&!first){m.style.transition='none';m.style.clipPath=dir>0?'inset(100% 0 0 0)':'inset(0 0 100% 0)';m.offsetWidth;m.style.transition='';m.style.clipPath='inset(0)'}})};
 show(0,1,true);$('.nx',qc).addEventListener('click',()=>show(i+1,1));$('.pv',qc).addEventListener('click',()=>show(i-1,-1));
 let sx=null,held=0,seen=false;new IntersectionObserver(es=>seen=es[es.length-1].isIntersecting,{threshold:.6}).observe(qc);if(!calm)setInterval(()=>{if(seen&&!document.hidden&&performance.now()>held&&matchMedia('(max-width:809.98px)').matches)show(i+1,1)},5200);qc.addEventListener('touchstart',e=>{held=performance.now()+9000;sx=e.touches[0].clientX},{passive:true});qc.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>45)show(i+(d<0?1:-1),d<0?1:-1)},{passive:true})}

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
rail('.pg.tab1,.tm');rail('.pr',1);stacks('.rows,.phc');

/* questions: each opens on its own, others stay as they are */
$$('.fi button').forEach(b=>b.addEventListener('click',()=>{const o=b.parentElement.classList.toggle('on');b.setAttribute('aria-expanded',o)}));

/* filter */
$$('.flt').forEach(f=>f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',f).forEach(x=>x.setAttribute('aria-pressed',x==b));const k=b.dataset.k,cs=$$('.pc[data-k]');cs.forEach(c=>c.classList.add('out'));setTimeout(()=>{cs.forEach(c=>c.classList.toggle('gone',k!='all'&&c.dataset.k!=k));$$('.pg').forEach(g=>g.classList.toggle('few',k!='all'));requestAnimationFrame(()=>requestAnimationFrame(()=>cs.forEach(c=>c.classList.remove('out'))))},350)}));

/* forms are samples */
const note=$('.note'),base=note.textContent;const say=t=>{note.textContent=t||base;note.classList.add('on');clearTimeout(note._t);note._t=setTimeout(()=>note.classList.remove('on'),4200)};$$('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();say()}));$$('[data-soon]').forEach(b=>b.addEventListener('click',()=>say(b.dataset.soon)));

/* the video only plays while it is on screen */
$$('video').forEach(v=>{v.muted=true;if(calm)return;new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?v.play().catch(()=>{}):v.pause())).observe(v)});
})();
