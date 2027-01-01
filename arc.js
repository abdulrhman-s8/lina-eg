/* أقسام السوق على قوس: بتلف مع الماوس أو السحب أو الأسهم، ولوحدها بالراحة */
let arcPos=0,arcTo=0,arcIdle=0,arcDrag=null,arcMoved=0,arcLast=null;
const arcTouch=matchMedia('(pointer:coarse)').matches;
const arcCards=()=>[...document.querySelectorAll('#arc .card')];
function arcDraw(){
const c=arcCards(),n=c.length;if(!n)return;
const dir=document.documentElement.dir==='rtl'?-1:1,w=c[0].offsetWidth,front=((Math.round(arcPos)%n)+n)%n;
c.forEach((el,i)=>{
const d=((i-arcPos)%n+n*1.5)%n-n/2,a=Math.abs(d);
el.style.transform=`translateX(${d*dir*w*.92}px) translateY(${d*d*w*.05}px) rotate(${d*dir*4.5}deg) rotateY(${-d*dir*11}deg) scale(${Math.max(.6,1.1-a*.1)})`;
el.style.zIndex=100-Math.round(a*10);
el.style.opacity=Math.max(0,Math.min(1,3.9-a));
el.style.visibility=a>3.9?'hidden':'visible';
el.classList.toggle('front',i===front);});
const bar=document.querySelector('.arcbar i');if(bar)bar.style.insetInlineStart=(((arcPos%n)+n)%n)/n*(100-100/n)+'%';
}
(function loop(t){
const stage=document.getElementById('arc');
if(stage){
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* من غير ماوس بتمشي لوحدها بالراحة */
if(!still&&!arcDrag&&t>arcIdle&&!stage.matches(':hover'))arcTo+=arcTouch?.0065:.0038;
arcPos+=(arcTo-arcPos)*(still?1:arcTouch?.3:.17);arcDraw();}
requestAnimationFrame(loop);
})(0);
const arcStep=()=>{const c=arcCards()[0];return c?c.offsetWidth*.92:200;};
const arcRtl=()=>document.documentElement.dir==='rtl'?-1:1;
const arcHold=()=>arcIdle=performance.now()+3500;
addEventListener('pointermove',e=>{
if(!e.target.closest||!document.getElementById('arc'))return;
if(arcDrag){const dx=e.clientX-arcDrag.x;arcDrag.x=e.clientX;arcMoved+=Math.abs(dx);arcTo-=dx*(e.pointerType==='mouse'?1:2.3)*arcRtl()/arcStep();arcHold();return;}
if(e.pointerType!=='mouse'||!e.target.closest('#arc')){arcLast=null;return;}
if(arcLast!==null){arcTo+=(e.clientX-arcLast)*arcRtl()*.6/arcStep();arcHold();}
arcLast=e.clientX;
});
addEventListener('pointerdown',e=>{if(e.target.closest('#arc')){arcDrag={x:e.clientX,from:e.clientX,pos:Math.round(arcPos)};arcMoved=0;}});
addEventListener('pointerup',e=>{if(arcDrag&&arcMoved>8){/* أي سحبة بتنقل قسم على الأقل */
const dx=e.clientX-arcDrag.from;arcTo=Math.round(arcTo);if(Math.abs(dx)>24&&arcTo===arcDrag.pos)arcTo+=dx*arcRtl()<0?1:-1;}arcDrag=null;});
addEventListener('pointercancel',()=>{arcDrag=null;});
addEventListener('dragstart',e=>{if(e.target.closest&&e.target.closest('#arc'))e.preventDefault();});
addEventListener('click',e=>{
const step=e.target.closest('[data-arc]');
if(step){arcTo=Math.round(arcTo)+ +step.dataset.arc;arcHold();return;}
const card=e.target.closest('#arc .card');if(!card)return;
if(arcMoved>8){e.stopPropagation();e.preventDefault();arcMoved=0;return;}
/* نفتكر القسم عشان لما ترجع تلاقيه في النص */
const c=arcCards(),n=c.length,i=c.indexOf(card),d=((i-arcPos)%n+n*1.5)%n-n/2;arcTo=arcPos=arcPos+d;
},true);
addEventListener('focusin',e=>{const c=arcCards(),i=c.indexOf(e.target);if(i<0||!e.target.matches(':focus-visible'))return;const n=c.length;arcTo=arcPos+(((i-arcPos)%n+n*1.5)%n-n/2);arcHold();});
