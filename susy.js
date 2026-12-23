const susy=(()=>{
 const nav=document.querySelector('nav');
 const base=document.querySelector('#strip img').getAttribute('src').replace(/[^/]+$/,'');
 const row=document.createElement('div'),bot=document.createElement('button'),book=document.createElement('dialog');
 row.id='partners'; bot.id='susyPortrait';book.id='susybook';
 row.hidden=bot.hidden=true;
 nav.after(row);document.body.append(bot,book);
 // Middle row of episode 1, in the uploaded 1585 × 2048 page coordinates.
 const poses={
  stand:[1038,917,'0,0 100,0 100,40 94,52 100,77 100,100 0,100'],
  wave:[547,927,'0,0 100,0 100,100 0,100'],
  wait:[73,911,'0,0 87,0 87,37 100,46 100,100 0,100']
 };
 bot.innerHTML='<span></span><svg aria-hidden="true" width="69" height="132" overflow="hidden"><image width="1585" height="2048" preserveAspectRatio="none"/></svg>';
 const sprite=bot.querySelector('svg');
 sprite.querySelector('image').setAttribute('href',base+'susy-1.jpg');
 function pose(name){
  const [x,y,clip]=poses[name];
  sprite.setAttribute('viewBox',x+' '+y+' 230 440');
  sprite.style.clipPath='polygon('+clip.split(' ').map(pair=>pair.split(',').join('% ')+'%').join(',')+')';
 }
 bot.setAttribute('aria-label','でんぢゃらSUSYさんを読む');
 bot.title='でんぢゃらSUSYさんを読む';
 book.setAttribute('aria-label','でんぢゃらSUSYさん');
 book.innerHTML='<header><strong>でんぢゃらSUSYさん</strong><button autofocus>閉じる ×</button></header><button class="sheet" aria-label="漫画の拡大・縮小"><img></button><footer><button>← 前</button><span aria-live="polite"></span><button>次 →</button><a href="https://mathlog.info/articles/cdZbRT6eZP0qolux68Yh" target="_blank" rel="noopener">原文 ↗</a></footer>';
 const pages=[0,1,2,4,7,8],img=book.querySelector('img'),[exit,sheet,prev,next]=book.querySelectorAll('button');
 let page=0,timers=[];
 function show(n){
  page=Math.max(0,Math.min(n,5));
  img.src=base+'susy-'+pages[page]+'.jpg';
  book.querySelector('span').textContent=img.alt=page?'第'+page+'話 / 全5話':'表紙';
  prev.disabled=!page;next.disabled=page===5;
  sheet.classList.remove('zoom');sheet.scrollTop=0;
 }
 function read(){show(page);book.showModal()}
 exit.onclick=()=>book.close();sheet.onclick=()=>sheet.classList.toggle('zoom');
 prev.onclick=()=>show(page-1);next.onclick=()=>show(page+1);
 book.onkeydown=e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()};
 bot.onclick=read;
 for(const link of nav.querySelectorAll('a')){
  const b=document.createElement('button');
  b.textContent='S'+(link.textContent==='CV'?'CV':link.textContent.toLowerCase());
  b.className='partner';b.style.setProperty('--delay',(600+row.childElementCount*800)+'ms');
  b.title=link.textContent+' の相棒';b.onclick=()=>link.click();row.append(b);
 }
 function add(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;row.append(b)}
 add('漫画を読む',read);add('終了 ×',close);
 function close(){timers.forEach(clearTimeout);timers=[];row.hidden=bot.hidden=true;if(book.open)book.close()}
 function toggle(){
  if(!row.hidden)return close();
  row.hidden=bot.hidden=false;
  const say=s=>bot.querySelector('span').textContent=s;
  say('ワシの超対称性パートナーはどこじゃ〜！');
  pose('stand');
  const later=(ms,fn)=>timers.push(setTimeout(fn,ms));
  later(2000,()=>pose('wave'));
  later(3250,()=>pose('stand'));
  later(5350,()=>pose('wave'));
  later(7200,()=>{
   pose('wait');
   say('このエネルギーでは見つからんようじゃ……');
  });
  later(10000,()=>pose('stand'));
  later(12500,()=>bot.hidden=true);
 }
 return {toggle,close,get reading(){return book.open}};
})();
