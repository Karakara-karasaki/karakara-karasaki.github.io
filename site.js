const photos = [...document.querySelectorAll('#strip img')];
const frame = document.querySelector('#frame');
let current = -1;
try { current = Number(sessionStorage.getItem('photoIndex') ?? -1) } catch {}
function pick(){
 if(!photos.length){frame.hidden=true;return}
 const choices = photos.filter((_,i)=>photos.length===1||i!==current);
 const photo = choices[Math.floor(Math.random()*choices.length)];
 showPhoto(photo);
}
function showPhoto(photo){
 current = photos.indexOf(photo);
 try { sessionStorage.setItem('photoIndex',String(current)) } catch {}
 frame.replaceChildren(photo.cloneNode());
 document.querySelector('#home figcaption').textContent=photo.alt+'　·　クリックで別の写真';
}
document.querySelectorAll('[data-picture]').forEach(slot=>{
 const image=photos.find(p=>p.getAttribute('src')===slot.dataset.picture);
 if(image)slot.append(image.cloneNode())
});
function route(event){
 const previous=event?.oldURL?.split('#')[1];
 const returnToPhotos=previous && document.getElementById(previous)?.matches('.photo-group');
 if(location.hash==='#miscellany'){location.replace('#personal');return}
 const id=location.hash.slice(1)||'home';
 document.querySelectorAll('nav a').forEach(a=>{
 if(a.hash==='#'+(document.getElementById(id)?.matches('.photo-group,#diary,#academic-diary')?'personal':id)){a.setAttribute('aria-current','page');document.title='Taiyo Karasaki — '+a.textContent}
 else a.removeAttribute('aria-current')
 });
 requestAnimationFrame(()=>{
  if(id==='personal'&&returnToPhotos)document.getElementById('personal-photo').scrollIntoView();
  else window.scrollTo(0,0);
 })
}
addEventListener('hashchange',route);route();
const home=document.querySelector('#home'),swap=document.querySelector('#swap'),album=document.querySelector('#album');

const openAlbum=()=>album.showModal();
document.querySelector('#star').onclick=openAlbum;
photos.forEach(photo=>{
 const button=document.createElement('button');
 button.append(photo.cloneNode(),photo.alt);
 button.onclick=()=>{showPhoto(photo);album.close();if(location.hash!=='#home')location.hash='home';frame.focus()};
 document.querySelector('#collection').append(button)
});
let night=false, special='',keys='',last=0;
const menu=Array.from(document.querySelectorAll('nav a'));
const english=menu.map(a=>a.textContent);
const japanese=['玄関','研究室','論文こぼれ話','管理人について','発表の記録','お勉強部屋','趣味の部屋','学問御籤'];
function translateMenu(retro){
 menu.forEach((a,i)=>{
 a.textContent=(retro?japanese:english)[i];
 a.lang=retro?'ja':'en';
 if(a.hasAttribute('aria-current'))document.title='Taiyo Karasaki — '+a.textContent;
 });

}
function changeMode(key){
 if(key==='d'){special='';night=!night}
 else if(key==='escape'){special='';night=false}
 else special=special===key?'':key;
 const mode=special||(night?'night':'');
 if(mode)document.body.dataset.mode=mode;
 else delete document.body.dataset.mode;
 translateMenu(mode==='retro');swap.setAttribute('aria-pressed',String(mode==='night'));
}
swap.onclick=()=>changeMode('d');
const zoo=document.getElementById('zoo');
const shortcuts={
 d:['D','双対変換　昼と夜を切り替える',()=>changeMode('d')],
 kt:['KT','Kennedy–Tasaki変換　黒板モードに切り替える',()=>changeMode('board')],
 '2004':['2004','昔のホームページに切り替える',()=>changeMode('retro')],
 x:['X','スピン反転　写真以外の配色を反転する',()=>pageMode('x')],
 t:['T','時間反転　研究・経歴・日記などの並びを逆にする',()=>pageMode('t')],
 rg:['RG','くりこみ群変換　画面を粗視化する（2 → 4 → 8 → 16 → 元通り）',()=>pageMode('rg')],
 kame:['KAME','カメが画面を歩く',()=>document.getElementById('summon').click()],
 photo:['PHOTO','写真一覧を開いてトップの写真を選ぶ',openAlbum],
 escape:['Esc','テーマと表示を元に戻し、足跡を消す',()=>{pageMode('reset');changeMode('escape')}],
 zoo:['ZOO','この一覧を開く',()=>zoo.showModal()]
};
function runShortcut(key){
 keys='';
 if(zoo.open)zoo.close();
 shortcuts[key][2]();
}
document.getElementById('lablink').onclick=()=>runShortcut('zoo');
for(const key of ['t','d','kt','rg','x','2004','kame','photo','escape']){
 const [name,desc]=shortcuts[key],button=document.createElement('button'),kbd=document.createElement('kbd');
 kbd.textContent=name;button.append(kbd,desc);button.onclick=()=>runShortcut(key);
 document.getElementById('zoo-keys').append(button);
}
function handle(e){
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||album.open||e.target.isContentEditable||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 const k=e.key.toLowerCase();
 if(k==='escape'){keys='';if(!zoo.open)runShortcut(k);return}
 if(k.length!==1)return;
 if(Date.now()-last>2400)keys='';
 last=Date.now();keys=(keys+k).slice(-5);
 // The T in PHOTO must not trigger time reversal.
 if(keys.endsWith('phot'))return;
 const match=['2004','kame','photo','zoo','kt','rg','d','x','t'].find(key=>keys.endsWith(key));
 if(match)runShortcut(match);
}
document.addEventListener('keydown',handle);
async function showVisitorNumber(){
 if(location.hostname!=='karakara-karasaki.github.io')return;
 const key='karasaki.visit.number.v1';
 let number;
 try { number=Number(sessionStorage.getItem(key)); } catch {}
 if(!Number.isSafeInteger(number)||number<1){
  const response=await fetch('https://abacus.jasoncameron.dev/hit/karakara-karasaki.github.io/visits',{
   credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'
  });
  if(!response.ok)return;
  number=Number((await response.json()).value);
  if(!Number.isSafeInteger(number)||number<1)return;
  try { sessionStorage.setItem(key,String(number)); } catch {}
 }
 document.querySelector('#digits').textContent=String(number).padStart(6,'0');
 document.querySelector('#count').hidden=false;
}
// If the counter is unavailable, leave it hidden.
showVisitorNumber().catch(()=>{});
frame.onclick=pick;
pick();
document.querySelectorAll('.expand').forEach(button=>{
 const entries=Array.from(button.parentElement.querySelectorAll('details'));
 function sync(){button.textContent=entries.every(d=>d.open)?'Collapse all':'Expand all'}
 button.onclick=()=>{const open=entries.some(d=>!d.open);entries.forEach(d=>d.open=open);sync()};
 entries.forEach(d=>d.addEventListener('toggle',sync));sync();
});
let closed=[];
addEventListener('beforeprint',()=>{closed=Array.from(document.querySelectorAll('details:not([open])'));closed.forEach(d=>d.open=true)});
addEventListener('afterprint',()=>{closed.forEach(d=>d.open=false);closed=[]});

