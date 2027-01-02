/* عرض المنتجات داخل الأقسام: منتج كبير على خلفية بلونه */
const SHOWS=[];
const showText={
watches:['ساعة تكمل أناقتك، وتفضل ذكرى لكل اللي يهاديها.','A watch that completes the look and stays a memory.'],
gifts:['بوكس متجهز بحب، جاهز تهديه على طول.','A box put together with care, ready to give.'],
ramadan:['نور وبهجة رمضان في كل بيت.','The light and joy of Ramadan at home.'],
makeup:['ألوان تبرز جمالك كل يوم.','Colours for every day.'],
bags:['شنطة تكمل إطلالتك في أي مناسبة.','A bag for any occasion.'],
leather:['جلود عملية وشيك، هدية تعيش.','Smart leather pieces that last.'],
glasses:['إطلالة مختلفة من أول نظرة.','A new look at first sight.'],
mugs:['هدايا صغيرة بتفرّح قوي.','Small gifts, big smiles.']};
const cutOf=p=>{const c=CUTS[p.img];return c&&c[1]&&pic(p.img)===p.img?'img/cut/'+p.img.split('/').pop().replace('.jpg','.webp'):'';};
const tintOf=p=>(CUTS[p.img]||['#a32b33'])[0];
const art=p=>{const c=cutOf(p);return `<button class="item${c?'':' framed'}" data-zoom="${pic(p.img)}"><img src="${c||pic(p.img)}" alt="${esc(p[lang])}" draggable="false"></button>`;};
const info=p=>`<h3>${esc(p[lang])}</h3><p class="cost">${money(p.price)}${p.real?'':` <small>${T[lang].sample}</small>`}</p>`;
const nextIn=(p,ar)=>`<img src="${cutOf(p)||pic(p.img)}" alt=""><span><b>${esc(p[lang])}</b></span><em>${ar?'←':'→'}</em>`;
function showcase(items,label,sid){
const n=SHOWS.push({items,i:0})-1,p=items[0],ar=lang==='ar',many=items.length>1;
return `<div class="show" data-show="${n}" style="--c:${tintOf(p)}" tabindex="0" aria-roledescription="carousel" aria-label="${label}">
<div class="stage">
<span class="logo">${MARK}</span><span class="tag">${label}</span>
<div class="words">${many?`<div class="steps"><button class="prev" data-step="-1" aria-label="${ar?'المنتج اللي قبله':'Previous product'}">${ar?'→':'←'}</button><button class="next" data-step="1">${nextIn(items[1],ar)}</button></div>`:''}<div class="info" aria-live="polite">${info(p)}</div><p class="say">${(showText[sid]||['',''])[ar?0:1]}</p><button class="get" data-add="${p.id||p.img}">${T[lang].add}</button></div>
<div class="spot">${art(p)}</div>
<div class="foot"><button data-soc aria-label="${ar?'صفحاتنا':'Our pages'}"><svg viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z"/></svg></button><button data-soc aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7.5c0-.6.4-1 1-1h2z"/></svg></button><button data-soc aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/></svg></button>${many?`<span class="count">${ar?`1 من ${items.length}`:`1 of ${items.length}`}</span>`:''}</div>
</div></div>`;
}
function showStep(el,d){
const s=SHOWS[el.dataset.show];if(!s||s.items.length<2)return;
s.i=(s.i+d+s.items.length)%s.items.length;const p=s.items[s.i];
const dir=(d>0?1:-1)*(document.documentElement.dir==='rtl'?-1:1);
el.style.setProperty('--c',tintOf(p));el.style.setProperty('--dir',dir);
const spot=el.querySelector('.spot');
spot.querySelectorAll('.item.out').forEach(x=>x.remove());
const old=spot.querySelector('.item');old.classList.add('out');old.removeAttribute('data-zoom');setTimeout(()=>old.remove(),700);
spot.insertAdjacentHTML('beforeend',art(p));spot.querySelector('.item:last-of-type').classList.add('in');
const box=el.querySelector('.info');box.innerHTML=info(p);box.classList.remove('swap');void box.offsetWidth;box.classList.add('swap');
const b=el.querySelector('.get');b.dataset.add=p.id||p.img;b.textContent=T[lang].add;
const ar=lang==='ar';el.querySelector('.count').textContent=ar?`${s.i+1} من ${s.items.length}`:`${s.i+1} of ${s.items.length}`;
el.querySelector('.next').innerHTML=nextIn(s.items[(s.i+1)%s.items.length],ar);
el.dataset.at=Date.now();
}
/* تقليب تلقائي هادي، بيقف لما الماوس أو الصوابع فوق العرض */
setInterval(()=>{if(document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches||document.querySelector('dialog[open]'))return;
document.querySelectorAll('.show').forEach(el=>{const r=el.getBoundingClientRect(),seen=Math.min(r.bottom,innerHeight)-Math.max(r.top,0);
if(seen<r.height*.55||el.matches(':hover')||el.contains(document.activeElement))return;
if(Date.now()-(+el.dataset.at||0)<4200)return;if(!el.dataset.at){el.dataset.at=Date.now();return;}showStep(el,1);});},600);
let sx=null,swiped=false;
document.addEventListener('pointerdown',e=>{const el=e.target.closest('.show');sx=el?{el,x:e.clientX}:null;swiped=false;});
document.addEventListener('pointerup',e=>{if(!sx)return;const dx=e.clientX-sx.x;if(Math.abs(dx)>45){swiped=true;sx.el.classList.add('used');showStep(sx.el,(dx<0?1:-1)*(document.documentElement.dir==='rtl'?-1:1));}sx=null;});
document.addEventListener('click',e=>{
const el=e.target.closest('.show');
if(swiped&&el){swiped=false;e.stopPropagation();return;}
const st=e.target.closest('[data-step]');if(st){el.classList.add('used');showStep(el,+st.dataset.step);return;}
if(e.target.closest('[data-soc]')){document.getElementById('social').scrollIntoView({behavior:'smooth',block:'center'});return;}
},true);
document.addEventListener('keydown',e=>{const el=e.target.closest&&e.target.closest('.show');if(!el||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();el.classList.add('used');showStep(el,(e.key==='ArrowRight'?1:-1)*(document.documentElement.dir==='rtl'?-1:1));});
/* إرشاد السحب: يظهر مرة واحدة بس أول ما الزائر يوصل لعرض المنتجات أو الهدايا، وبعدها ما يظهرش تاني */
const HAND='<svg viewBox="0 0 150 62" aria-hidden="true"><path class="arc" d="M14 40Q75 66 136 40"/><path class="arc" d="M22 35l-9 5 5 9M128 35l9 5-5 9"/><g class="hand"><path transform="translate(63 4) scale(1.7)" d="M9 12V4.500a1.500 1.500 0 013 0V10m0-.5a1.500 1.500 0 013 0v1.500m0-.5a1.500 1.500 0 013 0V16c0 4-2.500 6-6 6s-4.500-1.500-6-4l-2-3.500c-.8-1.400 1.200-2.600 2.300-1.300L9 15"/></g></svg>';
const endCoach=()=>document.querySelectorAll('.coach').forEach(c=>{c.classList.add('bye');setTimeout(()=>c.remove(),500);});
const coach=setInterval(()=>{let done=false;try{done=!!localStorage.getItem('lina-coached');}catch(e){}if(done){clearInterval(coach);return;}
if(document.hidden||document.querySelector('dialog[open]'))return;
const el=[...document.querySelectorAll('.show .spot,.royal .ideas')].find(x=>{const r=x.getBoundingClientRect(),seen=Math.min(r.bottom,innerHeight-100)-Math.max(r.top,0);return r.height&&seen>Math.min(r.height*.5,190);});if(!el)return;
if(el.matches('.spot')&&SHOWS[el.closest('.show').dataset.show].items.length<2)return;
clearInterval(coach);try{localStorage.setItem('lina-coached','1');}catch(e){}
el.insertAdjacentHTML('beforeend',`<div class="coach" aria-hidden="true">${HAND}<span>${lang==='ar'?'اسحب علشان تقلّب':'Swipe to browse'}</span></div>`);
/* في نص الجزء الباين من الشاشة، فوق الشريط اللي تحت */
const c=el.querySelector('.coach'),r=el.getBoundingClientRect(),mid=(Math.max(r.top,0)+Math.min(r.bottom,innerHeight-100))/2-r.top;
c.style.top=Math.max(62,Math.min(mid,r.height-62))+'px';
setTimeout(endCoach,4200);},500);
addEventListener('pointerup',()=>{if(document.querySelector('.coach'))endCoach();});
