/* وضع صاحب المحل: الإضافة وتغيير السعر والإخفاء من جوه الموقع.
   من غير مفتاح GitHub التعديلات بتتحفظ على الجهاز ده بس (تجربة). */
const API='https://api.github.com/repos/abdulrhman-s8/lina-eg/contents/',BRANCH='gh-pages';
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d;}catch(e){return d;}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}};
let owner=get('lina-owner',false),key=get('lina-key','');
const fresh={};
async function gh(path,opt={}){const r=await fetch(API+path+(opt.method?'':'?ref='+BRANCH+'&t='+Date.now()),{...opt,headers:{Authorization:'Bearer '+key,Accept:'application/vnd.github+json'}});if(!r.ok){const e=new Error(r.status);e.status=r.status;throw e;}return r.json();}
const b64=s=>{let o='';new TextEncoder().encode(s).forEach(c=>o+=String.fromCharCode(c));return btoa(o);};
const parse=f=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(f.content.replace(/\n/g,'')),c=>c.charCodeAt(0))).trim().replace(/^window\.STORE=/,'').replace(/;$/,''));
async function save(change,again=true){
const f=await gh('store.js'),s=parse(f);change(s);
try{await gh('store.js',{method:'PUT',body:JSON.stringify({message:'Update products from the site',branch:BRANCH,sha:f.sha,content:b64('window.STORE='+JSON.stringify(s)+';\n')})});}
catch(e){if(e.status===409&&again)return save(change,false);throw e;}
window.STORE=s;}
const why=e=>[401,403,404].includes(e.status)?'المفتاح مش شغال أو صلاحيته ناقصة.':'ما اتحفظش. اتأكد من النت وجرّب تاني.';
const say=t=>{const m=document.getElementById('emsg');if(m)m.textContent=t;};
/* يعدّل منتج: منشور (على GitHub) أو تجربة (على الجهاز) */
async function change(p,price,off){
const local=get('lina-added',[]);
if(local.some(x=>x.id===p.id)){put('lina-added',off===null?local.map(x=>x.id===p.id?{...x,price}:x):local.filter(x=>x.id!==p.id));return;}
const id=p.id||p.src,edit=s=>{if(off!==null)s.hidden=off?[...(s.hidden||[]),id]:(s.hidden||[]).filter(x=>x!==id);else{const a=(s.added||[]).find(x=>x.id===id);if(a)a.price=price;else(s.prices=s.prices||{})[id]=price;}};
if(key)return save(edit);
const t=get('lina-test',{});edit(t);if(!put('lina-test',t))throw new Error('full');}
function shrink(file){return new Promise(async(ok,no)=>{try{const i=new Image();i.src=URL.createObjectURL(file);await i.decode();const k=Math.min(1,900/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(i.src);ok(c.toDataURL('image/jpeg',.8));}catch(e){no(e);}});}
async function create(p){
if(!key){if(!put('lina-added',[...get('lina-added',[]),p]))throw new Error('full');return;}
const path='img/u/'+p.id+'.jpg';
await gh(path,{method:'PUT',body:JSON.stringify({message:'Add product photo',branch:BRANCH,content:p.img.split(',')[1]})});
fresh[path]=p.img;
await save(s=>{(s.added=s.added||[]).unshift({...p,img:path});});}
/* تغيير صورة موجودة: المفتاح هو المسار الأصلي، والقيمة الصورة الجديدة */
const swaps=()=>({...((window.STORE||{}).imgs),...(key?{}:get('lina-test',{}).imgs)});
function pic(orig){const s=swaps(),p=s[orig]||orig;return fresh[p]||p;}
const cover=s=>swaps()['cover:'+s.id]?pic('cover:'+s.id):pic(s.cover);
async function swapImage(orig,data){
if(!key){const t=get('lina-test',{});(t.imgs=t.imgs||{})[orig]=data;if(!put('lina-test',t))throw new Error('full');return;}
const path='img/u/s'+Date.now()+'.jpg';
await gh(path,{method:'PUT',body:JSON.stringify({message:'Replace photo',branch:BRANCH,content:data.split(',')[1]})});
fresh[path]=data;
await save(s=>{(s.imgs=s.imgs||{})[orig]=path;});}