document.querySelectorAll('[data-paper]').forEach(a=>a.onclick=()=>{
 window.addEventListener('hashchange',()=>requestAnimationFrame(()=>document.getElementById(a.dataset.paper).scrollIntoView()),{once:true});
});

const pageMode=(()=>{
 let reverse=false,flip=false,level=0;
 const root=document.documentElement;
 const badge=document.createElement('button');
 badge.id='mode-reset';badge.hidden=true;badge.title='Reset (Esc)';
 document.body.append(badge);
 function reorder(){
  for(const selector of ['#research > details','#talks > p','#home article ul > li','#diary > article','#academic-diary > article','#personal details > p','#papercomments > article','#publist > p','#cv .support']){
   const items=[...document.querySelectorAll(selector)];
   if(items.length>1)items[0].parentNode.append(...items.reverse());
  }
  for(const section of document.querySelectorAll('#cv details')){
   const groups=[];
   for(const child of section.children){
    if(child.matches('h3'))groups.push([]);
    if(groups.length)groups[groups.length-1].push(child);
   }
   if(groups.length>1)section.append(...groups.reverse().flat());
  }
 }
 function grid(n){
  if(document.getElementById('grid'+n))return;
  // Each pixel samples the softened image at its block's centre.
  const canvas=document.createElement('canvas');canvas.width=canvas.height=n;
  const ctx=canvas.getContext('2d'),map=ctx.createImageData(n,n);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   map.data.set([255*(1-(x+.5)/n),255*(1-(y+.5)/n),0,255],4*(y*n+x));
  }
  ctx.putImageData(map,0,0);
  document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="grid${n}" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feGaussianBlur stdDeviation="${n*.22}" result="avg"/>
  <feImage href="${canvas.toDataURL()}" x="0" y="0" width="${n}" height="${n}" result="tile"/>
  <feTile in="tile" x="0%" y="0%" width="100%" height="100%" result="field"/>
  <feDisplacementMap in="avg" in2="field" scale="${n}" xChannelSelector="R" yChannelSelector="G"/>
  </filter></defs></svg>`);
 }
 function apply(key){
  if(key==='t'||(key==='reset'&&reverse)){reorder();reverse=!reverse}
  if(key==='x')flip=!flip;
  if(key==='rg')level=(level+1)%5;
  if(key==='reset'){flip=false;level=0;document.querySelectorAll('.spinprint').forEach(m=>m.remove())}
  const n=2**level;
  if(level)grid(n);
  root.classList.toggle('inverted',flip);
  root.classList.toggle('coarse',!!level);
  root.style.setProperty('--grid-filter',level?'url(#grid'+n+')':'none');
  badge.textContent=[reverse?'T ↑':'',flip?'X':'',level?'RG ×'+n:''].filter(Boolean).join(' · ')+'  ×';
  badge.hidden=!(reverse||flip||level);
 }
 badge.onclick=()=>apply('reset');
 return apply;
})();
