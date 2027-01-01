/* أضواء المحل: نقاط نور ناعمة بتطفو بالراحة */
(()=>{
const c=document.getElementById('lights'),x=c.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sprite=rgb=>{const s=document.createElement('canvas');s.width=s.height=128;const g=s.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);
r.addColorStop(0,`rgba(${rgb},.85)`);r.addColorStop(.55,`rgba(${rgb},.5)`);r.addColorStop(.75,`rgba(${rgb},.18)`);r.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=r;g.fillRect(0,0,128,128);return s;};
const tones=[sprite('255,214,140'),sprite('255,236,200'),sprite('224,82,88')];
let w,h,dots=[],last=0;
function size(){w=c.width=innerWidth;h=c.height=innerHeight;
dots=Array.from({length:w<700?20:38},(_,i)=>({x:Math.random()*w,y:Math.random()*h,r:8+Math.random()**2*60,v:4+Math.random()*9,p:Math.random()*6.28,s:tones[i%5===0?2:i%2]}));}
function draw(t){const d=Math.min((t-last)/1000,.05);last=t;x.clearRect(0,0,w,h);
const light=document.documentElement.dataset.theme==='light';
for(const o of dots){o.y-=o.v*d;o.x+=Math.sin(t/5000+o.p)*6*d;if(o.y<-o.r){o.y=h+o.r;o.x=Math.random()*w;}
x.globalAlpha=(light?.34:.26)*(.65+.35*Math.sin(t/2600+o.p));x.drawImage(o.s,o.x-o.r,o.y-o.r,o.r*2,o.r*2);}
if(!calm)requestAnimationFrame(draw);}
size();addEventListener('resize',()=>{size();if(calm)draw(0);});requestAnimationFrame(draw);
})();
